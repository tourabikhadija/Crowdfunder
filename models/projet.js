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
  maxInvestmentPercentage: {
  type: Number,
  required: true,
},
currentAmount: {
  type: Number,
  default: 0,
},
initialInvestment: {
  type: Number,
  default: 0,
},

   user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  investors: [
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    amount: Number,
  }
]
 
});


// إنشاء model
const projet = mongoose.model("Projet", projetSchema);

export default projet;

