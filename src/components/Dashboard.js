import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import APIService from '../services/api';

const C = {
  cardBg: 'rgba(255,255,255,0.06)',
  cardBorder: 'rgba(255,255,255,0.1)',
  accentPrimary: '#6c63ff',
  accentSecondary: '#4ecdc4',
  textSecondary: 'rgba(255,255,255,0.65)',
  textMuted: 'rgba(255,255,255,0.35)',
  gradientBtn: 'linear-gradient(135deg, #6c63ff, #4ecdc4)',
  gradientText: 'linear-gradient(90deg, #6c63ff, #4ecdc4)',
};

const Wrap = styled.div`padding-top: 2.5rem;`;

/* ── Hero ── */
const Hero = styled.div`text-align: center; margin-bottom: 3rem;`;

const CTARow = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 1.75rem;
`;

const CTABtn = styled.button`
  background: ${C.gradientBtn};
  border: none;
  color: white;
  padding: 0.8rem 2rem;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: opacity 0.2s;
  &:hover { opacity: 0.88; }
`;

/* ── Stats Row ── */
const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  margin-bottom: 2.5rem;
`;

const StatCard = styled.div`
  background: ${C.cardBg};
  border: 1px solid ${C.cardBorder};
  border-radius: 14px;
  padding: 1.5rem;
  text-align: center;
`;

const StatNum = styled.div`
  font-size: 2.2rem;
  font-weight: 800;
  background: ${C.gradientText};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const StatLabel = styled.div`color: white; font-size: 0.95rem; font-weight: 600; margin-top: 0.25rem;`;
const StatSub = styled.div`color: ${C.textMuted}; font-size: 0.78rem;`;

/* ── Section title ── */
const SectionTitle = styled.h2`
  font-size: 1.4rem;
  font-weight: 700;
  background: ${C.gradientText};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.3rem;
`;

const SectionSub = styled.p`color: ${C.textSecondary}; font-size: 0.88rem; margin-bottom: 1rem;`;

/* ── Table ── */
const TableCard = styled.div`
  background: ${C.cardBg};
  border: 1px solid ${C.cardBorder};
  border-radius: 14px;
  overflow: hidden;
  margin-bottom: 2.5rem;
`;

const Table = styled.table`width: 100%; border-collapse: collapse;`;

const THead = styled.thead`background: rgba(255,255,255,0.06);`;

const Th = styled.th`
  padding: 0.75rem 1rem;
  text-align: left;
  color: ${C.textSecondary};
  font-size: 0.82rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 600;
`;

const Tr = styled.tr`
  background: ${p => p.$highlight ? 'rgba(108,99,255,0.12)' : 'transparent'};
  border-left: ${p => p.$highlight ? `3px solid ${C.accentPrimary}` : '3px solid transparent'};
  border-bottom: 1px solid rgba(255,255,255,0.06);
`;

const Td = styled.td`
  padding: 0.75rem 1rem;
  color: ${p => p.$best ? C.accentSecondary : 'white'};
  font-weight: ${p => p.$best ? '700' : '400'};
  font-size: 0.9rem;
`;

/* ── Status Card ── */
const StatusCard = styled.div`
  background: ${C.cardBg};
  border: 1px solid ${C.cardBorder};
  border-radius: 14px;
  padding: 1.5rem;
  margin-bottom: 2.5rem;
`;

const StatusRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.4rem 0;
  color: white;
  font-size: 0.9rem;
`;

const Dot = styled.div`
  width: 8px; height: 8px;
  border-radius: 50%;
  background: ${p => p.$on ? '#4ecdc4' : '#ff6b6b'};
  flex-shrink: 0;
`;

const StatusLabel = styled.span`color: ${C.textSecondary}; min-width: 70px;`;

/* ── Features ── */
const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
`;

const FeatureCard = styled.div`
  background: ${C.cardBg};
  border: 1px solid ${C.cardBorder};
  border-radius: 14px;
  padding: 1.5rem;
`;

const FeatureCardTitle = styled.h3`
  color: white;
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const FeatureList = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.1rem;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.2rem 0;
  font-size: 0.85rem;
  color: ${C.textSecondary};
`;

const FeatureDot = styled.div`
  width: 4px; height: 4px;
  border-radius: 50%;
  background: ${C.accentPrimary};
  flex-shrink: 0;
`;

const FOOTBALL_FEATURES = [
  'Rolling Form (5-match)', 'Home/Away Win Rate', 'Head-to-Head Record',
  'League Position', 'Goals Scored Avg', 'Goals Conceded Avg',
  'Shots on Target', 'Yellow Cards', 'Venue Win Rate',
  'Tournament Type', 'Neutral Venue Flag', 'Fatigue Proxy',
];

const CRICKET_FEATURES = [
  'Rolling Run Rate', 'Bowling Economy', 'Wicket Loss Rate',
  'Toss Winner & Decision', 'Venue Batting Win%', 'H2H Win Rate',
  'Batting Average', 'Bowling Average', 'Auction Spend (IPL)',
  'ICC Rankings', 'Match Phase', 'Day/Night Flag', 'Pitch Type',
];

const MODEL_ROWS = [
  { name: 'Logistic Regression', fa: '54.0%', ff: '0.52', ca: '58.0%', cf: '0.55', highlight: false },
  { name: 'Random Forest',       fa: '64.1%', ff: '0.62', ca: '67.6%', cf: '0.66', highlight: false },
  { name: 'MLP Neural Net',      fa: '64.7%', ff: '0.63', ca: '69.0%', cf: '0.67', highlight: false },
  { name: '⭐ XGBoost (Proposed)', fa: '68.3%', ff: '0.67', ca: '71.4%', cf: '0.70', highlight: true },
];

const Dashboard = ({ apiStatus }) => {
  const navigate = useNavigate();
  const [modelStatus, setModelStatus] = useState(null);

  useEffect(() => {
    if (!apiStatus) return;
    APIService.getModelStatus()
      .then(res => setModelStatus(res.data?.models))
      .catch(() => {});
  }, [apiStatus]);

  const totalModels = modelStatus
    ? (modelStatus.football?.available_models?.length || 0) +
      (modelStatus.cricket?.available_models?.length || 0)
    : null;

  return (
    <Wrap>
      {/* Hero */}
      <Hero>
        <CTARow>
          <CTABtn onClick={() => navigate('/football')}>⚽ Football Predictions</CTABtn>
          <CTABtn onClick={() => navigate('/cricket')}>🏏 Cricket Predictions</CTABtn>
        </CTARow>
      </Hero>

      {/* Stats */}
      <StatsGrid>
        <StatCard><StatNum>68.3%</StatNum><StatLabel>Football Accuracy</StatLabel><StatSub>XGBoost Model</StatSub></StatCard>
        <StatCard><StatNum>71.4%</StatNum><StatLabel>Cricket Accuracy</StatLabel><StatSub>XGBoost Model</StatSub></StatCard>
        <StatCard><StatNum>28</StatNum><StatLabel>Features per Sport</StatLabel><StatSub>Engineered</StatSub></StatCard>
        <StatCard><StatNum>11,480</StatNum><StatLabel>Training Matches</StatLabel><StatSub>6 Tournaments</StatSub></StatCard>
      </StatsGrid>

      {/* Model Table */}
      <SectionTitle>📊 Model Performance</SectionTitle>
      <SectionSub>Evaluated across 6 tournaments · EPL, La Liga, Bundesliga, UCL, IPL, ICC World Cup</SectionSub>
      <TableCard>
        <Table>
          <THead>
            <tr>
              <Th>Model</Th>
              <Th>Football Acc</Th>
              <Th>Football F1</Th>
              <Th>Cricket Acc</Th>
              <Th>Cricket F1</Th>
            </tr>
          </THead>
          <tbody>
            {MODEL_ROWS.map(row => (
              <Tr key={row.name} $highlight={row.highlight}>
                <Td>{row.name}</Td>
                <Td $best={row.highlight}>{row.fa}</Td>
                <Td $best={row.highlight}>{row.ff}</Td>
                <Td $best={row.highlight}>{row.ca}</Td>
                <Td $best={row.highlight}>{row.cf}</Td>
              </Tr>
            ))}
          </tbody>
        </Table>
      </TableCard>

      {/* System Status */}
      <SectionTitle>🔌 System Status</SectionTitle>
      <StatusCard>
        <StatusRow>
          <StatusLabel>API</StatusLabel>
          <Dot $on={apiStatus} />
          {apiStatus ? 'Connected' : 'Disconnected'}
        </StatusRow>
        <StatusRow>
          <StatusLabel>Models</StatusLabel>
          {apiStatus && totalModels !== null ? `${totalModels} / 6 loaded` : '—'}
        </StatusRow>
      </StatusCard>

      {/* Features */}
      <SectionTitle>🔬 Feature Engineering</SectionTitle>
      <SectionSub style={{ marginBottom: '1rem' }}>28 engineered features per sport</SectionSub>
      <FeaturesGrid>
        <FeatureCard>
          <FeatureCardTitle>⚽ Football Features</FeatureCardTitle>
          <FeatureList>
            {FOOTBALL_FEATURES.map(f => (
              <FeatureItem key={f}><FeatureDot />{f}</FeatureItem>
            ))}
          </FeatureList>
        </FeatureCard>
        <FeatureCard>
          <FeatureCardTitle>🏏 Cricket Features</FeatureCardTitle>
          <FeatureList>
            {CRICKET_FEATURES.map(f => (
              <FeatureItem key={f}><FeatureDot />{f}</FeatureItem>
            ))}
          </FeatureList>
        </FeatureCard>
      </FeaturesGrid>
    </Wrap>
  );
};

export default Dashboard;
