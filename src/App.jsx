import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import userRoutes from "./routes/userRoutes.jsx";
import adminRoutes from "./routes/adminRoutes.jsx";
import NotFound from "./pages/NotFound.jsx";

function ProtectedAdminRoute({ children }) {
  const role = useSelector((state) => state.auth.role);

  if (role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Пользовательские маршруты */}
        {userRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={route.element}
          />
        ))}

        {/* Админ маршруты с защитой */}
        {adminRoutes.map((route) => (
          <Route
            key={route.path}
            path={route.path}
            element={
              <ProtectedAdminRoute>
                {route.element}
              </ProtectedAdminRoute>
            }
          />
        ))}

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;