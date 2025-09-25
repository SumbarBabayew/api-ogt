const router = require('express').Router();

router.use("/admin", require('./admin/admin.router'));
router.use("/public", require('./public/public.router'));
router.use("/users", require('./users/users.router'));

module.exports = router;