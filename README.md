# Jaeyoung Huh — Academic homepage

Open `index.html` in a browser to preview. No dependencies or build steps.

## Publish on GitHub Pages
1. Create a public repository named `YOUR-GITHUB-USERNAME.github.io`.
2. Upload `index.html` and optionally `.nojekyll` to the root of the repository on `main`.
3. Settings → Pages → Build and deployment → Deploy from a branch → `main` → `/ (root)` → Save.
4. Open `https://YOUR-GITHUB-USERNAME.github.io` once published.

## Customize before publishing
- The introduction and research-interest descriptions are suggested wording. Review them.
- The photo currently uses the public UCSD ARCLab profile image URL; replace it with your own `profile.jpg` and change the `<img src>` to `profile.jpg` for reliable hosting. If the remote photo fails, initials are shown.
- Add your GitHub profile and CV PDF links in the `links` section (not supplied in this draft).
- Edit the publication entries directly in HTML. Selected papers are repeated in the full journal list intentionally; update both when needed.
- Journal issue years are used for the 2026 CMIG, 2024 JBHI and 2023 MedIA articles, instead of online-first dates on the old website.
- Google Scholar could not be fetched directly; publication list is based on your existing public website with selected publisher/PubMed checks. It is not a complete verified Scholar export; check for missing or updated records. No citation counts are included. Unpublished/under-review work is not included.
- Links marked Scholar search are title searches, not verified direct publisher links.
- Add your own paper thumbnails, project pages, news, and current CV if desired.

## Sources
- https://sites.google.com/view/jaeyounghuh
- https://ucsdarclab.com/lab-life/team/
- https://scholar.google.com/citations?user=jT1cYdQAAAAJ&hl=en
- https://pubmed.ncbi.nlm.nih.gov/41477975/
- https://pubmed.ncbi.nlm.nih.gov/40031163/
- https://pubmed.ncbi.nlm.nih.gov/38133977/
- https://pubmed.ncbi.nlm.nih.gov/36327653/
- https://doi.org/10.1371/journal.pone.0348137


## Publication thumbnails
All 24 publication entries and the selected entries have thumbnail slots. Local images in `assets/papers/` override remote links. For example, `ice-guidance.png` or `ice-guidance.gif`. See `figure-sources.json` for each ID and figure source. Some source URLs refer to earlier related preprints and are identified as such; if a remote image cannot load, the website shows a placeholder. Review publication permissions and replace with approved originals before deploying. `python3 fetch_figures.py` optionally downloads linked files on a network-enabled machine; it skips related preprints and does not overwrite local files.

## Crop actual paper figures (new)
The package does not contain downloaded figure bytes: network access was blocked in the creation environment. Seven PDF crop recipes were selected from inspected paper page renders; three more use publisher/preprint figure URLs. Some entries share a related preprint image and are labeled accordingly. Twelve of 24 publication IDs are targeted by these recipes (including two related aliases); remaining entries require originals. The script has not been tested end-to-end against live PDFs in this environment. On a network-enabled machine:

```bash
python3 -m pip install pymupdf pillow
python3 extract_figures.py
```

The script saves PNGs to `assets/papers/`, which `index.html` loads automatically. It preserves existing PNGs unless `--force` is used. For a PDF that cannot be downloaded, place the exact arXiv version in `paper-pdfs/<publication-id>.pdf` (see `crop-recipes.json`) and rerun. Review generated crops, confirm correspondence for related preprints, and check reuse permissions before publishing. For the remaining publication IDs, provide the original papers or authorized figure files. Upload the entire website folder contents, not just index.html, to GitHub Pages.
