const router = require('express').Router();
const {
    addToCategory,
    getCompanies,
    removeFromCategory
} = require('../../../../../controllers/v1/admin/category-company.controller');

router.post('/', addToCategory);
router.get('/:id', getCompanies);
router.post('/delete', removeFromCategory);

module.exports = router;