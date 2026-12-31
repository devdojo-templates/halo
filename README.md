# Halo

<img src="./thumbnail.png" style="width:100%; height:auto" />

The Halo template for DevDojo.

A pastel-washed personal portfolio where your identity stays pinned above tabbed projects, writings, and an about page.

Three pages: Home, Writing and About.

It is written in the HTML syntax of
[DevDojo Framework](https://github.com/thedevdojo/framework).

## What is in it

```
public/              served as it is: images, js, favicon.svg, robots.txt
src/
  pages/             one file for each page
    work/[projects.slug].html       one page for each entry of projects
    writing/[writings.slug].html    one page for each entry of writings
  components/
    layouts/main.html              the page frame: head, nav, footer
    layouts/post.html              another page frame
    sections/                      the sections pages are made of
    footer.html, hero.html, nav.html  parts every page shares
  data/
    site.json                      the site's name, navigation and settings
    collections/*.json             interests, projects, values, writings
  css/site.css       the theme: colours, type and motion
  design.md          the design notes
template.json        how DevDojo lists the template
thumbnail.png        the picture DevDojo shows for it
```

A section is a file in `src/components/sections/`. It names what it takes in
`<Props />`, and the `.yml` beside it says how DevDojo's editor shows those
fields.

## Running it

With the `devdojo` command from DevDojo Framework:

```bash
devdojo serve
```

serves the site at `http://localhost:8000` and reloads the page as you edit.

```bash
devdojo lint .
```

checks every page and prints anything that does not compile.
