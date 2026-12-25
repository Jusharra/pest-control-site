# Pest control site

One website with a full section for every city. Plain Node, no dependencies (Node 20 or newer).

    npm run build     # makes dist/, the site to host
    npm run preview   # makes preview/index.html, the whole site in one file

## Add a city

Add one entry to `src/data/cities.mjs`: name, phone, neighborhoods and local copy. The build makes its home,
services, neighborhoods, about and contact pages, plus a page for every service in its list. `live: false` takes a city off the site.

Each city has its own `services` list. Add or remove a service there and its page at `/<city-st>/<service>/` comes or goes.

## Link a Google listing to its pages

    npm run links

This prints every service page for each city, one per line, to paste into that city's listing. Once a listing uses a link,
leave that service's `slug` and the city's `slug` alone so the link keeps working.

## Change the name or main number

Edit `src/data/site.mjs`. While `sample: true`, every page shows the sample notice and search engines are kept out.

## Pages

    /                      main home page
    /services/<service>/   general service pages
    /<city-st>/            city home page
    /<city-st>/<service>/  that service in that city
