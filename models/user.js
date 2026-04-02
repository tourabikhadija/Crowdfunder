import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
    },

    email: {
        type:String,
        required:true,
        unique:true,
    },

    balance : {
        type:Number,
        default: 0,
    },

    role:{
        type: String,
        enum : ["investor", "owner", "admin" ],
        required:true,
        default: "investor",
    },

    password :{
        type: String,
        required: true,
        unique: true,
    }

});
const user = mongoose.model("User", userSchema);

export default user;
