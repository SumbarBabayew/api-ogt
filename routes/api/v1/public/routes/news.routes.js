const router = require('express').Router();
const {
    getAllNews,
    getOne
} = require('../../../../../controllers/v1/public/news.controller');

router.get('/', getAllNews);
router.get('/:id', getOne);

module.exports = router;