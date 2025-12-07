var express = require('express');
var router = express.Router();
const controller = require("../customer/customer-controller")
/* GET users listing. */
router.get('/', controller.list);
router.get('/:customerNumber', controller.get);
router.post('/', controller.create);
router.delete('/', controller.delete);

module.exports = router;
