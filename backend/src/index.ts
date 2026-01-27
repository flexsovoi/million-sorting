import dotenv from 'dotenv'
import app from './core/app'
// Загружаем переменные окружения
dotenv.config()

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
	console.log(`🚀 Сервер запущен на порту ${PORT}`)
	console.log(`http://localhost:${PORT}/docs - swagger`)
})
