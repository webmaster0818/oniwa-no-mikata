import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/ruby-rou-kaigaramushi/";
const A = "text-[#2D7F3E] underline";
const NILIM = "https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0669pdf/ks066916.pdf";
const FUKUOKA = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "ルビーロウカイガラムシは年1回発生、6〜7月にふ化した幼虫の時期が防除の適期｜少なければそぎ落とす｜お庭のミカタ",
  },
  description:
    "ルビーロウカイガラムシ（ルビーロウムシ）の見た目、付きやすい庭木、発生の時期と駆除の方法を、国土技術政策総合研究所・福岡県・大和市の資料をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ルビーロウカイガラムシ",
    description:
      "国総研の資料は、ルビーロウムシを年1回発生とし、主な防除法に「少ない発生の場合には、そぎ落とす」「初期幼虫に登録された農薬を散布する」を挙げています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["発生回数", "年に1回", "年1回"],
  ["越冬", "9〜10月に出た成虫がそのまま越冬", "成熟した雌成虫で越冬"],
  ["産卵", "翌年5月にかいがらの下に産卵", "6〜7月頃、体の下に約800粒"],
  ["幼虫", "6〜7月", "ふ化した幼虫は新葉の葉脈に沿って定着し、ほとんど移動しない"],
  ["成虫になる時期", "9〜10月", "3齢を経て9〜10月頃"],
  ["大きさ", "成虫は直径4〜5mm", "雌成虫は体長3mm程度"],
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">国総研</th>
          <th className="border px-2 py-2 text-left">福岡県</th>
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
      2026年12月15日に、国土技術政策総合研究所 資料第669号の参考資料「街路樹に見られる害虫」（PDF）と、福岡県「花き花木の病害虫・雑草の発生生態と防除」（PDF）の「カタカイガラムシ科 ルビーロウムシ」の項を開き、当サイトで並べました。産卵の時期は資料により5月と6〜7月で異なります。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "ruby-rou-kaigaramushi",
  published: "2026-12-15",
  updatedLabel: "2026年12月15日",
  h1: "ルビーロウカイガラムシは年1回発生、6〜7月にふ化した幼虫の時期が防除の適期｜少なければそぎ落とす",
  breadcrumbLabel: "ルビーロウカイガラムシ",
  tagChips: ["ルビーロウカイガラムシ", "ルビーロウムシ", "カイガラムシ", "すす病", "庭木の害虫"],
  ldHeadline: "ルビーロウカイガラムシは年1回発生、6〜7月にふ化した幼虫の時期が防除の適期｜少なければそぎ落とす",
  ldDescription: "ルビーロウカイガラムシの見た目・付きやすい木・時期・駆除の方法を、国と自治体の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        枝や幹に赤褐色のロウのような粒が付いていたら、ルビーロウカイガラムシ（ルビーロウムシ）の可能性があります。国土技術政策総合研究所は、成虫を<Hl>直径4〜5mm、中高で赤褐色のロウ状のかいがらに覆われる</Hl>とし、モチノキ、ウメ、ウメモドキ、ゲッケイジュ、ツバキ、モッコク、クチナシなどに付くとしています（出典：<a href={NILIM} className={A} target="_blank" rel="noopener noreferrer">国総研 資料第669号 街路樹に見られる害虫（PDF）</a>、2026年12月15日確認）。
      </p>
      <p>
        主な防除法として、同じ資料は<Hl>少ない発生の場合にはそぎ落とすこと、初期幼虫に農薬取締法に基づき登録された農薬を散布すること</Hl>を挙げています。本記事では、発生の時期と、時期ごとの対処を整理します。
      </p>
    </>
  ),
  conclusionTitle: "数が少なければ、かいがらをそぎ落とします。薬剤を使う場合は、ふ化した幼虫が出る6〜7月に合わせます。大和市の事例は、2〜3齢以降は効く薬が限られるとしています。",
  conclusionBody: (
    <>
      <p>国総研と福岡県の資料にある、ルビーロウカイガラムシの1年は次のとおりです。</p>
      {table}
    </>
  ),
  basicsHeading: "ルビーロウカイガラムシについて確認しておきたい4つの点",
  basicsIntro: <p>国と自治体の資料にある内容を項目ごとに整理しました。</p>,
  basicsLabel: "特徴",
  basics: [
    {
      title: "多くの広葉樹の枝や幹から汁を吸う",
      desc: "国総研は、極めて雑食性で、各種の広葉樹の枝や幹などに寄生して吸汁し、樹勢を低下させるとしています。",
    },
    {
      title: "すす病を併発する",
      desc: "国総研は、すす病を併発させて美観も損ねるとしています。大和市の園芸相談の事例でも、モチノキにルビーロウカイガラムシが発生し、分泌物にすす病が併発したと回答しています。",
    },
    {
      title: "気門から白い分泌物を出す",
      desc: "国総研は、赤褐色のかいがらに覆われ、気門から白色の分泌物を出すとしています。",
    },
    {
      title: "幼虫は葉脈に沿って定着し、ほとんど動かない",
      desc: "福岡県の資料は、ふ化した幼虫は主に新葉の葉脈に沿って定着し、ほとんど移動することなく固着して寄生・加害するとしています。",
    },
  ],
  stepsHeading: "時期ごとの対処の手順",
  stepsIntro: <p>国総研・福岡県・大和市の資料にある内容を、時期の順に並べました。</p>,
  steps: [
    {
      title: "秋から春は、付いている枝を確かめる",
      desc: "国総研は、成虫は9〜10月の間に出現し、そのまま越冬するとしています。この時期に、枝や幹に赤褐色の粒が付いていないか確かめます。",
    },
    {
      title: "数が少なければ、そぎ落とす",
      desc: "国総研は、少ない発生の場合にはそぎ落とすとしています。枝を傷つけないように落とし、落としたものは袋に入れて処分します。",
    },
    {
      title: "6〜7月は、ふ化した幼虫の時期に合わせる",
      desc: "国総研は、初期幼虫に登録された農薬を散布するとしています。大和市の事例は、幼虫がふ化した時は薬剤の効果があるが、2〜3齢以降は効く薬が限られると回答しています。",
    },
    {
      title: "すす病が出たら、カイガラムシを先に減らす",
      desc: "大和市の事例は、すす病は殺菌剤で防除できるが、問題はカイガラムシだとしています。原因のカイガラムシを減らすことを優先します。",
    },
  ],
  ngHeading: "ルビーロウカイガラムシで避けたいこと",
  ngs: [
    {
      title: "かいがらをかぶった成虫だけに薬をかけ続けることは避けます",
      desc: "大和市の事例は、2〜3齢以降は効く薬が限られるとしています。薬剤は幼虫の時期に合わせ、成虫はそぎ落とします。",
    },
    {
      title: "登録のない薬剤を使うことは避けます",
      desc: "国総研は、農薬取締法に基づき登録された農薬を散布するとしています。使う前にラベルで対象の樹木と害虫を確認してください。",
    },
    {
      title: "すす病だけを処置して終えることは避けます",
      desc: "大和市の事例は、すす病はこの虫の分泌物に併発したものとしています。原因のカイガラムシへの対処もあわせて行います。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      木全体の枝に広がっている場合や、脚立が必要な高さに多く付いている場合は、庭木の消毒や剪定を行う業者に相談してください。混み合った枝を減らすと、付いている枝を見つけやすくなります。福岡県の資料は、カタカイガラムシ科の仲間にツノロウムシ、カメノコロウムシなどがあるとしています（出典：<a href={FUKUOKA} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a>、2026年12月15日確認）。
    </p>,
    <p key="2">
      大和市の事例は<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>によります（2026年12月15日確認）。ほかのカイガラムシとの見分け方は<Link href="/kaigaramushi-aburamushi/" className={A}>カイガラムシ・アブラムシ等の見分け方</Link>に、すす病は<Link href="/susubyo/" className={A}>すす病</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "カイガラムシの駆除や庭木の消毒を業者に相談する",
  ctaText: "高い枝のカイガラムシ取りや、木全体の消毒は、対応できる業者を比較して相談できます。",
  faqHeading: "ルビーロウカイガラムシでよくある質問",
  faqs: [
    {
      q: "ルビーロウカイガラムシの駆除の時期はいつですか？",
      a: "国総研は初期幼虫に登録された農薬を散布するとし、幼虫が出るのは6〜7月としています。数が少ない場合は、そぎ落とすとしています。",
    },
    {
      q: "どんな木に付きますか？",
      a: "国総研は、モチノキ、ウメ、ウメモドキ、ゲッケイジュ、ツバキ、モッコク、クチナシなどを主な加害樹に挙げています。",
    },
    {
      q: "葉や枝が黒くなっているのは関係がありますか？",
      a: "国総研は、ルビーロウムシはすす病を併発させるとしています。黒いすすのような汚れが出ている場合は、枝にカイガラムシが付いていないか確かめてください。",
    },
    {
      q: "1年に何回発生しますか？",
      a: "国総研と福岡県の資料は、どちらも年1回の発生としています。",
    },
  ],
  related: [
    { href: "/mochinoki-sentei/", label: "モチノキの剪定", desc: "6〜7月と11月の年2回" },
    { href: "/kaigaramushi-aburamushi/", label: "カイガラムシ・アブラムシ等の見分け方", desc: "庭木につく虫のサイン" },
    { href: "/susubyo/", label: "すす病", desc: "葉や枝が黒くなる原因と対処" },
    { href: "/kuchinashi-sentei/", label: "クチナシの剪定", desc: "ルビーロウムシが付く木の手入れ" },
    { href: "/mokkoku-sentei/", label: "モッコクの剪定", desc: "時期と害虫の注意" },
    { href: "/umemodoki-sodatekata/", label: "ウメモドキの育て方", desc: "実を楽しむ庭木の手入れ" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
