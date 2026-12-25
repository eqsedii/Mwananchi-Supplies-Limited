WEBSITE DISABLED NOTICE — DEPLOYMENT NOTES

This package uses the GIF supplied by the user.

Contents:
- index.html — main notice page
- 404.html — notice for unknown paths on GitHub Pages
- assets/notice.gif — supplied animated GIF

To make the notice replace the live website:
1. Back up/download the current website first.
2. Replace the files in the repository's published folder with the contents
   of this package. For a root-based GitHub Pages site, that is usually the
   repository root.
3. Remove the old published HTML/pages and assets from that published output;
   otherwise old pages may remain directly accessible.
4. Commit and push, then wait for GitHub Pages to redeploy.

GitHub Pages serves 404.html for unknown paths, but it does not provide
server-side rewrite rules that automatically override every existing file.
A clean published output containing only this notice is needed to prevent
old page files from remaining reachable.

Use only if you are authorized to change the repository/site and in line with
your agreement with the owner. Keep a backup so the original site can be
restored when the matter is resolved.
