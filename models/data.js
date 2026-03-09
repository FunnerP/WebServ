const { Authors } = require("./models");

// await sequelize.authenticate();
// await sequelize.sync({ force: true });

// async function createAuthors() {
//     try{
//         await sequelize.authenticate();
//         console.log('Подключение успешно.');

//         await sequelize.sync({ force: true });
//         const authors = await Authors.bulkCreate([
//       {a_id: 1, a_name: 'Floyd Miles', a_img: 'floyd.png' },
//       {a_id: 2, a_name: 'Dianne Russell', a_img: 'dianne.png' },
//       {a_id: 3, a_name: 'Jenny Wilson', a_img: 'jenny.png' },
//       {a_id: 4, a_name: 'Leslie Alexander', a_img: 'leslie.png' },
//       {a_id: 5, a_name: 'Guy Hawkins', a_img: 'guy.png' },
//       {a_id: 6, a_name: 'Eleanor Pena', a_img: 'eleanor.png' },
//       {a_id: 7, a_name: 'Robert Fox', a_img: 'robert.png' },
//       {a_id: 1, a_name: 'Jacob Jones', a_img: 'jacob.png' },

//       console.log('Авторы созданы:', authors.map(u => u.toJSON()))
//     ]);
//     }catch (e) {
//     console.error('Ошибка:', e);}
//     finally {
//     await sequelize.close();
//   }
// }

// [
//     {"a_id": 1, "a_name": "Floyd Miles", "a_img": "floyd.png" },
//     {"a_id": 2, "a_name": "Dianne Russell", "a_img": "dianne.png" },
//     {"a_id": 3, "a_name": "Jenny Wilson", "a_img": "jenny.png" },
//     {"a_id": 4, "a_name": "Leslie Alexander", "a_img": "leslie.png" },
//     {"a_id": 5, "a_name": "Guy Hawkins", "a_img": "guy.png" },
//     {"a_id": 6, "a_name": "Eleanor Pena", "a_img": "eleanor.png" },
//     {"a_id": 7, "a_name": "Robert Fox", "a_img": "robert.png" },
//     {"a_id": 8, "a_name": "Jacob Jones", "a_img": "jacob.png" }
// ]


const createAuthors=[
    {a_id: 1, a_name: 'Floyd Miles', a_img: 'floyd.png' },
      {a_id: 2, a_name: 'Dianne Russell', a_img: 'dianne.png' },
      {a_id: 3, a_name: 'Jenny Wilson', a_img: 'jenny.png' },
      {a_id: 4, a_name: 'Leslie Alexander', a_img: 'leslie.png' },
      {a_id: 5, a_name: 'Guy Hawkins', a_img: 'guy.png' },
      {a_id: 6, a_name: 'Eleanor Pena', a_img: 'eleanor.png' },
      {a_id: 7, a_name: 'Robert Fox', a_img: 'robert.png' },
      {a_id: 1, a_name: 'Jacob Jones', a_img: 'jacob.png' }
]
module.exports={
    createAuthors
}