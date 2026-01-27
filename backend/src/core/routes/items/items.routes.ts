import { itemsController } from '@/core/controllers/Items.controller'
import { Router } from 'express'
import { validateCreateItemRequest, validateGetItemsRequest } from './dto'
import { validateGetItemByIdRequest } from './dto/request/get-item-by-id.request'

export const itemsRoutes = Router()

/**
 * @swagger
 * /api/items:
 *   get:
 *     summary: Получить список элементов с пагинацией
 *     tags: [Items]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Номер страницы (начиная с 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 1000
 *           default: 100
 *         description: Количество элементов на странице
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Поиск по тексту элемента
 *         required: false
 *     responses:
 *       200:
 *         description: Список элементов успешно получен
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       text:
 *                         type: string
 *                         example: "Item 1"
 *                 total:
 *                   type: integer
 *                   description: Общее количество элементов
 *                   example: 1000000
 *       500:
 *         description: Внутренняя ошибка сервера
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Internal server error"
 */
itemsRoutes.get('/', validateGetItemsRequest, itemsController.getAllItems)

/**
 * @swagger
 * /api/items:
 *   post:
 *     summary: Создать новый элемент
 *     tags: [Items]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *               - text
 *             properties:
 *               id:
 *                 oneOf:
 *                   - type: string
 *                   - type: integer
 *                 description: Уникальный идентификатор элемента
 *                 example: "new-item-1"
 *               text:
 *                 type: string
 *                 description: Текст элемента
 *                 example: "New item text"
 *     responses:
 *       200:
 *         description: Элемент успешно создан
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "success"
 *                 result:
 *                   type: object
 *                   properties:
 *                     text:
 *                       type: string
 *                       example: "New item text"
 *       400:
 *         description: Элемент с таким ID уже существует
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Item already exists"
 *       500:
 *         description: Внутренняя ошибка сервера
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Internal server error"
 */
itemsRoutes.post('/', validateCreateItemRequest, itemsController.createItem)

/**
 * @swagger
 * /api/items/{id}:
 *   get:
 *     summary: Получить элемент по ID
 *     tags: [Items]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           oneOf:
 *             - type: string
 *             - type: integer
 *         description: Идентификатор элемента
 *         example: "1"
 *     responses:
 *       200:
 *         description: Элемент успешно найден
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "success"
 *                 result:
 *                   type: object
 *                   properties:
 *                     text:
 *                       type: string
 *                       example: "Item 1"
 *       404:
 *         description: Элемент не найден
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Item not found"
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: "2026-01-24T19:57:58.132Z"
 *                 stack:
 *                   type: string
 *                   description: Stack trace (только в development режиме)
 *       500:
 *         description: Внутренняя ошибка сервера
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 *                 details:
 *                   type: string
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 stack:
 *                   type: string
 *                   description: Stack trace (только в development режиме)
 */
itemsRoutes.get('/:id', validateGetItemByIdRequest, itemsController.getItemById)
