import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/mulberry-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "マルベリーの育て方｜実が落ちても困らない日なたに植え、剪定は軽く｜お庭のミカタ" },
  description: "マルベリー（桑の実）の育て方を解説します。植え場所の選び方、1本で実がなる品種、実がなるまでの年数、剪定の時期と切る枝、未熟な実と樹液の注意点を、大学と公的機関の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "マルベリーの育て方",
    description: "マルベリーの植え場所、品種の選び方、剪定、食べるときの注意を、米国の2つの大学と新潟県都市緑花センターの資料をもとに整理した記事です。",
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
  slug: "mulberry-sodatekata",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "マルベリーの育て方｜植え場所、1本で実がなる品種、剪定の時期と実を食べるときの注意",
  breadcrumbLabel: "マルベリーの育て方",
  tagChips: ["マルベリー", "桑の実", "果樹", "落葉樹", "実のなる木"],
  ldHeadline: "マルベリーの育て方｜植え場所、1本で実がなる品種、剪定の時期と実を食べるときの注意",
  ldDescription: "マルベリーの植え場所、品種の選び方、剪定、食べるときの注意を、米国の2つの大学と新潟県都市緑花センターの資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">マルベリーは、<Hl>日なたから軽い日陰</Hl>で育つ桑の仲間の果樹です。フロリダ大学は、根付いた後は水やりも肥料もほとんど要らない、手のかからない木と説明しています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/edibles/fruits/mulberry/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Mulberry」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">植える前に決めたいのは場所です。落ちた実が地面を染めるため、<Hl>玄関先や駐車場、テラスの上に枝が届かない位置</Hl>を選びます。</p>
  </>),
  conclusionTitle: "実が落ちても困らない日なたに植え、剪定は枯れ枝と交差枝を中心にします。",
  conclusionBody: (<><p className="mt-4">育て方の要点を項目ごとにまとめました。</p>{table(["項目", "目安"], [["日当たり", "日なた〜軽い日陰"], ["土", "水はけがよければ、やせた砂地でも育つ"], ["水やり", "根付くまで。その後はほとんど不要"], ["肥料", "一般に不要"], ["剪定の時期", "晩秋〜冬（樹液が出にくい時期）"], ["剪定の内容", "若木は骨組み作り、成木は枯れ枝・傷んだ枝・交差枝"], ["収穫", "晩春〜夏"]])}<p className="text-xs mt-2 text-gray-600">出典：剪定の時期は<a href="https://plants.ces.ncsu.edu/plants/morus-alba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Morus alba」</a>、そのほかは<a href="https://gardeningsolutions.ifas.ufl.edu/plants/edibles/fruits/mulberry/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Mulberry」</a>（いずれも2027年1月1日確認）。</p></>),
  basicsHeading: "マルベリーの種類と性質",
  basicsIntro: <p>「マルベリー」は桑の仲間の総称で、種類によって大きさと実の味が違います。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "ブラックマルベリーは小さめ", desc: "3種の中では大きくなりにくく、フロリダ大学は家庭の庭に現実的な候補としています。実の品質も高く評価されています。" },
    { title: "ホワイトマルベリーは大きく育つ", desc: "高さ18mほどになることがあります。実は白、ピンク、黒などで、甘みはありますが、味が淡いといわれます。" },
    { title: "レッドマルベリーは成長が早い", desc: "北米原産で、高さ12mほどになります。赤黒い実がなります。" },
    { title: "四季なり性の品種もある", desc: "「イリノイエバーベアリング」は夏から秋の初めまで順に熟し、植えて1年ほどで実が付くこともあるとされています。" },
  ],
  stepsHeading: "マルベリーを植えて育てる手順",
  stepsIntro: <p>苗木を庭に植える場合の流れです。</p>,
  steps: [
    { title: "実のなる品種を選ぶ", desc: "枝垂れや曲がった枝を楽しむ品種には、実がならないものもあります。" },
    { title: "落ちた実で困らない場所を選ぶ", desc: "枝が広がる範囲に、通路や車がないかを確かめます。" },
    { title: "根付くまで水を与える", desc: "その後は、乾燥が続くときだけ様子を見ます。" },
    { title: "若いうちに骨組みを作る", desc: "軽い剪定で、残す太い枝を決めます。" },
    { title: "実が熟したら収穫する", desc: "鳥も好んで食べるため、熟した実から順に採ります。" },
  ],
  ngHeading: "マルベリーを育てるときに避けたいこと",
  ngs: [
    { title: "太い枝を何本も切ること", desc: "大きな切り口はふさがるまでに時間がかかります。成木では、傷んだ枝や交差した枝に絞ります。" },
    { title: "素手で枝を切ること", desc: "白い樹液が出ます。人によっては肌がかぶれるため、手袋を着けます。" },
    { title: "熟していない実を食べること", desc: "ノースカロライナ州立大学は、未熟な実と樹液に弱い毒性があり、胃の不調などを起こすとしています。" },
    { title: "こぼれ種の芽を放置すること", desc: "野生化しやすい木です。小さいうちに手で抜きます。" },
  ],
  proHeading: "1本で実がなるかどうかと、大きくしない考え方",
  proParas: [
    <p key="0">桑の仲間には、雌花と雄花が別の木に咲くものと、1本に両方咲くものがあります。新潟県都市緑花センターは、<Hl>「スイートマルベリー」などの品種は1本でも実ができる</Hl>と回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=218" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「クワ」</a>）。別々の木に咲く種類では、実を採るために雌の木が必要です。苗を買うときに、1本で実がなる品種かを確かめてください。</p>,
    <p key="1">成長は早い木です。ノースカロライナ州立大学は、「イリノイエバーベアリング」について、条件がよければ<Hl>1年に90cm〜1.5m伸びる</Hl>と説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/morus-alba-x-rubra-illinois-everbearing/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Morus alba x rubra &#39;Illinois Everbearing&#39;」</a>）。小さく保ちたい場合は、植える前に品種の大きさを確かめ、若いうちから枝を選びます。</p>,
    <p key="2">すでに大きくなった木を低く切り戻す場合は、時期の考え方が変わります。日本の桑園の試験では、秋に低く切ると翌春の枝枯れが増えました。<Hl>深い切り戻しは芽吹き前の春</Hl>に行う方法を、<Link href="/kuwa-sentei/" className={A}>クワ（桑）の剪定</Link>で説明しています。冬に行うのは、枯れ枝や交差枝を抜く軽い剪定です。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/plants/edibles/fruits/mulberry/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Mulberry」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/morus-alba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Morus alba」</a>（英語。ホワイトマルベリーの解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/morus-alba-x-rubra-illinois-everbearing/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Morus alba x rubra &#39;Illinois Everbearing&#39;」</a>（英語。四季なり性の品種の解説）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=218" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「クワ」</a>（1本で実がなる品種）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったマルベリーの剪定を業者に相談する",
  ctaText: "木の高さ、実を採りたいかどうか、枝が通路や隣地に出ているかを伝えます。切る枝の範囲と処分費を含めて見積もりを取り、比較してご検討ください。",
  faqHeading: "マルベリーの育て方でよくある質問",
  faqs: [
    { q: "マルベリーは1本で実がなりますか？", a: "品種によります。「スイートマルベリー」などは、1本に雌花と雄花が咲くため実ができます。" },
    { q: "マルベリーの剪定時期はいつですか？", a: "軽い剪定は、樹液が出にくい晩秋から冬が目安です。低く切り戻す場合は、芽吹き前の春に行います。" },
    { q: "マルベリーは植えて何年で実がなりますか？", a: "品種によって違います。「イリノイエバーベアリング」は、植えて1年ほどで実が付くこともあるとされています。" },
    { q: "マルベリーの実は生で食べられますか？", a: "熟した実は生で食べられ、ジャムにも使われます。熟していない実は食べないでください。" },
    { q: "マルベリーを庭に植えるときの注意点は何ですか？", a: "落ちた実が地面や車を染めることと、大きく育つことです。枝が広がる範囲を考えて場所を選びます。" },
  ],
  related: [
    { href: "/kuwa-sentei/", label: "クワ（桑）の剪定", desc: "深く切り戻す時期と枝枯れ" },
    { href: "/blackberry-sentei/", label: "ブラックベリーの剪定", desc: "実の姿が似た果樹" },
    { href: "/raspberry-sodatekata/", label: "ラズベリーの育て方", desc: "小さな庭で育てる果樹" },
    { href: "/ichijiku-saibai/", label: "イチジクの栽培", desc: "同じクワ科の果樹" },
    { href: "/popo-sodatekata/", label: "ポポーの育て方", desc: "手のかかりにくい果樹" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
