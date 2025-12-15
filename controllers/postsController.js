const { Posts } = require("../models/models")

class PostsController{
    async GetAll(req,res){
        const post = await Posts.findAll()
        return res.json(post)
    }
}
module.exports = new PostsController