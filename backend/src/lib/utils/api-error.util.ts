import { Response } from 'express'
import { logger } from './logger.util'

export class ApiError extends Error {
	public statusCode: number
	public message: string
	public timestamp: string

	constructor(statusCode: number, message: string) {
		super(message)
		// ВАЖНО: Исправление наследования от Error в TypeScript
		Object.setPrototypeOf(this, ApiError.prototype)
		this.name = 'ApiError'
		this.statusCode = statusCode
		this.message = message
		this.timestamp = new Date().toISOString()
	}
}

export const createApiError = (statusCode: number, message: string) => {
	return new ApiError(statusCode, message)
}

export const handleApiError = (err: Error, res: Response) => {
	logger(`handleApiError called, isApiError: ${err instanceof ApiError}, err.name: ${err.name}`)
	
	if (err instanceof ApiError) {
		logger(`Sending ApiError response: ${err.statusCode} - ${err.message}`)
		const response: Record<string, unknown> = {
			message: err.message,
			timestamp: err.timestamp
		}
		if (process.env.NODE_ENV === 'development' && err.stack) {
			response.stack = err.stack
		}
		return res.status(err.statusCode).json(response)
	} else {
		logger(`Sending 500 response: ${err.message}`)
		const response: Record<string, unknown> = {
			message: 'Internal server error',
			details: err.message,
			timestamp: new Date().toISOString()
		}
		if (process.env.NODE_ENV === 'development' && err.stack) {
			response.stack = err.stack
		}
		return res.status(500).json(response)
	}
}
