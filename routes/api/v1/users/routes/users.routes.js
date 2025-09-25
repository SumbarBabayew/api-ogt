const router = require('express').Router();
const { getAllUsers } = require('../../../../../controllers/v1/user/user.controller');
router.get('/', getAllUsers);
module.exports = router;