import { IItem } from '../types'

export class ItemsStore {
	public items: IItem = new Map()
	constructor() {
		this.initialize()
	}

	initialize() {
		for (let i = 0; i < Math.pow(10, 6); i++) {
			this.items.set(i, { text: `Item ${i}` })
		}
	}
	getAll() {
		return Array.from(this.items.values())
	}
	getOne(id: number) {
		return this.items.get(id)
	}
	create(item: { text: string }) {
		this.items.set(this.items.size + 1, item)
	}
	update(id: number, item: { text: string }) {
		this.items.set(id, item)
	}
	delete(id: number) {
		this.items.delete(id)
	}
}
export const ITEMS_STORE = new ItemsStore()
