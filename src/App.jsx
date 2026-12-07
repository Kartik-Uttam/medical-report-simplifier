import { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Results from "./pages/Results";
import About from "./pages/About";

export default function App() {
  // Keep analysis results strictly in memory (never localStorage) for privacy
  const [analysisResult, setAnalysisResult] = useState(null);

  function handleStartOver() {
    setAnalysisResult(null);
  }

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={<Home onResultReady={setAnalysisResult} />}
          />
          <Route
            path="/results"
            element={
              <Results
                result={analysisResult}
                onStartOver={handleStartOver}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

