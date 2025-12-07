const service = require("./customer-service")

module.exports = {
    list : async function(req, res) {
        const page = Number(req.query.page) || 1
        const pageSize = Number(req.query.pageSize) || 10
        const customers =  await service.getCustomer({page, pageSize})
        res.status(200).json(customers)
    },
    get : async function(req, res) {
        const { customerNumber }  = req.params
        const id = parseInt(customerNumber)
        const customers = await service.getCustomersById(id)
        res.json(customers)
    },
    create: async function(req, res) {
        try {
            const { customerNumber,customerName } = req.body
            const customer = await service.createCustomer(customerNumber,customerName)
            res.status(201).json(customer)
        } catch (e){
            res.status(400).json({
                message: e.message
            })
        }
    },
    delete: async function(req, res) {
        try {
            const { customerName } = req.body
            const deleted = await service.deleteCustomer(customerName)
            res.status(200).json(deleted)
        } catch (e){
            res.json({
                message:e.message
            })
        }
    }
}