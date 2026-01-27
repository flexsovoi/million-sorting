import { ITEMS_REPOSITORY } from '@/database'
import { TypedRequest, TypedResponse } from '@/lib/types'
import { logger } from '@/lib/utils'
import { NextFunction, Request, Response } from 'express'
import { GetItemsQuery } from '../routes/items/dto'
import { GetItemByIdRequest } from '../routes/items/dto/request/get-item-by-id.request'
import { GetItemByIdResponse } from '../routes/items/dto/response/get-item-by-id-res.dto'
import { itemService } from '../services/item.service'

class ItemsController {
	public getAllItems(req: TypedRequest<GetItemsQuery>, res: Response) {
		try {
			const resultItems = itemService.getAllItems(req.query)
			res.json({
				items: resultItems,
				total: ITEMS_REPOSITORY.getAllItems().size
			})
		} catch (error) {
			logger(`error: ${error}`)
			res.status(500).json({ error: 'Internal server error' })
		}
	}

	public createItem(req: Request, res: Response) {
		const result = ITEMS_REPOSITORY.addItem(req.body.id, {
			text: req.body.text
		})
		if (!result) {
			return res.status(400).json({ message: 'Item already exists' })
		} else {
			res.json({ message: 'success', result })
		}
	}

	public getItemById(
		req: TypedRequest<GetItemByIdRequest>,
		res: TypedResponse<GetItemByIdResponse>,
		next: NextFunction
	) {
		try {
			const result = itemService.getItemById(req.params.id)
			res.status(200).json(result)
		} catch (error) {
			next(error)
		}
	}
}

export const itemsController = new ItemsController()
