const Router = require('express')
const authorsController = require('../controllers/authorsController')
const router = new Router()

router.get('/', authorsController.Create)
router.get('/', authorsController.GetAll)

module.exports = router