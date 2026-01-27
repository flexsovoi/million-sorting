import dotenv from 'dotenv'
import { dirname, join } from 'path'
import swaggerJsdoc from 'swagger-jsdoc'
import { fileURLToPath } from 'url'
dotenv.config()
const __filename = fileURLToPath(import.meta.url)

const options: swaggerJsdoc.Options = {
	definition: {
		openapi: '3.0.0',
		info: {
			title: 'Million Sorting API',
			version: '1.0.0',
			description: 'Документация API для проекта Million Sorting'
		},
		servers: [
			{
				url: `http://localhost:${process.env.PORT || 4000}`,
				description: 'Локальный сервер разработки'
			}
		]
	},
	apis: [join(dirname(__filename), '../core/routes/**/*.ts')]
}

const swaggerDocument = swaggerJsdoc(options)

export default swaggerDocument
