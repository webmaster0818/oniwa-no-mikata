import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/konishikisou-kujo/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "コニシキソウの駆除｜種ができる前に抜く。白い汁に触れない取り方｜お庭のミカタ" },
  description: "コニシキソウの駆除方法を解説します。葉の斑点での見分け方、種で急に増える理由、草刈りが効かない理由、手袋を使った抜き方、敷石の隙間での熱湯の使い方を、米国の2つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "コニシキソウの駆除",
    description: "コニシキソウの見分け方、抜く時期、白い汁への注意、隙間での対処を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "konishikisou-kujo",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "コニシキソウの駆除｜見分け方、手袋を使った抜き方と敷石の隙間の対処",
  breadcrumbLabel: "コニシキソウの駆除",
  tagChips: ["コニシキソウ", "トウダイグサ科", "一年草", "白い汁", "敷石の隙間"],
  ldHeadline: "コニシキソウの駆除｜見分け方、手袋を使った抜き方と敷石の隙間の対処",
  ldDescription: "コニシキソウの見分け方、抜く時期、白い汁への注意、隙間での対処を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">コニシキソウは、<Hl>見つけたらすぐに、手袋を着けて抜く</Hl>のが駆除の基本です。芽生えたばかりの小さな株でも花を付け、多くの種を作ります。種はほとんど休眠しないため、短い間に増えます（出典：<a href="https://plants.ces.ncsu.edu/plants/euphorbia-maculata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Euphorbia maculata」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">茎を折ると出る白い汁は、<Hl>皮膚のかぶれや発疹の原因</Hl>になることがあります。食べると人にもペットにも有毒とされているため、子どもやペットが触れる場所では早めに取り除きます（出典：同じ）。</p>
  </>),
  conclusionTitle: "小さいうちに手袋を着けて抜き、敷石の隙間では熱湯も使います。",
  conclusionBody: (<><p className="mt-4">場所ごとの対処をまとめました。</p>{table(["場所・状態", "対処"], [["庭・花壇", "手袋を着け、小さいうちに手で抜く"], ["敷石やコンクリートの隙間", "近くに植物がなければ、熱湯をかける"], ["芝生", "草刈りでは減らない。手で抜く"], ["毎年多く生える場所", "芽が出る前に使う除草剤で抑えられることが多い"]])}<p className="text-xs mt-2 text-gray-600">出典：熱湯は<a href="https://yardandgarden.extension.iastate.edu/faq/can-i-manage-weeds-boiling-water" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Can I manage weeds with boiling water?」</a>（雑草全般の解説）、そのほかは<a href="https://plants.ces.ncsu.edu/plants/euphorbia-maculata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Euphorbia maculata」</a>（いずれも2027年1月2日確認）。</p></>),
  basicsHeading: "コニシキソウの性質",
  basicsIntro: <p>ノースカロライナ州立大学の資料から、見分け方と増え方をまとめました。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "葉の中央に赤紫色の斑点がある", desc: "葉は長さ6〜17mmほどの楕円形で、向かい合って付きます。" },
    { title: "地面に張り付いて広がる", desc: "高さは10cm以下で、幅は90cmほどまで広がります。" },
    { title: "太い根が深く伸びる", desc: "根は深さ60cmに達することがあります。" },
    { title: "種が物に付いて運ばれる", desc: "動物の毛、靴、芝刈り機のタイヤに付いて広がります。" },
  ],
  stepsHeading: "コニシキソウを取り除く手順",
  stepsIntro: <p>庭や玄関まわりで見つけたときの進め方です。</p>,
  steps: [
    { title: "葉の斑点を確かめる", desc: "茎を折って白い汁が出るかでも見分けられます。汁には触れないようにします。" },
    { title: "手袋を着ける", desc: "素手で抜かないようにします。" },
    { title: "株の中心をつかんで抜く", desc: "茎は四方に広がっていますが、根は中心に1本あります。根元を持って引き抜きます。" },
    { title: "小さな芽も取る", desc: "小さな株でも種を作ります。同じ場所をくり返し見ます。" },
    { title: "靴や道具の土を落とす", desc: "付いた種を、ほかの場所へ運ばないようにします。" },
  ],
  ngHeading: "コニシキソウの駆除で避けたいこと",
  ngs: [
    { title: "草刈りで済ませること", desc: "地面すれすれに育つため、刈り取りでは効果がありません。" },
    { title: "素手で触ること", desc: "白い汁で皮膚がかぶれることがあります。" },
    { title: "小さいから後で抜こうと残すこと", desc: "花と種を付けるのが早く、短い間に増えます。" },
    { title: "植木のそばで熱湯を使うこと", desc: "熱湯は、雑草だけでなく植木や草花も傷めます。" },
  ],
  proHeading: "隙間での熱湯の使い方と、冬の間の備え",
  proParas: [
    <p key="0">熱湯は、<Hl>芽を出したばかりの一年草に最も効く</Hl>方法です。アイオワ州立大学は、近くに植物のない敷石や歩道の隙間での使用を挙げています（出典：<a href="https://yardandgarden.extension.iastate.edu/faq/can-i-manage-weeds-boiling-water" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Can I manage weeds with boiling water?」</a>）。やかんで草に直接かけ、7〜10日後にもう一度行います。根までは枯れないため、芽が出直した株は手で抜きます。</p>,
    <p key="1">コニシキソウは暖かい地域で茂り、霜で枯れます。それでも、<Hl>種は土の中で冬を越し、暖かくなると芽を出します</Hl>。芽は気温16〜38℃ほどの幅広い温度で出ます（出典：<a href="https://plants.ces.ncsu.edu/plants/euphorbia-maculata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Euphorbia maculata」</a>）。春から秋まで、同じ場所をくり返し見回ってください。</p>,
    <p key="2">除草剤では、芽が出る前に使うタイプで抑えやすいとされています（出典：<a href="https://plants.ces.ncsu.edu/plants/euphorbia-maculata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Euphorbia maculata」</a>）。使う場所と、まわりの植物に使えることを製品の表示で確かめます。地面に広がる草では、<Link href="/katabami-josou/" className={A}>カタバミの除草</Link>も参考にしてください。塩をまく方法は、土と植木を傷めるため<Link href="/shio-josou/" className={A}>勧められません</Link>。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/euphorbia-maculata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Euphorbia maculata」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/can-i-manage-weeds-boiling-water" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Can I manage weeds with boiling water?」</a>（英語。熱湯での除草全般の解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "駐車場や玄関まわりの除草を業者に相談する",
  ctaText: "広さ、舗装の種類、近くの植木の有無を伝えます。手取りか除草剤か、年に何回の作業になるかを見積もりで確かめ、比較してご検討ください。",
  faqHeading: "コニシキソウの駆除でよくある質問",
  faqs: [
    { q: "コニシキソウの白い汁に触るとどうなりますか？", a: "皮膚がかぶれたり、発疹が出たりすることがあります。抜くときは手袋を着けてください。" },
    { q: "コニシキソウは草刈りで減らせますか？", a: "地面に張り付くように育つため、刈り取りでは減りません。手で抜きます。" },
    { q: "コニシキソウはなぜすぐ増えるのですか？", a: "小さな株でも花を付けて種を作り、種がほとんど休眠しないためです。" },
    { q: "コニシキソウはペットに有害ですか？", a: "人にもペットにも有毒とされています。犬や猫が口にする場所では早めに取り除いてください。" },
    { q: "コンクリートの隙間ではどうすればよいですか？", a: "近くに植物がなければ熱湯が使えます。若い株に効きやすく、7〜10日後にもう一度かけます。" },
  ],
  related: [
    { href: "/tobiishi-zasso/", label: "飛び石まわりの雑草", desc: "隙間から生える草の対処" },
    { href: "/katabami-josou/", label: "カタバミの除草", desc: "地面に広がる草" },
    { href: "/shio-josou/", label: "塩での除草", desc: "土と植木に残る害" },
    { href: "/mehishiba-kujo/", label: "メヒシバの駆除", desc: "夏に茂る一年草" },
    { href: "/zasso-taisaku/", label: "庭の雑草対策", desc: "方法ごとの比較" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
