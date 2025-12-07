const repo = require('../repositories/course-repository');

module.exports = {
    getAllCourses: async function(){
        return await repo.findAllCourses()
    },
    getStudentsInCourse: async function(courseId) {
        if (!courseId) throw new Error("Course ID is required");
        return await repo.findStudentByCourseId(courseId);
    },
    enrollStudent: async function(studentId, courseId) {
        const existing = await repo.checkEnrollment(studentId, courseId);
        if (existing) {
            throw new Error("Student is already enrolled in this course");
        }
        return await repo.addStudentCourse(studentId, courseId, 0.0);
    },
    dropCourse: async function(studentId, courseId) {
        try {
            await repo.removeStudentCourse(studentId, courseId);
            return { message: "Course removed successfully" };
        } catch (error) {
            if (error.code === 'P2025') {
                throw new Error("Enrollment not found");
            }
            throw error;
        }
    }
}