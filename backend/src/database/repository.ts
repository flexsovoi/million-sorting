import { Item } from '@/lib/schemas/item.schema'
export type ItemId = string
export type StoreState = {
	allItems: Map<ItemId, Item>
	itemsKeys: Array<ItemId>
	selectedOrder: ItemId[]
}
export class ItemsRepository {
	public getItemById(id: ItemId) {
		return this.state.allItems.get(id)
	}
	private state: StoreState
	constructor() {
		this.state = this.createInitialState()
	}

	private createInitialState(): StoreState {
		const allItems = new Map<ItemId, Item>()
		const itemsKeys: Array<ItemId> = []
		for (let id = 1; id <= 1_000_000; id++) {
			allItems.set(String(id), { text: `Item ${id}` })
			itemsKeys.push(String(id))
		}
		return {
			allItems,
			selectedOrder: [],
			itemsKeys
		}
	}
	public selectItem(itemId: ItemId) {
		this.state.selectedOrder.push(itemId)
	}
	public unselectItem(itemId: ItemId) {
		this.state.selectedOrder = this.state.selectedOrder.filter(
			id => id !== itemId
		)
	}
	public sortSelectedItems() {
		this.state.selectedOrder.sort((a, b) => {
			if (a > b) return 1
			if (a < b) return -1
			return 0
		})
	}
	public addItem(id: ItemId, item: Item) {
		if (this.state.allItems.has(id)) {
			return false
		} else {
			this.state.allItems.set(id, { text: item.text })
			this.state.itemsKeys.push(id)
			return true
		}
	}
	public removeItem(id: ItemId) {
		this.state.allItems.delete(id)
		this.state.itemsKeys = this.state.itemsKeys.filter(
			index => index !== id
		)
	}
	public getSelectedItems() {
		return this.state.selectedOrder.map(id => this.state.allItems.get(id))
	}
	public getAllItems() {
		return this.state.allItems
	}
	public getitemsKeys() {
		return this.state.itemsKeys
	}
	public reset() {
		this.state = this.createInitialState()
	}
}
export const ITEMS_REPOSITORY = new ItemsRepository()
