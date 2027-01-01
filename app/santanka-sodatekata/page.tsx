import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/santanka-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "サンタンカの育て方｜日なたの酸性土で育て、冬は10℃以上の明るい室内へ｜お庭のミカタ" },
  description: "サンタンカ（イクソラ）の育て方を解説します。日当たりと土の条件、冬の温度、鉢植えの管理、剪定の時期と花への影響、葉が黄色くなる原因、すす病の見方を、米国の2つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "サンタンカの育て方",
    description: "サンタンカ（イクソラ）の置き場所、土、冬越し、剪定を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "santanka-sodatekata",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "サンタンカの育て方｜日当たりと土、冬の温度、剪定の時期と葉が黄色くなる原因",
  breadcrumbLabel: "サンタンカの育て方",
  tagChips: ["サンタンカ", "イクソラ", "常緑低木", "鉢植え", "冬越し"],
  ldHeadline: "サンタンカの育て方｜日当たりと土、冬の温度、剪定の時期と葉が黄色くなる原因",
  ldDescription: "サンタンカ（イクソラ）の置き場所、土、冬越し、剪定を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">サンタンカは、<Hl>日なたと、湿り気があって水はけのよい酸性土</Hl>を好む常緑低木です。園芸店では、属の名前からイクソラとも呼ばれます。フロリダ大学は、花を多く咲かせるには日なたが必要と説明しています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/ixora/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Ixora」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">寒さには弱く、ノースカロライナ州立大学は、近い仲間のイクソラ・コッキネアについて<Hl>10℃を下回る温度に耐えない</Hl>としています（出典：<a href="https://plants.ces.ncsu.edu/plants/ixora-coccinea/common-name/jungle-geranium/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Ixora coccinea」</a>、同日確認）。このページの出典は米国の2大学で、サンタンカを含む属全体と、この近い仲間の解説をもとにしています。</p>
  </>),
  conclusionTitle: "日なたの酸性土で育て、冷え込む前に明るい室内へ移します。",
  conclusionBody: (<><p className="mt-4">育て方の要点を項目ごとにまとめました。</p>{table(["項目", "目安"], [["日当たり", "日なた。葉の大きい種類は半日陰でも育つ"], ["土", "湿り気があり、水はけのよい酸性土"], ["冬の温度", "10℃以上。霜に当てない"], ["冬の置き場所", "日のよく入る明るい室内"], ["剪定の時期", "冬の終わりが適期。切ると花は減る"], ["植える間隔", "90cm〜1.8m"], ["増やし方", "挿し木"]])}<p className="text-xs mt-2 text-gray-600">出典：日当たりは<a href="https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/ixora/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Ixora」</a>、そのほかは<a href="https://plants.ces.ncsu.edu/plants/ixora-coccinea/common-name/jungle-geranium/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Ixora coccinea」</a>（いずれも2027年1月2日確認）。</p></>),
  basicsHeading: "サンタンカ（イクソラ）の性質",
  basicsIntro: <p>2つの大学の資料から、置き場所を決める前に知っておきたい点をまとめました。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "小さな花が集まって咲く", desc: "花びらは4枚です。フロリダ州では、ひとつの花の房が6〜8週間もちます。" },
    { title: "花の色が多い", desc: "赤、オレンジ、黄、ピンク、白があります。" },
    { title: "大きさは種類で違う", desc: "切らずに育てると3mを超える種類から、1.2〜1.8mほどのもの、さらに小さな品種まであります。" },
    { title: "コーヒーやクチナシと同じ科", desc: "アカネ科の植物です。同じ科のペンタスも夏に咲きます。" },
  ],
  stepsHeading: "サンタンカを鉢で育てる手順",
  stepsIntro: <p>霜の降りる地域では、冬に動かせる鉢植えにします。</p>,
  steps: [
    { title: "枝数の多い苗を選ぶ", desc: "枝が多い株ほど、花の付く場所が増えます。" },
    { title: "酸性の土に植える", desc: "水はけがよく、有機質の多い土を使います。" },
    { title: "日なたに置く", desc: "午後に少し日陰になる程度なら育ちます。" },
    { title: "10℃を下回る前に室内へ移す", desc: "日のよく入る、明るい場所に置きます。" },
    { title: "冬の終わりに形を整える", desc: "伸びすぎた枝を切ります。切る量は必要な分だけにします。" },
  ],
  ngHeading: "サンタンカを育てるときに避けたいこと",
  ngs: [
    { title: "コンクリートのそばに植えること", desc: "歩道や建物の基礎の近くは土がアルカリ性に傾きやすく、新しい葉が黄色くなります。" },
    { title: "一年中刈り込むこと", desc: "刈り込みには耐えますが、続けると花が減ります。" },
    { title: "海風が直接当たる場所に植えること", desc: "塩分にはある程度耐えますが、海からの風には弱いとされています。" },
    { title: "室内での虫を見逃すこと", desc: "冬に室内へ入れると、カイガラムシ、アザミウマ、コナカイガラムシが付きやすくなります。" },
  ],
  proHeading: "葉の色で見る不調の原因と、花を減らさない剪定",
  proParas: [
    <p key="0">葉の変化は、土の状態を知る手がかりになります。フロリダ大学は、<Hl>新しい葉が黄色くなるのは鉄やマンガンの不足</Hl>、古い葉に赤紫の斑点が出るのはリン酸とカリの不足と説明しています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/ixora/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Ixora」</a>）。新しい葉の黄色は、土がアルカリ性に傾いたときに起こります。</p>,
    <p key="1">葉が黒くすすけたように見えたら、虫を探します。すす病は、<Hl>アブラムシやカイガラムシが付いている合図</Hl>であることが多いとされています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/ixora/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Ixora」</a>）。見分け方は<Link href="/susubyo/" className={A}>すす病</Link>でも説明しています。</p>,
    <p key="2">剪定について、フロリダ大学は一年を通して切れるが花は減ると説明し、ノースカロライナ州立大学は冬の終わりを最適としています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/ixora/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Ixora」</a>、<a href="https://plants.ces.ncsu.edu/plants/ixora-coccinea/common-name/jungle-geranium/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Ixora coccinea」</a>）。<Hl>形を直すなら冬の終わりにまとめて切り、花の時期は切らない</Hl>ようにすると、両方の説明に沿った手入れになります。凍って地上部が枯れた株も、春に芽を出すことがあります。すぐに抜かず、暖かくなるまで様子を見てください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/ixora/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Ixora」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/ixora-coccinea/common-name/jungle-geranium/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Ixora coccinea」</a>（英語。近い仲間のイクソラ・コッキネアの解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭木の植え替えや植栽を業者に相談する",
  ctaText: "植えたい場所の日当たり、土の状態、冬の冷え込みを伝えます。寒さに弱い植物であることを踏まえて提案を受け、見積もりを比較してご検討ください。",
  faqHeading: "サンタンカの育て方でよくある質問",
  faqs: [
    { q: "サンタンカは冬越しできますか？", a: "鉢植えにして、10℃を下回る前に明るい室内へ移せば冬を越せます。霜に当たると傷みます。" },
    { q: "サンタンカの剪定時期はいつですか？", a: "冬の終わりが適期とされています。ほかの時期にも切れますが、花が減ります。" },
    { q: "サンタンカの葉が黄色くなるのはなぜですか？", a: "新しい葉が黄色い場合は、土がアルカリ性に傾き、鉄やマンガンが不足していることが考えられます。" },
    { q: "サンタンカとイクソラは同じですか？", a: "イクソラは属の名前で、サンタンカはその仲間です。店ではイクソラの名で、別の種類や交配種も売られています。" },
    { q: "サンタンカは日陰でも育ちますか？", a: "半日陰でも育つ種類がありますが、花を多く咲かせるには日なたが必要です。" },
  ],
  related: [
    { href: "/pentas-sodatekata/", label: "ペンタスの育て方", desc: "同じアカネ科の夏の花" },
    { href: "/hibiscus-sentei/", label: "ハイビスカスの剪定", desc: "鉢植えと冬越し" },
    { href: "/bougainvillea-sentei/", label: "ブーゲンビリアの剪定", desc: "寒さに弱い花木" },
    { href: "/kuchinashi-sentei/", label: "クチナシの剪定", desc: "同じアカネ科の花木" },
    { href: "/susubyo/", label: "すす病", desc: "葉が黒くなる原因" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
