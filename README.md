# Swiggy Budget Mode

Entry for **Swiggy Food for Thought 2.0**: *What should Swiggy build next for India's college students?*

## The idea

Students run out of pocket money before the month ends, so ordering drops in weeks 3 and 4. Budget mode helps them eat well until the next allowance:

- **Safe to spend today:** wallet balance divided by days until the next allowance.
- **AI weekly planner:** meals that fit the budget, with one-tap swaps.
- **Parent wallet:** parents add money, set a weekly limit and approve top-up requests.
- **Student combos:** meals under ₹100 from partner restaurants.

## Repository

| Path | What it is |
|---|---|
| `prototype/index.html` | Clickable mobile prototype. Open it in a browser, no build step. |
| `model/budget-mode-unit-economics.xlsx` | Unit economics and Pilot / Year 1 / Year 2 scenarios. |
| `deck/budget-mode-pitch.pptx` | 10-slide pitch deck. |
| `deck/build.js` | Script that generates the deck (`npm install pptxgenjs`, then `node build.js`). |

## Run the prototype

Open `prototype/index.html` in a browser. Suggested demo path: set the days left, set the budget to the safe amount, plan the week, swap a meal, switch on Parent view in the Wallet tab, request and approve a top-up, then order from the wallet.

## Notes

- All figures in the model are illustrative placeholders, not Swiggy data. Edit the blue cells on the Assumptions sheet.
- The "AI" planner in the prototype is a rule-based picker. A production version would use order history and preferences.
- Restaurant names and prices in the prototype are placeholders.
