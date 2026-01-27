import { ITEMS_REPOSITORY } from '@/database'
import { ItemId } from '@/database/repository'
import { getPagination, logger, PaginationParams } from '@/lib/utils'
import { ApiError } from '@/lib/utils/api-error.util'
class ItemService {
	public getAllItems(params: PaginationParams) {
		const items = ITEMS_REPOSITORY.getAllItems()
		const itemsKeys = ITEMS_REPOSITORY.getitemsKeys()

		const { skip, limit, search } = getPagination({
			...params
		})

		const resultItemsKeys = itemsKeys
			.filter(item => items.get(item)?.text.includes(search))
			.slice(skip, skip + limit)

		const resultItems = resultItemsKeys.map(id => {
			if (!items.get(id)) {
				return null
			}
			return { id, text: items.get(id).text }
		})

		return resultItems
	}

	public getItemById(id: ItemId) {
		logger(`service getItemById`)
		const item = ITEMS_REPOSITORY.getItemById(id)
		if (!item) {
			logger(`item not found service`)
			throw new ApiError(404, 'Item not found')
		}
		return { id, text: item.text }
	}
}

export const itemService = new ItemService()
