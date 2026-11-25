 const userModel = require("../models/user.model")
const bcrypt = require("bcryptjs")

/**
 * @name registerUserController
 * @description register a new user, expects username, email and password in the request body
 * @access Public
 */
async function registerUserController(req, res) {

    const { username, email, password } = req.body

    if (!username || !email || !password) {
        return res.status(400).json({
            message: "Please provide username, email and password"
        })
    }

    const isUsrerAlreadyExists = await userModel.findOne({
$or: [{username}, {email} ]
})

if(isUsrerAlreadyExists ) {
    return res.status(400).json({
        message: "Account already exists with this email addresss or username"
    })
}
}





module.exports = {registerUserController}