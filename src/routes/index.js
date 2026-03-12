import express from "express"
import AuthController from "../controller/auth.js"
import UserController from "../controller/user.js"
import auth from "../middleware/auth.js"

const router = express.Router()

router.post("/register", UserController.register)
router.post("/login", AuthController.login)

router.get("/info", auth, UserController.getMyInfo)

export default router
