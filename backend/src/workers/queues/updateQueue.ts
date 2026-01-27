import { Item } from '../types/items.types'

class UpdateQueue {
	private queue: Array<Item> = []

	public enqueue(item: Item) {
		this.queue.push(item)
	}
	public flush() {
		const items = [...this.queue]
		this.queue = []
		return items
	}
}
export const UPDATE_QUEUE = new UpdateQueue()
