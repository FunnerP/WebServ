const {Authors} = require('../models/models.js')
const uuid = require('uuid')
const path = require('path')

const authorsController = {
    // Создание автора
    create: async (req, res) => {
        try {
            console.log('Creating author...');
            console.log('Body:', req.body);
            
            const {a_name} = req.body;
            
            if (!a_name) {
                return res.status(400).json({ 
                    error: 'Поле a_name обязательно'
                });
            }

            let fileName = null;

            if (req.files && req.files.a_img) {
                const {a_img} = req.files;
                fileName = uuid.v4() + ".jpg";
                await a_img.mv(path.resolve(__dirname, '..', 'static', fileName));
            }

            const author = await Authors.create({
                a_name, 
                a_img: fileName
            });

            return res.status(201).json(author);
        } catch (error) {
            console.error('Error creating author:', error);
            return res.status(500).json({error: error.message});
        }
    },
    
    // Получение всех авторов
    getAll: async (req, res) => {
        try {
            console.log('Getting all authors...');
            const authors = await Authors.findAll();
            return res.json(authors);
        } catch (error) {
            console.error('Error getting authors:', error);
            return res.status(500).json({error: error.message});
        }
    },

    // Получение одного автора
    getOne: async (req, res) => {
        try {
            console.log('Getting author by ID:', req.params.id);
            const {id} = req.params;
            const author = await Authors.findOne({
                where: {a_id: id}
            });
            
            if (!author) {
                return res.status(404).json({message: 'Автор не найден'});
            }
            
            return res.json(author);
        } catch (error) {
            console.error('Error getting author:', error);
            return res.status(500).json({error: error.message});
        }
    },

    // Обновление автора
    update: async (req, res) => {
        try {
            console.log('Updating author:', req.params.id);
            const {id} = req.params;
            const {a_name} = req.body;

            const author = await Authors.findOne({where: {a_id: id}});
            
            if (!author) {
                return res.status(404).json({message: 'Автор не найден'});
            }

            await author.update({
                a_name: a_name || author.a_name
            });

            return res.json(author);
        } catch (error) {
            console.error('Error updating author:', error);
            return res.status(500).json({error: error.message});
        }
    },

    // Удаление автора
    delete: async (req, res) => {
        try {
            console.log('Deleting author:', req.params.id);
            const {id} = req.params;
            const author = await Authors.findOne({where: {a_id: id}});
            
            if (!author) {
                return res.status(404).json({message: 'Автор не найден'});
            }

            await author.destroy();
            return res.json({message: 'Автор успешно удален'});
        } catch (error) {
            console.error('Error deleting author:', error);
            return res.status(500).json({error: error.message});
        }
    }
};

// Проверяем, что все методы определены
console.log('Authors Controller methods:', Object.keys(authorsController));

module.exports = authorsController;