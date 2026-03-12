import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import UserModel from "../model/user.js"

const AuthController = {}

AuthController.login = async (req, res) => {
    const { email, password } = req.body
    const user = await UserModel.findOne({
        where: {
            email: email
        }
    })

    if (!user) {
        res.status(404).send("No user found")
    }

    const isPasswordMatched = await bcrypt.compare(password, user.password)

    if (!isPasswordMatched) {
        res.status(404).send("Invalid credentials")
    }

    const token = jwt.sign({id: user.id, email, fullName: user.fullName}, process.env.JWT_SECRET, {"expiresIn": "1h"})

    res.status(200).send(token)
}

export default AuthController
