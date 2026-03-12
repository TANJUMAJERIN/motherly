const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  dueDate: String,
  pregnancyWeek: Number,
  firstName: String,
  lastName: String,
  age: Number,
  phone: String,
  address: String,
  doctorName: String,
  hospitalName: String,
  bloodType: String,
  allergies: String,
  emergencyContact: String,
  updatedAt: { type: Date, default: Date.now },
}, { _id: false });

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    newsletter: { type: Boolean, default: false },
    profile: { type: profileSchema, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
