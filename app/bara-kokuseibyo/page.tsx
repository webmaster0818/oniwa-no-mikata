import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/bara-kokuseibyo/";
const A = "text-[#2D7F3E] underline";
const FUKUOKA = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";
const CHIBA = "https://www.pref.chiba.lg.jp/annou/shokubo/documents/r8shishin010520.pdf";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "バラの黒星病｜5〜6月と秋の雨の多い時期に多発、落葉と病枝を処分し発病ごく初期から防除｜お庭のミカタ",
  },
  description:
    "バラの葉が黄色くなって落ちる黒星病の発生しやすい時期、伝染のしかた、落葉と病枝の処分・風通し・薬剤散布の進め方を、福岡県の病害虫の発生生態と防除の資料・千葉県の病害虫防除指針（ばら）・大和市の園芸相談の事例をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "バラの黒星病",
    description:
      "福岡県の資料は、バラの黒星病は枝や落葉の病斑部で越年し、5〜6月と秋の多雨期に発病が著しいとしています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["冬の越し方", "枝や落葉の病斑部で菌糸や子のう胞子の状態で越年する", "福岡県"],
  ["発病が著しい時期", "5〜6月と秋の多雨期", "福岡県"],
  ["発芽・侵入の条件", "分生胞子の発芽の最適温度は20〜25℃、多湿条件下では6〜9時間で発芽して侵入", "福岡県"],
  ["症状", "ひどくなると落葉する／葉が黄色くなって落ちる", "福岡県／大和市"],
  ["耕種的な防除", "落葉を処分し、病枝もできるだけ除去・処分する。密植を避け、通風を良くする", "福岡県"],
  ["薬剤による防除", "発病ごく初期から施用（散布）し、最盛期には散布間隔をつめる", "千葉県"],
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">資料にある内容</th>
          <th className="border px-2 py-2 text-left">資料</th>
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
      2026年12月15日に、福岡県「花き花木の病害虫・雑草の発生生態と防除」（PDF）のバラ「黒星病」の項、千葉県「病害虫防除指針 花植木（ばら）」（PDF）の黒星病の項、大和市「園芸相談の事例《庭木》」（PDF）のバラの回答を開き、当サイトで項目ごとに並べました。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "bara-kokuseibyo",
  published: "2026-12-15",
  updatedLabel: "2026年12月15日",
  h1: "バラの黒星病｜5〜6月と秋の雨の多い時期に多発、落葉と病枝を処分し発病ごく初期から防除",
  breadcrumbLabel: "バラの黒星病",
  tagChips: ["黒星病", "バラの病気", "葉が落ちる", "葉が黄色い", "バラの手入れ"],
  ldHeadline: "バラの黒星病｜5〜6月と秋の雨の多い時期に多発、落葉と病枝を処分し発病ごく初期から防除",
  ldDescription: "バラの黒星病の発生しやすい時期・伝染のしかた・防除の方法を、県と市の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        バラの葉が黄色くなって次々に落ちる場合は、黒星病が考えられます。福岡県の資料は、黒星病の病原菌は<Hl>枝や落葉の病斑部で冬を越し、5〜6月及び秋季の多雨期には発病が著しい</Hl>とし、ひどくなると落葉するとしています（出典：<a href={FUKUOKA} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a>、2026年12月15日確認）。
      </p>
      <p>
        千葉県の病害虫防除指針（ばら）は、<Hl>発病ごく初期から薬剤を散布し、最盛期には散布間隔をつめる</Hl>としています（出典：<a href={CHIBA} className={A} target="_blank" rel="noopener noreferrer">千葉県 病害虫防除指針 花植木（ばら）（PDF）</a>、2026年12月15日確認）。本記事では、冬から秋までの手入れの順に対策を整理します。
      </p>
    </>
  ),
  conclusionTitle: "落ちた葉と病気の枝を集めて処分し、株の風通しを良くします。雨の多い5〜6月と秋は特に注意し、薬剤を使う場合は発病ごく初期から散布します。",
  conclusionBody: (
    <>
      <p>福岡県・千葉県・大和市の資料にある黒星病の内容は次のとおりです。</p>
      {table}
    </>
  ),
  basicsHeading: "バラの黒星病について確認しておきたい4つの点",
  basicsIntro: <p>3つの資料にある内容を項目ごとに整理しました。</p>,
  basicsLabel: "特徴",
  basics: [
    {
      title: "落ち葉と枝で冬を越す",
      desc: "福岡県の資料は、病原菌は野外では枝や落葉の病斑部で越年するとしています。落ちた葉を株元に残すと、翌年の発生のもとになります。",
    },
    {
      title: "雨の多い時期に増える",
      desc: "福岡県の資料は、5〜6月及び秋季の多雨期には発病が著しいとし、多湿条件下では6〜9時間で発芽して侵入するとしています。",
    },
    {
      title: "葉が黄色くなって落ちる",
      desc: "大和市の園芸相談の事例は、葉が黄色くなって落ちる相談に黒星病と思われると回答しています。福岡県の資料も、ひどくなると落葉するとしています。",
    },
    {
      title: "全部落葉しても新芽は出る",
      desc: "大和市の事例は、葉が病気で全部落ちた相談に、黒星病かうどんこ病とし、全部落葉しても2〜3週間で新芽が出てくるため細い枝先を切り詰めておくと良いと回答しています。",
    },
  ],
  stepsHeading: "季節ごとの対策の手順",
  stepsIntro: <p>資料にある防除法を、季節の順に並べました。</p>,
  steps: [
    {
      title: "冬に落ち葉と病気の枝を片付ける",
      desc: "福岡県の資料は、落葉を処分し、病枝もできるだけ除去・処分するとし、多発する場合は休眠期の防除を徹底するとしています。大和市の事例は、冬（石灰硫黄合剤など）に薬剤を散布すると回答しています。",
    },
    {
      title: "株の間を空けて風を通す",
      desc: "福岡県の資料は、密植を避け、通風を良くすることを挙げています。混み合った枝は剪定で整理します。",
    },
    {
      title: "春〜秋は葉を見て早めに散布する",
      desc: "千葉県の指針は、発病ごく初期から薬剤を散布し、最盛期には散布間隔をつめるとしています。使う薬剤は、バラへの登録と使用方法をラベルで確かめます。",
    },
    {
      title: "病気の葉は取って土はねを防ぐ",
      desc: "大和市の事例は、病葉を切り取って処分し、敷わらをして土はねを防ぐと回答しています。",
    },
  ],
  ngHeading: "バラの黒星病で避けたいこと",
  ngs: [
    {
      title: "落ちた葉を株元に残したままにすることは避けます",
      desc: "病原菌は落葉の病斑部で冬を越すとされています。落ちた葉は集めて処分します。",
    },
    {
      title: "株を密に植えることは避けます",
      desc: "福岡県の資料は、密植を避けて通風を良くすることを防除法に挙げています。",
    },
    {
      title: "病気が広がってから散布を始めることは避けます",
      desc: "千葉県の指針は、発病ごく初期からの散布としています。雨の多い時期の前から葉の様子を確かめます。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      株数が多い場合や、つるバラが高い位置まで伸びて散布や剪定が難しい場合は、庭木の消毒や剪定を行う業者に相談してください（大和市の事例は<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>によります。2026年12月15日確認）。
    </p>,
    <p key="2">
      枝が枯れる・株元にこぶができるなど、黒星病以外の症状は<Link href="/bara-kareru/" className={A}>バラが枯れる原因</Link>に、剪定や冬の作業は<Link href="/bara-teire-kihon/" className={A}>庭のバラの手入れの基本</Link>にまとめています。
    </p>,
    <div key="3" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月15日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={FUKUOKA} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a></li>
        <li><a href={CHIBA} className={A} target="_blank" rel="noopener noreferrer">千葉県 病害虫防除指針 花植木（ばら）（PDF）</a></li>
        <li><a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "バラの消毒や剪定を業者に相談する",
  ctaText: "株数の多い庭や、高く伸びたつるバラの消毒・剪定は、対応できる業者を比較して相談できます。",
  faqHeading: "バラの黒星病でよくある質問",
  faqs: [
    {
      q: "バラの黒星病はいつ発生しますか？",
      a: "福岡県の資料は、5〜6月及び秋季の多雨期に発病が著しいとしています。",
    },
    {
      q: "黒星病で葉が全部落ちたバラは枯れますか？",
      a: "大和市の園芸相談の事例は、全部落葉しても2〜3週間で新芽が出てくるとし、細い枝先を切り詰めておくと良いと回答しています。",
    },
    {
      q: "落ちた葉はどうすればよいですか？",
      a: "福岡県の資料は、病原菌が落葉の病斑部で越年するため、落葉を処分し、病枝もできるだけ除去・処分するとしています。",
    },
    {
      q: "薬剤はいつ散布すればよいですか？",
      a: "千葉県の指針は発病ごく初期から散布し、最盛期には散布間隔をつめるとしています。大和市の事例は冬と春〜秋に散布すると回答しています。薬剤はバラへの登録をラベルで確かめてください。",
    },
  ],
  related: [
    { href: "/minibara-sodatekata/", label: "ミニバラの育て方", desc: "置き場所・水やり・花後の切り戻し" },
    { href: "/tansobyo/", label: "炭疽病", desc: "黒褐色の斑点が雨で広がる病気" },
    { href: "/bara-kareru/", label: "バラが枯れる原因", desc: "枝枯れ・株元のこぶの見分け方" },
    { href: "/bara-teire-kihon/", label: "庭のバラの手入れの基本", desc: "剪定と冬の作業" },
    { href: "/churenji-habachi/", label: "チュウレンジハバチ", desc: "バラの葉を食べる幼虫" },
    { href: "/sabibyo-taisaku/", label: "さび病の対策", desc: "葉に斑点ができる病気" },
    { href: "/ume-byoki/", label: "梅の病気", desc: "梅にも出る黒星病" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
