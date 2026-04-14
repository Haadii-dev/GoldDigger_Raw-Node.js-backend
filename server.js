import http from 'node:http'
import { priceHandler } from './handlers/priceHandler.js'
import { serveStatic } from './utils/serveStatic.js'
import { sendResponse } from './utils/sendResponse.js'

const PORT = 3000
const baseDir = import.meta.dirname

const server = http.createServer(async (req, res) => {
        
        if(req.url === '/api/price' && req.method === 'GET'){
                return await priceHandler(res, baseDir)
        }
        else if (!req.url.startsWith('/api')) {
                return serveStatic(req, res, baseDir)
        }
        else if(req.url.startsWith('/api')){
                sendResponse(res, 404, 'application/json', `{"message": "API route not found"}`)
        }
})

server.listen(PORT, () => console.log("Server running at 3000"))