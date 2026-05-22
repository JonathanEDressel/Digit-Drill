import { create } from 'zustand';
import { Question } from '../models/Question';
import { DrillConfig } from '../models/DrillConfig';
import { Answer } from '../models/Answer';
import { SessionController } from '../controllers/SessionController';
import { QuestionGeneratorService } from '../services/QuestionGeneratorService';

type SessionPhase = 'idle' | 'active' | 'complete';

interface SessionState {
  phase: SessionPhase;
  sessionId: string | null;
  config: DrillConfig | null;
  questions: Question[];
  currentIndex: number;
  answers: Omit<Answer, 'session_id'>[];
  /** ms timestamp of when the current question was shown */
  questionStartedAt: number;
  /** ms remaining in the timed session (0 = expired, -1 = untimed) */
  timeRemainingMs: number;
  xpEarned: number;
  leveledUp: boolean;
  newLevel: number;

  startSession: (userId: string, config: DrillConfig) => Promise<void>;
  recordAnswer: (answer: string) => void;
  tickTimer: (elapsedMs: number) => void;
  finishSession: (userId: string) => Promise<void>;
  setXpMultiplier: (multiplier: number) => void;
  reset: () => void;
}

const INITIAL: Pick<
  SessionState,
  'phase' | 'sessionId' | 'config' | 'questions' | 'currentIndex' | 'answers' |
  'questionStartedAt' | 'timeRemainingMs' | 'xpEarned' | 'leveledUp' | 'newLevel'
> = {
  phase: 'idle',
  sessionId: null,
  config: null,
  questions: [],
  currentIndex: 0,
  answers: [],
  questionStartedAt: 0,
  timeRemainingMs: -1,
  xpEarned: 0,
  leveledUp: false,
  newLevel: 1,
};

export const useSessionStore = create<SessionState>((set, get) => ({
  ...INITIAL,

  startSession: async (userId, config) => {
    const sessionId = await SessionController.startSession(userId, config);
    const questions = QuestionGeneratorService.generateSession(config);
    set({
      phase: 'active',
      sessionId,
      config,
      questions,
      currentIndex: 0,
      answers: [],
      questionStartedAt: Date.now(),
      timeRemainingMs: config.timed ? (config.timeLimitSecs ?? 60) * 1000 : -1,
    });
  },

  recordAnswer: (answer) => {
    const { questions, currentIndex, answers, questionStartedAt } = get();
    const question = questions[currentIndex];
    if (!question) return;

    const responseMs = Date.now() - questionStartedAt;
    const { validateAnswer } = require('../utils/validators');
    const correct = validateAnswer(answer, question) ? 1 : 0;

    const entry: Omit<Answer, 'session_id'> = {
      answer_id: require('../utils/crypto').generateUUID(),
      user_id: '',          // will be filled by completeSession
      question_text: question.text,
      operation_type: question.operationType,
      difficulty: question.difficulty,
      user_answer: answer,
      correct_answer: String(question.correctAnswer),
      is_correct: correct,
      response_ms: responseMs,
      answered_at: new Date().toISOString(),
    };

    const nextIndex = currentIndex + 1;
    const isLast = nextIndex >= questions.length;

    set({
      answers: [...answers, entry],
      currentIndex: isLast ? currentIndex : nextIndex,
      questionStartedAt: isLast ? questionStartedAt : Date.now(),
      phase: isLast ? 'complete' : 'active',
    });
  },

  tickTimer: (elapsedMs) => {
    const { timeRemainingMs, phase } = get();
    if (phase !== 'active' || timeRemainingMs < 0) return;
    const next = Math.max(0, timeRemainingMs - elapsedMs);
    if (next === 0) {
      set({ timeRemainingMs: 0, phase: 'complete' });
    } else {
      set({ timeRemainingMs: next });
    }
  },

  finishSession: async (userId) => {
    const { sessionId, answers, config } = get();
    if (!sessionId || !config) return;

    // Stamp user_id on each answer
    const stamped = answers.map((a) => ({ ...a, user_id: userId }));

    const { session, leveledUp, newLevel } = await SessionController.completeSession(
      sessionId,
      userId,
      stamped,
      config,
    );

    set({ xpEarned: session.xp_earned, leveledUp, newLevel, phase: 'complete' });
  },

  setXpMultiplier: (multiplier) => {
    const { config } = get();
    if (config) set({ config: { ...config, xpMultiplier: multiplier } });
  },

  reset: () => set({ ...INITIAL }),
}));
