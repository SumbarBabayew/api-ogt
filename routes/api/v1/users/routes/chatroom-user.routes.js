const router = require('express').Router();
const {getAll, amIHere, kickMe, join, addUser, remove} = require('../../../../../controllers/v1/user/chatroom-user.controller');
router.get('/:id', getAll);
router.get('/ask/:id', amIHere);
router.post('/kick/:id', kickMe);
router.post('/join/:id', join);
router.post('/add-users', addUser);
router.post('/delete-user', remove);
module.exports = router;