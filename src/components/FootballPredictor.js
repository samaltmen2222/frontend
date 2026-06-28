import React, { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import APIService from '../services/api';

const C = {
  cardBg: 'rgba(255,255,255,0.06)',
  cardBorder: 'rgba(255,255,255,0.12)',
  hoverBorder: '#6c63ff',
  accentPrimary: '#6c63ff',
  accentSecondary: '#4ecdc4',
  textSecondary: 'rgba(255,255,255,0.65)',
  textMuted: 'rgba(255,255,255,0.35)',
  gradientBtn: 'linear-gradient(135deg, #6c63ff, #4ecdc4)',
};

const Container = styled.div`max-width: 1000px; margin: 0 auto; padding-top: 2rem;`;

const Tabs = styled.div`display: flex; gap: 0.5rem; margin-bottom: 2rem; flex-wrap: wrap;`;
const Tab = styled.button`
  padding: 0.45rem 1.1rem;
  border-radius: 20px;
  border: ${p => p.$active ? 'none' : '1px solid rgba(255,255,255,0.15)'};
  background: ${p => p.$active ? C.gradientBtn : 'transparent'};
  color: white;
  font-weight: ${p => p.$active ? '700' : '400'};
  font-size: 0.88rem;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s;
  &:hover { background: ${p => p.$active ? C.gradientBtn : 'rgba(255,255,255,0.1)'}; }
`;

const Card = styled.div`
  background: ${C.cardBg};
  border: 1px solid ${C.cardBorder};
  border-radius: 16px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  transition: all 0.25s ease;
  &:hover { border-color: ${C.hoverBorder}; transform: translateY(-2px); }
`;

const CardTop = styled.div`display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;`;

const LeagueName = styled.span`
  color: ${C.accentSecondary};
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 0.4rem;
`;

const Pill = styled.span`
  background: rgba(108,99,255,0.2);
  border: 1px solid rgba(108,99,255,0.4);
  color: ${C.accentPrimary};
  border-radius: 20px;
  padding: 2px 8px;
  font-size: 0.7rem;
  font-weight: 600;
`;

const DateText = styled.span`color: ${C.textMuted}; font-size: 0.82rem;`;

const TeamsRow = styled.div`display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.2rem;`;

const TeamCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: ${p => p.$right ? 'flex-end' : 'flex-start'};
  flex: 1;
`;

const TeamName = styled.span`
  font-size: 1.2rem;
  font-weight: 700;
  color: ${p => p.$winner === true ? C.accentSecondary : p.$winner === false ? 'rgba(255,255,255,0.4)' : 'white'};
  transition: color 0.3s;
`;

const HomeAwayLabel = styled.span`
  color: ${C.textMuted};
  font-size: 0.72rem;
  margin-top: 2px;
  font-weight: 500;
  text-transform: uppercase;
`;

const VSBlock = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 1.5rem;
`;

const VS = styled.span`color: ${C.textMuted}; font-size: 1.2rem; font-weight: 600;`;

const NeutralBadge = styled.span`
  background: rgba(255,255,255,0.08);
  color: ${C.textMuted};
  font-size: 0.7rem;
  padding: 2px 10px;
  border-radius: 20px;
  margin-top: 4px;
`;

const PredictBtn = styled.button`
  width: 100%;
  padding: 0.75rem;
  border-radius: 10px;
  border: none;
  background: ${p => p.$loading ? 'rgba(255,255,255,0.08)' : C.gradientBtn};
  color: white;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: ${p => p.$loading ? 'not-allowed' : 'pointer'};
  font-family: inherit;
  transition: all 0.2s;
  &:hover { ${p => !p.$loading && 'opacity: 0.88; transform: translateY(-1px);'} }
`;

const ResultBox = styled.div`
  background: rgba(0,0,0,0.25);
  border-radius: 12px;
  padding: 1.2rem;
  margin-top: 1rem;
  border: 1px solid rgba(255,255,255,0.08);
`;

const ProbRow = styled.div`display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.55rem;`;

const ProbLabel = styled.span`
  color: white;
  font-size: 0.88rem;
  min-width: 90px;
  flex-shrink: 0;
`;

const Bar = styled.div`flex: 1; height: 8px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden;`;

const Fill = styled.div`
  height: 100%;
  width: ${p => p.$pct}%;
  background: ${p => p.$best ? C.gradientBtn : 'rgba(255,255,255,0.25)'};
  border-radius: 4px;
  transition: width 0.5s ease;
`;

const ProbVal = styled.span`
  font-size: 0.88rem;
  min-width: 45px;
  text-align: right;
  color: ${p => p.$best ? 'white' : C.textSecondary};
  font-weight: ${p => p.$best ? '700' : '400'};
`;

const WinnerLine = styled.div`
  text-align: center;
  margin-top: 0.75rem;
  font-size: 1rem;
  font-weight: 700;
  color: ${C.accentSecondary};
`;

const ConfidenceNote = styled.span`
  font-size: 0.8rem;
  color: ${C.textSecondary};
  font-weight: 400;
  margin-left: 0.4rem;
`;

const ErrorMsg = styled.div`color: #ff6b6b; font-size: 0.88rem; padding: 0.5rem 0; text-align: center;`;
const LoadingMsg = styled.div`color: ${C.textSecondary}; text-align: center; padding: 2rem; font-size: 0.9rem;`;
const EmptyMsg = styled.div`color: ${C.textSecondary}; text-align: center; padding: 2rem; font-size: 0.9rem;`;

const LEAGUES = [
  { code: 'PL', name: '🏴 Premier League' },
  { code: 'BL1', name: '🇩🇪 Bundesliga' },
  { code: 'PD', name: '🇪🇸 La Liga' },
  { code: 'CL', name: '⭐ Champions League' },
  { code: 'WC', name: '🏆 FIFA World Cup' },
];

function getOutcomeLabel(outcome, homeTeam, awayTeam, isNeutral) {
  if (isNeutral) {
    if (outcome === 'Team A Win') return homeTeam;
    if (outcome === 'Team B Win') return awayTeam;
    return outcome;
  }
  if (outcome === 'Home Win') return `${homeTeam} Win`;
  if (outcome === 'Away Win') return `${awayTeam} Win`;
  return outcome;
}

function WinnerAnnouncement({ winOutcome, confidence }) {
  const pct = (confidence * 100).toFixed(1);
  const note = confidence > 0.7 ? '(High Confidence)' : confidence < 0.5 ? '(Close Match)' : null;
  return (
    <WinnerLine>
      🏆 {winOutcome} · {pct}% confidence
      {note && <ConfidenceNote>{note}</ConfidenceNote>}
    </WinnerLine>
  );
}

const FootballPredictor = () => {
  const [activeLeague, setActiveLeague] = useState('PL');
  const [matches, setMatches] = useState({});
  const [results, setResults] = useState({});
  const [loadingId, setLoadingId] = useState(null);
  const [fetchError, setFetchError] = useState(null);
  const [fetching, setFetching] = useState(false);

  const loadMatches = useCallback(async (league) => {
    if (matches[league] !== undefined) return;
    setFetching(true);
    setFetchError(null);
    try {
      const res = await APIService.client.get(`/matches/upcoming/football?league=${league}`);
      setMatches(prev => ({ ...prev, [league]: res.data?.matches || [] }));
    } catch {
      setFetchError('Could not load upcoming matches. Is the backend running?');
    } finally {
      setFetching(false);
    }
  }, [matches]);

  useEffect(() => { loadMatches(activeLeague); }, [activeLeague]); // eslint-disable-line

  const handlePredict = async (match) => {
    const key = `${activeLeague}_${match.id}`;
    setLoadingId(key);
    try {
      const res = activeLeague === 'WC'
        ? await APIService.client.post('/predict/wc', {
            home_team: match.home_team,
            away_team: match.away_team,
            stage: match.stage || '',
          })
        : await APIService.client.post('/predict/domestic', {
            home_team: match.home_team,
            away_team: match.away_team,
            stage: activeLeague,
          });
      setResults(prev => ({ ...prev, [key]: { data: res.data, error: null } }));
    } catch (err) {
      setResults(prev => ({ ...prev, [key]: { data: null, error: typeof err.message === 'string' ? err.message : 'Prediction failed' } }));
    } finally {
      setLoadingId(null);
    }
  };

  const currentMatches = matches[activeLeague] || [];

  return (
    <Container>
      <Tabs>
        {LEAGUES.map(l => (
          <Tab key={l.code} $active={activeLeague === l.code} onClick={() => setActiveLeague(l.code)}>
            {l.name}
          </Tab>
        ))}
      </Tabs>

      {fetching && <LoadingMsg>Loading {LEAGUES.find(l => l.code === activeLeague)?.name} fixtures...</LoadingMsg>}
      {fetchError && <ErrorMsg>{fetchError}</ErrorMsg>}

      {!fetching && currentMatches.map(match => {
        const key = `${activeLeague}_${match.id}`;
        const result = results[key];
        const isLoading = loadingId === key;
        const isNeutral = match.is_neutral === true;

        let prediction = null;
        if (result?.data?.predictions) {
          const preds = result.data.predictions;
          prediction = preds["ensemble"] || Object.values(preds)[0];
        }

        const probs = prediction?.probabilities || {};
        const maxProb = prediction ? Math.max(...Object.values(probs)) : 0;

        const winOutcomeRaw = prediction?.predicted_class || '';
        const winOutcome = getOutcomeLabel(winOutcomeRaw, match.home_team, match.away_team, isNeutral);

        const homeWins = winOutcomeRaw === 'Home Win';
        const awayWins = winOutcomeRaw === 'Away Win';
        const hasResult = !!prediction;

        const isTBD = match.home_team === 'TBD' || match.away_team === 'TBD';

        return (
          <Card key={key}>
            <CardTop>
              <LeagueName>
                {match.league}
                {match.group && <Pill>{match.group.replace('GROUP_', 'Group ')}</Pill>}
                {!match.group && match.stage && <Pill>{match.stage}</Pill>}
                {match.matchday && <Pill>MD {match.matchday}</Pill>}
              </LeagueName>
              <DateText>{match.date} · {match.time}</DateText>
            </CardTop>

            <TeamsRow>
              <TeamCol>
                <TeamName $winner={hasResult ? homeWins : undefined}>{match.home_team}</TeamName>
                {!isNeutral && !isTBD && <HomeAwayLabel>HOME</HomeAwayLabel>}
              </TeamCol>
              <VSBlock>
                <VS>VS</VS>
                {isNeutral && !isTBD && <NeutralBadge>Neutral Venue</NeutralBadge>}
              </VSBlock>
              <TeamCol $right>
                <TeamName $winner={hasResult ? awayWins : undefined}>{match.away_team}</TeamName>
                {!isNeutral && !isTBD && <HomeAwayLabel>AWAY</HomeAwayLabel>}
              </TeamCol>
            </TeamsRow>

            <PredictBtn $loading={isLoading || isTBD} onClick={() => !isLoading && !isTBD && handlePredict(match)}>
              {isTBD ? '⏳ Awaiting Qualification' : isLoading ? '⏳ Predicting...' : 'Quick Predict'}
            </PredictBtn>

            {result?.error && <ErrorMsg>{result.error}</ErrorMsg>}

            {prediction && (
              <ResultBox>
                {Object.entries(probs).map(([outcome, prob]) => {
                  const label = getOutcomeLabel(outcome, match.home_team, match.away_team, isNeutral);
                  const isBest = prob === maxProb;
                  return (
                    <ProbRow key={outcome}>
                      <ProbLabel>{label}</ProbLabel>
                      <Bar><Fill $pct={prob * 100} $best={isBest} /></Bar>
                      <ProbVal $best={isBest}>{(prob * 100).toFixed(1)}%</ProbVal>
                    </ProbRow>
                  );
                })}
                <WinnerAnnouncement winOutcome={winOutcome} confidence={prediction.confidence} />
              </ResultBox>
            )}
          </Card>
        );
      })}

      {!fetching && !fetchError && currentMatches.length === 0 && (
        <EmptyMsg>📅 No upcoming matches scheduled</EmptyMsg>
      )}
    </Container>
  );
};

export default FootballPredictor;
