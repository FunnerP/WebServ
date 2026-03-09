const Router = require('express')
const postsController = require('../controllers/postsController')
const router = new Router()

// POST /api/posts - создание поста
router.post('/', postsController.create)

// GET /api/posts - получение всех постов
router.get('/', postsController.getAll)

// GET /api/posts/:id - получение поста по ID
router.get('/:id', postsController.getOne)

// PUT /api/posts/:id - обновление поста
router.put('/:id', postsController.update)

// DELETE /api/posts/:id - удаление поста
router.delete('/:id', postsController.delete)

// GET /api/posts/theme/:theme - получение постов по теме
router.get('/theme/:theme', postsController.getByTheme)

// GET /api/posts/type/:type - получение постов по типу
router.get('/type/:type', postsController.getByType)

module.exports = router