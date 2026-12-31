import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/fukkiso-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "フッキソウの育て方｜直射日光を避け、15〜30cm間隔で植える。葉枯れの防ぎ方｜お庭のミカタ" },
  description: "フッキソウの育て方を解説します。半日陰から日陰に植え、強い日差しと乾いた風を避けるのが基本です。植える間隔、地面が覆われるまでの年数、葉枯れを防ぐ間引きと水やり、広がりすぎへの備えも説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "フッキソウの育て方",
    description: "日陰を覆う常緑のフッキソウについて、植え場所、株の間隔、葉枯れの防ぎ方を、米国の大学の資料をもとに整理した記事です。",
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
  slug: "fukkiso-sodatekata",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "フッキソウの育て方｜日陰に植える理由、株の間隔、葉枯れを防ぐ水やり",
  breadcrumbLabel: "フッキソウの育て方",
  tagChips: ["フッキソウ", "ツゲ科", "日陰", "グランドカバー", "葉枯れ"],
  ldHeadline: "フッキソウの育て方｜日陰に植える理由、株の間隔、葉枯れを防ぐ水やり",
  ldDescription: "日陰を覆う常緑のフッキソウについて、植え場所、株の間隔、葉枯れの防ぎ方を、米国の大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">フッキソウは、<Hl>半日陰から日陰</Hl>に植えます。ノースカロライナ州立大学は、強い日差しや風に当たると葉の色が抜けるため、日なたには向かないと説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/pachysandra-terminalis/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pachysandra terminalis」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">株の間隔は<Hl>15〜30cm</Hl>が目安です。育つのはゆっくりで、地面が覆われるまでに<Hl>3年ほど</Hl>かかります（出典：同じ資料）。植えた直後のすき間は、草取りで補います。</p>
  </>),
  conclusionTitle: "日陰の湿り気がある土に15〜30cm間隔で植え、3年かけて広げます。",
  conclusionBody: (<><p className="mt-4">植え場所と管理の目安をまとめました。</p>{table(["項目", "目安", "注意"], [["日当たり", "半日陰〜日陰", "日なたと強い風で葉の色が抜ける"], ["土", "湿り気があり、水はけがよい弱酸性", "落ち葉などの有機物が多い土を好む"], ["株の間隔", "15〜30cm", "覆うまでに3年ほど"], ["高さ", "15〜30cm", "高く伸びないため、刈り込みはほとんど要らない"], ["水やり", "株元に与える", "葉の上からかけない"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://plants.ces.ncsu.edu/plants/pachysandra-terminalis/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pachysandra terminalis」</a>（2027年1月1日確認）。刈り込みの要否は、資料の高さと「手入れは少ない」という区分をもとにした編集部の見方です。</p></>),
  basicsHeading: "フッキソウの性質",
  basicsIntro: <p>日本と中国に自生する、ツゲ科の常緑の多年草です。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "地下の茎で広がる", desc: "木の下や日陰で、大きな群れになります。" },
    { title: "春に白い花が咲く", desc: "茎の先に小さな花が穂になって咲きます。目立つ花ではありません。" },
    { title: "根づくと乾燥にも耐える", desc: "本来は湿り気のある土を好みますが、乾いた時期にも耐えます。" },
    { title: "斜面の土を押さえる", desc: "傾斜地の土が流れるのを抑える植物として挙げられています。" },
  ],
  stepsHeading: "フッキソウを植えて育てる手順",
  stepsIntro: <p>植え場所の確認から、混み合った後の手入れまでの流れです。</p>,
  steps: [
    { title: "日の当たり方を確かめる", desc: "強い日差しが長く当たらない場所を選びます。" },
    { title: "腐葉土を混ぜる", desc: "有機物の多い、水はけのよい土にします。" },
    { title: "15〜30cm間隔で植える", desc: "早く覆いたいときは狭めにします。" },
    { title: "すき間の草を取る", desc: "地面が覆われるまでは、草取りを続けます。" },
    { title: "混み合ったら間引く", desc: "風が通るように株を抜き、抜いた株は株分けの苗に使えます。" },
  ],
  ngHeading: "フッキソウを育てるときに避けたいこと",
  ngs: [
    { title: "日なたに植えること", desc: "強い日差しで葉の色が抜けます。" },
    { title: "葉の上から水をかけること", desc: "葉枯れの病気が出たことのある株では、特に避けるよう勧められています。" },
    { title: "混み合ったまま放置すること", desc: "葉枯れの病気が出た場所では、間引いて風を通すよう勧められています。" },
    { title: "広がる範囲を決めずに植えること", desc: "勢いよく広がることがあり、取り除くのは難しいとされています。" },
  ],
  proHeading: "葉が茶色くなるときと、冬の寒さへの備え",
  proParas: [
    <p key="0">葉が茶色く枯れるときは、葉枯れの病気、根腐れ、カイガラムシを確かめます。ノースカロライナ州立大学は、葉枯れが出た場所では<Hl>株を間引いて風を通し、葉の上からの水やりを避ける</Hl>よう勧めています（出典：<a href="https://plants.ces.ncsu.edu/plants/pachysandra-terminalis/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pachysandra terminalis」</a>）。</p>,
    <p key="1">アイオワ州立大学は、フッキソウには<Hl>冬の風と日差しを防ぐ場所</Hl>が必要だとしています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/groundcovers-shade" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Groundcovers for Shade」</a>）。寒さの厳しい地域では、建物や常緑樹の陰になる場所を選ぶと安心です。</p>,
    <p key="2">ほかの下草と比べて選びたいときは、<Link href="/tamaryu-uekata/" className={A}>タマリュウの植え方</Link>の比較表と、<Link href="/yaburan-sodatekata/" className={A}>ヤブランの育て方</Link>をご覧ください。フッキソウは葉が広く、ヤブランは細長い葉が株になってまとまります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/pachysandra-terminalis/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pachysandra terminalis」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/groundcovers-shade" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Groundcovers for Shade」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "日陰のグランドカバーの植え付けを業者に相談する",
  ctaText: "植えたい面積、日が当たる時間、木の根の有無を伝えます。苗の数と土の入れ替えを含むかを聞き、見積もりを比較してご検討ください。",
  faqHeading: "フッキソウの育て方でよくある質問",
  faqs: [
    { q: "フッキソウは日なたでも育ちますか？", a: "日なたには向きません。強い日差しや風で葉の色が抜けます。" },
    { q: "フッキソウは何cm間隔で植えますか？", a: "15〜30cmが目安です。地面が覆われるまでに3年ほどかかります。" },
    { q: "フッキソウの葉が茶色くなるのはなぜですか？", a: "葉枯れの病気、根腐れ、カイガラムシが考えられます。葉枯れの場合は間引いて風を通し、水は株元に与えます。" },
    { q: "フッキソウはどうやって増やしますか？", a: "株分けで増やせます。混み合った場所を間引いた株も使えます。" },
    { q: "フッキソウは増えすぎますか？", a: "地下の茎で広がり、取り除くのが難しいことがあります。広がってよい範囲を決めてから植えます。" },
  ],
  related: [
    { href: "/yaburan-sodatekata/", label: "ヤブランの育て方", desc: "細長い葉の常緑の下草" },
    { href: "/tamaryu-uekata/", label: "タマリュウの植え方", desc: "間隔と必要な本数" },
    { href: "/tsuwabuki-sodatekata/", label: "ツワブキの育て方", desc: "日陰で育つ大きな葉" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "半日陰に向く植物" },
    { href: "/groundcover-erabikata/", label: "グランドカバープランツの選び方", desc: "雑草対策と景観の両立" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
