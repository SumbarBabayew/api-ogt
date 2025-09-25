const router = require('express').Router();
const {
    deleteGalleryImage,
    getGalleries,
    getOne,
    uploadCover,
    uploadGalleryImages,
    createGallery,
    updateGallery,
    deleteGallery
} = require('../../../../../controllers/v1/admin/gallery.controller');

router.get('/', getGalleries);
router.get('/:id',getOne);
router.post('/', createGallery);
router.patch('/:id',updateGallery);
router.post('/delete/:id', deleteGallery);
router.post('/cover/:id', uploadCover);
router.post('/image/:id', uploadGalleryImages);
router.post('/image/delete/:id', deleteGalleryImage);

module.exports = router;