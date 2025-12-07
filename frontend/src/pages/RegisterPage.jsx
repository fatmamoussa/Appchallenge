import { useState } from "react";
import { registerUser } from "../api/api";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    // Validation
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }
    
    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await registerUser(name, password);
      alert("Inscription réussie !");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Card Container */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {/* Header avec dégradé */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
            <img 
              src={logo} 
              alt="Logo" 
              className="w-20 h-20 mx-auto mb-4 object-contain drop-shadow-lg" 
            />
            <h1 className="text-3xl font-bold text-white mb-2">Challenge App</h1>
            <p className="text-purple-100/90 font-medium">Rejoignez notre communauté de challenges</p>
          </div>

          {/* Form */}
          <div className="p-8 space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Créer un compte</h2>
              <p className="text-gray-600 mt-2">Inscrivez-vous pour commencer les challenges</p>
            </div>

            <div className="space-y-4">
              {/* Nom utilisateur */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  👤
                </div>
                <input
                  type="text"
                  placeholder="Nom utilisateur"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                  disabled={loading}
                />
              </div>

              {/* Mot de passe */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔒
                </div>
                <input
                  type="password"
                  placeholder="Mot de passe (min. 6 caractères)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                  disabled={loading}
                />
              </div>

              {/* Confirmation mot de passe */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  ✅
                </div>
                <input
                  type="password"
                  placeholder="Confirmer le mot de passe"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                  disabled={loading}
                />
              </div>

              {/* Indicateur de force du mot de passe */}
              {password.length > 0 && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className={`font-medium ${password.length >= 6 ? 'text-green-600' : 'text-gray-500'}`}>
                      {password.length >= 6 ? '✓ 6 caractères minimum' : '6 caractères minimum'}
                    </span>
                    <span className="text-gray-500">
                      {password.length}/6
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        password.length >= 6 ? 'bg-green-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min(password.length * 16.67, 100)}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>

            {/* Bouton d'inscription */}
            <button
              onClick={handleRegister}
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Inscription en cours...</span>
                </>
              ) : (
                <>
                  <span>🎯</span>
                  <span>S'inscrire</span>
                </>
              )}
            </button>

            {/* Message d'erreur */}
            {error && (
              <div className="animate-fade-in p-4 bg-red-50 border border-red-100 rounded-xl">
                <p className="text-red-600 text-sm text-center font-medium flex items-center justify-center gap-2">
                  ⚠️ {error}
                </p>
              </div>
            )}

            {/* Lien vers connexion */}
            <div className="text-center pt-4">
              <p className="text-gray-600">
                Déjà un compte ?{" "}
                <button
                  onClick={() => navigate("/")}
                  disabled={loading}
                  className="text-purple-600 hover:text-purple-800 font-semibold transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Se connecter
                </button>
              </p>
            </div>

            {/* Conditions */}
            <div className="pt-4 border-t border-gray-100">
              <p className="text-xs text-gray-500 text-center">
                En vous inscrivant, vous acceptez nos conditions d'utilisation et notre politique de confidentialité.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50/50 px-8 py-4 text-center border-t border-gray-100">
            <p className="text-sm text-gray-500 font-medium">
              Développé pour la plateforme de challenges
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}