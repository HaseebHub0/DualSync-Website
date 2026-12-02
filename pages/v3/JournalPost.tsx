import React, { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Nav from '../../components/v3/Nav';
import Footer from '../../components/v3/Footer';
import Icon from '../../components/v3/Icon';
import NotFound from './NotFound';
import { useSEO } from '../../hooks/useSEO';
import { seoProps } from '../../data/seo';
import { POSTS, POST_AUTHORS, getPost } from '../../data/journal';
import { BODIES, readMinutes, type Block } from '../../data/journal-bodies';
import { useV3Motion } from '../../hooks/useV3Motion';
import { TOPIC_ICON, formatDate } from './Journal';
import { track } from '../../lib/analytics';
import { Client, MC, MPeekRating } from '../../components/bits/Micro';
import { TocSidebar } from '../../components/v3/Showcase';

/** “Was this useful?” — the rating goes to our own analytics only; nothing is shown publicly. */
const ArticleRating: React.FC<{ slug: string }> = ({ slug }) => {
  const [rated, setRated] = useState(0);
  return (
    <Client fallback={null}>
      <div className="v3-rate">
        <p className="v3-rate-q" id={`rate-${slug}`}>
          {rated ? 'Thanks. That helps us decide what to write next.' : 'Was this article useful?'}
        </p>
        <MPeekRating
          value={rated}
          onChange={(v) => {
            setRated(v);
            if (v) track('cta_click', `Article rating ${v}/5: ${slug}`);
          }}
          ariaLabel="Rate this article"
          labels={['Not useful', 'A little', 'Useful', 'Very useful', 'Exactly what I needed']}
          activeColor={MC.deep}
          idleColor="#c9d6ce"
          tipColor={MC.ink}
          tipTextColor={MC.paper}
          size={30}
        />
      </div>
    </Client>
  );
};

/** Stable anchor ids for article headings (used by the table of contents). */
const slugify = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);

/** Where each journal topic leads in the services side of the site. */
const TOPIC_LINKS: Record<string, [string, string][]> = {
  ERP: [['/erp-software-pakistan', 'Custom ERP software'], ['/erp-software-price-pakistan', 'ERP price guide'], ['/pafood-case-study', 'PaFood case study']],
  Mobile: [['/order-booker-app', 'Order booker app'], ['/mobile-app-development-pakistan', 'Mobile app development'], ['/pafood-case-study', 'PaFood case study']],
  'AI agents': [['/ai-automations', 'AI agents and automation'], ['/whatsapp-automation', 'WhatsApp AI assistant']],
  'Voice AI': [['/ai-voice-agent', 'Voice AI demo'], ['/ai-receptionist-pakistan', 'Voice agent in Pakistan']],
  Automation: [['/n8n-automation-pakistan', 'n8n automation'], ['/whatsapp-business-api-pakistan', 'WhatsApp Business API'], ['/ai-automations', 'AI agents and automation']],
  SaaS: [['/saas-mvp-development', 'SaaS MVP development'], ['/process', 'How we work']],
  Process: [['/process', 'How we work'], ['/contact', 'Start a project']],
};

/** Renders `inline code` spans inside a plain string. */
const Inline: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(`[^`]+`)/g).map((part, i) =>
      part.startsWith('`') && part.endsWith('`') ? <code key={i}>{part.slice(1, -1)}</code> : <React.Fragment key={i}>{part}</React.Fragment>,
    )}
  </>
);

const BlockView: React.FC<{ b: Block }> = ({ b }) => {
  switch (b.t) {
    case 'h2':
      return <h2 id={slugify(b.c)}>{b.c}</h2>;
    case 'p':
      return <p><Inline text={b.c} /></p>;
    case 'quote':
      return <blockquote>{b.c}</blockquote>;
    case 'ul':
      return <ul>{b.items.map((it, i) => <li key={i}><Inline text={it} /></li>)}</ul>;
    case 'ol':
      return <ol>{b.items.map((it, i) => <li key={i}><Inline text={it} /></li>)}</ol>;
    case 'table':
      return (
        <div className="v3-table-wrap">
          <table className="v3-table">
            <thead>
              <tr>{b.headers.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) =>
                    cIdx === 0 ? <th key={cIdx} scope="row">{cell}</th> : <td key={cIdx}><Inline text={cell} /></td>,
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
};

const Article: React.FC<{ slug: string }> = ({ slug }) => {
  const root = useRef<HTMLDivElement>(null);
  const post = getPost(slug)!;
  useSEO(seoProps(`/journal/${post.slug}`));
  useV3Motion(root);
  const body = BODIES[post.slug] ?? [];
  const toc = body.filter((b): b is Extract<Block, { t: 'h2' }> => b.t === 'h2');
  const topicLinks = TOPIC_LINKS[post.category] ?? [['/services', 'All services']];
  const related = [
    ...POSTS.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 3);

  return (
    <div ref={root} className="sx-page">
      <section className="sx-ph">
        <Nav />
        <div className="sx-ph-ring sx-ph-ring-a" />
        <div className="sx-ph-ring sx-ph-ring-b" />
        <div className="sx-ph-inner">
          <nav className="sx-ph-label v3-crumbs" aria-label="Breadcrumb">
            <Link to="/journal">Journal</Link>
            <span aria-hidden="true">/</span>
            <span>{post.category}</span>
          </nav>
          <h1 className="sx-ph-title v3-post-h1">{post.title}</h1>
          <p className="sx-ph-lead">{post.description}</p>
          <div className="v3-post-byline">
            <span>{POST_AUTHORS.join(' & ')}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.published}>{formatDate(post.published)}</time>
            {post.updated !== post.published && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{readMinutes(post)} min read</span>
          </div>
        </div>
      </section>

      <section className="v3-sec v3-article-sec">
        <div className="sx-wrap v3-article-wrap">
          <article className="v3-article">
            <aside className="v3-answer" aria-label="Short answer">
              <span className="v3-cell-ic"><Icon name={TOPIC_ICON[post.category] ?? 'spark'} /></span>
              <div>
                <div className="v3-answer-k">The short answer</div>
                <p>{post.answer}</p>
              </div>
            </aside>
            {toc.length > 2 && (
              <nav className="v3-toc" aria-label="In this article">
                <div className="v3-toc-k">In this article</div>
                <TocSidebar
                  items={toc.map((h) => ({ label: h.c, id: slugify(h.c) }))}
                  fallback={
                <ol>
                  {toc.map((h) => (
                    <li key={h.c}>
                      <a href={`#${slugify(h.c)}`}>{h.c}</a>
                    </li>
                  ))}
                </ol>
                  }
                />
              </nav>
            )}
            {body.map((b, i) => <BlockView key={i} b={b} />)}
          </article>

          <aside className="v3-article-meta" aria-label="About this article">
            <div className="v3-author">
              <div className="v3-toc-k">Written by</div>
              <p>
                <strong>{POST_AUTHORS.join(' & ')}</strong> — the people who build these systems at DualSync, a
                founder-led software studio in Rawalpindi, Pakistan.{' '}
                <Link to="/about" className="v3-inline-link">Meet the team</Link>
              </p>
            </div>
            <div className="v3-author">
              <div className="v3-toc-k">Related services</div>
              <ul className="v3-topic-links">
                {topicLinks.map(([to, label]) => (
                  <li key={to}>
                    <Link to={to} className="v3-inline-link">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <ArticleRating slug={slug} />

          <div className="v3-article-end">
            <div className="v3-cell v3-cell-mist v3-article-cta">
              <div className="v3-cell-t">Have a system like this in mind?</div>
              <p className="v3-cell-p">Tell us what is breaking. A founder replies within one business day.</p>
              <Link to="/contact" className="sx-btn-ink">Start a project<span className="sx-btn-dot-g">→</span></Link>
            </div>
          </div>

          <div className="sx-label v3-related-label">Keep reading</div>
          <div className="v3-bento v3-related">
            {related.map((p, i) => (
              <Link key={p.slug} to={`/journal/${p.slug}`} className={`v3-cell v3-c-6 ${i ? 'v3-cell-sky' : 'v3-cell-white'}`}>
                <div className="v3-post-top">
                  <span className="v3-cell-ic"><Icon name={TOPIC_ICON[p.category] ?? 'spark'} /></span>
                  <span className="v3-post-meta">{p.category} · {readMinutes(p)} min read</span>
                </div>
                <h2 className="v3-post-title">{p.title}</h2>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

/** /journal/:slug — unknown slugs fall through to the 404 page. */
const JournalPost: React.FC = () => {
  const { slug = '' } = useParams();
  if (!getPost(slug)) return <NotFound />;
  return <Article key={slug} slug={slug} />;
};

export default JournalPost;
