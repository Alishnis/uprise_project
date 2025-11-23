import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App';
import APIPagesHome from './components/APIPages/APIPagesHome';
import CrunchbaseAPIPage from './components/APIPages/CrunchbaseAPIPage';
import AngelListAPIPage from './components/APIPages/AngelListAPIPage';
import StartupGenomeAPIPage from './components/APIPages/StartupGenomeAPIPage';
import GoogleNLAPIPage from './components/APIPages/GoogleNLAPIPage';
import WatsonNLUPage from './components/APIPages/WatsonNLUPage';
import ClarifaiAPIPage from './components/APIPages/ClarifaiAPIPage';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/api" element={<APIPagesHome />} />
        <Route path="/api/crunchbase" element={<CrunchbaseAPIPage />} />
        <Route path="/api/angellist" element={<AngelListAPIPage />} />
        <Route path="/api/startup-genome" element={<StartupGenomeAPIPage />} />
        <Route path="/api/google-nl" element={<GoogleNLAPIPage />} />
        <Route path="/api/watson-nlu" element={<WatsonNLUPage />} />
        <Route path="/api/clarifai" element={<ClarifaiAPIPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
