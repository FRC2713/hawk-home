---
name: simulate-game
description: Work out which robot and strategy win an FRC game by simulating it in hawk-match-sim, starting from the game manual. Use when someone invokes /simulate-game, asks to analyze a new or past FRC game for strategy, or wants to evolve robots, view a simulated match or change an assumption for a game already modeled.
---

# simulate-game

Turn a game manual into a simulated game, then evolve robots to find what wins and why.

Work in `../hawk-match-sim` (private, `https://github.com/FRC2713/hawk-match-sim.git`). Read its `AGENTS.md` and `README.md` first. They hold the commands, the steps for adding a game and the checks to run. If the game is already modeled, start at the step the user needs.

**The team owns the guesses.** The manual gives rules, scoring and dimensions. Times, speeds, success rates and what other robots do are guesses. Base them on physics and the team's own estimates, never on real match results, robots or scouting data. Say which numbers are guesses every time you report a result.

## 1. Analyze the manual

Use the official manual and its team updates. In `docs/research/<game>-<year>.md`, record the match periods, scoring, limits, game piece supply, field dimensions, protected zones, and robot size and weight rules. Cite a section for each.

Done when every scoring row and every limit in the manual is recorded or listed as out of scope.

## 2. Define the robot actions

List everything a robot can do in a match: collect from each source, score in each place, clear obstacles, defend, finish the match. For each, give the points, where it happens, what it needs first and what limits it.

**Stop and show the user the list.** Continue once they agree.

## 3. Define the capabilities

Turn the actions into switches (can it do this?) and numbers (how fast, how often it works), each with a worst and best value and a reason. List the other assumptions beside them: defense, teammates, human players, where missed pieces land.

Mark the guesses most likely to change the answer.

**Stop and show the user the ranges and assumptions.** Continue once they agree.

## 4. Simulate

Add the game, including its 3D scene. Replay a few matches and read the timeline before running a search. Look for **free lunches**, where the model gives a robot something for nothing:

- an action that takes almost no time or never fails
- turning around, waiting or getting past other robots at no cost
- pieces always landing in the perfect spot, or a scoring place that never fills

Fix them or list them as known limits. Then evolve several histories and run the study.

Done when the repo's checks pass, the same seed gives the same match, and most histories agree on a design. If they don't agree, report the tie.

## 5. View the results

Make the 3D page with `view`, watch the match and open it for the user. Report:

- the winning design, its score, and how many histories it won
- how it spends the match
- the runner-up, and how many points behind it is
- **the break-even**: how much worse the winner's key ability can get before the runner-up wins
- abilities stuck at their best allowed value, since the range chose those, not the search

Call the score a best case, not a prediction.

## 6. Iterate

Ask which assumption looks wrong, and suggest the one that moves the result most. Change one at a time. Test it on the robots you already have, then search again under a new run name so the old results stay comparable. Show before and after: the score, the winning design and whether the strategy changed.

When the user wants a second opinion, give a fresh agent the research notes, code and results, and ask what isn't realistic. Rerun its main claims before passing them on.

Stop when the user has their answer, or when reasonable changes to the guesses no longer change the winner.
