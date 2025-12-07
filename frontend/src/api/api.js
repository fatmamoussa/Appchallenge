import axios from "axios";

// URL de base de ton backend Express
const API_URL = "http://localhost:5000/api";

// Instance Axios (utile si tu veux ajouter un token plus tard)
const api = axios.create({
  baseURL: API_URL,
});

// Récupérer le token si disponible
const getAuthHeader = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user && user.token ? { Authorization: `Bearer ${user.token}` } : {};
};

// --- AUTH ROUTES ---
export const loginUser = (name, password) =>
  api.post("/auth/login", { name, password });

export const registerUser = (name, password) =>
  api.post("/auth/register", { name, password });

export const submitProofAuth = (proofData) =>
  api.post(`/auth/submit-proof`, proofData);

export const getSubmissions = (name) =>
  api.get(`/auth/submissions/${name}`);

// --- CHALLENGE ROUTES ---
// Récupérer tous les challenges
export const getChallenges = () => 
  api.get("/challenges");

// Ajouter un challenge
export const addChallenge = (challengeData) => {
  const user = JSON.parse(localStorage.getItem("user"));
  
  // CORRECTION ICI: Envoyer createdBy au lieu de creator
  const dataWithCreator = {
    ...challengeData,
    createdBy: user?.name || "Unknown" // Changé de creator à createdBy
  };
  
  console.log("Sending challenge data with createdBy:", dataWithCreator);
  return api.post("/challenges", dataWithCreator);
};

// Mettre à jour un challenge
export const updateChallenge = (id, challengeData) =>
  api.put(`/challenges/${id}`, challengeData);

// Archiver un challenge manuellement
export const archiveChallenge = (id) =>
  api.put(`/challenges/${id}/archive`);

// Approuver un challenge
export const approveChallenge = (id) =>
  api.put(`/challenges/${id}/approve`);

// Participer à un challenge
export const participate = (id, userName) =>
  api.post(`/challenges/${id}/participate`, { userName });

// Soumettre une preuve
export const submitProof = (proofData) =>
  api.post("/challenges/submit-proof", proofData);

// Export de l'instance Axios (si tu veux l'utiliser ailleurs)
export default api;