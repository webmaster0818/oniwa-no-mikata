import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/yaburan-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ヤブランの育て方｜古い葉は2月に刈る。日陰でも育ち、植えた年は水やりを｜お庭のミカタ" },
  description: "ヤブランの育て方を解説します。日なたから日陰まで植えられ、新芽が伸びる前の2月に古い葉を刈ると見た目が整います。植えた年の水やり、肥料の時期、広がり方の違うコヤブランとの見分けも説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ヤブランの育て方",
    description: "ヤブランの植え場所、古い葉の刈り取り、水やりと肥料の時期を、米国の大学の資料をもとに整理した記事です。",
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
  slug: "yaburan-sodatekata",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "ヤブランの育て方｜古い葉を刈る時期、日陰での育ち方、コヤブランとの違い",
  breadcrumbLabel: "ヤブランの育て方",
  tagChips: ["ヤブラン", "リリオペ", "日陰", "グランドカバー", "葉刈り"],
  ldHeadline: "ヤブランの育て方｜古い葉を刈る時期、日陰での育ち方、コヤブランとの違い",
  ldDescription: "ヤブランの植え場所、古い葉の刈り取り、水やりと肥料の時期を、米国の大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ヤブランは、<Hl>新芽が伸びる前の2月に古い葉を刈り取る</Hl>と、きれいな姿を保てます。ノースカロライナ州立大学が、見た目を保つ手入れとして挙げています（出典：<a href="https://plants.ces.ncsu.edu/plants/liriope-muscari/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Liriope muscari」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">植え場所は、日なたから半日陰の<Hl>水はけのよい土</Hl>が向きます。ほぼ日陰でも育ちますが、成長が遅くなり、葉が間延びします。植えた年は土が乾かないように水をやり、根づいた後はほとんど水やりが要りません（出典：同じ資料）。</p>
  </>),
  conclusionTitle: "2月に古い葉を刈り、植えた年だけこまめに水をやります。",
  conclusionBody: (<><p className="mt-4">1年の手入れをまとめました。</p>{table(["時期", "手入れ", "ポイント"], [["2月", "古い葉を刈り取る", "新芽が伸びる前に終える"], ["早春", "肥料を少し与える", "ゆっくり効く肥料か有機質の肥料"], ["植えた年", "水やりを続ける", "土の湿り気を保つ"], ["夏の終わり〜初秋", "花を楽しむ", "紫の花が穂になって咲く"], ["秋〜冬", "実を楽しむ", "黒い実が冬まで残る"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://plants.ces.ncsu.edu/plants/liriope-muscari/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Liriope muscari」</a>（2027年1月1日確認）。米国ノースカロライナ州の時期です。寒い地域では新芽の動きに合わせて遅らせます。</p></>),
  basicsHeading: "ヤブランの性質",
  basicsIntro: <p>日本、中国、台湾などに自生する常緑の多年草です。草に似た細い葉ですが、イネ科の草ではありません。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さ・幅とも30〜45cm", desc: "株になってまとまるため、通路の縁取りに向きます。" },
    { title: "乾燥と暑さに強い", desc: "根づいた後は、水やりの手間がほとんどかかりません。" },
    { title: "冷たい風と霜を避ける", desc: "寒風の当たらない場所に植えます。" },
    { title: "大きな病害虫は少ない", desc: "ナメクジやカタツムリ、葉や株元が腐る病気には注意します。" },
  ],
  stepsHeading: "ヤブランを植えて手入れする手順",
  stepsIntro: <p>植え付けから、毎年の葉刈りまでの流れです。</p>,
  steps: [
    { title: "水はけのよい場所を選ぶ", desc: "木の下や低木の手前にも植えられます。" },
    { title: "30cmより狭い間隔で植える", desc: "縁取りにするときは、株の間を詰めて一列に並べます。" },
    { title: "植えた年は水やりを続ける", desc: "土の表面が乾いたら与えます。" },
    { title: "早春に肥料を少し与える", desc: "多くの肥料は必要としません。" },
    { title: "翌年から2月に葉を刈る", desc: "新芽の先を切らないうちに終えます。広い場所では草刈りばさみを使います。" },
  ],
  ngHeading: "ヤブランを育てるときに避けたいこと",
  ngs: [
    { title: "新芽が伸びてから葉を刈ること", desc: "葉刈りは、新芽が伸びる前に終えるよう案内されています。" },
    { title: "水がたまる場所に植えること", desc: "水はけのよい土が向く植物で、葉や株元が腐る病気にも注意が必要です。" },
    { title: "深い日陰で早く茂ることを期待すること", desc: "深い日陰でも枯れにくい一方、成長が遅く、葉が間延びします。" },
    { title: "実を口に入れること", desc: "中毒の例は知られていませんが、毒のある植物に近い仲間のため注意するよう書かれています。" },
  ],
  proHeading: "コヤブランとの違いと、広がりすぎを防ぐ選び方",
  proParas: [
    <p key="0">「リリオペ」の名で売られる苗には、株でまとまるヤブラン（Liriope muscari）と、地下の茎で広がるコヤブラン（Liriope spicata）があります。ノースカロライナ州立大学は、<Hl>縁取りには株でまとまるヤブランが向き、コヤブランのほうが広がる勢いが強い</Hl>と説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/liriope-muscari/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Liriope muscari」</a>）。</p>,
    <p key="1">コヤブランは高さ20〜30cmで、広い日陰を覆う用途に使われます。アイオワ州立大学は、冬の終わりには葉が傷んで見えるため、<Hl>早春に草刈り機か刈り込みばさみで傷んだ葉を除く</Hl>よう勧めています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/groundcovers-shade" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Groundcovers for Shade」</a>）。</p>,
    <p key="2">葉の広い下草と組み合わせると、日陰の庭に変化が出ます。候補は<Link href="/fukkiso-sodatekata/" className={A}>フッキソウの育て方</Link>と<Link href="/tsuwabuki-sodatekata/" className={A}>ツワブキの育て方</Link>で紹介しています。1㎡に植える本数は<Link href="/tamaryu-uekata/" className={A}>タマリュウの植え方</Link>の比較表で確かめられます。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/liriope-muscari/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Liriope muscari」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/groundcovers-shade" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Groundcovers for Shade」</a>（英語。コヤブランの葉刈り。米国アイオワ州の解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "日陰の下草の植え付けや葉刈りを業者に相談する",
  ctaText: "植えたい場所の面積と日当たり、今ある株の数を伝えます。葉刈りを庭木の剪定と一緒に頼めるかを聞き、見積もりを比較してご検討ください。",
  faqHeading: "ヤブランの育て方でよくある質問",
  faqs: [
    { q: "ヤブランの葉はいつ刈りますか？", a: "新芽が伸びる前の2月が目安です。寒い地域では、新芽の動きを見て時期を調整します。" },
    { q: "ヤブランは日陰でも育ちますか？", a: "ほぼ日陰でも育ちます。成長は遅くなり、葉が長く伸びます。" },
    { q: "ヤブランに水やりは必要ですか？", a: "植えた年は必要です。根づいた後は、ほとんど要りません。" },
    { q: "ヤブランとコヤブランの違いは何ですか？", a: "ヤブランは株でまとまり、コヤブランは地下の茎で広がります。縁取りにはヤブランが向きます。" },
    { q: "ヤブランの上を歩いても大丈夫ですか？", a: "ときどき軽く踏む程度なら耐えるとされ、芝生の代わりに使われることもあります。" },
  ],
  related: [
    { href: "/tokusa-sodatekata/", label: "トクサの育て方", desc: "増えすぎを防ぐ鉢植え" },
    { href: "/fukkiso-sodatekata/", label: "フッキソウの育て方", desc: "日陰を覆う常緑の草花" },
    { href: "/tamaryu-uekata/", label: "タマリュウの植え方", desc: "間隔と必要な本数" },
    { href: "/tsuwabuki-sodatekata/", label: "ツワブキの育て方", desc: "日陰で育つ大きな葉" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "半日陰に向く植物" },
    { href: "/shukkonso-ichinenso/", label: "宿根草と一年草の使い分け", desc: "植え替えの手間を減らす" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
