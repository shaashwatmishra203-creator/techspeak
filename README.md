# TechSpeak

**Say it how you'd say it. Send it how an expert would.**

TechSpeak is a mod for [Claude Code](https://claude.com/claude-code). You type or dictate a rough prompt. It finds the technical terms for what you're describing and offers a clearer version. You accept it, edit it or ignore it. Nothing is sent until you press Enter.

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

1. Type or dictate a rough prompt of six words or more, then pause.
2. After about 6 to 10 seconds, a card appears above the prompt box with your original, the rewrite and what changed.
3. Choose one:
   - **Accept and edit** puts the rewrite in your prompt box. Change what you like, then press Enter.
   - **Reject** dismisses it. The same draft isn't suggested again.
   - **Turn off** stops TechSpeak until you run `/techspeak on`.

In the terminal, click the buttons, or press `ctrl+x` then `tab`, and use `a`, `r` or `t`.

![After accepting, the rewrite sits in the prompt box, ready to edit, with a Restore original button above it.](docs/accepted.png)

Prompts that are already clear are left alone, and so are short replies, commands and pasted code.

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
| `/techspeak model <name>` | Changes the model that writes the rewrite (default `sonnet`) |
| `/techspeak status` | Shows your settings and glossary files |

## The glossary

TechSpeak comes with 676 terms in ten fields:

| File | Terms | File | Terms |
| --- | ---: | --- | ---: |
| software | 108 | robotics | 46 |
| animation | 99 | electronics | 43 |
| engineering | 98 | game-dev | 38 |
| ai-ml | 88 | audio-video | 36 |
| web-design | 84 | data-analytics | 36 |

The first time it runs, it copies them to `~/.claude/techspeak/glossary/`, one Markdown file per field. That copy is yours to edit, and changes apply from the next rewrite. Each term looks like this:

```markdown
## bento grid
- Plain: boxes of different sizes fitted together; Apple feature page layout; tiles
- Definition: A layout of rounded tiles of varied sizes packed into one tidy grid.
- Example: Present the product features in a bento grid.
- Related: CSS grid; card layout
```

`Plain` matters most: it holds the everyday words people use before they know the term. If TechSpeak misses something, add your own wording there.

**Add a whole list** with `/techspeak import my-terms.csv as architecture`. It accepts:

- a CSV with a header (`term, plain, definition, example, related`) or just two columns, term and definition
- a text file with one `term` or `term: definition` per line
- a Markdown list, table or the format above

If a term already exists, your definition is kept, new plain meanings are added, and the old file is saved beside it as `.bak`.

[SOURCES.md](SOURCES.md) says where the terms come from.

## How it works

```mermaid
flowchart LR
    A[Your rough draft] --> B[Haiku picks the terms<br/>that match its meaning]
    G[(Your glossary)] --> B
    B --> C[Sonnet rewrites it<br/>with the terms that fit]
    C --> D{Code checks numbers,<br/>file names and quotes}
    D -->|altered| C
    D -->|unchanged| E[You accept,<br/>edit or reject]
```

The rewriter is told never to change your intent or invent requirements. If something important is missing, it asks a question instead of filling it in. After that, code checks that every number, file name, path, link, code span and quote is still there, and that no new number appeared. A rewrite that fails twice isn't shown.

In a test of 48 loosely worded phrases, the right term was in the top three picks every time. Matching on shared words alone found 35. The phrases and the glossary were written together, so expect real use to be less perfect.

## Good to know

- **Your draft is sent to Claude when you pause, before you press Enter.** It goes through your own Claude Code account. To avoid that, use `/techspeak enter` or `/techspeak manual`.
- **It uses some of your Claude usage.** Each suggestion makes two model calls: Haiku reads the whole list of terms (about 31,000 characters), then Sonnet writes the rewrite. If you trim the glossary to under about 40,000 characters of full entries, the Haiku call is skipped.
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
