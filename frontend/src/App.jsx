import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import CommandCenter from './pages/CommandCenter';
import AiFridge from './pages/AiFridge';
import SmartShop from './pages/SmartShop';
import CommunityMarket from './pages/CommunityMarket';
import TestDashboard from './pages/TestDashboard';
import LandingPage from './pages/LandingPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/test" element={<TestDashboard />} />
        {/* App Interior */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<CommandCenter />} />
          <Route path="/fridge" element={<AiFridge />} />
          <Route path="/shop" element={<SmartShop />} />
          <Route path="/community" element={<CommunityMarket />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;