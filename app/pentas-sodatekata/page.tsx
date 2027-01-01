import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/pentas-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ペンタスの育て方｜植え付けは晩春、日なたで夏から秋まで咲かせる｜お庭のミカタ" },
  description: "ペンタスの育て方を解説します。植え付けの時期と間隔、水やりと肥料の頻度、枝数を増やす摘心、種まきの時期、冬に室内へ移す理由を、米国の2つの大学の資料をもとに説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ペンタスの育て方",
    description: "ペンタスの植え付け、水やり、肥料、摘心、冬越しを、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "pentas-sodatekata",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "ペンタスの育て方｜植え付けの時期、水やりと肥料、摘心と冬越し",
  breadcrumbLabel: "ペンタスの育て方",
  tagChips: ["ペンタス", "花壇", "鉢植え", "摘心", "冬越し"],
  ldHeadline: "ペンタスの育て方｜植え付けの時期、水やりと肥料、摘心と冬越し",
  ldDescription: "ペンタスの植え付け、水やり、肥料、摘心、冬越しを、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ペンタスは、<Hl>晩春に日なたの水はけのよい土へ植える</Hl>と育てやすい花です。フロリダ大学は、暑く湿った夏にほかの花が衰える時期にも咲き続ける植物として紹介しています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/pentas/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Pentas」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">寒さには弱く、フロリダ州でも霜にあうと地上部が枯れるとされています。ノースカロライナ州立大学は、寒い地域では<Hl>一年草として育てるか、冬は室内に置く</Hl>植物と説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/pentas-lanceolata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pentas lanceolata」</a>、同日確認）。このページの出典は米国の2大学で、時期は日本の気温に合わせて読み替えてください。</p>
  </>),
  conclusionTitle: "晩春に日なたへ植え、冬は室内に移すか一年草として楽しみます。",
  conclusionBody: (<><p className="mt-4">育て方の要点を項目ごとにまとめました。</p>{table(["項目", "目安"], [["植え付け", "晩春。霜の心配がなくなってから"], ["日当たり", "日なた（1日6時間以上）。少しの日陰には耐える"], ["土", "水はけがよく、有機質の多い土"], ["水やり", "植えた直後は定期的に。その後は土が乾いてから"], ["肥料", "6週間ごとを目安に、三要素のバランスがよい肥料"], ["摘心", "伸び始めの枝先を摘む"], ["冬", "室内の日当たりのよい部屋に置く"]])}<p className="text-xs mt-2 text-gray-600">出典：植え付けの時期・肥料・摘心は<a href="https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/pentas/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Pentas」</a>、土・水やりの間隔・冬の置き場所は<a href="https://plants.ces.ncsu.edu/plants/pentas-lanceolata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pentas lanceolata」</a>（いずれも2027年1月1日確認）。</p></>),
  basicsHeading: "ペンタスの性質",
  basicsIntro: <p>2つの大学の資料から、置き場所を決める前に知っておきたい点をまとめました。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さは60cm前後が目安", desc: "原産地の東アフリカでは1.8mほどになりますが、ほかの地域では高さも幅も60cmほどにとどまることが多いとされています。" },
    { title: "花は星形で、まとまって咲く", desc: "色は赤、ピンク、白、紫です。花びらの先が5つに分かれることが、名前の由来になっています。" },
    { title: "蝶が集まる", desc: "花の蜜を目当てに蝶が訪れます。蝶を呼ぶ花壇にも使われます。" },
    { title: "乾燥に比較的強い", desc: "根付いた後は、乾き気味の環境にもある程度耐えます。" },
  ],
  stepsHeading: "ペンタスを植えてから冬までの手順",
  stepsIntro: <p>苗を買って花壇や鉢に植える場合の流れです。</p>,
  steps: [
    { title: "晩春に苗を植える", desc: "花壇では株が40cm近くまで横に広がるため、間隔を空けます。寄せ植えの鉢では、少し詰めて植えてもかまいません。" },
    { title: "根付くまで水を切らさない", desc: "植えた直後は定期的に与え、その後は土の表面が乾いてから与えます。" },
    { title: "枝先を摘む", desc: "伸び始めの時期に先端を摘むと、枝分かれして茂った株になります。" },
    { title: "6週間ごとに肥料を与える", desc: "花が長く続くため、育つ間は肥料を切らさないようにします。" },
    { title: "霜の前に室内へ移す", desc: "冬越しさせる株は鉢で管理し、日当たりがよく乾きすぎない部屋に置きます。" },
  ],
  ngHeading: "ペンタスを育てるときに避けたいこと",
  ngs: [
    { title: "寒さの残る時期に植えること", desc: "寒さに弱いため、早く植えても傷むことがあります。" },
    { title: "土が湿ったまま水を足すこと", desc: "水やりの間に土を乾かす育て方が勧められています。" },
    { title: "日陰に置き続けること", desc: "日陰にも耐えますが、花を多く咲かせるには日なたが必要です。" },
    { title: "葉裏の虫を見逃すこと", desc: "ハダニやアブラムシが付くことがあり、葉を食べるイモムシ類も見られます。" },
  ],
  proHeading: "種から育てる場合と、冬越しの考え方",
  proParas: [
    <p key="0">種からも育てられます。ノースカロライナ州立大学は、<Hl>最後の霜の8〜10週間前に室内で種をまく</Hl>方法を示しています（出典：<a href="https://plants.ces.ncsu.edu/plants/pentas-lanceolata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pentas lanceolata」</a>）。例えば最後の霜が4月中旬の地域なら、2月上旬から中旬ごろが計算上の目安です。同大学は、増やし方として挿し木も挙げています。</p>,
    <p key="1">冬越しでは、屋外に残すか室内に入れるかを先に決めます。フロリダ大学は、防寒をしない株は霜の後に地上部が枯れると説明しています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/pentas/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Pentas」</a>）。露地で毎年咲かせられるのは霜の降りない地域に限られると考え、<Hl>残したい株は秋のうちに鉢へ移します</Hl>。</p>,
    <p key="2">夏の花壇に合わせる花では、<Link href="/lantana-sodatekata/" className={A}>ランタナ</Link>や<Link href="/rurimatsuri-sentei/" className={A}>ルリマツリ</Link>も日なたを好みます。土の準備は<Link href="/kadan-tsuchizukuri/" className={A}>花壇の土づくり</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/pentas/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Pentas」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/pentas-lanceolata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pentas lanceolata」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "花壇の植え替えや庭の手入れを業者に相談する",
  ctaText: "花壇の広さと日当たり、植えたい花、今ある植物を残すかどうかを伝えます。土の入れ替えの有無も含めて見積もりを取り、内容を比較してご検討ください。",
  faqHeading: "ペンタスの育て方でよくある質問",
  faqs: [
    { q: "ペンタスの植え付け時期はいつですか？", a: "晩春が目安です。寒さに弱いため、霜の心配がなくなってから植えます。" },
    { q: "ペンタスは冬越しできますか？", a: "霜にあうと地上部が枯れます。冬は鉢に植えて、日当たりのよい室内に置きます。一年草として楽しむ方法もあります。" },
    { q: "ペンタスは摘心したほうがよいですか？", a: "必須ではありません。伸び始めの枝先を摘むと、枝数が増えて茂った株になります。" },
    { q: "ペンタスの花はいつまで咲きますか？", a: "ノースカロライナ州立大学は、春から秋まで咲くと説明しています。花の時期は気温によって変わります。" },
    { q: "ペンタスは日陰でも育ちますか？", a: "少しの日陰には耐えますが、花付きをよくするには日なたに植えます。" },
  ],
  related: [
    { href: "/lantana-sodatekata/", label: "ランタナの育て方", desc: "夏の日なたに咲く花木" },
    { href: "/rurimatsuri-sentei/", label: "ルリマツリの剪定", desc: "夏から秋に咲く低木" },
    { href: "/kadan-tsuchizukuri/", label: "花壇の土づくり", desc: "植え付け前の準備" },
    { href: "/mandevilla-sodatekata/", label: "マンデビラの育て方", desc: "寒さに弱いつる性の花" },
    { href: "/duranta-sodatekata/", label: "デュランタの育て方", desc: "夏に咲く花木と冬越し" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
