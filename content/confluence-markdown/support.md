# Support & documentation — Native Markdown Editor for Confluence

**Contact:** support@origami-labs.fr. We answer in English or French, usually within 2 business
days. Please include your site URL (`xxx.atlassian.net`), a link to the page and a screenshot.

## Getting started

1. Open any page or blog post.
2. Click **•••** (top right) → **Edit in Markdown** to edit the page, or
   **Copy as Markdown** to copy it.
3. In the editor, write Markdown on the left; the preview, with Mermaid diagrams, is on the
   right. **Publish** writes the real Confluence page, as a new version.

There is no macro: the page stays a normal Confluence page that anyone can read and edit
without the app.

## Insert menu

Type `/` at the start of a line or after a space to open the insert menu: Mention, Status,
Date, Emoji, Heading, lists, Task list, Code block, Quote, panels, Table, Divider and
Mermaid diagram. Keep typing to filter, press Enter to insert. The menu writes the Markdown
for you, so you don't need to learn the syntax below.

## What you can write

| Markdown | In Confluence |
|---|---|
| `## Title` | Heading |
| `**bold**`, `_italic_`, `~~strike~~`, `` `code` `` | Text formatting |
| `[text](https://…)` | Link |
| `- item`, `1. item` (indent to nest) | Lists |
| `- [ ] todo` / `- [x] done` | Task list |
| ```` ```js ```` … ```` ``` ```` | Code block |
| `> quote` | Quote |
| `> [!NOTE]`, `[!TIP]`, `[!WARNING]`, `[!CAUTION]`, `[!IMPORTANT]` | Info, success, warning, error, note panels |
| `\| a \| b \|` tables | Table |
| `---` | Divider |
| `@` then pick a person → `@[Marie Dupont]` | Mention |
| `:status[IN REVIEW]{color=yellow}` | Status lozenge |
| `:date[2026-12-24]` | Date |
| `:rocket:` | Emoji |
| ```` ```mermaid ```` … ```` ``` ```` | Mermaid diagram |

## Layouts and expands

Page layouts (columns) and expand blocks appear as blue markers, such as `▦ Column 2` or
`▸ Details` … `▸ End of expand`. The text between the markers is normal Markdown that you
can edit. The markers are forgiving: if you delete an end marker, the block closes before
the next layout or at the end of the page; if you delete a start marker, the text stays.
Nothing is lost.

## Images and pasted text

Paste a screenshot or drop an image in the editor: it is attached to the page and shown as a
grey chip, then published as a normal Confluence image. Text pasted from Google Docs, Word
or a web page is turned into Markdown.

## Grey chips

Some Confluence elements have no Markdown equivalent: macros (table of contents, Jira
issues, excerpts…), images, tables with merged cells, inline comments, centred paragraphs
and decisions. They appear as **grey chips** and are published back exactly as they were.
You can move a chip, or delete it with one Backspace; you can't edit its inside. Edit those
elements in Confluence's normal editor.

## Mermaid diagrams

Write a ` ```mermaid ` block: the editor draws it in the preview. On the published page,
Confluence shows the block as code, and readers click **Diagrams** under the page title to
see every diagram of the page drawn.

## FAQ

**Someone published the page while I was editing.**
The app re-reads the page before publishing and won't overwrite their version. Copy your
text, click **Reload**, and apply your edit again.

**I don't see "Edit in Markdown".**
It only shows if you can edit the page. **Copy as Markdown** is available to everyone who
can view it.

**The editor is read-only with a yellow banner.**
Your site's licence for the app is inactive, or an admin hasn't given you access. Ask a
Confluence admin.

**Copy says the clipboard is blocked.**
Some browsers block it inside Confluence dialogs. The Markdown is then selected for you:
press `Ctrl+C` (`⌘C` on Mac).

**How do I undo a publish?**
Open the page's **Page history**: Confluence keeps every version.
