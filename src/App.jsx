import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import ErrorBoundary from "./components/errorboundry";

function App() {
  return (
    <Router>
      <Header />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/signup" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<ErrorBoundary>
            <Dashboard />
          </ErrorBoundary>} />
          {/* <Route path="/requests/received" element={<RequestReceived />} />
          <Route path="/connections" element={<Connections />} /> */}
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
