import { readFileSync } from 'node:fs';

const banks = JSON.parse(readFileSync(new URL('./items.json', import.meta.url), 'utf8'));
const traits = ['Openness', 'Conscientiousness', 'Extraversion', 'Agreeableness', 'Neuroticism'];

// Interleave the five traits to match the OceanTest quick test order.
export const questions = Object.freeze(
  Array.from({ length: 10 }, (_, index) =>
    traits.map((trait, traitIndex) => {
      const [text, key] = banks[traitIndex][index];
      return Object.freeze({ text, trait, reverse: key === -1 });
    })
  ).flat()
);

export function scoreAnswers(responses) {
  if (!Array.isArray(responses) || responses.length !== questions.length) {
    throw new TypeError('Provide exactly 50 responses in questionnaire order.');
  }

  const totals = Object.fromEntries(traits.map((trait) => [trait, 0]));
  for (const [index, question] of questions.entries()) {
    const response = responses[index];
    if (!Number.isInteger(response) || response < 1 || response > 5) {
      throw new TypeError(`Response ${index + 1} must be an integer from 1 to 5.`);
    }
    totals[question.trait] += question.reverse ? 6 - response : response;
  }

  return Object.fromEntries(
    traits.map((trait) => [trait, Math.round(((totals[trait] - 10) / 40) * 100)])
  );
}
