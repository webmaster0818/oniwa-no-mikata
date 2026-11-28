import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/komurasaki-sodatekata/";
const A = "text-[#2D7F3E] underline";
const SAGA = "https://www.pref.saga.lg.jp/kiji00319742/3_19742_up_5h3ltvxi.pdf";
const SETAGAYA_6 = "https://www.city.setagaya.lg.jp/documents/4728/29589_6.pdf";
const SETAGAYA_12 = "https://www.city.setagaya.lg.jp/documents/4728/29589_12.txt";

export const metadata: Metadata = {
  title: {
    absolute: "コムラサキ（コムラサキシキブ）の育て方｜実は9〜11月、剪定と施肥は冬。日なた〜半日陰で育つ低木｜お庭のミカタ",
  },
  description:
    "コムラサキ（コムラサキシキブ）の育て方を、佐賀県「さがの樹（佐賀県産広葉樹）一覧表」と世田谷区の植栽ガイドブックの樹木一覧をもとに整理しました。花と実の時期、剪定・施肥・植え付けの時期、置き場所を並べています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "コムラサキ（コムラサキシキブ）の育て方",
    description:
      "佐賀県の一覧表は、コムラサキの剪定を12〜2月、施肥を1〜2月、植樹場所を半日陰としています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { item: string; saga: string; setagaya: string }[] = [
  { item: "樹の種類", saga: "落葉・低木", setagaya: "落葉・低木（科名はクマツヅラ科と記載）" },
  { item: "花", saga: "6〜7月（紫色）。葉のわきから伸びた花軸に淡い紅紫の小花が10〜20輪集まって咲く", setagaya: "花は淡紅色" },
  { item: "実", saga: "9〜11月。直径3mmほどの核果が多数密集する", setagaya: "鑑賞時期は実で11月。実は紫色、白色種もある" },
  { item: "剪定・手入れ", saga: "剪定 12〜2月", setagaya: "手入時期 11〜3月" },
  { item: "施肥", saga: "1〜2月", setagaya: "記載なし" },
  { item: "植え付け（移植）", saga: "記載なし", setagaya: "2〜3月上旬・11〜12月。移植がしやすく活着がよい（◎）" },
  { item: "日当たり・土", saga: "植樹場所は半日陰", setagaya: "日照◎（日照を好む）、乾湿は中間、好む土壌は壌土" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">佐賀県（さがの樹 一覧表）</th>
          <th className="border px-2 py-2 text-left">世田谷区（樹木一覧）</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.item}>
            <td className="border px-2 py-2">{r.item}</td>
            <td className="border px-2 py-2">{r.saga}</td>
            <td className="border px-2 py-2">{r.setagaya}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月29日に、佐賀県「さがの樹（佐賀県産広葉樹）一覧表」（PDF）と、世田谷区「建築にともなう緑化のための植栽ガイドブック」の樹木一覧（PDF）を開き、コムラサキの行を当サイトで並べました。時期は地域によって前後します。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "komurasaki-sodatekata",
  published: "2026-11-29",
  updatedLabel: "2026年11月29日",
  h1: "コムラサキ（コムラサキシキブ）の育て方｜実は9〜11月、剪定と施肥は冬。日なた〜半日陰で育つ低木",
  breadcrumbLabel: "コムラサキの育て方",
  tagChips: ["コムラサキ", "コムラサキシキブ", "落葉低木", "実もの", "剪定時期"],
  ldHeadline: "コムラサキ（コムラサキシキブ）の育て方｜実は9〜11月、剪定と施肥は冬。日なた〜半日陰で育つ低木",
  ldDescription:
    "コムラサキ（コムラサキシキブ）の花と実の時期、剪定・施肥・植え付けの時期、置き場所を、佐賀県と世田谷区の公的資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        コムラサキは、秋に紫色の小さな実をたくさんつける落葉の低木で、コムラサキシキブとも呼ばれます。佐賀県の「さがの樹」一覧表は、<Hl>花は6〜7月（紫色）、果実は9〜11月で、直径3mmほどの実が多数密集する</Hl>とし、手入れの時期を<Hl>剪定12〜2月、施肥1〜2月</Hl>としています（出典：<a href={SAGA} className={A} target="_blank" rel="noopener noreferrer">佐賀県 さがの樹（佐賀県産広葉樹）一覧表（PDF）</a>、2026年11月29日確認）。
      </p>
      <p>
        世田谷区の植栽ガイドブックの樹木一覧では、<Hl>移植がしやすく活着がよい</Hl>樹種とされています。本記事では、2つの資料の記載を並べて、庭で育てるときの時期と置き場所を整理します。
      </p>
    </>
  ),
  conclusionTitle: "コムラサキは、実を見終えた冬（12〜2月）に剪定し、1〜2月に肥料を与えます。植え付けは2〜3月上旬か11〜12月が目安です。日なたから半日陰まで植えられますが、2つの資料で書き方が違うため、実つきを見ながら場所を選びます。",
  conclusionBody: (
    <>
      <p>2つの自治体の資料の記載を並べると、次のとおりです。</p>
      {table}
      <p className="mt-4">
        日当たりは、佐賀県が<Hl>植樹場所を半日陰</Hl>、世田谷区が<Hl>日照◎（日照を好む）</Hl>としていて、書き方が分かれています。一日中ほとんど日が当たらない場所を避け、日なたから半日陰の範囲で、実つきを見ながら場所を選ぶのが無難です（当サイトの整理）。剪定の時期は、佐賀県の12〜2月が世田谷区の手入時期11〜3月の中に収まります。
      </p>
    </>
  ),
  basicsHeading: "コムラサキを育てる前に知っておきたい4つの性質",
  basicsIntro: <p>以下は、各資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "性質",
  basics: [
    {
      title: "落葉の低木",
      desc: "佐賀県・世田谷区とも落葉の低木としています。冬は葉を落とします。",
    },
    {
      title: "小さな実が密集してつく",
      desc: "佐賀県は、果実は直径3mmほどだが多数が密集しているとしています。世田谷区は実は紫色で、白色種もあるとしています。",
    },
    {
      title: "花は初夏に咲く",
      desc: "佐賀県は花を6〜7月（紫色）とし、淡い紅紫の小花が10〜20輪集まって咲くとしています。世田谷区は花を淡紅色としています。",
    },
    {
      title: "移植しやすい",
      desc: "世田谷区の一覧の移植難易は◎（移植がしやすく活着がよい）で、移植時期は2〜3月上旬・11〜12月です。",
    },
  ],
  stepsHeading: "コムラサキの1年の手入れ4つの手順",
  stepsIntro: <p>佐賀県の一覧表の手入れの時期と、世田谷区の維持・管理の剪定の方法にもとづく流れです。</p>,
  steps: [
    {
      title: "植え付けは2〜3月上旬か11〜12月",
      desc: "世田谷区の一覧の移植時期によります。好む土壌は壌土、乾湿は中間です。",
    },
    {
      title: "1〜2月に肥料を与える",
      desc: "佐賀県の一覧表は施肥の時期を1〜2月としています。",
    },
    {
      title: "実を見終えた12〜2月に剪定する",
      desc: "佐賀県は剪定を12〜2月としています。枯れ枝・折れ枝・病気の枝を先に切り、込み合った枝は付け根から抜きます（世田谷区の維持・管理の「枝抜き剪定」）。",
    },
    {
      title: "6〜7月の花から9〜11月の実までは見守る",
      desc: "花は6〜7月、実は9〜11月です（佐賀県）。この間に強く切ると、花や実を一緒に落とします（当サイトの整理）。",
    },
  ],
  ngHeading: "コムラサキの手入れで避けたいこと",
  ngs: [
    {
      title: "花から実の時期の強い剪定は避けます",
      desc: "佐賀県は剪定を12〜2月としています。6〜11月は花と実の時期にあたります。",
    },
    {
      title: "実がついた秋に植え替えることは避けます",
      desc: "世田谷区の移植時期は2〜3月上旬・11〜12月です。実を楽しむ9〜11月の途中は避け、落葉期に回します（当サイトの整理）。",
    },
    {
      title: "ムラサキシキブと同じ大きさになると考えないようにします",
      desc: "ムラサキシキブは別の木です。大きさや樹形は、植える前に苗の品種名で確かめます（当サイトの注意）。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      株が大きくなって込み合ってきた場合や、ほかの庭木とまとめて冬の手入れをしたい場合は、剪定業者に相談してください。「実を見終えた冬に、込み合った枝を抜いて整えてほしい」と伝えると、仕上がりの考え方を共有しやすくなります。剪定の方法は<a href={SETAGAYA_12} className={A} target="_blank" rel="noopener noreferrer">世田谷区「建築にともなう緑化のための植栽ガイドブック」3 維持・管理（テキスト版）</a>、樹木一覧は<a href={SETAGAYA_6} className={A} target="_blank" rel="noopener noreferrer">同 樹木一覧（PDF）</a>によります（いずれも2026年11月29日確認）。
    </p>,
    <p key="2">
      よく似た名前の木は<Link href="/murasakishikibu-sentei/" className={A}>ムラサキシキブの剪定</Link>、樹種による時期の違いは<Link href="/sentei-jiki/" className={A}>庭木の剪定時期の基本</Link>、業者ごとの料金の出し方は<Link href="/agents/" className={A}>庭業者の一覧・比較</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "コムラサキの手入れを業者に相談する",
  ctaText: "込み合ったコムラサキの枝抜きや、庭木全体の冬の手入れは、業者に任せると安心です。",
  faqHeading: "コムラサキの育て方でよくある質問",
  faqs: [
    {
      q: "コムラサキの剪定はいつ行えばよいですか？",
      a: "佐賀県の一覧表は12〜2月としています。世田谷区の手入時期は11〜3月です。実を見終えた冬に行います。",
    },
    {
      q: "コムラサキの実はいつ色づきますか？",
      a: "佐賀県は果実を9〜11月、世田谷区は実の鑑賞時期を11月としています。実は紫色で、白色種もあります。",
    },
    {
      q: "日陰でも育ちますか？",
      a: "佐賀県は植樹場所を半日陰、世田谷区は日照◎（日照を好む）としています。一日中日が当たらない場所は避け、日なたから半日陰に植えます。",
    },
    {
      q: "肥料はいつ与えればよいですか？",
      a: "佐賀県の一覧表は施肥の時期を1〜2月としています。",
    },
  ],
  related: [
    { href: "/murasakishikibu-sentei/", label: "ムラサキシキブの剪定", desc: "よく似た名前の別の木" },
    { href: "/umemodoki-sodatekata/", label: "ウメモドキの育て方", desc: "同じく秋の実を楽しむ落葉低木" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種によって適期が違う理由" },
    { href: "/sentei-towa/", label: "剪定とは", desc: "枝抜き・切り詰め・切り返しの違い" },
  ],
};

export default function KomurasakiSodatekataPage() {
  return <KnowArticle data={data} />;
}
