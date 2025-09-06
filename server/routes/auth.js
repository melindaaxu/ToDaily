// pull in express
const express = require("express")
const jwt = require("jsonwebtoken")
// import User
const User = require("../models/User")
const router = express.Router()

// POST /api/auth/register
router.post("/register", async (req, res) => {
    try {
        // get user data from frontend
        const { username, email, password } = req.body

        // check if user already exists
        const existingUser = await User.findOne({
            // find user with this email or username
            $or: [{ email }, { username }]
        })

        // if the user does exist already
        if (existingUser) {
            return res.status(400).json({
                message: "User with this email or username already exists"
            })
        }

        // create new user
        const user = new User({ username, email, password })
        await user.save()

        // create jwt for authentication
        const token = jwt.sign(
            // payload
            { userId: user._id },
            // secret key
            process.env.JWT_SECRET,
            // 7 day expiration
            { expiresIn: '7d' }
        )

        // send success response
        res.status(201).json({
            message: "User created successfully",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })
    // server error
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
})

// POST /api/auth/login
router.post("/login", async(req, res) => {
    try {
        // get the email and password from frontend
        const { email, password } = req.body
        // try to find user by email
        const user = await User.findOne({ email });
        // if the user doesn't exist, return error message
        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" })
        }

        // check if the passwords match
        const isMatch = await user.comparePassword(password);
        // if they don't match, return error message
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" })
        }

        // create jwt token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        // send success message
        res.json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })
    // server error
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
})

// export router
module.exports = router;
