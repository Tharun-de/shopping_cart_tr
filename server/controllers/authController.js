const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const nodemailer = require("nodemailer");
const crypto = require("crypto");
const mongoose = require('mongoose')
const User = require('../models/user')

const isNonEmptyString = (v) => typeof v === 'string' && v.trim().length > 0

const cookieOptions = () => {
    const isProd = process.env.NODE_ENV === 'production'
    return {
        httpOnly: true,
        secure: isProd, // in dev (http://localhost) must be false
        sameSite: isProd ? 'none' : 'lax',
        path: '/',
    }
}

const setAuthCookie = (res, token) => {
    res.cookie('token', token, {
        ...cookieOptions(),
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    })
}

const register = async(req,res) =>{
    try{
        const { name, email, password } = req.body || {}

        if (!isNonEmptyString(name) || !isNonEmptyString(email) || !isNonEmptyString(password)) {
            return res.status(400).json({ success:false, message:"Name, email and password are required." })
        }
        if (password.trim().length < 6) {
            return res.status(400).json({ success:false, message:"Password must be at least 6 characters." })
        }
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({
                success:false,
                message:"Database not connected. Start MongoDB and try again."
            })
        }

        const normalizedEmail = email.trim().toLowerCase()
        const existing = await User.findOne({ email: normalizedEmail })
        if (existing) {
            return res.status(409).json({ success:false, message:"User already exists. Please login." })
        }

        const hashed = await bcrypt.hash(password, 10)
        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashed,
            role: 'user',
            cart: [],
        })

        const token = jwt.sign({ id: user._id.toString(), role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' })
        setAuthCookie(res, token)

        return res.status(201).json({
            success:true,
            message:"Registration successful.",
        })

    }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const forgotPassword = async(req,res) =>{
    try{
        // Frontend doesn't currently use this; keep a safe placeholder.
        return res.status(501).json({
            success:false,
            message:"Forgot password not implemented yet."
        })
    }catch(error){
        return res.status(500).json({ success:false, message:error.message })
    }
}

const login = async(req,res) =>{
    try{
        const { email, password } = req.body || {}

        if (!isNonEmptyString(email) || !isNonEmptyString(password)) {
            return res.status(400).json({ success:false, message:"Email and password are required." })
        }
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({
                success:false,
                message:"Database not connected. Start MongoDB and try again."
            })
        }

        const user = await User.findOne({ email: email.trim().toLowerCase() })
        if (!user) {
            return res.status(401).json({ success:false, message:"Invalid credentials." })
        }

        const ok = await bcrypt.compare(password, user.password)
        if (!ok) {
            return res.status(401).json({ success:false, message:"Invalid credentials." })
        }

        const token = jwt.sign({ id: user._id.toString(), role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' })
        setAuthCookie(res, token)

        return res.status(200).json({
            success:true,
            message:"Login successful."
        })
    }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const logout = async(req,res) =>{
    try{
        res.clearCookie('token', cookieOptions())

        res.status(200).json({
            success:true,
            message:"Logout Successfull."
        })

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getUser = async(req,res) =>{
    try{
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({
                success:false,
                message:"Database not connected. Start MongoDB and try again."
            })
        }

        const user = await User.findById(req.id).select('-password')
        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found."
            })
        }

        // Ensure cart is always an array (frontend expects this sometimes)
        const safeUser = user.toObject()
        if (!Array.isArray(safeUser.cart)) safeUser.cart = []

        return res.status(200).json({
            success:true,
            user: safeUser
        })

    }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


module.exports = {
    register,
    login,
    logout,
    getUser,
    forgotPassword
}