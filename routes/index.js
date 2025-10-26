const router = require("express").Router();

router.use("/user", require("./user_route"));
router.use("/blog", require("./user_route"));

module.exports = router;
