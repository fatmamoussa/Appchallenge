import { useState } from "react";
import { loginUser } from "../api/api";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await loginUser(name, password);
      const userWithPassword = { ...res.data.user, password };
      localStorage.setItem("user", JSON.stringify(userWithPassword));
      navigate("/challenges");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur de connexion");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {/* Header avec dégradé moderne */}
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
            <img src={logo} alt="Logo" className="w-24 h-24 mx-auto mb-4 object-contain drop-shadow-lg" />
            <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Challenge App</h1>
            <p className="text-blue-100/90 font-medium">Connectez-vous pour accéder à vos challenges</p>
          </div>

          {/* Form */}
          <div className="p-8 space-y-6">
            <div className="space-y-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Nom utilisateur"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  👤
                </div>
              </div>

              <div className="relative">
                <input
                  type="password"
                  placeholder="Mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pl-12 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔒
                </div>
              </div>
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl active:scale-95"
            >
              Se connecter
            </button>

            {error && (
              <div className="animate-fade-in p-4 bg-red-50 border border-red-100 rounded-xl">
                <p className="text-red-600 text-sm text-center font-medium flex items-center justify-center gap-2">
                  ⚠️ {error}
                </p>
              </div>
            )}

            <div className="text-center pt-4">
              <p className="text-gray-600">
                Pas de compte ?{" "}
                <button
                  onClick={() => navigate("/register")}
                  className="text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-200"
                >
                  Créer un compte
                </button>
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