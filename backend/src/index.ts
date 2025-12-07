import dotenv from 'dotenv'
import app from './app'
import { ITEMS_STORE } from './store'
// Загружаем переменные окружения
dotenv.config()

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
	console.log(`🚀 Сервер запущен на порту ${PORT}`)
	console.log(`Успешно загружено ${ITEMS_STORE.items.size} элементов`)
})
