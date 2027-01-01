import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/jacaranda-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ジャカランダの育て方｜日なたの酸性土で育て、若木のうちに幹を1本に整える｜お庭のミカタ" },
  description: "ジャカランダの育て方を解説します。植え場所の条件、花が咲くまでの年数、若木の剪定で幹を1本に整える方法、水やりと根腐れ、寒い地域での鉢植えを、米国の2つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ジャカランダの育て方",
    description: "ジャカランダの植え場所、開花までの年数、剪定、寒い地域での育て方を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "jacaranda-sodatekata",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "ジャカランダの育て方｜植え場所、花が咲くまでの年数、若木の剪定と寒い地域での鉢植え",
  breadcrumbLabel: "ジャカランダの育て方",
  tagChips: ["ジャカランダ", "花木", "剪定", "鉢植え", "寒さに注意"],
  ldHeadline: "ジャカランダの育て方｜植え場所、花が咲くまでの年数、若木の剪定と寒い地域での鉢植え",
  ldDescription: "ジャカランダの植え場所、開花までの年数、剪定、寒い地域での育て方を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ジャカランダは、<Hl>日なたで水はけのよい、やや砂質の酸性土</Hl>を好む落葉高木です。ノースカロライナ州立大学は、水はけの悪い重い土には耐えないと説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/jacaranda-mimosifolia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Jacaranda mimosifolia」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">庭に植えるなら、<Hl>若いうちの剪定</Hl>が欠かせません。フロリダ大学は、枝の付き方が悪い木は幹が裂けることがあるとして、幹を1本に整えるよう勧めています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/jacaranda/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Jacaranda」</a>、同日確認）。どちらの資料も米国の気候を前提としており、霜の降りる地域では鉢植えを基本に考えます。</p>
  </>),
  conclusionTitle: "日なたの水はけのよい場所に植え、若木の間に幹を1本に整えます。",
  conclusionBody: (<><p className="mt-4">育て方の要点を項目ごとにまとめました。</p>{table(["項目", "目安"], [["日当たり", "日なた（1日6時間以上）"], ["土", "水はけのよい砂質の酸性土"], ["大きさ", "フロリダ州では高さ7.5〜12m、幅12〜18m"], ["花が咲くまで", "種から育てると10年ほどかかることがある"], ["剪定", "3年ごとに、中心の幹と競う枝を切る"], ["水やり", "根付くまでは乾燥が続くときに与える"], ["寒い地域", "鉢植えにして、葉を楽しむ観葉植物として育てる"]])}<p className="text-xs mt-2 text-gray-600">出典：大きさ・剪定・水やりは<a href="https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/jacaranda/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Jacaranda」</a>、土・開花までの年数・寒い地域での扱いは<a href="https://plants.ces.ncsu.edu/plants/jacaranda-mimosifolia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Jacaranda mimosifolia」</a>（いずれも2027年1月1日確認）。</p></>),
  basicsHeading: "ジャカランダの性質",
  basicsIntro: <p>植える場所を決める前に、木の大きさと落ちる花の量を確かめておきます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "花は葉が出る前に咲く", desc: "紫がかった青い花が枝いっぱいに付き、その後に新しい葉が伸びます。白い花の品種もあります。" },
    { title: "原産地では成長が早い", desc: "南米の自生地では1年に3mほど伸びることもあります。涼しい地域では伸び方が遅くなります。" },
    { title: "材が弱い", desc: "強い風で枝が折れることがあります。建物や電線の近くは避けます。" },
    { title: "花と葉が大量に落ちる", desc: "落葉樹で、花も地面を覆うほど落ちます。プールのそばには向きません。" },
  ],
  stepsHeading: "ジャカランダの若木を整える剪定の手順",
  stepsIntro: <p>フロリダ大学が示す、幹を1本に育てる剪定の流れです。</p>,
  steps: [
    { title: "中心の幹を決める", desc: "一番高く伸びている枝を、木の中心として残します。" },
    { title: "競り合う枝を切る", desc: "中心の幹と同じ勢いで立ち上がる枝を取り除きます。" },
    { title: "主な枝の間隔を空ける", desc: "太くする枝は、同じ高さに集まらないように選びます。" },
    { title: "3年ごとに見直す", desc: "樹齢15〜20年になるまで、同じ作業を繰り返します。" },
    { title: "枝の太さを抑える", desc: "枝の太さが幹の半分を超えないように保ちます。" },
  ],
  ngHeading: "ジャカランダを育てるときに避けたいこと",
  ngs: [
    { title: "水はけの悪い場所に植えること", desc: "湿った土では根腐れを起こしやすくなります。" },
    { title: "根付いた後も水を与え続けること", desc: "根付いた木は乾燥に強く、水やりは乾燥が続くときに限られます。" },
    { title: "同じ太さの幹を2本残すこと", desc: "枝の付き方が悪い木は、裂けることがあります。" },
    { title: "狭い庭に地植えすること", desc: "枝が横に大きく広がる木です。成木の幅を確かめてから場所を選びます。" },
  ],
  proHeading: "花が咲かない理由と、日本の庭での考え方",
  proParas: [
    <p key="0">花が咲かない原因として、まず<Hl>木の若さ</Hl>が考えられます。ノースカロライナ州立大学は、種から育てた木は咲くまでに10年ほどかかることがあると説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/jacaranda-mimosifolia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Jacaranda mimosifolia」</a>）。早く花を見たい場合、フロリダ大学は<Hl>接ぎ木や挿し木の苗</Hl>を選ぶよう勧めています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/jacaranda/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Jacaranda」</a>）。</p>,
    <p key="1">寒い地域では、若い木が観葉植物として育てられています。ノースカロライナ州立大学は、室内では花が咲かないままのこともあるが、シダのような葉に価値があるとしています（出典：<a href="https://plants.ces.ncsu.edu/plants/jacaranda-mimosifolia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Jacaranda mimosifolia」</a>）。鉢植えで花を期待しすぎず、葉を楽しむ木と考えておくと無理がありません。</p>,
    <p key="2">フロリダ大学は、この木に合う地域を、同州でも中部から南部にあたる暖かい区分としています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/jacaranda/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Jacaranda」</a>）。日本で地植えにできるかは、冬の冷え込みによって変わります。<Hl>近くで実際に育っている木があるか</Hl>を確かめてから決めてください。花木の剪定時期の考え方は<Link href="/mimosa-sodatekata/" className={A}>ミモザの育て方</Link>や<Link href="/nemunoki-sodatekata/" className={A}>ネムノキの育て方</Link>も参考になります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/jacaranda/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Jacaranda」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/jacaranda-mimosifolia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Jacaranda mimosifolia」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったジャカランダの剪定を業者に相談する",
  ctaText: "木の高さと幹の太さ、建物や電線との距離を伝えます。枝が折れやすい木のため、高い位置の枝は無理に切らず、見積もりを比較してご検討ください。",
  faqHeading: "ジャカランダの育て方でよくある質問",
  faqs: [
    { q: "ジャカランダは何年で花が咲きますか？", a: "種から育てた木は10年ほどかかることがあります。接ぎ木や挿し木の苗は、種から育てるより早く咲くとされています。" },
    { q: "ジャカランダは鉢植えで育てられますか？", a: "寒い地域では、若い木を鉢で育てて葉を楽しみます。室内では花が咲かないこともあります。" },
    { q: "ジャカランダの剪定はどのようにしますか？", a: "若い木は中心の幹を1本に決め、競り合う枝を切ります。3年ごとに見直し、樹齢15〜20年まで続けます。" },
    { q: "ジャカランダはどのくらい大きくなりますか？", a: "フロリダ州では高さ7.5〜12m、幅12〜18mになるとされています。狭い庭の地植えには向きません。" },
    { q: "ジャカランダに毒はありますか？", a: "フロリダ大学は、ペットに有毒な植物としては挙げられていないと説明しています。" },
  ],
  related: [
    { href: "/mimosa-sodatekata/", label: "ミモザの育て方", desc: "花後の剪定と倒れにくい管理" },
    { href: "/nemunoki-sodatekata/", label: "ネムノキの育て方", desc: "葉の姿が似た落葉高木" },
    { href: "/bougainvillea-sentei/", label: "ブーゲンビリアの剪定", desc: "寒さに弱い花木" },
    { href: "/hibiscus-sentei/", label: "ハイビスカスの剪定", desc: "鉢植えと冬越し" },
    { href: "/sotetsu-sodatekata/", label: "ソテツの育て方", desc: "暖かい地域の庭木" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
