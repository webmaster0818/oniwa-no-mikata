import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/taiwan-kidokuga/";
const A = "text-[#2D7F3E] underline";
const EIKEN = "https://www.pref.okinawa.jp/kurashikankyo/petgaiju/1018721/1005045.html";
const EIKEN_NEWS = "https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/006/578/28page2.pdf";
const DEIGO = "https://www.pref.okinawa.jp/_res/projects/default_project/_page_/001/004/677/deigomanual.pdf";
const YAEYAMA = "https://www.pref.okinawa.jp/shigoto/shinkooroshi/1011448/1024245/1011460/1022285/1011462.html";

export const metadata: Metadata = {
  title: {
    absolute: "タイワンキドクガの毛虫に注意｜毒針毛は卵・繭・成虫にもあり、沖縄県では4〜6月に被害報告が多い｜お庭のミカタ",
  },
  description:
    "タイワンキドクガの幼虫の見分け方、分布、被害が多い時期、触れたときの対処、枝ごと取り除く駆除の方法を、沖縄県衛生環境研究所と沖縄県のデイゴ・ホウオウボクの病害虫診断防除マニュアルをもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "タイワンキドクガ",
    description:
      "沖縄県の資料は、タイワンキドクガの毒針毛は幼虫だけでなく卵塊や蛹の繭、成虫にも付いており、沖縄県内では4〜6月に被害報告が多いとしています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["幼虫の大きさ", "大きくなっても2cm程度（衛生環境研究所）／最大約3cm（防除マニュアル）"],
  ["幼虫の見た目", "背中のオレンジ色の線と黒いコブ"],
  ["毒針毛", "0.1mmほどの目に見えない毛。幼虫のほか、卵、脱皮殻、蛹（繭）、成虫にもある"],
  ["国内の分布", "奄美大島、沖永良部島、沖縄島、宮古島、石垣島、西表島、与那国島、南大東島"],
  ["食べる植物", "デイゴ、ホウオウボク、コバテイシ（モモタマナ）、ギンネム、バラ科植物など"],
  ["被害が多い時期", "沖縄県内では4〜6月に被害報告が多い。冬（12月〜3月）も少数の発生を確認"],
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">沖縄県の資料にある内容</th>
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
    <p className="text-xs mt-2 text-gray-600">
      2026年12月15日に、沖縄県衛生環境研究所「タイワンキドクガに注意!!」と、沖縄県「デイゴおよびホウオウボクの主要病害虫診断防除マニュアル」（PDF）の「2-4 タイワンキドクガ」の項を開き、当サイトで項目ごとに並べました。幼虫の大きさは2つの資料で書き方が異なるため、両方を載せています。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "taiwan-kidokuga",
  published: "2026-12-15",
  updatedLabel: "2026年12月15日",
  h1: "タイワンキドクガの毛虫に注意｜毒針毛は卵・繭・成虫にもあり、沖縄県では4〜6月に被害報告が多い",
  breadcrumbLabel: "タイワンキドクガ",
  tagChips: ["タイワンキドクガ", "毛虫", "毒針毛", "沖縄", "デイゴ"],
  ldHeadline: "タイワンキドクガの毛虫に注意｜毒針毛は卵・繭・成虫にもあり、沖縄県では4〜6月に被害報告が多い",
  ldDescription: "タイワンキドクガの見分け方・被害が多い時期・触れたときの対処・駆除の方法を、沖縄県の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        タイワンキドクガは、触れると皮膚炎を起こすドクガの仲間です。沖縄県衛生環境研究所は、幼虫は大きくなっても2cm程度で、<Hl>背中のオレンジ色の線と黒いコブが特徴</Hl>とし、体の表面にある0.1mmほどの毒針毛は幼虫だけでなく卵、脱皮殻、蛹、成虫（ガ）にもあるとしています（出典：<a href={EIKEN} className={A} target="_blank" rel="noopener noreferrer">沖縄県衛生環境研究所 タイワンキドクガに注意!!</a>、2026年12月15日確認）。
      </p>
      <p>
        沖縄県のデイゴ・ホウオウボクの防除マニュアルは、<Hl>沖縄県内では4〜6月に被害報告が多い</Hl>とし、冬（12月〜3月）でも少数の発生を確認しているとしています。本記事では、見分け方、触れたときの対処、庭木で見つけたときの取り除き方を整理します。
      </p>
    </>
  ),
  conclusionTitle: "背中にオレンジ色の線と黒いコブがある小さな毛虫は、素手で触れずに枝ごと袋に入れて取り除きます。触れたときは粘着テープで毒針毛を取ってから石けんで洗い、かかないようにします。",
  conclusionBody: (
    <>
      <p>沖縄県の2つの資料にある、タイワンキドクガの特徴は次のとおりです。</p>
      {table}
    </>
  ),
  basicsHeading: "タイワンキドクガについて確認しておきたい4つの点",
  basicsIntro: <p>沖縄県衛生環境研究所と沖縄県の防除マニュアルにある内容を項目ごとに整理しました。</p>,
  basicsLabel: "特徴",
  basics: [
    {
      title: "幼虫以外にも毒針毛がある",
      desc: "沖縄県衛生環境研究所は、毒針毛は幼虫だけでなく、卵、幼虫の脱皮殻、蛹、成虫にもあるとしています。防除マニュアルも、卵塊や蛹の繭、成虫にも付着しているため、見かけた際には触れないよう注意するとしています。",
    },
    {
      title: "毒針毛は風で飛ぶ",
      desc: "衛生環境研究所の衛環研ニュースは、2004年4月に県内の海岸で修学旅行生が集団で皮膚炎を発症した事例を、海岸に置いていた衣類や荷物に風で運ばれた毒針毛が付いたためと考えられるとしています。",
    },
    {
      title: "いろいろな樹木の葉を食べる",
      desc: "防除マニュアルは、デイゴ、ホウオウボク、コバテイシ、ギンネム、バラ科植物など様々な植物を食べるとしています。一方で、木を枯らすほどの被害はこれまでに報告がないとしています。",
    },
    {
      title: "冬にも見られることがある",
      desc: "防除マニュアルは、被害報告は4〜6月に多いものの、冬（12月〜3月）でも個体数は少ないものの発生を確認しているとしています。",
    },
  ],
  stepsHeading: "庭木で見つけたときの取り除き方",
  stepsIntro: <p>沖縄県の資料にある予防と防除の方法を、作業の順に並べました。</p>,
  steps: [
    {
      title: "肌を出さない服装にする",
      desc: "衛生環境研究所は、やむを得ず近くで作業をするときは長袖や長ズボンを着用し、できるだけ皮膚の露出を抑えるとしています。作業場所には粘着テープを持参するよう勧めています。",
    },
    {
      title: "葉や枝ごと袋に入れて切り取る",
      desc: "衛環研ニュースは、毒針毛が周りに飛ばないよう、幼虫や卵が付いた葉や枝にビニール袋をかぶせて枝ごと切り落とし、袋ごと処分する方法を挙げています。防除マニュアルも、卵塊や幼虫・蛹が付いた葉や枝の切り取りを挙げています。",
    },
    {
      title: "薬剤を使う場合は時期とラベルを確かめる",
      desc: "防除マニュアルは、4〜6月に被害報告が多いことから、それより前の3〜4月が防除時期と思われるとし、樹木類のケムシ類に適用のある農薬が使えるとしています。使う前にラベルで対象の樹木と使い方を確認してください。",
    },
    {
      title: "作業後は衣服を洗う",
      desc: "衛生環境研究所は、着用した衣服には毒針毛が付いている可能性があるため、作業後はよく洗濯するとしています。",
    },
  ],
  ngHeading: "タイワンキドクガで避けたいこと",
  ngs: [
    {
      title: "かゆい場所をかくことは避けます",
      desc: "衛生環境研究所は、かくと毒針毛で皮膚をこすることになり症状が広がるとしています。まず粘着テープを貼ってはがして毒針毛を取り除き、石けんでよく洗い流します。",
    },
    {
      title: "幼虫がいなくなった枝や繭に素手で触れることは避けます",
      desc: "毒針毛は脱皮殻や蛹の繭、卵塊、成虫にも付いているとされています。幼虫が見当たらなくても、取り除いた枝や葉は袋に入れたまま処分します。",
    },
    {
      title: "発生している木の近くに衣類や荷物を置くことは避けます",
      desc: "毒針毛は風で飛ぶため、木の周辺にも飛散している可能性があるとされています。洗濯物や荷物は発生している木から離します。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      衛環研ニュースは、大量に発生している場合や高所に発生している場合は、駆除業者に依頼することを勧めています。沖縄県八重山農林水産振興センターは、デイゴの薬剤散布は造園業者や森林組合が請け負う場合があるとしています（出典：<a href={YAEYAMA} className={A} target="_blank" rel="noopener noreferrer">沖縄県 デイゴにおけるベニモンノメイガ、タイワンキドクガの食害</a>、2026年12月15日確認）。
    </p>,
    <p key="2">
      症状が軽ければ市販の抗ヒスタミン軟膏を塗り、かゆみや紅斑がひどければ皮膚科で診てもらうよう衛生環境研究所は案内しています。本州などで多いチャドクガは<Link href="/chadokuga-kujo/" className={A}>チャドクガの駆除</Link>に、毛虫全般の注意は<Link href="/kemushi-chui/" className={A}>毛虫に触れたときの注意と予防</Link>にまとめています。
    </p>,
    <div key="3" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月15日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={EIKEN} className={A} target="_blank" rel="noopener noreferrer">沖縄県衛生環境研究所 タイワンキドクガに注意!!</a></li>
        <li><a href={EIKEN_NEWS} className={A} target="_blank" rel="noopener noreferrer">沖縄県衛生環境研究所 衛環研ニュース第28号 タイワンキドクガによる皮ふ炎（PDF）</a></li>
        <li><a href={DEIGO} className={A} target="_blank" rel="noopener noreferrer">沖縄県 デイゴおよびホウオウボクの主要病害虫診断防除マニュアル（PDF）</a></li>
        <li><a href={YAEYAMA} className={A} target="_blank" rel="noopener noreferrer">沖縄県 デイゴにおけるベニモンノメイガ、タイワンキドクガの食害</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "毛虫が付いた庭木の剪定や消毒を業者に相談する",
  ctaText: "高い枝や生垣全体に毛虫が出ている場合は、対応できる業者を比較して相談できます。",
  faqHeading: "タイワンキドクガでよくある質問",
  faqs: [
    {
      q: "タイワンキドクガはどこにいますか？",
      a: "沖縄県の防除マニュアルは、国内では奄美大島、沖永良部島、沖縄島、宮古島、石垣島、西表島、与那国島、南大東島に分布するとしています。",
    },
    {
      q: "タイワンキドクガが多い時期はいつですか？",
      a: "沖縄県の防除マニュアルは、沖縄県内では4〜6月に被害報告が多いとし、冬（12月〜3月）でも少数の発生を確認しているとしています。",
    },
    {
      q: "触れてしまったらどうすればよいですか？",
      a: "沖縄県衛生環境研究所は、粘着テープを貼ったりはがしたりして毒針毛を取り除き、石けんでよく洗い流し、かかないよう案内しています。かゆみや紅斑がひどい場合は皮膚科の受診を勧めています。",
    },
    {
      q: "成虫のガに触れても大丈夫ですか？",
      a: "沖縄県の資料は、毒針毛は幼虫だけでなく卵、脱皮殻、蛹（繭）、成虫にもあるとしています。成虫にも触れないようにします。",
    },
  ],
  related: [
    { href: "/chadokuga-kujo/", label: "チャドクガの駆除", desc: "ツバキ・サザンカに付く毛虫" },
    { href: "/kemushi-chui/", label: "毛虫に触れたときの注意と予防", desc: "庭でできる対策" },
    { href: "/maimaiga-yochu/", label: "マイマイガの幼虫", desc: "いろいろな木を食べる毛虫" },
    { href: "/niwaki-shodoku/", label: "庭木の消毒", desc: "薬剤散布の基本" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
