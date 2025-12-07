var express = require('express');
var router = express.Router();
const controller = require('../controllers/country-controller');

router.get('/', controller.list);
router.get('/:id', controller.get);
router.get('/:id', controller.update);
module.exports = router;