const Challenge = require("../models/Challenge");
const User = require("../models/auth"); // Ajouté pour utiliser User

const getChallenges = async (req, res) => {
  try {
    // Récupérer tous les challenges
    const challenges = await Challenge.find();

    // Archiver automatiquement ceux dont la date est dépassée
    challenges.forEach(async (ch) => {
      if (!ch.archived && new Date(ch.dueDate) < new Date()) {
        ch.archived = true;
        await ch.save();
      }
    });

    res.status(200).json({ message: "Challenges récupérés", challenges });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Ajouter un challenge
const addChallenge = async (req, res) => {
  try {
    const { title, description, dueDate, category, createdBy } = req.body; // Ajouté createdBy
    
    if(!title || !description || !dueDate) 
      return res.status(400).json({ message: "Champs obligatoires manquants" });

    const newChallenge = new Challenge({ 
      title, 
      description, 
      dueDate, 
      category,
      createdBy: createdBy || "Unknown" // Modifié: creator → createdBy
    });
    
    await newChallenge.save();
    
    res.status(201).json({ 
      message: "Challenge créé !", 
      challenge: newChallenge 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mettre à jour un challenge
const updateChallenge = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, dueDate, createdBy } = req.body; // Ajouté createdBy

    const challenge = await Challenge.findById(id);
    if(!challenge) return res.status(404).json({ message: "Challenge non trouvé" });

    if(title) challenge.title = title;
    if(description) challenge.description = description;
    if(dueDate) challenge.dueDate = dueDate;
    if(createdBy) challenge.createdBy = createdBy; // Optionnel: pour modifier le créateur

    await challenge.save();
    res.status(200).json({ message: "Challenge mis à jour !", challenge });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Archiver un challenge manuellement
const archiveChallenge = async (req, res) => {
  try {
    const { id } = req.params;
    const challenge = await Challenge.findById(id);
    if(!challenge) return res.status(404).json({ message: "Challenge non trouvé" });

    challenge.archived = true;
    await challenge.save();

    res.status(200).json({ message: "Challenge archivé !", challenge });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Soumettre une preuve
const submitProof = async (req, res) => {
  try {
    const { name, proof, challengeId } = req.body;

    if (!name || !proof || !challengeId) {
      return res.status(400).json({ message: "Nom, preuve et challengeId obligatoires !" });
    }

    // Vérifier utilisateur
    const user = await User.findOne({ name });
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

    // Vérifier challenge
    const challenge = await Challenge.findById(challengeId);
    if (!challenge) return res.status(404).json({ message: "Challenge non trouvé" });

    // Vérifier si l'utilisateur a déjà soumis une preuve pour ce challenge
    const alreadySubmitted = challenge.participants.some(p => p.name === name);
    if (alreadySubmitted) {
      return res.status(400).json({ message: "Vous avez déjà soumis une preuve pour ce challenge" });
    }

    // Ajouter la soumission à l'utilisateur
    user.submissions.push({
      proof,
      challengeId,
      dateSubmitted: new Date()
    });
    await user.save();

    // Ajouter la participation au challenge
    challenge.participants.push({
      name,
      proof,
      dateSubmitted: new Date()
    });
    await challenge.save();

    res.status(200).json({ 
      message: "Preuve soumise avec succès !", 
      user, 
      challenge 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Participer à un challenge (sans preuve)
const participate = async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);
    const userName = req.body.userName;

    if (!challenge) return res.status(404).json({ message: "Challenge non trouvé." });

    // Vérifier si l'utilisateur a déjà participé
    if (challenge.participants.some(p => p.name === userName)) {
      return res.status(400).json({ message: "Vous avez déjà participé à ce challenge." });
    }

    // Ajouter la participation (sans preuve pour l'instant)
    challenge.participants.push({ 
      name: userName, 
      dateSubmitted: new Date() 
    });
    await challenge.save();

    res.status(200).json({ 
      message: "Participation enregistrée avec succès !", 
      participantsCount: challenge.participants.length 
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Approuver un challenge
const approveChallenge = async (req, res) => {
  try {
    const { id } = req.params;
    const challenge = await Challenge.findById(id);
    if (!challenge) return res.status(404).json({ message: "Challenge non trouvé" });

    challenge.approved = true;
    await challenge.save();

    res.status(200).json({ 
      message: "Challenge approuvé avec succès !", 
      challenge 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { 
  getChallenges, 
  addChallenge, 
  updateChallenge, 
  archiveChallenge, 
  submitProof, 
  participate, 
  approveChallenge 
};