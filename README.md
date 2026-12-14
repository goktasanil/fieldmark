# Fieldmark
A five-minute experiment about shortcut learning. Why would a leaf classifier change its answer when you swap the paper behind a specimen?

[Run Fieldmark](https://huggingface.co/spaces/leonine5/fieldmark)

## Quick start

Open index.html in a modern browser, or serve this directory with any static web server. No dependencies, package installation, account, key, camera, build step or network connection are needed for the local file. Both desktop and narrow screens are supported.

1. Start with Matched paper. Count the correct answers.
2. Choose Swap test paper. The labels and shapes are unchanged.
3. Choose Balanced paper to retrain and inspect a residual error on leaf 4.
4. Try Hide paper, then restore the paper. Use Next leaf to follow each prediction. Keyboard users can tab to each button and use Space or Enter.

## Reproducible check

The page contains the complete model, generator, procedural drawings, controls and evaluation code. Run `node verify.cjs` with Node.js to check the experiment without dependencies.

| Training | Original | Swapped | Predictions changed |
| --- | ---: | ---: | ---: |
| Matched | 24/24 | 0/24 | 24 |
| Balanced | 22/24 | 22/24 | 0 |
| Hidden paper | 22/24 | 22/24 | 0 |

The model trains on 80 seeded synthetic examples. Two features describe a drawn leaf's width and its backing paper. The predictor sees these numeric features directly. It does not process images. The 24 held-out examples come from a separate seed. Testing swaps only the paper sign. Balanced training uses both paper colors equally often within each class. The remaining nonzero paper weight illustrates finite-sample variation. Logistic regression uses 350 full-batch gradient steps with step size 0.18 and weight penalty 0.015. Evidence bars show signed contributions to the logit.

## Limits and disclosure

These results describe a small constructed distribution. They do not demonstrate real plant identification, calibrated confidence, fairness or robustness to other changes. No student information is collected by the app. No third-party assets, libraries or external datasets are used.

Created for Anıl Göktaş's educational competition entry on 14 December 2026. OpenAI Codex generated the project concept, implementation, synthetic data generator, drawings, copy, tests and documentation. The classifier itself runs locally in JavaScript at interaction time.

## Classroom audit agent

Choose Run audit below the main board. A local policy tests the selected model on 64 paired synthetic leaves, tries alternatives after failure and verifies the strongest passing candidate on a second fixed batch. The goal requires zero flips and a minimum number correct on both papers. Ties favor the current method, then the method with fewer inputs. A failed verification produces a hold. No further tuning uses that batch. Any proposed classroom change requires a click from the user. These are deterministic training and decision rules, not a language model.

At 48 of 64, matched training triggers a search and hidden paper passes with 57 on selection and 52 on verification. At 55, verification vetoes the result. At 60, no candidate reaches verification. The two seeds are 4229 and 5120. The counts are specific to the generator and never represent real-world guarantees.
