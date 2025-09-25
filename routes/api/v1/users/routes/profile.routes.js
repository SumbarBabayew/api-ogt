const router = require('express').Router();
const {
    deleteUser,
    updatePassword,
    updateUser,
    uploadAvatar,
    getProfile
} = require('../../../../../controllers/v1/user/profile.controller');

router.get('/', getProfile);
router.patch('/', updateUser);
router.post('/delete', deleteUser);
router.patch('/password', updatePassword);
router.post('/avatar', uploadAvatar);
module.exports = router;