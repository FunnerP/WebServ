const { Posts } = require("../models/models")
const uuid = require('uuid')
const path = require('path')

const postsController = {
    // Создание поста
    create: async (req, res) => {
        try {
            console.log('Creating post...');
            console.log('Body:', req.body);
            
            const {p_name, p_theme, p_type} = req.body;
            
            if (!p_name) {
                return res.status(400).json({ 
                    error: 'Поле p_name обязательно'
                });
            }

            let fileName = null;

            if (req.files && req.files.p_img) {
                const {p_img} = req.files;
                fileName = uuid.v4() + ".jpg";
                await p_img.mv(path.resolve(__dirname, '..', 'static', fileName));
            }

            const post = await Posts.create({
                p_name, 
                p_theme, 
                p_type, 
                p_img: fileName
            });

            return res.status(201).json(post);
        } catch (error) {
            console.error('Error creating post:', error);
            return res.status(500).json({error: error.message});
        }
    },
    
    // Получение всех постов
    getAll: async (req, res) => {
        try {
            console.log('Getting all posts...');
            const posts = await Posts.findAll();
            return res.json(posts);
        } catch (error) {
            console.error('Error getting posts:', error);
            return res.status(500).json({error: error.message});
        }
    },

    // Получение одного поста
    getOne: async (req, res) => {
        try {
            console.log('Getting post by ID:', req.params.id);
            const {id} = req.params;
            const post = await Posts.findOne({
                where: {p_id: id}
            });
            
            if (!post) {
                return res.status(404).json({message: 'Пост не найден'});
            }
            
            return res.json(post);
        } catch (error) {
            console.error('Error getting post:', error);
            return res.status(500).json({error: error.message});
        }
    },

    // Обновление поста
    update: async (req, res) => {
        try {
            console.log('Updating post:', req.params.id);
            const {id} = req.params;
            const {p_name, p_theme, p_type} = req.body;

            const post = await Posts.findOne({where: {p_id: id}});
            
            if (!post) {
                return res.status(404).json({message: 'Пост не найден'});
            }

            await post.update({
                p_name: p_name || post.p_name,
                p_theme: p_theme || post.p_theme,
                p_type: p_type || post.p_type
            });

            return res.json(post);
        } catch (error) {
            console.error('Error updating post:', error);
            return res.status(500).json({error: error.message});
        }
    },

    // Удаление поста
    delete: async (req, res) => {
        try {
            console.log('Deleting post:', req.params.id);
            const {id} = req.params;
            const post = await Posts.findOne({where: {p_id: id}});
            
            if (!post) {
                return res.status(404).json({message: 'Пост не найден'});
            }

            await post.destroy();
            return res.json({message: 'Пост успешно удален'});
        } catch (error) {
            console.error('Error deleting post:', error);
            return res.status(500).json({error: error.message});
        }
    },

    // Получение постов по теме
    getByTheme: async (req, res) => {
        try {
            console.log('Getting posts by theme:', req.params.theme);
            const {theme} = req.params;
            const posts = await Posts.findAll({
                where: {p_theme: theme}
            });
            return res.json(posts);
        } catch (error) {
            console.error('Error getting posts by theme:', error);
            return res.status(500).json({error: error.message});
        }
    },

    // Получение постов по типу
    getByType: async (req, res) => {
        try {
            console.log('Getting posts by type:', req.params.type);
            const {type} = req.params;
            const posts = await Posts.findAll({
                where: {p_type: type}
            });
            return res.json(posts);
        } catch (error) {
            console.error('Error getting posts by type:', error);
            return res.status(500).json({error: error.message});
        }
    }
};

console.log('Posts Controller methods:', Object.keys(postsController));

module.exports = postsController;