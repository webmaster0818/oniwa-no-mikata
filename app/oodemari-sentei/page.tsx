import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/oodemari-sentei/";
const A = "text-[#2D7F3E] underline";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const SETAGAYA = "https://www.city.setagaya.lg.jp/documents/4728/29589_6.pdf";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=98";

export const metadata: Metadata = {
  title: { absolute: "オオデマリの剪定｜時期は花が終わった直後の6〜7月。秋から春に切ると花芽を落とす｜お庭のミカタ" },
  description: "オオデマリの剪定時期（花が終わった直後の6〜7月）、秋から春に切ると花が咲かない理由、鉢植えで葉が落ちるときの原因を、熊本市の公共施設樹木の維持管理ガイドライン・世田谷区の掲載樹種特性表・新潟県都市緑花センターの回答をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "オオデマリの剪定",
    description: "オオデマリの剪定は、花が終わった直後の6〜7月に行います。秋から春に切ると花芽を落とします。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const table = (head: string[], rows: string[][]) => (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          {head.map((h) => (
            <th key={h} className="border px-2 py-2 text-left">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const data: KnowArticleData = {
  slug: "oodemari-sentei",
  published: "2026-12-22",
  updatedLabel: "2026年12月22日",
  h1: "オオデマリの剪定｜花が終わった直後の6〜7月に。秋から春の剪定は花芽を落とす",
  breadcrumbLabel: "オオデマリの剪定",
  tagChips: ["オオデマリ", "スイカズラ科", "落葉低木", "花木", "株立ち"],
  ldHeadline: "オオデマリの剪定｜花が終わった直後の6〜7月に。秋から春の剪定は花芽を落とす",
  ldDescription: "オオデマリの剪定は、花が終わった直後の6〜7月に行います。秋から春に切ると花芽を落とします。",
  lead: (<>
    <p className="mb-4">オオデマリの剪定は、<Hl>花が終わった直後の6〜7月</Hl>に行います。熊本市のガイドラインは、<Hl>秋から春にかけて剪定すると花芽を落とし、花が咲かない</Hl>ため、花の終わった直後に行うとしています（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（令和5年8月）</a>、2026年12月22日確認）。</p>
    <p className="mb-4">冬の落葉期は枝の様子が見やすい時期ですが、同じガイドラインの記載のとおり、この時期に枝を切ると翌年の花芽を落とします。冬に切る枝は、枯れた枝など最小限にとどめます。</p>
  </>),
  conclusionTitle: "樹形を整える剪定は花後すぐに済ませ、秋以降は枝を切り詰めません。",
  conclusionBody: (<><p className="mt-4">公的な資料に載っているオオデマリの時期と性質は、次のとおりです。</p><>{table(["項目", "時期・内容", "出典"], [["開花（鑑賞時期）", "5〜6月", "世田谷区 特性表"], ["剪定時期", "6〜7月（花の終わった直後）", "熊本市ガイドライン"], ["避ける時期", "秋から春（花芽を落とす）", "熊本市ガイドライン"], ["移植のしやすさ", "◎（移植がしやすく活着がよい）", "世田谷区 特性表"], ["日照", "○（中間・半日影）", "世田谷区 特性表"]])}<p className="text-xs mt-2 text-gray-600">出典：熊本市 公共施設樹木の維持管理ガイドライン「熊本平野部の主要樹種の特徴」、世田谷区 掲載樹種特性表（いずれも2026年12月22日確認）。記号の意味は世田谷区の特性表の見方によります。</p></></>),
  basicsHeading: "オオデマリの性質",
  basicsIntro: (<><p>世田谷区の特性表と熊本市のガイドラインに載っている性質です。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "スイカズラ科の落葉低木", desc: "世田谷区の特性表では、スイカズラ科・落葉低木に分類されています。バラ科のコデマリとは別の植物です。" },
    { title: "白い花がアジサイに似る", desc: "特性表の参考事項に「花は白色でアジサイに似る」とあります。" },
    { title: "株立ちになりやすい", desc: "熊本市のガイドラインでも樹形は株立ちです。株元から出る幹を整理しながら育てます。" },
    { title: "移植しやすい", desc: "特性表の移植難易は「◎（移植がしやすく活着がよい）」です。" },
  ],
  stepsHeading: "花後にオオデマリを剪定する手順",
  stepsIntro: <p>花が終わったら、なるべく早く作業します。</p>,
  steps: [
    { title: "花がらを取る", desc: "咲き終わった花を取り除きます。" },
    { title: "伸びすぎた枝を切り戻す", desc: "株の外へ大きく飛び出した枝を、残したい高さの分かれ目で切ります。" },
    { title: "混み合った幹と枯れ枝を抜く", desc: "株立ちの中で古い幹や枯れた枝を株元で切り、風が通るようにします。" },
    { title: "作業は7月までに終える", desc: "熊本市のガイドラインの剪定時期は6〜7月です。秋以降は枝を切り詰めません。" },
  ],
  ngHeading: "オオデマリの手入れで避けたいこと",
  ngs: [
    { title: "秋から春に枝を切り詰めること", desc: "花芽を落とし、翌年の花が咲かなくなります。" },
    { title: "鉢を受け皿に置いたままにすること", desc: "7月下旬に鉢植えの株が落葉した例への回答で、鉢皿の上に置いたための根腐れとされています。" },
    { title: "夏の乾燥を放置すること", desc: "花後に葉がほとんど落ちた鉢植えの例への回答で、高温期の乾燥が原因とされています。枯れることはないものの株が弱るため、夏は乾燥に注意し、鉢は大きめのものを使います（出典：植物Q&A オオデマリ）。" },
  ],
  proHeading: "コデマリとの違いと、関連する手入れ",
  proParas: [
    <p key="0">名前の似たコデマリは、熊本市のガイドラインで剪定時期が5〜6月、世田谷区の特性表ではバラ科とされています。オオデマリとは科が違い、剪定の時期も少しずれます。コデマリの手入れは<Link href="/kodemari-sentei/" className={A}>コデマリの剪定</Link>で解説しています。</p>,
    <p key="1">花の形が似たアジサイの剪定は<Link href="/ajisai-sentei-kanri/" className={A}>アジサイの剪定と管理</Link>、花木全般の考え方は<Link href="/kaboku-kaika-teire/" className={A}>花木の開花を良くする手入れ</Link>で確認できます（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A オオデマリ</a>、<a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 掲載樹種特性表</a>、2026年12月22日確認）。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月22日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 都市建設局 みどり公園課「公共施設樹木の維持管理ガイドライン」（令和5年8月）</a></li>
<li><a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 掲載樹種特性表（樹木）</a></li>
<li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A オオデマリ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "花木の剪定を業者に相談する",
  ctaText: "花芽を残す剪定は、時期と切る位置で仕上がりが変わります。花後の時期に合わせて依頼できるか、写真を用意して見積もりを比較してご検討ください。",
  faqHeading: "オオデマリの剪定でよくある質問",
  faqs: [
    { q: "オオデマリの剪定時期はいつですか？", a: "花が終わった直後の6〜7月です。熊本市のガイドラインに記載があります。" },
    { q: "冬にオオデマリを剪定してもよいですか？", a: "枝を切り詰めることは避けます。秋から春にかけて剪定すると花芽を落とし、花が咲かないとされています。" },
    { q: "鉢植えのオオデマリの葉が夏に落ちました。", a: "高温期の乾燥や、鉢皿に置いたことによる根腐れが原因とされた例があります。水の管理と置き方を見直し、鉢は大きめのものを使います。" },
    { q: "オオデマリとコデマリは同じ仲間ですか？", a: "違います。世田谷区の特性表では、オオデマリはスイカズラ科、コデマリはバラ科です。" },
  ],
  related: [
    { href: "/viburnum-snowball-sentei/", label: "ビバーナム・スノーボールの剪定", desc: "花の直後に切り、古い幹を更新する" },
    { href: "/kodemari-sentei/", label: "コデマリの剪定", desc: "名前の似たバラ科の花木" },
    { href: "/ajisai-sentei-kanri/", label: "アジサイの剪定と管理", desc: "花の形が似た低木" },
    { href: "/kaboku-kaika-teire/", label: "花木の開花を良くする手入れ", desc: "花が咲かない原因と剪定" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種ごとの時期の考え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
