import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/yabugarashi-kujo/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ヤブガラシの駆除｜地下茎が切れると増える。若い芽の取り方と切り口の処理｜お庭のミカタ" },
  description: "ヤブガラシの駆除方法を解説します。5枚の小葉での見分け方、切っても再び生える理由、若いつるを掘り取る手順、木にからんだつるの外し方、除草剤の使い方を、米国の2つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ヤブガラシの駆除",
    description: "ヤブガラシの見分け方、掘り取り、木にからんだつるの処理を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "yabugarashi-kujo",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "ヤブガラシの駆除｜切っても生える理由、若い芽の掘り取りと木にからんだ場合の対処",
  breadcrumbLabel: "ヤブガラシの駆除",
  tagChips: ["ヤブガラシ", "ブドウ科", "つる性雑草", "地下茎", "多年草"],
  ldHeadline: "ヤブガラシの駆除｜切っても生える理由、若い芽の掘り取りと木にからんだ場合の対処",
  ldDescription: "ヤブガラシの見分け方、掘り取り、木にからんだつるの処理を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ヤブガラシは、<Hl>芽が小さいうちに地下茎ごと掘り取り、出てくる芽を取り続ける</Hl>ことで減らします。ノースカロライナ州立大学は、地下茎で広がり、地下茎が切れたり掘り返されたりすると再生すると説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/causonis-japonica/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Causonis japonica」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">大きく育って植木にからんだ場合は、株元で切り、切り口に除草剤を塗る方法があります。アイオワ州立大学が、つる性の多年草全般の対処として紹介しているものです（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/managing-weedy-vines" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Managing Weedy Vines」</a>、同日確認）。この方法の解説に、ヤブガラシの名前は出てきません。</p>
  </>),
  conclusionTitle: "若い芽は雨の後に掘り取り、からんだつるは株元で切ってから外します。",
  conclusionBody: (<><p className="mt-4">株の状態ごとに、対処をまとめました。</p>{table(["状態", "対処"], [["出たばかりの芽", "雨の後など土が湿った日に、根元から掘り取る"], ["長く伸びたつる", "先に株元で切り、上の部分が枯れてから外す"], ["植木にからんだ大きな株", "株元で切り、切り口に除草剤を塗る"], ["まわりに残したい植物がない", "葉に除草剤をかける方法も使える"], ["刈り取りだけで減らす", "新しい芽を一度も伸ばさず、数年続ける必要がある"]])}<p className="text-xs mt-2 text-gray-600">出典：いずれも<a href="https://yardandgarden.extension.iastate.edu/how-to/managing-weedy-vines" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Managing Weedy Vines」</a>（つる性雑草全般の解説、2027年1月2日確認）。</p></>),
  basicsHeading: "ヤブガラシの性質",
  basicsIntro: <p>ノースカロライナ州立大学の資料から、見分け方と困る点をまとめました。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "小葉が5枚まとまって付く", desc: "左右に2枚ずつ、先に柄の長い1枚が付きます。縁にはぎざぎざがあります。" },
    { title: "巻きひげで木や物に付く", desc: "葉の反対側から巻きひげが出て、12mほどまで伸びることがあります。" },
    { title: "夏の終わりに小さな花が咲く", desc: "ピンクや黄色の、杯の形をした花がまとまって咲きます。" },
    { title: "日陰でも育つ", desc: "日なたから深い日陰まで、幅広い場所で育ちます。" },
  ],
  stepsHeading: "ヤブガラシを減らす手順",
  stepsIntro: <p>庭の植木や生垣に広がり始めたときの進め方です。</p>,
  steps: [
    { title: "葉の枚数で確かめる", desc: "5枚の小葉と巻きひげがあるかを見ます。" },
    { title: "土が湿った日を選ぶ", desc: "雨の後や、たっぷり水をまいた後は、根元から掘り取りやすくなります。" },
    { title: "若い芽を掘り取る", desc: "移植ごてや除草用の道具で、地下の茎をたどって取ります。" },
    { title: "伸びたつるは株元で切る", desc: "切った位置より上はすぐに枯れます。枯れた後、枝を折らないように外します。" },
    { title: "新しい芽を取り続ける", desc: "生育期を通じて見回り、小さいうちに取り除きます。" },
  ],
  ngHeading: "ヤブガラシの駆除で避けたいこと",
  ngs: [
    { title: "地下茎をちぎったまま放っておくこと", desc: "切れた地下茎から再生します。掘った後は、土の中に残っていないかを見ます。" },
    { title: "植木にからんだまま除草剤をかけること", desc: "葉にかける除草剤は、触れた緑の植物すべてに影響します。" },
    { title: "つるを放っておくこと", desc: "葉が日光をさえぎり、つるの重みで木の枝が折れることもあります。" },
    { title: "年に数回の草刈りだけに頼ること", desc: "刈った後に芽が伸びる期間があると、地下の部分は弱りにくくなります。" },
  ],
  proHeading: "除草剤を使うときの考え方",
  proParas: [
    <p key="0">ノースカロライナ州立大学は、ヤブガラシについて、<Hl>地面の位置で切り、除草剤で処理する方法で一定の成果がある</Hl>としています（出典：<a href="https://plants.ces.ncsu.edu/plants/causonis-japonica/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Causonis japonica」</a>）。使う薬剤や時期までは書かれていないため、つる性雑草全般の解説を次に示します。</p>,
    <p key="1">アイオワ州立大学の説明では、切り口に塗る方法は、切った直後に、切り口の全体がぬれる程度の量を付けます。<Hl>生育期であればいつでもでき、夏の終わりから秋が少し効きやすい</Hl>とされています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/managing-weedy-vines" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Managing Weedy Vines」</a>）。芽が出たら、切って塗る作業を繰り返します。</p>,
    <p key="2">葉にかける場合は、風がなく涼しい日を選び、残したい植物をバケツや箱、ビニールで覆います（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/managing-weedy-vines" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Managing Weedy Vines」</a>）。どちらの方法も、切り口への使用や庭での使用ができることを、製品の表示で確かめてください。よく似た場所に広がるつる草の対処は、<Link href="/kuzu-kujo/" className={A}>クズの駆除</Link>でも説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/causonis-japonica/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Causonis japonica」</a>（英語。米国ノースカロライナ州では侵略的な外来植物として扱われている）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/managing-weedy-vines" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Managing Weedy Vines」</a>（英語。つる性雑草全般の解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "からんだつるの除去を業者に相談する",
  ctaText: "つるの広がり、からんでいる木の高さ、電線や隣地との距離を伝えます。高い場所の作業や、除草剤を使うかどうかを見積もりで確かめ、比較してご検討ください。",
  faqHeading: "ヤブガラシの駆除でよくある質問",
  faqs: [
    { q: "ヤブガラシは抜いても生えてきますか？", a: "地下茎が残ると再生します。土が湿った日に地下の茎をたどって掘り取り、その後に出た芽も取り続けます。" },
    { q: "ヤブガラシの見分け方は？", a: "小葉が5枚まとまって付き、葉の反対側から巻きひげが出ます。若い芽は赤みを帯びることがあります。" },
    { q: "木にからんだヤブガラシはどう取りますか？", a: "株元で切ると、上の部分が枯れます。枯れてから外すと、枝を傷めにくくなります。" },
    { q: "除草剤はいつ使うとよいですか？", a: "切り口に塗る方法は生育期であればいつでもでき、夏の終わりから秋が少し効きやすいとされています。" },
    { q: "草刈りだけでヤブガラシはなくなりますか？", a: "新しい芽を伸ばさない状態を数年続ける必要があり、多くの家庭では難しいとされています。" },
  ],
  related: [
    { href: "/kuzu-kujo/", label: "葛（クズ）の駆除", desc: "刈り取りで再生するつる草" },
    { href: "/tsuru-shokubutsu-kanri/", label: "ツル植物の管理", desc: "フェンスや壁での繁茂対策" },
    { href: "/zasso-taisaku/", label: "庭の雑草対策", desc: "方法ごとの比較" },
    { href: "/dokudami-sugina-taisaku/", label: "ドクダミ・スギナの対策", desc: "地下茎で増える草" },
    { href: "/hamasuge-kujo/", label: "ハマスゲの駆除", desc: "塊茎で増える草" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
