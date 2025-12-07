import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSubmissions } from "../api/api";

export default function MySubmissionsPage() {
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user?.name) {
      navigate("/");
      return;
    }
    fetchSubmissions();
  }, [user, navigate]);

  const fetchSubmissions = async () => {
    try {
      const res = await getSubmissions(user.name);
      setSubmissions(res.data.submissions || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "approuvé":
      case "approved":
        return "bg-green-100 text-green-800";
      case "en attente":
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "rejeté":
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "approuvé":
      case "approved":
        return "✅";
      case "en attente":
      case "pending":
        return "⏳";
      case "rejeté":
      case "rejected":
        return "❌";
      default:
        return "📄";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Chargement de vos soumissions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/challenges")}
            className="mb-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            ← Retour aux challenges
          </button>

          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Mes Soumissions</h1>
                <p className="text-purple-100 text-lg">
                  Retrouvez toutes vos soumissions de preuves
                </p>
              </div>
              
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                <div className="text-center">
                  <p className="text-2xl font-bold">{submissions.length}</p>
                  <p className="text-purple-100 text-sm">Total des soumissions</p>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* Submissions List */}
        {submissions.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center border border-gray-100">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">📄</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Aucune soumission</h3>
            <p className="text-gray-600 mb-6">
              Vous n'avez soumis aucune preuve pour le moment.
            </p>
            <p className="text-gray-500 mb-8">
              Participez à des challenges et soumettez vos preuves pour les voir apparaître ici !
            </p>
            <button
              onClick={() => navigate("/challenges")}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
            >
              Voir les challenges
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {submissions.map((s, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group hover:-translate-y-1"
              >
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-xl font-bold text-gray-900">
                          {s.challengeId?.title || "Challenge non spécifié"}
                        </h3>
                       
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">📅 Date:</span>
                          <span>{new Date(s.dateSubmitted).toLocaleDateString('fr-FR', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}</span>
                        </div>
                        
                        {s.evaluatedAt && (
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">📊 Évalué le:</span>
                            <span>{new Date(s.evaluatedAt).toLocaleDateString('fr-FR')}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      <div className="bg-gray-50 rounded-xl p-4 text-center">
                        <p className="text-sm text-gray-600">ID Soumission</p>
                        <p className="font-mono text-sm font-bold text-gray-800">
                          #{s._id?.slice(-8) || idx + 1}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Proof Section */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                      📋 Preuve soumise
                    </h4>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-gray-800 whitespace-pre-wrap break-words">
                        {s.proof || "Aucune preuve fournie"}
                      </p>
                    </div>
                  </div>

                  {/* Additional Information */}
                  {(s.comments || s.feedback) && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                        💬 Commentaires
                      </h4>
                      <div className="bg-blue-50 rounded-xl p-4">
                        <p className="text-blue-800 whitespace-pre-wrap">
                          {s.comments || s.feedback}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Proof Type Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600 font-medium">Type:</span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-lg text-sm font-medium">
                        {s.proofType || "Texte"}
                      </span>
                    </div>
                    
                    {s.score !== undefined && (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600 font-medium">Score:</span>
                        <span className="px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg text-sm font-bold">
                          {s.score}/100
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Note */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            📝 <strong>Note:</strong> Les soumissions sont évaluées par les administrateurs.
            Vous serez notifié lorsque votre preuve sera approuvée ou rejetée.
          </p>
        </div>
      </div>
    </div>
  );
}