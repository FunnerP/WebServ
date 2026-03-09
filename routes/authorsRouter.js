const Router = require('express')
const authorsController = require('../controllers/authorsController')
const router = new Router()

// POST /api/authors - создание автора
router.post('/', authorsController.create)

// GET /api/authors - получение всех авторов
router.get('/', authorsController.getAll)

// GET /api/authors/:id - получение автора по ID
router.get('/:id', authorsController.getOne)

// PUT /api/authors/:id - обновление автора
router.put('/:id', authorsController.update)

// DELETE /api/authors/:id - удаление автора
router.delete('/:id', authorsController.delete)

module.exports = router