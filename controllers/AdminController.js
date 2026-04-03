import mongoose from 'mongoose';
import User from '../models/user.js';


export const getAllProjets = async (req, res) => {
    try {
        const projets = await Projet.find();
        res.status(200).json(projets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
     };