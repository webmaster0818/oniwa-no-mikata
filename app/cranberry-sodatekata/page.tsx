import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/cranberry-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "クランベリーの育て方｜酸性の湿った土で育て、夏の高温・多湿から根を守る｜お庭のミカタ" },
  description: "クランベリーの育て方を解説します。日当たりがよく、pH4.0〜5.2の酸性で湿り気のある土が向きます。暑さと乾燥に弱いため、夏の置き場所と水やり、実が赤くなる前に茶色く変わるときの見直し方を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "クランベリーの育て方",
    description: "クランベリーの土、置き場所、水やり、実の変色の原因を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "cranberry-sodatekata",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "クランベリーの育て方｜土の酸度と水やり、夏の暑さ対策、実が変色する原因",
  breadcrumbLabel: "クランベリーの育て方",
  tagChips: ["クランベリー", "常緑低木", "酸性の土", "鉢植え", "暑さに弱い"],
  ldHeadline: "クランベリーの育て方｜土の酸度と水やり、夏の暑さ対策、実が変色する原因",
  ldDescription: "クランベリーの土、置き場所、水やり、実の変色の原因を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">クランベリーは、<Hl>酸性で湿り気があり、水はけもよい土</Hl>に植え、日なたで育てます。ノースカロライナ州立大学は、土のpHを4.0〜5.2とし、暑さと乾燥には耐えないと説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/vaccinium-macrocarpon/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Vaccinium macrocarpon」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">鉢植えの実が赤く熟す前に黄褐色になったという相談に、新潟県都市緑花センターは、<Hl>高温・多湿で根が傷んだ</Hl>ことが原因と考えられると回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=204" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「クランベリー」</a>、同日確認）。日本では、夏に根を傷めない管理が要になります。</p>
  </>),
  conclusionTitle: "酸性の湿った土と日なたを用意し、夏は鉢の温度を上げないようにします。",
  conclusionBody: (<><p className="mt-4">育てる条件をまとめました。</p>{table(["項目", "目安", "注意"], [["土の酸度", "pH4.0〜5.2", "一般の草花用の土と分けて用意する"], ["土の質", "有機物が多く、湿り気と水はけの両方がある", "一時的に水につかる程度なら耐える"], ["日当たり", "1日6時間以上の直射日光", "半日陰でも育つ"], ["夏", "暑さと乾燥を避ける", "鉢の置き場所と水切れを確かめる"]])}<p className="text-xs mt-2 text-gray-600">出典：土と日当たり、暑さへの弱さは<a href="https://plants.ces.ncsu.edu/plants/vaccinium-macrocarpon/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Vaccinium macrocarpon」</a>（2026年12月31日確認）。米国の資料のため、夏の置き場所は当サイトが日本の庭に合わせてまとめたものです。</p></>),
  basicsHeading: "クランベリーの性質",
  basicsIntro: <p>ツツジ科の常緑の低木で、北アメリカ北東部の湿地に自生します。横に広がるため、地面を覆う植物としても使われます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "背が低く横に広がる", desc: "高さは30〜90cm、幅は45〜70cmほどです。地下茎で広がります。" },
    { title: "花は初夏", desc: "米国の資料では5〜7月に咲きます。白い花びらが反り返り、中心が突き出た小さな花です。" },
    { title: "実は1cmあまり", desc: "直径約1.3cmの丸く赤い実です。米国の資料では8〜11月に熟します。" },
    { title: "葉の色が変わる", desc: "葉は春に銅色、夏に緑になり、秋は銅色から紫色に変わります。冬も落葉しません。" },
  ],
  stepsHeading: "クランベリーを鉢で育てる手順",
  stepsIntro: <p>土の酸度と湿り気を保ちやすいよう、鉢植えを前提にした手順です。</p>,
  steps: [
    { title: "酸性の土を用意する", desc: "pH4.0〜5.2を目安に、有機物の多い土を選びます。袋のpH表示を確かめます。" },
    { title: "日当たりのよい場所に置く", desc: "日が6時間以上当たる場所が目安です。" },
    { title: "土を乾かさない", desc: "乾燥に弱いため、土の表面の湿り気を見て水を与えます。" },
    { title: "夏は鉢の熱を避ける", desc: "照り返しの強い床に直接置かず、風の通る場所へ移します。" },
    { title: "実の色と根の状態を見る", desc: "実が赤くならずに茶色くなったら、根の傷みを疑います。" },
  ],
  ngHeading: "クランベリーで避けたいこと",
  ngs: [
    { title: "夏に暑い場所へ置いたままにすること", desc: "新潟県都市緑花センターは、高温と多湿で根が傷むと実の色に影響が出ると見ています。" },
    { title: "何度も植え替えること", desc: "地下茎で広がる性質があり、移植は難しいとされています。植える場所を先に決めます。" },
    { title: "土を乾かすこと", desc: "もともと湿地の植物です。水切れが続くと株が弱ります。" },
    { title: "酸度を確かめずに庭へ植えること", desc: "適した酸度の範囲が狭い植物です。庭の土に合わないときは鉢で育てます。" },
  ],
  proHeading: "実が茶色くなるときの見方と、庭植えの判断",
  proParas: [
    <p key="0">新潟県都市緑花センターへの相談は、<Hl>葉は元気で新芽も伸びているのに、実だけが黄褐色に変わった</Hl>というものでした。回答は、日本の高山に生えるコケモモでも、根が傷んだときに似た症状が見られることを挙げています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=204" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「クランベリー」</a>）。葉が元気でも、鉢の中の温度と水のたまり具合を確かめます。</p>,
    <p key="1">庭植えにするなら、<Hl>夏に涼しく、湿り気の続く場所</Hl>があるかが判断の分かれ目です。ノースカロライナ州立大学は、州内で育てやすい地域に山地だけを挙げ、手入れの手間を「高い」としています（出典：<a href="https://plants.ces.ncsu.edu/plants/vaccinium-macrocarpon/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Vaccinium macrocarpon」</a>）。暑い地域では、移動できる鉢植えのほうが管理しやすくなります。</p>,
    <p key="2">米国の産地では、熟した実が水に浮く性質を利用し、畑に水を張って収穫することがあります（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/plants-thanksgiving-table-truths-revealed" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Plants on the Thanksgiving Table」</a>）。家庭では、色づいた実を手で摘みます。実のなる低木を比べたいときは、<Link href="/haskap-sodatekata/" className={A}>ハスカップの育て方</Link>や<Link href="/blackberry-sentei/" className={A}>ブラックベリーの剪定</Link>もご覧ください。酸性の土を好む花木には<Link href="/kalmia-sodatekata/" className={A}>カルミア</Link>があります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=204" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「クランベリー」</a>（8月下旬受付の回答。鉢植えの相談）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/vaccinium-macrocarpon/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Vaccinium macrocarpon」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/plants-thanksgiving-table-truths-revealed" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Plants on the Thanksgiving Table」</a>（英語。米国での栽培と収穫の説明）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "実のなる低木の植え場所を業者に相談する",
  ctaText: "庭の日当たり、夏の暑さ、水はけの様子を伝えます。土の入れ替えが必要かを聞いたうえで、見積もりを比較してご検討ください。",
  faqHeading: "クランベリーの育て方でよくある質問",
  faqs: [
    { q: "クランベリーはどんな土で育ちますか？", a: "pH4.0〜5.2の酸性で、有機物が多く、湿り気と水はけの両方がある土です。" },
    { q: "クランベリーは暑さに強いですか？", a: "弱い植物です。暑さと乾燥には耐えないとされています。夏は鉢の置き場所を見直します。" },
    { q: "実が赤くならずに茶色くなりました。", a: "高温と多湿で根が傷んだことが考えられます。鉢の中に熱と水がたまっていないかを確かめます。" },
    { q: "クランベリーはどのくらい大きくなりますか？", a: "高さ30〜90cm、幅45〜70cmほどです。横に広がって育ちます。" },
    { q: "植え替えはできますか？", a: "移植は難しいとされています。最初に植える場所をよく選びます。" },
  ],
  related: [
    { href: "/checkerberry-sodatekata/", label: "チェッカーベリーの育て方", desc: "酸性の土と日陰に向く、背の低い常緑の低木" },
    { href: "/haskap-sodatekata/", label: "ハスカップの育て方", desc: "2〜3系統を混ぜて植える" },
    { href: "/blackberry-sentei/", label: "ブラックベリーの剪定", desc: "収穫後・夏・早春に切る枝" },
    { href: "/raspberry-sodatekata/", label: "ラズベリーの育て方", desc: "収穫の季節で変わる冬の切り方" },
    { href: "/kalmia-sodatekata/", label: "カルミアの育て方", desc: "酸性の土と花後の剪定" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れ", desc: "実がならないときの見方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
