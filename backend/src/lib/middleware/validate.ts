import { NextFunction, Request, Response } from 'express'
import * as z from 'zod'

type RequestPart = 'body' | 'query' | 'params'

export const validate =
	(schema: z.ZodType<unknown>, part: RequestPart = 'body') =>
	(req: Request, res: Response, next: NextFunction): void => {
		console.log(req[part])
		const result = schema.safeParse(req[part])
		if (!result.success) {
			res.status(400).json({
				message: 'Ошибка валидации',
				...z.treeifyError(result.error)
			})
			return
		}

		const target = req as unknown as Record<RequestPart, unknown>
		target[part] = result.data
		next()
	}
