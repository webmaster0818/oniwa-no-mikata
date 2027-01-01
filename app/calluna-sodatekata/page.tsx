import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/calluna-sodatekata/";
const A = "text-[#2D7F3E] underline";
const VT = "https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/3010/3010-1489/3010-1489.html";
const NCSU = "https://plants.ces.ncsu.edu/plants/calluna-vulgaris/";

export const metadata: Metadata = {
  title: { absolute: "カルーナの育て方｜水はけのよい酸性土に植え、肥料は控えめ。剪定は葉のある部分で軽く｜お庭のミカタ" },
  description: "カルーナ（ギョリュウモドキ）の育て方を、米国バージニア工科大学とノースカロライナ州立大学の普及資料をもとに解説します。土の酸度と水はけ、日当たり、水やり、肥料の量、剪定の時期と切る深さ、夏の蒸れを説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "カルーナの育て方",
    description: "カルーナは水はけのよい酸性の土で育てる常緑低木です。肥料は控えめにし、剪定は葉の残る部分で軽く行います。",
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
  slug: "calluna-sodatekata",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "カルーナの育て方｜水はけのよい酸性土、控えめな肥料、葉を残す軽い剪定",
  breadcrumbLabel: "カルーナの育て方",
  tagChips: ["カルーナ", "ツツジ科", "常緑低木", "酸性土", "夏〜秋の花"],
  ldHeadline: "カルーナの育て方｜水はけのよい酸性土、控えめな肥料、葉を残す軽い剪定",
  ldDescription: "カルーナは水はけのよい酸性の土で育てる常緑低木です。肥料は控えめにし、剪定は葉の残る部分で軽く行います。",
  lead: (<>
    <p className="mb-4">カルーナは、<Hl>水はけがよく有機物の多い酸性の土</Hl>に植えます。バージニア工科大学の資料は、水はけのよい土を絶対条件とし、粘土質の土では弱るとしています。肥料は控えめにし、<Hl>与えすぎると株が枯れます</Hl>（出典：<a href={VT} className={A} target="_blank" rel="noopener noreferrer">Virginia Cooperative Extension「Heather」</a>、2026年12月23日確認）。</p>
    <p className="mb-4">苦手なのは<Hl>暑さと湿気</Hl>です。ノースカロライナ州立大学の植物データベースは、高温多湿の夏に茎の腐れが起こるとしています（出典：<a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">NC State Extension Plant Toolbox「Calluna vulgaris」</a>、2026年12月23日確認）。日本の暖かい地域では、夏に蒸れない場所を選ぶことが栽培の要点になります。</p>
  </>),
  conclusionTitle: "土と水はけを先に整え、肥料と剪定は控えめにします。",
  conclusionBody: (<><p className="mt-4">2つの大学の資料に記載された栽培条件を並べました。</p><>{table(["項目", "バージニア工科大学", "ノースカロライナ州立大学"], [["日当たり", "日なた〜半日陰（日なたで花が最も多い）", "日なた〜半日陰"], ["土", "酸性。水はけと有機物が必要", "酸性（pH6.0未満）。砂質や石の多い土"], ["水", "普通〜やや湿り気。乾燥が続くときは水やり", "土を乾かしきらない"], ["肥料", "控えめ。過剰は枯死の原因", "ほとんど必要としない"], ["剪定", "花の後に、花がらと枝先を軽く切る", "早春に切り、間延びを防ぐ"], ["高さ", "約15〜76cm", "約10〜60cm（より高くなる品種もある）"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={VT} className={A} target="_blank" rel="noopener noreferrer">Virginia Cooperative Extension</a>、<a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">NC State Extension</a>（2026年12月23日確認）。インチ・フィートの記載を当サイトでセンチメートルに換算しました。どちらも米国の気候を前提とした資料です。</p></></>),
  basicsHeading: "カルーナの性質と、エリカとの違い",
  basicsIntro: (<><p>カルーナは、ヨーロッパなどを原産とするツツジ科の常緑低木です。英語ではヘザー（heather）と呼ばれます。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "エリカとは属が異なる", desc: "バージニア工科大学の資料名は、ヒース（エリカ属の数種）とヘザー（カルーナ）を分けて表記しています。カルーナ属の学名は Calluna vulgaris です。" },
    { title: "花は晩夏から秋", desc: "花色は白、桃、藤、赤などがあり、咲く時期は品種によって異なります。登録された品種は700を超えます（バージニア工科大学）。" },
    { title: "葉の色も観賞できる", desc: "季節と品種によって、緑、黄、橙、赤、銀色へと変わります。葉は長さ数ミリで、うろこのように並びます（バージニア工科大学）。" },
    { title: "低く広がって地面を覆う", desc: "生長は遅く、横幅は60cm以上に広がります。花壇の縁、斜面、ロックガーデンでのまとめ植えに向きます。" },
  ],
  stepsHeading: "カルーナを植えて育てる手順",
  stepsIntro: <p>庭植えを想定した手順です。鉢植えの場合も、土と水はけの考え方は同じです。</p>,
  steps: [
    { title: "風が通る明るい場所を選ぶ", desc: "花を多く咲かせるには日なたが適しています。夏に熱と湿気がこもる壁ぎわは避けます。" },
    { title: "水のたまらない酸性の土を用意する", desc: "粘土質の庭では、植える部分を高くして有機物を混ぜ、雨の後に水が残らないことを確かめます。" },
    { title: "株の間を30〜90cmあける", desc: "ノースカロライナ州立大学が示す植え付け間隔です。品種ごとの広がりに合わせて調整します。" },
    { title: "乾燥が続くときに水を与える", desc: "土を完全に乾かさないように管理します。水がたまる状態も根を傷めるため、表面の乾き方を見て与えます。" },
    { title: "枝先を軽く切る", desc: "花がらと枝先だけを切り、葉のついた部分を必ず残します。" },
  ],
  ngHeading: "カルーナを枯らす原因になりやすい管理",
  ngs: [
    { title: "肥料を多く与えること", desc: "バージニア工科大学は、肥料の与えすぎで株が枯れるとしています。生長が遅くても、量を増やして補おうとしないようにします。" },
    { title: "葉のない部分まで深く切ること", desc: "葉のない枝だけが残る強い剪定は勧められていません。高さを抑える場合も、毎年の軽い剪定で維持します。" },
    { title: "粘土質の土にそのまま植えること", desc: "水はけの悪い土では株が弱ります。石灰を混ぜて土をアルカリ性に傾けることも、酸性を好む性質に合いません。" },
  ],
  proHeading: "剪定は「花の後」と「早春」のどちらがよいか",
  proParas: [
    <p key="0">2つの資料で、剪定の時期の書き方が異なります。バージニア工科大学は花の後、ノースカロライナ州立大学は早春としています。カルーナの花は晩夏から秋に咲くため、花の後から翌年の早春までの間に、花がらと枝先を軽く切る作業と整理できます。寒さの厳しい地域では、冬の直前に切ることを避け、早春まで待つ方法が安全です。この地域による使い分けは、当サイトの考え方です。</p>,
    <p key="1">病害虫では、ノースカロライナ州立大学がカイガラムシとハダニを挙げています。ハダニの見分け方は<Link href="/hadani-kujo/" className={A}>ハダニの駆除</Link>で解説しています。同じツツジ科で酸性の土を好む低木には<Link href="/azalea-sodatekata/" className={A}>アザレア</Link>や<Link href="/asebi-sentei/" className={A}>アセビ</Link>があり、植える場所をまとめると土の管理がしやすくなります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={VT} className={A} target="_blank" rel="noopener noreferrer">Virginia Cooperative Extension, Virginia Tech, and Virginia State University（Alex Niemiera）「Heather (also called Scotch heather or ling) Calluna vulgaris」（2023年11月6日公開）</a></li>
        <li><a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学（NC State Extension）Plant Toolbox 「Calluna vulgaris」</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "花壇や植え込みの土の入れ替えを業者に相談する",
  ctaText: "水はけの悪い庭で酸性を好む植物を植える場合は、土の入れ替えや盛り土の範囲を伝え、植え付けまで含めた見積もりを比較してご検討ください。",
  faqHeading: "カルーナの育て方でよくある質問",
  faqs: [
    { q: "カルーナは夏越しできますか？", a: "暑さと湿気に弱く、米国の資料では高温多湿の夏に茎の腐れが起こるとされています。風通しと水はけを確保し、蒸れを防ぐことが必要です。暖地では夏に弱りやすい植物としてご検討ください。" },
    { q: "カルーナの剪定はいつ行いますか？", a: "バージニア工科大学は花の後、ノースカロライナ州立大学は早春としています。いずれの場合も、花がらと枝先を軽く切る程度にとどめます。" },
    { q: "カルーナに肥料は必要ですか？", a: "ほとんど必要ありません。与えすぎると株が枯れるとされているため、与える場合も少量にします。" },
    { q: "カルーナは日陰でも育ちますか？", a: "半日陰でも育ちますが、花が最も多くなるのは日なたです。" },
  ],
  related: [
    { href: "/erica-sodatekata/", label: "エリカの育て方", desc: "花の直後の浅い剪定と夏越し" },
    { href: "/lavender-sentei/", label: "ラベンダーの剪定", desc: "花後の切り戻しと切ってはいけない位置" },
    { href: "/azalea-sodatekata/", label: "アザレアの育て方", desc: "酸性の土を好むツツジ科の花木" },
    { href: "/asebi-sentei/", label: "アセビの剪定", desc: "ツツジ科の常緑低木" },
    { href: "/shakunage-sentei/", label: "シャクナゲの剪定", desc: "花後の手入れ" },
    { href: "/groundcover-erabikata/", label: "グランドカバーの選び方", desc: "低く広がる植物の使い分け" },
    { href: "/niwa-mizuhake/", label: "庭の水はけ対策", desc: "雨の後に水が残る庭の改善" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
