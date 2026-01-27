import { Router } from 'express'
import { itemsRoutes } from './items/items.routes'

const router = Router()

router.use('/items', itemsRoutes)
export default router
