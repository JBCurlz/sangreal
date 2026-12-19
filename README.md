# Book Cover Page

A static page: one background image with book covers placed on it. Click (or tap) a cover to enlarge it, read its details, and close it with the X, a click outside the panel, or Esc.

## Files

- `index.html` - page structure
- `styles.css` - layout and styling
- `app.js` - behavior (you normally don't need to edit this)
- `books.js` - **the book list. This is the file you edit.**
- `images/` - background and cover images

## Editing book information

Open `books.js`. Each book is one block:

```js
{
  "id": "book-01",
  "title": "Title of the book",
  "author": "Author name",
  "description": "A paragraph about the book.",
  "link": "https://example.com/more-info",   // optional; leave "" for no link
  "image": "images/cover-01.webp",
  "alt": "Cover of Title of the book",
  "position": { "x": 1.81, "y": 4.01, "w": 18.51, "h": 20.64 }
}
```

- Change `title`, `author`, `description`, `link`, and `alt` as you like.
- To add a book, copy a block, give it a new `id`, add its cover image to `images/`, and set `image` to its path. The `position` values control where the cover sits on the background (percent of the page). Adjust them only if you want to move a cover.
- To remove a book, delete its block.
- Keep the commas between blocks and the quotation marks intact. Quotes inside text must be escaped with a backslash, e.g. `\"`.

## Hosting

**GitHub Pages**
1. Create a new repository and upload all the files here (keep the folder structure).
2. In the repository, go to Settings → Pages.
3. Under "Build and deployment", choose "Deploy from a branch", select `main` and `/ (root)`, and save.
4. Your page will be at `https://<your-username>.github.io/<repository-name>/`.

**Netlify**
1. Go to app.netlify.com and choose "Add new site" → "Deploy manually".
2. Drag the unzipped folder onto the page.
3. Netlify gives you a live link right away. You can rename it under Site settings.

**Embedding in an existing site**
Copy `styles.css`, `app.js`, `books.js`, and `images/` into your site. Then include the stage and detail markup from `index.html` in the page where you want it, with the script tags after it.

## Testing locally
Double-click `index.html` to open it directly. It works offline because the book data is in `books.js` rather than a separate fetch.
