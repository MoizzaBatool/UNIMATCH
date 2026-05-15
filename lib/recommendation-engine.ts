// ============================================================
// Recommendation Engine
// Implements a weighted multi-criteria scoring algorithm:
//
// Final Score = Σ (weight_i × normalised_score_i)
//
// Criteria & weights:
//   1. Interest match      — 40%  (how well programs align)
//   2. Marks eligibility   — 25%  (marks vs minMarks, with bonus)
//   3. Budget match        — 20%  (fee vs budget tier)
//   4. Location match      — 10%  (city preference)
//   5. HEC ranking bonus   —  5%  (prestige factor)
//
// Universities that don't meet minMarks are excluded entirely.
// ============================================================

import { UNIVERSITIES, BUDGET_MAX, type University } from "./universities-data";

export interface FormData {
  marks: number;
  interests: string[];
  budget: string;
  location: string;
  studyLevel: string;
}

export interface ScoredUniversity extends University {
  matchScore: number; // 0–100 final score
  reasoning: string;  // AI-generated explanation (filled by /api/recommend)
  scoreBreakdown: {
    interestScore: number;
    marksScore: number;
    budgetScore: number;
    locationScore: number;
    rankingScore: number;
  };
}

// ─── 1. Interest Match Score (0–1) ────────────────────────────────────────────
function interestScore(uni: University, interests: string[]): number {
  if (interests.length === 0) return 0.5; // neutral if nothing selected

  let totalStrength = 0;
  let matchedCount = 0;

  for (const interest of interests) {
    const strength = uni.domainStrengths[interest] ?? 0;
    totalStrength += strength / 10; // normalise to 0–1
    if (strength > 0) matchedCount++;
  }

  // Average strength across selected interests, boosted if multi-match
  const avgStrength = totalStrength / interests.length;
  const coverageBonus = matchedCount / interests.length; // 0–1, how many interests are covered

  return avgStrength * 0.7 + coverageBonus * 0.3;
}

// ─── 2. Marks Score (0–1) ─────────────────────────────────────────────────────
function marksScore(uni: University, marks: number): number {
  if (marks < uni.minMarks) return 0; // hard cutoff — ineligible

  const surplus = marks - uni.minMarks;
  const range = 100 - uni.minMarks;

  // Logistic-like curve: high surplus → score approaches 1
  const raw = surplus / range;
  return Math.min(1, 0.6 + raw * 0.4); // floor of 0.6 once eligible
}

// ─── 3. Budget Score (0–1) ────────────────────────────────────────────────────
function budgetScore(uni: University, budget: string): number {
  const maxFee = BUDGET_MAX[budget] ?? 9999;

  if (uni.feePerYear > maxFee) return 0; // over budget

  // Higher score the more affordable relative to budget
  const ratio = uni.feePerYear / maxFee;
  // ratio=0 → score=1, ratio=1 → score=0.5
  return 1 - ratio * 0.5;
}

// ─── 4. Location Score (0–1) ──────────────────────────────────────────────────
function locationScore(uni: University, location: string): number {
  if (location === "any" || uni.city === "any") return 0.8; // neutral match
  if (uni.city === location) return 1.0;
  return 0.2; // different city — not excluded but penalised
}

// ─── 5. HEC Ranking Score (0–1) ───────────────────────────────────────────────
function rankingScore(uni: University): number {
  // hec_ranking: 1 = best; we have up to ~15; normalise inversely
  return Math.max(0, 1 - (uni.hec_ranking - 1) / 15);
}

// ─── Study Level Filter ────────────────────────────────────────────────────────
function supportsStudyLevel(uni: University, studyLevel: string): boolean {
  return uni.studyLevels.includes(studyLevel);
}

// ─── Main Scorer ───────────────────────────────────────────────────────────────
export function scoreUniversities(formData: FormData): ScoredUniversity[] {
  const WEIGHTS = {
    interest: 0.40,
    marks:    0.25,
    budget:   0.20,
    location: 0.10,
    ranking:  0.05,
  };

  const results: ScoredUniversity[] = [];

  for (const uni of UNIVERSITIES) {
    // Hard filters
    if (formData.marks < uni.minMarks) continue;
    if (!supportsStudyLevel(uni, formData.studyLevel)) continue;

    const iScore = interestScore(uni, formData.interests);
    const mScore = marksScore(uni, formData.marks);
    const bScore = budgetScore(uni, formData.budget);
    const lScore = locationScore(uni, formData.location);
    const rScore = rankingScore(uni);

    // Over budget → skip entirely
    if (bScore === 0) continue;

    const weighted =
      iScore * WEIGHTS.interest +
      mScore * WEIGHTS.marks +
      bScore * WEIGHTS.budget +
      lScore * WEIGHTS.location +
      rScore * WEIGHTS.ranking;

    // Scale to 0–100, floor at 55 for anything that passed filters
    const finalScore = Math.round(Math.max(55, weighted * 100));

    results.push({
      ...uni,
      matchScore: Math.min(99, finalScore), // cap at 99 — no perfect match
      reasoning: "", // filled by the AI API call
      scoreBreakdown: {
        interestScore: Math.round(iScore * 100),
        marksScore:    Math.round(mScore * 100),
        budgetScore:   Math.round(bScore * 100),
        locationScore: Math.round(lScore * 100),
        rankingScore:  Math.round(rScore * 100),
      },
    });
  }

  // Sort by final score descending, return top 4
  return results
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 4);
}
