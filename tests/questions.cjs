// Checks the question catalogue: complete, unambiguous, short enough for a phone
const assert = require("node:assert"), { read, load } = require("./load.cjs");
const { CATEGORIES, BARRIER, ESTIMATES } = load(read("questions.js"), "CATEGORIES", "BARRIER", "ESTIMATES");

const seen = new Set();
for (const category of [...CATEGORIES, BARRIER]) for (const { f: question, a: answers } of category.questions) {
  assert(!seen.has(question), `Duplicate: ${question}`);
  seen.add(question);
  assert(answers.length === 4 && answers.every(a => a.trim()) && new Set(answers).size === 4, `Needs four different answers: ${question}`);
  assert(question.length <= 150 && answers.every(a => a.length <= 90), `Too long: ${question}`);
}
for (const { f: question, number, unit } of ESTIMATES) assert(question.length <= 150 && unit && Number.isInteger(number) && number >= 0 && number < 1e7, `Estimate cannot be typed in: ${question}`);
CATEGORIES.forEach(c => assert(c.questions.length >= 10, `Too few questions: ${c.id}`));
console.log(`questions ok: ${CATEGORIES.length} categories, ${seen.size} questions, ${ESTIMATES.length} estimates`);
