import mongoose, { Schema } from 'mongoose'

const userSchema = new Schema(
  {
    fName: String,
    lName: String,
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true },
)

// Create and export model
export const User = mongoose.model('user', userSchema)
