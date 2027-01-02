import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/hamasuge-kujo/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ハマスゲの駆除｜引き抜くと塊茎が残る。掘り取りと水はけの改善｜お庭のミカタ" },
  description: "ハマスゲの駆除方法を解説します。三角形の茎での見分け方、引き抜くと再び生える理由、塊茎ごと掘り取る手順、防草シートやマルチングの効果、芝生での除草剤の考え方を、米国の3つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ハマスゲの駆除",
    description: "ハマスゲの見分け方、掘り取りの手順、防草シートや除草剤の効果を、米国の3つの大学の資料をもとに整理した記事です。",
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
  slug: "hamasuge-kujo",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "ハマスゲの駆除｜再び生える理由、塊茎ごと掘り取る手順と防草シートの効果",
  breadcrumbLabel: "ハマスゲの駆除",
  tagChips: ["ハマスゲ", "カヤツリグサ科", "塊茎", "芝生の雑草", "多年草"],
  ldHeadline: "ハマスゲの駆除｜再び生える理由、塊茎ごと掘り取る手順と防草シートの効果",
  ldDescription: "ハマスゲの見分け方、掘り取りの手順、防草シートや除草剤の効果を、米国の3つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ハマスゲは、<Hl>地下の塊茎（かいけい）ごと掘り取る</Hl>のが駆除の基本です。引き抜くと、土の中に根の一部が残り、そこから新しい株が出ることがあります（出典：<a href="https://plants.ces.ncsu.edu/plants/cyperus-rotundus/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Cyperus rotundus」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">フロリダ大学は、生えている場所が少なければ手で取り除けるとし、数日後に見直して新しい芽を取る作業を続けるよう説明しています。<Hl>防草シートやマルチングでは抑えられない</Hl>ともしています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/sedges/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Sedges」</a>、同日確認）。出典はいずれも米国の大学です。時期は日本の気候に読み替えてください。</p>
  </>),
  conclusionTitle: "小さいうちに塊茎ごと掘り取り、数日おきに新しい芽を取り続けます。",
  conclusionBody: (<><p className="mt-4">駆除の要点を項目ごとにまとめました。</p>{table(["項目", "目安"], [["見分け方", "茎の断面が三角形。葉は3方向に付くことが多い"], ["増え方", "主に地下茎と塊茎。種からの芽生えは少ない"], ["少ない場合", "移植ごてなどで、根と塊茎ごと掘り取る"], ["掘った後", "数日後に見直し、新しい芽を取る"], ["広がった場合", "手取りだけでは抑えきれないことがある"], ["防草シート・マルチング", "効果がないとされる"], ["除草剤", "繰り返しの使用が必要。数年かかることもある"], ["予防", "水はけを直し、水のやりすぎをやめる"]])}<p className="text-xs mt-2 text-gray-600">出典：掘り取る道具は<a href="https://yardandgarden.extension.iastate.edu/faq/how-do-i-control-yellow-nutsedge-my-lawn-and-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How do I control yellow nutsedge in my lawn and garden?」</a>（近縁のショクヨウガヤツリの解説）、そのほかは<a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/sedges/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Sedges」</a>（2027年1月2日確認）。</p></>),
  basicsHeading: "ハマスゲの性質",
  basicsIntro: <p>駆除が難しい理由は、地下の部分にあります（出典：<a href="https://plants.ces.ncsu.edu/plants/cyperus-rotundus/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Cyperus rotundus」</a>）。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "冬に枯れ、春にまた芽を出す", desc: "秋に地上部が枯れても、地下の塊茎から春に新しい芽が出ます。" },
    { title: "湿った場所を好み、乾燥にも耐える", desc: "湿った日なたで最もよく育ちますが、乾いた荒れ地にも広がります。" },
    { title: "塊茎に養分をためる", desc: "株を抜くと、木の実のような塊と長い根が見えます。" },
    { title: "世界的な雑草", desc: "90か国を超える地域で、畑の雑草として報告されています。" },
  ],
  stepsHeading: "ハマスゲを掘り取る手順",
  stepsIntro: <p>花壇や庭に点々と生えている場合の進め方です。</p>,
  steps: [
    { title: "茎を触って確かめる", desc: "断面が三角形であれば、イネ科の草ではなくカヤツリグサの仲間と判断できます。" },
    { title: "生えている範囲を調べる", desc: "庭全体を見て、手で取れる量かどうかを決めます。" },
    { title: "株のまわりから掘り起こす", desc: "引っ張らず、移植ごてや除草用の道具で、根と塊茎を土ごと持ち上げます。" },
    { title: "根を日に当てて乾かす", desc: "掘り出した根は土に戻さず、日なたで乾かします。" },
    { title: "数日後に見直す", desc: "残った塊茎から出た芽を取ります。芽が出なくなるまで繰り返します。" },
  ],
  ngHeading: "ハマスゲの駆除で避けたいこと",
  ngs: [
    { title: "茎をつかんで引き抜くこと", desc: "根や塊茎がちぎれて土に残ります。近縁のショクヨウガヤツリでは、残った塊茎が数週間で芽を出すとされています。" },
    { title: "防草シートだけで済ませること", desc: "シートを敷いても抑えられないとされています。先に掘り取ります。" },
    { title: "水のやりすぎを続けること", desc: "湿った状態が続く場所は、ハマスゲに適した環境になります。" },
    { title: "1回の除草剤で終わりにすること", desc: "根や塊茎から再び生えるため、繰り返しが必要です。" },
  ],
  proHeading: "芝生に生えた場合と、除草剤を使うとき",
  proParas: [
    <p key="0">芝生では、まず環境を直します。フロリダ大学は、<Hl>いつも湿っている場所、踏み固められた場所、芝の根が弱っている場所</Hl>で増えやすいとしています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/sedges/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Sedges」</a>）。水やりの回数を減らし、必要なら排水を改善します。<Link href="/niwa-mizuhake/" className={A}>庭の水はけの直し方</Link>も参考にしてください。</p>,
    <p key="1">除草剤では、<Hl>草の種類を確かめてから選ぶ</Hl>ことが大切です。よく似たショクヨウガヤツリについて、アイオワ州立大学は、芝生では晩春から初夏に使い始め、複数回の使用が必要と説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/faq/how-do-i-control-yellow-nutsedge-my-lawn-and-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How do I control yellow nutsedge in my lawn and garden?」</a>）。一方、ノースカロライナ州立大学は、ハマスゲはほとんどの除草剤に強いとしています（出典：<a href="https://plants.ces.ncsu.edu/plants/cyperus-rotundus/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Cyperus rotundus」</a>）。</p>,
    <p key="2">使う場合は、ハマスゲに使えること、自宅の芝の種類に使えることを製品の表示で確かめます。フロリダ大学は、食べられる作物の近くでは、その作物に使える表示のない製品を避けるよう求めています。散布した場所には、表示された時間が過ぎるまで<Hl>子どもやペットを入れない</Hl>ようにします（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/sedges/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Sedges」</a>）。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/sedges/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Sedges」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/cyperus-rotundus/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Cyperus rotundus」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/how-do-i-control-yellow-nutsedge-my-lawn-and-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How do I control yellow nutsedge in my lawn and garden?」</a>（英語。近縁のショクヨウガヤツリの解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭の除草を業者に相談する",
  ctaText: "生えている範囲、芝生か花壇か、残したい植物を伝えます。掘り取りと除草剤のどちらで進めるか、後日の見直しを含むかを確かめ、比較してご検討ください。",
  faqHeading: "ハマスゲの駆除でよくある質問",
  faqs: [
    { q: "ハマスゲは抜いても生えてきますか？", a: "根や塊茎が土に残ると、新しい株が出ることがあります。引き抜かずに、塊茎ごと掘り取ります。" },
    { q: "ハマスゲに防草シートは効きますか？", a: "フロリダ大学は、防草シートもマルチングも効果がないとしています。敷く前に掘り取り、芽が出なくなったことを確かめます。" },
    { q: "ハマスゲとイネ科の雑草はどう見分けますか？", a: "茎の断面を見ます。ハマスゲの茎は三角形で、中が詰まっています。" },
    { q: "ハマスゲの駆除は何年かかりますか？", a: "除草剤を使う場合でも、なくなるまで数年かかることがあるとされています。掘り取る場合は、株が若いうちに始めます。" },
    { q: "ハマスゲが増える原因は何ですか？", a: "水はけの悪さや水のやりすぎで湿った状態が続くこと、土が踏み固められることが挙げられています。" },
  ],
  related: [
    { href: "/chigaya-kujo/", label: "チガヤの駆除", desc: "地下茎を掘り取る手順" },
    { href: "/shibafu-zasso/", label: "芝生の雑草", desc: "種類ごとの取り方" },
    { href: "/mehishiba-kujo/", label: "メヒシバの駆除", desc: "芝生に多いイネ科の一年草" },
    { href: "/zasso-taisaku/", label: "庭の雑草対策", desc: "方法ごとの比較" },
    { href: "/niwa-mizuhake/", label: "庭の水はけ", desc: "湿った場所の直し方" },
    { href: "/dokudami-sugina-taisaku/", label: "ドクダミ・スギナの対策", desc: "地下茎で増える草" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
