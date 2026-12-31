import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/lamium-sodatekata/";
const A = "text-[#2D7F3E] underline";
const WISC = "https://hort.extension.wisc.edu/articles/spotted-deadnettle-lamium-maculatum/";
const NCSU = "https://plants.ces.ncsu.edu/plants/lamium-maculatum/";

export const metadata: Metadata = {
  title: { absolute: "ラミウムの育て方｜半日陰で水はけのよい土に。蒸れて傷んだら夏に切り戻す｜お庭のミカタ" },
  description: "ラミウム（ラミウム・マクラツム）の育て方を、米国ウィスコンシン大学とノースカロライナ州立大学の普及資料をもとに解説します。日当たり、土、植え付けの間隔、夏の切り戻し、増やし方、広がりすぎの防ぎ方を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ラミウムの育て方",
    description: "ラミウムは半日陰で育つ斑入り葉の多年草です。水はけのよい土に植え、夏に葉が傷んだら切り戻します。",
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
  slug: "lamium-sodatekata",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "ラミウムの育て方｜半日陰に植え、夏に傷んだ葉は切り戻す",
  breadcrumbLabel: "ラミウムの育て方",
  tagChips: ["ラミウム", "シソ科", "多年草", "グランドカバー", "半日陰"],
  ldHeadline: "ラミウムの育て方｜半日陰に植え、夏に傷んだ葉は切り戻す",
  ldDescription: "ラミウムは半日陰で育つ斑入り葉の多年草です。水はけのよい土に植え、夏に葉が傷んだら切り戻します。",
  lead: (<>
    <p className="mb-4">ラミウムは、<Hl>半日陰</Hl>の地面を覆う斑入り葉の多年草です。ウィスコンシン大学の資料は、腐植が多く、<Hl>湿り気があって水はけのよい土</Hl>を勧めています。土が湿りすぎると、株元や茎が腐ることがあります（出典：<a href={WISC} className={A} target="_blank" rel="noopener noreferrer">Wisconsin Horticulture「Spotted deadnettle」</a>、2026年12月23日確認）。</p>
    <p className="mb-4">高温多湿の地域では、<Hl>真夏に葉が傷む</Hl>ことがあります。その場合は、茎を<Hl>切り戻すと新しい葉が伸びます</Hl>。ノースカロライナ州立大学も同じ方法を示しています（出典：<a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">NC State Extension Plant Toolbox「Lamium maculatum」</a>、2026年12月23日確認）。このページでは、ラミウム・マクラツムという種類について説明します。</p>
  </>),
  conclusionTitle: "半日陰と水はけを確保し、夏の切り戻しで株を更新します。",
  conclusionBody: (<><p className="mt-4">育て方の条件を項目ごとにまとめました。ウィスコンシン州は冷涼な地域、ノースカロライナ州は夏に蒸し暑くなる地域で、花の時期や日なたへの耐え方はそれぞれの州での目安です。日本の気候に合わせた資料は見つかっておらず、暑さの厳しい地域では当てはまらない場合があります。</p><>{table(["項目", "内容", "資料"], [["日当たり", "半日陰が最適。日陰でも育つ", "両大学"], ["土", "腐植が多く、湿り気があり水はけがよい", "ウィスコンシン大学"], ["苦手な条件", "踏み固められた土、過湿、高温多湿", "両大学"], ["植え付け間隔", "早く覆う場合は約15〜25cm", "ノースカロライナ州立大学"], ["大きさ", "高さ約8〜23cm、幅約60cm", "ノースカロライナ州立大学"], ["花", "晩春〜初夏。秋までまばらに咲く", "ウィスコンシン大学"], ["増やし方", "挿し芽、株分け（生育期ならいつでも）", "ウィスコンシン大学"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={WISC} className={A} target="_blank" rel="noopener noreferrer">Wisconsin Horticulture（ウィスコンシン大学）</a>、<a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">NC State Extension Plant Toolbox</a>（2026年12月23日確認）。インチ・フィートの記載を当サイトで換算しました。</p></></>),
  basicsHeading: "ラミウムの性質と品種の選び方",
  basicsIntro: (<><p>原産地はヨーロッパ、西アジア、北アフリカです。葉はイラクサに似ていますが、とげはありません。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "茎が地面について広がる", desc: "はう茎の節から根が出て、密なマット状になります。雑草を抑え、球根の枯れた葉を隠す使い方ができます。" },
    { title: "暖かい地域では冬も葉が残る", desc: "寒い地域では地上部が枯れ、暖かい地域では常緑になることがあります。" },
    { title: "銀葉の品種は少し明るい場所へ", desc: "葉の色を保つために、銀葉の品種は光を多めに必要とします。「ビーコンシルバー」は、緑の縁取りのある銀灰色の葉をもつ品種です。" },
    { title: "黄葉の品種は日差しに注意", desc: "「オーレア（Aureum）」は半日陰〜日陰で葉色がよく、日が強いと葉が焼けることがあります。" },
  ],
  stepsHeading: "ラミウムを植えて広げる手順",
  stepsIntro: <p>木の下や建物の東側など、直射日光が長く当たらない場所を想定しています。</p>,
  steps: [
    { title: "土をほぐして有機物を混ぜる", desc: "踏み固められた土では育ちません。植える範囲の土を掘り返し、腐葉土などを混ぜます。" },
    { title: "約15〜25cm間隔で苗を植える", desc: "早く覆いたい場合の間隔です。自然に広がるため、急がない場合は間隔を広げられます。" },
    { title: "根づくまで水を切らさない", desc: "育った株は乾燥にも耐えますが、土が乾ききると葉が焼けたように傷むことがあります。" },
    { title: "夏に傷んだ茎を切り戻す", desc: "葉が少なくなった部分を短く刈ると、新しい葉が伸びます。" },
    { title: "はみ出した茎を取り除く", desc: "花壇の外や小さな草花の上へ伸びた茎は、生育期の間にいつでも切るか引き抜きます。" },
  ],
  ngHeading: "ラミウムの管理で避けたいこと",
  ngs: [
    { title: "人が歩く場所に植えること", desc: "踏まれる場所には向きません。歩く部分には踏み石を置くか、踏まれても育つ別の植物を選びます。" },
    { title: "水はけの悪い場所に植えること", desc: "過湿は株元や茎の腐れを招きます。多くの品種は、湿った土では冬にも傷みやすくなります。" },
    { title: "小さな草花の隣に植えたままにすること", desc: "背の低い多年草を覆ってしまうことがあります。大きめのギボウシやシダなど、株の大きな植物と組み合わせます。" },
  ],
  proHeading: "広がりすぎを防ぐ方法と、ほかのグランドカバーとの使い分け",
  proParas: [
    <p key="0">広がり方の評価は、資料によって異なります。ノースカロライナ州立大学は、勢いよく育つものの抑えやすいとし、ウィスコンシン大学は、周りの低い植物を覆うほど旺盛で、こぼれ種でも増えるとしています。品種の葉色はこぼれ種では受け継がれないため、同じ葉色を保ちたい場合は、違う色の芽生えを早めに抜きます。</p>,
    <p key="1">日なたや人が歩く場所には、別の植物が適しています。場所ごとの選び方は<Link href="/groundcover-erabikata/" className={A}>グランドカバープランツの選び方</Link>、日陰で和風の庭に合わせる場合は<Link href="/tamaryu-uekata/" className={A}>タマリュウの植え方</Link>で解説しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={WISC} className={A} target="_blank" rel="noopener noreferrer">ウィスコンシン大学マディソン校 普及部門 Wisconsin Horticulture「Spotted deadnettle, Lamium maculatum」</a></li>
        <li><a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学（NC State Extension）Plant Toolbox 「Lamium maculatum」</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "雑草の多い日陰をグランドカバーに替える作業を相談する",
  ctaText: "植える前の草取りと土の改良を含めて依頼する場合は、広さと日の当たる時間を伝え、植え付け後の管理方法も確認したうえで見積もりを比較してご検討ください。",
  faqHeading: "ラミウムの育て方でよくある質問",
  faqs: [
    { q: "ラミウムが夏に枯れたようになるのはなぜですか？", a: "高温多湿で葉が傷んだ可能性があります。茎を切り戻すと、新しい葉が伸びることが期待できます。土が湿り続けている場合は、株元の腐れも確かめます。" },
    { q: "ラミウムの増やし方を教えてください。", a: "花のついていない株元の茎を挿すか、株を分けます。地面についた茎から根が出ているため、切り離して植えることもできます。" },
    { q: "ラミウムは日なたで育ちますか？", a: "最適なのは半日陰です。涼しい地域では日なたでも育つとされていますが、日が強すぎると葉焼けの原因になります。" },
    { q: "ラミウムは踏んでも大丈夫ですか？", a: "踏まれる場所には向きません。人の通りが少ない場所に植えることが勧められています。" },
  ],
  related: [
    { href: "/fukkiso-sodatekata/", label: "フッキソウの育て方", desc: "日陰に15〜30cm間隔で植える下草" },
    { href: "/mint-sentei/", label: "ミントの剪定", desc: "芽先の摘み取りと切り戻し、広がりの抑え方" },
    { href: "/groundcover-erabikata/", label: "グランドカバープランツの選び方", desc: "場所に合う地被植物の考え方" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "日当たりの少ない庭の植物選び" },
    { href: "/tamaryu-uekata/", label: "タマリュウの植え方", desc: "日陰に使える常緑の地被植物" },
    { href: "/himeiwadaresou/", label: "ヒメイワダレソウの注意点", desc: "日なたで広がる地被植物" },
    { href: "/shukkonso-ichinenso/", label: "宿根草と一年草の使い分け", desc: "花壇の植物の組み合わせ" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
