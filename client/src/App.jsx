import DashboardPage from "./pages/DashboardPage.jsx";
import Home from "./pages/Home";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<DashboardPage />}>
        {/* <Route path="" element={<RecruterDashboard />} />
        <Route path="add-job" element={<AddJob />} />
        <Route path="view-application" element={<ViewApplications />} />
        <Route path="manage-jobs" element={<ManageJobs />} /> */}
      </Route>
    </Routes>
  );
}

export default App;
