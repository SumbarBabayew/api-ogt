const router = require('express').Router();
const {
    createNews,
    deleteNews,
    getAllNews,
    getOneNews,
    updateNews,
    uploadNewsImage
} = require('../../../../../controllers/v1/admin/news.controller');
router.get('/', getAllNews);
router.get('/:id', getOneNews);
router.post('/', createNews);
router.post('/delete/:id', deleteNews);
router.patch('/:id', updateNews);
router.post('/image/:id', uploadNewsImage);
module.exports = router;