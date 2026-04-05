import Projet from "../models/projet.js";
import User from "../models/user.js";

// إضافة رصيد للمستخدم
export const addBalance = async (req, res) => {
  try {
    const { amount } = req.body;
    const userId = req.user.id;
    const amt = Number(amount);

    if (!amt || amt <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.balance += amt;
    await user.save();

    res.status(200).json({ message: "Balance updated successfully", balance: user.balance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// جلب المشاريع المفتوحة فقط
export const getOpenProjects = async (req, res) => {
  try {
    const projets = await Projet.find({ statut: "open" });
    res.status(200).json(projets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// جلب تفاصيل مشروع معين
export const getProjectDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const projet = await Projet.findById(id);
    if (!projet) return res.status(404).json({ message: "Project not found" });

    res.status(200).json(projet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// الاستثمار فـ مشروع
export const investInProject = async (req, res) => {
  try {
    const { projetId, amount } = req.body;
    const userId = req.user.id;
    const amt = Number(amount);

    if (isNaN(amt) || amt <= 0) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    const user = await User.findById(userId);
    const projet = await Projet.findById(projetId);

    if (!user || !projet) return res.status(404).json({ message: "User or project not found" });

    if (user.balance < amt) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    if (projet.statut !== "open") {
      return res.status(400).json({ message: "Project is not open for investment" });
    }

    // حساب totalInvested حتى دابا
    const totalInvested = projet.investors.reduce((sum, inv) => sum + inv.amount, 0);

    // 50% limit لكل investor
    if (amt > projet.capital * (projet.maxInvestmentPercentage / 100)) {
      return res.status(400).json({ message: "Cannot invest more than allowed percentage of project capital" });
    }

    // ما يزيدش على capital
    if (totalInvested + amt > projet.capital) {
      return res.status(400).json({ message: "Investment exceeds remaining project capital" });
    }

    // تحديث رصيد المستخدم
    user.balance -= amt;
    await user.save();

    // تسجيل الاستثمار
    projet.investors.push({ user: userId, amount: amt });
    projet.currentAmount += amt;

    // auto-close إذا وصل المشروع للcapital
    if (projet.currentAmount >= projet.capital) {
      projet.statut = "closed";
    }

    await projet.save();

    res.status(200).json({
      message: "Investment successful",
      balance: user.balance,
      currentAmount: projet.currentAmount,
      statut: projet.statut
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// جلب الاستثمارات ديالي
export const getMyInvestments = async (req, res) => {
  try {
    const userId = req.user.id;
    const projets = await Projet.find({ "investors.user": userId });

    const results = projets.map(projet => {
      const investment = projet.investors.find(inv => inv.user.toString() === userId);
      return {
        projetId: projet._id,
        title: projet.title,
        amountInvested: investment.amount,
        percentage: ((investment.amount / projet.capital) * 100).toFixed(2)
      };
    });

    res.status(200).json(results);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// جلب تفاصيل استثمار محدد فـ مشروع
export const getInvestmentDetails = async (req, res) => {
  try {
    const userId = req.user.id;
    const { projetId } = req.params;

    const projet = await Projet.findById(projetId);
    if (!projet) return res.status(404).json({ message: "Project not found" });

    const investment = projet.investors.find(inv => inv.user.toString() === userId);
    if (!investment) return res.status(404).json({ message: "No investment found for this project" });

    const percentage = ((investment.amount / projet.capital) * 100).toFixed(2);

    res.status(200).json({
      projetId: projet._id,
      title: projet.title,
      amountInvested: investment.amount,
      percentage
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};