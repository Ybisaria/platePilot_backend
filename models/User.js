const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  age: { Number },
  gender: {
    type: String,
    enum: ["male", "female", "other"],
  },
  height: Number, // in cm
  weight: Number, // in kg
  deitaryGoal: {
    type: String, // weight gain , wiehgt lose , "maintiance "
  },
  activityLevel: {
    type: String, // ye sab bus ek he bar pucha jayega
  },
  healthCondition: {
    type: String, // stores the underline health condition usko dhayan me rakh k meal gen krega ai
  },
});

// hash passowrd before saving it
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});
module.exports = mongoose.model("User", UserSchema);
