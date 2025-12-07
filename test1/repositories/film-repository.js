const {PrismaClient} = require("../generated/prisma");
const prisma = new PrismaClient();
module.exports = {
    findAll: async function (includeActor = false,
                             pageRequest = {page: 1, pageSize: 10}
                             , filmFilters = {filmTitle: null, filmRating : []}){
        const {page, pageSize} = pageRequest;
        const {filmTitle, filmRating} = filmFilters;
        const titleFilter = filmTitle ? {title: {contains: filmTitle}} : {}
        const ratingFilter = Object.keys(filmRating).length>0 ? {rating: {in: filmRating}}:null ;
        const filters = {...titleFilter?titleFilter: {} , ...(ratingFilter ? ratingFilter : {})};
        console.log(filters);
        const totalItems = await prisma.film.count({where: filters});        const data = await prisma.film.findMany({
            skip: (page - 1) * pageSize,
            take: pageSize,
            include: {
                film_actor: includeActor ? {include: {actor: true}} : false,
            },
            where: filters,
        });
        return {
            data: data,
            page: page,
            pageSize: pageSize,
            totalItems: totalItems,
            totalPages: Math.ceil(totalItems / pageSize),
        }
    },
    findById: async function (fid) {
        return await prisma.film.findUnique({
            where: {id: fid},
            include: {
                film_actor: {include: {actor: true}},
                film_category: {include: {category: true}},
            },});},
}

