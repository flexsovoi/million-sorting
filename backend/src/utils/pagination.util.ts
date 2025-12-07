import { IPagination } from '../types/pagination.types'

export const getPagination = (params: IPagination) => {
	const { page, limit } = params
	const skip = (page - 1) * limit
	return { skip, limit }
}
