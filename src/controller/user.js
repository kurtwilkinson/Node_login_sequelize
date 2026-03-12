import bcrypt from "bcrypt"
import UserModel from "../model/user.js"

const SALT = 10
const UserController = {}

UserController.register = async (req, res) => {
    const { firstName, lastName, email, password } = req.body

    if (!firstName || !lastName || !email || !password) {
        res.status(201).send("All input is required")
    }

    const hashedPassword = await bcrypt.hash(password, SALT)
    const newUser = await UserModel.create({firstName, lastName, email, password: hashedPassword})

    res.status(200).send(newUser)
}

UserController.getMyInfo = async (req, res) => {
    const { id } = req.user
    const userInfo = await UserModel.findByPk(id)

    res.status(200).send(userInfo)
}

export default UserController
