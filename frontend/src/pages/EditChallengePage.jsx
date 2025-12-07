import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { updateChallenge, getChallenges } from "../api/api";

function EditChallengePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
  });
  const [user, setUser] = useState(null);
  const [creatorName, setCreatorName] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

    const fetchChallenge = async () => {
      try {
        const res = await getChallenges();
        const challenge = res.data.challenges.find((c) => c._id === id);

        if (!challenge) {
          alert("Challenge introuvable !");
          return navigate("/challenges");
        }

        setForm({
          title: challenge.title,
          description: challenge.description,
          dueDate: challenge.dueDate?.split("T")[0],
        });

        // CORRECTION ICI: Utilisez createdBy au lieu de creator
        setCreatorName(challenge.createdBy || challenge.creator);
        
        console.log("Challenge loaded:", challenge);
        console.log("Creator name from challenge:", challenge.createdBy);
        console.log("Current user:", storedUser?.name);
      } catch (error) {
        console.error(error);
        alert("Erreur lors du chargement du challenge");
        navigate("/challenges");
      } finally {
        setLoading(false);
      }
    };

    fetchChallenge();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateChallenge(id, form);
      alert("Challenge modifié avec succès !");
      navigate("/challenges");
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la mise à jour");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Chargement...</p>
        </div>
      </div>
    );
  }

  // CORRECTION ICI: Comparaison avec creatorName qui contient createdBy
  const isAdmin = user?.name?.toLowerCase() === "fatma";
  const canEdit = isAdmin || (user?.name?.toLowerCase() === String(creatorName)?.toLowerCase());

  console.log("Can edit check:", {
    userName: user?.name,
    creatorName: creatorName,
    isAdmin: isAdmin,
    canEdit: canEdit
  });

  if (!canEdit) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🚫</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Accès refusé</h3>
            <p className="text-red-600 font-medium">
              Vous n'êtes pas autorisé à modifier ce challenge.
            </p>
            <div className="mt-4 p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
              <p>Créateur du challenge: <strong>{creatorName}</strong></p>
              <p>Vous êtes connecté en tant que: <strong>{user?.name}</strong></p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              onClick={() => navigate("/challenges")}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
            >
              Retour aux challenges
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8">
            <h2 className="text-3xl font-bold text-white text-center">Modifier un Challenge</h2>
            <p className="text-emerald-100 text-center mt-2">
              Créé par: <span className="font-bold">{creatorName}</span>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Titre du challenge
                </label>
                <input
                  type="text"
                  placeholder="Titre"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  placeholder="Description détaillée du challenge..."
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white min-h-[120px] resize-vertical"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Date limite
                </label>
                <input
                  type="date"
                  value={form.dueDate}
                  onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                  required
                />
              </div>
            </div>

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
                Enregistrer les modifications
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditChallengePage;