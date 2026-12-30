import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kohauchiwakaede-sodatekata/";
const A = "text-[#2D7F3E] underline";
const SAGA = "https://www.pref.saga.lg.jp/kiji00319742/3_19742_up_5h3ltvxi.pdf";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "コハウチワカエデの育て方｜紅葉は10〜11月。剪定は落葉期の11〜2月、湿りぎみの日なたに植える｜お庭のミカタ",
  },
  description:
    "コハウチワカエデの育て方を、佐賀県「さがの樹（佐賀県産広葉樹）一覧表」と熊本市「公共施設樹木の維持管理ガイドライン」をもとに整理しました。花・実・紅葉の時期、剪定と施肥の時期、植える場所を並べています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "コハウチワカエデの育て方",
    description:
      "佐賀県の一覧表は、コハウチワカエデの植樹場所を湿りぎみの日なた、剪定を11〜2月、施肥を1〜2月と6月としています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { item: string; note: string; src: string }[] = [
  { item: "樹の種類", note: "落葉・小高木", src: "佐賀県" },
  { item: "花・実・紅葉", note: "花4〜6月（淡黄色）、果実6月、紅葉10〜11月", src: "佐賀県" },
  { item: "植樹場所", note: "湿りぎみの日なた", src: "佐賀県" },
  { item: "剪定", note: "11〜2月", src: "佐賀県" },
  { item: "施肥", note: "1〜2月、6月", src: "佐賀県" },
  { item: "葉・花・実の特徴", note: "葉は対生で、掌状に5〜11裂し、ふちに鋭い単鋸歯または重鋸歯。雌雄同株で、小さな花を15〜20個つける。果実は翼果で、翼はほぼ水平に開く", src: "佐賀県" },
  { item: "モミジ類の剪定（参考）", note: "剪定時期11〜12月。自然樹形を生かして枝抜き程度にとどめる", src: "熊本市" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">記載の内容</th>
          <th className="border px-2 py-2 text-left">資料</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.item}>
            <td className="border px-2 py-2">{r.item}</td>
            <td className="border px-2 py-2">{r.note}</td>
            <td className="border px-2 py-2">{r.src}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月29日に、佐賀県「さがの樹（佐賀県産広葉樹）一覧表」（PDF）のコハウチワカエデの行と、熊本市「公共施設樹木の維持管理ガイドライン」（PDF）の「熊本平野部の主要樹種の特徴」のモミジ類の行を開き、当サイトで並べました。熊本市の表はコハウチワカエデ単独ではなく「モミジ類」としての記載です。時期は地域によって前後します。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "kohauchiwakaede-sodatekata",
  published: "2026-11-29",
  updatedLabel: "2026年11月29日",
  h1: "コハウチワカエデの育て方｜紅葉は10〜11月。剪定は落葉期の11〜2月、湿りぎみの日なたに植える",
  breadcrumbLabel: "コハウチワカエデの育て方",
  tagChips: ["コハウチワカエデ", "カエデ", "紅葉", "落葉樹", "剪定時期"],
  ldHeadline: "コハウチワカエデの育て方｜紅葉は10〜11月。剪定は落葉期の11〜2月、湿りぎみの日なたに植える",
  ldDescription:
    "コハウチワカエデの花・実・紅葉の時期、剪定と施肥の時期、植える場所を、佐賀県と熊本市の公的資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        コハウチワカエデは、手のひらのように切れ込んだ葉が秋に色づくカエデの仲間です。佐賀県の「さがの樹」一覧表は、<Hl>落葉の小高木で、紅葉は10〜11月</Hl>とし、手入れの時期を<Hl>剪定11〜2月、施肥1〜2月と6月</Hl>、植樹場所を<Hl>湿りぎみの日なた</Hl>としています（出典：<a href={SAGA} className={A} target="_blank" rel="noopener noreferrer">佐賀県 さがの樹（佐賀県産広葉樹）一覧表（PDF）</a>、2026年11月29日確認）。
      </p>
      <p>
        本記事では、この一覧表の記載に、熊本市のガイドラインにある「モミジ類」の剪定の考え方を添えて、庭で育てるときの時期と場所を整理します。
      </p>
    </>
  ),
  conclusionTitle: "コハウチワカエデは、湿りぎみの日なたに植え、葉が落ちた11〜2月に剪定します。肥料は1〜2月と6月です。剪定は自然な樹形を生かし、込み合った枝を抜く程度にとどめます。",
  conclusionBody: (
    <>
      <p>2つの自治体の資料の記載を並べると、次のとおりです。</p>
      {table}
      <p className="mt-4">
        剪定の時期は、佐賀県のコハウチワカエデの行が11〜2月、熊本市のモミジ類の行が11〜12月です。熊本市の時期は佐賀県の範囲に収まるため、<Hl>落葉した後の冬の早い時期</Hl>に行うと、両方の資料に合います（当サイトの整理）。熊本市はモミジ類を<Hl>自然樹形を生かして枝抜き程度にとどめる</Hl>としています（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a>、2026年11月29日確認）。
      </p>
    </>
  ),
  basicsHeading: "コハウチワカエデを育てる前に知っておきたい4つの性質",
  basicsIntro: <p>以下は、佐賀県の一覧表に書かれている内容を整理したものです。</p>,
  basicsLabel: "性質",
  basics: [
    {
      title: "落葉の小高木",
      desc: "佐賀県の一覧表は落葉樹の小高木に分類しています。冬は葉を落とします。",
    },
    {
      title: "葉は掌状に5〜11裂する",
      desc: "葉は対生で、掌状に5〜11裂し、ふちに鋭い単鋸歯または重鋸歯があります。紅葉は10〜11月です。",
    },
    {
      title: "春に淡黄色の花、初夏に翼果",
      desc: "花は4〜6月（淡黄色）で、小さな花を15〜20個つけます。果実は6月で、翼がほぼ水平に開く翼果です。",
    },
    {
      title: "湿りぎみの日なたを好む",
      desc: "植樹場所は「湿りぎみの日なた」です。乾きやすい場所では、夏の水やりを考えておきます（当サイトの整理）。",
    },
  ],
  stepsHeading: "コハウチワカエデの1年の手入れ4つの手順",
  stepsIntro: <p>佐賀県の一覧表の手入れの時期と、熊本市のモミジ類の剪定の考え方にもとづく流れです。</p>,
  steps: [
    {
      title: "湿りぎみの日なたに植える",
      desc: "佐賀県の植樹場所の記載によります。水はけが悪すぎず、乾きすぎない場所を選びます（当サイトの整理）。",
    },
    {
      title: "1〜2月に肥料を与える",
      desc: "佐賀県の一覧表は施肥の時期を1〜2月と6月としています。冬の施肥が1回目です。",
    },
    {
      title: "6月にもう一度肥料を与える",
      desc: "2回目の施肥の時期です。果実（翼果）がつく時期でもあります。",
    },
    {
      title: "葉が落ちた11〜2月に枝抜き剪定をする",
      desc: "枯れ枝や込み合った枝を付け根から抜きます。熊本市はモミジ類を自然樹形を生かして枝抜き程度にとどめるとしています。",
    },
  ],
  ngHeading: "コハウチワカエデの手入れで避けたいこと",
  ngs: [
    {
      title: "葉が茂っている時期の剪定は避けます",
      desc: "佐賀県の剪定時期は11〜2月、熊本市のモミジ類は11〜12月です。",
    },
    {
      title: "太い枝を切り詰めて樹形を変えることは避けます",
      desc: "熊本市はモミジ類を自然樹形を生かして枝抜き程度にとどめるとしています。",
    },
    {
      title: "強く乾く場所に植えることは避けます",
      desc: "佐賀県の植樹場所は湿りぎみの日なたです。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      株が大きくなって脚立が必要な高さになった場合や、隣地・電線に枝が近づいた場合は、剪定業者に相談してください。「落葉期に、自然な樹形のまま込み合った枝を抜いてほしい」と伝えると、仕上がりの考え方を共有しやすくなります。
    </p>,
    <p key="2">
      カエデ類全体の手入れは<Link href="/momiji-kaede-teire/" className={A}>モミジ・カエデの手入れ</Link>、同じカエデの仲間は<Link href="/toukaede-sodatekata/" className={A}>トウカエデの育て方</Link>、業者ごとの料金の出し方は<Link href="/agents/" className={A}>庭業者の一覧・比較</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "コハウチワカエデの手入れを業者に相談する",
  ctaText: "高くなったコハウチワカエデの枝抜きや、庭木全体の冬の手入れは、業者に任せると安心です。",
  faqHeading: "コハウチワカエデの育て方でよくある質問",
  faqs: [
    {
      q: "コハウチワカエデの剪定はいつ行えばよいですか？",
      a: "佐賀県の一覧表は11〜2月としています。熊本市のガイドラインはモミジ類の剪定時期を11〜12月としています。葉が落ちた後に行います。",
    },
    {
      q: "紅葉はいつですか？",
      a: "佐賀県の一覧表は紅葉の時期を10〜11月としています。",
    },
    {
      q: "どんな場所に植えればよいですか？",
      a: "佐賀県の一覧表の植樹場所は「湿りぎみの日なた」です。",
    },
    {
      q: "肥料はいつ与えればよいですか？",
      a: "佐賀県の一覧表は施肥の時期を1〜2月と6月としています。",
    },
  ],
  related: [
    { href: "/momiji-hachiue/", label: "もみじの鉢植え", desc: "水やりの目安、剪定の時期、冬の根の守り方" },
    { href: "/momiji-koyo-shinai/", label: "もみじが紅葉しない原因", desc: "気温・日当たり・肥料・虫の見分け方" },
    { href: "/nishikigi-sentei/", label: "ニシキギの剪定", desc: "紅葉の後に飛び枝を整理する" },
    { href: "/momiji-kaede-teire/", label: "モミジ・カエデの手入れ", desc: "強剪定を避ける理由" },
    { href: "/toukaede-sodatekata/", label: "トウカエデの育て方", desc: "同じカエデの仲間" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種によって適期が違う理由" },
    { href: "/sentei-towa/", label: "剪定とは", desc: "枝抜き・切り詰め・切り返しの違い" },
    { href: "/momiji-uekae/", label: "モミジの植え替え", desc: "落葉期に行う時期と順番" },
  ],
};

export default function KohauchiwakaedeSodatekataPage() {
  return <KnowArticle data={data} />;
}
