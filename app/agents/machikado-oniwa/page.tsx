import Link from "next/link";
import type { Metadata } from "next";

// felmat【10077】街角お庭相談所（提携申請中）の紹介ページ。2026-12-10 tomomi-2 依頼（審査の修正依頼）。
// 公式LPは文字がほぼ画像。画像を読んで、LPに書かれている事実だけを載せる（運営会社はLPに記載なし＝「確認できず」）。
// CTA は公式LPの通常URL（提携前）。提携後は felmat の HTML に差し替える（OFFICIAL_URL の1か所）。
const SITE = "https://oniwa-no-mikata.com";
const PATH = "/agents/machikado-oniwa/";
const NAME = "街角お庭相談所";
const OFFICIAL_URL = "https://lp.machikado-sodan.com/ab/HilfvQYxIdQfYtqtTgw";
const UPDATED = "2026年12月22日";
const PUBLISHED_ISO = "2026-12-10T00:00:00+09:00";
const UPDATED_ISO = "2026-12-22T00:00:00+09:00";
const TERMS_URL = "https://kujo.machikado-sodan.com/ab/buOxbw-HIxfKqAzHCQ";
const OPERATOR_URL = "https://kujo.machikado-sodan.com/ab/UOdflLeNhdFFhGcHgA";

const TITLE = "街角お庭相談所の料金・対応エリア｜剪定1本3,000円〜・草刈り355円/㎡〜と1都3県を公式で確認｜お庭のミカタ";
const DESC =
  "街角お庭相談所の料金（剪定1本3,000円〜、草刈り・草むしり・除草は税抜355円/㎡〜、防草シート・砂利敷き・人工芝の単価）、対応エリア（東京都・神奈川県・千葉県・埼玉県）、受付時間、依頼の流れを公式ページで確認しました。";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE}${PATH}`, type: "article", images: ["/images/kv-top.jpg"] },
};

const info: { k: string; v: string }[] = [
  { k: "サービス名", v: "街角お庭相談所（剪定・伐採・草刈り・芝生などのお庭のお手入れ）" },
  { k: "運営会社・所在地", v: "トラベルブック株式会社（代表取締役 長田 龍、東京都中央区東日本橋2-24-9 LIT 5階）。公式ページの申込フォームにある「利用規約」と、その運営者情報のページの記載（下記「運営会社について」参照）" },
  { k: "受付", v: "電話 0120-62-9603（無料相談 8:00〜21:00）。Web相談は24時間365日受付" },
  { k: "対応エリア", v: "東京都・神奈川県・千葉県・埼玉県（公式ページの対応エリア欄。見出しには「関東全域に拡大!!」とあります）" },
  { k: "相談できる作業", v: "剪定・伐採・草刈り・芝刈り・消毒・植栽・芝張り、防草シート、砂利敷き、人工芝敷きなど" },
  { k: "料金", v: "剪定1本3,000円〜（税の表記なし）。草刈り・草むしり・除草は税抜355円/㎡〜。料金は「出張費＋作業費＋諸経費」の全部込みと表示" },
  { k: "相談・見積もり", v: "相談・現地調査・見積もりは無料。見積もり後のキャンセルも可能（無料）" },
  { k: "出張費", v: "対応エリア内は無料。エリア外は出張費がかかる場合があり、事前に知らせるとしています（よくある質問）" },
  { k: "到着の目安", v: "最短60分で現地調査に駆けつけ" },
  { k: "保険", v: "請負賠償責任保険に加入（「作業中にお家に傷がついた」などに備えるため）" },
  { k: "作業日", v: "朝8時頃から開始可能。土日・祝日も作業。雨天は原則延期（支障のない小雨は行う場合あり）" },
];

const prices: [string, string, string][] = [
  ["剪定", "1本 3,000円〜", "税の表記なし。庭木1本から対応"],
  ["草刈り（草刈り・草むしり・除草）", "税抜 355円/㎡〜", ""],
  ["防草シート", "税抜 1,000〜3,000円/㎡〜", "地面の状況によって変動"],
  ["強力防草シート", "税抜 1,500〜3,500円/㎡〜", "地面の状況によって変動"],
  ["砂利下シート", "税抜 1,000〜2,500円/㎡〜", "地面の状況によって変動"],
  ["人工芝敷き", "税抜 1,000〜4,000円/㎡〜", "芝の種類・施工量によって変動"],
  ["砂利敷き（普通砂利）", "税抜 3,000円/㎡〜", "種類・施工量によって変動"],
  ["砂利敷き（化粧砂利）", "税抜 4,000円/㎡〜", "種類・施工量によって変動"],
  ["砂利敷き（防犯砂利）", "税抜 5,000円/㎡〜", "種類・施工量によって変動"],
];

const faqs = [
  {
    q: "街角お庭相談所の料金はいくらですか？",
    a: "公式ページでは、剪定が1本3,000円〜（税の表記なし）、草刈り・草むしり・除草が税抜355円/㎡〜です。防草シートは税抜1,000〜3,000円/㎡〜、砂利敷きは普通砂利で税抜3,000円/㎡〜など、作業ごとの単価が載っています。料金は出張費・作業費・諸経費の全部込みと表示されています。総額は無料の現地調査・見積もりで確認してください（2026年12月22日確認）。",
  },
  {
    q: "見積もりより高くなることはありますか？",
    a: "公式ページのよくある質問では、追加の要望や変更がなければ見積もりより高くなることはなく、金額が変わる場合は作業前に伝えると回答しています。作業後のごみの撤去・処分も行い、その費用は事前に見積もりで伝えるとしています。",
  },
  {
    q: "どこまで来てくれますか？",
    a: "公式ページの対応エリア欄には、東京都・神奈川県・千葉県・埼玉県の1都3県が載っています。対応エリア外の場合は出張費がかかることがあり、事前に知らせるとしています（2026年12月22日確認）。",
  },
  {
    q: "家にいなくても見積もりしてもらえますか？",
    a: "公式ページのよくある質問では、不在でも庭を見て見積もりできると回答しています。",
  },
];

const toc: [string, string][] = [
  ["about", "街角お庭相談所とは"],
  ["info", "基本情報（公式で確認できた内容）"],
  ["price", "料金"],
  ["flow", "依頼の流れ"],
  ["fit", "向いている人・依頼前の確認"],
  ["reviews", "口コミ・評判を調べるときは"],
  ["faq", "よくある質問"],
  ["summary", "まとめ"],
];

function Cta({ label, variant = "button" }: { label: string; variant?: "button" | "inline" }) {
  if (variant === "inline") {
    return <a href={OFFICIAL_URL} target="_blank" rel="nofollow sponsored noopener" className="text-[#2D7F3E] underline font-bold">{label}</a>;
  }
  return (
    <a href={OFFICIAL_URL} target="_blank" rel="nofollow sponsored noopener" className="inline-block rounded-lg bg-[#FF8C00] hover:bg-[#e67e00] px-6 py-3 font-bold text-white">
      {label} →
    </a>
  );
}

export default function MachikadoOniwaPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "街角お庭相談所の料金・対応エリアと依頼の流れ",
    description: DESC,
    image: `${SITE}/images/kv-top.jpg`,
    datePublished: PUBLISHED_ISO,
    dateModified: UPDATED_ISO,
    author: { "@type": "Organization", name: "お庭のミカタ編集部", url: SITE },
    publisher: { "@type": "Organization", name: "お庭のミカタ", url: SITE },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}${PATH}` },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "お庭のミカタ", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "業者の料金・対応", item: `${SITE}/agents/` },
      { "@type": "ListItem", position: 3, name: `${NAME}の料金・対応エリア`, item: `${SITE}${PATH}` },
    ],
  };
  const h2 = "text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 mb-5";
  const p = "leading-loose mb-4 text-[#4a5443]";
  const note = "text-sm text-[#6b7563] mt-3";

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
            <li className="text-[#33402f]">{NAME}の料金・対応エリア</li>
          </ol>
        </nav>

        <header className="border-y border-[#d6e4d0] bg-[#f6faf3] mt-4">
          <div className="mx-auto max-w-4xl px-4 py-10 md:py-14">
            <p className="text-sm tracking-widest text-[#2D7F3E] font-bold mb-3">業者の料金・対応</p>
            <h1 className="font-bold text-2xl md:text-4xl leading-relaxed mb-4">
              街角お庭相談所の料金・対応エリア・口コミは？
              <br className="hidden md:block" />
              剪定・草刈り・防草シートの単価を公式で確認
            </h1>
            <p className="mb-5 rounded border border-[#9aa394] bg-white px-4 py-2 text-sm font-bold text-[#4a5443]">
              【PR】本ページは街角お庭相談所の紹介を含みます（広告・提携申請中）。
            </p>
            <p className="leading-relaxed text-[#4a5443] max-w-2xl">
              街角お庭相談所は、剪定・伐採・草刈り・芝生などのお庭のお手入れを電話とWebで受け付けるサービスです。公式ページでは、剪定1本3,000円〜、草刈り・草むしり・除草が税抜355円/㎡〜、相談・現地調査・見積もり無料、対応エリアを東京都・神奈川県・千葉県・埼玉県と案内しています（公式ページ・{UPDATED}確認）。運営会社は、申込フォームの「利用規約」のリンク先にトラベルブック株式会社と書かれています。
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["剪定 1本3,000円〜", "草刈り 税抜355円/㎡〜", "対応 東京・神奈川・千葉・埼玉", "相談・現地調査・見積もり無料"].map((b) => (
                <span key={b} className="inline-flex items-center rounded border border-[#d6e4d0] bg-white px-3 py-1.5 text-sm font-bold">{b}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-center sm:items-start gap-3">
              <Cta label="街角お庭相談所の公式サイトを見る" />
              <p className="text-sm">テキストリンク：<Cta variant="inline" label="街角お庭相談所（公式）" /></p>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
          <p className="text-sm text-[#6b7563] mb-8">最終更新日：{UPDATED}　／　お庭のミカタ編集部</p>

          <nav aria-label="目次" className="mb-12 rounded-2xl border border-[#d6e4d0] bg-[#f6faf3] p-6">
            <p className="font-bold mb-4">この記事の目次</p>
            <ol className="space-y-2 text-sm md:text-base">
              {toc.map(([id, label], i) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-[#2D7F3E] hover:underline">
                    <span className="text-[#FF8C00] font-bold mr-2">{String(i + 1).padStart(2, "0")}</span>{label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <section id="about" className="scroll-mt-20 mb-14">
            <h2 className={h2}>街角お庭相談所とは</h2>
            <p className={p}>
              街角お庭相談所は「お庭のお手入れ 最短60分で駆けつけ！」を掲げるサービスです。公式ページでは、庭木1本からの剪定に対応し、空き家や荒れた庭、枝が伸びて近所から苦情が出ている庭なども相談できると説明しています。Web相談は24時間365日受け付けています（{UPDATED}確認）。
            </p>
            <p className={p}>
              公式ページには、作業時に「タバコは吸わない」「お茶・お食事は無用」「トイレはお借りしない」という3つの約束と、請負賠償責任保険に加入していることも書かれています。
            </p>
            <div className="mt-6 rounded-2xl border-2 border-[#FFB347] bg-[#fff8ee] p-5" id="company">
              <p className="font-bold mb-2">運営会社について</p>
              <p className="leading-loose text-[#4a5443] text-sm">
                お庭の公式ページ（lp.machikado-sodan.com）の本文と画像には、運営会社名が書かれていません。ただし、ページ下の申込フォームにある「利用規約」のリンク先（kujo.machikado-sodan.com）には、専門業者紹介サービス「街角相談所」を提供する会社として「トラベルブック株式会社」と書かれています（令和5年5月1日制定）。同じサイトの「運営者情報」には、トラベルブック株式会社・代表取締役 長田 龍・東京都中央区東日本橋2-24-9 LIT 5階が載っています（運営者情報の見出しは「街角害獣駆除相談所」で、同じ会社が複数の「街角」サービスを扱っている形です）。利用規約が「専門業者紹介サービス」としているとおり、実際に作業する事業者は別の場合があるため、作業する事業者名は依頼の前に電話で確かめてください（{UPDATED}確認）。
              </p>
            </div>
          </section>

          <section id="info" className="scroll-mt-20 mb-14">
            <h2 className={h2}>基本情報（公式で確認できた内容）</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-[#d6e4d0]">
                <tbody>
                  {info.map((r) => (
                    <tr key={r.k} className="border-b border-[#d6e4d0] last:border-0">
                      <th className="bg-[#f6faf3] text-left align-top whitespace-nowrap px-4 py-3">{r.k}</th>
                      <td className="px-4 py-3 leading-relaxed text-[#4a5443]">{r.v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={note}>※ 出典：街角お庭相談所 公式ページ（{UPDATED}確認）。公式ページに記載のない項目は「確認できませんでした」としています。電話受付は「無料相談 8:00〜21:00」、対応エリア欄は「24時間 年中無休 即日対応可能」と、ページ内で表示が分かれています。</p>
          </section>

          <section id="price" className="scroll-mt-20 mb-14">
            <h2 className={h2}>料金</h2>
            <p className={p}>
              公式ページの「サービス料金一覧」は、料金を「出張費＋作業費＋諸経費」の全部込みと表示し、作業ごとに次の単価を載せています。どれも「〜」付きの目安で、地面の状況や種類・施工量によって変わります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-[#d6e4d0]">
                <thead><tr className="bg-[#e8f2e4]"><th className="text-left px-4 py-3">作業</th><th className="text-left px-4 py-3">公式の表示</th><th className="text-left px-4 py-3">補足</th></tr></thead>
                <tbody>
                  {prices.map(([a, b, c]) => (
                    <tr key={a} className="border-b border-[#d6e4d0] last:border-0">
                      <td className="px-4 py-3 font-medium">{a}</td>
                      <td className="px-4 py-3 font-bold text-[#c45f00] whitespace-nowrap">{b}</td>
                      <td className="px-4 py-3 text-[#6b7563]">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={note}>※ 出典：街角お庭相談所 公式ページ「サービス料金一覧」（{UPDATED}確認）。伐採の単価は載っていません。公式の作業事例（木の伐採・庭木高木伐採・庭木伐採と草刈り・庭木剪定）は作業時間（2〜8時間）だけで、金額の記載はありません。</p>
          </section>

          <section id="flow" className="scroll-mt-20 mb-14">
            <h2 className={h2}>依頼の流れ</h2>
            <ol className="space-y-3 text-[#4a5443] leading-relaxed">
              <li className="flex gap-3"><span className="font-bold text-[#FF8C00]">1.</span>無料相談（24時間365日受付）。都合に合わせて訪問日時を決める</li>
              <li className="flex gap-3"><span className="font-bold text-[#FF8C00]">2.</span>専門スタッフが現地で状況を確認し、見積もりを作る</li>
              <li className="flex gap-3"><span className="font-bold text-[#FF8C00]">3.</span>見積もりと作業内容に納得したら契約し、都合の良い日に作業する</li>
              <li className="flex gap-3"><span className="font-bold text-[#FF8C00]">4.</span>作業完了後に状況を確認し、支払う</li>
            </ol>
            <p className={note}>※ 出典：街角お庭相談所 公式ページ「ご利用の流れ」（{UPDATED}確認）。支払方法は公式ページに記載がなく、確認できませんでした。</p>
          </section>

          <section id="fit" className="scroll-mt-20 mb-14">
            <h2 className={h2}>向いている人・依頼前の確認</h2>
            <ul className="space-y-2 text-[#4a5443] mb-4">
              <li className="flex gap-3"><span className="text-[#FF8C00] font-bold">●</span>東京都・神奈川県・千葉県・埼玉県に住んでいて、庭木1本から剪定を頼みたい方</li>
              <li className="flex gap-3"><span className="text-[#FF8C00] font-bold">●</span>草刈りに加えて、防草シート・砂利敷き・人工芝までまとめて相談したい方（㎡単価が公式に載っています）</li>
              <li className="flex gap-3"><span className="text-[#FF8C00] font-bold">●</span>空き家や、手入れができていない庭を片付けたい方</li>
            </ul>
            <p className={p}>依頼前には、次の点を確かめてください。</p>
            <ul className="list-disc pl-5 space-y-2 text-[#4a5443] leading-relaxed">
              <li>見積もりに、伐採した木や刈った草の撤去・処分費が入っているか（公式は「撤去費用は事前に見積もり」としています）</li>
              <li>実際に作業する事業者名（運営会社のトラベルブック株式会社は「専門業者紹介サービス」としており、公式ページに作業する事業者の名前はありません）</li>
              <li>支払方法（公式ページに記載がありません）と、伐採の料金（単価が載っていません）</li>
              <li>剪定の「1本3,000円〜」が、木の高さ・種類によってどう変わるか</li>
            </ul>
            <p className={note}>ほかの業者の料金・対応は<Link href="/agents/" className="text-[#2D7F3E] underline">業者の料金・対応まとめ</Link>で比べられます。</p>
          </section>

          <section id="reviews" className="scroll-mt-20 mb-14">
            <h2 className={h2}>口コミ・評判を調べるときは</h2>
            <div className="rounded-2xl bg-[#f6faf3] border border-[#d6e4d0] p-6 mb-4">
              <p className="text-[#4a5443] text-sm leading-relaxed">
                結論から言うと、件数や評点がまとまった第三者の口コミ評価は、当サイトでは見つけられていません（2026年12月15日の確認）。公式ページには「お客様の声」が3件掲載されていますが、業者自身が掲載しているものです。公式ページの「他社との比較」も、ページ内に「自社調査し作成しています」と注記されています。
              </p>
            </div>
            <h3 className="text-lg font-bold mb-3">公式ページの「お客様の声」（業者の掲載・原文）</h3>
            <ul className="list-disc pl-5 space-y-2 text-[#4a5443] leading-relaxed text-sm mb-3">
              <li>庭の木の伐採：「とてもスピーディーに対応して頂き、希望通りにスッキリして頂きました！」</li>
              <li>空き地の草刈り：「他の業者と比べて格安で迅速にご対応して頂きました。」</li>
              <li>防草シートと砂利敷き：「親切で丁寧でお薦めできます。」</li>
            </ul>
            <p className={note}>※ 出典：街角お庭相談所 公式ページ「お客様の声」（{UPDATED}確認）。地域・日付・評点の記載はありません。</p>
            <h3 className="text-lg font-bold mt-8 mb-3">公式ページの事実から見た良い点・気になる点</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border border-[#d6e4d0] p-5">
                <p className="font-bold mb-2">良い点</p>
                <ul className="list-disc pl-5 space-y-1.5 text-[#4a5443] leading-relaxed">
                  <li>剪定・草刈り・防草シート・砂利敷き・人工芝の単価が公式に載っている</li>
                  <li>相談・現地調査・見積もりが無料で、見積もり後のキャンセルも無料</li>
                  <li>不在でも庭を見て見積もりできる（よくある質問）</li>
                  <li>請負賠償責任保険に加入と表示</li>
                </ul>
              </div>
              <div className="rounded-xl border border-[#d6e4d0] p-5">
                <p className="font-bold mb-2">気になる点</p>
                <ul className="list-disc pl-5 space-y-1.5 text-[#4a5443] leading-relaxed">
                  <li>対応エリアは東京都・神奈川県・千葉県・埼玉県の1都3県だけ</li>
                  <li>伐採の単価が載っておらず、剪定の「1本3,000円〜」は税の表記がない</li>
                  <li>支払方法と、実際に作業する事業者の名前が公式ページにない</li>
                  <li>口コミは業者の掲載3件だけで、第三者の評価がまとまっていない</li>
                </ul>
              </div>
            </div>
            <p className={note}>※ 出典：街角お庭相談所 公式ページ（{UPDATED}確認）。同じ庭の手入れでも、全国対応や伐採の単価を載せているサービスがあります。<Link href="/agents/bassai-110ban/" className="text-[#2D7F3E] underline">伐採110番</Link>・<Link href="/agents/chikurin-rescue/" className="text-[#2D7F3E] underline">竹林レスキュー隊</Link>（竹の伐採）・<Link href="/agents/oniwa-master/" className="text-[#2D7F3E] underline">お庭マスター</Link>・<Link href="/agents/oniwa-110ban/" className="text-[#2D7F3E] underline">お庭110番</Link>の料金・対応もあわせて見られます。</p>
          </section>

          <section id="faq" className="scroll-mt-20 mb-14">
            <h2 className={h2}>よくある質問</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <div key={f.q} className="rounded-xl border border-[#d6e4d0] p-5">
                  <p className="font-bold mb-2">Q. {f.q}</p>
                  <p className="text-sm leading-relaxed text-[#4a5443]">A. {f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="my-10">
            <h2 className="text-xl font-bold mb-3">出典（{UPDATED}確認）</h2>
            <ul className="text-sm text-[#4a5443] space-y-1.5 list-disc pl-5">
              <li>街角お庭相談所 公式ページ（料金・対応エリア・ご利用の流れ・よくある質問）：<a href={OFFICIAL_URL} target="_blank" rel="noopener nofollow" className="underline break-all">{OFFICIAL_URL}</a></li>
              <li>街角相談所 利用規約（申込フォームのリンク先・提供会社名）：<a href={TERMS_URL} target="_blank" rel="noopener nofollow" className="underline break-all">{TERMS_URL}</a></li>
              <li>街角相談所 運営者情報（代表者・所在地）：<a href={OPERATOR_URL} target="_blank" rel="noopener nofollow" className="underline break-all">{OPERATOR_URL}</a></li>
            </ul>
          </section>

          <section id="summary" className="scroll-mt-20">
            <h2 className={h2}>まとめ</h2>
            <p className={p}>
              街角お庭相談所は、剪定・伐採・草刈りから防草シート・砂利敷き・人工芝までを、東京都・神奈川県・千葉県・埼玉県で受け付けるサービスです。剪定1本3,000円〜、草刈りは税抜355円/㎡〜と単価が公式に載っており、相談・現地調査・見積もりは無料です。運営会社は、申込フォームの利用規約と運営者情報にあるトラベルブック株式会社です。作業する事業者名を電話で確かめ、撤去・処分費を含めた総額の見積もりを見てから依頼してください。
            </p>
            <div className="rounded-2xl bg-[#2D7F3E] text-white p-6 text-center mt-2">
              <p className="font-bold text-lg mb-2">街角お庭相談所の料金・対応エリアを確認する</p>
              <p className="text-sm mb-4 opacity-90">料金一覧・対応エリア・よくある質問は公式サイトに掲載されています。</p>
              <Cta label="街角お庭相談所の公式サイトを見る" />
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
