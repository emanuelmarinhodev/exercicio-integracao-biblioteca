const express = require('express')
const router = express.Router()

const controllerBooks = require('../controllers/controllerBooks')

router.get('/', controllerBooks.home)
router.get('/livros', controllerBooks.getBooks)
router.get('/livros/:id', controllerBooks.getBookById)
router.post('/livros', controllerBooks.postBook)
router.delete('/livros/:id', controllerBooks.deleteBook)
router.put('/livros/:id', controllerBooks.putBook)
router.patch('/livros/:id', controllerBooks.patchBook)

module.exports = router