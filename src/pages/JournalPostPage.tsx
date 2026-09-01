import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';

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

  usePageTitle(post ? post.title : 'Journal', post ? post.excerpt : undefined);

  if (notFound) {
    return (
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> Not found</p>
        <h1>That post<br />isn't here.</h1>
        <p className="page-intro">It may have moved, or been unpublished. Have a look at everything I've written instead.</p>
        <Link className="button button-light" to="/journal">See the journal <ArrowUpRight size={17} /></Link>
      </section>
    );
  }

  if (!post) {
    return (
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> Journal</p>
        <h1>Loading…</h1>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> Journal</p>
        <h1 lang={post.lang}>{post.title}</h1>
      </section>

      <section className="project-detail-section section-pad">
        {post.translation_slug && (
          <Link className="translation-link" to={`/journal/${post.translation_slug}`}>
            {post.lang === 'en' ? 'ဖတ်ရန် — မြန်မာဘာသာ' : 'Read in English'} <ArrowUpRight size={14} />
          </Link>
        )}
        <div className="journal-body" lang={post.lang}>
          {post.content.split(/\n{2,}/).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <Link className="arrow-link" to="/journal">Back to the journal <ArrowUpRight size={17} /></Link>
      </section>

      <section className="contact-cta section-pad">
        <div className="contact-cta-inner">
          <p className="eyebrow eyebrow-light"><span className="orange-dot" /> Next</p>
          <h2>Want something<br />like this?</h2>
          <Link className="button button-light" to="/contact">Start a conversation <ArrowDownRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
