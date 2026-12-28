import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/haiiro-kabibyo/";
const A = "text-[#2D7F3E] underline";
const FUKU = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";
const ISHI = "https://www.pref.ishikawa.lg.jp/noken/noushi/sindanzirei/kensakuitiran/shakuyakuhaikabi.html";
const YAMA = "https://www.city.yamato.lg.jp/material/files/group/26/000050753.pdf";
const TOKYO = "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/150_200_000_ueki_r8-pdf";

export const metadata: Metadata = {
  title: {
    absolute: "灰色かび病（ボトリチス病）の原因と対策｜咲き終わった花びらを早く取り、湿気をためない｜お庭のミカタ",
  },
  description:
    "灰色かび病の症状、発生しやすい条件、花びらから葉へ広がる仕組みと対策を、福岡県・石川県・大和市・東京都の資料をもとに整理しました。ハナミズキ・キンモクセイ・サザンカなど、被害が挙げられている花木の一覧も掲載しています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "灰色かび病の原因と対策",
    description:
      "灰色かび病は、湿った花びらにつきやすいカビの病気です。落ちた花びらが葉に貼り付いた所から、斑点が広がることもあります。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["花びらが侵される", "アベリア、オトメツバキ、サザンカ類、ハナミズキ、レンギョウ、ムクゲ、ビョウヤナギ、カルミア、ヤマブキ、サルスベリ、エゾヤナギ、キョウチクトウ、ザクロ、サツキ、ヒラドツツジ、ハマナス"],
  ["病気の花びらが葉や茎に貼り付き、淡い褐色の斑点ができる", "ハナミズキ（5月頃）、キンモクセイ、ナツツバキ、ビョウヤナギ、キョウチクトウ（6月頃から）"],
];

const fact = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">被害の出方</th>
          <th className="border px-2 py-2 text-left">福岡県の資料に挙げられている花木</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">出典：福岡県 花き花木の病害虫・雑草の発生生態と防除（2026年12月16日確認）。資料は例として樹種を挙げたものです。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "haiiro-kabibyo",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "灰色かび病（ボトリチス病）の原因と対策｜咲き終わった花びらを早く取り、湿気をためない",
  breadcrumbLabel: "灰色かび病",
  tagChips: ["灰色かび病", "ボトリチス", "花がら", "多湿", "花木"],
  ldHeadline: "灰色かび病（ボトリチス病）の原因と対策｜咲き終わった花びらを早く取り、湿気をためない",
  ldDescription: "灰色かび病の症状・発生条件・対策を、公的な資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        灰色かび病は、ボトリチス・シネレアというカビが原因の病気です。野菜や花など多くの植物につき、<Hl>湿った環境で胞子を大量に作り、風やわずかな振動で飛び散ります</Hl>。花では春から夏にかけて多く発生します（出典：<a href={FUKU} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a>、2026年12月16日確認）。
      </p>
      <p>
        庭での対策は、<Hl>被害の出た花びらや茎葉を早く取り除き、湿気をためない</Hl>ことです。福岡県の資料は、広がったあとの薬剤による防除は難しいとしており、予防と初期の対応が重要です。
      </p>
    </>
  ),
  conclusionTitle: "咲き終わった花と、灰色のカビが出た部分をすぐに取り除きます。株の間に風を通し、湿った状態を長く続けないことが予防になります。",
  conclusionBody: (
    <>
      <p className="mt-4">庭の花木では、花びらに出る場合と、落ちた花びらから葉へ移る場合があります。</p>
      {fact}
    </>
  ),
  basicsHeading: "灰色かび病の症状と発生しやすい条件",
  basicsIntro: <p>カビそのものが見えないこともあるため、枯れ方も手がかりにします。</p>,
  basicsLabel: "特徴",
  basics: [
    {
      title: "弱った花びらにつきやすい",
      desc: "枯れた組織で増える性質が強く、咲いている花の花びらに取りつきやすい菌です。葉、葉柄、花の柄にも発病します。",
    },
    {
      title: "茎がやられると上が枯れる",
      desc: "茎で激しく発生すると、その部分より上が立ち枯れます。花だけを見ず、枯れた花の下の茎も確認します。",
    },
    {
      title: "比較的低い気温と湿気で増える",
      desc: "菌は22〜23℃でよく育ちますが、発生が多いのは比較的低温で湿度の高いときです。閉め切った温室やトンネルの中では、被害が特に大きくなります。",
    },
    {
      title: "カビが見えにくい場合もある",
      desc: "石川県のシャクヤクの診断事例では、花茎の上部が黒褐色に細くくびれ、花が乾いて枯れました。通常は肉眼で見えるカビが、このときは確認しにくかったとされています。",
    },
    {
      title: "土の中で冬を越す",
      desc: "菌核という固いかたまりの形で、土の中で年を越します。前の年に発生した株の周りでは、花の時期に注意します。",
    },
  ],
  stepsHeading: "灰色かび病の対策の手順",
  stepsIntro: <p>花の時期の見回りに組み込むと、早く気付けます。</p>,
  steps: [
    {
      title: "しおれた花を花柄ごと摘む",
      desc: "花びらだけを取ると、湿った花柄が残ります。株の中心に近い花や、葉の陰に隠れた花も確認します。",
    },
    {
      title: "葉に貼り付いた花びらを落とす",
      desc: "雨のあとは、落ちた花びらが葉に貼り付きます。サザンカやサツキのように花びらが多く落ちる木では、下の葉と株元も片付けます。",
    },
    {
      title: "被害部分は健全な所まで切る",
      desc: "黒褐色に変わった茎は、変色のない位置で切ります。胞子が舞わないよう、切った部分はすぐに袋へ入れます。",
    },
    {
      title: "株の間と枝の間を空ける",
      desc: "葉が重なって乾かない場所を減らします。水は株元に与え、花や葉を夜までぬれたままにしないようにします。",
    },
    {
      title: "鉢植えは置き場所を変える",
      desc: "大和市の園芸相談は、窓際のシクラメンの中心に白いカビが出た例で、昼夜の温度差が少ない場所へ移し、病葉や花柄を早めに切るよう回答しています。",
    },
  ],
  ngHeading: "灰色かび病で避けたいこと",
  ngs: [
    {
      title: "摘んだ花がらを株元に置くことは避けます",
      desc: "湿った花がらの上で胞子が作られます。袋に入れて、市区町村の区分に従って処分します。",
    },
    {
      title: "冬の鉢を閉め切った場所に詰めて置くことは避けます",
      desc: "換気がなく湿った空間は、最も被害が出やすい環境です。暖かい日中に風を入れ、鉢の間隔を空けます。",
    },
    {
      title: "広がってから薬剤だけに頼ることは避けます",
      desc: "多発してからの防除は難しいとされています。まず病気の部分を取り除き、登録のある薬剤は発病の初期に使います。",
    },
  ],
  proHeading: "薬剤を使う場合と、業者に相談する目安",
  proParas: [
    <p key="1">
      東京都の病害虫防除指針では、灰色かび病の登録農薬がカシとヤナギの欄に示されています。特に注釈のない木には、樹木類の登録農薬も使えるとされています（出典：<a href={TOKYO} className={A} target="_blank" rel="noopener noreferrer">東京都 樹種別の病害虫と主な登録農薬（PDF）</a>、2026年12月16日確認）。草花と樹木では使える製品が異なるため、ラベルの適用を確かめてから購入してください。
    </p>,
    <p key="2">
      大きな花木の内側で毎年発生する場合は、枝が混んで乾きにくいことが考えられます。花の時期が終わってから、枝抜きを業者に相談してください。シクラメンとシャクヤクの相談例は、大和市の資料に掲載されています（出典：<a href={YAMA} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《草花》（PDF）</a>、2026年12月16日確認）。梅雨の手入れ全般は<Link href="/tsuyu-niwa-teire/" className={A}>梅雨の庭の手入れ</Link>をご覧ください。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={FUKU} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a></li>
        <li><a href={ISHI} className={A} target="_blank" rel="noopener noreferrer">石川県 病害虫診断事例集 シャクヤク灰色かび病</a></li>
        <li><a href={YAMA} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《草花》（PDF）</a></li>
        <li><a href={TOKYO} className={A} target="_blank" rel="noopener noreferrer">東京都 樹種別の病害虫と主な登録農薬（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "混み合った花木の枝抜きを業者に相談する",
  ctaText: "風が通らず花が傷みやすい庭木は、樹種に合った時期の枝抜きを、複数の業者で比較して依頼できます。",
  faqHeading: "灰色かび病でよくある質問",
  faqs: [
    {
      q: "灰色かび病とボトリチス病は同じですか？",
      a: "同じ病気を指します。ボトリチスは原因となる菌の名前（Botrytis cinerea）です。",
    },
    {
      q: "灰色かび病はほかの植物に移りますか？",
      a: "移ります。菌は野菜や花など広い範囲の植物を侵し、胞子は空気中を飛んで広がります。発病した鉢は、ほかの鉢から離します。",
    },
    {
      q: "花びらに小さなしみができるのも灰色かび病ですか？",
      a: "可能性はありますが、雨や虫による傷でもしみはできます。しみが褐色に広がり、湿ったときに灰色のカビが出るかを確かめます。",
    },
    {
      q: "うどんこ病とはどう違いますか？",
      a: "うどんこ病は、葉の表面に白い粉をまぶしたように見えます。灰色かび病は、花びらや傷んだ部分が褐色に腐り、灰色のカビが出ます。",
    },
    {
      q: "冬でも発生しますか？",
      a: "発生します。施設の中では一年を通して発病するとされ、保温のために閉め切った湿った環境で被害が大きくなります。",
    },
  ],
  related: [
    { href: "/shakuyaku-hachiue/", label: "芍薬の鉢植え", desc: "鉢の大きさ・植える深さ・肥料" },
    { href: "/tansobyo/", label: "炭疽病", desc: "黒褐色の斑点が雨で広がる病気" },
    { href: "/tsuyu-niwa-teire/", label: "梅雨の庭の手入れ", desc: "湿気の多い時期の作業" },
    { href: "/ajisai-byoki/", label: "アジサイの病気", desc: "葉化病と葉の斑点" },
    { href: "/niwaki-ha-shiroi/", label: "庭木の葉が白くなる", desc: "うどんこ病・ハダニの見分け方" },
    { href: "/shirakinubyo/", label: "白絹病", desc: "地際に白い糸が出る土の病気" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
