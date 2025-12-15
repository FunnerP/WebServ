const {Authors} = require('../models/models.js')
const createAuthors = require('../data.json')


class AuthorsController{
    async Create(req,res){
        const data = await fs.readFile(createAuthors, 'utf8')
        const author = JSON.parse(data)
        await Authors.bulkCreate(author, {ignoreDuplicates: true} )
    
        return res.json(author)
    }
    async GetAll(req,res){
        const author = await Authors.findAll()
        return res.json(author)
    }
}
module.exports = new AuthorsController