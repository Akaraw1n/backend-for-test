const repo = require('../repositories/country-repository');
module.exports = {
    getAll: async function () {
        const array = await repo.findAll();
        return array;
    },
    getById: async function (id, includeCity = false) {
        const uniqueOne = await repo.findById(id, includeCity);
        if (!uniqueOne) throw errResp.notFoundError(id, 'Country');
        return uniqueOne;
    },
    update: async function (id, data) {
        await this.getById(id);
        const sameNameCountry = await repo.findByCountryName(data.country);
        if (sameNameCountry && sameNameCountry.id !== id) {
            throw errResp.duplicateItem(data.country, 'Country');
        }
        return await repo.update(id, data);
    }
}