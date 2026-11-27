import { useEffect, useMemo, useState } from 'react';
import {
  Calculator,
  Check,
  Clock3,
  Crown,
  History,
  Minus,
  Plus,
  RotateCcw,
  Target,
  Trophy,
  Undo2,
} from 'lucide-react';

type TeamKey = 'team1' | 'team2';
type ScoreEventKind = 'normal' | 'truco';

interface ScoreEvent {
  id: string;
  team: TeamKey;
  kind: ScoreEventKind;
  points: number;
  description: string;
  createdAt: string;
 }

interface ScoreboardStorage {
  team1Name: string;
  team2Name: string;
  normalHandPoints: number;
  targetScore: number;
  history: ScoreEvent[];
 }

const STORAGE_KEY = 'truco-championship-scoreboard-v1';
const TRUCO_VALUES = [3, 6, 9, 12] as const;

const initialState: ScoreboardStorage = {
  team1Name: 'Time 1',
  team2Name: 'Time 2',
  normalHandPoints: 2,
  targetScore: 12,
  history: [],
};

function loadStoredState(): ScoreboardStorage {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;

    const parsed = JSON.parse(raw) as Partial<ScoreboardStorage>;
    const validHistory = Array.isArray(parsed.history)
      ? parsed.history.filter((item): item is ScoreEvent =>
          Boolean(
            item &&
            typeof item.id === 'string' &&
            (item.team === 'team1' || item.team === 'team2') &&
            (item.kind === 'normal' || item.kind === 'truco') &&
            Number.isInteger(item.points) &&
            item.points > 0 &&
            typeof item.description === 'string' &&
            typeof item.createdAt === 'string'
          )
        )
      : [];

    return {
      team1Name: typeof parsed.team1Name === 'string' ? parsed.team1Name : initialState.team1Name,
      team2Name: typeof parsed.team2Name === 'string' ? parsed.team2Name : initialState.team2Name,
      normalHandPoints: parsed.normalHandPoints === 1 ? 1 : 2,
      targetScore: [12, 15, 18, 24].includes(parsed.targetScore ?? 12) ? parsed.targetScore ?? 12 : 12,
      history: validHistory,
    };
  } catch {
    return initialState;
  }
}

function formatTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Horário indisponível';
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function ScoreboardPage() {
  const [saved, setSaved] = useState<ScoreboardStorage>(loadStoredState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // O marcador continua funcionando durante a sessão mesmo se o armazenamento estiver indisponível.
    }
  }, [saved]);

  const scores = useMemo(() => {
    return saved.history.reduce(
      (totals, event) => {
        totals[event.team] += event.points;
        return totals;
      },
      { team1: 0, team2: 0 },
    );
  }, [saved.history]);

  const winner: TeamKey | null =
    scores.team1 >= saved.targetScore
      ? 'team1'
      : scores.team2 >= saved.targetScore
        ? 'team2'
        : null;

  const team1Name = saved.team1Name.trim() || 'Time 1';
  const team2Name = saved.team2Name.trim() || 'Time 2';

  function updateSetting<K extends keyof ScoreboardStorage>(
    key: K,
    value: ScoreboardStorage[K],
  ) {
    setSaved((current) => ({ ...current, [key]: value }));
  }

  function registerPoints(team: TeamKey, points: number, kind: ScoreEventKind) {
    if (winner) return;

    const description = kind === 'normal' ? 'Mão normal' : `Truco de ${points}`;

    const event: ScoreEvent = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      team,
      kind,
      points,
      description,
      createdAt: new Date().toISOString(),
    };

    setSaved((current) => ({
      ...current,
      history: [...current.history, event],
    }));
  }

  function undoLastAction() {
    setSaved((current) => ({
      ...current,
      history: current.history.slice(0, -1),
    }));
  }

  function resetScoreboard() {
    const confirmed = window.confirm('Zerar o placar e apagar o histórico desta partida?');
    if (!confirmed) return;

    setSaved((current) => ({
      ...current,
      history: [],
    }));
  }

  function renderTeamCard(team: TeamKey, side: 'a' | 'b') {
    const isTeam1 = team === 'team1';
    const name = isTeam1 ? team1Name : team2Name;
    const points = scores[team];
    const progress = Math.min(100, (points / saved.targetScore) * 100);
    const teamWon = winner === team;

    return (
      <section className={`score-team-card score-team-${side} ${teamWon ? 'score-team-winner' : ''}`}>
        <div className="score-team-heading">
          <span className="score-team-kicker">{isTeam1 ? 'LADO A' : 'LADO B'}</span>
          {teamWon ? <span className="score-winner-label"><Crown size={13} /> VENCEDOR</span> : <span className="score-team-mark">{isTeam1 ? '01' : '02'}</span>}
        </div>

        <label className="score-team-name-label" htmlFor={`${team}-name`}>Nome da equipe</label>
        <input
          id={`${team}-name`}
          className="score-team-name-input"
          value={isTeam1 ? saved.team1Name : saved.team2Name}
          maxLength={32}
          onChange={(event) => updateSetting(isTeam1 ? 'team1Name' : 'team2Name', event.target.value)}
          aria-label={`Nome do ${name}`}
        />

        <div className="score-total-wrap">
          <span className="score-total-label">PONTUAÇÃO</span>
          <strong className="score-total">{points}</strong>
          <span className="score-target">de {saved.targetScore} pontos</span>
        </div>

        <div className="score-progress-track" aria-label={`${points} de ${saved.targetScore} pontos`}>
          <span style={{ width: `${progress}%` }} />
        </div>

        <div className="score-actions-title">
          <strong>Marcar pontos</strong>
          <span>Selecione o resultado da mão</span>
        </div>

        <button
          className="score-action score-action-normal"
          onClick={() => registerPoints(team, saved.normalHandPoints, 'normal')}
          disabled={Boolean(winner)}
        >
          <span className="score-action-icon"><Plus size={17} /></span>
          <span className="score-action-copy"><strong>Mão normal</strong><small>Vitória sem aumento do truco</small></span>
          <b>+{saved.normalHandPoints}</b>
        </button>

        <div className="score-truco-label"><span /> TRUCO <span /></div>
        <div className="score-truco-grid">
          {TRUCO_VALUES.map((value) => (
            <button
              key={`${team}-${value}`}
              className="score-truco-button"
              onClick={() => registerPoints(team, value, 'truco')}
              disabled={Boolean(winner)}
            >
              <span>Truco</span>
              <strong>+{value}</strong>
            </button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <div className="page-enter scoreboard-page">
      <div className="page-title-row scoreboard-title-row">
        <div>
          <div className="eyebrow"><span /> MARCADOR DE TRUCO</div>
          <h1>Placar da partida<span className="title-dot">.</span></h1>
          <p>Marque os pontos de cada equipe sem complicação.</p>
        </div>
        <div className="scoreboard-title-actions">
          <button className="btn btn-outline" onClick={undoLastAction} disabled={saved.history.length === 0}>
            <Undo2 size={15} /> Desfazer
          </button>
          <button className="btn btn-ghost" onClick={resetScoreboard} disabled={saved.history.length === 0}>
            <RotateCcw size={15} /> Zerar placar
          </button>
        </div>
      </div>

      <div className="scoreboard-notice">
        <div className="scoreboard-notice-icon"><Calculator size={18} /></div>
        <div>
          <strong>Marcador manual</strong>
          <p>Escolha qual equipe pontuou e registre uma mão normal ou o valor do truco. O resultado fica salvo neste navegador.</p>
        </div>
        <span className="scoreboard-local-tag">LOCAL</span>
      </div>

      <section className="scoreboard-settings section-panel">
        <div className="score-setting-item">
          <span><Target size={15} /> Meta da partida</span>
          <select
            value={saved.targetScore}
            onChange={(event) => updateSetting('targetScore', Number(event.target.value))}
            aria-label="Meta de pontos da partida"
          >
            {[12, 15, 18, 24].map((value) => <option key={value} value={value}>{value} pontos</option>)}
          </select>
        </div>
        <div className="score-setting-divider" />
        <div className="score-setting-item">
          <span><Plus size={15} /> Valor da mão normal</span>
          <div className="score-setting-toggle" role="group" aria-label="Valor da mão normal">
            {[1, 2].map((value) => (
              <button
                key={value}
                type="button"
                className={saved.normalHandPoints === value ? 'selected' : ''}
                onClick={() => updateSetting('normalHandPoints', value)}
              >
                +{value}
              </button>
            ))}
          </div>
        </div>
        <div className="score-setting-hint">Os valores podem ser ajustados conforme o regulamento combinado para a partida.</div>
      </section>

      {winner && (
        <div className="score-winner-banner" role="status">
          <div className="score-winner-trophy"><Trophy size={23} /></div>
          <div><strong>{winner === 'team1' ? team1Name : team2Name} venceu a partida!</strong><span>Meta de {saved.targetScore} pontos alcançada.</span></div>
          <Check size={21} />
        </div>
      )}

      <div className="score-versus"><span /> PLACAR ATUAL <b>VS</b> <span /></div>

      <div className="score-teams-grid">
        {renderTeamCard('team1', 'a')}
        <div className="score-versus-column"><div className="score-versus-circle">VS</div><span>TRUCO<br />MINEIRO</span></div>
        {renderTeamCard('team2', 'b')}
      </div>

      <section className="score-history section-panel">
        <div className="section-heading">
          <div><div className="eyebrow">REGISTRO DA PARTIDA</div><h2><History size={17} /> Histórico de pontos</h2></div>
          <span className="score-history-count">{saved.history.length} {saved.history.length === 1 ? 'marcação' : 'marcações'}</span>
        </div>

        {saved.history.length === 0 ? (
          <div className="score-history-empty">
            <div><Clock3 size={20} /></div>
            <strong>Nenhum ponto marcado ainda</strong>
            <span>Quando uma equipe vencer uma mão, registre o resultado nos cartões acima.</span>
          </div>
        ) : (
          <div className="score-history-list">
            {[...saved.history].reverse().map((event, index) => {
              const eventTeamName = event.team === 'team1' ? team1Name : team2Name;
              return (
                <div className="score-history-row" key={event.id}>
                  <span className={`score-history-team-dot ${event.team === 'team1' ? 'dot-team-a' : 'dot-team-b'}`} />
                  <div className="score-history-main">
                    <strong>{eventTeamName}</strong>
                    <span>{event.description} · {formatTime(event.createdAt)}</span>
                  </div>
                  <b className="score-history-points">+{event.points}</b>
                  <span className="score-history-index">{saved.history.length - index}</span>
                </div>
              );
            })}
          </div>
        )}
        {saved.history.length > 0 && (
          <div className="score-history-footer">
            <span>Última marcação: {formatTime(saved.history[saved.history.length - 1].createdAt)}</span>
            <button className="score-undo-link" onClick={undoLastAction}><Undo2 size={13} /> Desfazer última</button>
          </div>
        )}
      </section>

      <div className="scoreboard-footnote">
        <Minus size={13} /> Este marcador funciona localmente no navegador. A gravação no Neon e a sincronização entre dispositivos serão conectadas quando a API de partidas e pontuação estiver implementada.
      </div>
    </div>
  );
}
