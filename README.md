# Aashika OS: how to edit this site

You don't need to know how to code to change the words on this site.
Every sentence you see lives in a file in this folder.

## The quickest way to find anything
Open the whole folder in a text editor (for example VS Code), press
Ctrl+Shift+F (Cmd+Shift+F on a Mac) and search for a few exact words you
can see on the page. That shows you the file and the line to change.

## Where the common things live

| What you see | File |
|---|---|
| Your name, email, social links | `content/site.js` |
| The five cards in the footer | `content/navigation.js` |
| Case study headlines, key facts, card notes, stage takeaways | `content/projects.js` (its top explains every part) |
| The proof lines in the homepage skills diagram | `content/skills.js` |
| The Building page entries | `content/building-aashika.js` |
| The big number badges on the homepage cards | `index.html` (search for the text) |
| Resume page | `resume.html` (search for the text) |
| Playground projects | `playground.html` (search for the project name) |
| After Hours scenes | `after-hours.html` (search for the scene name) |
| The case study panels themselves | `panels/*.js`. These reproduce your original designs, so edit with care |

## Rules that keep it working
1. Only change words inside quotes. Keep the quotes, commas and brackets.
2. For an apostrophe inside double quotes, use a curly one: ’
3. Don't use em dashes (house style).
4. After editing a case study's headline, facts or key facts in
   `content/projects.js`, its shareable page (`respectly.html`,
   `3bhuvan.html`, `kibitzxr.html`) needs regenerating. See
   `notes/HOW_TO_UPDATE_THIS_PORTFOLIO.md`, or ask Claude.

## Checking your change
Open `index.html` in a browser, or publish with `Publish-AashikaOS.ps1`
and check the live site. If a page goes blank after an edit, a quote or
comma was probably removed: undo the last change.
