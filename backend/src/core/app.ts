import swaggerDocument from '@/lib/swagger'
import { handleApiError } from '@/lib/utils/api-error.util'
import express, { Application, NextFunction, Request, Response } from 'express'
import { createServer } from 'node:http'
import { Server } from 'socket.io'
import swaggerUi from 'swagger-ui-express'
import router from './routes/router'

const app: Application = express()
const server = createServer(app)
const io = new Server(server)
// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Swagger UI
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument))

io.on('connection', () => {
	console.log('a user connected')
})
app.use('/api', router)

// Глобальный обработчик ошибок (должен быть последним middleware)
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
	handleApiError(err, res)
})

export default app
