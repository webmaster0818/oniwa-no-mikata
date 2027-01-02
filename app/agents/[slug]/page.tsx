import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { agents, getAgent } from "../agentsData";
import { getAff } from "../affiliateCodes";

const SITE = "https://oniwa-no-mikata.com";
const PUBLISHED_ISO = "2026-06-10";
// 本文（<main>）が最後に変わった日（deploy リポの履歴で確認・2026-10-31）。画面の更新日・time・構造化データ dateModified・sitemap lastmod をこの日にそろえる。
// 2026-11-03：出典の確認できない口コミ要約を全社から削除・title/h1 から口コミ・評判を外した。
// 2026-12-11：A8 提携4社（剪定110番・草刈り110番・伐採110番・お庭マスター）に公式で確かめた依頼の流れ・支払い・キャンセル等と「口コミ・評判を見るときの確認点」を追加。
// 2026-12-07：ダスキンに公式の未対応地域（13道県）を追記。
// 2026-11-04：注意点のうち削除した口コミと同じ内容は公式で確かめたものだけ出典つきで残した（okina 判断12）。お庭マスターの対応エリアの記載を外した（判断2）。
// 2026-12-25：くらしのマーケットの損害賠償補償制度の終了（12/31 16時）を反映。ダスキンは紹介画像を差し替え。
// 2026-12-28：ダスキンの出典のない記述（年間管理プラン・資格・アフターフォロー・直営・芝生や消毒への対応）を外した。
// 2027-01-02：お庭マスターの「中間マージンの削減」「造園デザイン・外構工事」を公式の記載に合わせて訂正し、今の表示名（お庭レスキュープロ）と加盟店の説明を追加。
const UPDATED_ISO: Record<string, string> = {
  "sentei-110ban": "2026-12-23",
  "bassai-110ban": "2027-01-03",
  "kusakari-110ban": "2026-12-24",
  "kurashi-no-market": "2026-12-25",
  "duskin": "2026-12-28",
  "oniwa-master": "2027-01-02",
  "smile-garden": "2026-12-25",
};
function updatedIso(slug: string): string {
  return UPDATED_ISO[slug] ?? PUBLISHED_ISO;
}
function updatedLabel(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${y}年${Number(m)}月${Number(d)}日`;
}

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getAgent(slug);
  if (!a) return {};
  const url = `${SITE}/agents/${slug}/`;
  return {
    title: { absolute: a.metaTitle },
    description: a.metaDesc,
    alternates: { canonical: url },
    openGraph: { title: a.metaTitle, description: a.metaDesc, url, type: "article", images: [a.image] },
  };
}

export default async function AgentPage({ params }: Props) {
  const { slug } = await params;
  const a = getAgent(slug);
  if (!a) {
    return <div className="max-w-4xl mx-auto px-4 py-20 text-center">該当する業者の情報はありません。</div>;
  }
  const aff = getAff(slug);

  const toc: [string, string][] = [
    ...(a.reviewStatus ? [["review", `${a.name}の口コミ・評判`] as [string, string]] : []),
    ["about", `${a.name}のサービス概要`],
    ["service", "対応している作業の種類"],
    ["price", `${a.name}の料金体系と相場`],
    ...(a.officialFacts?.length ? [["flow", `${a.name}の依頼の流れ・支払い・キャンセル`] as [string, string]] : []),
    ...(a.troubleGuide ? [["trouble", `${a.name}でトラブルになったときの相談先と手順`] as [string, string]] : []),
    ["merit", "メリットと注意点"],
    ["recommend", `${a.name}をおすすめする方`],
    ["compare", "他社と比較する際の確認事項"],
    ...(a.reviewChecks?.length ? [["review-check", `${a.name}の口コミ・評判を見るときの確認点`] as [string, string]] : []),
    ["faq", "よくある質問"],
    ["summary", "まとめ"],
  ];

  const articleSchema = {
    "@context": "https://schema.org", "@type": "Article",
    headline: `${a.name}の料金・対応の調査`, description: a.metaDesc,
    image: `${SITE}${a.image}`,
    datePublished: `${PUBLISHED_ISO}T00:00:00+09:00`, dateModified: `${updatedIso(slug)}T00:00:00+09:00`,
    author: { "@type": "Organization", name: "お庭のミカタ編集部", url: SITE },
    publisher: { "@type": "Organization", name: "お庭のミカタ", url: SITE },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}/agents/${slug}/` },
  };
  const faqSchema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "お庭のミカタ", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "業者の料金・対応", item: `${SITE}/agents/` },
      { "@type": "ListItem", position: 3, name: `${a.name}の料金・対応`, item: `${SITE}/agents/${slug}/` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <article className="bg-white text-[#33402f]">
        <nav aria-label="パンくず" className="max-w-4xl mx-auto px-4 pt-4 text-xs text-[#6b7563]">
          <ol className="flex flex-wrap gap-1">
            <li><Link href="/" className="hover:underline">お庭のミカタ</Link></li>
            <li>/</li>
            <li><Link href="/agents/" className="hover:underline">業者の料金・対応</Link></li>
            <li>/</li>
            <li className="text-[#33402f]">{a.name}の料金・対応</li>
          </ol>
        </nav>

        <header className="relative overflow-hidden bg-gradient-to-br from-[#1f5e2e] to-[#2D7F3E] text-white mt-4">
          <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
            <p className="text-sm tracking-widest text-[#FFB347] mb-3">庭・剪定業者の料金・対応</p>
            <h1 className="font-bold text-2xl md:text-4xl leading-relaxed mb-4">
              {a.name}の料金・対応
              <br className="hidden md:block" />
              メリットと注意点の調査結果
            </h1>
            <p className="text-green-50 leading-relaxed max-w-2xl">{a.heroLead}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {a.badges.map((b) => (
                <span key={b} className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium">{b}</span>
              ))}
            </div>
            {aff && (
              // ASP の原稿をそのまま出す（改変しない）。PR 表記つき
              <div className="mt-8 rounded-2xl bg-white text-[#33402f] p-5 flex flex-col items-center sm:items-start gap-3">
                <p className="text-xs font-bold text-[#6b7563]">【PR】本ページは{a.name}の広告を含みます</p>
                {aff.bannerHtml && <div className="aff-banner" dangerouslySetInnerHTML={{ __html: aff.bannerHtml }} />}
                <p className="text-sm">公式サイト：<span className="aff-text font-bold underline" dangerouslySetInnerHTML={{ __html: aff.textHtml }} /></p>
              </div>
            )}
            <div className="mt-8 overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10">
              <Image src={a.image} alt={`${a.name}の剪定・庭木サービス`} width={1024} height={1024} className="w-full h-56 md:h-72 object-cover" priority />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
          <p className="text-sm text-[#6b7563] mb-8">最終更新日：<time dateTime={updatedIso(slug)}>{updatedLabel(updatedIso(slug))}</time>　／　お庭のミカタ編集部</p>

          <nav aria-label="目次" className="mb-12 rounded-2xl border border-[#d6e4d0] bg-[#f4f9f1] p-6">
            <p className="font-bold text-[#33402f] mb-4">この記事の目次</p>
            <ol className="space-y-2 text-sm md:text-base">
              {toc.map(([id, label], i) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-[#2D7F3E] hover:text-[#1f5e2e] hover:underline">
                    <span className="font-bold mr-2">{String(i + 1).padStart(2, "0")}</span>{label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {a.reviewStatus && (
            <section id="review" className="scroll-mt-20 mb-14">
              <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5">{a.name}の口コミ・評判</h2>
              <p className="leading-loose mb-5 text-[#4a5443]">{a.reviewStatus.lead}</p>
              <dl className="divide-y divide-[#e3eede] rounded-2xl border border-[#d6e4d0]">
                {a.reviewStatus.rows.map((m) => (
                  <div key={m.k} className="grid md:grid-cols-[10rem_1fr] gap-1 md:gap-4 p-4">
                    <dt className="font-bold text-[#33402f]">{m.k}</dt>
                    <dd className="text-sm leading-relaxed text-[#4a5443]">{m.v}{m.src && <span className="block text-xs text-[#6b7563] mt-1">出典：<a href={m.src.url} target="_blank" rel="nofollow noopener noreferrer" className="underline">{m.src.label}</a>（{m.src.checked}確認）</span>}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section id="about" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5">{a.name}のサービス概要</h2>
            {a.about.map((p, i) => (<p key={i} className="leading-loose mb-4 text-[#4a5443]">{p}</p>))}
            {a.featureImage && (
              <div className="mt-6 overflow-hidden rounded-2xl border border-[#d6e4d0]">
                <Image src={a.featureImage} alt={`${a.name}の特徴`} width={1200} height={500} className="w-full h-auto" />
              </div>
            )}
          </section>

          <section id="service" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5">対応している作業の種類</h2>
            <p className="leading-loose mb-5 text-[#4a5443]">{a.name}が対応している主な作業は次のとおりです。複数の作業をまとめて相談できるかどうかは、依頼前にご確認ください。</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {a.serviceTags.map((s) => (
                <div key={s} className="rounded-xl border border-[#d6e4d0] p-4 text-center font-medium text-[#4a5443]">{s}</div>
              ))}
            </div>
          </section>

          <section id="price" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5">{a.name}の料金体系と相場</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-[#d6e4d0] rounded-lg overflow-hidden">
                <thead><tr className="bg-[#eef6ea] text-[#33402f]"><th className="text-left px-4 py-3">項目</th><th className="text-left px-4 py-3">料金の目安</th><th className="text-left px-4 py-3">備考</th></tr></thead>
                <tbody>
                  {a.priceRows.map((r, i) => (
                    <tr key={i} className="border-t border-[#e3eede]">
                      <td className="px-4 py-3 font-medium">{r.item}</td>
                      <td className="px-4 py-3 font-bold text-[#c2620a]">{r.price}</td>
                      <td className="px-4 py-3 text-[#6b7563]">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-[#6b7563] mt-3">{a.priceNote ?? "※ 料金は変動する場合があります。正確な金額は無料の見積もりでご確認ください。"}</p>
            {a.priceExamples && (
              <div className="mt-8">
                <h3 className="text-lg md:text-xl font-bold text-[#33402f] mb-3">{a.priceExamples.heading}</h3>
                <p className="leading-loose mb-4 text-[#4a5443]">{a.priceExamples.lead}</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm border border-[#d6e4d0]">
                    <thead><tr className="bg-[#eef6ea] text-[#33402f]"><th className="text-left px-4 py-3">依頼の例</th><th className="text-left px-4 py-3">単価での計算</th><th className="text-left px-4 py-3">最低受注金額との関係</th></tr></thead>
                    <tbody>
                      {a.priceExamples.rows.map((r) => (
                        <tr key={r.item} className="border-t border-[#e3eede]">
                          <td className="px-4 py-3 font-medium">{r.item}</td>
                          <td className="px-4 py-3 font-bold text-[#c2620a]">{r.calc}</td>
                          <td className="px-4 py-3 text-[#6b7563]">{r.view}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-[#6b7563] mt-3">{a.priceExamples.note}</p>
              </div>
            )}
          </section>

          {a.officialFacts && a.officialFacts.length > 0 && (
            <section id="flow" className="scroll-mt-20 mb-14">
              <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5">{a.name}の依頼の流れ・支払い・キャンセル</h2>
              <p className="leading-loose mb-5 text-[#4a5443]">{a.name}の公式サイトで確かめた、依頼の流れ・支払い・キャンセルなどの条件です。各項目の出典と確認日を付けています。</p>
              <dl className="divide-y divide-[#e3eede] rounded-2xl border border-[#d6e4d0]">
                {a.officialFacts.map((m, i) => (
                  <div key={i} className="grid md:grid-cols-[10rem_1fr] gap-1 md:gap-4 p-4">
                    <dt className="font-bold text-[#33402f]">{m.k}</dt>
                    <dd className="text-sm leading-relaxed text-[#4a5443]">{m.v}<span className="block text-xs text-[#6b7563] mt-1">出典：<a href={m.src.url} target="_blank" rel="noopener noreferrer" className="underline">{m.src.label}</a>（{m.src.checked}確認）</span></dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {a.troubleGuide && (
            <section id="trouble" className="scroll-mt-20 mb-14">
              <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5">{a.name}でトラブルになったときの相談先と手順</h2>
              <p className="leading-loose mb-5 text-[#4a5443]">{a.troubleGuide.lead}</p>
              <dl className="divide-y divide-[#e3eede] rounded-2xl border border-[#d6e4d0]">
                {a.troubleGuide.rows.map((m) => (
                  <div key={m.k} className="grid md:grid-cols-[10rem_1fr] gap-1 md:gap-4 p-4">
                    <dt className="font-bold text-[#33402f]">{m.k}</dt>
                    <dd className="text-sm leading-relaxed text-[#4a5443]">{m.v}{m.src && (<span className="block text-xs text-[#6b7563] mt-1">出典：<a href={m.src.url} target="_blank" rel="noopener noreferrer" className="underline">{m.src.label}</a>（{m.src.checked}確認・要約）</span>)}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section id="merit" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5">メリットと注意点</h2>
            <div className="grid md:grid-cols-2 gap-5">
              <div className="rounded-2xl border-2 border-[#bfe0b8] bg-[#f1f9ee] p-6">
                <h3 className="font-bold text-[#2D7F3E] mb-3">メリット</h3>
                <ul className="space-y-2 text-sm text-[#4a5443]">{a.merits.map((m, i) => <li key={i}>{m}</li>)}</ul>
              </div>
              <div className="rounded-2xl border-2 border-[#f3d2a6] bg-[#fff7ee] p-6">
                <h3 className="font-bold text-[#c2620a] mb-3">注意点</h3>
                <ul className="space-y-2 text-sm text-[#4a5443]">{a.demerits.map((m, i) => typeof m === "string" ? <li key={i}>{m}</li> : (
                  <li key={i}>{m.text}<span className="block text-xs text-[#6b7563] mt-1">出典：<a href={m.src.url} target="_blank" rel="noopener noreferrer" className="underline">{m.src.label}</a>（{m.src.checked}確認）</span></li>
                ))}</ul>
              </div>
            </div>
          </section>

          <section id="recommend" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5">{a.name}をおすすめする方</h2>
            <ul className="space-y-3 text-[#4a5443]">
              {a.recommend.map((r, i) => (
                <li key={i} className="flex gap-3"><span className="text-[#FF8C00] font-bold">●</span>{r}</li>
              ))}
            </ul>
          </section>

          <section id="compare" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5">他社と比較する際の確認事項</h2>
            <p className="leading-loose mb-4 text-[#4a5443]">庭・剪定業者は料金の安さだけでなく、出張費を含めた総額や仕上がり、対応範囲を含めて比較することが大切です。{a.name}を他社と比較する際は、次の点をご確認ください。</p>
            <ol className="space-y-3 text-[#4a5443]">
              {a.comparePoints.map((c, i) => (
                <li key={i} className="flex gap-3"><span className="font-bold text-[#FF8C00]">{i + 1}.</span>{c}</li>
              ))}
            </ol>
            <p className="leading-loose mt-4 text-[#4a5443]">料金や対応は地域・庭の状況で変わるため、{a.name}を含めて<Link href="/agents/" className="text-[#2D7F3E] underline">複数の業者を比較</Link>し、無料見積もりを取ったうえで選ぶことをおすすめします。</p>
          </section>

          {a.reviewChecks && a.reviewChecks.length > 0 && (
            <section id="review-check" className="scroll-mt-20 mb-14">
              <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5">{a.name}の口コミ・評判を見るときの確認点</h2>
              <p className="leading-loose mb-4 text-[#4a5443]">{a.name}の口コミや評判を読むときに、公式の仕組みと照らして確かめたい点です。</p>
              <ul className="space-y-3 text-[#4a5443]">
                {a.reviewChecks.map((m, i) => typeof m === "string" ? (
                  <li key={i} className="flex gap-3"><span className="text-[#FF8C00] font-bold">●</span><span>{m}</span></li>
                ) : (
                  <li key={i} className="flex gap-3"><span className="text-[#FF8C00] font-bold">●</span><span>{m.text}<span className="block text-xs text-[#6b7563] mt-1">出典：<a href={m.src.url} target="_blank" rel="noopener noreferrer" className="underline">{m.src.label}</a>（{m.src.checked}確認）</span></span></li>
                ))}
              </ul>
            </section>
          )}

          {a.relatedLinks && a.relatedLinks.length > 0 && (
            <section id="related" className="mb-14">
              <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5">{a.name}の関連記事</h2>
              <ul className="space-y-3">
                {a.relatedLinks.map((l) => (
                  <li key={l.href}><Link href={l.href} className="text-[#2D7F3E] underline">{l.label}</Link></li>
                ))}
              </ul>
            </section>
          )}

          <section id="faq" className="scroll-mt-20 mb-14">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5">よくある質問</h2>
            <div className="space-y-3">
              {a.faqs.map((f, i) => (
                <details key={i} className="rounded-xl border border-[#d6e4d0] bg-white p-5" open={i === 0}>
                  <summary className="font-bold cursor-pointer">{f.q}</summary>
                  <p className="text-sm leading-relaxed text-[#4a5443] mt-3">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section id="summary" className="scroll-mt-20">
            <h2 className="text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5">まとめ</h2>
            {a.summary.map((p, i) => (<p key={i} className="leading-loose mb-4 text-[#4a5443]">{p}</p>))}
            <div className="rounded-2xl bg-[#2D7F3E] text-white p-6 text-center mt-2">
              <p className="font-bold text-lg mb-2">お庭のお手入れでお困りの方へ</p>
              <p className="text-green-50 text-sm mb-4">地域や庭の状況に合った業者を比較し、無料見積もりを取ることをおすすめします。</p>
              <Link href="/agents/" className="inline-block rounded-lg bg-[#FF8C00] hover:bg-[#e67e00] px-6 py-3 font-bold text-white">業者を比較して探す</Link>
              {aff && (
                <p className="text-sm mt-4">【PR】{a.name}の公式サイト：<span className="aff-text font-bold underline" dangerouslySetInnerHTML={{ __html: aff.textHtml }} /></p>
              )}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
