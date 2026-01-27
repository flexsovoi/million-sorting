import { validate } from '@/lib/middleware/validate'
import * as z from 'zod'

export const CreateItemRequestSchema = z.object({
	id: z.union([z.string(), z.number().int().positive()]),
	text: z.string({ error: 'text must be a string' })
})

export type CreateItemRequest = z.infer<typeof CreateItemRequestSchema>
export type CreateItemResponse = {
	message: 'success'
}

export const validateCreateItemRequest = validate(
	CreateItemRequestSchema,
	'body'
)
