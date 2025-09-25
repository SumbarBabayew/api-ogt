const router = require('express').Router();
const {getAllPdfs, getOne} = require('../../../../../controllers/v1/public/homepdf.controller');

router.get('/', getAllPdfs);
router.get('/:id', getOne);

module.exports = router;