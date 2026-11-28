const express = require("express")
const authController = require("../controllers/auth.controller")
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware")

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

/**
 * @route GET/api/auth/get-me
 * @description get the current logged in user detail
 * @access private
 */

router.get("/get-me", authMiddleware.authUser, authController.getMeController)

module.exports = router