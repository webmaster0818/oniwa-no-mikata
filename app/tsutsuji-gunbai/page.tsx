import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/tsutsuji-gunbai/";
const A = "text-[#2D7F3E] underline";
const FUKUOKA = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";
const TOKYO = "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/150_200_000_ueki_r8-pdf";

export const metadata: Metadata = {
  title: {
    absolute: "ツツジグンバイで葉が白くなる｜4月中下旬にふ化し年3世代、防除は4月下旬〜5月上旬が効果的｜お庭のミカタ",
  },
  description:
    "ツツジやサツキの葉が白くかすれる原因になるツツジグンバイの見分け方、発生の時期、防除の方法を、福岡県の病害虫の発生生態と防除の資料・大和市の園芸相談の事例・東京都の登録農薬の表をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ツツジグンバイ",
    description:
      "福岡県の資料は、ツツジグンバイは主に卵で越冬して4月中下旬からふ化し、防除は第1世代の幼虫が出そろう4月下旬〜5月上旬に行うと効果的としています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["越冬", "主に卵", "アセビの葉肉内で卵"],
  ["ふ化", "4月中下旬から", "3月下旬〜4月中下旬"],
  ["成虫の時期", "5月中旬・7月中旬・9月下旬（年3世代）", "5月上旬・7月上中旬・8月上旬・9月下旬"],
  ["加害する木", "サツキ及びツツジ類全般", "オオムラサキ、ヨドガワ、ヒラドツツジ（アセビからツツジ、カキ、ネジキ等に移る）"],
  ["見分け方", "翅が大きく、たたむと淡褐色のX状の斑紋", "翅の斑紋が黒褐色で光沢、やや細長い"],
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">ツツジグンバイ</th>
          <th className="border px-2 py-2 text-left">トサカグンバイ</th>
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
      2026年12月15日に、福岡県「花き花木の病害虫・雑草の発生生態と防除」（PDF）のツツジ・サツキの「グンバイムシ類（ツツジグンバイ、トサカグンバイ）」の項を開き、当サイトで並べました。時期は福岡県の資料によるもので、地域によりずれることがあります。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "tsutsuji-gunbai",
  published: "2026-12-15",
  updatedLabel: "2026年12月15日",
  h1: "ツツジグンバイで葉が白くなる｜4月中下旬にふ化し年3世代、防除は4月下旬〜5月上旬が効果的",
  breadcrumbLabel: "ツツジグンバイ",
  tagChips: ["ツツジグンバイ", "グンバイムシ", "ツツジの害虫", "サツキの害虫", "葉が白い"],
  ldHeadline: "ツツジグンバイで葉が白くなる｜4月中下旬にふ化し年3世代、防除は4月下旬〜5月上旬が効果的",
  ldDescription: "ツツジグンバイの見分け方・発生の時期・防除の方法を、県と市の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        ツツジやサツキの葉が白っぽくかすれてきたら、ツツジグンバイの被害の可能性があります。福岡県の資料は、ツツジグンバイは<Hl>サツキ及びツツジ類全般を加害し、幼虫・成虫とも葉裏で汁を吸うため、被害葉は白くなり外観を著しく損なう</Hl>とし、加害が進むと落葉の原因にもなるとしています（出典：<a href={FUKUOKA} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a>、2026年12月15日確認）。
      </p>
      <p>
        同じ資料は、主に卵で越冬して4月中下旬からふ化し始め、<Hl>防除は第1世代の幼虫が出そろう4月下旬〜5月上旬に行うと効果的</Hl>としています。本記事では、似た仲間のトサカグンバイとの違いと、時期ごとの対処を整理します。
      </p>
    </>
  ),
  conclusionTitle: "葉の表が白くかすれ、葉の裏に小さな虫がいればグンバイムシを疑います。防除は第1世代の幼虫が出そろう4月下旬〜5月上旬に行い、トサカグンバイが冬を越すアセビは近くに植えないようにします。",
  conclusionBody: (
    <>
      <p>福岡県の資料にある、ツツジに付く2種類のグンバイムシは次のとおりです。</p>
      {table}
    </>
  ),
  basicsHeading: "ツツジグンバイについて確認しておきたい4つの点",
  basicsIntro: <p>福岡県・大和市・東京都の資料にある内容を項目ごとに整理しました。</p>,
  basicsLabel: "特徴",
  basics: [
    {
      title: "葉の裏にいて、葉の表が白くなる",
      desc: "福岡県の資料は、幼虫・成虫とも葉裏に生息して吸汁加害し、被害葉は白くなるとしています。葉の表だけを見ても虫は見つからないため、葉を裏返して確かめます。",
    },
    {
      title: "年に何度も発生する",
      desc: "福岡県の資料は年3世代を繰り返すとし、大和市の園芸相談の事例は、シャクナゲの葉が白くなった相談にツツジグンバイムシの被害とし、年4回位発生すると回答しています。",
    },
    {
      title: "シャクナゲにも付く",
      desc: "大和市の事例は、シャクナゲの葉が白くなった原因をツツジグンバイムシとしています。アザレアの葉が白くなった相談にも、乾きかグンバイムシのせいと思われると回答しています。",
    },
    {
      title: "トサカグンバイはアセビで冬を越す",
      desc: "福岡県の資料は、トサカグンバイはアセビの葉の中で卵で越冬し、成虫がツツジなどに移って増え、秋に再びアセビに戻って産卵するとしています。",
    },
  ],
  stepsHeading: "時期ごとの対処の手順",
  stepsIntro: <p>福岡県の資料の時期と防除法を、季節の順に並べました。</p>,
  steps: [
    {
      title: "春先は、葉の裏を確かめる",
      desc: "ツツジグンバイは4月中下旬からふ化し始めるとされています。新しい葉が開いたら、葉の裏に小さな虫がいないか確かめます。",
    },
    {
      title: "4月下旬〜5月上旬に防除する",
      desc: "福岡県の資料は、第1世代の幼虫が出そろう4月下旬〜5月上旬に防除を行うと効果的としています。薬剤を使う場合は、ラベルで対象の樹木と害虫を確認してください。",
    },
    {
      title: "夏から秋も発生を確かめる",
      desc: "成虫はおおよそ5月中旬、7月中旬、9月下旬に発生するとされています。白くなる葉が増えていないか、その都度確かめます。",
    },
    {
      title: "木を弱らせない",
      desc: "福岡県の資料は、防除法に樹勢を強く保つことを挙げています。大和市の事例にあるとおり乾燥でも葉が傷むため、日ごろの手入れで木を弱らせないようにします。",
    },
  ],
  ngHeading: "ツツジグンバイで避けたいこと",
  ngs: [
    {
      title: "アセビをツツジの近くに植えることは避けます",
      desc: "福岡県の資料は、防除法に「アセビを近くに植えない」を挙げています。トサカグンバイがアセビで越冬し、ツツジに移るためです。",
    },
    {
      title: "葉が白いのを乾燥だけのせいにすることは避けます",
      desc: "大和市の事例は、サツキの葉が黄色くなった相談に、害虫（ダニ・グンバイムシ）か乾燥が考えられると回答しています。水やりとあわせて、葉の裏の虫を確かめます。",
    },
    {
      title: "成虫が増えてから1回だけ対処して終えることは避けます",
      desc: "年に3〜4回発生するとされるため、第1世代の幼虫の時期を逃さず、その後も発生を確かめます。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      生垣や大株で株全体の葉が白くなっている場合は、庭木の消毒や剪定を行う業者に相談してください。東京都の「樹種別の病害虫と主な登録農薬」では、ツツジグンバイはサツキの欄に載っています（出典：<a href={TOKYO} className={A} target="_blank" rel="noopener noreferrer">東京都 樹種別の病害虫と主な登録農薬（PDF）</a>、2026年12月15日確認）。
    </p>,
    <p key="2">
      大和市の事例は<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>によります（2026年12月15日確認）。剪定の時期は<Link href="/tsutsuji-satsuki-teire/" className={A}>ツツジ・サツキの剪定時期</Link>に、葉が白くなるほかの原因は<Link href="/niwaki-ha-shiroi/" className={A}>庭木の葉が白い</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "ツツジ・サツキの消毒や剪定を業者に相談する",
  ctaText: "生垣全体の消毒や、混み合った株の剪定は、対応できる業者を比較して相談できます。",
  faqHeading: "ツツジグンバイでよくある質問",
  faqs: [
    {
      q: "ツツジの葉が白くなるのはなぜですか？",
      a: "福岡県の資料は、ツツジグンバイが葉裏で汁を吸うと被害葉は白くなるとしています。大和市の事例は、乾燥やダニが原因の場合もあるとしています。",
    },
    {
      q: "ツツジグンバイの駆除の時期はいつですか？",
      a: "福岡県の資料は、第1世代の幼虫が出そろう4月下旬〜5月上旬に防除を行うと効果的としています。",
    },
    {
      q: "ツツジグンバイは年に何回発生しますか？",
      a: "福岡県の資料は年3世代とし、成虫の時期をおおよそ5月中旬、7月中旬、9月下旬としています。大和市の事例は年4回位と回答しています。",
    },
    {
      q: "ツツジ以外にも付きますか？",
      a: "大和市の事例は、シャクナゲの葉が白くなった原因をツツジグンバイムシとしています。福岡県の資料は、似た仲間のトサカグンバイがアセビやカキ、ネジキにも付くとしています。",
    },
  ],
  related: [
    { href: "/tsutsuji-gaichu/", label: "ツツジ・サツキの害虫", desc: "症状から4種類を見分ける" },
    { href: "/tsutsuji-satsuki-teire/", label: "ツツジ・サツキの剪定時期", desc: "花が終わった直後に切る" },
    { href: "/niwaki-ha-shiroi/", label: "庭木の葉が白い", desc: "葉が白くなる原因の見分け方" },
    { href: "/shakunage-sentei/", label: "シャクナゲの剪定", desc: "グンバイムシが付く花木の手入れ" },
    { href: "/hadani-kujo/", label: "ハダニの駆除", desc: "葉がかすれるもう一つの原因" },
    { href: "/dodantsutsuji-ikegaki/", label: "ドウダンツツジの生垣", desc: "刈り込みの時期" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
