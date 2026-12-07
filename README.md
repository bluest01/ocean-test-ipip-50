# OceanTest IPIP-50 Scoring Kit

Score the 50-item Big Five Factor Markers questionnaire locally with Node.js. This toolkit includes the English items, their scoring keys, a reusable JavaScript function, and a command-line interface. No dependencies or account are required.

To take the questionnaire in your browser, try the [OceanTest Big Five personality test](https://oceantest.net/).

## Quick start

With Node.js 20 or later, run these commands from the project directory:

```sh
node cli.mjs --questions
node cli.mjs --example
node cli.mjs responses.json
```

For `responses.json`, provide an array of exactly 50 integers in the order printed by `--questions`. Use `1` for very inaccurate, `2` for moderately inaccurate, `3` for neither accurate nor inaccurate, `4` for moderately accurate, and `5` for very accurate. The example uses 50 neutral responses and returns 50 for each trait.

You can also call the scorer directly from an ES module:

```js
import { questions, scoreAnswers } from './index.mjs';

const responses = questions.map(() => 3);
console.log(scoreAnswers(responses));
```

## How scoring works

Each trait has ten items. Reverse-keyed items use `6 − response`. The adjusted responses are summed, and each total is mapped from 10–50 to a rounded score from 0–100. A higher Neuroticism score indicates lower Emotional Stability. These are scale scores, not population percentiles.

The items come from the public-domain [International Personality Item Pool Big-Five Factor Markers](https://ipip.ori.org/newBigFive5broadKey.htm). The code is available under the [MIT License](LICENSE).
