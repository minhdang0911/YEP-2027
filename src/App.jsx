import { Routes, Route } from "react-router-dom";
import CreatePage from "./pages/CreatePage";
import CheckinPage from "./pages/CheckinPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<CheckinPage />} />
      <Route path="/checkin" element={<CheckinPage />} />
      <Route path="/create" element={<CreatePage />} />
    </Routes>
  );
}

export default App;
