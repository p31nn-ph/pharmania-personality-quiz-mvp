import { personalities, personalityOrder } from "../data/quizData";

function createZeroRecord() {
  return personalityOrder.reduce((accumulator, personalityId) => {
    accumulator[personalityId] = 0;
    return accumulator;
  }, {});
}

export function resolveResult(answerEntries) {
  const totals = createZeroRecord();
  const primaryHits = createZeroRecord();
  const latestPrimaryIndex = createZeroRecord();

  answerEntries.forEach((entry, answerIndex) => {
    totals[entry.primary] += 2;
    totals[entry.secondary] += 1;
    primaryHits[entry.primary] += 1;
    latestPrimaryIndex[entry.primary] = answerIndex + 1;
  });

  const highestTotal = Math.max(...Object.values(totals));
  const totalCandidates = personalityOrder.filter(
    (personalityId) => totals[personalityId] === highestTotal,
  );

  const highestPrimary = Math.max(
    ...totalCandidates.map((personalityId) => primaryHits[personalityId]),
  );
  const primaryCandidates = totalCandidates.filter(
    (personalityId) => primaryHits[personalityId] === highestPrimary,
  );

  let winnerId = primaryCandidates[0];

  if (primaryCandidates.length > 1) {
    for (let answerIndex = answerEntries.length - 1; answerIndex >= 0; answerIndex -= 1) {
      const primaryId = answerEntries[answerIndex].primary;
      if (primaryCandidates.includes(primaryId)) {
        winnerId = primaryId;
        break;
      }
    }
  }

  const ranking = [...personalityOrder].sort((leftId, rightId) => {
    if (totals[rightId] !== totals[leftId]) {
      return totals[rightId] - totals[leftId];
    }

    if (primaryHits[rightId] !== primaryHits[leftId]) {
      return primaryHits[rightId] - primaryHits[leftId];
    }

    if (latestPrimaryIndex[rightId] !== latestPrimaryIndex[leftId]) {
      return latestPrimaryIndex[rightId] - latestPrimaryIndex[leftId];
    }

    return personalities[leftId].name.localeCompare(personalities[rightId].name);
  });

  return {
    winnerId,
    winner: personalities[winnerId],
    totals,
    primaryHits,
    latestPrimaryIndex,
    ranking,
  };
}
