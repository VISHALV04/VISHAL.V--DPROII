import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";

import Members from "./pages/Members";
import ViewMembers from "./pages/ViewMembers";
import AddMembers from "./pages/AddMembers";
import EditMembers from "./pages/EditMembers";
import DeleteMembers from "./pages/DeleteMembers";

import Trainers from "./pages/Trainers";
import ViewTrainers from "./pages/ViewTrainers";
import AddTrainer from "./pages/AddTrainer";
import EditTrainer from "./pages/EditTrainer";
import DeleteTrainer from "./pages/DeleteTrainer";

import Plans from "./pages/Plans";

function ProtectedRoute({ isLoggedIn, children }) {
  if (!isLoggedIn) {
    return <Navigate to="/" />;
  }

  return children;
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      {isLoggedIn && <Navbar />}

      <div>
        {isLoggedIn && <Sidebar setIsLoggedIn={setIsLoggedIn} />}

        <Routes>
          <Route
            path="/"
            element={
              isLoggedIn ? (
                <Navigate to="/dashboard" />
              ) : (
                <LandingPage setIsLoggedIn={setIsLoggedIn} />
              )
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/members"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Members />
              </ProtectedRoute>
            }
          >
            <Route path="view" element={<ViewMembers />} />
            <Route path="add" element={<AddMembers />} />
            <Route path="edit" element={<EditMembers />} />
            <Route path="delete" element={<DeleteMembers />} />
          </Route>

          <Route
            path="/trainers"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Trainers />
              </ProtectedRoute>
            }
          >
            <Route path="view" element={<ViewTrainers />} />
            <Route path="add" element={<AddTrainer />} />
            <Route path="edit" element={<EditTrainer />} />
            <Route path="delete" element={<DeleteTrainer />} />
          </Route>

          <Route
            path="/plans"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Plans />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
export default App;