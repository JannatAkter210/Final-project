import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "./user.model.js";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const registerUser = async (data) => {
  const { fullName, name, email, password } = data;
  const userName = fullName || name;

  const exists = await User.findOne({ email });
  if (exists) {
    throw new Error("User already exists with this email");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    fullName: userName,
    email,
    password: hashedPassword,
  });

  return {
    user: { id: user._id, fullName: user.fullName, name: user.fullName, email: user.email },
    token: generateToken(user._id),
  };
};

export const loginUserService = async ({ email, password }) => {
  // এখানে .select("+password") যোগ করা হয়েছে যাতে ডেটাবেস থেকে পাসওয়ার্ড আসে
  const user = await User.findOne({ email }).select("+password");
  
  if (!user || !user.password) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  return {
    user: { id: user._id, fullName: user.fullName, name: user.fullName, email: user.email },
    token: generateToken(user._id),
  };
};
