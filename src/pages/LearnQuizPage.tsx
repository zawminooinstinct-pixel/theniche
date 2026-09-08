import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import {
  getLevel,
  getPart,
  isPartUnlocked,
  levelDesc,
  normalizeLevelCode,
  type Question,
} from '@/lib/learn';
import { learnCopy } from '@/lib/learnCopy';
import { useLearnProgress, type RecordedResult } from '@/lib/useLearnProgress';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/lib/LanguageContext';

type QuizPhase =
  | { screen: 'quiz'; index: number; answers: (number | null)[]; locked: boolean; order: number[][] }
  | { screen: 'results'; answers: number[]; recorded: RecordedResult; order: number[][] };

function shuffled(n: number): number[] {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function freshQuiz(questions: Question[]): QuizPhase {
  return {
    screen: 'quiz',
    index: 0,
    answers: Array(questions.length).fill(null),
    locked: false,
    // Per-question display order so the correct answer isn't always in the same slot.
    order: questions.map((q) => shuffled(q.options.length)),
  };
}

export default function LearnQuizPage() {
  const { lang } = useLanguage();
  const t = learnCopy(lang);
  const { progress, recordResult } = useLearnProgress();
  const { level: levelParam, part: partParam } = useParams();
  const navigate = useNavigate();

  const code = normalizeLevelCode(levelParam);
  const partNum = Number(partParam);
  const level = code ? getLevel(code) : undefined;
  const part = code && Number.isInteger(partNum) ? getPart(code, partNum) : undefined;

  usePageTitle(
    part ? `${part.title} — ${code} Part ${partNum}` : 'Learn',
    'CEFR English practice question set from TheNiche Learn.',
  );

  const [phase, setPhase] = useState<QuizPhase>(() => freshQuiz(part?.questions ?? []));

  // Start each part fresh when the route lands on a different level/part.
  useEffect(() => {
    setPhase(freshQuiz(getPart(code ?? '', partNum)?.questions ?? []));
  }, [code, partNum]);

  const unlocked = useMemo(
    () => (code && Number.isInteger(partNum) ? isPartUnlocked(code, partNum, progress) : false),
    [code, partNum, progress],
  );

  if (!code || !level || !part) return <Navigate to="/learn" replace />;
  // Direct-link guard: bounce locked parts back to the level path.
  if (!unlocked && phase.screen === 'quiz' && phase.index === 0) {
    return <Navigate to={`/learn/${code.toLowerCase()}`} replace />;
  }

  const levelSlug = code.toLowerCase();
  const questions = part.questions;
  const partsInLevel = level.parts;
  const nextPart = partsInLevel.find((p) => p.num === partNum + 1);

  function restart() {
    setPhase(freshQuiz(questions));
  }

  function goToPart(target: number) {
    navigate(`/learn/${levelSlug}/${target}`);
    window.scrollTo(0, 0);
  }

  function selectOption(optionIndex: number) {
    setPhase((prev) => {
      if (prev.screen !== 'quiz' || prev.locked) return prev;
      const answers = [...prev.answers];
      answers[prev.index] = optionIndex;
      return { ...prev, answers, locked: true };
    });
  }

  function advance() {
    if (phase.screen !== 'quiz' || !phase.locked) return;
    if (phase.index < questions.length - 1) {
      setPhase({ ...phase, index: phase.index + 1, locked: false });
      return;
    }
    const answers = phase.answers.map((a) => a ?? -1);
    const correct = answers.filter((a, i) => a === questions[i].correct).length;
    const pct = Math.round((correct / questions.length) * 100);
    const recorded = recordResult(code!, partNum, pct);
    setPhase({ screen: 'results', answers, recorded, order: phase.order });
  }

  return (
    <>
      <section className="page-hero section-pad">
        <Link className="learn-crumb" to={`/learn/${levelSlug}`}>
          {t.navBack(t.quizCrumb(code))}
        </Link>
        <h1 className="learn-quiz-title">
          {phase.screen === 'results' ? t.resultsTitle : part.title}
        </h1>
        <p className="page-intro">
          {t.partLabel(partNum)} · {code} — {levelDesc(code, lang)}
        </p>
      </section>

      <section className="learn-section section-pad">
        {phase.screen === 'quiz' ? (
          <QuizBody
            question={questions[phase.index]}
            order={phase.order[phase.index]}
            passage={part.passage}
            index={phase.index}
            total={questions.length}
            selected={phase.answers[phase.index]}
            locked={phase.locked}
            t={t}
            onSelect={selectOption}
            onAdvance={advance}
          />
        ) : (
          <ResultsBody
            questions={questions}
            answers={phase.answers}
            recorded={phase.recorded}
            t={t}
            code={code}
            levelSlug={levelSlug}
            hasNextPart={Boolean(nextPart)}
            nextUnlocked={Boolean(nextPart && isPartUnlocked(code, nextPart.num, progress))}
            onRetry={restart}
            onNext={() => nextPart && goToPart(nextPart.num)}
          />
        )}
      </section>
    </>
  );
}

type CopyShape = ReturnType<typeof learnCopy>;

function QuizBody({
  question,
  order,
  passage,
  index,
  total,
  selected,
  locked,
  t,
  onSelect,
  onAdvance,
}: {
  question: Question;
  order: number[];
  passage?: string;
  index: number;
  total: number;
  selected: number | null;
  locked: boolean;
  t: CopyShape;
  onSelect: (i: number) => void;
  onAdvance: () => void;
}) {
  const isCorrect = locked && selected === question.correct;
  const isLast = index === total - 1;

  return (
    <>
      {passage && (
        <div className="learn-passage">
          {passage.split('\n').filter(Boolean).map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      )}

      <div className="learn-progress-dots" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`learn-dot${i < index ? ' is-done' : ''}${i === index ? ' is-current' : ''}`}
          />
        ))}
      </div>

      <div className="learn-question-card">
        <p className="learn-question-meta">{t.questionCounter(index + 1, total)}</p>
        <p className="learn-question-text">{question.q}</p>

        {order.map((optionIndex) => {
          const classNames = ['learn-option'];
          if (locked) {
            if (optionIndex === question.correct) classNames.push('is-correct');
            else if (optionIndex === selected) classNames.push('is-incorrect');
          } else if (optionIndex === selected) {
            classNames.push('is-selected');
          }
          return (
            <button
              key={optionIndex}
              type="button"
              className={classNames.join(' ')}
              disabled={locked}
              onClick={() => onSelect(optionIndex)}
            >
              {question.options[optionIndex]}
              {locked && optionIndex === question.correct && <Check size={16} />}
              {locked && optionIndex === selected && optionIndex !== question.correct && <X size={16} />}
            </button>
          );
        })}

        {locked && (
          <div className="learn-feedback-block">
            <p className={`learn-feedback${isCorrect ? ' is-correct' : ' is-incorrect'}`}>
              {isCorrect ? t.answerCorrect : t.answerWrong}
            </p>
            {question.explanation && (
              <p className="learn-explanation">{question.explanation}</p>
            )}
          </div>
        )}
      </div>

      <div className="learn-btn-row">
        <button type="button" className="learn-btn" disabled={!locked} onClick={onAdvance}>
          {isLast ? t.seeResults : t.nextQuestion} <ArrowRight size={16} />
        </button>
      </div>
    </>
  );
}

function ResultsBody({
  questions,
  answers,
  recorded,
  t,
  code,
  levelSlug,
  hasNextPart,
  nextUnlocked,
  onRetry,
  onNext,
}: {
  questions: Question[];
  answers: number[];
  recorded: RecordedResult;
  t: CopyShape;
  code: string;
  levelSlug: string;
  hasNextPart: boolean;
  nextUnlocked: boolean;
  onRetry: () => void;
  onNext: () => void;
}) {
  const correct = answers.filter((a, i) => a === questions[i].correct).length;
  const message = recorded.tier === 'perfect'
    ? t.msgPerfect
    : recorded.passed
      ? t.msgPassed
      : t.msgFailed;

  return (
    <>
      <div className="learn-results-card">
        <p className="learn-results-score">
          {correct}/{questions.length}
        </p>
        <p className="learn-results-tier">
          {t.tier[recorded.tier]} — {recorded.pct}%
        </p>
        <p className="learn-results-msg">{message}</p>
      </div>

      <div className="learn-btn-row learn-btn-row-center">
        <button type="button" className="learn-btn is-secondary" onClick={onRetry}>
          <RotateCcw size={15} /> {t.retryPart}
        </button>
        {recorded.passed && hasNextPart && nextUnlocked && (
          <button type="button" className="learn-btn" onClick={onNext}>
            {t.nextPart} <ArrowRight size={16} />
          </button>
        )}
        <Link className="learn-btn is-secondary" to={`/learn/${levelSlug}`}>
          {t.backToLevel(code)}
        </Link>
      </div>

      <h2 className="learn-subheading">{t.reviewHeading}</h2>
      <ul className="learn-breakdown">
        {questions.map((question, i) => {
          const ok = answers[i] === question.correct;
          return (
            <li key={i} className="learn-breakdown-row">
              <span className={`learn-breakdown-mark${ok ? ' is-ok' : ' is-no'}`}>
                {ok ? <Check size={15} /> : <X size={15} />}
              </span>
              <span className="learn-breakdown-q">
                {question.q}
                {!ok && (
                  <span className="learn-breakdown-answer">
                    {question.options[question.correct]}
                  </span>
                )}
                {!ok && question.explanation && (
                  <span className="learn-breakdown-why">{question.explanation}</span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
