import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/guava-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "グァバの育て方｜冬は10℃以上で寒風を避け、毎年軽く切って低く保つ｜お庭のミカタ" },
  description: "グァバ（グアバ）の育て方を解説します。冬越しの温度、葉がしおれる原因、植え付けの手順、実がなるまでの年数、木を低く保つ剪定、ストロベリーグアバの注意点を、公的機関と大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "グァバの育て方",
    description: "グァバの冬越し、植え付け、剪定、収穫を、新潟県都市緑花センターとフロリダ大学の資料をもとに整理した記事です。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const table = (head: string[], rows: string[][]) => (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          {head.map((h) => (
            <th key={h} className="border px-2 py-2 text-left">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const data: KnowArticleData = {
  slug: "guava-sodatekata",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "グァバの育て方｜冬越しの温度、葉がしおれる原因、実がなるまでの年数と剪定",
  breadcrumbLabel: "グァバの育て方",
  tagChips: ["グァバ", "グアバ", "熱帯果樹", "鉢植え", "冬越し"],
  ldHeadline: "グァバの育て方｜冬越しの温度、葉がしおれる原因、実がなるまでの年数と剪定",
  ldDescription: "グァバの冬越し、植え付け、剪定、収穫を、新潟県都市緑花センターとフロリダ大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">グァバは、<Hl>冬に10℃以上を保てる場所</Hl>で管理する果樹です。新潟県都市緑花センターは、寒風に当てたり低温の続く場所に置いたりすると、根が傷んで葉が落ちると回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=190" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「グアバ」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">木は放っておくと高さ6mほどになることがあります。フロリダ大学は、<Hl>毎年軽く剪定して2.4m以下に保つ</Hl>方法を勧めています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/edibles/fruits/guava/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Guava」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "冬は10℃以上の場所に置き、毎年の軽い剪定で低く保ちます。",
  conclusionBody: (<><p className="mt-4">育て方の要点を項目ごとにまとめました。</p>{table(["項目", "目安"], [["冬の温度", "10℃以上が望ましい。寒風と暖房の乾燥を避ける"], ["よく育つ温度", "23〜28℃。16℃を下回ると成長が遅くなる"], ["日当たり", "日なた"], ["苗の選び方", "高さ60cm〜1.2mの鉢苗。種からは勧められていない"], ["剪定", "毎年軽く。高さ2.4m以下が目安"], ["実がなるまで", "木の年齢で3〜4年"]])}<p className="text-xs mt-2 text-gray-600">出典：冬の温度は<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=190" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「グアバ」</a>、そのほかは<a href="https://gardeningsolutions.ifas.ufl.edu/plants/edibles/fruits/guava/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Guava」</a>（いずれも2027年1月2日確認）。</p></>),
  basicsHeading: "グァバの性質",
  basicsIntro: <p>フロリダ大学の資料から、育てる前に知っておきたい点をまとめました。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "中南米の熱帯が原産の小高木", desc: "幹は1本のことも、株元から数本立つこともあります。" },
    { title: "花は白く、実は緑から黄色", desc: "花の直径は2.5cmほどです。果肉は白、黄、ピンク、赤と品種で違います。" },
    { title: "若い木ほど寒さに弱い", desc: "若い木は、-2℃を下回ると枯れることがあるとされています。" },
    { title: "乾燥や風にはある程度耐える", desc: "短い間なら水につかっても耐えますが、何度も水がたまる場所は避けます。" },
  ],
  stepsHeading: "グァバの苗を植える手順",
  stepsIntro: <p>フロリダ大学が示す、庭に植える場合の流れです。霜の降りる地域では鉢植えにし、冬は室内へ移します。</p>,
  steps: [
    { title: "根詰まりしていない苗を選ぶ", desc: "小さな鉢に大きな木が入った苗は、根が固まっていることがあります。" },
    { title: "いちばん暖かい場所を選ぶ", desc: "日なたを選びます。敷地の中で低い場所は、冷えやすいため避けます。" },
    { title: "広く穴を掘る", desc: "穴の幅は鉢の直径の3〜4倍、深さは鉢の3倍が目安です。掘った土を戻し、株元が周りの地面と同じか少し高くなるように植えます。" },
    { title: "すぐに水を与える", desc: "根の周りの土を軽く押さえてから、水を与えます。" },
    { title: "株元を覆う", desc: "マルチング材を5〜15cmの厚さに敷きます。幹から20〜30cmは空けておきます。" },
  ],
  ngHeading: "グァバを育てるときに避けたいこと",
  ngs: [
    { title: "冬に玄関先などの冷える場所へ置くこと", desc: "新潟県都市緑花センターは、葉がしおれた株の原因として、玄関先で管理したことを挙げています。" },
    { title: "ストーブのそばに置くこと", desc: "乾燥の害が出やすくなります。暖房器具からは十分に離します。" },
    { title: "種から育てて実を待つこと", desc: "親と同じ性質にならず、実がなるまで何年もかかることがあります。" },
    { title: "幹のすぐそばまで芝生にすること", desc: "芝刈り機や芝の肥料で木が傷むことがあります。幹の周り60cmは草のない状態にします。" },
  ],
  proHeading: "冬に葉がしおれたときの対処と、剪定・収穫の考え方",
  proParas: [
    <p key="0">冬に葉がしおれたら、まず置き場所を見直します。新潟県都市緑花センターは、高さ60cmほどの木への相談に、<Hl>今より暖かい場所へ移し、ストーブのある部屋では上から大きなポリ袋をかぶせる</Hl>よう回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=190" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「グアバ」</a>）。袋は、部屋の乾燥から葉を守るためのものです。</p>,
    <p key="1">剪定について、フロリダ大学の解説は「毎年軽く」とするだけで、切る月は書かれていません（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/edibles/fruits/guava/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Guava」</a>）。実が付くのは木の年齢で3〜4年たってからです。同州では、夏に主な収穫があり、早春にも少し採れます。<Hl>赤い果肉の品種は、皮が薄い緑から黄色に変わったころ</Hl>が採りごろで、採った後に室温で熟させます。</p>,
    <p key="2">苗を買うときは名前を確かめてください。「ストロベリーグアバ」や「キバンジロウ」として売られるテリハバンジロウは、グァバとは別の種類です。環境省の外来種リストでは<Hl>「防除推進外来種」</Hl>とされ、小笠原や南西諸島では特に注意が必要とされています。実を食べた鳥が種を運ぶため、自然の残る場所の近くには持ち込まないよう求められています（出典：<a href="https://www.env.go.jp/nature/intro/2outline/list/list_plants.xlsx" className={A} target="_blank" rel="noopener noreferrer">環境省「我が国の生態系等に被害を及ぼすおそれのある外来種リスト（第2版）＜植物＞」</a>）。</p>,
    <p key="3">暖かい地域の果樹では、<Link href="/lychee-sodatekata/" className={A}>ライチの育て方</Link>も冬の温度が要点になります。鉢の植え替えは<Link href="/hachiue-uekae-jiki/" className={A}>鉢植えの植え替え時期</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=190" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「グアバ」</a>（冬越しと葉のしおれ）</li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/plants/edibles/fruits/guava/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Guava」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://www.env.go.jp/nature/intro/2outline/list/list_plants.xlsx" className={A} target="_blank" rel="noopener noreferrer">環境省「我が国の生態系等に被害を及ぼすおそれのある外来種リスト（第2版）＜植物＞」</a>（テリハバンジロウの区分。リストの記載を要約）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "果樹の剪定や植え替えを業者に相談する",
  ctaText: "木の高さ、地植えか鉢植えか、冬の置き場所を伝えます。熱帯果樹を扱った経験があるかも確かめ、見積もりを比較してご検討ください。",
  faqHeading: "グァバの育て方でよくある質問",
  faqs: [
    { q: "グァバの冬越しは何℃必要ですか？", a: "新潟県都市緑花センターは、10℃以上が望ましいと回答しています。寒風と暖房による乾燥も避けます。" },
    { q: "グァバは何年で実がなりますか？", a: "フロリダ大学は、木の年齢で3〜4年ごろから実を確かめるよう説明しています。種から育てると、さらに年数がかかることがあります。" },
    { q: "グァバの剪定はどのくらい切りますか？", a: "毎年軽く切り、高さ2.4m以下に保つ方法が勧められています。資料に、切る月の記載はありません。" },
    { q: "グァバの葉がしおれる原因は何ですか？", a: "冬なら、寒風や低温で根が傷んだことが考えられます。暖かい場所に移し、暖房の風が当たらないようにします。" },
    { q: "グァバとストロベリーグアバは同じですか？", a: "別の種類です。ストロベリーグアバ（テリハバンジロウ）は、環境省のリストで防除推進外来種とされています。" },
  ],
  related: [
    { href: "/lychee-sodatekata/", label: "ライチの育て方", desc: "冬の温度が要点の熱帯果樹" },
    { href: "/lemon-sodatekata/", label: "レモンの育て方", desc: "寒さに注意したい果樹" },
    { href: "/jaboticaba-sodatekata/", label: "ジャボチカバの育て方", desc: "幹に実がなる熱帯果樹" },
    { href: "/hachiue-uekae-jiki/", label: "鉢植えの植え替え時期", desc: "根詰まりの見分け方" },
    { href: "/biwa-sodatekata/", label: "びわの育て方", desc: "常緑の果樹" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
