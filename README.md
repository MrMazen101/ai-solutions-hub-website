# AI Solutions Hub

A four-page website for a fictional AI services company, built with plain HTML, CSS and JavaScript.
The services table and the contact form use a local REST API from `json-server`.

![Visiting the home, services and contact pages](docs/demo.gif)

## Run it

```bash
npx json-server@0.17.4 db.json --port 3000     # the API
python -m http.server 8000                     # the pages, in a second terminal
```

Then open http://localhost:8000. The pages also work without the API, on any static host: the services come from
`db.json`, and the contact form checks the message but says it was not sent.

The audio filtering notebook that used to be here is now
[audio-filters](https://github.com/MrMazen101/audio-filters).

## Files

- `index.html`, `about.html`, `products.html`, `contact.html`: pages
- `script_2.js`: API calls and form validation
- `db.json`: services data and saved messages
