// Practice Challenge: read students.json, compute average + letter grade, write grades.json
// Usage: node challenge/grades.js [input.json] [output.json]
const fs = require('fs');
const path = require('path');

const input = process.argv[2] || path.join(__dirname, 'students.json');
const output = process.argv[3] || path.join(__dirname, 'grades.json');

const letter = a => (a >= 90 ? 'A' : a >= 80 ? 'B' : a >= 70 ? 'C' : a >= 60 ? 'D' : 'F');
const validScore = s => typeof s === 'number' && Number.isFinite(s) && s >= 0 && s <= 100;

function main() {
  const students = JSON.parse(fs.readFileSync(input, 'utf8'));
  const students_out = [];
  const errors = [];
  students.forEach((s, i) => {
    if (!s.name || !Array.isArray(s.scores) || !s.scores.length || !s.scores.every(validScore)) {
      errors.push(`Row ${i + 1} (${s.name || 'no name'}): needs a name and scores 0-100`);
      return;
    }
    const average = Number((s.scores.reduce((a, b) => a + b, 0) / s.scores.length).toFixed(2));
    students_out.push({ name: s.name, scores: s.scores, average, grade: letter(average) });
  });
  const classAverage = students_out.length ? Number((students_out.reduce((a, s) => a + s.average, 0) / students_out.length).toFixed(2)) : 0;
  fs.writeFileSync(output, JSON.stringify({ generatedAt: new Date().toISOString(), classAverage, students: students_out }, null, 2));
  console.log(`✔ ${students_out.length} students graded → ${output}`);
  errors.forEach(e => console.warn('⚠', e));
}

try { main(); } catch (err) { console.error('Failed:', err.message); process.exit(1); }
