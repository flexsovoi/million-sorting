export type PaginationParams = {
	page?: number
	limit?: number
	search?: string
}
export const getPagination = (params: PaginationParams) => {
	const page = params.page ?? 1
	const limit = params.limit ?? 100
	const skip = (page - 1) * limit
	const search = params.search ?? ''
	return { skip, limit, search }
}
