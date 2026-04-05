const sequelize = require ('sequelize')

const connection = new sequelize('guiaperguntas','root','Brayanzs1.', {
    host: 'localhost',
    dialect: 'mysql'
})

module.exports = connection