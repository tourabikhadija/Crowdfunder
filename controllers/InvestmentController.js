import mongoose from 'mongoose';
import User from '../models/user.js';


export const addBalance = async (req , res) => {

    try {
        const { amount} = req.body;
        const userId = req.user.id;
        const amountNumber = Number(amount);

        if(!amountNumber || amountNumber <=0){
            return res.status(400).json({ message: "Invalid amount"});
        }

         const user = await User.findById(userId);
        if(!user){
            return res.status(404).json({ message: "User not found"});
        } 
           
        user.balance += amountNumber;
        await user.save();
        res.status(200).json({ message: "Balance updated successfully", balance: user.balance });
        
        } catch (error) {
        res.status(500).json({ message: error.message });    
    }
};
        export const getOpenProjects = async (req, res) => {
        try {
        const projets = await projet.find({ statut : open });
        res.status(200).json(projets);
        } catch (error) {
            res.status(500).json ({ message: error.message});
    }
};

        export const getProjectDetails = async (req, res) => {
            try{
                const {id} = req.params;
                const projet = await projet.findById(id);
                if(!projet){
                    return res.status(404).json({ message: "pruojet not found"});
                }
                res.statust(200).json(projet);
            } catch (error) {
                res.status(500).json({ message: error.message});
            }   
     };
    
        export const investInProject = async (req, res) => {
            try {
                const {projetId , amount} = req.body;
                const userId = req.user.id;
                const amt = Number(amount);

                if (isNaN(amt) || amt <= 0) {
                    return res.status(400).json({ message: "Invalid amount" });
                }
                const user = await User.findById(userId);
                const projet = await Projet.findById(projetId);

                if (!user || !projet) {
                    return res.status(404).json({ message: "User or project not found" });
                }
                if (user.balance < amt) {
                    return res.status(400).json({ message: "Insufficient balance" });
                }
                if (projet.statut !== "open") {
                    return res.status(404).json({ message: "Project not available for investment" });
                }
                user.balance -= amt;
                projet.investors.push({ user: userId, amt });
                await user.save();
                await projet.save();

                res.status(200).json({
                     message: "Investment successful",
                      balance: user.balance });
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        };
        
        export const getMyInvestments = async (req, res) => {
            try {
                const userId = req.user.id;
                const projets = await Projet.find({ "investors.user": userId });
                
                const results = projets.map(projet => {
                    const investment = projet.investors.find(inv => inv.user.toString() === userId);
                    return {
                        projetId: projet._id,
                        title: projet.title,
                        amountInvested: investment.amt
                    };
                });
                res.status(200).json(results);
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        };

        export const getInvestmentDetails = async (req, res) => {
            try {
            const userId = req.user.id;
            const { projetId } = req.params;

            // نجيبو المشروع
            const projet = await Projet.findById(projetId);

            if (!projet) {
            return res.status(404).json({ message: "Project not found" });
            }

            // نقلبو على الاستثمار ديال هاد user
            const investment = projet.investors.find(
            inv => inv.user.toString() === userId
            );

            if (!investment) {
            return res.status(404).json({ message: "No investment found for this project" });
            }

            // نحسبو النسبة
            const percentage = (investment.amount / projet.capital) * 100;

            // نرجعو النتيجة
            res.status(200).json({
            projetId: projet._id,
            title: projet.title,
            montantInvesti: investment.amount,
            pourcentage: percentage
            });

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
        };