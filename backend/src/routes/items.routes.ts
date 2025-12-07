import { Router } from 'express'
import { ITEMS_STORE } from '../store'

export const itemsRoutes = Router()

itemsRoutes.get('/', (req, res) => {
	res.json(ITEMS_STORE.items)
})
