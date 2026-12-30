import Link from 'next/link';
import { getInsightBySlug, getAllInsights } from '@/lib/mdx';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import AISummaryBox from '@/components/seo/AISummaryBox';
import InternalLinkingMesh from '@/components/seo/InternalLinkingMesh';
import RelatedArticles from '@/components/ui/RelatedArticles';

export const revalidate = 3600;

export async function generateStaticParams() {
  const posts = getAllInsights();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  try {
    const { meta } = getInsightBySlug(resolvedParams.slug);
    const ogUrl = `https://koltepatil.digital/kolte-patil-logo.jpg`;
    return {
      title: `${meta.title} | Real Estate Market Trends | The Reserve by Kolte Patil`,
      description: `${meta.excerpt} Stay ahead of Pune property trends. Read our latest insights and book a consultation with Kolte Patil The Reserve today.`,
      alternates: {
        canonical: `https://koltepatil.digital/insights/${resolvedParams.slug}`,
        languages: {
          'en-IN': `https://koltepatil.digital/insights/${resolvedParams.slug}`,
          'x-default': `https://koltepatil.digital/insights/${resolvedParams.slug}`,
        },
      },
      openGraph: {
        title: meta.title,
        description: meta.excerpt,
        images: [{ url: ogUrl, width: 1200, height: 630 }],
      },
    };
  } catch {
    return {
      title: 'Insight Not Found',
    };
  }
}

export default async function InsightPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  let post;
  
  try {
    post = getInsightBySlug(resolvedParams.slug);
  } catch {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": post.meta.title,
        "datePublished": post.meta.date,
        "dateModified": post.meta.date,
        "description": post.meta.excerpt,
        "mainEntityOfPage": `https://koltepatil.digital/insights/${post.slug}`,
        "image": post.meta.coverImage ? [`https://koltepatil.digital${post.meta.coverImage}`] : ["https://koltepatil.digital/images/gallery/vyana-towers.jpg"],
        "author": {
          "@type": "Organization",
          "name": "Kolte Patil The Reserve"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Kolte Patil The Reserve",
          "logo": {
            "@type": "ImageObject",
            "url": "https://koltepatil.digital/kolte-patil-logo.png"
          }
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://koltepatil.digital/" },
          { "@type": "ListItem", "position": 2, "name": "Insights", "item": "https://koltepatil.digital/insights" },
          { "@type": "ListItem", "position": 3, "name": post.meta.title, "item": `https://koltepatil.digital/insights/${post.slug}` }
        ]
      }
    ]
  };

  const components = {
    h1: (props: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => <h2 className="font-serif text-3xl md:text-4xl mt-12 mb-6 text-white" {...props} />,
    h2: (props: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => <h2 className="font-serif text-3xl mt-10 mb-5 text-[#E6E0D4]" {...props} />,
    h3: (props: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => <h3 className="font-serif text-2xl mt-8 mb-4 text-[#D4AF37]" {...props} />,
    p: (props: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => <p className="text-gray-300 font-light leading-relaxed mb-6 text-lg" {...props} />,
    strong: (props: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => <strong className="font-semibold text-white" {...props} />,
    ul: (props: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => <ul className="list-disc pl-6 mb-6 text-gray-300 font-light" {...props} />,
    li: (props: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => <li className="mb-2" {...props} />,
    a: (props: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => <a className="text-[#B28A4A] hover:underline" {...props} />,
    blockquote: (props: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => <blockquote className="border-l-2 border-[#B28A4A] pl-6 my-8 italic text-xl text-gray-400 font-serif" {...props} />,
    table: (props: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => <div className="overflow-x-auto my-8 rounded-2xl border border-white/10"><table className="w-full text-left border-collapse text-sm" {...props} /></div>,
    thead: (props: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => <thead className="bg-[#0E2E1D] text-[#D4AF37] uppercase text-xs tracking-wider" {...props} />,
    th: (props: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => <th className="py-3.5 px-4 font-semibold border-b border-white/10" {...props} />,
    td: (props: any /* eslint-disable-line @typescript-eslint/no-explicit-any */) => <td className="py-3 px-4 text-gray-300 border-b border-white/5" {...props} />,
    AISummaryBox,
    InternalLinkingMesh,
  };

  return (
    <>
      <Script
        id={`json-ld-article-${post.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        strategy="beforeInteractive"
      />      <main className="flex-1 w-full flex flex-col bg-[#151515] text-white pt-32 pb-20">
        {post.meta.coverImage && (
          <div className="w-full h-[40vh] md:h-[60vh] relative mb-16">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${post.meta.coverImage})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#151515] to-transparent"></div>
          </div>
        )}
        
        <article className="container mx-auto px-6 md:px-12 max-w-4xl">
          <header className="mb-16 text-center">
            <span className="text-[#B28A4A] tracking-widest uppercase text-xs font-bold mb-6 block">
              {new Date(post.meta.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <h1 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">
              {post.meta.title}
            </h1>
          </header>
          
          <div className="prose prose-invert max-w-none">
            <MDXRemote source={post.content} components={components} />
          </div>
          
          <hr className="border-white/10 my-16" />
          
          <div className="bg-[#1a1a1a] border border-white/5 p-12 text-center">
            <h3 className="font-serif text-3xl mb-4">Experience The Reserve</h3>
            <p className="text-gray-400 font-light mb-8 max-w-xl mx-auto">
              Discover the pinnacle of riverside luxury on Sinhgad Road. Schedule a private tour of our 2 & 3 BHK signature residences today.
            </p>
            <Link
              href="/kolte-patil-the-reserve-contact"
              className="inline-block px-8 py-4 bg-[#d4af37] text-slate-900 font-sans tracking-[0.2em] uppercase text-xs font-bold hover:bg-white transition-colors"
            >
              Request VIP Access
            </Link>
          </div>

          <RelatedArticles articles={getAllInsights().filter(a => a.slug !== post.slug).slice(0, 3).map(a => a.meta)} />
        </article>
      </main>    </>
  );
}
