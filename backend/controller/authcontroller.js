import express from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const createUser = async (req, res) => {
  const { name, age, email, password } = req.body

  if (!name || !age || !email || !password) {
    return res.status(400).json({ msg: 'Missing fields detected' })
  }

  try {
    const existingEmail = await Auth.findOne({ email })
    if (existingEmail) {
      return res.status(400).json({ msg: 'User already exists' })
    }

    const user = User({
      name,
      age,
      email
    })
    await user.save();

    const userid = user._id;
    const hashedPassword = await bcrypt.hash(password, 10)

  } catch (error) {
    
  }
}