# TechSpeak

**Say it how you'd say it. Send it how an expert would.**

TechSpeak is a mod for [Claude Code](https://claude.com/claude-code). You type or dictate a rough prompt. It finds the technical terms for what you're describing and offers a clearer version. If a wish is too vague to act on, it asks which of several things you mean. You accept the result, edit it or ignore it. Nothing is sent until you press Enter.

![A rough prompt is typed into Claude Code. A card appears above it with a clearer version and a list of the terms that changed. Accepting it puts the new version in the prompt box.](docs/demo.gif)

| You say | TechSpeak finds |
| --- | --- |
| "a glassy Apple like display" | glassmorphism |
| "boxes all different sizes fitted together" | bento grid |
| "his tail stops at the same time as his body" | follow-through |
| "asks the db for every single customer one at a time" | N+1 query |
| "even if I word it differently" | semantic search |
| "the s sounds hurt" | sibilance |

These come from real test runs, and so do the pictures on this page. They show Claude Code in a terminal. In the desktop app the card has the same content with regular buttons.

## Install

In a Claude Code terminal session:

```
/plugin install techspeak --marketplace shaashwatmishra203-creator/techspeak
```

Answer `y` to add the marketplace, then press Enter to install it for yourself.

From a shell:

```bash
claude plugin install techspeak --marketplace shaashwatmishra203-creator/techspeak
```

In the Claude desktop app, click **+** next to the prompt box, then **Plugins**, then **Add marketplace**. Enter `shaashwatmishra203-creator/techspeak` and choose **Add plugin**.

Tested on Claude Code 2.1.325 and 2.1.358 on macOS.

## Use it

1. Type or dictate a rough prompt, then pause.
2. A card appears above the prompt box with your original, the rewrite and what changed. It takes about 6 to 8 seconds, and about 15 for a long ramble.
3. Choose one:
   - **Accept and edit** puts the rewrite in your prompt box. Change what you like, then press Enter.
   - **Reject** dismisses it. The same draft isn't suggested again.
   - **Turn off** stops TechSpeak until you run `/techspeak on`.

In the terminal, click the buttons, or press `ctrl+x` then `tab`, and use `a`, `r` or `t`.

![After accepting, the rewrite sits in the prompt box, ready to edit, with a Restore original button above it.](docs/accepted.png)

Prompts that are already clear are left alone, and so are short replies, commands and pasted code.

### When a prompt is too vague

"Make it realistic", "beautify it" and "make it smoother" name a result, not the work. TechSpeak explains what the result depends on and lists what you could mean, in technical terms with a plain description of each. Tick one or more, in the terminal by number.

![The prompt says make the castle in my blender scene more realistic. The card says this is too broad to act on, explains that it depends on surfaces, lighting, wear and camera finish, and lists five choices. Surfaces and lighting are ticked, and the rewrite now names their techniques.](docs/choices.png)

- What you tick is added to the prompt.
- **Not sure, let Claude choose** tells Claude to pick what suits the work and say what it picked.
- If you tick nothing, the prompt asks Claude to check with you before it starts.

The choices suit what you're working on. After a conversation about a line-following robot, "can you make it smoother" offers steering, sensor readings, loop timing and speed changes.

### An animation example

File names and numbers stay exactly as you wrote them.

![A rough note about a dragon landing in shot_042.blend becomes a goal, context, requirements and constraints, using the terms follow-through, clipping and subsurface scattering. The file name and the 120 frames are unchanged.](docs/animation.png)

### Dictated prompts

TechSpeak works with voice-to-text. It drops filler words, keeps only the last version when you correct yourself, and recovers terms the speech recogniser misheard. This example was typed in, worded the way dictation often comes out.

![A spoken prompt says blue, no wait, green, and 40, no wait, make that 48. The rewrite keeps only green and 48, and reads new morphism as neumorphism.](docs/dictated.png)

## Commands

| Command | What it does |
| --- | --- |
| `/techspeak <rough prompt>` | Rewrites that text now |
| `/techspeak on` or `off` | Turns it on or off |
| `/techspeak live` | Suggests when you pause (default) |
| `/techspeak enter` | Suggests when you press Enter; press Enter again to send your original |
| `/techspeak manual` | Suggests only when you run the command |
| `/techspeak import <file> [as <domain>]` | Adds a .txt, .csv or .md word list and merges duplicates |
| `/techspeak update` | Adds the terms that came with a newer version to your glossary, and keeps your edits |
| `/techspeak model <name>` | Changes the model that writes the rewrite (default `sonnet`) |
| `/techspeak status` | Shows your settings and glossary files |

## The glossary

TechSpeak comes with 901 terms and 32 broad goals in ten fields:

| File | Entries | File | Entries |
| --- | ---: | --- | ---: |
| robotics | 184 | web-design | 91 |
| animation | 127 | electronics | 53 |
| software | 121 | audio-video | 42 |
| engineering | 118 | game-dev | 42 |
| ai-ml | 117 | data-analytics | 38 |

The first time it runs, it copies them to `~/.claude/techspeak/glossary/`, one Markdown file per field. That copy is yours to edit, and changes apply from the next rewrite. Each term looks like this:

```markdown
## bento grid
- Plain: boxes of different sizes fitted together; Apple feature page layout; tiles
- Definition: A layout of rounded tiles of varied sizes packed into one tidy grid.
- Example: Present the product features in a bento grid.
- Related: CSS grid; card layout
```

`Plain` matters most: it holds the everyday words people use before they know the term. If TechSpeak misses something, add your own wording there.

**Broad goals** are the vague wishes. They have a `Could mean` line, which the choices on the card are built from:

```markdown
## realistic water
- Plain: make the water look real; ocean looks like jelly; better sea; water looks fake
- Definition: Broad goal. Water is convincing because of its shape, foam, depth and what floats on it.
- Could mean: shape = Gerstner waves, fluid simulation (real swell or splashes); foam = Jacobian foam (white crests)
```

**After you update TechSpeak**, run `/techspeak update` to add its new terms to your copy.

**Add a whole list** with `/techspeak import my-terms.csv as architecture`. It accepts:

- a CSV with a header (`term, plain, definition, example, related`) or just two columns, term and definition
- a text file with one `term` or `term: definition` per line
- a Markdown list, table or the format above

If a term already exists, your definition is kept, new plain meanings are added, and the old file is saved beside it as `.bak`.

[SOURCES.md](SOURCES.md) says where the terms come from.

## How it works

```mermaid
flowchart LR
    A[Your rough draft] --> B[Haiku matches each phrase<br/>to terms by meaning]
    G[(Your glossary)] --> B
    B --> C[Sonnet rewrites it<br/>with the terms that fit]
    C --> D{Code checks numbers,<br/>file names and quotes}
    D -->|altered| C
    D -->|unchanged| E[You choose what you mean,<br/>then accept, edit or reject]
```

The rewriter is told never to change your intent or invent requirements. If something important is missing, it asks a question instead of filling it in. After that, code checks that every number, file name, path, link, code span and quote is still there, and that no new number appeared. A rewrite that fails twice isn't shown.

A draft of fewer than six words is checked on your computer first, allowing for typos. It goes to a model only if it holds a vague wish or describes a problem.

Nearly all the test prompts were written by a model. For the term prompts, it saw only each term and its definition, not the everyday wordings in the glossary. Many prompts have heavy typos, stutters, rambling, asides or self-corrections. Real use may still be messier.

| 1.1.0 | Prompts | Result |
| --- | ---: | ---: |
| Rough prompts covering all 901 terms: right term among the matches | 1,080 | 1,070 |
| The robotics prompts among those | 358 | 354 |
| Clear prompts: left alone | 180 | 180 |
| Vague prompts: asked what was meant, with technical choices | 96 | 95 |
| Rewrites checked for meaning by a stronger model: no fault found | 500 | 488 |

A few rules changed after those runs, so 220 of the prompts were run again on the final version:

| 1.1.0, final version | Prompts | Result |
| --- | ---: | ---: |
| Clear prompts: left alone | 48 | 48 |
| Vague prompts: asked what was meant | 38 | 36 |
| Rewrites of prompts picked at random: no fault found | 114 | 114 |
| Rewrites of prompts that had gone wrong before: no fault found | 24 | 22 |

The faults that remain are small. It can name one specific method where you described a general one ("mix gyro and accel" became a complementary filter), or ask about something you had already explained. A bare "why so slow" is usually left alone.

Compared with 1.0.0, using an earlier build of 1.1.0:

| Test | 1.0.0 | 1.1.0 |
| --- | ---: | ---: |
| 36 vague prompts: asked what was meant, with technical choices | 0 (13 got a card) | 36 |
| 36 clear prompts and short replies: left alone | 36 | 36 |
| 48 long rambles holding 240 ideas: ideas named correctly in the rewrite | 212 | 224 |

The 48 rambles are 24 different ones, each run twice. Half of the rambles and vague prompts were also used while improving the rules. On the other half of the rambles alone, 1.0.0 named 112 of 120 ideas and 1.1.0 named 114, so most of that gain may not carry over.

## Good to know

- **Your draft is sent to Claude when you pause, before you press Enter.** It goes through your own Claude Code account. To avoid that, use `/techspeak enter` or `/techspeak manual`.
- **The end of your conversation goes with it.** TechSpeak sends up to six recent messages, cut to 300 characters each, so that it can tell what "it" is.
- **It uses some of your Claude usage.** Each suggestion makes two model calls: Haiku reads the whole list of terms (about 46,000 characters), then Sonnet writes the rewrite. If you trim the glossary to under about 40,000 characters of full entries, the Haiku call is skipped.
- **Read the rewrite before you accept it.** Code can check your numbers and names, but not that the meaning is exactly the same. That's why your original stays beside it.
- **Very long pastes in the terminal are skipped.** The terminal shows them as `[Pasted text #1]`, and mods only see that label.

## Uninstall

```bash
claude plugin uninstall techspeak
```

Your glossary stays in `~/.claude/techspeak/`. Delete that folder if you don't want it.

## Development

```bash
git clone https://github.com/shaashwatmishra203-creator/techspeak
claude --plugin-dir ./techspeak     # run it from the folder
claude plugin test ./techspeak      # run the tests
claude plugin validate ./techspeak  # check the plugin files
```

| Path | What's in it |
| --- | --- |
| `hooks/register.tsx` | Watching the prompt box, the card and the commands |
| `hooks/match.ts` | Picking the relevant glossary terms |
| `hooks/rewrite.ts` | The rewriting rules and the checks on the result |
| `hooks/glossary.ts` | Reading, importing and merging glossary files |
| `glossary/` | The terms that ship with it |

New terms and corrections are welcome, especially from people who work in these fields.

## License

[MIT](LICENSE)
