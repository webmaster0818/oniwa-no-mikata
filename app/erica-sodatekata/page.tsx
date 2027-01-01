import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/erica-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "エリカの育て方｜水はけのよい酸性土で乾かさず、剪定は花の直後に浅く｜お庭のミカタ" },
  description: "エリカの育て方を解説します。土の選び方、水切れを防ぐ水やり、花の直後に行う剪定と切る深さ、夏の暑さへの対策、カルーナとの違いを、米国の2つの大学の資料をもとに説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "エリカの育て方",
    description: "エリカの土、水やり、剪定の時期と深さ、夏の管理を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "erica-sodatekata",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "エリカの育て方｜土と水やり、花の直後の剪定、夏越しとカルーナとの違い",
  breadcrumbLabel: "エリカの育て方",
  tagChips: ["エリカ", "ツツジ科", "常緑低木", "酸性土", "花後の剪定"],
  ldHeadline: "エリカの育て方｜土と水やり、花の直後の剪定、夏越しとカルーナとの違い",
  ldDescription: "エリカの土、水やり、剪定の時期と深さ、夏の管理を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">エリカは、<Hl>水はけのよい砂質の酸性土</Hl>に植え、根付くまで水を切らさずに育てる常緑低木です。ノースカロライナ州立大学は、乾きやすい植物なので、植えたばかりの株には回数多く、たっぷり水を与えるよう説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/erica-carnea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Erica carnea」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">剪定は<Hl>花が終わった直後</Hl>に行います。古い木の部分まで深く切ると、新しい芽が出にくくなります。エリカの仲間は700種を超え、花の時期や大きさは種類によって違います。このページは、冬から春に咲くエリカ・カルネアの資料を中心にまとめました。米国の気候を前提とした内容のため、時期は株の花の終わりに合わせて読み替えてください。</p>
  </>),
  conclusionTitle: "水はけのよい酸性土に植え、花の直後に、葉のある部分で軽く切ります。",
  conclusionBody: (<><p className="mt-4">育て方の要点を項目ごとにまとめました。</p>{table(["項目", "目安"], [["日当たり", "日なた〜半日陰。暑い地域では午後に日陰になる場所がよい"], ["土", "砂質で水はけのよい酸性土。粘土質は避ける"], ["水やり", "植えたばかりの株は回数多く、たっぷりと"], ["肥料", "養分の少ない土を好む"], ["剪定の時期", "花が終わった直後"], ["剪定の深さ", "葉のある茎を半分ほど。古い木の部分は切らない"], ["植える間隔", "30〜90cm"], ["増やし方", "株分け、挿し木"]])}<p className="text-xs mt-2 text-gray-600">出典：いずれも<a href="https://plants.ces.ncsu.edu/plants/erica-carnea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Erica carnea」</a>（エリカ・カルネアの解説、2027年1月2日確認）。</p></>),
  basicsHeading: "エリカの性質",
  basicsIntro: <p>植え場所を決める前に知っておきたい点をまとめました。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "針のように細い葉が付く", desc: "葉は3〜4枚ずつ輪になって付きます。冬も葉を落としません。" },
    { title: "花は小さなつぼ形", desc: "エリカ・カルネアは1〜3月ごろに、ピンクや白の花を咲かせます。" },
    { title: "背が低く、横に広がる種類がある", desc: "エリカ・カルネアの高さは15〜30cmほどです。時間をかけて地面を覆うため、斜面にも使われます。" },
    { title: "涼しい夏を好む", desc: "暑く乾いた環境は苦手です。米国でも南部では育てにくいとされています。" },
  ],
  stepsHeading: "エリカを植えて、翌年も咲かせる手順",
  stepsIntro: <p>苗を庭や鉢に植えてから、花後の手入れまでの流れです。</p>,
  steps: [
    { title: "水がたまらない場所を選ぶ", desc: "水はけが足りない場所では、土を盛って高くした花壇に植えます。" },
    { title: "土を整える", desc: "粘土質の土しかない場合は、ピートや粗い砂利を混ぜて改良します。" },
    { title: "植えた後は乾かさない", desc: "根付くまでは回数多く、深くまで届くように水を与えます。" },
    { title: "花が終わったら花穂の付け根で切る", desc: "花の付いていた部分を取り除き、葉のない茎が残るのを防ぎます。" },
    { title: "葉のある茎を半分ほど詰める", desc: "枝分かれが増え、まとまった株になります。" },
  ],
  ngHeading: "エリカを育てるときに避けたいこと",
  ngs: [
    { title: "古い木の部分まで切り戻すこと", desc: "古い枝からは新しい芽が出にくいとされています。葉の残る位置で止めます。" },
    { title: "何年も剪定しないこと", desc: "毎年切らないと、株の形が乱れます。" },
    { title: "水がたまる場所に植えること", desc: "水はけの悪い土では、根腐れを起こすことがあります。" },
    { title: "葉が金色や銅色の品種を強い日差しに当てること", desc: "葉焼けしやすいため、一日中日が当たる場所は避けます。" },
  ],
  proHeading: "鉢植えの水やりと、カルーナとの違い",
  proParas: [
    <p key="0">鉢は花壇より早く乾きます。アイオワ州立大学は、草花全般の鉢植えについて、<Hl>土の表面から2.5〜5cmの深さが乾いたら、鉢底から流れ出るまで与える</Hl>よう説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/care-plants-growing-containers" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Care of Plants Growing in Containers」</a>）。用土を完全に乾かすと水をはじくようになり、鉢のふちを伝って流れてしまいます。その場合は、鉢ごと20〜30分ほど水につけて湿らせます。</p>,
    <p key="1">よく似た植物に<Link href="/calluna-sodatekata/" className={A}>カルーナ</Link>があります。同じツツジ科の近い仲間で、水はけのよい酸性土を好む点は共通です。違いは<Hl>花と剪定の時期</Hl>です。ノースカロライナ州立大学は、カルーナについて、花は夏から秋、剪定は早春としています（出典：<a href="https://plants.ces.ncsu.edu/plants/calluna-vulgaris/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Calluna vulgaris」</a>）。春に咲くエリカを早春に切ると、これから咲く花を落とすことになります。苗の札で種類を確かめてから切ってください。</p>,
    <p key="2">カルーナでは、高温多湿の夏に茎が腐ることがあるとされています（出典：<a href="https://plants.ces.ncsu.edu/plants/calluna-vulgaris/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Calluna vulgaris」</a>）。エリカも暑さを苦手とするため、<Hl>夏は午後の日差しを避け、鉢の中に水をためない</Hl>ように管理します。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/erica-carnea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Erica carnea」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/calluna-vulgaris/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Calluna vulgaris」</a>（英語。近い仲間のカルーナの解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/care-plants-growing-containers" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Care of Plants Growing in Containers」</a>（英語。鉢植え全般の水やり）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "花壇の土の入れ替えや植栽を業者に相談する",
  ctaText: "花壇の広さ、水はけの状態、植えたい花を伝えます。土の入れ替えや盛り土を含むかどうかを見積もりで確かめ、比較してご検討ください。",
  faqHeading: "エリカの育て方でよくある質問",
  faqs: [
    { q: "エリカの剪定時期はいつですか？", a: "花が終わった直後が目安です。花穂の付け根で切り、葉のある茎は半分ほどに詰めます。" },
    { q: "エリカは強く切り戻せますか？", a: "古い木の部分からは新しい芽が出にくいとされています。葉のある部分で止め、毎年少しずつ切ります。" },
    { q: "エリカの土は何がよいですか？", a: "砂質で水はけのよい酸性の土が向きます。粘土質の場合は、ピートや粗い砂利を混ぜるか、高くした花壇に植えます。" },
    { q: "エリカの水やりはどのくらいですか？", a: "乾きやすい植物です。植えたばかりの株は回数多く与えます。鉢では、表面から2.5〜5cmの深さが乾いたら、底から流れ出るまで与えます。" },
    { q: "エリカとカルーナは同じですか？", a: "同じツツジ科の近い仲間ですが、別の植物です。カルーナは夏から秋に咲き、剪定は早春です。" },
  ],
  related: [
    { href: "/calluna-sodatekata/", label: "カルーナの育て方", desc: "よく似た近い仲間" },
    { href: "/kalmia-sodatekata/", label: "カルミアの育て方", desc: "酸性土を好む花木" },
    { href: "/asebi-sentei/", label: "アセビの剪定", desc: "花後に切るツツジ科の木" },
    { href: "/checkerberry-sodatekata/", label: "チェッカーベリーの育て方", desc: "酸性土で育つ低い常緑樹" },
    { href: "/groundcover-erabikata/", label: "グランドカバーの選び方", desc: "地面を覆う植物の比較" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
