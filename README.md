# AI Solutions Hub

A four-page website for a fictional AI services company, built with plain HTML, CSS and JavaScript.
The services table and the contact form use a local REST API from `json-server`.

![Services page](docs/services.png)

## Run it

```bash
npx json-server@0.17.4 db.json --port 3000
```

Then open `index.html` in a browser. Without the API, the pages still load, but the services table
and contact form show an error.

The audio filtering notebook that used to be here is now
[audio-filters](https://github.com/MrMazen101/audio-filters).

## Files

- `index.html`, `about.html`, `products.html`, `contact.html`: pages
- `script_2.js`: API calls and form validation
- `db.json`: services data and saved messages
