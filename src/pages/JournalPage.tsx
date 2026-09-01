import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { usePageTitle } from '@/hooks/usePageTitle';

type PostSummary = { title: string; slug: string; excerpt: string; lang: 'en' | 'my'; updated_at: string };
type Lang = 'en' | 'my';

export default function JournalPage() {
  usePageTitle('Journal', 'Notes on web design, development, and building things that last, from TheNiche.');
  const [searchParams, setSearchParams] = useSearchParams();
  const initialLang: Lang = searchParams.get('lang') === 'my' ? 'my' : 'en';
  const [lang, setLang] = useState<Lang>(initialLang);
  const [posts, setPosts] = useState<PostSummary[] | null>(null);
  const [failed, setFailed] = useState(false);

  const changeLang = (next: Lang) => {
    setLang(next);
    setSearchParams(next === 'en' ? {} : { lang: next }, { replace: true });
  };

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
        <p className="eyebrow"><span className="orange-dot" /> Journal</p>
        <h1>Notes from<br /><em>the studio.</em></h1>
        <p className="page-intro">Occasional writing on web design, development, and building things that last beyond the launch.</p>
      </section>

      <section className="work-section section-pad">
        <SectionHeading number="07" label="Journal" intro="Nothing here is filler — only what's worth reading." />

        <div className="lang-toggle">
          <button type="button" className={lang === 'en' ? 'active' : ''} onClick={() => changeLang('en')}>English</button>
          <button type="button" className={lang === 'my' ? 'active' : ''} onClick={() => changeLang('my')}>မြန်မာ</button>
        </div>

        {failed && <p className="page-intro">Couldn't load the journal right now. Try again shortly.</p>}
        {!failed && posts === null && <p className="page-intro">Loading…</p>}
        {!failed && posts && posts.length === 0 && <p className="page-intro">Nothing published yet — check back soon.</p>}

        {posts && posts.length > 0 && (
          <div className="journal-list" lang={lang}>
            {posts.map((post) => (
              <Link className="journal-item" key={post.slug} to={`/journal/${post.slug}`}>
                <h3>{post.title}</h3>
                {post.excerpt && <p>{post.excerpt}</p>}
                <span className="arrow-link">Read <ArrowUpRight size={15} /></span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
