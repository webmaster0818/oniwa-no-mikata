import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/hiiragi-sentei/";
const A = "text-[#2D7F3E] underline";
const SETAGAYA = "https://www.city.setagaya.lg.jp/documents/4728/29589_5.pdf";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "ヒイラギの剪定｜時期は5〜6月と秋の年2回、花は前年枝につくので強剪定は避ける｜お庭のミカタ",
  },
  description:
    "ヒイラギの剪定の時期と切り方を、世田谷区の植栽ガイドブックと熊本市の公共施設樹木の維持管理ガイドラインをもとにまとめました。萌芽力が強く年2回の刈り込みに向く一方、強剪定で花つきが悪くなる点を整理しています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ヒイラギの剪定",
    description:
      "ヒイラギの剪定の時期、生垣の刈り込み、強剪定を避ける理由を公的な資料をもとに整理しました。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { item: string; setagaya: string; kumamoto: string }[] = [
  { item: "樹木の性質", setagaya: "イヌツゲ・カナメモチと並ぶ萌芽力の強い樹種", kumamoto: "常緑の中木。樹形は卵形" },
  { item: "剪定・刈り込みの時期", setagaya: "年2回の場合、新芽が生長を休止する5〜6月と、土用芽が生長を休止する9〜10月", kumamoto: "5〜6月と11〜12月" },
  { item: "注意点", setagaya: "耐寒性のない樹種や花芽分化後の花木では、9〜10月の刈り込みは控える", kumamoto: "下枝が枯れ上がりやすいので、剪定を怠らないようにする。花が前年枝につくので、強剪定を行うと花つきが悪くなる" },
  { item: "生垣の刈り方", setagaya: "上部の枝を強く、下部の枝を弱く刈り込むと裾のラインを保てる。枝の密生した箇所は中すかしを行う", kumamoto: "記載なし" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">世田谷区 植栽ガイドブック</th>
          <th className="border px-2 py-2 text-left">熊本市 公共施設樹木の維持管理ガイドライン</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.item}>
            <td className="border px-2 py-2">{r.item}</td>
            <td className="border px-2 py-2">{r.setagaya}</td>
            <td className="border px-2 py-2">{r.kumamoto}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月22日に2つの資料を開き、ヒイラギに関する記載と、ヒイラギを含む刈り込み・剪定の記載を当サイトで項目ごとに照合しました。「記載なし」はその資料に書かれていないという意味です。秋の時期は、世田谷区が9〜10月、熊本市の表が11〜12月と異なります。熊本市の表は熊本平野部の樹種の特徴として作成されたもので、地域の気候によって適した時期は前後します。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "hiiragi-sentei",
  published: "2026-11-22",
  updatedLabel: "2026年11月22日",
  h1: "ヒイラギの剪定｜時期は5〜6月と秋の年2回、花は前年枝につくので強剪定は避ける",
  breadcrumbLabel: "ヒイラギの剪定",
  tagChips: ["ヒイラギ", "常緑樹", "生垣", "刈り込み", "剪定時期"],
  ldHeadline: "ヒイラギの剪定｜時期は5〜6月と秋の年2回、花は前年枝につくので強剪定は避ける",
  ldDescription:
    "ヒイラギの剪定の時期と方法を、世田谷区の植栽ガイドブックと熊本市の公共施設樹木の維持管理ガイドラインをもとに解説した記事です。",
  lead: (
    <>
      <p className="mb-4">
        世田谷区の植栽ガイドブックは、ヒイラギをイヌツゲ・カナメモチと並ぶ<Hl>萌芽力の強い樹種</Hl>に挙げ、刈り込みを年2回行う場合は<Hl>新芽が生長を休止する5〜6月と、土用芽が生長を休止する9〜10月</Hl>に行うとしています（出典：<a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区「建築にともなう緑化のための植栽ガイドブック」維持・管理（PDF）</a>、2026年11月22日確認）。
      </p>
      <p>
        本記事では、このガイドブックと熊本市の公共施設樹木の維持管理ガイドラインを照合し、庭のヒイラギの剪定を整理します。
      </p>
    </>
  ),
  conclusionTitle: "ヒイラギは萌芽力が強く、5〜6月と秋の年2回の刈り込みに向く木です。花は前年の枝につくため、一度に強く切り詰める剪定は避けます。",
  conclusionBody: (
    <>
      <p>
        熊本市の公共施設樹木の維持管理ガイドラインにある主要樹種の表では、ヒイラギの剪定時期を<Hl>5〜6月と11〜12月</Hl>とし、<Hl>下枝が枯れ上がりやすいので剪定を怠らないようにすること、花が前年枝につくので強剪定を行うと花つきが悪くなること</Hl>を挙げています（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」巻末資料 熊本平野部の主要樹種の特徴（PDF）</a>、2026年11月22日確認）。2つの資料を当サイトで項目ごとに並べると、次のとおりです。
      </p>
      {table}
    </>
  ),
  basicsHeading: "ヒイラギの剪定に関する4つの基本",
  basicsIntro: <p>以下は、2つの資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "基本",
  basics: [
    {
      title: "萌芽力が強く、刈り込みに向く",
      desc: "世田谷区のガイドブックでは、ヒイラギを萌芽力の強い樹種とし、年2回の刈り込みに適しているとしています。",
    },
    {
      title: "時期は5〜6月と秋",
      desc: "世田谷区のガイドブックでは5〜6月と9〜10月、熊本市の表では5〜6月と11〜12月としています。春の時期は2つの資料で一致しています。",
    },
    {
      title: "花は前年の枝につく",
      desc: "熊本市の表では、ヒイラギは花が前年枝につくので、強剪定を行うと花つきが悪くなるとしています。",
    },
    {
      title: "下枝が枯れ上がりやすい",
      desc: "熊本市の表では、ヒイラギは下枝が枯れ上がりやすいので、剪定を怠らないようにするとしています。",
    },
  ],
  stepsHeading: "ヒイラギを剪定する4つの手順",
  stepsIntro: <p>世田谷区のガイドブックにある刈り込みの方法と、熊本市の表の注意点にもとづく流れです。</p>,
  steps: [
    {
      title: "5〜6月に、伸びた新芽を刈り込む",
      desc: "世田谷区のガイドブックでは、新芽が生長を休止する5〜6月を1回目の刈り込みの時期としています。熊本市の表でも5〜6月を剪定時期に挙げています。",
    },
    {
      title: "枝が混み合った部分を中すかしする",
      desc: "世田谷区のガイドブックでは、枝の密生した箇所は内部に日光を入れるために中すかしを行い、樹冠の外側のラインを一定の形にそろえて切るとしています。",
    },
    {
      title: "生垣は上を強く、裾を弱く刈る",
      desc: "世田谷区のガイドブックでは、生垣は上部の枝を強く、下部の枝を弱く刈り込むと、裾のラインを美しく保てるとしています。下枝の枯れ上がりを防ぐことにもつながります。",
    },
    {
      title: "秋に2回目の刈り込みで形を整える",
      desc: "世田谷区のガイドブックでは9〜10月、熊本市の表では11〜12月を2回目の時期としています。土用芽（夏に伸びる芽）が止まってから、伸びた分を整える程度にとどめます。",
    },
  ],
  ngHeading: "ヒイラギの剪定で避けたいこと",
  ngs: [
    {
      title: "一度に強く切り詰めることは避けます",
      desc: "熊本市の表では、ヒイラギは花が前年枝につくので、強剪定を行うと花つきが悪くなるとしています。",
    },
    {
      title: "剪定を何年も休むことは避けます",
      desc: "熊本市の表では、ヒイラギは下枝が枯れ上がりやすいので、剪定を怠らないようにするとしています。",
    },
    {
      title: "花を楽しみたい木を秋に深く刈り込むことは避けます",
      desc: "世田谷区のガイドブックでは、花芽分化後の花木では9〜10月の刈り込みは控えるとしています。熊本市の表でも、ヒイラギは花が前年枝につくとしています。花を残したい場合、秋は伸びた枝先を整える程度にとどめます。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      <Hl>生垣が長い、木が高く脚立での作業になる、下枝が枯れ上がって形を戻したい</Hl>といった場合は、庭木の剪定業者に相談すると作業がまとまります。依頼するときは、ヒイラギであること、花を残したいか、生垣として刈り込みたいかを伝えてください。
    </p>,
    <p key="2">
      生垣の刈り込みの基本は<Link href="/ikegaki-karikomi/" className={A}>生垣の刈り込み</Link>、生垣の下枝が枯れたときの見方は<Link href="/ikegaki-shitaeda-kare/" className={A}>生垣の下枝が枯れる原因</Link>、季節ごとの剪定の考え方は<Link href="/sentei-jiki/" className={A}>庭木の剪定時期の基本</Link>、業者ごとの料金の出し方は<Link href="/agents/" className={A}>庭業者の一覧・比較</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "花を残したいか、生垣として刈りたいかを伝えて相談する",
  ctaText:
    "ヒイラギは萌芽力が強く年2回の刈り込みに向く一方、強剪定では花つきが悪くなります。長い生垣や高い木は業者と相談すると安心です。",
  faqHeading: "ヒイラギの剪定のよくある質問",
  faqs: [
    {
      q: "ヒイラギの剪定はいつがよいですか？",
      a: "世田谷区の植栽ガイドブックでは、年2回刈り込む場合は5〜6月と9〜10月としています。熊本市の公共施設樹木の維持管理ガイドラインの表では、5〜6月と11〜12月としています。",
    },
    {
      q: "ヒイラギを強く切ってもよいですか？",
      a: "熊本市の表では、ヒイラギは花が前年枝につくので、強剪定を行うと花つきが悪くなるとしています。大きさを抑えたい場合は、毎年の刈り込みで少しずつ整えてください。",
    },
    {
      q: "ヒイラギの生垣の下の方が枯れてきました。",
      a: "熊本市の表では、ヒイラギは下枝が枯れ上がりやすいので剪定を怠らないようにするとしています。世田谷区のガイドブックでは、生垣は上部を強く、下部を弱く刈り込むと裾のラインを保てるとしています。",
    },
    {
      q: "年に何回刈り込めばよいですか？",
      a: "世田谷区のガイドブックでは、刈り込みは樹種や萌芽力によって年1〜3回程度とし、年2回の刈り込みはヒイラギなど萌芽力の強い樹種に適しているとしています。年1回の場合は6〜7月に行えば、ほとんどの樹種で差し支えないとしています。",
    },
  ],
  related: [
    { href: "/pyracantha-sentei/", label: "ピラカンサの剪定", desc: "実を残す切り方とトゲ・鳥による広がり" },
    { href: "/hiiragi-nanten-sentei/", label: "ヒイラギナンテンの剪定", desc: "名前の似たメギ科の低木" },
    { href: "/kyou-sentei/", label: "強剪定とは", desc: "木への負担と切った後3年の管理" },
    {
      href: "/inutsuge-sentei/",
      label: "イヌツゲの剪定",
      desc: "同じく萌芽力の強い常緑樹",
    },
    {
      href: "/ikegaki-karikomi/",
      label: "生垣の刈り込み",
      desc: "時期と刈り方の基本",
    },
    {
      href: "/ikegaki-shitaeda-kare/",
      label: "生垣の下枝が枯れる原因",
      desc: "裾が透けてきたときの見方",
    },
    {
      href: "/sentei-jiki/",
      label: "庭木の剪定時期の基本",
      desc: "季節ごとの考え方と樹種の違い",
    },
    {
      href: "/kinmokusei-teire/",
      label: "キンモクセイの手入れ",
      desc: "花を楽しむ常緑樹の剪定の例",
    },
    { href: "/ginmokusei-sentei/", label: "銀木犀（ギンモクセイ）の剪定", desc: "同じモクセイ科の常緑樹" },
  ],
};

export default function HiiragiSenteiPage() {
  return <KnowArticle data={data} />;
}
