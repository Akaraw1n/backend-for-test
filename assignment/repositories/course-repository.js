const { PrismaClient } = require("../generated/prisma");
const prisma = new PrismaClient()

module.exports = {
    findAllCourses: async function(params = {}){
        return await prisma.courses.findMany(params);
    },
    count: async function() {
        return await prisma.courses.count();
    },
    findStudentByCourseId: async function(courseId){
        const results = await prisma.courseStudent.findMany({
            where: {
                id: parseInt(courseId)
            },
            include: {
                students: true
            }
        });
        return results.map(row => row.students);
    },
    checkEnrollment: async function(studentId, courseId) {
        return await prisma.courseStudent.findUnique({
            where: {
                id_studentId: {
                    id: parseInt(courseId),
                    studentId: parseInt(studentId)
                }
            }
        });
    },
    addStudentCourse: async function(studentId, courseId, grade = 0.0) {
        return await prisma.courseStudent.create({
            data: {
                studentId: parseInt(studentId),
                id: parseInt(courseId),
                grade: grade
            }
        });
    },
    removeStudentCourse: async function(studentId, courseId){
        return await prisma.courseStudent.delete({
            where: {
                id_studentId: {
                    id: parseInt(courseId),
                    studentId: parseInt(studentId)
                }
            }
        });
    }
}