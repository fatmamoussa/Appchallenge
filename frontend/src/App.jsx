import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import RegisterPage from "./pages/RegisterPage";
import ChallengeList from "./pages/ChallengeList";
import AddChallengePage from "./pages/AddChallengePage";
import EditChallengePage from "./pages/EditChallengePage";
import SubmitProofPage from "./pages/SubmitProofPage";
import MySubmissionsPage from "./pages/MySubmissionsPage";
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/challenges" element={<ChallengeList />} />
        <Route path="/add-challenge" element={<AddChallengePage />} />
        <Route path="/edit-challenge/:id" element={<EditChallengePage />} />
        <Route path="/challenges/submit-proof" element={<SubmitProofPage />} />
        <Route path="/my-submissions" element={<MySubmissionsPage />} />
      </Routes>
    </Router>
  );
}

export default App;