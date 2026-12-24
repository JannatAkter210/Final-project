import User from "./user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (email, password) => {
  const exists = await User.findOne({ email });

  if (exists) {
    throw Object.assign(new Error("Email already registered"), { statusCode: 400 });
  }

  const hashed = await bcrypt.hash(data.password, 10);

  const user = await User.create({
    ...data,
    password: hashed,
  });

  const userObj = user.toObject();
  delete userObj.password;

  return { user: userObj, token: signToken(user._id) };

};

export const loginUserService = async (email, password) => {
    const loginUser = await User.findOne({ email }).select("+password");
    if (!loginUser || !(await bcrypt.compare(password, loginUser.password))) {
        throw Object.assign(new Error("Invalid email or password"), { statusCode: 401 });
    } 
    console.log(loginUser);
    loginUser.password = undefined;
    return { user: loginUser, token: signToken(loginUser._id) };
        
};

const signToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRED || "7d" }
  );
};
