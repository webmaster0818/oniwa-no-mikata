import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/lantana-sodatekata/";
const A = "text-[#2D7F3E] underline";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";
const LIST = "https://www.env.go.jp/nature/intro/2outline/list/list2_plants.pdf";
const CHUI = "https://www.env.go.jp/nature/intro/2outline/list/detail_sho.pdf";
const NIES = "https://www.nies.go.jp/biodiversity/invasive/DB/detail/80960.html";

export const metadata: Metadata = {
  title: {
    absolute: "ランタナの育て方｜日当たりの良い場所で育て、小さな苗の冬は室内へ。挿し木は6〜7月、種子の誤食と野外への広がりに注意｜お庭のミカタ",
  },
  description:
    "ランタナの置き場所、冬越し、挿し木の時期と、種子の毒・とげ・野外への広がりの注意点を、大和市の園芸相談の事例、環境省の外来種の資料、国立環境研究所の侵入生物データベースをもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ランタナの育て方",
    description:
      "大和市の園芸相談の事例は、ランタナは茎の太さが直径2〜3cmになれば南側に置いて冬越しでき、10cm位の苗は室内に取り込むと回答しています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const FACT_ROWS: string[][] = [
  ["育つ場所", "日当たりを好むが、多少の日陰でも生育する", "環境省 外来種リスト"],
  ["土", "やや湿った、肥沃度が中程度の土壌で最も良く生育する", "環境省 注意事項"],
  ["大きさ", "2〜5m。常緑低木で半つる性。茎や枝に下向きの小さなとげがある", "国立環境研究所"],
  ["冬越し（大きな株）", "鉢植えで5〜6年経ち、茎の直径が2〜3cmになれば、日当たりの良い南側で冬越しできる", "大和市"],
  ["冬越し（小さな苗）", "10cm位では無理なので室内に取り込む", "大和市"],
  ["挿し木", "枝が伸びている6〜7月がよくつく", "大和市"],
  ["毒性", "果実は食べられるが、種子に毒があるため誤食が懸念される", "環境省 外来種リスト"],
];

const fact = (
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
        {FACT_ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">2026年12月15日に4つの資料を開き、当サイトで項目ごとに並べました。環境省の注意事項と国立環境研究所のページは、以前の区分（要注意外来生物）の時点の資料です。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "lantana-sodatekata",
  published: "2026-12-15",
  updatedLabel: "2026年12月15日",
  h1: "ランタナの育て方｜日当たりの良い場所で育て、小さな苗の冬は室内へ。挿し木は6〜7月、種子の誤食と野外への広がりに注意",
  breadcrumbLabel: "ランタナの育て方",
  tagChips: ["ランタナ", "冬越し", "挿し木", "種子の毒", "外来種"],
  ldHeadline: "ランタナの育て方｜日当たりの良い場所で育て、小さな苗の冬は室内へ。挿し木は6〜7月、種子の誤食と野外への広がりに注意",
  ldDescription: "ランタナの置き場所・冬越し・挿し木と、育てる際の注意点を、公的な資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        ランタナは日当たりの良い場所で育て、小さな苗の冬は室内に取り込みます。大和市の園芸相談の事例は、<Hl>茎の直径が2〜3cmになれば日当たりの良い南側で冬越しでき、10cm位の苗は室内に取り込む</Hl>と回答しています（出典：<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>、2026年12月15日確認）。
      </p>
      <p>
        丈夫な一方で、環境省の外来種リストに「防除推進外来種」として掲載されている植物です。<Hl>種子に毒があり、果実を鳥が運んで野外に広がる</Hl>とされています（出典：<a href={LIST} className={A} target="_blank" rel="noopener noreferrer">環境省 生態系被害防止外来種リスト 植物（PDF）</a>、2026年12月15日確認）。育て方とあわせて、広げないための管理を整理します。
      </p>
    </>
  ),
  conclusionTitle: "日当たりの良い場所で育て、冬は小さな苗を室内に取り込みます。挿し木は6〜7月に行います。実は残さず摘み取り、子どもの手が届く場所や自然の多い地域の庭では、品種と置き場所を選びます。",
  conclusionBody: (
    <>
      <p className="mt-4">育て方と注意点に関する資料の内容は次のとおりです。</p>
      {fact}
    </>
  ),
  basicsHeading: "ランタナを植える前に確認しておきたい4つの点",
  basicsIntro: <p>大きさ・寒さ・毒・広がり方について、資料にある内容を整理しました。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "2m以上に育つ常緑の低木",
      desc: "国立環境研究所のデータベースは、長さ2〜5mの常緑低木で、半つる性としています。花壇の草花として小さな苗を植えても、暖かい地域では木として大きくなります。",
    },
    {
      title: "寒い地域では鉢で育てる",
      desc: "環境省の外来種リストは、暖帯域では露地で、温帯域では温室の鉢植えや夏の花壇に使われているとしています。冬に取り込めるよう、寒い地域では鉢植えを選びます。",
    },
    {
      title: "種子に毒がある",
      desc: "環境省の外来種リストは、種子に毒があるため誤食が懸念されるとしています。国立環境研究所のデータベースは、子どもが種子を食べると死ぬことがあるとしています。",
    },
    {
      title: "鳥が実を運んで広がる",
      desc: "環境省の外来種リストは、果実は鳥によって運ばれ、日本でも野生化しているとしています。分布は本州（関東以西）・四国・九州・南西諸島・小笠原です。",
    },
  ],
  stepsHeading: "ランタナの育て方の手順",
  stepsIntro: <p>植え付けから冬越しまでの流れに沿って整理しました。</p>,
  steps: [
    {
      title: "品種を確かめて選ぶ",
      desc: "環境省の外来種リストは、園芸品種の中には結実しない種類もあるとし、温暖で生物多様性の保全上重要な地域では、そうした種類を用いるとしています。",
    },
    {
      title: "日当たりの良い場所に植える",
      desc: "日当たりを好み、多少の日陰でも生育します。とげがあるため、通路や出入口のすぐ脇は避けます。",
    },
    {
      title: "伸びた枝を切って大きさを抑える",
      desc: "半つる性で長く伸びるため、通路や隣地に広がる前に切り戻します。とげで手を傷つけないよう、手袋を着けて作業します。",
    },
    {
      title: "実が付いたら摘み取る",
      desc: "花の後にできる実は、色づく前に摘み取ります。種子の誤食と、鳥による持ち出しを防ぐためです。",
    },
    {
      title: "6〜7月に挿し木で増やす",
      desc: "大和市の事例は、枝が伸びている時期の6〜7月がよくつくと回答しています。増やした株は自宅の庭や鉢の中で管理します。",
    },
    {
      title: "小さな苗は冬に室内へ入れる",
      desc: "植えたばかりの10cm位の苗は室内に取り込みます。5〜6年経って茎が太くなった鉢は、冬でも日当たりの良い南側に置きます。",
    },
  ],
  ngHeading: "ランタナで避けたいこと",
  ngs: [
    {
      title: "実を付けたままにすることは避けます",
      desc: "種子に毒があり、果実は鳥に運ばれます。子どもやペットのいる庭では、実が付く前に花がらを切ります。",
    },
    {
      title: "株や枝を野外に捨てることは避けます",
      desc: "環境省の注意事項は、栽培できなくなった場合は野外へ遺棄せず、適切な処分を行うことが必要としています。茎の根本や発根した茎からは再生するとしています。",
    },
    {
      title: "空き地や海岸の近くに植え広げることは避けます",
      desc: "環境省の外来種リストは、特に問題となる環境として暖地の海岸を挙げています。敷地の外へ枝や種子が出ない場所で管理します。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      庭のランタナが大株になり、とげのある枝が通路をふさいでいる場合や、根元から取り除きたい場合は、掘り取りと処分を含めて業者に相談してください。環境省の注意事項は、防除の方法に手作業による引き抜きなどを挙げています（出典：<a href={CHUI} className={A} target="_blank" rel="noopener noreferrer">環境省 要注意外来生物に係る情報及び注意事項（PDF）</a>、2026年12月15日確認）。
    </p>,
    <p key="2">
      毒のある庭木の扱いは<Link href="/kyochikuto-doku/" className={A}>キョウチクトウの毒</Link>に、子どもがいる庭の安全は<Link href="/kodomo-niwa-anzen/" className={A}>子どもと庭遊びの安全対策</Link>に整理しています。形態と分布は国立環境研究所のデータベースによります（出典：<a href={NIES} className={A} target="_blank" rel="noopener noreferrer">国立環境研究所 侵入生物データベース ランタナ</a>、2026年12月15日確認）。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月15日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a></li>
        <li><a href={LIST} className={A} target="_blank" rel="noopener noreferrer">環境省 生態系被害防止外来種リスト 植物（PDF）</a></li>
        <li><a href={CHUI} className={A} target="_blank" rel="noopener noreferrer">環境省 要注意外来生物に係る情報及び注意事項（PDF）</a></li>
        <li><a href={NIES} className={A} target="_blank" rel="noopener noreferrer">国立環境研究所 侵入生物データベース ランタナ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "広がったランタナの剪定や抜き取りを業者に相談する",
  ctaText: "とげのある大株の剪定や抜き取りは、処分まで対応できる業者を比較して相談できます。",
  faqHeading: "ランタナの育て方でよくある質問",
  faqs: [
    {
      q: "ランタナは外で冬越しできますか？",
      a: "大和市の園芸相談の事例は、鉢植えで5〜6年経ち、茎の直径が2〜3cmになれば、冬でも日当たりの良い南側に置いて冬越しできると回答しています。10cm位の苗は室内に取り込むとしています。",
    },
    {
      q: "ランタナの挿し木はいつ行いますか？",
      a: "大和市の事例は、枝が伸びている時期の6〜7月がよくつくと回答しています。",
    },
    {
      q: "ランタナには毒がありますか？",
      a: "環境省の外来種リストは、果実は食べられるものの種子に毒があり、葉にも草食動物に有毒な成分が含まれるとしています。子どもやペットが口にしないよう、実は摘み取ってください。",
    },
    {
      q: "ランタナを庭に植えることは禁止されていますか？",
      a: "環境省の外来種リストでは「防除推進外来種」に区分されており、リストの特定外来生物の欄に印はありません。植える場合は、野外に広げない管理が求められます。",
    },
    {
      q: "ランタナを処分するときの注意点はありますか？",
      a: "環境省の注意事項は、野外へ遺棄せず適切に処分することが必要としています。切った枝と実は袋に入れ、自治体の分別に従って出してください。",
    },
  ],
  related: [
    { href: "/santanka-sodatekata/", label: "サンタンカの育て方", desc: "酸性土と冬の温度" },
    { href: "/pentas-sodatekata/", label: "ペンタスの育て方", desc: "晩春の植え付けと冬越し" },
    { href: "/rurimatsuri-sentei/", label: "ルリマツリの剪定", desc: "冬の終わりの切り戻しと、かぶれを防ぐ手袋" },
    { href: "/duranta-sodatekata/", label: "デュランタの育て方", desc: "5℃以上の冬越しと花後の剪定、実の毒" },
    { href: "/kyochikuto-doku/", label: "キョウチクトウの毒", desc: "毒のある庭木の扱い" },
    { href: "/kodomo-niwa-anzen/", label: "子どもと庭遊びの安全対策", desc: "植物と設備の確認" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "用土と挿した後の管理" },
    { href: "/hibiscus-sentei/", label: "ハイビスカスの剪定", desc: "寒さに弱い花木の手入れ" },
    { href: "/kanyo-shokubutsu-soto/", label: "観葉植物を屋外に出すときの注意", desc: "寒い時期の取り込み" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
