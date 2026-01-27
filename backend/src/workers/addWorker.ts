import { ADD_QUEUE } from './queues/addQueue'

const ADD_INTERVAL = 10_000 // 10 секунд

export function startAddWorker() {
	setInterval(() => {
		const batch = ADD_QUEUE.flush()

		if (batch.length === 0) {
			console.log('[addWorker] Очередь пуста, пропускаем')
			return
		}

		console.log(`[addWorker] Обрабатываем ${batch.length} элементов`)

		const seen = new Set<string>()
		const uniqueBatch = batch.filter(item => {
			seen.add(item.text)
			return true
		})

		console.log(`[addWorker] После дедупа: ${uniqueBatch.length} элементов`)

		// const result = ITEMS_REPOSITORY.addBatch(uniqueBatch)

		// // 4. Уведомляем клиентов
		// io.emit('state:update', {
		// 	type: 'items_added',
		// 	stateVersion: store.stateVersion,
		// 	addedIds: result.addedIds
		// })
	}, ADD_INTERVAL)
}
