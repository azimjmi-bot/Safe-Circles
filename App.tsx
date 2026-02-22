import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import AnxietySupport from './pages/support/AnxietySupport';
import DepressionSupport from './pages/support/DepressionSupport';
import GriefSupport from './pages/support/GriefSupport';
import Communities from './pages/Communities';
import CommunityFeed from './pages/CommunityFeed';
import HowItWorks from './pages/HowItWorks';
import SignUp from './pages/SignUp';
import Resources from './pages/Resources';
import Guidelines from './pages/Guidelines';
import Profile from './pages/Profile';
import Messages from './pages/Messages';
import Sitemap from './pages/Sitemap';
import NotFound from './pages/NotFound';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anxiety-support" element={<AnxietySupport />} />
          <Route path="/depression-support" element={<DepressionSupport />} />
          <Route path="/grief-support" element={<GriefSupport />} />
          <Route path="/communities" element={<Communities />} />
          <Route path="/community/:id" element={<CommunityFeed />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/join" element={<SignUp />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/guidelines" element={<Guidelines />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;