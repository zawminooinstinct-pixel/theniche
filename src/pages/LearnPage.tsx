import { Link } from 'react-router-dom';
import { ArrowUpRight, Lock } from 'lucide-react';
import { QUIZ_DATA, isLevelUnlocked, levelDesc, passedPartCount } from '@/lib/learn';
import { learnCopy } from '@/lib/learnCopy';
import { useLearnProgress } from '@/lib/useLearnProgress';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/lib/LanguageContext';

export default function LearnPage() {
  const { lang } = useLanguage();
  const t = learnCopy(lang);
  const { progress } = useLearnProgress();
  usePageTitle('Learn — English level test', 'Free CEFR A1–C2 English practice from TheNiche. Multiple choice, 60 parts, progress saved in your browser.');

  return (
    <>
      <section className="page-hero section-pad">
        <p className="eyebrow">
          <span className="orange-dot" /> {t.brand} <span className="learn-beta-tag">{t.beta}</span>
        </p>
        <h1>
          {t.landingTitleA} <em>{t.landingTitleEm}</em>
        </h1>
        <p className="page-intro">{t.landingIntro}</p>
      </section>

      <section className="learn-section section-pad">
        <div className="learn-level-path">
          {QUIZ_DATA.map((level) => {
            const unlocked = isLevelUnlocked(level.code, progress);
            const passed = passedPartCount(level.code, progress);
            const inner = (
              <>
                <span className="learn-level-badge">{level.code}</span>
                <span className="learn-level-info">
                  <span className="learn-level-name">{levelDesc(level.code, lang)}</span>
                  <span className="learn-level-desc">
                    {unlocked
                      ? t.partsPerLevel
                      : level.code === 'C2'
                        ? t.c2Locked
                        : t.locked}
                  </span>
                  {unlocked && (
                    <span className="learn-level-progress">{t.partsPassed(passed)}</span>
                  )}
                </span>
                {unlocked ? (
                  <ArrowUpRight size={20} className="learn-level-arrow" />
                ) : (
                  <Lock size={18} className="learn-lock" />
                )}
              </>
            );

            return unlocked ? (
              <Link key={level.code} className="learn-level-card" to={`/learn/${level.code.toLowerCase()}`}>
                {inner}
              </Link>
            ) : (
              <div key={level.code} className="learn-level-card is-locked" aria-disabled="true">
                {inner}
              </div>
            );
          })}
        </div>

        <p className="learn-note">{t.storageNote}</p>
      </section>
    </>
  );
}
