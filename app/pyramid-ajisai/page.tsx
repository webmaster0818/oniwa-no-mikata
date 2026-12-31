import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/pyramid-ajisai/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ピラミッドアジサイの剪定と育て方｜早春に切っても夏に咲く、日なた向きのアジサイ｜お庭のミカタ" },
  description: "ピラミッドアジサイ（ノリウツギ）の剪定時期と育て方を解説します。春から伸びる枝に咲くため、冬の終わりから早春に切ります。枝を選んで小さくする方法、古い株の若返り、植える場所、花が咲かない原因も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ピラミッドアジサイの剪定と育て方",
    description: "ピラミッドアジサイ（ノリウツギ）の剪定時期と切り方、大きさの抑え方、植える場所、花の色の変化を大学の公的な資料をもとに整理した記事です。",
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
  slug: "pyramid-ajisai",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "ピラミッドアジサイの剪定と育て方｜早春の切り方、大きさの抑え方、植える場所",
  breadcrumbLabel: "ピラミッドアジサイの剪定と育て方",
  tagChips: ["ピラミッドアジサイ", "ノリウツギ", "早春", "夏咲き", "日なた"],
  ldHeadline: "ピラミッドアジサイの剪定と育て方｜早春の切り方、大きさの抑え方、植える場所",
  ldDescription: "ピラミッドアジサイ（ノリウツギ）の剪定時期と切り方、大きさの抑え方、植える場所、花の色の変化を大学の公的な資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ピラミッドアジサイの剪定は、<Hl>冬の終わりから早春、芽が動く前</Hl>に行います。花は春から伸びる枝につくため、この時期に切っても夏に咲きます（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-hydrangeas" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Hydrangeas」</a>、2026年12月29日確認）。</p>
    <p className="mb-4">このページでは、円すい形の花が咲く<Hl>ノリウツギ（学名 Hydrangea paniculata）</Hl>をピラミッドアジサイとして説明します。日本や中国などに自生するアジサイの仲間です。出典は米国の大学の資料のため、時期は月ではなく芽の様子に合わせてください。</p>
  </>),
  conclusionTitle: "早春に、大きさを抑えたい枝だけを選んで切ります。",
  conclusionBody: (<><p className="mt-4">切り方は、株の状態によって3つに分かれます。</p>{table(["株の状態", "切り方", "時期"], [["大きさを少し抑えたい", "伸びすぎた枝を数本選んで切る", "早春（アイオワ州では3月〜4月初め）"], ["古く大きくなった", "太い枝を何本か、地面の近くで切って若返らせる", "冬の終わり〜早春"], ["短く仕立て直したい", "全体を強く切り戻す", "冬の終わり〜春"]])}<p className="text-xs mt-2 text-gray-600">出典：上の2つは<a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-hydrangeas" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Hydrangeas」</a>、強い切り戻しは<a href="https://plants.ces.ncsu.edu/plants/hydrangea-paniculata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hydrangea paniculata」</a>（いずれも2026年12月29日確認）。</p></>),
  basicsHeading: "ピラミッドアジサイの性質と、普通のアジサイとの違い",
  basicsIntro: <p>同じアジサイの仲間でも、切る時期と向く場所が異なります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さ2.4〜4.5mになる", desc: "大きいものは7m以上になることもあります。高さ1.2〜1.5mほどの小さな品種もあるため、苗を買うときに大きさを確かめます。" },
    { title: "日なたでよく育つ", desc: "アジサイの仲間には半日陰が向くものが多い中で、ノリウツギは日なたから半日陰に向きます。午前中に日が当たり、午後に陰る場所が理想です。" },
    { title: "花の色は土で変わらない", desc: "咲き始めは白やクリーム色で、秋に向けてピンクや茶色に変わります。土の酸性・アルカリ性は関係しません。" },
    { title: "寒さに強く、枝はもろい", desc: "厳しい冬に耐えます。一方で枝が折れやすく、強い風で傷むことがあります。" },
  ],
  stepsHeading: "ピラミッドアジサイを早春に剪定する手順",
  stepsIntro: <p>葉が落ちて枝ぶりが見える時期に、芽が動く前に終えます。</p>,
  steps: [
    { title: "枯れた枝と折れた枝を切る", desc: "付け根から取り除きます。前の年の花が残っていれば、一緒に切ります。" },
    { title: "株の周りから大きさを確かめる", desc: "通路や窓にかかる枝、飛び出した枝に目印をつけます。" },
    { title: "目印をつけた枝を選んで切る", desc: "全体を刈りそろえるのではなく、大きい枝を数本減らします。" },
    { title: "古い株は、太い枝を地面の近くで切る", desc: "一度に全部を切らず、太い枝から何本かを選びます。" },
    { title: "株元を敷きわらなどで覆う", desc: "根が浅いため、土を覆うと乾燥を防げます。" },
  ],
  ngHeading: "ピラミッドアジサイの花を減らす手入れ",
  ngs: [
    { title: "芽が伸びてから切ること", desc: "その年の花は、春から伸びる枝の先につきます。伸びた枝を切ると、花がなくなります。" },
    { title: "普通のアジサイも一緒に切ること", desc: "普通のアジサイの多くは、前の年の枝に花をつけます。早春に切ると、その年の花がなくなります。" },
    { title: "日陰に植えること", desc: "日当たりが悪くなるほど、アジサイの花は少なく小さくなるとされています。" },
    { title: "強い風の当たる場所に植えること", desc: "枝がもろいため、風で傷みやすくなります。" },
  ],
  proHeading: "アナベルとの切り方の違いと、毒性への注意",
  proParas: [
    <p key="0">アナベルも春から伸びる枝に咲き、冬の終わりに切ります。違いは切る深さです。アイオワ州立大学は、アナベルは地際まで切り戻せるとし、ノリウツギは枝を数本選んで減らす方法を案内しています。ノリウツギは枝が太く育って木のような姿になるため、毎年地際まで切る必要はありません。詳しくは<Link href="/annabelle-sentei/" className={A}>アナベルの剪定</Link>で説明しています。</p>,
    <p key="1">小さな木のように仕立てる方法もあります。アジサイの種類が分からない株は、花の形と咲く時期を見てから切ってください。丸い花が梅雨に咲く普通のアジサイは<Link href="/ajisai-sentei-kanri/" className={A}>アジサイの剪定と管理</Link>、葉がカシワに似た種類は<Link href="/kashiwaba-ajisai-sentei/" className={A}>カシワバアジサイの剪定</Link>をご覧ください。</p>,
    <p key="2">ノースカロライナ州立大学は、ノリウツギを人や犬、猫、馬に有毒な植物に分類しています。切った枝や葉は、ペットや小さな子どもの手の届かない所で片付けてください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-hydrangeas" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Hydrangeas」</a>（英語）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/growing-hydrangeas-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Hydrangeas in Iowa」</a>（英語。米国アイオワ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/hydrangea-paniculata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hydrangea paniculata」</a>（英語）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったピラミッドアジサイの剪定を業者に相談する",
  ctaText: "株の高さと幅、花の写真、希望する大きさを伝えます。早春の時期に作業できるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "ピラミッドアジサイの剪定でよくある質問",
  faqs: [
    { q: "ピラミッドアジサイの剪定時期はいつですか？", a: "冬の終わりから早春、芽が動く前です。普通のアジサイの花後の剪定とは時期が異なります。" },
    { q: "強く切っても咲きますか？", a: "咲きます。花は春から伸びる枝につくためです。芽が伸びた後の剪定は避けてください。" },
    { q: "ピラミッドアジサイの花の色は変えられますか？", a: "土の酸度では変わりません。咲き始めの白から、秋に向けて自然にピンクや茶色へ変わります。" },
    { q: "日なたに植えても大丈夫ですか？", a: "アジサイの仲間の中では日なたに向く種類です。午前中に日が当たり、午後に陰る場所が理想です。" },
    { q: "剪定しないとどうなりますか？", a: "花は咲きますが、高さが2.4〜4.5mほどになります。枯れた枝は毎年取り除き、大きさは早春に枝を選んで抑えます。" },
  ],
  related: [
    { href: "/yamaajisai-sentei/", label: "ヤマアジサイの剪定", desc: "花の下1節を切り、古い枝は株元から更新" },
    { href: "/annabelle-sentei/", label: "アナベルの剪定", desc: "冬の終わりに地際まで切れる種類" },
    { href: "/ajisai-sentei-kanri/", label: "アジサイの剪定と管理", desc: "花後の切り方と年間の手入れ" },
    { href: "/kashiwaba-ajisai-sentei/", label: "カシワバアジサイの剪定", desc: "花後に切る種類" },
    { href: "/akiiro-ajisai/", label: "秋色アジサイとは", desc: "花を秋まで残す場合の切り方" },
    { href: "/ajisai-uekae/", label: "アジサイの植え替え", desc: "時期・頻度・土の配合" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
