const service = require('../services/course-service')

module.exports = {
    list: async function(req, res) {
        try {
            const result = await service.getAllCourses(req.query);
            res.json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    getStudents: async function(req, res) {
        try {
            const { id } = req.params;
            const students = await service.getStudentsInCourse(id);
            res.json(students);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },
    addStudentCourse: async function(req, res) {
        try {
            const { studentId } = req.params;
            const { courseId } = req.body;

            if(!courseId) return res.status(400).json({error: "courseId is required in body"});
            const result = await service.enrollStudent(studentId, courseId);
            res.status(201).json({ message: "Enrolled successfully", data: result });

        } catch (error) {
            if (error.message.includes("already enrolled")) {
                return res.status(409).json({ error: error.message }); // 409 Conflict
            }
            res.status(400).json({ error: error.message });
        }
    },
    removeStudentCourse: async function(req, res) {
        try {
            const { studentId, courseId } = req.params;
            const result = await service.dropCourse(studentId, courseId);
            res.json(result);
        } catch (error) {
            if (error.message === "Enrollment not found") {
                return res.status(404).json({ error: error.message });
            }
            res.status(500).json({ error: error.message });
        }
    }
}