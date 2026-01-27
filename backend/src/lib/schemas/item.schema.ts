import * as z from 'zod'

export const ItemSchema = z.object({
	id: z.union([z.string(), z.number()]),
	text: z.string()
})
export type Item = z.infer<typeof ItemSchema>
