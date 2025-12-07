var express = require('express');
var router = express.Router();
const controller = require('../controllers/film-controller');
const {authorize} = require("../middlewares/auth");

router.get('/', controller.list);
router.get('/:id', controller.get);
router.post('/:id',authorize('ADMIN','MANAGER'),(req, res) => {
    res.status(200).json("Film has been updated")
})
router.post('/',authorize('ADMIN'),(req, res) => {
    res.status(200).json("Film has been added")
})
module.exports = router;