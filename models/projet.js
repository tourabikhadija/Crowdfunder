import mongoose from "mongoose";

const projetSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {    
   type: String,
    required: true,
  },

  capital:{  
    type: Number,
    required: true,
   
  },
    statut :{  
    type: String,
    enum: ["open","closed"],
    default: "open",
  },
   user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  }
 
});


// إنشاء model
const projet = mongoose.model("Projet", projetSchema);

export default projet;

