import { useEffect, useState } from "react";
import { getChallenges, archiveChallenge, approveChallenge, participate } from "../api/api";
import { Link, useNavigate } from "react-router-dom";

export default function ChallengeList() {
  const [challenges, setChallenges] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Charger l'utilisateur et les challenges
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    console.log(" User from localStorage:", storedUser);
    setUser(storedUser);
    fetchChallenges();
  }, []);

  const fetchChallenges = async () => {
    try {
      const res = await getChallenges();
      console.log("Challenges from API:", res.data);

      // CORRECTION ICI: Utilisez createdBy, pas creator
      const safeChallenges = res.data.challenges.map(c => ({
        ...c,
        participants: c.participants || [],
        // CHANGEMENT: createdBy au lieu de creator
        createdBy: c.createdBy || "Unknown"
      }));

      console.log("Processed challenges:", safeChallenges); // Pour déboguer
      setChallenges(safeChallenges);
    } catch (err) {
      console.error("Error fetching challenges:", err);
    }
  };

  // Fonctions pour actions admin
  const handleArchive = async (id) => {
    if (!window.confirm("Voulez-vous vraiment archiver ce challenge ?")) return;
    try {
      await archiveChallenge(id);
      alert("Challenge archivé !");
      fetchChallenges();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'archivage");
    }
  };

  const handleApprove = async (id) => {
    if (!window.confirm("Voulez-vous approuver ce challenge ?")) return;
    try {
      await approveChallenge(id);
      alert("Challenge approuvé !");
      fetchChallenges();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'approbation");
    }
  };

  // Fonction pour participer (participant)
  const handleParticipate = async (challengeId) => {
    if (!user) return alert("Vous devez être connecté pour participer.");

    try {
      const res = await participate(challengeId, user.name);
      alert(res.data.message);

      setChallenges((prevChallenges) =>
        prevChallenges.map((c) =>
          c._id === challengeId
            ? { ...c, participants: [...c.participants, { name: user.name, dateSubmitted: new Date() }] }
            : c
        )
      );
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Erreur lors de la participation.");
    }
  };

  // Fonction Déconnexion
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  const isAdmin = user?.name?.toLowerCase() === "fatma";

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Liste des Challenges</h1>
            <p className="text-gray-600 text-lg">Gérez et participez aux challenges</p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {user && !isAdmin && (
              <button
                onClick={() => navigate("/my-submissions")}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
              >
                📋 Mes soumissions
              </button>
            )}
            
            <button
              onClick={() => navigate("/add-challenge")}
              className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <span>+</span>
              <span>Ajouter un Challenge</span>
            </button>
          </div>
        </div>

        {/* User Info Card */}
        {user && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-8 border border-blue-100 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl font-bold">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Bienvenue, {user.name}!
                  </h3>
                  <p className="text-gray-600">
                    {isAdmin ? "👑 Administrateur" : "🎯 Participant"}
                  </p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
              >
                Déconnexion
              </button>
            </div>
          </div>
        )}

        {/* Stats Card */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 mb-8 border border-amber-100 shadow-lg">
          <h4 className="text-lg font-bold text-amber-900 mb-4 flex items-center gap-2">
            📊 Informations
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4 shadow-md">
              <p className="text-sm text-amber-700 font-medium">Total des challenges</p>
              <p className="text-2xl font-bold text-amber-900">{challenges.length}</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-md">
              <p className="text-sm text-amber-700 font-medium">Challenges actifs</p>
              <p className="text-2xl font-bold text-amber-900">
                {challenges.filter(c => !c.archived).length}
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-md">
              <p className="text-sm text-amber-700 font-medium">Participants totaux</p>
              <p className="text-2xl font-bold text-amber-900">
                {challenges.reduce((acc, c) => acc + (c.participants?.length || 0), 0)}
              </p>
            </div>
          </div>
        </div>

        {/* Challenges Grid */}
        {challenges.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center border border-gray-100">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">📝</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Aucun challenge disponible</h3>
            <p className="text-gray-600 mb-8">Soyez le premier à créer un challenge !</p>
            <button
              onClick={() => navigate("/add-challenge")}
              className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl text-lg"
            >
              + Créer un nouveau challenge
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {challenges.map((c) => {
              // CORRECTION ICI: Utilisez createdBy au lieu de creator
              const isCreator = user?.name?.toLowerCase() === c.createdBy?.toLowerCase();
              const canEdit = isAdmin || isCreator;
              const hasParticipated = c.participants?.some(p => p.name === user?.name);

              return (
                <div key={c._id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group hover:-translate-y-1">
                  {/* Card Header */}
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-white line-clamp-2">{c.title}</h3>
                      {c.approved && (
                        <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                          ✅ Approuvé
                        </span>
                      )}
                    </div>
                    <p className="text-blue-100 text-sm line-clamp-2">{c.description}</p>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2 text-gray-600">
                        <span className="font-semibold">👤 Créateur:</span>
                        {/* CORRECTION ICI: Affichez createdBy */}
                        <span>{c.createdBy}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <span className="font-semibold">📅 Date limite:</span>
                        <span>{new Date(c.dueDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <span className="font-semibold">👥 Participants:</span>
                        <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                          {c.participants?.length || 0}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      {!isAdmin && !c.archived && c.approved &&  (
                        <button
                          onClick={() => handleParticipate(c._id)}
                          className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
                        >
                          🎯 Participer
                        </button>
                      )}

                      {canEdit && (
                        <Link to={`/edit-challenge/${c._id}`} className="flex-1">
                          <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg">
                            ✏️ Modifier
                          </button>
                        </Link>
                      )}

                      {isAdmin && (
                        <>
                          <button
                            onClick={() => handleArchive(c._id)}
                            className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
                          >
                            🗑️ Archiver
                          </button>
                          {!c.approved && (
                            <button
                              onClick={() => handleApprove(c._id)}
                              className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
                            >
                              ✅ Approuver
                            </button>
                          )}
                        </>
                      )}

                      {!isAdmin && !c.archived && hasParticipated && (
                        <button
                          onClick={() => navigate("/challenges/submit-proof", { state: { challengeId: c._id } })}
                          className="w-full px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
                        >
                          📤 Soumettre une preuve
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}