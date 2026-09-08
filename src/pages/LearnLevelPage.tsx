import { Link, Navigate, useParams } from 'react-router-dom';
import { Check, Lock } from 'lucide-react';
import {
  getLevel,
  isPartUnlocked,
  levelDesc,
  normalizeLevelCode,
  partKey,
} from '@/lib/learn';
import { learnCopy } from '@/lib/learnCopy';
import { useLearnProgress } from '@/lib/useLearnProgress';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/lib/LanguageContext';

export default function LearnLevelPage() {
  const { lang } = useLanguage();
  const t = learnCopy(lang);
  const { progress } = useLearnProgress();
  const { level: levelParam } = useParams();
  const code = normalizeLevelCode(levelParam);
  const level = code ? getLevel(code) : undefined;

  usePageTitle(
    level ? `${level.code} ${levelDesc(level.code, 'en')} — Learn` : 'Learn',
    'CEFR English practice — 10 parts, 10 questions each. Pass a part with 50% to unlock the next.',
  );

  if (!code || !level) return <Navigate to="/learn" replace />;

  return (
    <>
      <section className="page-hero section-pad">
        <Link className="learn-crumb" to="/learn">
          {t.navBack(t.levelsCrumb)}
        </Link>
        <h1>
          {level.code} <em>{levelDesc(level.code, lang)}</em>
        </h1>
        <p className="page-intro">{t.levelHint}</p>
      </section>

      <section className="learn-section section-pad">
        <div className="learn-part-grid">
          {level.parts.map((part) => {
            const unlocked = isPartUnlocked(level.code, part.num, progress);
            const result = progress[partKey(level.code, part.num)];
            const passed = result?.passed;
            const classNames = [
              'learn-part-node',
              !unlocked && 'is-locked',
              passed && 'is-passed',
            ]
              .filter(Boolean)
              .join(' ');

            const body = (
              <>
                {passed && <Check size={13} className="learn-part-tick" />}
                <span className="learn-part-num">
                  {unlocked ? part.num : <Lock size={15} />}
                </span>
                {result && <span className="learn-part-score">{result.best}%</span>}
              </>
            );

            return unlocked ? (
              <Link
                key={part.num}
                className={classNames}
                to={`/learn/${level.code.toLowerCase()}/${part.num}`}
                aria-label={`${t.partLabel(part.num)} — ${part.title}`}
              >
                {body}
              </Link>
            ) : (
              <div key={part.num} className={classNames} aria-disabled="true">
                {body}
              </div>
            );
          })}
        </div>

        <h2 className="learn-subheading">{t.partTitlesHeading}</h2>
        <ol className="learn-part-titles">
          {level.parts.map((part) => {
            const unlocked = isPartUnlocked(level.code, part.num, progress);
            return (
              <li key={part.num} className={unlocked ? '' : 'is-locked'}>
                {unlocked ? (
                  <Link to={`/learn/${level.code.toLowerCase()}/${part.num}`}>{part.title}</Link>
                ) : (
                  <span>{part.title}</span>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
