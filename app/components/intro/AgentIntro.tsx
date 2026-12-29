import Link from "next/link";

// 提携申請中・提携済みの業者の紹介ページ（/agents/<slug>/ の個別ページ）で共通に使う部品。
// 中身は各ページのデータ（公式で確かめた事実のみ）。CTA は affHtml（ASP 原稿のまま）があればそれ、無ければ公式の通常URL。
export interface IntroData {
  slug: string;
  name: string;
  updated: string;
  h1a: string;
  h1b: string;
  lead: string;
  badges: string[];
  officialUrl: string;
  ctaLabel: string;
  affTextHtml?: string;
  affBannerHtml?: string;
  toc: [string, string][];
  about: string[];
  companyNote?: { title: string; body: string };
  info: { k: string; v: string }[];
  infoNote: string;
  priceIntro: string;
  prices: [string, string, string][];
  priceHead?: [string, string, string];
  priceNote: string;
  flow: string[];
  flowNote: string;
  fit: string[];
  checks: string[];
  reviewsNote: string;
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  summary: string;
  // 構造化データの公開日（未指定は 2026-12-10。2026-12-14 以降の新設ページで指定）
  publishedIso?: string;
  // 本文の最後に置く関連ページ（内部リンク）。未指定なら出さない
  related?: { href: string; label: string; text: string }[];
}

export function Cta({ d, label, variant = "button" }: { d: IntroData; label: string; variant?: "button" | "inline" }) {
  if (d.affTextHtml) {
    return <span className={variant === "button" ? "aff-text font-bold underline" : "aff-text underline"} dangerouslySetInnerHTML={{ __html: d.affTextHtml }} />;
  }
  if (variant === "inline") {
    return <a href={d.officialUrl} target="_blank" rel="nofollow sponsored noopener" className="text-[#2D7F3E] underline font-bold">{label}</a>;
  }
  return (
    <a href={d.officialUrl} target="_blank" rel="nofollow sponsored noopener" className="inline-block rounded-lg bg-[#FF8C00] hover:bg-[#e67e00] px-6 py-3 font-bold text-white">
      {label} →
    </a>
  );
}

export default function AgentIntro({ d, site, path }: { d: IntroData; site: string; path: string }) {
  const iso = d.publishedIso ?? "2026-12-10T00:00:00+09:00";
  const ld = [
    { "@context": "https://schema.org", "@type": "Article", headline: `${d.name}の料金・対応`, image: `${site}/images/kv-top.jpg`, datePublished: iso, dateModified: iso,
      author: { "@type": "Organization", name: "お庭のミカタ編集部", url: site }, publisher: { "@type": "Organization", name: "お庭のミカタ", url: site }, mainEntityOfPage: { "@type": "WebPage", "@id": `${site}${path}` } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: d.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "お庭のミカタ", item: `${site}/` },
      { "@type": "ListItem", position: 2, name: "業者の料金・対応", item: `${site}/agents/` },
      { "@type": "ListItem", position: 3, name: `${d.name}の料金・対応`, item: `${site}${path}` } ] },
  ];
  const h2 = "text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5";
  const p = "leading-loose mb-4 text-[#4a5443]";
  const note = "text-sm text-[#6b7563] mt-3";
  const ph = d.priceHead ?? ["作業", "公式の表示", "補足"];
  return (
    <>
      {ld.map((x, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(x) }} />)}
      <article className="bg-white text-[#33402f]">
        <nav aria-label="パンくず" className="max-w-4xl mx-auto px-4 pt-4 text-xs text-[#6b7563]">
          <ol className="flex flex-wrap gap-1">
            <li><Link href="/" className="hover:underline">お庭のミカタ</Link></li><li>/</li>
            <li><Link href="/agents/" className="hover:underline">業者の料金・対応</Link></li><li>/</li>
            <li className="text-[#33402f]">{d.name}の料金・対応</li>
          </ol>
        </nav>
        <header className="border-y border-[#d6e4d0] bg-[#f6faf3] mt-4">
          <div className="mx-auto max-w-4xl px-4 py-10 md:py-14">
            <p className="text-sm tracking-widest text-[#2D7F3E] font-bold mb-3">業者の料金・対応</p>
            <h1 className="font-bold text-2xl md:text-4xl leading-relaxed mb-4">{d.h1a}<br className="hidden md:block" />{d.h1b}</h1>
            <p className="mb-5 rounded border border-[#9aa394] bg-white px-4 py-2 text-sm font-bold text-[#4a5443]">【PR】本ページは{d.name}の紹介を含みます（広告）。</p>
            <p className="leading-relaxed text-[#4a5443] max-w-2xl">{d.lead}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {d.badges.map((b) => <span key={b} className="inline-flex items-center rounded border border-[#d6e4d0] bg-white px-3 py-1.5 text-sm font-bold">{b}</span>)}
            </div>
            <div className="mt-8 flex flex-col items-center sm:items-start gap-3">
              {d.affBannerHtml && <div dangerouslySetInnerHTML={{ __html: d.affBannerHtml }} />}
              <Cta d={d} label={d.ctaLabel} />
              {!d.affTextHtml && <p className="text-sm">テキストリンク：<Cta d={d} variant="inline" label={`${d.name}（公式）`} /></p>}
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
          <p className="text-sm text-[#6b7563] mb-8">最終更新日：{d.updated}　／　お庭のミカタ編集部</p>
          <nav aria-label="目次" className="mb-12 rounded-2xl border border-[#d6e4d0] bg-[#f6faf3] p-6">
            <p className="font-bold mb-4">この記事の目次</p>
            <ol className="space-y-2 text-sm md:text-base">
              {d.toc.map(([id, label], i) => (
                <li key={id}><a href={`#${id}`} className="text-[#2D7F3E] hover:underline"><span className="text-[#FF8C00] font-bold mr-2">{String(i + 1).padStart(2, "0")}</span>{label}</a></li>
              ))}
            </ol>
          </nav>
          <section id="about" className="scroll-mt-20 mb-14">
            <h2 className={h2}>{d.name}とは</h2>
            {d.about.map((t, i) => <p key={i} className={p}>{t}</p>)}
            {d.companyNote && (
              <div className="mt-6 rounded-2xl border-2 border-[#FFB347] bg-[#fff8ee] p-5" id="company">
                <p className="font-bold mb-2">{d.companyNote.title}</p>
                <p className="leading-loose text-[#4a5443] text-sm">{d.companyNote.body}</p>
              </div>
            )}
          </section>
          <section id="info" className="scroll-mt-20 mb-14">
            <h2 className={h2}>基本情報（公式で確認できた内容）</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-[#d6e4d0]"><tbody>
                {d.info.map((r) => (
                  <tr key={r.k} className="border-b border-[#d6e4d0] last:border-0">
                    <th className="bg-[#f6faf3] text-left align-top whitespace-nowrap px-4 py-3">{r.k}</th>
                    <td className="px-4 py-3 leading-relaxed text-[#4a5443]">{r.v}</td>
                  </tr>
                ))}
              </tbody></table>
            </div>
            <p className={note}>{d.infoNote}</p>
          </section>
          <section id="price" className="scroll-mt-20 mb-14">
            <h2 className={h2}>料金</h2>
            <p className={p}>{d.priceIntro}</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-[#d6e4d0]">
                <thead><tr className="bg-[#e8f2e4]">{ph.map((h) => <th key={h} className="text-left px-4 py-3">{h}</th>)}</tr></thead>
                <tbody>
                  {d.prices.map(([a, b, c]) => (
                    <tr key={a} className="border-b border-[#d6e4d0] last:border-0">
                      <td className="px-4 py-3 font-medium">{a}</td>
                      <td className="px-4 py-3 font-bold text-[#c45f00]">{b}</td>
                      <td className="px-4 py-3 text-[#6b7563]">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={note}>{d.priceNote}</p>
          </section>
          <section id="flow" className="scroll-mt-20 mb-14">
            <h2 className={h2}>依頼の流れ</h2>
            <ol className="space-y-3 text-[#4a5443] leading-relaxed">
              {d.flow.map((t, i) => <li key={i} className="flex gap-3"><span className="font-bold text-[#FF8C00]">{i + 1}.</span>{t}</li>)}
            </ol>
            <p className={note}>{d.flowNote}</p>
          </section>
          <section id="fit" className="scroll-mt-20 mb-14">
            <h2 className={h2}>向いている人・依頼前の確認</h2>
            <ul className="space-y-2 text-[#4a5443] mb-4">
              {d.fit.map((t) => <li key={t} className="flex gap-3"><span className="text-[#FF8C00] font-bold">●</span>{t}</li>)}
            </ul>
            <p className={p}>依頼前には、次の点を確かめてください。</p>
            <ul className="list-disc pl-5 space-y-2 text-[#4a5443] leading-relaxed">{d.checks.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className={note}>ほかの業者の料金・対応は<Link href="/agents/" className="text-[#2D7F3E] underline">業者の料金・対応まとめ</Link>で比べられます。</p>
          </section>
          <section id="reviews" className="scroll-mt-20 mb-14">
            <h2 className={h2}>口コミ・評判を調べるときは</h2>
            <div className="rounded-2xl bg-[#f6faf3] border border-[#d6e4d0] p-6"><p className="text-[#4a5443] text-sm leading-relaxed">{d.reviewsNote}</p></div>
          </section>
          <section id="faq" className="scroll-mt-20 mb-14">
            <h2 className={h2}>よくある質問</h2>
            <div className="space-y-4">
              {d.faqs.map((f) => (
                <div key={f.q} className="rounded-xl border border-[#d6e4d0] p-5"><p className="font-bold mb-2">Q. {f.q}</p><p className="text-sm leading-relaxed text-[#4a5443]">A. {f.a}</p></div>
              ))}
            </div>
          </section>
          {d.related && (
            <section className="mb-14">
              <h2 className="text-xl font-bold mb-3">あわせて確認したいページ</h2>
              <ul className="list-disc pl-5 space-y-2 text-[#4a5443] leading-relaxed">
                {d.related.map((r) => <li key={r.href}><Link href={r.href} className="text-[#2D7F3E] underline">{r.label}</Link>：{r.text}</li>)}
              </ul>
            </section>
          )}
          <section className="my-10">
            <h2 className="text-xl font-bold mb-3">出典（{d.updated}確認）</h2>
            <ul className="text-sm text-[#4a5443] space-y-1.5 list-disc pl-5">
              {d.sources.map((s) => <li key={s.url}>{s.label}：<a href={s.url} target="_blank" rel="noopener nofollow" className="underline break-all">{s.url}</a></li>)}
            </ul>
          </section>
          <section id="summary" className="scroll-mt-20">
            <h2 className={h2}>まとめ</h2>
            <p className={p}>{d.summary}</p>
            <div className="rounded-2xl bg-[#2D7F3E] text-white p-6 text-center mt-2">
              <p className="font-bold text-lg mb-2">{d.name}の料金・対応エリアを確認する</p>
              <p className="text-sm mb-4 opacity-90">【PR】最新の料金・受付状況は公式サイトでご確認ください。</p>
              <div className="inline-block rounded-lg bg-white px-5 py-3 text-[#2D7F3E]"><Cta d={d} variant="inline" label={d.ctaLabel} /></div>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
