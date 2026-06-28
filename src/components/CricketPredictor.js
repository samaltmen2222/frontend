import React, { useState, useEffect } from 'react';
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

const LeagueBar = styled.div`display: flex; gap: 0.75rem; justify-content: center; margin-bottom: 2rem;`;

const LeagueBtn = styled.button`
  background: ${p => p.$active ? C.gradientBtn : 'rgba(255,255,255,0.08)'};
  border: 1px solid ${p => p.$active ? 'transparent' : 'rgba(255,255,255,0.2)'};
  color: white;
  padding: 0.6rem 2rem;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: ${p => p.$active ? '700' : '500'};
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s;
  &:hover { opacity: 0.9; }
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

const LeftMeta = styled.div`display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;`;

const TournamentName = styled.span`
  color: ${C.accentSecondary};
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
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

const MatchTypeBadge = styled.span`
  background: ${p => p.$type === 'ODI' ? 'rgba(78,205,196,0.15)' : 'rgba(108,99,255,0.15)'};
  color: ${p => p.$type === 'ODI' ? C.accentSecondary : C.accentPrimary};
  border-radius: 20px;
  font-size: 0.7rem;
  padding: 2px 8px;
  font-weight: 700;
`;

const RightMeta = styled.span`color: ${C.textMuted}; font-size: 0.82rem;`;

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

const VS = styled.span`color: ${C.textMuted}; font-size: 1.2rem; font-weight: 600; padding: 0 1.5rem;`;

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

function truncate(str, n) {
  return str && str.length > n ? str.slice(0, n) + '...' : str;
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

const CricketPredictor = () => {
  const [league, setLeague] = useState('ICC');
  const [matches, setMatches] = useState([]);
  const [results, setResults] = useState({});
  const [loadingId, setLoadingId] = useState(null);
  const [fetchError, setFetchError] = useState(null);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setMatches([]);
    setResults({});
    setFetchError(null);
    setFetching(true);
    APIService.getUpcomingCricketMatches(league)
      .then(res => { if (!cancelled) setMatches(res.data?.matches || []); })
      .catch(() => { if (!cancelled) setFetchError('Could not load upcoming matches. Is the backend running?'); })
      .finally(() => { if (!cancelled) setFetching(false); });
    return () => { cancelled = true; };
  }, [league]);

  const handlePredict = async (match) => {
    setLoadingId(match.id);
    try {
      const res = await APIService.predictCricket({
        ...match.stats,
        team_a: match.team_a,
        team_b: match.team_b,
      });
      setResults(prev => ({ ...prev, [match.id]: { data: res.data, error: null } }));
    } catch (err) {
      setResults(prev => ({ ...prev, [match.id]: { data: null, error: typeof err.message === 'string' ? err.message : 'Prediction failed' } }));
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <Container>
      <LeagueBar>
        <LeagueBtn $active={league === 'ICC'} onClick={() => setLeague('ICC')}>🌍 ICC</LeagueBtn>
        <LeagueBtn $active={league === 'IPL'} onClick={() => setLeague('IPL')}>🏏 IPL</LeagueBtn>
      </LeagueBar>

      {fetching && <LoadingMsg>Loading upcoming matches...</LoadingMsg>}
      {fetchError && <ErrorMsg>{fetchError}</ErrorMsg>}

      {!fetching && matches.map(match => {
        const result = results[match.id];
        const isLoading = loadingId === match.id;
        const prediction = result?.data?.predictions
          ? (result.data.predictions["ensemble"] || Object.values(result.data.predictions)[0])
          : null;

        const probs = prediction?.probabilities || {};
        const maxProb = prediction ? Math.max(...Object.values(probs)) : 0;

        const winClass = prediction?.predicted_class || '';
        const teamAWins = winClass === `${match.team_a} Win` || winClass === 'Team A Win';
        const teamBWins = winClass === `${match.team_b} Win` || winClass === 'Team B Win';
        const hasResult = !!prediction;

        // Map backend outcome keys to actual team names
        const getLabelForOutcome = (outcome) => {
          if (outcome === 'Team A Win' || outcome === `${match.team_a} Win`) return match.team_a;
          if (outcome === 'Team B Win' || outcome === `${match.team_b} Win`) return match.team_b;
          return outcome;
        };

        const winOutcome = teamAWins ? match.team_a : teamBWins ? match.team_b : winClass;

        return (
          <Card key={match.id}>
            <CardTop>
              <LeftMeta>
                <TournamentName>{match.tournament}</TournamentName>
                {match.match_type && <MatchTypeBadge $type={match.match_type}>{match.match_type}</MatchTypeBadge>}
                {match.round && <Pill>{match.round}</Pill>}
              </LeftMeta>
              <RightMeta>{match.date} · {match.time} · {truncate(match.venue, 30)}</RightMeta>
            </CardTop>

            <TeamsRow>
              <TeamCol>
                <TeamName $winner={hasResult ? teamAWins : undefined}>{match.team_a}</TeamName>
              </TeamCol>
              <VS>VS</VS>
              <TeamCol $right>
                <TeamName $winner={hasResult ? teamBWins : undefined}>{match.team_b}</TeamName>
              </TeamCol>
            </TeamsRow>

            <PredictBtn $loading={isLoading} onClick={() => !isLoading && handlePredict(match)}>
              {isLoading ? '⏳ Predicting...' : 'Quick Predict'}
            </PredictBtn>

            {result?.error && <ErrorMsg>{result.error}</ErrorMsg>}

            {prediction && (
              <ResultBox>
                {Object.entries(probs).map(([outcome, prob]) => {
                  const isBest = prob === maxProb;
                  return (
                    <ProbRow key={outcome}>
                      <ProbLabel>{getLabelForOutcome(outcome)}</ProbLabel>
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

      {!fetching && !fetchError && matches.length === 0 && (
        <EmptyMsg>📅 No upcoming matches scheduled</EmptyMsg>
      )}
    </Container>
  );
};

export default CricketPredictor;
