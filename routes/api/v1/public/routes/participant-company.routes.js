const router = require('express').Router();
const {
    getAll,
    getOne,
    getByCustomId
} = require('../../../../../controllers/v1/public/participant-company.controller');

router.get('/', getAll);
router.get('/:id', getOne);
router.post('/get', getByCustomId);
module.exports = router;