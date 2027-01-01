import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/checkerberry-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "チェッカーベリーの育て方｜酸性の湿った土に植え、日陰の地面を低く覆う｜お庭のミカタ" },
  description: "チェッカーベリー（ヒメコウジ）の育て方を解説します。木もれ日や半日陰の、酸性で水はけのよい土に25〜35cm間隔で植えます。高さは10〜20cmほどで、秋に赤い実がつきます。実を食べられるか、増やし方も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "チェッカーベリーの育て方",
    description: "チェッカーベリーの植え場所、土、株の間隔、実の扱いを、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "checkerberry-sodatekata",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "チェッカーベリーの育て方｜日陰と酸性の土に植える間隔、実の扱い、増やし方",
  breadcrumbLabel: "チェッカーベリーの育て方",
  tagChips: ["チェッカーベリー", "ヒメコウジ", "常緑低木", "日陰", "酸性の土"],
  ldHeadline: "チェッカーベリーの育て方｜日陰と酸性の土に植える間隔、実の扱い、増やし方",
  ldDescription: "チェッカーベリーの植え場所、土、株の間隔、実の扱いを、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">チェッカーベリーは、<Hl>木もれ日の当たる場所や半日陰の、酸性の土</Hl>に植えます。ノースカロライナ州立大学は、湿り気があり水はけのよい土で最もよく育つとしています（出典：<a href="https://plants.ces.ncsu.edu/plants/gaultheria-procumbens/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Gaultheria procumbens」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">和名は<Hl>ヒメコウジ</Hl>です。秋につく赤い実について、新潟県都市緑花センターは、毒ではないが食べてもおいしいものではないようだと回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=397" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「チェッカーベリー」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "pH6.0未満の湿った土を用意し、25〜35cm間隔で植えて地面を覆います。",
  conclusionBody: (<><p className="mt-4">育てる条件をまとめました。</p>{table(["項目", "目安", "注意"], [["日当たり", "木もれ日〜半日陰", "濃い日陰にも耐える"], ["土", "酸性（pH6.0未満）", "有機物が多く、湿り気と水はけの両方がある"], ["株の間隔", "25〜35cm", "伸びる速さは遅い"], ["高さ", "10〜20cm", "横に広がって地面を覆う"], ["実", "9〜11月", "鳥も食べる"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://plants.ces.ncsu.edu/plants/gaultheria-procumbens/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Gaultheria procumbens」</a>（2026年12月31日確認）。花と実の時期は米国の資料によるため、日本では前後することがあります。</p></>),
  basicsHeading: "チェッカーベリーの性質",
  basicsIntro: <p>ツツジ科の常緑の低木で、カナダから米国東部の林に自生します。赤い実のついた鉢植えも観賞用に栽培されています。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "背が低い", desc: "高さは10〜20cm、1株の幅は15〜30cmほどです。" },
    { title: "葉に香りがある", desc: "つぶすとウインターグリーンの香りがします。秋には紫色を帯びます。" },
    { title: "花は夏", desc: "白から淡い桃色の、つぼ形の小さな花が6〜8月に咲きます。" },
    { title: "手間が少ない", desc: "大きな病害虫の問題はないとされています。アブラムシ、うどんこ病、葉の斑点がときどき出ます。" },
  ],
  stepsHeading: "チェッカーベリーを植える手順",
  stepsIntro: <p>庭の日陰を覆う使い方を前提にした手順です。</p>,
  steps: [
    { title: "日陰の場所を選ぶ", desc: "落葉樹の下や建物の北側など、強い日差しが続かない場所にします。" },
    { title: "土の酸度を確かめる", desc: "pH6.0未満が目安です。合わないときは、酸性の土を入れた鉢で育てます。" },
    { title: "有機物を混ぜる", desc: "腐葉土などを混ぜ、湿り気を保てる土にします。" },
    { title: "25〜35cm間隔で植える", desc: "ゆっくり広がるため、早く覆いたい場所は間隔を狭めます。" },
    { title: "根づくまで水を切らさない", desc: "植えた後は土の表面を見て与えます。水がたまる場所は避けます。" },
  ],
  ngHeading: "チェッカーベリーで避けたいこと",
  ngs: [
    { title: "石灰をまいた土に植えること", desc: "酸性の土を好むため、アルカリ性に傾いた土は合いません。" },
    { title: "すぐに一面が覆われると考えること", desc: "伸びる速さは「遅い」とされています。広がるまでは草取りが必要です。" },
    { title: "葉をお茶にして飲むこと", desc: "昔は葉がお茶に使われましたが、今は勧められていません。" },
    { title: "水がたまる場所に植えること", desc: "湿り気を好みますが、水はけも必要です。" },
  ],
  proHeading: "実の扱いと、増やし方",
  proParas: [
    <p key="0">実については、資料の書き方に差があります。新潟県都市緑花センターは<Hl>毒ではないが、おいしくはないようだ</Hl>と答え、観賞用の植物としています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=397" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「チェッカーベリー」</a>）。ノースカロライナ州立大学は、生のままや菓子、サラダで食べられると説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/gaultheria-procumbens/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Gaultheria procumbens」</a>）。店で売られている観賞用の鉢は、食用に育てたものとは限りません。<Hl>食べずに観賞する</Hl>使い方が無難です。</p>,
    <p key="1">増やすときは、根を切り分けて植えるか、種をまきます（出典：<a href="https://plants.ces.ncsu.edu/plants/gaultheria-procumbens/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Gaultheria procumbens」</a>）。広がった株の端を根ごと掘り上げると、日陰の別の場所へ移せます。</p>,
    <p key="2">冬も葉が残り、赤い実が目立つため、落葉樹の足元が寂しくなる庭に向いています。ほかの日陰向きの植物は<Link href="/hikage-niwa-shokusai/" className={A}>日陰の庭の植栽</Link>、草丈の低い植物は<Link href="/tamaryu-uekata/" className={A}>タマリュウの植え方</Link>で説明しています。酸性の土を好む低木には<Link href="/kalmia-sodatekata/" className={A}>カルミア</Link>や<Link href="/cranberry-sodatekata/" className={A}>クランベリー</Link>があります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=397" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「チェッカーベリー」</a></li>
        <li><a href="https://plants.ces.ncsu.edu/plants/gaultheria-procumbens/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Gaultheria procumbens」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "日陰の庭の植栽を業者に相談する",
  ctaText: "日の当たる時間、土の湿り具合、覆いたい広さを伝えます。土の入れ替えが必要かを聞いたうえで、見積もりを比較してご検討ください。",
  faqHeading: "チェッカーベリーの育て方でよくある質問",
  faqs: [
    { q: "チェッカーベリーは日陰で育ちますか？", a: "育ちます。木もれ日や半日陰が向き、濃い日陰にも耐えます。" },
    { q: "チェッカーベリーの実は食べられますか？", a: "毒ではないとされていますが、おいしくはないようだという回答があります。観賞用の鉢の実は食べないほうが無難です。" },
    { q: "チェッカーベリーはどのくらい大きくなりますか？", a: "高さ10〜20cmほどです。横に広がって地面を覆います。" },
    { q: "チェッカーベリーの土は何がよいですか？", a: "pH6.0未満の酸性で、有機物が多く、湿り気と水はけのある土です。" },
    { q: "チェッカーベリーはどう増やしますか？", a: "根を切り分けて植えるか、種をまきます。" },
  ],
  related: [
    { href: "/erica-sodatekata/", label: "エリカの育て方", desc: "花の直後の浅い剪定と夏越し" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "日当たり別の植物の選び方" },
    { href: "/tamaryu-uekata/", label: "タマリュウの植え方", desc: "地面を覆う植物の間隔" },
    { href: "/kalmia-sodatekata/", label: "カルミアの育て方", desc: "酸性の土と花後の剪定" },
    { href: "/cranberry-sodatekata/", label: "クランベリーの育て方", desc: "酸性の湿った土で育てる" },
    { href: "/groundcover-erabikata/", label: "グランドカバーの選び方", desc: "場所に合う植物の選び方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
