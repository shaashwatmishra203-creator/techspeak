# How TechSpeak was tested, and what the tests showed

This folder holds the test prompts, results, recordings and scripts behind TechSpeak 1.0.0 and 1.1.0, and what was learned from them.

- [`results/`](results/): what went in and what came out, one row per prompt. GitHub shows these files as tables you can search.
- [`recordings/`](recordings/): the terminal test sessions as GIFs.
- [`scripts/`](scripts/): how the prompts were made, run and scored.
- [`../tests/`](../tests/): the 40 automated tests that check the code itself.

## The short version

1. **Matching rough words to the right term works well.** The right term was found for 1,070 of 1,080 prompts, covering every term in the glossary.
2. **Very short prompts are hardest, not messy ones.** Seven of the ten misses were terse, such as "said yes but actually no". No ramble was missed.
3. **Catching vague prompts was the big gain in 1.1.0.** Version 1.0.0 offered technical choices for none of 36 vague prompts, and 1.1.0 did for all 36.
4. **Clear prompts are left alone.** No clear prompt was rewritten in any round.
5. **Version 1.1.0 is not better at everything.** On ordinary one-term prompts, 1.0.0 was already at 200 of 200, and an early 1.1.0 build got 198.
6. **The remaining faults are mostly small additions**, such as naming one specific method when the prompt described a general one.

## What was tested, in order

| File | What it tested | Result |
| --- | --- | --- |
| [00](results/00-v1.0.0-first-prompts.txt) | First messy prompts, rewritten by Sonnet and by Haiku | Sonnet was kept |
| [01](results/01-v1.0.0-matching.csv) | 48 loose phrases, three ways of matching | 48 of 48 for all three |
| [02](results/02-old-vs-new-matching.csv) | 200 one-term prompts, old against new | 1.0.0: 200, early 1.1.0: 198 |
| [03](results/03-old-vs-new-rambles.csv) | 24 rambles with five ideas each, several builds | See lesson 3 |
| [04](results/04-old-vs-new-vague-and-clear.csv) | 36 vague and 36 clear prompts | Vague: 0, then 36. Clear: 36 both times |
| [05](results/05-old-vs-new-fragments.csv) | 60 fragments of a few words | Term named: 1.0.0 54, 1.1.0 56 |
| [06](results/06-new-terms-matching.csv) | 120 prompts about terms new in 1.1.0 | 119, twice |
| [07](results/07-conversation-and-mixed.csv) | Follow-ups that need the conversation, and mixed prompts | Read by eye, no score |
| [08](results/08-every-term-matching.csv) | 1,080 prompts covering all 901 terms, robotics twice | 1,070 |
| [09](results/09-full-rewrites-round-1.csv) | 602 full rewrites | 15 faults in 389 rewrites |
| [10](results/10-full-rewrites-round-2.csv) | The same 602 after fixes | 10 faults in 385 rewrites |
| [11](results/11-messy-prompts-round-2.csv) | 202 very messy prompts with exact details | 2 faults in 115 rewrites |
| [12](results/12-final-version.csv) | 220 prompts on the final version, plus 10 repeats | 2 faults in 138 rewrites |

"Faults" were found by Opus, a stronger model than the one that writes the rewrites. It compared each rewrite with its prompt and looked for anything added, lost, changed or misnamed. The last column of files 09 to 12 has its reasons.

## Every term, by writing style

| Style | Right term found |
| --- | ---: |
| Clean paraphrase | 217 of 217 |
| Heavy typos | 214 of 216 |
| Stutters and hesitation | 215 of 216 |
| Long ramble | 216 of 216 |
| Terse, 3 to 7 words | 208 of 215 |

More words help, even messy ones, because each gives another clue. "thing that squishes and unsquishes video" was matched to *squash and stretch*, an animation term, instead of *video codec*.

## What went wrong, and what changed

| Problem | Example | Change |
| --- | --- | --- |
| Short complaints were ignored | "feels very dated" | A check for complaints now runs on your computer. All 32 short vague prompts in the big set get through |
| It assumed a tool | "one lil program per sensor job" became a ROS node | Tool terms are now offered as a possibility: "if this is ROS" |
| It assumed a subject | "looks kinda cheap" got only website options | Options now cover different kinds of things |
| Corrections were left tangled | "pin 5 no wait pin 6" was called clear | Such prompts are now rewritten with only the final detail |
| A correction looked like a lost number | "january 9th no the 16th" failed completely | The number check now knows more ways people take something back |
| "What's it called?" got no name | The rewrite only tidied the question | It now asks "Is this called an event camera?" |
| A choice didn't fit | "Smaller changes" listed *sandbox* | The glossary entry was corrected |

Still open: "mix gyro and accel" becomes a complementary filter, though other methods would fit. It can ask about a complaint the prompt already explains. "why so slow" is usually left alone.

## Lessons about testing

**1. Fixing one thing can cost another.** Round 2 told the model to assume less. Faults fell from 15 to 10, but it also named the right term less often, 200 of 242 prompts instead of 212. Some of that was wanted, since it no longer guessed at ROS. The rest led to the "What's it called?" fix. Watching only one number would have hidden this.

**2. Keep some prompts aside.** Half the rambles were used while improving the rules and half were held back. On the first half, 1.1.0 looked much better (110 ideas named against 100, out of 120). On the held-back half it was almost level (114 against 112). The second is the fairer guess for real use.

**3. Run things more than once.** Models vary. The same build named 56 and then 54 of 60 ideas on the same prompts. In the final check "people can't figure it out" was missed once, then caught five times out of five. A gap of one or two between versions means little.

**4. Read the output as well as the score.** Some "misses" are fine: a rewrite can use another correct term. Some passes hide a problem: the scores didn't show that untangling was needed until the prompts that had been left alone were read one by one.

**5. Know what your test can't tell you.**
- A model wrote nearly all the prompts, so real people may write differently.
- A model also judged the meaning. It can miss faults or be too strict.
- Matching in file 08 was measured before the last rule changes. The matching instructions stayed the same, but it wasn't run again.
- The final version was run on 220 prompts, not the full set.

**6. Testing uses up your plan.** A full rerun hit the five-hour usage limit partway, so 416 of its prompts failed. The final check used a sample instead, and checked usage between batches.

## The recordings

The top of the window, with the folder name, is cropped out.

| Recording | What it shows |
| --- | --- |
| [Vague castle](recordings/vague-castle-options.gif) | "more realistic" gets choices, and two are ticked |
| [Vague castle, earlier layout](recordings/vague-castle-earlier-layout.gif) | The same test before the card was redesigned: the choices were harder to scan |
| [Narrow window 1](recordings/vague-narrow-window-1.gif) and [2](recordings/vague-narrow-window-2.gif) | "beutify my homepage" with little room, at two window heights |
| [Mixed prompt](recordings/mixed-prompt.gif) | Clear points and two broad wishes in one prompt |
| [Dictated prompt](recordings/dictated-prompt.gif) | Self-corrections, and "new morphism" heard for neumorphism |
| [Web design ramble](recordings/web-design-ramble.gif) | A glassy, Apple-like portfolio |
| [Animation ramble](recordings/animation-ramble.gif) | A dragon landing on a castle, with several faults described in plain words |
| [Long prompt, narrow window](recordings/long-prompt-narrow-window.gif) | The rewrite is longer than the window |
| [Frosted glass card](recordings/frosted-glass-card.gif) | A short description becomes *glassmorphism* and *backdrop blur* |

## Try it yourself

The scripts are the ones used, with private paths replaced by `WORK_FOLDER`, `TECHSPEAK_FOLDER`, `PROJECT_FOLDER` and `CHROMIUM_PATH`. They are a record more than a tool, so expect to adjust them. In the scripts, `WORK_FOLDER/cc` is the `claude` command. The numbered ones run in that order.

A good way to learn from this: open [file 12](results/12-final-version.csv), cover the rewrite column, and write your own version of a prompt before you look.

## What isn't here

- Raw terminal logs, because they contain private folder paths. The recordings come from them.
- The run that hit the usage limit, because nearly every row is an error.
- The first run of the 202 messy prompts. A rerun overwrote its file. It had 5 faults in 95 rewrites and led to the untangling fix.
