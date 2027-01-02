import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/jinchouge-doku/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "沈丁花（ジンチョウゲ）の毒｜実・葉・樹皮など全体に毒。触ったときと犬への注意｜お庭のミカタ" },
  description: "沈丁花（ジンチョウゲ）の毒について解説します。毒のある部分、食べた場合と樹液に触れた場合の違い、近縁種で報告されている症状、剪定や花摘みの注意、犬のいる庭での扱いを、米国の大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "沈丁花の毒",
    description: "沈丁花の毒のある部分、触れたときのかぶれ、近縁種で知られる症状、庭での扱い方を、ノースカロライナ州立大学の資料をもとに整理した記事です。",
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
  slug: "jinchouge-doku",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "沈丁花（ジンチョウゲ）の毒｜毒のある部分、触ったときのかぶれ、犬や子どもへの注意",
  breadcrumbLabel: "沈丁花の毒",
  tagChips: ["沈丁花", "ジンチョウゲ", "有毒植物", "かぶれ", "犬"],
  ldHeadline: "沈丁花（ジンチョウゲ）の毒｜毒のある部分、触ったときのかぶれ、犬や子どもへの注意",
  ldDescription: "沈丁花の毒のある部分、触れたときのかぶれ、近縁種で知られる症状、庭での扱い方を、ノースカロライナ州立大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">沈丁花（ジンチョウゲ）には毒があります。ノースカロライナ州立大学は、<Hl>樹皮・花・実・葉・根・種・茎</Hl>を毒のある部分に挙げ、人への毒性の強さを「高い」に分類しています（出典：<a href="https://plants.ces.ncsu.edu/plants/daphne-odora/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Daphne odora」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">触れるだけでも、<Hl>皮膚がかぶれることがあります</Hl>（出典：同じ）。剪定や花を摘むときは手袋を着け、子どもや犬が口にしない場所に植えてください。</p>
  </>),
  conclusionTitle: "庭で育てるときは、食べない、汁に触れない、切った枝を放置しないの3点を守ります。",
  conclusionBody: (<><p className="mt-4">沈丁花と、その仲間の毒についての記載を比べました。</p>{table(["種類", "毒の強さと、毒のある部分"], [["ジンチョウゲ（Daphne odora）", "強さは「高い」。樹皮・花・実・葉・根・種・茎"], ["斑入りの品種「マルギナータ」", "強さは「中くらい」。樹皮・花・実・葉・樹液・茎。犬に問題のある植物とされる"], ["近縁種（Daphne mezereum）", "強さは「高い」。樹皮・実・葉・樹液。食べると死亡するおそれがある"]])}<p className="text-xs mt-2 text-gray-600">出典：上から<a href="https://plants.ces.ncsu.edu/plants/daphne-odora/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Daphne odora」</a>、<a href="https://plants.ces.ncsu.edu/plants/daphne-odora-marginata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Daphne odora 'Marginata'」</a>、<a href="https://plants.ces.ncsu.edu/plants/daphne-mezereum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Daphne mezereum」</a>（いずれも2027年1月2日確認）。同じ種でも品種のページで強さの区分が違うため、斑入りも同じように注意してください。</p></>),
  basicsHeading: "沈丁花の毒について知っておく点",
  basicsIntro: <p>ノースカロライナ州立大学の資料から、庭で関わる点をまとめました。</p>,
  basicsLabel: "注意点",
  basics: [
    { title: "毒の成分は確定していない", desc: "メゼレインという成分と推定されています。" },
    { title: "食べたときの症状も不明とされる", desc: "ジンチョウゲそのものの症状は不明で、近縁種と同じ可能性があるとの記載です。" },
    { title: "触れるとかぶれることがある", desc: "皮膚炎を起こす植物に分類されています。" },
    { title: "実はあまり付かない", desc: "付いた場合は、水分の多い赤い実になります。子どもの目につきやすいため、見つけたら取り除きます。" },
  ],
  stepsHeading: "沈丁花を安全に手入れする手順",
  stepsIntro: <p>花の後の剪定や、枝を切って飾るときの進め方です。</p>,
  steps: [
    { title: "手袋と長袖を着ける", desc: "切り口から出る汁が、皮膚に付かないようにします。" },
    { title: "子どもと犬を近づけない", desc: "切った枝を片付け終わるまで、作業場所から離します。" },
    { title: "花が終わった後に切る", desc: "翌年の花を残すため、花の直後に切ります。" },
    { title: "落ちた葉と枝を集める", desc: "小さな枝や花も残さず、袋に入れます。" },
    { title: "手と道具を洗う", desc: "手袋を外した後に手を洗い、はさみの汁もふき取ります。" },
  ],
  ngHeading: "沈丁花で避けたいこと",
  ngs: [
    { title: "花や実を口に入れること", desc: "香りがよくても食べられません。料理の飾りにも使わないでください。" },
    { title: "素手で枝を折ること", desc: "汁が付くと、かぶれることがあります。" },
    { title: "切った枝を犬の届く場所に置くこと", desc: "庭に出た犬が、かじることがあります。" },
    { title: "症状が出るまで様子を見ること", desc: "食べた疑いがあるときは、症状がなくても早めに相談します。" },
  ],
  proHeading: "食べた・触れたときの対応と、植える場所の選び方",
  proParas: [
    <p key="0">近縁種の Daphne mezereum では、食べた場合に<Hl>唇と舌の腫れ、のどの渇き、飲み込みにくさ、吐き気、嘔吐、血の混じる下痢、脱力、昏睡</Hl>が挙げられています。葉に触れると、水ぶくれを伴う炎症が出ることもあります（出典：<a href="https://plants.ces.ncsu.edu/plants/daphne-mezereum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Daphne mezereum」</a>）。日本の庭に多いジンチョウゲで確認された症状ではありませんが、食べた場合の備えとして知っておいてください。</p>,
    <p key="1">食べた疑いがあるときは、口に残ったものを取り除き、<Hl>すぐに医療機関に相談します</Hl>。息が苦しい、意識がはっきりしないなどの様子があれば、救急車を呼びます。食べた部分と量、時刻を伝え、枝や葉の実物か写真を持参してください。犬の場合は、動物病院に連絡します。中毒について電話で相談できる窓口は、<Link href="/josozai-anzen/" className={A}>除草剤の安全な使い方</Link>の中で紹介しています。</p>,
    <p key="2">植える場所は、玄関や門の近くなど、香りが届いて<Hl>人や犬が枝に触れにくい位置</Hl>が向いています。小さな子どもや、植物をかむ癖のある犬がいる家では、植えない選択も考えてください。剪定の時期と切り方は<Link href="/jinchouge-sentei/" className={A}>沈丁花の剪定</Link>、毒のある庭木では<Link href="/kyochikuto-doku/" className={A}>キョウチクトウの毒</Link>も参考にしてください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/daphne-odora/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Daphne odora」</a>（英語。毒のある部分と強さの区分）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/daphne-odora-marginata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Daphne odora 'Marginata'」</a>（英語。斑入りの品種の解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/daphne-mezereum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Daphne mezereum」</a>（英語。ヨーロッパなどに育つ近縁種の解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "毒のある庭木の剪定や伐採を業者に相談する",
  ctaText: "木の種類と高さ、子どもやペットの有無を伝えます。切った枝の処分まで含むか、作業中に庭へ入れない時間があるかを確かめ、比較してご検討ください。",
  faqHeading: "沈丁花の毒でよくある質問",
  faqs: [
    { q: "沈丁花は触るだけで危険ですか？", a: "汁などに触れると、皮膚がかぶれることがあります。剪定や花摘みでは手袋を着け、終わったら手を洗ってください。" },
    { q: "沈丁花の香りに毒はありますか？", a: "今回確認した資料に、香りをかぐことの害についての記載はありません。毒のある部分には、花そのものが含まれます。" },
    { q: "沈丁花は犬に有害ですか？", a: "斑入りの品種のページで、犬に問題のある植物とされています。種類を問わず、犬がかじらない場所に植えてください。" },
    { q: "沈丁花の実は食べられますか？", a: "食べられません。実も毒のある部分に含まれます。子どもが拾わないように取り除いてください。" },
    { q: "沈丁花を庭に植えても大丈夫ですか？", a: "口に入れず、汁に触れないように扱えば育てられます。小さな子どもや犬のいる家では、手の届かない場所を選んでください。" },
  ],
  related: [
    { href: "/jinchouge-sentei/", label: "沈丁花の剪定", desc: "花の直後に切る手順" },
    { href: "/kyochikuto-doku/", label: "キョウチクトウの毒", desc: "枝と葉の扱い方" },
    { href: "/kodomo-niwa-anzen/", label: "子どもと庭の安全", desc: "事故を防ぐ点検" },
    { href: "/pet-to-niwa/", label: "ペットと庭", desc: "犬と猫に注意する植物" },
    { href: "/asebi-sentei/", label: "アセビの剪定", desc: "早春に咲く常緑低木" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
