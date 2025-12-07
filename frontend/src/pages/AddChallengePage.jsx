import { useState } from "react";
import { addChallenge } from "../api/api";
import { useNavigate } from "react-router-dom";

function AddChallengePage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  
  const [form, setForm] = useState({ 
    title: "", 
    description: "", 
    dueDate: "", 
    category: "",
    creator: user?.name || "" // Ajouter le créateur ici
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // S'assurer que le créateur est inclus
      const challengeData = {
        ...form,
        creator: user?.name || "Unknown" // Inclure le nom du créateur
      };
      
      await addChallenge(challengeData);
      alert("Challenge ajouté avec succès !");
      navigate("/challenges");
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'ajout du challenge");
    }
  };

  const categories = [
    { value: "", label: "Sélectionner une catégorie", icon: "📋" },
    { value: "Sport", label: "Sport", icon: "🏃‍♂️" },
    { value: "Culture", label: "Culture", icon: "🎭" },
    { value: "Technologie", label: "Technologie", icon: "💻" },
    { value: "Éducation", label: "Éducation", icon: "📚" },
    { value: "Art", label: "Art", icon: "🎨" },
    { value: "Musique", label: "Musique", icon: "🎵" },
    { value: "Cuisine", label: "Cuisine", icon: "🍳" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8">
            <h2 className="text-3xl font-bold text-white text-center">Créer un Nouveau Challenge</h2>
            <p className="text-emerald-100 text-center mt-2">
              Créé par: <span className="font-bold">{user?.name || "Unknown"}</span>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Titre du challenge *
                </label>
                <input
                  type="text"
                  placeholder="Ex: Marathon mensuel, Défi photo journalier..."
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description détaillée *
                </label>
                <textarea
                  placeholder="Décrivez les règles, objectifs et critères du challenge..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white min-h-[120px] resize-vertical"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Date limite *
                  </label>
                  <input
                    type="date"
                    value={form.dueDate}
                    onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Catégorie *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white appearance-none"
                    required
                  >
                    {categories.map((cat) => (
                      <option key={cat.value} value={cat.value}>
                        {cat.icon} {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Champ créateur caché mais inclus */}
            <input
              type="hidden"
              value={user?.name || "Unknown"}
              onChange={(e) => setForm({ ...form, creator: e.target.value })}
            />

            <div className="flex justify-end gap-4 pt-6 border-t border-gray-100">
              <button
                type="button"
                onClick={() => navigate("/challenges")}
                className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
              >
                Créer le challenge
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddChallengePage;