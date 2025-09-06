// pull in required dependencies
const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

// create the user schema
const userSchema = new mongoose.Schema({
    // define fields
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minLength: 3,
        maxLength: 20
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        // auto convert to lowercase
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minLength: 8
    }
}, {
    // define schema settings
    // adds createdAt and updatedAt
    timestamps: true
})

// pre-middleware to hash password before saving user
userSchema.pre("save", async function(next) {
    // hash if password is new or changed
    if (!this.isModified("password")) return next()
    
    // hash password with strength 10
    this.password = await bcrypt.hash(this.password, 10)
    next()
})

// compare plain text password with hashed password
userSchema.methods.comparePassword = async function(password) {
    return bcrypt.compare(password, this.password)
}

// create model
module.exports = mongoose.model("User", userSchema)


