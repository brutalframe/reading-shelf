# How to change your reading program

Everything about the program is in one file, `program.js`: the books, dates, questions, years and stash. You can edit it on GitHub in your browser, with nothing to install.

## Contents

1. [Make a change](#make-a-change)
2. [How program.js is laid out](#how-programjs-is-laid-out)
3. [Dates and deadlines](#dates-and-deadlines)
4. [Names and questions](#names-and-questions)
5. [Books](#books)
6. [Readings](#readings)
7. [Turning an outline into a real year](#turning-an-outline-into-a-real-year)
8. [The stash](#the-stash)
9. [What happens to your notes and progress](#what-happens-to-your-notes-and-progress)
10. [If something goes wrong](#if-something-goes-wrong)
11. [The widget](#the-widget)
12. [Colours and other looks](#colours-and-other-looks)
13. [Where your notes are stored](#where-your-notes-are-stored)
14. [Getting help from someone else](#getting-help-from-someone-else)

## Make a change

1. Open https://github.com/brutalframe/reading-shelf and sign in.
2. Click `program.js`.
3. Click the pencil icon (Edit this file) at the top right of the file.
4. Make your change. On a laptop, Ctrl+F or Cmd+F helps you to find a book or a date.
5. Click **Commit changes**, write a few words about what you changed, and confirm.
6. Wait a minute or two, then close and reopen the app while you are online.

If the old version still shows, close and reopen the app once more.

You do not need to edit the file when you fall behind or get ahead. The app asks what you want to do and moves the dates itself. "Undo it" at the bottom of the Shelf takes back the last of those changes.

## How program.js is laid out

The file has four parts, in this order:

| Part | What it holds |
| --- | --- |
| `warmup` | The Warburton warm-up. Leave it in, even after you finish it. |
| `years` | Each year, its terms, and the readings in each term. |
| `books` | Every book that a reading uses. |
| `stash` | The harder books, in groups. |

One reading looks like this:

```js
{ id: "b1", name: "Republic 1, 2",
  read: { republic: ["Book 1", "Book 2"] },
  question: "Is justice only what suits the strong?" },
```

- `id` is a private label. Your page for this reading is attached to it, so do not change it.
- `name` is the short name on the Shelf. Keep it under about 15 characters so that it fits on a phone.
- `read` says which book, and which parts of it. `republic` is the book's id in the `books` list.
- `question` is the question in large type, and the prompt on your page.

Four rules about punctuation:

- Text goes between straight double quotes: `"like this"`.
- Every item ends with a comma after its closing bracket.
- For quotation marks inside a text, use curly ones: `“state of nature”`. A straight `"` would end the text early.
- Lines that start with `//` are comments. The app ignores them.

## Dates and deadlines

Dates are written as year-month-day: `"2027-04-05"` is 5 April 2027.

You set the start of each term. The readings then follow one another, and each lasts 14 days unless you say otherwise. A deadline is the last day of a reading.

### Give a reading more or less time

Add `days` to it:

```js
{ id: "b0", name: "Meno", days: 21,
  read: { meno: "all", carroll: "all" },
  question: "What does Socrates do to Meno’s first definition of virtue?" },
```

*Meno* now takes three weeks, and the rest of the term moves by one week. That uses up the week off before Term 2.

### Move a whole term

Change its `start`:

```js
{ name: "The moderns", start: "2027-04-12", readings: [
```

Only that term moves. A term cannot start before the one before it has ended. If the dates overlap, the app tells you which ones.

### Make a longer break

Start the next term later. Any days between two terms count as time off, and the app uses them first when you run late.

### If you already moved dates in the app

A delay that you chose in the app is added on top of the dates in the file. If a date looks a week too late after an edit, that is probably why.

## Names and questions

Change the text between the quotes. This is always safe, at any time:

- the `name` or `question` of a reading
- the `title` or `author` of a book
- the `name` of a term or a year

## Books

There are two kinds.

**A book that you track by percentage** has no parts. This suits Kindle books:

```js
meno: { title: "Meno", author: "Plato" },
```

**A book that you tick off** has a list of parts:

```js
republic: { title: "Republic", author: "Plato",
  parts: ["Book 1", "Book 2", "Book 5", "Book 6", "Book 7"] },
```

### Add a book

1. Add a line to `books`. Choose an id that is short, in lower case, with no spaces or accents, and not used yet:

   ```js
   crito: { title: "Crito", author: "Plato" },
   ```

2. Add it to the `read` of a reading. `"all"` means the whole book, or every part in its list:

   ```js
   read: { meno: "all", carroll: "all", crito: "all" },
   ```

### Ask for only some parts

List them, spelled exactly as they are in `books`:

```js
read: { republic: ["Book 5", "Book 6", "Book 7"] },
```

This only works for a book that has parts. For a percentage book, write `"all"`. If you read only a section of a large ebook, open the book in the app and use "Is it part of a larger ebook?" to say where the section starts and ends.

### Add chapters to a book

Add the new parts **at the end** of the list, even if that is out of order:

```js
parts: ["Chapter 1", "Chapter 3", "Chapter 2"] },
```

The app remembers "the second part is ticked", not "Chapter 3 is ticked". If you put a new part in the middle or delete one, your ticks and notes shift to the wrong chapters. Before you have ticked anything or written a note on the book, any order is fine.

### Swap a book for another

Add the new book to `books`, then change the id in the reading's `read`. Leave the old book in the `books` list, so that nothing you wrote about it goes missing.

## Readings

### Add one

Copy an existing reading, paste it where you want it in the term, and change all of its fields. Give it an `id` that has never been used, such as `"2027-extra1"`:

```js
{ id: "2027-extra1", name: "Crito",
  read: { crito: "all" },
  question: "Should Socrates have escaped?" },
```

It takes 14 days unless you add `days`, and it pushes the rest of the term back. You will probably need to move the next term's `start`, or shorten another reading.

A term can have any number of readings. Six is only the number we started with.

### Remove one

Delete everything from its opening `{` to its closing `},`. If you wrote a page for it, the page moves to "Your essays" on the Pages screen.

### Change the order

Cut a reading and paste it somewhere else, in the same term or another. Its page and ticks go with it, because they follow its `id`.

## Turning an outline into a real year

2028, 2029 and 2030 are outlines: names only, no dates. An outline term looks like this:

```js
{ name: "Ethics", outline: ["Mill, 1 and 2", "Mill, 4 and 5", "Groundwork 1", "Groundwork 2", "Wollstonecraft", "Nietzsche"] },
```

To make it real, replace `outline` with a `start` and a list of `readings`:

```js
{ name: "Ethics", start: "2028-01-03", readings: [
  { id: "2028-1", name: "Mill, 1 and 2",
    read: { mill: ["Chapter 1", "Chapter 2"] },
    question: "Is pleasure the only thing worth wanting?" },
  { id: "2028-2", name: "Mill, 4 and 5",
    read: { mill: ["Chapter 4", "Chapter 5"] },
    question: "Can Mill’s view explain justice?" },
]},
```

Then add the new books to `books`:

```js
mill: { title: "Utilitarianism", author: "Mill",
  parts: ["Chapter 1", "Chapter 2", "Chapter 4", "Chapter 5"] },
```

- You can do one term at a time. The others stay as outlines until you get to them.
- Put the year in each `id` (`2028-1`, `2028-2`). Ids from an earlier year cannot be used again.
- Leave the 2027 readings in the file, so that you keep your pages and progress.
- With 14-day readings, six of them take 12 weeks. Starting each term 13 weeks after the last leaves a week off.
- If you finish 2027 with readings still open, the app asks about those first.

To add a year after 2030, copy a whole year, from `{ year:` to its closing `]},`, and change the year, names and ids.

## The stash

Each group has a name and its own books. `when` is the hint that shows after the author:

```js
{ group: "Brazil", books: {
  xprado: { title: "Formação do Brasil contemporâneo", author: "Caio Prado Júnior", when: "2029" },
}},
```

Stash books start with `x` only to keep their ids apart from the others. A book's id can appear once in the whole file, either in `books` or in `stash`.

To move a stash book into the program, cut its line from `stash`, paste it into `books`, and keep the same id. Your progress and notes stay with it.

## What happens to your notes and progress

Your notes, ticks and pages are stored in your account, not in `program.js`, so a mistake in the file cannot delete them. The file decides where they show up:

| If you | Then |
| --- | --- |
| Change a name, title, question or date | Nothing else changes |
| Move a reading | Its page and ticks move with it |
| Change a reading's `id` | Its page moves to "Your essays" and the reading starts with an empty one |
| Change a book's `id`, or delete the book | Its ticks and notes stop showing. They come back if you restore the id |
| Reorder or delete a book's parts | Ticks and notes land on the wrong parts |
| Add or remove a book's whole `parts` list | Its progress starts again from zero |

## If something goes wrong

### The app says "There's a mistake in the program file"

It tells you what is wrong, for example a book that is not in the list, a part that is misspelled, or two terms that overlap. If it gives a line number, look at that line and at the one above it. The usual cause is a missing comma or quote mark.

Fix the file on GitHub, wait a minute or two and reopen the app.

### You want the old version back

1. On GitHub, open `program.js` and click **History**.
2. Click the version from before your change, then open the full file at that version.
3. Copy all of it.
4. Go back to the current `program.js`, click the pencil, select everything, paste, and commit.

### The change does not show up

- Check the **Actions** tab on GitHub. The newest entry should have a green tick.
- Close the app fully and reopen it while you are online. On a slow connection it opens the saved copy first, and shows the new one the next time.

## The widget

The iPhone widget reads the same `program.js` as the app, so one edit updates both. It checks for a new version a few times a day. iOS decides exactly when, so a change can take some hours to appear there.

- **It does not know about delays that you chose in the app**, such as "Move everything a week". Those are saved in your account, which the widget cannot open. If you want the widget to show a new date, change the date in `program.js` as well, and use "Undo it" in the app so that the delay is not counted twice.
- **If there is a mistake in `program.js`**, the widget keeps showing the last version that worked.
- **If you rename or move the repository**, the widget loses the file. Its address is written near the top of `widget.js`, inside the widget's artifact in Claude.

Its design is part of that artifact and does not follow changes to `app.css`. To change how it looks, open the "Reading Shelf" widget under Artifacts in Claude and ask there.

## Colours and other looks

**Colours** are near the top of `app.css`, in lines like this:

```css
--bg:light-dark(#FFFFFF,#1D1D1C);--ink:light-dark(#000000,#D8D7D1);
```

The first colour in each pair is for light mode and the second is for dark mode.

| Name | What it colours |
| --- | --- |
| `--bg` | Windows and the menu bar |
| `--ink` | Text and lines |
| `--mute` | Small grey text |
| `--d1`, `--d2` | The two colours of the dotted desktop |
| `--night` | The sky behind the moon |
| `--moon` | Lines and text on the sky |
| `--link` | Links |

The moon itself is drawn in `app.js`. Search for `[216,215,209]`, which is its dark mode colour as red, green and blue.

**The laptop layout** is the section of `app.css` that starts with `a laptop: a full desk`. It applies when the window is at least 1000 pixels wide.

**The icon** is the four `asterisk` pictures in the `icons` folder. To change it, upload new pictures with the same names and sizes. On the iPhone, delete the app from the Home Screen and add it again to see the new icon.

**If you add, remove or rename a file**, also open `sw.js`, correct the list of files at the top, and raise the number in `shelf-13` by one. Editing `program.js` or `app.css` does not need this.

## Where your notes are stored

They are on each device that you use, and in the `reading_docs` table of your Supabase project, **garden**.

**If the app keeps saying that it can't reach your notes online**, the project may be paused. Supabase pauses free projects after about a week with little activity, and emails you about a week before it does.

1. Go to https://supabase.com/dashboard and open the project.
2. Click **Resume project** and confirm.

Do this within 90 days. After that, the project can no longer be resumed with one click. Meanwhile the app keeps working on your devices and syncs when the project is back.

**To make a backup**, open the project's SQL Editor, run this, and download the result as a CSV file:

```sql
select id, data, updated_at from reading_docs where not deleted;
```

**Keep the repository safe.** It is public, so anyone can read the files in it. Never put a password or a Supabase secret key in it, and don't write private notes in `program.js`. The key in `config.js` is meant to be public.

## Getting help from someone else

Any programmer, or any AI assistant, can work on this. Give them the link to the repository and this summary:

> A plain HTML, CSS and JavaScript app with no build step, on GitHub Pages. `program.js` holds the reading program, `app.js` the app, `app.css` the design. Notes are saved in the browser first, then synced to one Supabase table with row-level security. Please keep the existing ids in `program.js` and the order of each book's parts, because saved progress depends on them.
