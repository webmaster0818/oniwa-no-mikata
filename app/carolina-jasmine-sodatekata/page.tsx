import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/carolina-jasmine-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "カロライナジャスミンの育て方｜日なたで支柱に絡ませ、剪定は花の直後。毒に注意｜お庭のミカタ" },
  description: "カロライナジャスミンの育て方を解説します。植え場所と土、つるの伸び方、花の直後に行う剪定、冬に葉の色が変わる理由、毒性と誤飲の事例、植えないほうがよい場所を、厚生労働省と大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "カロライナジャスミンの育て方",
    description: "カロライナジャスミンの植え場所、誘引、剪定、毒性の注意を、厚生労働省とノースカロライナ州立大学の資料をもとに整理した記事です。",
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
  slug: "carolina-jasmine-sodatekata",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "カロライナジャスミンの育て方｜植え場所、つるの誘引、花後の剪定と毒性の注意",
  breadcrumbLabel: "カロライナジャスミンの育て方",
  tagChips: ["カロライナジャスミン", "つる植物", "有毒植物", "フェンス", "花後の剪定"],
  ldHeadline: "カロライナジャスミンの育て方｜植え場所、つるの誘引、花後の剪定と毒性の注意",
  ldDescription: "カロライナジャスミンの植え場所、誘引、剪定、毒性の注意を、厚生労働省とノースカロライナ州立大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">カロライナジャスミンは、<Hl>日なたの水はけのよい土</Hl>に植え、フェンスやアーチに絡ませて育てる常緑のつる植物です。厚生労働省の資料では、寒さに強く、関東以西では庭に植えられるとされています（出典：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000075812.html" className={A} target="_blank" rel="noopener noreferrer">厚生労働省「自然毒のリスクプロファイル：高等植物：カロライナジャスミン」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">植える前に、<Hl>毒があること</Hl>を知っておいてください。名前にジャスミンと付きますが、ジャスミン茶に使う植物とは別の科です。花をお茶にして飲み、2人が中毒になった事例があります（出典：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000075812.html" className={A} target="_blank" rel="noopener noreferrer">厚生労働省「自然毒のリスクプロファイル：高等植物：カロライナジャスミン」</a>）。</p>
  </>),
  conclusionTitle: "日なたで支えに絡ませ、切るのは花の直後。花も葉も口に入れません。",
  conclusionBody: (<><p className="mt-4">育て方の要点を項目ごとにまとめました。</p>{table(["項目", "目安"], [["日当たり", "日なた。軽い日陰にも耐えるが、花は日なたのほうが多い"], ["土", "湿り気と有機質があり、水はけのよい土"], ["つるの長さ", "6mほど"], ["日本での開花", "4〜5月"], ["剪定の時期", "花が終わった直後"], ["剪定の目的", "形を整えることと、支えへの誘引"], ["毒性", "あり。口に入れない"]])}<p className="text-xs mt-2 text-gray-600">出典：つるの長さ・日本での開花・毒性は<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000075812.html" className={A} target="_blank" rel="noopener noreferrer">厚生労働省「自然毒のリスクプロファイル：高等植物：カロライナジャスミン」</a>、そのほかは<a href="https://plants.ces.ncsu.edu/plants/gelsemium-sempervirens/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Gelsemium sempervirens」</a>（いずれも2027年1月2日確認）。</p></>),
  basicsHeading: "カロライナジャスミンの性質",
  basicsIntro: <p>植え場所を決める前に知っておきたい点をまとめました。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "黄色い筒形の花が咲く", desc: "花の先は5つに分かれ、よい香りがします。八重咲きの品種もあります。" },
    { title: "つるが巻き付いて登る", desc: "支えがない場所では、地面を覆うように広がります。" },
    { title: "寒くなると葉の色が変わる", desc: "冬は葉が赤茶色を帯びます。この色の変化だけで枯れたとは判断できません。" },
    { title: "植えてしばらくは伸び方がゆるやか", desc: "ノースカロライナ州立大学は、支えに沿って3.5〜6mに伸びるまで3〜4年かかると説明しています。" },
  ],
  stepsHeading: "カロライナジャスミンを植えてから花後までの手順",
  stepsIntro: <p>苗をフェンスやアーチのそばに植える場合の流れです。</p>,
  steps: [
    { title: "子どもやペットの届かない場所を選ぶ", desc: "花や葉を口に入れるおそれがある場所は避けます。" },
    { title: "日なたの水はけのよい場所に植える", desc: "腐葉土などの有機質を混ぜておきます。" },
    { title: "支えにつるを導く", desc: "フェンスやアーチにつるを添わせます。" },
    { title: "花が終わったらすぐに切る", desc: "伸びすぎたつるを切り、形を整えます。" },
    { title: "切ったつるを片付ける", desc: "花や葉が残らないように集めます。" },
  ],
  ngHeading: "カロライナジャスミンで避けたいこと",
  ngs: [
    { title: "花や葉をお茶や料理に使うこと", desc: "中毒になると、脈が速くなる、呼吸がまひするといった症状が出ます。" },
    { title: "ハーブと並べて植えること", desc: "名前や香りから、食べられる植物と取り違えるおそれがあります。" },
    { title: "家の壁のすぐそばに茂らせること", desc: "ノースカロライナ州立大学は、燃えやすい植物として、家の近くには植えないよう説明しています。" },
    { title: "ミツバチを飼う場所の近くに植えること", desc: "花粉がミツバチの群れに害を与えるとされています。" },
  ],
  proHeading: "毒の成分と実際の事例、ジャスミンとの見分け方",
  proParas: [
    <p key="0">厚生労働省の資料では、毒の成分はゲルセミンなどのアルカロイドで、<Hl>中枢神経、なかでも呼吸中枢に作用する</Hl>とされています（出典：<a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000075812.html" className={A} target="_blank" rel="noopener noreferrer">厚生労働省「自然毒のリスクプロファイル：高等植物：カロライナジャスミン」</a>）。2006年5月には、群馬県前橋市の家庭で観賞用に育てていた花をジャスミンの仲間と思い込み、お茶にして飲んだ2人に症状が出ました。誤って口にしたときは、症状がなくても、植物の名前を伝えて医療機関に相談してください。</p>,
    <p key="1">お茶に使うジャスミンは、モクセイ科ソケイ属の植物です。カロライナジャスミンはゲルセミウム科（マチン科とされることもあります）で、<Hl>花が黄色く、筒のような形</Hl>をしています。同資料は、取り違えを防ぐため、別名の「ゲルセミウム」や「トランペットフラワー」を使うよう勧めています。家族にも、飲めない植物だと伝えておきます。</p>,
    <p key="2">つるを手入れする時期の考え方は、モクセイ科の<Link href="/jasmine-sentei/" className={A}>ジャスミンの剪定</Link>と同じく、花の直後です。フェンスに絡ませる植物の選び方は<Link href="/tsurusei-fence-katsuyo/" className={A}>つる性植物のフェンス活用</Link>で、毒のある庭木の扱いは<Link href="/kyochikuto-doku/" className={A}>キョウチクトウの毒</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000075812.html" className={A} target="_blank" rel="noopener noreferrer">厚生労働省「自然毒のリスクプロファイル：高等植物：カロライナジャスミン」</a>（分布、開花時期、毒性、中毒の事例。記載を要約）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/gelsemium-sempervirens/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Gelsemium sempervirens」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "つる植物の整理や撤去を業者に相談する",
  ctaText: "つるの広がり、絡んでいるフェンスや壁の状態を伝えます。毒のある植物であることも先に伝え、切ったつるの処分まで含むかを見積もりで確かめ、比較してご検討ください。",
  faqHeading: "カロライナジャスミンの育て方でよくある質問",
  faqs: [
    { q: "カロライナジャスミンの剪定時期はいつですか？", a: "花が終わった直後が目安です。切るのは、形を整えるときと、支えに誘引するときだけで足ります。" },
    { q: "カロライナジャスミンは庭に植えてはいけませんか？", a: "厚生労働省の資料では、関東以西で庭木として植えられるとされています。ただし毒があるため、子どもやペットが口に入れない場所を選び、お茶や料理に使わないことを家族で共有します。" },
    { q: "カロライナジャスミンの花でお茶を作れますか？", a: "作れません。花をお茶にして飲んだ2人が中毒になった事例があります。" },
    { q: "冬に葉が赤茶色になるのは枯れたからですか？", a: "寒くなると葉の色が変わる性質があります。色だけで枯れたと判断せず、春の芽吹きを待ちます。" },
    { q: "カロライナジャスミンは日陰でも育ちますか？", a: "軽い日陰には耐えます。花を多く咲かせるには日なたに植えます。" },
  ],
  related: [
    { href: "/jasmine-sentei/", label: "ジャスミンの剪定", desc: "モクセイ科のジャスミン" },
    { href: "/tsurusei-fence-katsuyo/", label: "つる性植物のフェンス活用", desc: "絡ませる植物の選び方" },
    { href: "/kyochikuto-doku/", label: "キョウチクトウの毒", desc: "毒のある庭木" },
    { href: "/teikakazura-green-curtain/", label: "テイカカズラのグリーンカーテン", desc: "常緑のつる植物" },
    { href: "/nouzenkazura-sentei/", label: "ノウゼンカズラの剪定", desc: "つる性の花木" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
