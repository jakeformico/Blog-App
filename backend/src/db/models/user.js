import mongoose, { Schema } from 'mongoose'

const userSchema = new Schema(
  {

    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // email: String,
    // fName: String,
    // lName: String,
  },
  { timestamps: true },
)

// Create and export model
export const User = mongoose.model('user', userSchema)
