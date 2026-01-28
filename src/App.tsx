import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import DecisionGraveyard from "./components/DecisionGraveyard";
import AddDecision from "./components/AddDecision";
import DecisionDetail from "./components/DecisionDetail";
import PatternDetection from "./components/PatternDetection";
import LetterList from "./components/LetterList";
import AddLetter from "./components/AddLetter";
import LetterDetail from "./components/LetterDetail";
import LossList from "./components/LossList";
import AddLoss from "./components/AddLoss";
import LossDetail from "./components/LossDetail";
import NotFound from "./pages/NotFound";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/graveyard" element={<DecisionGraveyard />} />
      <Route path="/add" element={<AddDecision />} />
      <Route path="/decision/:id" element={<DecisionDetail />} />
      <Route path="/patterns" element={<PatternDetection />} />
      <Route path="/letters" element={<LetterList />} />
      <Route path="/letters/add" element={<AddLetter />} />
      <Route path="/letter/:id" element={<LetterDetail />} />
      <Route path="/losses" element={<LossList />} />
      <Route path="/losses/add" element={<AddLoss />} />
      <Route path="/loss/:id" element={<LossDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;
