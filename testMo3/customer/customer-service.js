const repo = require("./customer-repo")

module.exports = {
    getCustomer: async function(params) {
        const { page, pageSize } = params
        const skip = (page - 1) * pageSize
        return await repo.findCustomer(skip,pageSize)
    },
    getCustomersById: async function(id){
        return await repo.findCustomerById(id)
    },
    createCustomer: async function(id,name){
        const exists = await repo.findCustomerById(id)
        if(exists){
            throw new Error(`Customer already exists`)
        }
        return repo.newCustomer(id,name)
    },
    deleteCustomer: async function(name){
        return await repo.removeCustomer(name)
    }
}