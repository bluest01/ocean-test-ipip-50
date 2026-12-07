import { readFileSync } from 'node:fs';
import { questions, scoreAnswers } from './index.mjs';

const [argument, ...rest] = process.argv.slice(2);
const usage = 'Usage: node cli.mjs --questions | --example | <responses.json>';

try {
  if (!argument || rest.length) throw new Error(usage);
  if (argument === '--questions') {
    questions.forEach(({ text }, index) => console.log(`${index + 1}. ${text}`));
  } else if (argument === '--help') {
    console.log(usage);
  } else {
    const answers = argument === '--example'
      ? Array(questions.length).fill(3)
      : JSON.parse(readFileSync(argument, 'utf8'));
    console.log(JSON.stringify(scoreAnswers(answers), null, 2));
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
