import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import FootballPredictor from './components/FootballPredictor';
import CricketPredictor from './components/CricketPredictor';
import Dashboard from './components/Dashboard';
import APIService from './services/api';
import './App.css';

const BG = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
  background-attachment: fixed;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const Header = styled.header`
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255,255,255,0.08);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Nav = styled.nav`
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

const Logo = styled(Link)`
  font-size: 1.6rem;
  font-weight: 800;
  text-decoration: none;
  background: linear-gradient(90deg, #6c63ff, #4ecdc4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-right: 1rem;
  flex-shrink: 0;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 0.4rem;
  align-items: center;
  flex: 1;
`;

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  padding: 0.45rem 1rem;
  border-radius: 20px;
  font-size: 0.92rem;
  font-weight: 500;
  transition: all 0.2s ease;
  background: ${p => p.$active ? 'linear-gradient(135deg, #6c63ff, #4ecdc4)' : 'transparent'};
  &:hover { background: ${p => p.$active ? 'linear-gradient(135deg, #6c63ff, #4ecdc4)' : 'rgba(255,255,255,0.1)'}; }
`;

const StatusBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin-left: auto;
  font-size: 0.82rem;
  color: ${p => p.$online ? '#4ecdc4' : '#ff6b6b'};
`;

const StatusDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${p => p.$online ? '#4ecdc4' : '#ff6b6b'};
  flex-shrink: 0;
`;

const Main = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 2rem 4rem;
`;

function AppInner({ apiStatus }) {
  const location = useLocation();
  const path = location.pathname;
  return (
    <>
      <Header>
        <Nav>
          <Logo to="/">⚡ UniSportXGB</Logo>
          <NavLinks>
            <NavLink to="/football" $active={path === '/football'}>⚽ Football</NavLink>
            <NavLink to="/cricket" $active={path === '/cricket'}>🏏 Cricket</NavLink>
            <NavLink to="/" $active={path === '/'}>📊 Dashboard</NavLink>
          </NavLinks>
          <StatusBadge $online={apiStatus}>
            <StatusDot $online={apiStatus} />
            {apiStatus ? 'Live' : 'Offline'}
          </StatusBadge>
        </Nav>
      </Header>
      <Main>
        <Routes>
          <Route path="/" element={<Dashboard apiStatus={apiStatus} />} />
          <Route path="/football" element={<FootballPredictor />} />
          <Route path="/cricket" element={<CricketPredictor />} />
        </Routes>
      </Main>
    </>
  );
}

function App() {
  const [apiStatus, setApiStatus] = useState(false);

  useEffect(() => {
    APIService.checkHealth()
      .then(() => setApiStatus(true))
      .catch(() => setApiStatus(false));
  }, []);

  return (
    <Router>
      <BG>
        <AppInner apiStatus={apiStatus} />
      </BG>
    </Router>
  );
}

export default App;
