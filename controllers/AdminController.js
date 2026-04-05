import User from "../models/user.js";
import Projet from "../models/projet.js";

// جلب جميع المستثمرين
export const getAllInvestors = async (req, res) => {
  try {
    const investors = await User.find({ role: "investor" }).select("-password");
    res.status(200).json(investors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// جلب جميع porteurs de projet
export const getAllOwners = async (req, res) => {
  try {
    const owners = await User.find({ role: "owner" }).select("-password");
    res.status(200).json(owners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// portfolio ديال مستثمر معين (المشاريع اللي استثمر فيها + total investment)
export const getInvestorPortfolio = async (req, res) => {
  try {
    const { investorId } = req.params;
    const investor = await User.findById(investorId);
    if (!investor || investor.role !== "investor") {
      return res.status(404).json({ message: "Investor not found" });
    }

    const projets = await Projet.find({ "investors.user": investorId });

    const investments = projets.map(projet => {
      const inv = projet.investors.find(i => i.user.toString() === investorId);
      return {
        projetId: projet._id,
        title: projet.title,
        amountInvested: inv.amount,
        percentage: ((inv.amount / projet.capital) * 100).toFixed(2),
      };
    });

    const totalInvested = investments.reduce((sum, inv) => sum + inv.amountInvested, 0);

    res.status(200).json({
      investor: {
        id: investor._id,
        name: investor.name,
        email: investor.email,
        balance: investor.balance,
      },
      totalInvested,
      investments
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// portfolio ديال owner معين (المشاريع اللي خلق + total raised)
export const getOwnerPortfolio = async (req, res) => {
  try {
    const { ownerId } = req.params;
    const owner = await User.findById(ownerId);
    if (!owner || owner.role !== "owner") {
      return res.status(404).json({ message: "Project owner not found" });
    }

    const projets = await Projet.find({ user: ownerId });

    const totalRaised = projets.reduce((sum, projet) => sum + projet.currentAmount, 0);

    const projectDetails = projets.map(projet => ({
      projetId: projet._id,
      title: projet.title,
      capital: projet.capital,
      currentAmount: projet.currentAmount,
      statut: projet.statut
    }));

    res.status(200).json({
      owner: {
        id: owner._id,
        name: owner.name,
        email: owner.email,
      },
      totalRaised,
      projects: projectDetails
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// جلب جميع المشاريع (admin view)
export const getAllProjects = async (req, res) => {
  try {
    const projets = await Projet.find().populate("user", "name email");
    res.status(200).json(projets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};