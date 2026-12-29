import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/annabelle-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "アナベルの剪定｜冬の終わりに地際まで切れる。普通のアジサイと時期が違う｜お庭のミカタ" },
  description: "アナベルの剪定時期と切る高さを解説します。アナベルは春から伸びる枝に咲くため、冬の終わりから早春に地際近くまで切っても花が咲きます。花後7月までに切る普通のアジサイとの違いと、枝が倒れるときの考え方も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "アナベルの剪定",
    description: "アナベルの剪定時期、切る高さ、普通のアジサイやカシワバアジサイとの違い、枝が倒れるときの対処を大学の資料と公的な園芸相談の回答をもとに整理した記事です。",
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
  slug: "annabelle-sentei",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "アナベルの剪定｜冬の終わりに切る高さと、普通のアジサイとの時期の違い",
  breadcrumbLabel: "アナベルの剪定",
  tagChips: ["アナベル", "アメリカノリノキ", "冬の終わり〜早春", "新枝咲き", "アジサイ"],
  ldHeadline: "アナベルの剪定｜冬の終わりに切る高さと、普通のアジサイとの時期の違い",
  ldDescription: "アナベルの剪定時期、切る高さ、普通のアジサイやカシワバアジサイとの違い、枝が倒れるときの対処を大学の資料と公的な園芸相談の回答をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">アナベルの剪定は、<Hl>冬の終わりから早春、芽が動く前</Hl>に行います。アイオワ州立大学は、アナベルを含むアメリカノリノキについて、この時期に地際まで切り戻せると説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-hydrangeas" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Hydrangeas」</a>、2026年12月29日確認）。</p>
    <p className="mb-4">庭で多く見かける普通のアジサイは、前の年の枝に花芽を持つため、冬に切ると翌年の花がなくなります。アナベルは<Hl>春から伸びる枝に花がつく</Hl>ので、冬に切っても同じ年に咲きます。先に、庭の株がどちらかを確かめてください。</p>
  </>),
  conclusionTitle: "アナベルは冬の終わりに切ります。普通のアジサイを同じ時期に切ると、花が咲きません。",
  conclusionBody: (<><p className="mt-4">アジサイの仲間を、花のつく枝と剪定時期で比べました。</p>{table(["種類", "花がつく枝", "剪定の時期"], [["アナベル（アメリカノリノキ）", "その年に伸びた枝", "冬の終わり〜早春。地際まで切れる"], ["ノリウツギ（ピラミッドアジサイなど）", "その年に伸びた枝", "早春。数本の枝を選んで減らし、大きさを抑える"], ["普通のアジサイ", "前の年に伸びた枝", "花後の6〜7月。8〜12月に切ると翌年の花が望めない"], ["カシワバアジサイ", "前の年に伸びた枝", "花後に、必要な分だけ"]])}<p className="text-xs mt-2 text-gray-600">出典：普通のアジサイの時期は<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号2、ほかは<a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-hydrangeas" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Hydrangeas」</a>（いずれも2026年12月29日確認）。普通のアジサイにも、その年の枝に咲く品種があります。</p></>),
  basicsHeading: "アナベルの性質と、剪定に関わる特徴",
  basicsIntro: <p>アナベルは、北米東部に自生するアメリカノリノキの園芸品種で、1960年代の初めに紹介されました。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さは1.2〜1.5mほど", desc: "アイオワ州立大学の資料にある、アメリカノリノキの高さです。冬に切っても、春から新しい枝が伸びます。" },
    { title: "雨で花が垂れやすい", desc: "地際まで切ると、新しい枝に大きな花がつきます。強い雨の後は、花の重みで枝が曲がり、垂れることがあります。" },
    { title: "土で花の色は変わらない", desc: "普通のアジサイと違い、土の酸性・アルカリ性で花の色は変わりません。花は白が基本で、ピンクの花の品種もあります。" },
    { title: "寒さで枝が枯れても咲く", desc: "冬に地上の枝が枯れても、春に出る枝に花がつきます。" },
  ],
  stepsHeading: "アナベルの冬の剪定の手順",
  stepsIntro: <p>葉が落ちて枝だけになった株を、芽が動く前に切ります。</p>,
  steps: [
    { title: "アナベルかどうかを確かめる", desc: "名札や前年の花の写真で確かめます。分からない株は冬に切らず、花が咲いてから判断します。" },
    { title: "枯れた枝と弱い枝を切る", desc: "細い枝、折れた枝、傷んだ枝を先に付け根から除きます。" },
    { title: "残りの枝を切る高さを決める", desc: "大きな花を咲かせたいときは地際近くで切ります。花の重みで倒れるのが気になる株は、枝を少し長めに残して様子を見ます。" },
    { title: "芽の上で切る", desc: "枝を残す場合は、ふくらみのある芽の少し上で切ります。" },
    { title: "春に肥料を与える", desc: "芽が伸び始めたら、株元から15cmほど離して、ゆっくり効く肥料を施します。" },
  ],
  ngHeading: "アナベルの花を減らす手入れ",
  ngs: [
    { title: "春に枝が伸びてから切ること", desc: "その年の花は、伸びている枝の先につきます。芽が動いた後に切ると、花を落とします。" },
    { title: "普通のアジサイも一緒に冬に切ること", desc: "大和市の園芸相談は、8〜12月に剪定するとできた花芽がなくなると回答しています。並べて植えている場合は、株ごとに時期を分けます。" },
    { title: "水を切らすこと", desc: "アジサイの仲間は乾燥に強くありません。乾く時期の水切れは、花が減る原因になります。" },
    { title: "日の当たらない場所に植えること", desc: "直射日光が1日2時間以下では、花がつかないことがあります。" },
  ],
  proHeading: "枝が倒れるとき、花後に切りたいとき",
  proParas: [
    <p key="0">地際まで切る方法は、枝の勢いと花の大きさを優先する切り方です。<a href="https://plants.ces.ncsu.edu/plants/hydrangea-arborescens/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hydrangea arborescens」</a>は、花の大きさと引き換えに、強い雨の後は枝が曲がって垂れると説明しています。倒れるのを避けたい場合は、支柱や低い柵で支える方法があります。枝を長めに残す高さについては、確認した資料に数値の記載がありません。</p>,
    <p key="1">花が終わった後に、色あせた花だけを切り取っても、翌年の花には影響しません。翌年の花は、来年の春に伸びる枝につくためです。花を残して色の変化を楽しむ場合は<Link href="/akiiro-ajisai/" className={A}>秋色アジサイとは</Link>をご覧ください。</p>,
    <p key="2">普通のアジサイの切り方は<Link href="/ajisai-sentei-kanri/" className={A}>アジサイの剪定と管理</Link>、カシワバアジサイは<Link href="/kashiwaba-ajisai-sentei/" className={A}>カシワバアジサイの剪定</Link>で説明しています。なお、アメリカノリノキは人や犬、猫、馬に有毒とされています（ノースカロライナ州立大学）。切った枝や葉は、ペットや小さな子どもの手の届かない所で片付けてください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-hydrangeas" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Hydrangeas」</a>（英語・2022年6月更新。米国アイオワ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/growing-hydrangeas-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Hydrangeas in Iowa」</a>（英語・2025年11月更新）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/hydrangea-arborescens/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hydrangea arborescens」</a>（英語）</li>
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号2</li>
      </ul>
    </div>,
  ],
  ctaHeading: "アジサイの剪定を業者に相談する",
  ctaText: "株の数と高さ、種類が分かる花の写真、前に切った時期を伝えます。種類ごとに剪定時期を分けてもらえるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "アナベルの剪定でよくある質問",
  faqs: [
    { q: "アナベルの剪定時期はいつですか？", a: "冬の終わりから早春、芽が動く前です。普通のアジサイの花後の剪定とは時期が異なります。" },
    { q: "アナベルは地際まで切っても咲きますか？", a: "咲きます。花は春から伸びる枝につくためです。" },
    { q: "アナベルを剪定しないとどうなりますか？", a: "花は咲きます。枯れた枝や弱い枝が残るため、早春にその枝だけでも取り除きます。" },
    { q: "ピンクのアナベルも同じ切り方ですか？", a: "アメリカノリノキのピンクの品種であれば、同じくその年の枝に咲きます。名札で種類を確かめてから切ってください。" },
    { q: "アナベルか普通のアジサイか分からないときは？", a: "冬に切らず、花を見て判断します。普通のアジサイを冬に切ると、翌年の花がなくなるおそれがあります。" },
  ],
  related: [
    { href: "/pyramid-ajisai/", label: "ピラミッドアジサイの剪定と育て方", desc: "早春に枝を選んで切る" },
    { href: "/ajisai-sentei-kanri/", label: "アジサイの剪定と管理", desc: "種類による花芽の付き方の違い" },
    { href: "/kashiwaba-ajisai-sentei/", label: "カシワバアジサイの剪定", desc: "花後の7月中に切る種類" },
    { href: "/akiiro-ajisai/", label: "秋色アジサイとは", desc: "花を秋まで残す場合の切り方" },
    { href: "/ajisai-uekae/", label: "アジサイの植え替え", desc: "時期・頻度・土の配合" },
    { href: "/ajisai-byoki/", label: "アジサイの病気", desc: "葉化病と葉の病斑の対処" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
