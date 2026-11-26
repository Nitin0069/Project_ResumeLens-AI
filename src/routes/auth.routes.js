const express = require("express")
const authController = require("../controllers/auth.controller")
const router = express.Router();

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */

router.post("/register" , authController.registerUserController)

/**
 * @route POST /api/auth/login
 * @description login user with email and password
 * @access Public
 */ 

router.post("/login", authController.loginUserController )
/**
 * @route GET /api/auth/logout
 * descreption clearr token from user cookie and add token in the blacklist
 * @access public
 */
router.get("/logout", authController.logoutUserController )

router.get("/logout", )
module.exports = router