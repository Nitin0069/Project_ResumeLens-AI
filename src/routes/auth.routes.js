const express = require("express")
const authController = require("../controllers/auth.controller")
const authRoutes = express.Router();

/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */

authRoutes.post("/register" , authController.registerUserController)

module.exports = authRoutes