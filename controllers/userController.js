import mongoose from 'mongoose';
 import User from '../models/user.js';
 import bcrypt from "bcryptjs";
 import jwt from "jsonwebtoken";



export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();

    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user._id }, 
      process.env.JWT_SECRET,
      { expiresIn: "1d" } 
    );
    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        balance: user.balance
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}; 

 export const getProfile = async (req, res) => {
      try {
        const userId = req.user.id;
        const existingUser = await User.findById(userId).select('-password');

        if (!existingUser) {
          return res.status(400).json({ message: "user not found" });
        }
        res.status(200).json({ user: existingUser });

        } catch (error) {
        res.status(500).json({ message: error.message });
        }
        };

  export const updateProfile = async (req , res) => {
    try{
      const userId = req.user.id;
      const {name , email , password } = req.body;
      const existingUser = await User.findById(userId);

      if(!existingUser){
        return res.status(400).json({message : "user not found"});
      }

      const emailExists = await User.findOne({ email });
      if (emailExists && emailExists._id.toString() !== userId) {
       return res.status(400).json({ message: "Email already in use" });
      }

      if(name) existingUser.name = name;
      if(email) existingUser.email = email;
      if(password){
         existingUser.password = await bcrypt.hash(password, 10);
      }
      await existingUser.save();
      res.status(200).json({message : "profile updated successfully" ,
         user :{ 
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
        balance: existingUser.balance,
        role: existingUser.role
        } 
      });

    }catch(error){
      res.status(500).json({message : error.message});
    }
  };

  export const addBalance = async (req, res) => {
    try {
      const userId = req.user.id;
      const {amount} = req.body;
      const existingUser = await User.findById(userId);

      if (!existingUser) {
        return res.status(404).json({ message: "user not found" });
      } if (amount <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
      } 
      existingUser.balance += amount;
      await existingUser.save();
      res.status(200).json({ message: "balance added successfully", balance: existingUser.balance });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
