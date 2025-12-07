import cors from 'cors'
import express, { Application } from 'express'
import routes from './routes'

const app: Application = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Роуты
app.use('/api', routes)
// TODO: добавить 404 route
// // Обработка 404
// app.use((req: Request, res: Response) => {
// 	res.status(404).json({
// 		error: 'Маршрут не найден'
// 	})
// })

export default app
