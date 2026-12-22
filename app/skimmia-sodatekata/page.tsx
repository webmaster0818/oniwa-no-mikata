import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/skimmia-sodatekata/";
const A = "text-[#2D7F3E] underline";
const NCSU = "https://plants.ces.ncsu.edu/plants/skimmia-japonica/";
const CORNELL = "https://woodyplants.cals.cornell.edu/plant/417";

export const metadata: Metadata = {
  title: { absolute: "スキミアの育て方｜直射日光を避けた日陰〜半日陰に。実を楽しむには雄株と雌株が必要｜お庭のミカタ" },
  description: "スキミア（ミヤマシキミの仲間）の育て方を、米国ノースカロライナ州立大学とコーネル大学の資料をもとに解説します。日当たり、土の酸度、水やり、雄株と雌株の割合、実の毒性、葉焼けの防ぎ方を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "スキミアの育て方",
    description: "スキミアは日陰から半日陰で育つ常緑低木です。赤い実を楽しむには、雌株の近くに雄株が必要です。",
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
  slug: "skimmia-sodatekata",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "スキミアの育て方｜日陰〜半日陰に植え、実を楽しむなら雄株と雌株をそろえる",
  breadcrumbLabel: "スキミアの育て方",
  tagChips: ["スキミア", "ミカン科", "常緑低木", "日陰向き", "雌雄異株"],
  ldHeadline: "スキミアの育て方｜日陰〜半日陰に植え、実を楽しむなら雄株と雌株をそろえる",
  ldDescription: "スキミアは日陰から半日陰で育つ常緑低木です。赤い実を楽しむには、雌株の近くに雄株が必要です。",
  lead: (<>
    <p className="mb-4">スキミアは、<Hl>日陰〜半日陰</Hl>で育てる常緑低木です。ノースカロライナ州立大学の資料は、強い日なたでは葉が焼けるとし、<Hl>朝日が当たり、その後は木もれ日になる場所</Hl>を勧めています（出典：<a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">NC State Extension Plant Toolbox「Skimmia japonica」</a>、2026年12月23日確認）。</p>
    <p className="mb-4">赤い実がつくのは雌株だけです。同じ資料は、実つきをよくするために<Hl>雌株6本に対して雄株1本</Hl>の割合を勧めています。<Hl>実には毒があり、食べられません</Hl>。小さな子どもがいる家庭では、花を楽しむ雄株を選ぶ方法もあります。</p>
    <p className="mb-4">このページの日当たり、土、寒さによる葉焼けの記載は、米国東部にある2つの大学が現地の気候をもとにまとめた内容です。日本の庭での栽培資料は確認できていないため、夏の日差しが強い地域では、記載より日陰寄りの場所から試すことをご検討ください。</p>
  </>),
  conclusionTitle: "夏の直射日光を避け、湿り気があって水はけのよい土に植えます。",
  conclusionBody: (<><p className="mt-4">2つの大学の資料から、栽培の条件をまとめました。</p><>{table(["項目", "条件", "資料"], [["日当たり", "半日陰〜日陰", "両大学"], ["土の酸度", "pH5.0〜7.4に耐える（酸性〜中性）", "コーネル大学"], ["土の質", "有機物が多く、水はけのよい土", "ノースカロライナ州立大学"], ["水分", "湿り気を保つ。一時的な乾燥には耐える", "コーネル大学"], ["高さ", "約60〜90cm／約60〜210cm", "コーネル大学／ノースカロライナ州立大学"], ["増やし方", "挿し木", "ノースカロライナ州立大学"], ["花と実", "花は春、実は秋に赤くなり冬まで残る", "ノースカロライナ州立大学"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={CORNELL} className={A} target="_blank" rel="noopener noreferrer">コーネル大学 Woody Plants Database</a>、<a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">NC State Extension Plant Toolbox</a>（2026年12月23日確認）。高さはフィートの記載を当サイトで換算しました。</p></></>),
  basicsHeading: "スキミアの性質と、雄株・雌株の見どころ",
  basicsIntro: (<><p>スキミアの学名は Skimmia japonica です。日本、台湾、サハリンなどに自生するミカン科の低木で、属名は日本語の「シキミ」に由来します（ノースカロライナ州立大学）。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "雄株は花、雌株は実を楽しむ", desc: "雄株の花は雌株より大きく、香りも強い傾向があります。雌株は秋に赤い実をつけます。" },
    { title: "生長が遅く、形がまとまりやすい", desc: "枝が密に茂り、丸くまとまった姿になります。手入れの少ない木に分類されています。" },
    { title: "葉にも香りがある", desc: "葉は革のような質感で枝先に集まり、傷つけると香辛料に似た香りがします。" },
    { title: "鉢植えにも使える", desc: "鉢やテラス、大きな木の足元、低い生垣などの使い方が挙げられています。" },
  ],
  stepsHeading: "スキミアを植えて育てる手順",
  stepsIntro: <p>庭の北側や、落葉樹の下に植える場合を想定しています。</p>,
  steps: [
    { title: "日の当たり方を時間ごとに確かめる", desc: "午前中だけ日が当たる場所や、木もれ日の場所を選びます。昼から西日が当たる場所は避けます。" },
    { title: "腐葉土などの有機物を混ぜる", desc: "有機物の多い酸性寄りの土が適しています。水がたまる場所は植え付け位置を高くします。" },
    { title: "株の間を90〜180cmあける", desc: "ノースカロライナ州立大学が示す植え付け間隔です。育った後の幅は約90〜150cmです。" },
    { title: "実を楽しむ場合は雄株も植える", desc: "雌株の近くに雄株を置きます。購入時に、品種名と雄株・雌株の別を札で確かめます。" },
    { title: "土の湿り気を保つ", desc: "乾ききる前に水を与えます。鉢植えは庭植えより早く乾くため、夏は確認の回数を増やします。" },
  ],
  ngHeading: "スキミアの栽培で避けたいこと",
  ngs: [
    { title: "日なたに植えること", desc: "葉焼けの原因になります。コーネル大学は、寒さの厳しい冬に日の当たる場所では、葉が傷む冬の葉焼けが出るとしています。" },
    { title: "実を口に入れること", desc: "ノースカロライナ州立大学は、少量でも吐き気、大量では心停止を起こすことがあるとしています。子どもの手が届く場所には、実のなる株を植えないようにします。" },
    { title: "雌株だけを植えて実を待つこと", desc: "雄株がないと実つきは期待できません。実がつかない場合は、近くに雄株があるかを確かめます。" },
  ],
  proHeading: "葉の色が悪いとき・害虫がついたとき",
  proParas: [
    <p key="0">葉が黄色や茶色に変わった場合は、最初に日当たりを確かめます。日なたにある株は、日陰へ移すか、西側に日を遮る木を植えます。日陰に合う植物の組み合わせは<Link href="/hikage-niwa-shokusai/" className={A}>日陰の庭の植栽</Link>で解説しています。</p>,
    <p key="1">病害虫の深刻な問題は少ないとされていますが、暑く乾燥した環境ではハダニが発生し、カイガラムシやアブラムシがつくこともあります。葉がかすれたように白くなった場合は<Link href="/hadani-kujo/" className={A}>ハダニの駆除</Link>、枝に殻のようなものが並ぶ場合は<Link href="/kaigaramushi-aburamushi/" className={A}>カイガラムシとアブラムシ</Link>をご確認ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学（NC State Extension）Plant Toolbox 「Skimmia japonica」</a></li>
        <li><a href={CORNELL} className={A} target="_blank" rel="noopener noreferrer">コーネル大学 Woody Plants Database「Skimmia japonica（Japanese Skimmia）」</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "日陰になる庭の植え込みを業者に相談する",
  ctaText: "建物の北側や大きな木の下を植え込みにする場合は、日が当たる時間帯と水はけを伝え、植える木の提案と見積もりを比較してご検討ください。",
  faqHeading: "スキミアの育て方でよくある質問",
  faqs: [
    { q: "スキミアは日なたで育てられますか？", a: "向いていません。強い日なたでは葉が焼けます。朝だけ日が当たる場所か、木もれ日の場所に植えます。" },
    { q: "スキミアに実がならないのはなぜですか？", a: "雄株であるか、近くに雄株がない可能性があります。実がつくのは雌株だけで、雌株6本に雄株1本の割合が勧められています。" },
    { q: "スキミアの実は食べられますか？", a: "食べられません。ノースカロライナ州立大学は毒性のある植物に分類し、吐き気や心停止のおそれを記載しています。口に入れた場合は、すぐに医療機関へご相談ください。" },
    { q: "スキミアはどのくらいの大きさになりますか？", a: "コーネル大学は約60〜90cm、ノースカロライナ州立大学は約60〜210cmとしています。生長は遅い木です。" },
  ],
  related: [
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "日当たりの少ない庭の植物選び" },
    { href: "/aoki-sentei/", label: "アオキの剪定", desc: "日陰に強い常緑低木" },
    { href: "/senryo-sentei/", label: "千両（センリョウ）の剪定", desc: "冬に赤い実を楽しむ低木" },
    { href: "/manryo-sentei/", label: "万両（マンリョウ）の剪定", desc: "日陰で実をつける低木" },
    { href: "/jinchouge-sentei/", label: "沈丁花の剪定", desc: "春に香る常緑低木" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
