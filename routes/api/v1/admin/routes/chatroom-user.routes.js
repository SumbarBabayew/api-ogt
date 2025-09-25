const router = require('express').Router();
const {addUser, getUsers, remove } = require('../../../../../controllers/v1/admin/chatroom-user.controller');

router.post('/', addUser);
router.get('/:id', getUsers);
router.post('/delete', remove);

module.exports = router;