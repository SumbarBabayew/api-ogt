const router = require('express').Router();
const {create, getAll, remove } = require('../../../../../controllers/v1/admin/transfer-feature.controller');
router.post('/', create);
router.get('/', getAll);
router.post('/delete/:id', remove);
module.exports = router;