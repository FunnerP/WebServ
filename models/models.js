const sequelize = require('../db.js')
const {DataTypes, BelongsTo} = require('sequelize')

const Authors = sequelize.define('authors',{
    a_id:{type:DataTypes.INTEGER, primaryKey: true},
    a_name:{type:DataTypes.STRING, allowNull: true},
    a_img:{type:DataTypes.STRING, allowNull: true}
},{
    timestamps: false
},)


const Posts = sequelize.define('posts',{
    p_id:{type:DataTypes.INTEGER, primaryKey: true},
    p_name:{type:DataTypes.STRING, allowNull: true},
    p_theme:{type:DataTypes.STRING, allowNull: true},
    p_type:{type:DataTypes.STRING, allowNull: true},
    p_img:{type:DataTypes.STRING, allowNull: true}
},{
    timestamps: false
})

Authors.hasMany(Posts)
Posts.belongsTo(Authors)

module.exports = {
    Authors,
    Posts
}