import { ItemSchema } from '@/lib/schemas/item.schema'
import * as z from 'zod'

export const GetItemByIdResponseSchema = ItemSchema
export type GetItemByIdResponse = z.infer<typeof GetItemByIdResponseSchema>
