# P.A.I.S.A. website

R Markdown website for PAISA (Patient Advocacy & Information Sanctuary Accreditation).

## Pages
- `index.Rmd`: what PAISA stands for, objectives, online format, certification
- `why_now.Rmd`: policy timeline, why rural clinics, resources
- `modules.Rmd`: all 12 modules (only Module 2 is open)
- `module2.Rmd`: interactive Module 2, Judicial vs. Administrative Warrants

## Build
Open `PAISA-accreditation.github.io.Rproj` in RStudio, then click **Build > Build Website**
(or run `rmarkdown::render_site()` in the console). The `.html` files are written to this folder.

## Publish
Commit and push everything (including the `.html` files and `site_libs/`).
On GitHub: Settings > Pages > Deploy from a branch > `main` / `(root)`.
