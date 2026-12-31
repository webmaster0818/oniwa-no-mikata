import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/boxwood-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ボックスウッドの育て方｜浅い根を守り、刈り込みは春から夏の半ばまで｜お庭のミカタ" },
  description: "ボックスウッド（セイヨウツゲ）の育て方を解説します。日当たりと土、浅い根を守るマルチング、刈り込みの時期と回数、葉のない枝まで切らない注意点、葉の毒性を大学と公的機関の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ボックスウッドの育て方",
    description: "ボックスウッドの植え場所、マルチング、刈り込みの時期、葉の毒性を、米国の大学と新潟県都市緑花センターの資料をもとに整理した記事です。",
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
  slug: "boxwood-sodatekata",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "ボックスウッドの育て方｜植え場所、浅い根の守り方、刈り込みの時期と切り戻しの限度",
  breadcrumbLabel: "ボックスウッドの育て方",
  tagChips: ["ボックスウッド", "セイヨウツゲ", "生垣", "刈り込み", "毒性に注意"],
  ldHeadline: "ボックスウッドの育て方｜植え場所、浅い根の守り方、刈り込みの時期と切り戻しの限度",
  ldDescription: "ボックスウッドの植え場所、マルチング、刈り込みの時期、葉の毒性を、米国の大学と新潟県都市緑花センターの資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ボックスウッドは、日なたから半日陰の<Hl>水はけのよい土</Hl>で育つ常緑の低木です。ノースカロライナ州立大学は、セイヨウツゲ（Buxus sempervirens）について、根が浅いため深く植えず、<Hl>株元を数cmのマルチで覆う</Hl>よう勧めています（出典：<a href="https://plants.ces.ncsu.edu/plants/buxus-sempervirens/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Buxus sempervirens」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">形を整える軽い刈り込みは、<Hl>春から夏の半ばまで</Hl>に行います。アイオワ州立大学は、夏の終わりに切ると、その後に伸びた枝が冬までに固まらないおそれがあるため避けるよう説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "水はけのよい場所に浅めに植え、刈り込みは夏の半ばまでに終えます。",
  conclusionBody: (<><p className="mt-4">育て方の要点を項目ごとにまとめました。</p>{table(["項目", "目安"], [["日当たり", "日なた〜半日陰。冷たい風と冬の強い日差しを避ける"], ["土", "水はけのよい土。粘土質でも砂質でも育つ"], ["植え付け", "深く植えない。株元をマルチで覆う"], ["枯れ枝の整理", "早春（アイオワ州では4月上旬〜中旬）"], ["軽い刈り込み", "春〜夏の半ば"], ["避けたい時期", "早すぎる春と、夏の終わり"]])}<p className="text-xs mt-2 text-gray-600">出典：日当たり・土・植え付け・避けたい時期は<a href="https://plants.ces.ncsu.edu/plants/buxus-sempervirens/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Buxus sempervirens」</a>、枯れ枝の整理と刈り込みの時期は<a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>（いずれも2027年1月1日確認）。</p></>),
  basicsHeading: "ボックスウッドの性質",
  basicsIntro: <p>ノースカロライナ州立大学がセイヨウツゲについて説明している性質です。品種によって大きさは変わります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "成長はゆっくり", desc: "剪定をしなければ高さ4.5〜6mになりますが、刈り込みで低く保てます。" },
    { title: "根が浅い", desc: "土の表面近くに根があるため、暑さと乾きから守る必要があります。" },
    { title: "枝葉が密に茂る", desc: "毎年少し枝を間引くと、内側に光と風が入ります。" },
    { title: "葉に毒性がある", desc: "食べると吐き気や下痢などを起こすことがあり、樹液で肌がかぶれる場合もあります。" },
  ],
  stepsHeading: "ボックスウッドを育てる手順",
  stepsIntro: <p>植え付けから毎年の手入れまでの流れです。</p>,
  steps: [
    { title: "風の強くない場所を選ぶ", desc: "冬の風と強い日差しは、葉が乾いて茶色くなる原因になります。" },
    { title: "浅めに植える", desc: "根鉢の上面が深く埋まらないようにします。" },
    { title: "株元を覆う", desc: "バークなどを数cm敷き、浅い根の乾きと高温を防ぎます。" },
    { title: "早春に枯れ枝を除く", desc: "冬に傷んだ枝先を確かめて切り取ります。" },
    { title: "夏の半ばまでに形を整える", desc: "伸びた枝先を軽く刈り、混んだ枝は少し間引きます。" },
  ],
  ngHeading: "ボックスウッドを育てるときに避けたいこと",
  ngs: [
    { title: "葉のない部分まで切り戻すこと", desc: "枯れ込んだ部分まで切ると大きなすき間ができ、簡単にはふさがりません。" },
    { title: "夏の終わりに刈り込むこと", desc: "遅く伸びた枝は、寒さが来る前に十分固まらないことがあります。" },
    { title: "水がたまる場所に植えること", desc: "水はけのよい土を好む木です。" },
    { title: "ペットが葉をかじる場所に置くこと", desc: "犬、猫、馬に害があるとされています。切った枝葉も放置せずに片付けます。" },
  ],
  proHeading: "生垣にするときの刈り方と、イヌツゲとの見分け方",
  proParas: [
    <p key="0">低い生垣にするときは、<Hl>上を狭く、下を広く</Hl>刈ります。アイオワ州立大学は、下の枝まで日が当たる形にすると、上から下まで葉の詰まった生垣になると説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-formal-hedges" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Formal Hedges」</a>）。新潟県都市緑花センターも、ツゲの生垣について年2〜3回の刈り込みで形を整えるよう回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=408" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ツゲ」</a>）。</p>,
    <p key="1">大きくなりすぎた株を一度に小さくするのは難しい木です。アイオワ州立大学は、ツゲの仲間は葉のない枝からも芽を出すことがあるものの、<Hl>元の姿に近づくまで長い年月がかかり、すき間が残る株もある</Hl>としています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-large-overgrown-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Large, Overgrown Shrubs」</a>）。緑の葉が残る位置で止め、毎年少しずつ整えます。</p>,
    <p key="2">日本で「ツゲ」として売られる苗には、別の科のイヌツゲもあります。新潟県都市緑花センターは、<Hl>葉が向かい合って付くのがツゲ、互い違いに付くのがイヌツゲ</Hl>と案内しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=408" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ツゲ」</a>）。日本のツゲの剪定時期と、葉を食べるツゲノメイガについては<Link href="/tsuge-sentei/" className={A}>ツゲの剪定</Link>で、イヌツゲは<Link href="/inutsuge-sentei/" className={A}>イヌツゲの剪定</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/buxus-sempervirens/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Buxus sempervirens」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-formal-hedges" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Formal Hedges」</a>（英語。生垣の形）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-large-overgrown-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Large, Overgrown Shrubs」</a>（英語。大きくなりすぎた常緑低木の扱い）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=408" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ツゲ」</a>（生垣の刈り込み回数と葉の付き方）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "ボックスウッドの生垣の刈り込みを業者に相談する",
  ctaText: "生垣の長さと高さ、すき間や枯れ枝の有無を伝えます。どこまで低くできるかを現地で確かめてもらい、見積もりを比較してご検討ください。",
  faqHeading: "ボックスウッドの育て方でよくある質問",
  faqs: [
    { q: "ボックスウッドの剪定時期はいつですか？", a: "形を整える軽い刈り込みは、春から夏の半ばまでが目安です。枯れた枝は早春に取り除きます。" },
    { q: "ボックスウッドは日陰でも育ちますか？", a: "半日陰までなら育つとされています。1日に2〜6時間ほど日が当たる場所が目安です。" },
    { q: "ボックスウッドに毒はありますか？", a: "葉に毒性があり、食べると吐き気や下痢などを起こすことがあります。樹液で肌がかぶれる場合もあるため、剪定では手袋を着けます。" },
    { q: "ボックスウッドの葉が冬に茶色くなるのはなぜですか？", a: "風や冬の強い日差しで葉が乾くと、茶色みを帯びることがあります。病気や害虫の場合もあるため、枝や葉の裏も確かめます。" },
    { q: "ボックスウッドとイヌツゲの違いは何ですか？", a: "ボックスウッドはツゲ科で葉が向かい合って付きます。イヌツゲは葉が互い違いに付く別の木です。" },
  ],
  related: [
    { href: "/tsuge-sentei/", label: "ツゲの剪定", desc: "剪定時期とツゲノメイガ" },
    { href: "/inutsuge-sentei/", label: "イヌツゲの剪定", desc: "葉が互い違いに付く別の木" },
    { href: "/ikegaki-karikomi/", label: "生垣の刈り込み", desc: "時期と形の整え方" },
    { href: "/ikegaki-shurui/", label: "生垣の種類", desc: "高さと手間で選ぶ" },
    { href: "/privet-sentei/", label: "プリペットの剪定", desc: "伸びの早い生垣の木" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
