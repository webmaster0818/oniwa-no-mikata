import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/baikautsugi-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "バイカウツギの剪定｜花の直後に切り、古い枝は3年かけて入れ替える｜お庭のミカタ" },
  description: "バイカウツギの剪定時期と切り方を解説します。前の年の枝に咲く性質をもとに、花の直後の剪定、古い枝を3分の1ずつ減らす方法、花が咲かない原因の見直し方を大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "バイカウツギの剪定",
    description: "バイカウツギの剪定時期、古い枝の入れ替え方、植え場所を、同じ属のセイヨウバイカウツギを扱う大学の資料をもとに整理した記事です。",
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
  slug: "baikautsugi-sentei",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "バイカウツギの剪定｜花の直後に行う剪定と、古い枝を入れ替えて株を若返らせる方法",
  breadcrumbLabel: "バイカウツギの剪定",
  tagChips: ["バイカウツギ", "アジサイ科", "落葉低木", "花後の剪定", "香りの花木"],
  ldHeadline: "バイカウツギの剪定｜花の直後に行う剪定と、古い枝を入れ替えて株を若返らせる方法",
  ldDescription: "バイカウツギの剪定時期、古い枝の入れ替え方、植え場所を、同じ属のセイヨウバイカウツギを扱う大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">バイカウツギの剪定は、<Hl>花が終わった直後</Hl>が目安です。ノースカロライナ州立大学は、同じ属のセイヨウバイカウツギについて、前の年に伸びた枝に花がつくため、花の直後に切るよう説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/philadelphus-coronarius/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Philadelphus coronarius」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">枝が込み合って下のほうが寂しくなった株は、<Hl>古い枝を3分の1ほど</Hl>取り除くと、新しい枝が伸びやすくなります（出典：同じ資料）。日本のバイカウツギだけを取り上げた公的な剪定資料は確認できなかったため、近い種類の目安を当てはめています。</p>
  </>),
  conclusionTitle: "毎年の剪定は花の直後、古い株の入れ替えは3年に分けて行います。",
  conclusionBody: (<><p className="mt-4">毎年の剪定と、株の若返りを分けてまとめました。</p>{table(["作業", "時期", "切り方"], [["毎年の形の整え", "花の直後", "伸びすぎた枝を短くし、古い枝を間引く"], ["若返り1年目", "冬の終わり〜早春", "太く古い枝の3分の1を地際から切る"], ["若返り2年目", "冬の終わり〜早春", "残った古い枝の半分を切り、新しい枝も間引く"], ["若返り3年目", "冬の終わり〜早春", "残りの古い枝を切り、新しい枝を整理する"]])}<p className="text-xs mt-2 text-gray-600">出典：毎年の剪定は<a href="https://plants.ces.ncsu.edu/plants/philadelphus-coronarius/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Philadelphus coronarius」</a>、3年かける方法は<a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-large-overgrown-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Large, Overgrown Shrubs」</a>（いずれも2027年1月1日確認）。</p></>),
  basicsHeading: "バイカウツギの仲間の性質",
  basicsIntro: <p>ノースカロライナ州立大学がセイヨウバイカウツギについて説明している性質です。日本のバイカウツギや小型の品種では大きさが異なります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さ・幅とも3〜3.6m", desc: "成長が早く、株立ちで横にも広がります。" },
    { title: "晩春に香りのある白い花が咲く", desc: "花びらは4枚で、直径4cmほどです。" },
    { title: "日なたから半日陰で育つ", desc: "湿り気があり、水はけのよい土が向きます。" },
    { title: "水はけの悪い土が苦手", desc: "根づいた後の乾燥や風には耐えます。" },
  ],
  stepsHeading: "バイカウツギを剪定する手順",
  stepsIntro: <p>花の直後に行う毎年の剪定の流れです。</p>,
  steps: [
    { title: "花が終わったら早めに始める", desc: "翌年の花をつける枝が伸びる時間を残します。" },
    { title: "枯れた枝を切る", desc: "折れた枝や傷んだ枝も付け根から取り除きます。" },
    { title: "古い枝を数本抜く", desc: "太く古い枝を選び、地際から切ります。" },
    { title: "伸びすぎた枝を短くする", desc: "全体の弓なりの形に沿って、飛び出した枝を切ります。" },
    { title: "若い枝を残す", desc: "株元から伸びた元気な枝は、次の花をつける枝として育てます。" },
  ],
  ngHeading: "バイカウツギの剪定で避けたいこと",
  ngs: [
    { title: "秋や冬に枝先を刈りそろえること", desc: "翌年の花をつける枝を落とすことになります。" },
    { title: "放置して下のほうを枝だけにすること", desc: "間延びしやすい木のため、形を保つには剪定が必要とされています。" },
    { title: "一度に古い枝をすべて切ること", desc: "花を残しながら若返らせるなら、3年に分ける方法が向きます。" },
    { title: "狭い通路の脇に植えること", desc: "横にも広がります。広がりを見込んだ場所を選びます。" },
  ],
  proHeading: "花が咲かないときの見直しと、増やし方",
  proParas: [
    <p key="0">花が少ないときは、前の年に切った時期を確かめます。<Hl>夏の終わりから冬に枝先を切っていた場合、花をつける枝を落とした可能性があります</Hl>（当サイトの整理。前の年の枝に咲く性質から考えたもの）。次の花の後まで大きく切らず、日当たりも見直します。</p>,
    <p key="1">3年かけて古い枝を入れ替える方法は、アイオワ州立大学がバイカウツギの仲間やライラック、レンギョウなど、<Hl>株元から何本も枝が立つ低木に向く</Hl>としているものです（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-large-overgrown-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Large, Overgrown Shrubs」</a>）。冬の終わりに切るため、切った枝に咲くはずだった花は減りますが、残した枝の花は楽しめます。</p>,
    <p key="2">増やすときは、挿し木や、枝を土に埋めて根を出させる取り木、株元のひこばえが使えます（出典：<a href="https://plants.ces.ncsu.edu/plants/philadelphus-coronarius/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Philadelphus coronarius」</a>）。挿し木の手順は<Link href="/sashiki-yarikata/" className={A}>挿し木のやり方</Link>で説明しています。名前の似た<Link href="/utsugi-sentei/" className={A}>ウツギ</Link>や<Link href="/hakoneutsugi-sentei/" className={A}>ハコネウツギ</Link>とは別の仲間ですが、花の直後に軽く切る点は共通しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/philadelphus-coronarius/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Philadelphus coronarius」</a>（英語。セイヨウバイカウツギの解説。米国ノースカロライナ州の気候を前提とした内容）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-large-overgrown-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Large, Overgrown Shrubs」</a>（英語。低木の枝を3年で入れ替える方法。冬の寒さが厳しい米国アイオワ州の解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "枝が込み合ったバイカウツギの剪定を業者に相談する",
  ctaText: "株の高さと幅、花が咲いた時期、最後に切った時期を伝えます。花を残しながら古い枝を減らせるかを聞き、見積もりを比較してご検討ください。",
  faqHeading: "バイカウツギの剪定でよくある質問",
  faqs: [
    { q: "バイカウツギの剪定時期はいつですか？", a: "花が終わった直後が目安です。前の年に伸びた枝に花がつくため、秋や冬に枝先を切ると花が減ります。" },
    { q: "バイカウツギは強く切っても大丈夫ですか？", a: "古い枝を3分の1ずつ、3年に分けて地際から切る方法が案内されています。" },
    { q: "バイカウツギの花が咲かない原因は何ですか？", a: "秋や冬の剪定で花をつける枝を落とした可能性があります。日当たりが足りているかも確かめます。" },
    { q: "バイカウツギは日陰でも育ちますか？", a: "日なたから半日陰が向きます。1日に2〜6時間は日が当たる場所を選びます。" },
    { q: "バイカウツギは生垣にできますか？", a: "同じ属のセイヨウバイカウツギは、生垣や目隠しにも使われます。高さと幅が出るため、広い場所に向きます。" },
  ],
  related: [
    { href: "/utsugi-sentei/", label: "ウツギの剪定", desc: "名前の似た花木" },
    { href: "/hakoneutsugi-sentei/", label: "ハコネウツギの剪定", desc: "花の直後に軽く切る" },
    { href: "/lilac-sentei/", label: "ライラックの剪定", desc: "香りのある春の花木" },
    { href: "/rengyo-sentei/", label: "レンギョウの剪定", desc: "古い枝を入れ替える" },
    { href: "/kodemari-sentei/", label: "コデマリの剪定", desc: "花後に古い枝を抜く" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
