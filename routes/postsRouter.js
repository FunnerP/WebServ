const Router = require('express')
const postsController = require('../controllers/postsController')
const router = new Router()

router.get('/', postsController.GetAll)

module.exports = router