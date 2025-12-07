// routes/courseRoutes.js

const express = require('express');
const router = express.Router();

// เรียกใช้ Controller แบบ Object
const controller = require('../controllers/coures-controller');

router.get('/', controller.list);
router.get('/:id/students', controller.getStudents);
router.post('/students/:studentId/courses', controller.addStudentCourse);
router.delete('/students/:studentId/courses/:courseId', controller.removeStudentCourse);

module.exports = router;