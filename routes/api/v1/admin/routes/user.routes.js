const router = require('express').Router();
const {
    createUser,
    deleteUser,
    getAllUsers,
    getOneUser,
    updateUser,
    uploadAvatar,
    updatePassword
} = require('../../../../../controllers/v1/admin/user.controller');

router.get('/', getAllUsers);
router.get('/:id', getOneUser);
router.post('/', createUser);
router.patch('/:id', updateUser);
router.patch('/password/:id', updatePassword);
router.post('/delete/:id', deleteUser);
router.post('/avatar/:id', uploadAvatar);

module.exports = router;