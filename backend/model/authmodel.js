import mongoose from "mongoose";

const authModel = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, {timestamps: true})

const Auth = mongoose.model('Auth', authModel)
module.exports = Auth