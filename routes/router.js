const Router = require('express')
const router = new Router()
const authors = require('./authorsRouter')
const posts = require('./postsRouter')

router.use('/authors', authors)
router.use('/posts', posts)

module.exports = router