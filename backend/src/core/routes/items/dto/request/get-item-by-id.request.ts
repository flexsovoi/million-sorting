import { validate } from '@/lib/middleware/validate'
import { ItemSchema } from '@/lib/schemas/item.schema'
import * as z from 'zod'

export const getItemByIdRequestSchema = ItemSchema.pick({ id: true })

export type GetItemByIdRequest = z.infer<typeof getItemByIdRequestSchema>

export const validateGetItemByIdRequest = validate(
	getItemByIdRequestSchema,
	'params'
)
