/* The sub quizzes: page, place on the results page and storage. Small on
   purpose, because the results page loads it for all of them. Change
   `version` when a quiz's statements change, so old answers aren't reused. */
export const QUIZZES = {
  growth: { page: 'growth-check.html', anchor: 'growth-check', title: 'Growth Check', draftKey: 'adhdGrowthCheckDraft', resultKey: 'adhdGrowthCheckResult', version: 1, count: 24 },
  relationships: { page: 'relationship-check.html', anchor: 'relationship-check', title: 'Relationship Check', draftKey: 'adhdRelationshipCheckDraft', resultKey: 'adhdRelationshipCheckResult', version: 1, count: 24 },
  emotions: { page: 'emotion-check.html', anchor: 'emotion-check', title: 'Emotional Regulation Check', draftKey: 'adhdEmotionCheckDraft', resultKey: 'adhdEmotionCheckResult', version: 1, count: 24 },
  executive: { page: 'executive-function.html', anchor: 'executive-check', title: 'Executive Function Check', draftKey: 'adhdExecCheckDraft', resultKey: 'adhdExecCheckResult', version: 1, count: 24 },
};
