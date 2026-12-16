# Support & documentation — Native Markdown for Jira

**Contact:** support@origami-labs.fr. We answer in English or French, usually within 2 business
days. Please include your site URL (`xxx.atlassian.net`), the issue key and a screenshot.

## Getting started

1. Open any issue.
2. Click **•••** (top right) → **Edit in Markdown** to edit the description, or
   **Copy as Markdown** to copy the issue.
3. In the editor, write Markdown on the left; the preview is on the right.
   **Save** (or `Ctrl/⌘ + Enter`) writes the issue's real Description field.

## Insert menu

Type `/` at the start of a line or after a space to open the insert menu, like in Jira's
editor: Mention, Status, Date, Emoji, Heading, lists, Task list, Code block, Quote, Info and
Warning panels, Table, Divider. Keep typing to filter (`/sta` → Status), press Enter to
insert. The menu writes the Markdown for you, so you don't need to learn the syntax below.

## What you can write

| Markdown | In Jira |
|---|---|
| `## Title` | Heading |
| `**bold**`, `_italic_`, `~~strike~~`, `` `code` `` | Text formatting |
| `[text](https://…)` | Link |
| `https://…` typed as is | Smart link |
| `- item`, `1. item` (indent to nest) | Lists |
| `- [ ] todo` / `- [x] done` | Task list |
| ```` ```js ```` … ```` ``` ```` | Code block |
| `> quote` | Quote |
| `> [!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!CAUTION]`, `[!IMPORTANT]` | Info, success, warning, error, note panels |
| `\| a \| b \|` tables | Table |
| `---` | Divider |
| `![alt](https://…/image.png)` | External image |
| `@` then pick a person → `@[Marie Dupont]` | Mention |
| `:status[IN REVIEW]{color=yellow}` (colors: neutral, purple, blue, red, yellow, green) | Status lozenge |
| `:date[2026-12-24]` | Date |
| `:rocket:` (type `:` to search) | Emoji |

## Mentions

Type `@` and pick a person from the suggestions: the editor writes `@[Their Name]`.
You can copy, move or delete a mention like normal text. A name typed by hand that the
app can't match to a person blocks saving, so mentions never silently turn into text.

## Grey chips

Some Jira elements have no Markdown equivalent: attached images, expands, tables with
merged or coloured cells, underlined or coloured text, custom emojis.
They appear as **grey chips**. They are saved back exactly as they were. You can move a
chip, or delete it with one Backspace; you can't edit its inside. Edit those elements in
Jira's normal editor.

## FAQ

**Is my content changed when I just open and save?**
No. Opening and saving without changes gives back the exact same description.

**Someone edited the issue while I was typing.**
The app won't overwrite their change. Copy your text, click **Reload**, and apply your
edit again.

**I don't see "Edit in Markdown".**
It only shows if you can edit the issue. **Copy as Markdown** is available to everyone who
can view it.

**The editor is read-only with a yellow banner.**
Your site's licence for the app is inactive, or an admin hasn't given you access. Ask a
Jira admin.

**Copy says the clipboard is blocked.**
Some browsers block it inside Jira dialogs. The Markdown is then selected for you: press
`Ctrl+C` (`⌘C` on Mac).

**Can I edit comments in Markdown?**
Not yet. It's on the roadmap.

**How do I undo a save?**
Use the issue's **History**: Jira keeps every description change.
