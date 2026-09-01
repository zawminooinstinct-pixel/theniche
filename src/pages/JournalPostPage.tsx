import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/lib/LanguageContext';
import { formatDate, readingTime } from '@/lib/formatDate';

type Post = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  lang: 'en' | 'my';
  translation_slug: string | null;
  updated_at: string;
};

export default function JournalPostPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const [post, setPost] = useState<Post | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setPost(null);
    setNotFound(false);
    fetch(`/api/posts.php?slug=${encodeURIComponent(slug ?? '')}`)
      .then((response) => {
        if (!response.ok) throw new Error('Not found');
        return response.json();
      })
      .then(setPost)
      .catch(() => setNotFound(true));
  }, [slug]);

  // If the site-wide language toggle is flipped while reading a post that
  // has a translation, jump straight to that translation instead of just
  // relabeling the surrounding buttons around unchanged content.
  useEffect(() => {
    if (post && post.lang !== lang && post.translation_slug) {
      navigate(`/journal/${post.translation_slug}`, { replace: true });
    }
  }, [lang, post, navigate]);

  usePageTitle(post ? post.title : 'Journal', post ? post.excerpt : undefined);

  if (notFound) {
    return (
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> {lang === 'my' ? 'ရှာမတွေ့ပါ' : 'Not found'}</p>
        <h1>{lang === 'my' ? <>ဒီပို့စ်<br />ဒီနေရာတွင် မရှိပါ။</> : <>That post<br />isn't here.</>}</h1>
        <p className="page-intro">
          {lang === 'my'
            ? 'ရွှေ့ပြောင်းသွားခြင်း (သို့) ထုတ်ဝေမှု ရုတ်သိမ်းခံရခြင်း ဖြစ်နိုင်ပါသည်။ ကျွန်တော် ရေးသားခဲ့သော အခြားအရာများကို ကြည့်ရှုပါ။'
            : "It may have moved, or been unpublished. Have a look at everything I've written instead."}
        </p>
        <Link className="button button-light" to="/journal">{lang === 'my' ? 'ဂျာနယ် ကြည့်ရန်' : 'See the journal'} <ArrowUpRight size={17} /></Link>
      </section>
    );
  }

  if (!post) {
    return (
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> {lang === 'my' ? 'ဂျာနယ်' : 'Journal'}</p>
        <h1>{lang === 'my' ? 'ဖွင့်နေသည်…' : 'Loading…'}</h1>
      </section>
    );
  }

  // Content is authored as plain text in the admin panel — a paragraph
  // break can be a blank line (\n\n) or just a single Enter press (\n),
  // so split on any run of newlines rather than requiring the blank line.
  const paragraphs = post.content.split(/\n+/).map((p) => p.trim()).filter(Boolean);

  return (
    <>
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> {lang === 'my' ? 'ဂျာနယ်' : 'Journal'}</p>
        <h1 lang={post.lang}>{post.title}</h1>
      </section>

      <section className="project-detail-section section-pad">
        <div className="journal-post-meta">
          <span>{formatDate(post.updated_at, lang)}</span>
          <span>{readingTime(post.content, lang)}</span>
        </div>

        {post.translation_slug && (
          <Link className="translation-link" to={`/journal/${post.translation_slug}`}>
            {post.lang === 'en' ? 'ဖတ်ရန် — မြန်မာဘာသာ' : 'Read in English'} <ArrowUpRight size={14} />
          </Link>
        )}
        <div className="journal-body" lang={post.lang}>
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <Link className="arrow-link" to="/journal">{lang === 'my' ? 'ဂျာနယ်သို့ ပြန်သွားရန်' : 'Back to the journal'} <ArrowUpRight size={17} /></Link>
      </section>

      <section className="contact-cta section-pad">
        <div className="contact-cta-inner">
          <p className="eyebrow eyebrow-light"><span className="orange-dot" /> {lang === 'my' ? 'နောက်တစ်ဆင့်' : 'Next'}</p>
          <h2>{lang === 'my' ? <>ဒီလို အရာမျိုး<br />လိုချင်ပါသလား။</> : <>Want something<br />like this?</>}</h2>
          <Link className="button button-light" to="/contact">{lang === 'my' ? 'စကားပြောစတင်ရန်' : 'Start a conversation'} <ArrowDownRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
