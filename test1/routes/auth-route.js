var express = require('express');
var router = express.Router();
const controller = require('../controllers/auth-controller');
router.post('/register', controller.register);
router.post('/verify-email', controller .verify);
router.post('/login', controller.login);
router.post('/refresh',controller.refreshToken)

module.exports = router;