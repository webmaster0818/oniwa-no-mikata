import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/shibafu-madani/";
const A = "text-[#2D7F3E] underline";
const MHLW_QA = "https://www.mhlw.go.jp/bunya/kenkou/kekkaku-kansenshou19/sfts_qa.html";
const MHLW_NIID = "https://www.mhlw.go.jp/file/06-Seisakujouhou-10900000-Kenkoukyoku/0000164561.pdf";
const MHLW_LEAF = "https://www.mhlw.go.jp/content/10900000/000522947.pdf";
const MEGURO = "https://www.city.meguro.tokyo.jp/seikatsueisei/kenkoufukushi/eisei/madani.html";

export const metadata: Metadata = {
  title: {
    absolute: "芝生のマダニ対策｜マダニは裏庭や市街地にもいる。芝刈り・草取りは長袖・長ズボンで、終わったら入浴して確認｜お庭のミカタ",
  },
  description:
    "芝生や庭の手入れのときのマダニ対策を、厚生労働省のSFTS Q&A・国立感染症研究所の資料「マダニ対策、今できること」・目黒区のページをもとに整理しました。服装、虫よけ剤、作業後の確認、咬まれたときの対応をまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "芝生のマダニ対策",
    description:
      "厚生労働省は、マダニは主に森林や草地にいるが郊外・市街地にも生息し、春から秋に活動が盛んになるとしています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { src: string; item: string; value: string }[] = [
  { src: "厚生労働省（SFTS Q&A）", item: "生息場所", value: "主に森林や草地に生息しているが、郊外、市街地でも生息している" },
  { src: "国立感染症研究所（厚労省掲載PDF）", item: "生息場所", value: "民家の裏山や裏庭、畑、あぜ道などにも生息している。シカやイノシシ、野ウサギなどの野生動物が出没する環境に多い" },
  { src: "厚生労働省（SFTS Q&A）", item: "時期", value: "マダニの活動が盛んな春から秋にかけては、刺される危険性が高まる" },
  { src: "国立感染症研究所（厚労省掲載PDF）", item: "草刈りの服装", value: "農作業や草刈などでは、ズボンの裾は長靴の中に入れる。シャツの袖口は軍手や手袋の中に、シャツの裾はズボンの中に入れる。首にはタオルを巻くかハイネックのシャツ" },
  { src: "国立感染症研究所（厚労省掲載PDF）", item: "虫よけ剤", value: "有効成分はディートとイカリジンの2種類。付着数は減るが、完全に防ぐわけではない" },
  { src: "厚生労働省（SFTS Q&A）", item: "作業のあと", value: "屋外活動後は入浴し、刺されていないか確認。特に首、耳、わきの下、足の付け根、手首、膝の裏など" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">資料</th>
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">記載の内容</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r, i) => (
          <tr key={i}>
            <td className="border px-2 py-2">{r.src}</td>
            <td className="border px-2 py-2">{r.item}</td>
            <td className="border px-2 py-2">{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月29日に、厚生労働省「重症熱性血小板減少症候群（SFTS）に関するQ&A」と、厚生労働省のサイトに掲載されている国立感染症研究所の資料「マダニ対策、今できること」（PDF）を開き、庭や芝生の手入れに関わる記載を当サイトで抜き出しました。いずれも芝生に限った資料ではなく、草むらや屋外活動一般についての記載です。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "shibafu-madani",
  published: "2026-11-29",
  updatedLabel: "2026年11月29日",
  h1: "芝生のマダニ対策｜マダニは裏庭や市街地にもいる。芝刈り・草取りは長袖・長ズボンで、終わったら入浴して確認",
  breadcrumbLabel: "芝生のマダニ対策",
  tagChips: ["マダニ", "芝生", "草刈り", "服装", "虫よけ"],
  ldHeadline: "芝生のマダニ対策｜マダニは裏庭や市街地にもいる。芝刈り・草取りは長袖・長ズボンで、終わったら入浴して確認",
  ldDescription:
    "芝生や庭の手入れのときのマダニ対策を、厚生労働省と国立感染症研究所の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        マダニは山や森だけの虫ではありません。厚生労働省は、マダニは<Hl>主に森林や草地に生息しているが、郊外、市街地でも生息している</Hl>とし、<Hl>活動が盛んな春から秋にかけて</Hl>刺される危険性が高まるとしています（出典：<a href={MHLW_QA} className={A} target="_blank" rel="noopener noreferrer">厚生労働省 重症熱性血小板減少症候群（SFTS）に関するQ&A</a>、2026年11月29日確認）。
      </p>
      <p>
        国立感染症研究所の資料も、マダニは<Hl>民家の裏山や裏庭、畑、あぜ道などにも生息</Hl>しているとしています。本記事では、芝刈りや草取りなど庭の作業のときに気をつけたいことを、公的な資料の記載から整理します。
      </p>
    </>
  ),
  conclusionTitle: "芝生や庭の手入れは、長袖・長ズボン・手袋で肌を出さずに行い、裾や袖口をしまいます。終わったら入浴して、首・耳・わきの下・足の付け根・手首・膝の裏を確かめます。咬まれていたら自分で引き抜かず、皮膚科などで取ってもらいます。",
  conclusionBody: (
    <>
      <p>厚生労働省と国立感染症研究所の資料の記載を並べると、次のとおりです。</p>
      {table}
      <p className="mt-4">
        資料が「草刈など」の服装として挙げているのは、<Hl>ズボンの裾を長靴に、袖口を手袋に、シャツの裾をズボンに入れる</Hl>ことです。芝生の上に座ったり寝転んだりする前にも、同じ考え方で肌の出る面積を減らすと、付着を防ぎやすくなります（当サイトの整理）。なお、芝生にマダニがいるかどうかは、場所や周りの環境によって違います。
      </p>
    </>
  ),
  basicsHeading: "庭のマダニについて知っておきたい4つのこと",
  basicsIntro: <p>以下は、各資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "市街地や裏庭にもいる",
      desc: "厚生労働省は郊外・市街地でも生息しているとし、国立感染症研究所の資料は民家の裏山や裏庭にも生息しているとしています。",
    },
    {
      title: "春から秋に活動が盛んになる",
      desc: "厚生労働省のQ&Aによります。目黒区も、春から秋にかけて活動が活発になるとしています。",
    },
    {
      title: "長く吸血する",
      desc: "国立感染症研究所の資料は、ダニ類の多くは長時間（10日間以上のこともある）吸血するとしています。",
    },
    {
      title: "病気を運ぶことがある",
      desc: "厚生労働省のリーフレットは、ダニが媒介する感染症として重症熱性血小板減少症候群（SFTS）、日本紅斑熱、つつが虫病などを挙げています。",
    },
  ],
  stepsHeading: "芝生・庭の手入れのときのマダニ対策4つの手順",
  stepsIntro: <p>厚生労働省・国立感染症研究所・目黒区の資料の記載にもとづく流れです。</p>,
  steps: [
    {
      title: "肌を出さない服装にする",
      desc: "長袖・長ズボン・帽子・手袋を着け、首にはタオルを巻きます。サンダルは避け、足を完全に覆う靴を履きます。目黒区は、マダニが比較的付きにくい化学繊維（ナイロン製など）の服を選ぶとしています。",
    },
    {
      title: "裾と袖口をしまう",
      desc: "国立感染症研究所の資料は、草刈などではズボンの裾を長靴の中に、シャツの袖口を軍手や手袋の中に、シャツの裾をズボンの中に入れるとしています。",
    },
    {
      title: "虫よけ剤を使う",
      desc: "マダニに使える忌避剤の有効成分はディートとイカリジンの2種類です。付着を完全に防ぐわけではないため、服装と組み合わせます。年齢による使用の制限は製品の表示に従います。",
    },
    {
      title: "作業のあとに体と服を確かめる",
      desc: "上着や作業着は家の中に持ち込まず、シャワーや入浴で、首・耳・わきの下・足の付け根・手首・膝の裏などを確認します。服に付いたダニはガムテープで取る方法も効果的とされています。",
    },
  ],
  ngHeading: "芝生のマダニ対策で避けたいこと",
  ngs: [
    {
      title: "半ズボン・サンダルでの作業は避けます",
      desc: "国立感染症研究所の資料は、半ズボンやサンダル履きは不適当としています。",
    },
    {
      title: "咬みついたマダニを無理に引き抜かないようにします",
      desc: "吸血中のマダニを無理に取り除こうとすると、口器が皮膚の中に残り化膿することがあるため、皮膚科などの医療機関で処置を受けるとされています。",
    },
    {
      title: "虫よけ剤だけに頼らないようにします",
      desc: "国立感染症研究所の資料は、忌避剤を過信せず、様々な防護手段と組み合わせて対策をとるとしています。",
    },
  ],
  proHeading: "草が伸びた庭の手入れを業者に頼む目安",
  proParas: [
    <p key="1">
      草が伸びて人が入りにくくなった庭や、空き家の庭をまとめて刈りたい場合は、草刈り業者に相談するのも一つの方法です。マダニに咬まれたあと数週間程度は体調の変化に注意し、発熱などの症状があれば医療機関を受診するとされています。各資料は<a href={MHLW_NIID} className={A} target="_blank" rel="noopener noreferrer">国立感染症研究所「マダニ対策、今できること」（厚生労働省掲載PDF）</a>、<a href={MHLW_LEAF} className={A} target="_blank" rel="noopener noreferrer">厚生労働省 蚊・ダニ対策リーフレット（PDF）</a>、<a href={MEGURO} className={A} target="_blank" rel="noopener noreferrer">目黒区 マダニにご用心</a>によります（いずれも2026年11月29日確認）。
    </p>,
    <p key="2">
      草刈りの時期は<Link href="/kusakari-jiki/" className={A}>草刈りの時期</Link>、刈払機を使うときの注意は<Link href="/karibarai-anzen/" className={A}>草刈り機（刈払機）を安全に使う</Link>、ペットと過ごす庭の注意は<Link href="/pet-to-niwa/" className={A}>ペットと庭の安全の基礎知識</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "伸びた草の刈り取りを業者に相談する",
  ctaText: "草が茂って入りにくい庭や、空き家の庭の草刈りは、業者に任せると自分で草むらに入る時間を減らせます。",
  faqHeading: "芝生のマダニでよくある質問",
  faqs: [
    {
      q: "住宅地の芝生にもマダニはいますか？",
      a: "厚生労働省は、マダニは主に森林や草地に生息しているが、郊外、市街地でも生息しているとしています。国立感染症研究所の資料も、民家の裏庭などにも生息しているとしています。",
    },
    {
      q: "マダニに注意する時期はいつですか？",
      a: "厚生労働省は、マダニの活動が盛んな春から秋にかけて刺される危険性が高まるとしています。",
    },
    {
      q: "芝刈りのときはどんな服装がよいですか？",
      a: "長袖・長ズボン・帽子・手袋で肌の露出を減らし、ズボンの裾は長靴に、袖口は手袋に入れます。厚生労働省のリーフレットは、明るい色の服を着ることも挙げています。",
    },
    {
      q: "マダニに咬まれていたらどうすればよいですか？",
      a: "自分で無理に引き抜かず、皮膚科などの医療機関で処置を受けてください。その後数週間程度は体調の変化に注意し、発熱などがあれば受診します。",
    },
  ],
  related: [
    { href: "/dogrun-shibafu/", label: "ドッグランの芝生", desc: "傷みに強い芝と尿の跡の直し方" },
    { href: "/kusakari-jiki/", label: "草刈りの時期", desc: "春から秋の作業の目安" },
    { href: "/pet-to-niwa/", label: "ペットと庭の安全の基礎知識", desc: "ペットを庭で遊ばせるときの注意" },
    { href: "/kemushi-chui/", label: "毛虫に触れたときの注意", desc: "庭で気をつけたいほかの虫" },
    { href: "/shibafu-teire/", label: "芝生の手入れの基本", desc: "芝刈りの頻度と流れ" },
  ],
};

export default function ShibafuMadaniPage() {
  return <KnowArticle data={data} />;
}
