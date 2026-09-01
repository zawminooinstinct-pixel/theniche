import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/lib/LanguageContext';
import { formatDate } from '@/lib/formatDate';

type PostSummary = { title: string; slug: string; excerpt: string; lang: 'en' | 'my'; updated_at: string };

export default function JournalPage() {
  usePageTitle('Journal', 'Notes on web design, development, and building things that last, from TheNiche.');
  const { lang, setLang } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState<PostSummary[] | null>(null);
  const [failed, setFailed] = useState(false);

  // A deep link like /journal?lang=my (from the nav, or shared) sets the
  // site-wide language once on arrival, then the URL param is cleared —
  // the nav toggle is the single source of truth from then on.
  useEffect(() => {
    if (searchParams.get('lang') === 'my' && lang !== 'my') {
      setLang('my');
    }
    if (searchParams.has('lang')) {
      setSearchParams({}, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setPosts(null);
    setFailed(false);
    fetch(`/api/posts.php?lang=${lang}`)
      .then((response) => {
        if (!response.ok) throw new Error('Request failed');
        return response.json();
      })
      .then(setPosts)
      .catch(() => setFailed(true));
  }, [lang]);

  return (
    <>
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> {lang === 'my' ? 'ဂျာနယ်' : 'Journal'}</p>
        <h1>{lang === 'my' ? <>စတူဒီယိုမှ<br /><em>မှတ်စုများ။</em></> : <>Notes from<br /><em>the studio.</em></>}</h1>
        <p className="page-intro">
          {lang === 'my'
            ? 'ဝဘ်ဒီဇိုင်း၊ တည်ဆောက်ခြင်းနှင့် ဖွင့်လှစ်ပြီးနောက်လည်း ခံနိုင်ရည်ရှိသော အရာများ တည်ဆောက်ခြင်းအကြောင်း တစ်ခါတစ်ရံ ရေးသားထားသော စာများ။'
            : 'Occasional writing on web design, development, and building things that last beyond the launch.'}
        </p>
      </section>

      <section className="work-section section-pad">
        <SectionHeading
          number="07"
          label={lang === 'my' ? 'ဂျာနယ်' : 'Journal'}
          intro={lang === 'my' ? 'ဒီနေရာမှာ ဖြည့်စွက်စာမရှိပါ — ဖတ်ရသင့်သောအရာသာ ပါဝင်ပါသည်။' : "Nothing here is filler — only what's worth reading."}
        />

        <div className="lang-toggle">
          <button type="button" className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>English</button>
          <button type="button" className={lang === 'my' ? 'active' : ''} onClick={() => setLang('my')}>မြန်မာ</button>
        </div>

        {failed && <p className="page-intro">{lang === 'my' ? 'ဂျာနယ်ကို ယခု ဖွင့်၍မရပါ။ ခဏနေ ထပ်စမ်းကြည့်ပါ။' : "Couldn't load the journal right now. Try again shortly."}</p>}
        {!failed && posts === null && <p className="page-intro">{lang === 'my' ? 'ဖွင့်နေသည်…' : 'Loading…'}</p>}
        {!failed && posts && posts.length === 0 && <p className="page-intro">{lang === 'my' ? 'ဘာမှ မထုတ်ဝေရသေးပါ — ခဏနေမှ ပြန်ကြည့်ပါ။' : 'Nothing published yet — check back soon.'}</p>}

        {posts && posts.length > 0 && (
          <div className="journal-list" lang={lang}>
            {posts.map((post, index) => (
              <Link className="journal-item" key={post.slug} to={`/journal/${post.slug}`}>
                <span className="journal-item-number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{post.title}</h3>
                  {post.excerpt && <p>{post.excerpt}</p>}
                  <div className="journal-item-meta">
                    <span>{formatDate(post.updated_at, lang)}</span>
                    <span className="arrow-link">{lang === 'my' ? 'ဖတ်ရန်' : 'Read'} <ArrowUpRight size={15} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
