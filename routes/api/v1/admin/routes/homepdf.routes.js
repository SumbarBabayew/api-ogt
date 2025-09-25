const router = require('express').Router();
const {getAllPdfs, getOne,create, remove, update, uploadImage} = require('../../../../../controllers/v1/admin/homepdf.controller')

router.get('/', getAllPdfs);
router.get('/:id', getOne);
router.post('/', create);
router.post('/image/:id', uploadImage);
router.patch('/:id', update);
router.post('/delete/:id', remove);

module.exports = router;