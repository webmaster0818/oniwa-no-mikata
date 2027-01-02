import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/chigaya-kujo/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "チガヤの駆除方法｜抜いても生える理由と、地下茎を掘り取る手順｜お庭のミカタ" },
  description: "チガヤの駆除方法を解説します。白い穂や葉の中央の線での見分け方、抜いても生える理由、地下茎を3〜4週間に2〜3回掘り取る手順、除草剤の考え方を、米国の3つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "チガヤの駆除",
    description: "チガヤの見分け方、抜いても生える理由、地下茎の掘り取り方を、米国の3つの大学の資料をもとに整理した記事です。",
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
  slug: "chigaya-kujo",
  published: "2027-01-03",
  updatedLabel: "2027年1月3日",
  h1: "チガヤの駆除方法｜抜いても生える理由と、地下茎を繰り返し掘り取る手順",
  breadcrumbLabel: "チガヤの駆除",
  tagChips: ["チガヤ", "雑草", "地下茎", "イネ科", "多年草"],
  ldHeadline: "チガヤの駆除方法｜抜いても生える理由と、地下茎を繰り返し掘り取る手順",
  ldDescription: "チガヤの見分け方、抜いても生える理由、地下茎の掘り取り方を、米国の3つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">チガヤは、地上の葉を抜くだけではなくなりません。<Hl>土の中に長い地下茎があり、小さな切れ端からも新しい株が育つ</Hl>ためです（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/cogongrass/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Cogongrass」</a>、2027年1月3日確認）。</p>
    <p className="mb-4">対策の基本は、<Hl>株が少ないうちに地下茎ごと掘り取り、日をおいて繰り返す</Hl>ことです。チガヤはアジアにも自生する草で、この記事で使う米国の資料は、外から入って広がった土地での解説です。被害の大きさは日本の庭と同じではありませんが、地下茎で増える性質は駆除の参考になります。</p>
  </>),
  conclusionTitle: "小さな群れのうちに、地下茎を2〜3回に分けて掘り取ります。",
  conclusionBody: (<><p className="mt-4">チガヤの見分け方と対策の要点です。</p>{table(["項目", "目安"], [["葉", "細長く、中央付近に白っぽい線がある。ふちは細かいのこぎり状"], ["穂", "春から夏に出る、白くふわふわした穂"], ["増え方", "地下茎と、風で飛ぶ種"], ["地下茎の深さ", "深いものは60〜120cmほど"], ["掘り取り", "3〜4週間の間に2〜3回、見える地下茎を取り除く"]])}<p className="text-xs mt-2 text-gray-600">出典：葉と地下茎の深さは<a href="https://plants.ces.ncsu.edu/plants/imperata-cylindrica/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Imperata cylindrica」</a>、穂と増え方は<a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/cogongrass/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Cogongrass」</a>と<a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/weedy-grasses/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Weedy Grasses」</a>、掘り取りの回数は、同じように地下茎で増える別のイネ科の草についての<a href="https://yardandgarden.extension.iastate.edu/faq/how-do-i-control-grasses-my-iris-bed" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How do I control grasses in my iris bed?」</a>（いずれも2027年1月3日確認）。</p></>),
  basicsHeading: "チガヤが抜いても生えてくる理由",
  basicsIntro: <p>地上の葉を減らしても、土の中の部分が残ります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "切れ端から育つ", desc: "根の小さな切れ端からも新しい株ができます。土を耕すと、切れ端を広げることがあります。" },
    { title: "乾燥に耐える", desc: "地下茎に水分を保つため、長く雨が降らない時期も生き残ります。" },
    { title: "丸く広がる", desc: "群れは円い形になりやすく、外側へ広がります。" },
    { title: "種も飛ぶ", desc: "白い穂の種は風に運ばれ、離れた場所でも芽を出します。" },
  ],
  stepsHeading: "チガヤの地下茎を掘り取る手順",
  stepsIntro: <p>庭や花壇に小さな群れがある場合の進め方です。アイオワ州立大学が、地下茎で増える草の多い花壇について説明している方法を参考にしました（出典：<a href="https://yardandgarden.extension.iastate.edu/faq/how-do-i-control-grasses-my-iris-bed" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How do I control grasses in my iris bed?」</a>）。</p>,
  steps: [
    { title: "手袋と長袖を着ける", desc: "葉のふちには硬いガラス質の結晶があります。" },
    { title: "白い穂を先に切る", desc: "種が飛ぶ前に切り、袋に入れて庭の外へ出します。" },
    { title: "残したい植物を掘り上げる", desc: "地下茎が根にからんでいれば、ていねいに外し、日陰に仮に置きます。" },
    { title: "群れの外側から掘る", desc: "スコップで土ごと起こし、地下茎をちぎらないように持ち上げます。" },
    { title: "土に残った地下茎を拾う", desc: "小さな切れ端も取り除きます。" },
    { title: "3〜4週間の間に2〜3回繰り返す", desc: "見える地下茎がなくなってから、植物を戻します。" },
  ],
  ngHeading: "チガヤの駆除で避けたいこと",
  ngs: [
    { title: "葉だけを引き抜くこと", desc: "地下茎が残り、また芽が出ます。" },
    { title: "耕うん機で細かく砕くこと", desc: "切れ端が庭に広がり、株が増えるおそれがあります。" },
    { title: "火で焼くこと", desc: "非常に燃えやすい草です。焼けた後も地下茎から再び生えるため、火事の危険だけが増えます。" },
    { title: "掘った土を別の花壇に使うこと", desc: "切れ端が混ざると、移した先で増えます。" },
  ],
  proHeading: "広い範囲に生えたときと、園芸品種の注意",
  proParas: [
    <p key="0">フロリダ大学は、チガヤは<Hl>早く見つけて始めるほど対処しやすい</Hl>とし、広がりを防ぐには、除草剤とほかの方法を組み合わせると説明しています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/weedy-grasses/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Weedy Grasses」</a>）。掘り取れない広さなら、除草剤を使うかどうかを業者と相談します。使う場合は、チガヤなどの多年生のイネ科の草に使えることを、製品の表示で確かめます。</p>,
    <p key="1">除草剤は、残したい植物も枯らすことがあります。安全な使い方は<Link href="/josozai-anzen/" className={A}>除草剤を庭で使うときの安全</Link>で確認してください。芝生に混じったチガヤは、芝も同じイネ科です。<Hl>イネ科の草を枯らす薬は芝も傷めるおそれがある</Hl>ため、芝に使えるかどうかも必ず確かめます。</p>,
    <p key="2">葉先が赤くなる<Hl>「レッドバロン」などの園芸品種</Hl>も、同じ植物です。種ができにくい品種として売られていても、地下茎では速く広がり、元の緑の性質に戻ることもあるとされています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/cogongrass/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Cogongrass」</a>）。庭に植えるときは、地面に直接植えず、鉢で育てる方法を検討してください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月3日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/cogongrass/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Cogongrass」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/weedy-grasses/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Weedy Grasses」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/imperata-cylindrica/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Imperata cylindrica」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/how-do-i-control-grasses-my-iris-bed" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How do I control grasses in my iris bed?」</a>（英語。シバムギなど、地下茎で増える草の解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "チガヤの駆除を業者に相談する",
  ctaText: "生えている広さ、芝生か花壇か、残したい植物を伝えます。掘り取りと除草剤のどちらで進めるか、後日の見直しを含むかを確かめ、比較してご検討ください。",
  faqHeading: "チガヤの駆除でよくある質問",
  faqs: [
    { q: "チガヤは抜いても生えてきますか？", a: "地下茎が残ると、また生えてきます。葉を抜くのではなく、土ごと掘り起こして地下茎を取り除きます。" },
    { q: "チガヤの駆除はいつ始めるとよいですか？", a: "見つけたら早く始めます。群れが小さいほど取り除きやすく、穂が出る前なら種が飛ぶのも防げます。" },
    { q: "チガヤはどのように見分けますか？", a: "春から夏に出る、白くふわふわした穂が目印です。葉は細長く、中央付近に白っぽい線があります。" },
    { q: "チガヤは刈るだけでなくなりますか？", a: "刈るだけでは地下茎が残ります。種が飛ぶのを防ぐ効果はありますが、掘り取りと組み合わせます。" },
    { q: "レッドバロンは庭に植えても大丈夫ですか？", a: "地下茎で速く広がるとされています。植えるなら、根が外に出ない鉢で育てる方法があります。" },
  ],
  related: [
    { href: "/dokudami-sugina-taisaku/", label: "ドクダミ・スギナの対策", desc: "地下茎で増える草" },
    { href: "/hamasuge-kujo/", label: "ハマスゲの駆除", desc: "塊茎ごと掘り取る手順" },
    { href: "/kusakari-jiki/", label: "草刈りの時期", desc: "年に何回刈るか" },
    { href: "/bousou-sheet/", label: "防草シート", desc: "選び方と敷き方" },
    { href: "/josozai-anzen/", label: "除草剤の安全", desc: "庭で使うときの注意" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
