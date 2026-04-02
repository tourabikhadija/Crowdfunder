import mongoose from 'mongoose';
 import User from '../models/user.js';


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
      }
      existingUser.balance += amount;
      await existingUser.save();
      res.status(200).json({ message: "balance added successfully", balance: existingUser.balance });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
