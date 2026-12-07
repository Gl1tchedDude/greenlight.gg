# Greenlight Gaming

A responsive gaming blog with practical setup guides, competitive gaming tips, co-op ideas, and advice for more comfortable gaming sessions. Built with HTML, CSS, and vanilla JavaScript.

## Pages

- `index.html` — Home page
- `about.html` — About Greenlight Gaming
- `services.html` — Reviews, guides, news, and community
- `blog/index.html` — Article list with search and category filters
- `blog/post1.html`–`blog/post5.html` — Gaming articles

## Run locally

Open `index.html` in a web browser. The page and images use external Google Fonts and Unsplash URLs, so an internet connection is needed for those assets.

## Publish for free with GitHub Pages

1. Create a GitHub account if you do not already have one.
2. Create a **public** repository, for example `greenlight-gaming`.
3. Upload the **contents** of this folder to the repository's main branch. Make sure `index.html` is at the repository root, next to `about.html` and `services.html`.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and the `/(root)` folder, then save.
7. Wait for the deployment to finish. GitHub will show the website URL in the Pages settings. It usually looks like `https://YOUR-USERNAME.github.io/greenlight-gaming/`.

After publishing, future changes pushed to the selected branch will be published by GitHub Pages. It may take a few minutes for a change to appear.

## Current limitations

- Newsletter signup is not connected to an email service yet. The page currently says so rather than claiming an address was subscribed.
- Guest-post submissions are not connected to a form service yet.
- Article images are loaded from Unsplash URLs rather than stored in this repository.

## Adding an article

Create a new page in the `blog` folder, following the structure of an existing `post*.html` file. Add a card linking to it in `blog/index.html`; if you want it featured on the homepage, add a card in `index.html` too. Keep image alt text descriptive and use a category that matches the blog page's filter buttons.
