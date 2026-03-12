import { Sequelize } from "sequelize"

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USERNAME, process.env.DB_PASSWORD, {
    dialect: process.env.DB,
    host: process.env.DB_HOST
})

sequelize.authenticate()
.then(() => {
    console.log("DB Connected")
})
.catch((err) => {
    console.log("DB connection failed", err)
})


// Quick fix if we dont have migration files
sequelize.sync({force: false})
.then(() => {
    console.log("Sync models")
})
.catch((err) => {
    console.log("Sync model error")
})

export default sequelize
