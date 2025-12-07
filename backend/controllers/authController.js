const User = require("../models/auth");
const Challenge = require("../models/Challenge"); 

const login = async (req, res) => {
  const { name, password } = req.body;
  if (!name || !password)
    return res.status(400).json({ message: "Nom et mot de passe obligatoires !" });

  // Vérification admin
  if (name.toLowerCase() === "fatma" && password === "123456") {
    return res.status(200).json({
      message: "Connexion réussie !",
      role: "admin",
      user: { name },
    });
  }

  // Vérifier participant dans MongoDB
  const participant = await User.findOne({ name });
  if (!participant) return res.status(404).json({ message: "Utilisateur non trouvé !" });

  // Vérifier mot de passe (simple ici)
  if (participant.password !== password) {
    return res.status(401).json({ message: "Mot de passe incorrect !" });
  }

  return res.status(200).json({
    message: "Connexion réussie !",
    role: "participant",
    user: participant,
  });
};
const register = async (req, res) => {
  const { name, password } = req.body;
  if (!name || !password) return res.status(400).json({ message: "Nom et mot de passe obligatoires !" });

  const existingUser = await User.findOne({ name });
  if (existingUser) return res.status(400).json({ message: "Utilisateur existe déjà !" });

  const newUser = new User({ name, password, role: "participant" });
  await newUser.save();

  return res.status(201).json({ message: "Inscription réussie !", user: newUser });
};

// Soumettre une preuve pour un challenge
const submitProofAuth = async (req, res) => {
  try {
    const { name, proof, challengeId } = req.body;

    if (!name || !proof || !challengeId) {
      return res.status(400).json({ message: "Nom, preuve et challengeId obligatoires !" });
    }

    // Vérifier que l'utilisateur existe
    const user = await User.findOne({ name });
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

    // Vérifier que le challenge existe
    const challenge = await Challenge.findById(challengeId);
    if (!challenge) return res.status(404).json({ message: "Challenge non trouvé" });

    // Ajouter la soumission
    user.submissions.push({
      proof,
      challengeId,
      dateSubmitted: new Date()
    });

    await user.save();

    res.status(200).json({ message: "Preuve soumise !", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Récupérer toutes les preuves d’un participant
const getSubmissions = async (req, res) => {
  const { name } = req.params;
  const participant = await User.findOne({ name }).populate({
    path: "submissions.challengeId",
    select: "title description date",
  });

  if (!participant) return res.status(404).json({ message: "Participant non trouvé !" });

  res.status(200).json({ submissions: participant.submissions });
};


const deleteAllSubmissions = async (req, res) => {
  try {
    // Supprime toutes les soumissions de tous les utilisateurs
    await User.updateMany({}, { $set: { submissions: [] } });

    res.status(200).json({ message: "Toutes les soumissions ont été supprimées !" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = { login,register, submitProofAuth, getSubmissions,deleteAllSubmissions };
