const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false },
  role:     { type: String, enum: ['user','admin'], default: 'user' },
  phone:    { type: String },
  address:  {
    street:  String,
    city:    String,
    state:   String,
    zipCode: String,
    country: { type: String, default: 'India' }
  }
}, { timestamps: true });

// Mongoose 8 — no next() parameter
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.matchPassword = async function (entered) {
  return bcrypt.compare(entered, this.password);
};

module.exports = mongoose.model('User', userSchema);