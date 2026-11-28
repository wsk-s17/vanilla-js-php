import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname } from 'node:path'

const port = process.env.PORT || 80

const types = {
	'.html': 'text/html',
	'.css': 'text/css',
	'.js': 'text/javascript',
	'.json': 'application/json',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.svg': 'image/svg+xml'
}

const json = (res, status, data) => {
	res.writeHead(status, {
		'Content-Type': 'application/json'
	})

	res.end(JSON.stringify(data))
}

const routes = {
	'GET /test': (req, res) =>
		json(res, 200, {
			msg: 'This is CORS-enabled for all origins!'
		})
}

createServer(async (req, res) => {
	res.setHeader('Access-Control-Allow-Origin', '*')
	res.setHeader('Access-Control-Allow-Headers', '*')
	res.setHeader('Access-Control-Allow-Methods', '*')

	if (req.method === 'OPTIONS') return res.writeHead(204).end()

	const { pathname } = new URL(req.url, 'http://localhost')

	const route = routes[`${req.method} ${pathname}`]
	if (route) return route(req, res)

	const file = pathname === '/' ? 'index.html' : pathname.slice(1)

	if (
		file.includes('..') ||
		/\.php$|^config\/|^\.|^index\.js$|^package\.json$|^Dockerfile$|^docker-entrypoint\.sh$|^node_modules\//.test(file)
	) {
		return json(res, 404, {
			error: 'Not found'
		})
	}

	try {
		const data = await readFile(file)

		res.writeHead(200, {
			'Content-Type': types[extname(file)] || 'application/octet-stream'
		})

		res.end(data)
	} catch {
		json(res, 404, {
			error: 'Not found'
		})
	}
}).listen(port, () => console.log(`Listening on http://localhost:${port}`))
