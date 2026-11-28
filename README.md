# Vanilla Template

## Server mode

On start the container checks `index.js`:

- empty or missing -> Apache + PHP (`index.php`, `index.html`, ...)
- has code → Node server (`node:http`, no Express, no dependencies) on port 80

## Node server

Add routes to the `routes` object in `index.js`:

```js
'GET /users': (req, res) => json(res, 200, [{ id: 1 }])
```

Other GET requests serve static files from the project root (`/` ->
`index.html`). `*.php`, `config/`, dotfiles and project files are not served.
CORS is enabled.

## Run locally

```
npm run dev
```

Port 80 may need admin rights. Use another port: `$env:PORT=3000; npm run dev`.
