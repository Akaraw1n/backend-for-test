const {PrismaClient} = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
    findCustomer: async function (skip,take){
        return await  prisma.customers.findMany({
            skip,
            take
        })
    },
    findCustomerById: async function (id){
        return await prisma.customers.findUnique({
            where: {
                customerNumber:id
            }
        })
    },
    newCustomer: async function (id,name){
        return await prisma.customers.create({
            data:{
                customerNumber:id,
                customerName:name
            }
        })
    },
    removeCustomer: async function (name){
        return await prisma.customers.delete({
            where:{
                customerName:name
            }
        })
    }
}