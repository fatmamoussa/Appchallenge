import { useState } from "react";
import { submitProofAuth } from "../api/api";
import { useLocation, useNavigate } from "react-router-dom";

export default function SubmitProofAuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { challengeId, challengeTitle } = location.state || {}; // challenge pré-sélectionné

  const user = JSON.parse(localStorage.getItem("user"));
  
  const [form, setForm] = useState({
    challengeId: challengeId || "",
    name: user?.name || "",
    proof: "",
    proofType: "url", // Par défaut: URL
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!form.proof.trim()) {
      setError("Veuillez fournir une preuve");
      return;
    }
    
    setLoading(true);
    
    try {
      await submitProofAuth(form);
      alert("🎉 Preuve soumise avec succès !");
      navigate("/my-submissions");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Erreur lors de la soumission de la preuve");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header Card */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/challenges")}
            className="mb-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            ← Retour aux challenges
          </button>

          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-8 text-white shadow-xl">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-4">📤 Soumettre une Preuve</h1>
              <p className="text-emerald-100 text-lg">
                Partagez votre accomplissement pour le challenge
              </p>
              
              {challengeTitle && (
                <div className="mt-4 bg-white/20 backdrop-blur-sm rounded-xl p-4 inline-block">
                  <p className="font-semibold">Challenge : {challengeTitle}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {/* Form Header */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              📝 Formulaire de soumission
            </h2>
            <p className="text-gray-600 mt-1">
              Remplissez les détails de votre preuve
            </p>
          </div>

          {/* Form Body */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* User Info (readonly) */}
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Soumis par</p>
                  <p className="font-semibold text-gray-900">{user?.name}</p>
                </div>
              </div>
            </div>

            {/* Challenge ID (hidden si pré-sélectionné) */}
            {!challengeId && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  ID du Challenge *
                </label>
                <input
                  type="text"
                  placeholder="Entrez l'ID du challenge"
                  value={form.challengeId}
                  onChange={(e) => setForm({ ...form, challengeId: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                />
              </div>
            )}

            {/* Proof Type Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Type de preuve *
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { value: "url", label: "🔗 URL/Lien", icon: "🔗" },
                  { value: "text", label: "📝 Texte", icon: "📝" },
                  { value: "image", label: "🖼️ Image", icon: "🖼️" },
                  { value: "video", label: "🎥 Vidéo", icon: "🎥" },
                ].map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setForm({ ...form, proofType: type.value })}
                    className={`p-3 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 ${
                      form.proofType === type.value
                        ? "border-emerald-500 bg-emerald-50"
                        : "border-gray-200 hover:border-emerald-300 hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-2xl">{type.icon}</span>
                    <span className="text-sm font-medium">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Proof Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Votre preuve *
              </label>
              
              {form.proofType === "url" ? (
                <input
                  type="url"
                  placeholder="https://exemple.com/votre-preuve"
                  value={form.proof}
                  onChange={(e) => setForm({ ...form, proof: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                />
              ) : (
                <textarea
                  placeholder={
                    form.proofType === "text" 
                      ? "Décrivez votre accomplissement en détail..."
                      : form.proofType === "image"
                      ? "URL de l'image ou description..."
                      : "URL de la vidéo ou description..."
                  }
                  value={form.proof}
                  onChange={(e) => setForm({ ...form, proof: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white min-h-[150px] resize-vertical"
                />
              )}
              
              <div className="mt-2 text-sm text-gray-500">
                {form.proofType === "url" && "Entrez un lien vers votre preuve (Google Drive, YouTube, etc.)"}
                {form.proofType === "text" && "Décrivez comment vous avez accompli le challenge"}
                {form.proofType === "image" && "Collez le lien vers votre image ou décrivez-la"}
                {form.proofType === "video" && "Collez le lien vers votre vidéo (YouTube, Vimeo, etc.)"}
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="animate-fade-in p-4 bg-red-50 border border-red-100 rounded-xl">
                <p className="text-red-600 text-sm font-medium flex items-center gap-2">
                  ⚠️ {error}
                </p>
              </div>
            )}

            {/* Tips Box */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                💡 Conseils pour une bonne preuve
              </h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Soyez précis et détaillé dans votre description</li>
                <li>• Si vous utilisez un lien, assurez-vous qu'il est accessible</li>
                <li>• Incluez des détails sur votre processus</li>
                <li>• Mentionnez les difficultés rencontrées et solutions trouvées</li>
              </ul>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 text-lg"
              >
                {loading ? (
                  <>
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Soumission en cours...</span>
                  </>
                ) : (
                  <>
                    <span>🚀</span>
                    <span>Soumettre la preuve</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Form Footer */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500">
              ⏱️ Les preuves sont évaluées sous 48h par nos administrateurs
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/challenges")}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            ← Voir tous les challenges
          </button>
          <button
            onClick={() => navigate("/my-submissions")}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            📋 Mes soumissions
          </button>
        </div>
      </div>
    </div>
  );
}