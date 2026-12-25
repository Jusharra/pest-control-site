# Pest control site

One website with a full section for every city. Plain Node, no dependencies (Node 20 or newer).

    npm run build     # makes dist/, the site to host
    npm run preview   # makes preview/index.html, the whole site in one file

## Add a city

Add one entry to `src/data/cities.mjs`: name, phone, neighborhoods and local copy. The build makes its home,
services, neighborhoods, about and contact pages, plus a page for every service. `live: false` takes a city off the site.

## Change the name or main number

Edit `src/data/site.mjs`. While `sample: true`, every page shows the sample notice and search engines are kept out.

## Pages

    /                      main home page
    /services/<service>/   general service pages
    /<city-st>/            city home page
    /<city-st>/<service>/  that service in that city
