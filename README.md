# Marvelous

## Start Here: Clone the Repository

The easiest way to follow along is to make your own local copy of this
repository. Open a terminal and run:

```bash
git clone git@github.com:nkoane/marvelous.git
cd marvelous
```

If SSH is not configured, use the HTTPS URL instead:

```bash
git clone https://github.com/nkoane/marvelous.git
cd marvelous
```

This repository contains several versions of the same small HTML/CSS/JavaScript
site. Each Git branch represents a step in the development process. Use the
branches to compare approaches and learn how the site changes over time.

## Branches

The branches build on one another in this order:

| Branch | What it demonstrates |
| --- | --- |
| `main` | The starting version: one page with one image, a quote, and a logo. |
| `multiple-pages` | Adds a second HTML page, `two.html`. The image on the first page links to it. The second page links toward a future third page, which is not included in this checkpoint yet. |
| `single-page` | Combines the pages into one long scrolling page with three sections and three images. |
| `single-page-anchor` | Uses HTML anchor links such as `#two` and `#three` to move between sections. |
| `dom-js` | Adds JavaScript. Clicking the image cycles through the gallery and updates the number and copyright text. A loading state is shown while an image loads. |

The branches are learning checkpoints, not separate projects. The later
branches generally contain the changes from the earlier steps.

## Before You Start

You need:

- Git
- A web browser
- A code editor
- Optional: Python, if you want to run the local server shown below

## View a Version

Start with the first version:

```bash
git switch main
```

Then open `index.html` in a browser. For the most reliable results, run a
small local web server from the project folder:

```bash
python3 -m http.server
```

Visit <http://localhost:8000> in your browser. Stop the server with `Ctrl+C`.

## Switch Between Versions

List the local branches:

```bash
git branch
```

The branch with `*` beside it is the branch you are currently using.

Switch to another version with `git switch`:

```bash
git switch multiple-pages
git switch single-page
git switch single-page-anchor
git switch dom-js
```

After switching, refresh the browser. The files in the working folder now show
the version belonging to that branch.

To return to the starting version:

```bash
git switch main
```

If a branch exists on GitHub but not on your computer, download the latest
branch information first:

```bash
git fetch origin
git switch --track origin/branch-name
```

Replace `branch-name` with the branch you need, for example
`single-page-anchor`.

## Important: Uncommitted Changes

Git may refuse to switch branches if your edits would be overwritten. Check
your current state first:

```bash
git status
```

If you want to keep your work, commit it:

```bash
git add .
git commit -m "Describe my changes"
```

If you are not ready to commit, temporarily store the changes:

```bash
git stash
git switch dom-js
```

Restore the stored changes later with:

```bash
git stash pop
```

Do not use `git reset --hard` unless you intentionally want to permanently
delete your uncommitted changes.

## Suggested Learning Path

Explore the branches in this order:

1. `main`: inspect the basic HTML structure and CSS grid.
2. `multiple-pages`: compare `index.html` with `two.html` and follow the links.
3. `single-page`: see how multiple documents become one scrolling document.
4. `single-page-anchor`: inspect the section IDs and anchor links.
5. `dom-js`: read `main.js` and see how the DOM changes when the image is clicked.

Useful commands for comparing versions:

```bash
git diff main..multiple-pages
git diff single-page..single-page-anchor
git log --oneline --all --decorate
```

## Main Files

- `index.html`: the page structure and content
- `main.css`: layout, typography, scrolling, and loading-state styles
- `main.js`: gallery behavior in the `dom-js` version
- `fotos/`: images used by the site
- `images/`: the site logo

## Troubleshooting

If the browser does not show the version you selected:

1. Confirm the branch with `git branch`.
2. Refresh the page, or restart the local server.
3. Make sure the server is running in the repository folder.
4. Visit <http://localhost:8000/index.html> directly.

If you see a message saying that local changes would be overwritten, follow the
uncommitted-changes instructions above before switching branches.
