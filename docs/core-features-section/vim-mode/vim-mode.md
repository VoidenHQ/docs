---
id: vim-mode
title: Vim Mode
sidebar_label: Vim Mode
---

# Vim Mode

Vim mode gives you Vim keybindings in Voiden's editors. Move with `h` `j` `k` `l`, delete a line with `dd`, change a word with `cw`, and save with `:w`, without reaching for the mouse.

It's **off by default**, so nothing changes until you turn it on.

:::caution Beta only
Vim mode is only available in the Voiden beta (2.5.1-beta.1 and later), not in the stable release yet. It may change before it ships.
:::

---

## Turn it on

1. Open **Settings → Editor**.
2. Switch on **Vim mode**.

![The Vim mode toggle in Settings, under Editor](/img/vim-mode/settings-toggle.png)

Every open editor switches at once. You don't need to reopen tabs, and unsaved edits stay as they are. Switch it off the same way to go back to normal typing.

---

## Where it works

| Editor | Where you'll see it |
| --- | --- |
| **`.void` documents** | The text of a `.void` file: paragraphs, headings, URLs and table cells. |
| **Code areas inside `.void` files** | Request bodies (JSON), scripts and GraphQL queries. |
| **Other files** | Markdown, JSON, YAML and other code files you open in a tab. |

---

## The mode indicator

The current mode shows at the bottom of the window, in the status bar:

| Shows | Mode |
| --- | --- |
| `-- NORMAL --` | Move around and run commands. Every file starts here. |
| `-- INSERT --` | Type text as usual. |
| `-- REPLACE --` | Typed characters overwrite the ones under the cursor. |
| `-- VISUAL --` | Select characters. |
| `-- V-LINE --` | Select whole lines. |
| `-- V-BLOCK --` | Select a rectangle. Code areas and other files only. |

![The status bar showing NORMAL mode](/img/vim-mode/status-bar-normal.png)

![INSERT mode in the status bar, with the cursor in the text](/img/vim-mode/status-bar-insert.png)

In Visual mode the selected text is highlighted:

![VISUAL mode in the status bar, with a selection in the text](/img/vim-mode/status-bar-visual.png)

The indicator is display only. You turn Vim on and off in Settings, not from the status bar. Messages such as `Saved` or `pattern not found` appear next to the mode for a few seconds.

---

## Commands in `.void` documents

### Move

| Keys | What it does |
| --- | --- |
| `h` `j` `k` `l` | Left, down, up, right. |
| `w` `b` `e` | Next word, previous word, end of word. |
| `W` `B` `E` | The same, counting only whitespace as a word break. |
| `0` `^` `$` | Start of line, first non-blank character, end of line. |
| `gg` `G` | Start and end of the document. |
| `{` `}` | Previous and next paragraph. |
| `%` | Jump to the matching bracket. |
| `f` `F` `t` `T` + a character | Find a character on the line. `;` and `,` repeat it. |
| `H` `M` `L` | Top, middle and bottom of the screen. |
| `Ctrl+d` `Ctrl+u` | Half a page down and up. |
| `Ctrl+f` `Ctrl+b` | A full page down and up. |
| `zz` | Scroll so the cursor line is in the middle. |

Add a number first to repeat a command, for example `3j` or `2w`.

### Edit

| Keys | What it does |
| --- | --- |
| `i` `a` | Insert before or after the cursor. |
| `I` `A` | Insert at the start or end of the line. |
| `o` `O` | Open a new line below or above. |
| `x` | Delete the character under the cursor. |
| `r` + a character | Replace one character. `R` starts Replace mode. |
| `~` | Flip the case of the character. |
| `J` | Join the next line onto this one. |
| `>>` `<<` | Indent and outdent the line. |
| `u` `Ctrl+r` | Undo and redo. |
| `.` | Repeat the last change. |
| `Esc` or `Ctrl+c` | Back to Normal mode. |

### Operators

Combine an operator with a motion or a text object, as in Vim.

| Keys | What it does |
| --- | --- |
| `d` | Delete. `dd` deletes the line, `D` deletes to the end of the line. |
| `y` | Yank (copy). `yy` copies the line, `Y` also copies the line. |
| `c` | Change (delete and start typing). `cc` changes the line, `C` changes to the end. |
| `s` | Delete the character and start typing. |
| `p` `P` | Paste after or before the cursor. |

Examples: `dw` deletes a word, `d$` deletes to the end of the line, `ci"` changes the text inside quotes, and `da(` deletes a bracketed group.

**Text objects.** After `d`, `y` or `c`, type `i` (inside) or `a` (around) and one of:

| Object | Meaning |
| --- | --- |
| `w` | A word. `aw` also takes the space next to it. |
| `"` `'` `` ` `` | Text in quotes. `da"` also takes the space next to the quotes. |
| `(` or `)` | Text in parentheses. |
| `[` or `]` | Text in square brackets. |
| `{` or `}` | Text in curly brackets. |
| `<` or `>` | Text in angle brackets. |

### Select

| Keys | What it does |
| --- | --- |
| `v` | Start selecting characters. |
| `V` | Start selecting whole lines. |

Move to extend the selection, then use `d`, `y` or `c` on it. `Esc` cancels. Block selection (`Ctrl+v`) is available in code areas and other files, but not in `.void` text.

### Search and marks

| Keys | What it does |
| --- | --- |
| `/` + text, then `Enter` | Search forward. The message shows `3/7`, which is match 3 of 7. |
| `n` `N` | Next and previous match. |
| `*` | Search for the word under the cursor. |
| `m` + a letter | Set a mark. |
| `` ` `` or `'` + a letter | Jump back to the mark. |

All matches are highlighted, and the status bar shows which one you're on:

![A search for token with every match highlighted and 3/7 in the status bar](/img/vim-mode/search.png)

### Commands with `:`

Press `:`, type the command and press `Enter`. `Esc` cancels. In a code area the prompt opens at the bottom of the editor.

![The : prompt open at the bottom of a JSON body, with :w typed](/img/vim-mode/command-line.png)

| Command | What it does |
| --- | --- |
| `:w` | Save the file. `:write` and `:x` do the same. |
| `:wq` | Save the file. Voiden can't close the tab for you, so close it with **Cmd/Ctrl+W**. |
| `:q` | Doesn't close anything. A message reminds you to close the tab with **Cmd/Ctrl+W**. |
| `:3` | Go to line 3. `:$` goes to the last line. |
| `:noh` | Clear the search highlights. |

Any other command shows `Not an editor command`.

---

## Moving between text and blocks

A `.void` file mixes text with blocks that have their own editor, such as a JSON body, a script or a table. Vim mode connects the two:

- Press `j` or `k` at the edge of the text, and the cursor moves **into** the next block.
- Press `j` on the last line of a code area, or `k` on its first line, and the cursor moves **out** to the text or block next to it.

You can work through a whole request with the keyboard.

![Moving with j and k from text into a code block and back out](/img/vim-mode/move-into-block.gif)

### Protected lines

Line commands leave the structured parts of a request alone, such as the URL line. `dd` on a URL line does nothing, and a line selection that crosses a request deletes only the paragraphs around it. A request can't be damaged by a stray delete.

---

## Code areas and other files

Markdown, JSON, YAML, other code files and the code areas inside `.void` files use a full Vim emulation. The commands above work there, and the same `:w`, `:wq` and `:q` commands apply. `:w` saves the file you're in.

---

## Clipboard

Yanked and deleted text is also placed on your **system clipboard**, and `p` can paste text you copied from another app. You don't need a special register such as `"+`.

---

## Good to know

- **Saving.** `:w` uses Voiden's normal save, so it respects locked projects. It saves the active tab. Auto Save, if you have it on, still works.
- **Popups.** Voiden's popup lists, such as the slash menu and variable suggestions, keep `Esc`, `Enter`, `Tab` and the arrow keys. Vim handles the rest, so they still work while Vim is on.
- **Keyboard shortcuts.** In `.void` text, `Cmd` shortcuts and Voiden's `Ctrl` shortcuts, such as `Ctrl+s`, `Ctrl+z`, `Ctrl+a` and `Ctrl+v`, still go to Voiden. The Vim keys `Ctrl+r` (redo), `Ctrl+d`, `Ctrl+u`, `Ctrl+f` and `Ctrl+b` (scrolling) work as in Vim.
- **Not every Vim command is supported in `.void` text.** The tables above list what works there. Code areas and other files use a fuller Vim, so a command that does nothing in `.void` text may work there.
