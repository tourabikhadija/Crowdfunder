import mongoose from 'mongoose';
import projet from '../models/projet.js';


export const creatProjet = async (req, res) => {
    try {
        const { title, description, capital , statut} = req.body;
        const userId = req.user.id;

        const newProjet = new Projet ({
            title,
            description,
            capital,
            statut,
            user: userId
        });

        await newProjet.save();
        res.status(201).json({ message: "Projet created successfully", projet: newProjet });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllProjets = async (req, res) => {
    try{
        const projets = await Projet.find();
        res.status(200).json(projets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
     };

export const updateProjet = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        const projet = await Projet.findById(id);
        if(!projet){
            return res.status(404).json({ message: "projet not found"});
        }
        if(projet.user.toString() !== userId){
           return res.status(403).json({ message: "Unauthorized"});
        }
        const { title, description, capital , statut} = req.body;
        projet.title = title || projet.title;
        projet.description = description || projet.description;
        projet.capital = capital || projet.capital;
        projet.statut = statut || projet.statut;                        
        await projet.save();
        res.status(200).json({ message: "projet updated successfully", projet });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteProjet = async (req,res) =>{
    try {
        const { id } = req.params;
         const userId = req.user.id;
        const projet = await Projet.findById(id);   
        if(!projet){
            return res.status(404).json({ message: "projet not found"});
        }           
        if(projet.user.toString() !== userId){
              return res.status(403).json({ message: "Unauthorized"});
        }
        await projet.remove();
        res.status(200).json({ message: "projet deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });       
    }   
};

export const closeProjet = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const projet = await Projet.findById(id);
    if (!projet) return res.status(404).json({ message: "Projet not found" });
    if (projet.user.toString() !== userId) return res.status(403).json({ message: "Unauthorized" });

    projet.statut = "closed";
    await projet.save();

    res.status(200).json({ message: "Projet closed successfully", projet });
    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
        