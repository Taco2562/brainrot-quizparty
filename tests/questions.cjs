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

// ---------- Course registration: every list has exactly one right row ----------
{
  const { COURSES, COURSE_ROWS, courseList } = load(read("courses.js"), "COURSES", "COURSE_ROWS", "courseList"), names = COURSES.flat(), random = n => Math.floor(Math.random() * n);
  assert(new Set(names).size === names.length && COURSES.every(c => c.length >= 3) && names.every(n => n.length <= 48), "Course names: duplicate, too few variants or too long");
  for (let i = 0; i < 20000; i++) {
    const used = i % 3 ? [random(COURSES.length)] : COURSES.map((_, k) => k), rows = courseList(used, random);
    assert.equal(rows.length, COURSE_ROWS); assert.equal(new Set(rows.map(([number, k, v]) => number + COURSES[k][v])).size, COURSE_ROWS, "Two rows look the same");
    assert(rows.every(([number, k, v]) => /^\d\d-\d{4}$/.test(number) && COURSES[k][v])); if (i % 3) assert(!used.includes(rows[0][1]));
  }
  console.log(`courses ok: ${COURSES.length} courses, ${names.length} names`);
}
