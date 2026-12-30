import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/rosemary-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ローズマリーの剪定｜時期は花が終わった後、葉のある所で切り1回に株の3分の1まで｜お庭のミカタ" },
  description: "ローズマリーの剪定時期と切り方を解説します。花が終わった後に切ると枝葉が密になります。1回に切る量は株の3分の1までが目安です。秋の深い剪定を避ける理由、形を保つ切り方、枯れる原因も大学の資料をもとに説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ローズマリーの剪定",
    description: "ローズマリーの剪定時期、1回に切る量、形を保つ切り方、枯れる原因を大学の公的な資料をもとに整理した記事です。",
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
  slug: "rosemary-sentei",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "ローズマリーの剪定｜花後に切る位置と量、形を保つ切り方、枯らさないための注意",
  breadcrumbLabel: "ローズマリーの剪定",
  tagChips: ["ローズマリー", "ハーブ", "常緑低木", "花後", "切り戻し"],
  ldHeadline: "ローズマリーの剪定｜花後に切る位置と量、形を保つ切り方、枯らさないための注意",
  ldDescription: "ローズマリーの剪定時期、1回に切る量、形を保つ切り方、枯れる原因を大学の公的な資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ローズマリーの剪定は、<Hl>花が終わった後</Hl>が基本です。ノースカロライナ州立大学は、花の後に剪定すると葉が密に茂ると説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/salvia-rosmarinus/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Salvia rosmarinus」</a>、2026年12月29日確認）。</p>
    <p className="mb-4">料理用に枝を摘むことも、剪定を兼ねます。<Hl>1回に切る量は株の3分の1まで</Hl>とし、若くやわらかい枝を選びます（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-harvesting-and-drying-herbs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing, Harvesting, and Drying Herbs」</a>、同日確認）。</p>
    <p className="mb-4">このページの出典は、いずれも米国の大学の資料です。花の時期や寒さの程度は日本と異なるため、月ではなく、花の終わりと枝の伸び方を目安にしてください。</p>
  </>),
  conclusionTitle: "花後に、葉のある所で切ります。一度に切るのは株の3分の1までです。",
  conclusionBody: (<><p className="mt-4">目的ごとに、切る時期と量を整理しました。</p>{table(["目的", "時期", "切り方"], [["枝葉を密にする", "花が終わった後", "伸びた枝を、葉を残して切り戻す"], ["料理用に摘む", "つぼみが開き始めた頃が最も香りが強い", "若い枝を切る。1回に株の3分の1まで"], ["丸や円すいの形を保つ", "晩春と真夏の2回を基本に、伸びたら随時", "形からはみ出た枝先を刈る"], ["枯れた枝を取る", "見つけたとき", "付け根から切る"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://plants.ces.ncsu.edu/plants/salvia-rosmarinus/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Salvia rosmarinus」</a>、<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-harvesting-and-drying-herbs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing, Harvesting, and Drying Herbs」</a>、<a href="https://yardandgarden.extension.iastate.edu/faq/how-do-i-harvest-herbs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How do I harvest herbs?」</a>、<a href="https://yardandgarden.extension.iastate.edu/how-to/alternative-christmas-trees" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Alternative Christmas Trees」</a>（いずれも2026年12月29日確認）。枯れた枝の扱いは、当サイトの一般的な手入れの案内です。</p></>),
  basicsHeading: "剪定の前に知っておきたいローズマリーの性質",
  basicsIntro: <p>草花のように扱われますが、ローズマリーは常緑の低木です。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さ1.2〜1.5mほどになる", desc: "幅は0.9〜1.2mほどです。品種によって差があります。低い生け垣にも使われます。" },
    { title: "強い剪定に耐える", desc: "ノースカロライナ州立大学は、強い剪定、乾燥、暑さに耐える植物としています。" },
    { title: "水の与えすぎに弱い", desc: "弱ったり枯れたりする原因で最も多いのは、水の与えすぎです。粘土質の土も苦手です。" },
    { title: "風通しが悪いと病気が出る", desc: "風通しの悪さと高い湿度は、うどんこ病の原因になります。込んだ枝を減らすと、株の中に風が通ります。" },
  ],
  stepsHeading: "ローズマリーを花後に剪定する手順",
  stepsIntro: <p>晴れて株が乾いている日に、よく切れるはさみで行います。</p>,
  steps: [
    { title: "枯れた枝を取り除く", desc: "葉がなく、折ると乾いている枝を付け根から切ります。" },
    { title: "株の大きさを見て、切る量を決める", desc: "全体の3分の1を上限にします。大きくなりすぎた株は、1回で小さくせず、何回かに分けます。" },
    { title: "葉のある所で切る", desc: "切った位置より下に、緑の葉が残るようにします。" },
    { title: "株の内側の込んだ枝を間引く", desc: "重なった枝を付け根から減らし、風の通り道を作ります。" },
    { title: "切った枝を使う", desc: "少量ずつ束ねて乾かし、葉を外して容器に入れると保存できます。" },
  ],
  ngHeading: "ローズマリーの剪定で避けたいこと",
  ngs: [
    { title: "葉のない古い枝まで一度に切ること", desc: "確認した資料には、葉のない部分から芽が出るかどうかの記載がありません。当サイトでは、葉を残して切る方法をおすすめします。" },
    { title: "秋に深く切ること", desc: "アイオワ州立大学は、常緑の低木を秋に剪定すると冬の寒さで傷みやすくなると説明しています。" },
    { title: "剪定の後に水を多く与えること", desc: "過湿は根腐れにつながります。土が乾いてから与えます。" },
    { title: "込んだ枝をそのままにすること", desc: "梅雨や夏の蒸れる時期の前に、内側の枝を減らしておくと安心です。" },
  ],
  proHeading: "大きくなりすぎた株と、寒い地域での扱い",
  proParas: [
    <p key="0">大学の資料には「強い剪定に耐える」という説明と、「1回に3分の1まで」という説明の両方があります。前者は植物の性質、後者は収穫するときの目安です。長く切っていない株では、控えめな3分の1を上限にして、回数を分けると失敗を減らせます。</p>,
    <p key="1">寒さの厳しいアイオワ州では、ローズマリーは屋外で冬を越せず、鉢植えを室内に入れて育てます。日本でも寒さの厳しい地域では、鉢で育てて冬だけ取り込む方法があります。常緑低木の剪定時期の考え方は、<a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>にまとめられています。</p>,
    <p key="2">同じく花後に切るハーブに、ラベンダーがあります。切ってよい深さが季節で異なるため、<Link href="/lavender-sentei/" className={A}>ラベンダーの剪定</Link>もあわせてご覧ください。株を増やしたい場合は、切った枝を<Link href="/sashiki-yarikata/" className={A}>挿し木</Link>に使えます。ローズマリーは挿し木、取り木、株分けで増やせるとされています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/salvia-rosmarinus/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Salvia rosmarinus」</a>（英語）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/growing-harvesting-and-drying-herbs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing, Harvesting, and Drying Herbs」</a>（英語）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/how-do-i-harvest-herbs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How do I harvest herbs?」</a>（英語）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/alternative-christmas-trees" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Alternative Christmas Trees」</a>（英語）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>（英語。米国アイオワ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "茂りすぎたローズマリーの剪定を業者に相談する",
  ctaText: "株の高さと幅、植えている場所、最後に切った時期を伝えます。周りの低木とまとめて手入れを頼めるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "ローズマリーの剪定でよくある質問",
  faqs: [
    { q: "ローズマリーの剪定時期はいつですか？", a: "花が終わった後が基本です。料理用に少し摘む程度であれば、生育している間は随時行えます。" },
    { q: "ローズマリーはどこまで切ってよいですか？", a: "1回に株の3分の1までが目安です。切った位置の下に葉が残るようにします。" },
    { q: "木のように硬くなった枝は切れますか？", a: "株の中に葉のある枝が残っていれば、込んだ枝として間引けます。すべての枝を葉のない所で切るのは避けてください。" },
    { q: "ローズマリーが枯れてきたのは剪定のせいですか？", a: "最も多い原因は水の与えすぎです。土が湿り続けていないか、水はけを先に確かめてください。" },
    { q: "円すい形に仕立てたローズマリーはいつ刈りますか？", a: "晩春と真夏の2回が基本です。伸びが目立つときは、生育期の間に随時整えます。" },
  ],
  related: [
    { href: "/mint-sentei/", label: "ミントの剪定", desc: "芽先の摘み取りと切り戻し、広がりの抑え方" },
    { href: "/lavender-sentei/", label: "ラベンダーの剪定", desc: "花後と秋で変わる切る深さ" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "若い株を育てる手順" },
    { href: "/teiboku-kanri/", label: "低木・植え込みの管理の基本", desc: "刈り込みの時期と頻度" },
    { href: "/yofu-garden-kanri/", label: "洋風の庭の管理", desc: "草花と低木の手入れ" },
    { href: "/niwaki-mizuyari/", label: "庭木の水やりの基本", desc: "季節ごとの与え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
