import { validate } from '@/lib/middleware/validate'
import { Item, ItemSchema } from '@/lib/schemas/item.schema'
import * as z from 'zod'

export const itemsRequestSchema = z.object({
	items: z.array(ItemSchema)
})

export const getItemsQuerySchema = z.object({
	page: z.coerce.number().int().min(1).default(1).optional(),
	limit: z.coerce.number().int().min(1).max(1000).default(100).optional(),
	search: z.string().optional()
})

export type GetItemsQuery = z.infer<typeof getItemsQuerySchema>

export type GetItemsResponse = {
	items: Item[]
	total: number
}

export const validateGetItemsRequest = validate(getItemsQuerySchema, 'query')
