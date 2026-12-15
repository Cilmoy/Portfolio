# Portfolio

A portfolio for **BenchTrail** and **Farside**: the skills, technologies, architecture and methods behind each product, plus Experience and About pages.

**View it:** https://cilmoy.github.io/Portfolio/

- [BenchTrail](https://www.benchtrail.com): service software for bike and ski shops
- [Farside](https://farsideapp.com): your Mac, from your iPad

The source code for both products is private. This repo holds only the portfolio site: plain HTML, CSS and JavaScript with no build step and no libraries.

## Changing the words

Every word on the site lives in `content.json`. Edit it, commit, and the site updates.

## Files

- `index.html`, `experience.html`, `about.html`: page shells
- `content.json`: all copy
- `style.css`: styles, including the BenchTrail and Farside themes that switch as you scroll
- `site.js`: builds the pages from `content.json` and runs the interactive parts
- `img/benchtrail/`: screenshots of the BenchTrail demo, copied from benchtrail.com
- `img/farside/`: Farside's app icon and iPad screenshots, copied from farsideapp.com
- `og.png`: the image link previews show (Open Graph and Twitter tags are in each page's `<head>`). Its source is `brand/og-card.html`; after changing that, run `sh brand/render-og.sh` (needs Google Chrome)
