// app/api/recommend/route.ts
// ─────────────────────────────────────────────────────────────────────────────
// POST /api/recommend
//
// Body: { marks, interests, budget, location, studyLevel }
//
// 1. Runs the local weighted-scoring algorithm (recommendation-engine.ts)
// 2. Generates a human-readable "Why this match?" explanation from the
//    score breakdown — no external AI API involved
// 3. Returns the enriched university array to the client
//
// The recommendations are 100% algorithm-driven using the local dataset.
// The chatbot (/api/chat) is the only part that uses the Anthropic API.
// ─────────────────────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from "next/server";
import { scoreUniversities, type FormData, type ScoredUniversity } from "@/lib/recommendation-engine";

// ─── Label helpers ────────────────────────────────────────────────────────────

const INTEREST_LABELS: Record<string, string> = {
  engineering: "Engineering",
  medicine: "Medicine",
  business: "Business",
  arts: "Arts & Design",
  cs: "Computer Science",
  law: "Law",
  science: "Sciences",
  media: "Media Studies",
};

const BUDGET_LABELS: Record<string, string> = {
  low: "under 2 Lakh/year",
  medium: "2–5 Lakh/year",
  high: "5–10 Lakh/year",
  unlimited: "10+ Lakh/year",
};

function labelInterests(interests: string[]): string {
  const labels = interests.map((i) => INTEREST_LABELS[i] ?? i);
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]} and ${labels[1]}`;
  return labels.slice(0, -1).join(", ") + ", and " + labels[labels.length - 1];
}

// ─── Deterministic reasoning generator ───────────────────────────────────────
//
// Builds a personalised 2-sentence explanation purely from the algorithm's
// score breakdown and the student's input — no API call needed.
//
// Logic:
//   - Sentence 1: leads with the student's strongest matching dimension
//     (whichever of interest/marks/budget/location scored highest)
//   - Sentence 2: mentions the university's top highlight + fee range

function generateReasoning(
  u: ScoredUniversity,
  formData: FormData
): string {
  const { scoreBreakdown } = u;
  const interests = formData.interests;
  const matchedPrograms = u.programIds.filter((p) => interests.includes(p));

  // Find which dimension is the strongest driver for this specific match
  const dimensions = [
    { key: "interest",  score: scoreBreakdown.interestScore  },
    { key: "marks",     score: scoreBreakdown.marksScore     },
    { key: "budget",    score: scoreBreakdown.budgetScore    },
    { key: "location",  score: scoreBreakdown.locationScore  },
  ];
  const topDimension = dimensions.reduce((a, b) => (b.score > a.score ? b : a)).key;

  // ── Sentence 1: why this match (lead with strongest dimension) ───────────
  let s1: string;
  switch (topDimension) {
    case "interest":
      if (matchedPrograms.length > 0) {
        const matched = matchedPrograms.map((p) => INTEREST_LABELS[p] ?? p);
        s1 = `${u.name} directly offers ${matched.slice(0, 2).join(" and ")} — your stated field${matched.length > 1 ? "s" : ""} of interest.`;
      } else {
        s1 = `${u.name}'s program range aligns well with your academic interests.`;
      }
      break;
    case "marks":
      if (formData.marks >= 85) {
        s1 = `Your strong ${formData.marks}% score makes you a competitive applicant for ${u.name}'s selective programs.`;
      } else if (formData.marks >= 70) {
        s1 = `Your ${formData.marks}% score comfortably meets ${u.name}'s entry requirements, giving you a solid chance of admission.`;
      } else {
        s1 = `${u.name} welcomes students with your ${formData.marks}% score and provides strong academic support.`;
      }
      break;
    case "budget":
      s1 = `At ${u.fee}, ${u.name} fits your budget of ${BUDGET_LABELS[formData.budget] ?? formData.budget} with room to spare.`;
      break;
    case "location":
      s1 = `${u.name} is located in ${u.location}, matching your preferred study city.`;
      break;
    default:
      s1 = `${u.name} is a strong all-round fit based on your profile.`;
  }

  // ── Sentence 2: reinforce with highlights + ranking ───────────────────────
  const topHighlight = u.highlights[0];
  const studyLevelLabel =
    formData.studyLevel === "bachelors" ? "undergraduate" :
    formData.studyLevel === "masters"   ? "postgraduate"  : "doctoral";

  const s2 = `Known for ${topHighlight.toLowerCase()}, it holds ${u.ranking} standing in Pakistan and offers a well-regarded ${studyLevelLabel} experience.`;

  return `${s1} ${s2}`;
}

// ─── Route Handler ────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  // ── 1. Parse & validate body ──────────────────────────────────────────────
  let formData: FormData;
  try {
    formData = (await req.json()) as FormData;
    if (
      typeof formData.marks !== "number" ||
      !Array.isArray(formData.interests) ||
      !formData.budget ||
      !formData.location ||
      !formData.studyLevel
    ) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ error: "Malformed JSON" }, { status: 400 });
  }

  // ── 2. Run scoring algorithm ──────────────────────────────────────────────
  const scoredUniversities = scoreUniversities(formData);

  if (scoredUniversities.length === 0) {
    return NextResponse.json(
      { error: "No matching universities found. Try adjusting your marks, budget, or location." },
      { status: 404 }
    );
  }

  // ── 3. Generate reasoning from score data (pure algorithm, no AI API) ────
  const finalResults = scoredUniversities.map((u) => ({
    id:             u.id,
    name:           u.name,
    fullName:       u.fullName,
    location:       u.location,
    ranking:        u.ranking,
    programs:       u.programs,
    fee:            u.fee,
    highlights:     u.highlights,
    color:          u.color,
    website:        u.website,
    matchScore:     u.matchScore,
    reasoning:      generateReasoning(u, formData),
    scoreBreakdown: u.scoreBreakdown,
  }));

  return NextResponse.json({ universities: finalResults });
}
