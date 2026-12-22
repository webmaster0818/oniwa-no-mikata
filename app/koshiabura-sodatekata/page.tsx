import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/koshiabura-sodatekata/";
const A = "text-[#2D7F3E] underline";
const G1 = "https://www.pref.gunma.jp/uploaded/attachment/45711.pdf";
const G2 = "https://www.pref.gunma.jp/uploaded/attachment/45824.pdf";
const G3 = "https://www.pref.gunma.jp/uploaded/attachment/45706.pdf";
const N1 = "https://www.pref.nagano.lg.jp/ringyosogo/seika/kenkyu/shido/documents/03sinrinkuukansansai.pdf";
const N2 = "https://www.pref.nagano.lg.jp/ringyosogo/seika/gijyutsu/documents/103-3.pdf";

export const metadata: Metadata = {
  title: { absolute: "コシアブラの育て方｜種は2年目の春に発芽し苗の成長は遅い。半日陰に植え、3月の剪定で枝を増やす｜お庭のミカタ" },
  description: "コシアブラの育て方を、群馬県林業試験場と長野県林業総合センターの試験結果で解説します。種が発芽するまでの年数、植えた苗が残った場所の明るさ、枝を増やす剪定の時期と太さを数字で示します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "コシアブラの育て方",
    description: "コシアブラの種は2年目の春に発芽し、苗の成長は遅い樹種です。3月に太い枝を切ると枝数が増えました。",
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
  slug: "koshiabura-sodatekata",
  published: "2026-12-17",
  updatedLabel: "2026年12月17日",
  h1: "コシアブラの育て方｜種は2年目の春に発芽、苗は半日陰に植えて3月の剪定で枝を増やす",
  breadcrumbLabel: "コシアブラの育て方",
  tagChips: ["コシアブラ", "山菜", "ウコギ科", "半日陰", "剪定"],
  ldHeadline: "コシアブラの育て方｜種は2年目の春に発芽、苗は半日陰に植えて3月の剪定で枝を増やす",
  ldDescription: "コシアブラの種は2年目の春に発芽し、苗の成長は遅い樹種です。3月に太い枝を切ると枝数が増えました。",
  lead: (<>
    <p className="mb-4">コシアブラは、若芽を山菜として食べるウコギ科の落葉高木です。群馬県林業試験場は、<Hl>栽培方法がまだ確立されていない樹種</Hl>と位置付けています。種は秋にまいても翌春にはほとんど発芽せず、<Hl>発芽は2年目の春</Hl>になります。発芽後の成長も遅く、群馬県の試験では種をまいてから5年目の苗の平均の高さが24.6cmでした（出典：<a href={G1} className={A} target="_blank" rel="noopener noreferrer">群馬県林業試験場 コシアブラ栽培技術確立のための調査</a>、2026年12月17日確認）。</p>
    <p className="mb-4">庭で育てる場合は、苗を用意して<Hl>明るい林の縁のような半日陰</Hl>に植え、高くなりすぎないように剪定で枝を増やします。群馬県の試験では、<Hl>3月、芽が開く前に太さ10mm以上の前年の枝を切る</Hl>と、枝の数が平均で1.8倍に増えました。</p>
  </>),
  conclusionTitle: "種から育てると年数がかかります。苗を半日陰に植え、3月に前年の太い枝を付け根の芽の上で切って、手の届く高さで若芽を採れる形に仕立てます。",
  conclusionBody: (<><p className="mt-4">群馬県林業試験場が、山採りの苗を植えた場所ごとに7成長期後まで生存を調べた結果です（相対照度は植えて2年後の測定値）。</p><>{table(["植えた場所", "相対照度", "7成長期後の生存"], [["スギ林の東側の林縁", "29.3%", "すべて生存"], ["ヒノキ林の北側の林縁", "30.9%", "すべて生存"], ["コナラの萌芽林内（伐採跡）", "54.3%", "すべて生存"], ["アカマツ林の西側の林縁", "63.6%", "生存なし"], ["試験場の畑（半日陰）", "―", "生存率24.1%"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={G1} className={A} target="_blank" rel="noopener noreferrer">群馬県林業試験場研究報告第18号 コシアブラ栽培技術確立のための調査（PDF）</a>（2026年12月17日確認）。各林分に4〜5本ずつ植えた試験です。庭の条件にそのまま当てはまるものではありません。</p></></>),
  basicsHeading: "コシアブラの性質と、栽培が難しい理由",
  basicsIntro: (<p>群馬県林業試験場と長野県林業総合センターの報告から、育てる前に知っておきたい性質を整理しました。</p>),
  basicsLabel: "性質",
  basics: [
    { title: "樹高20m程度になる落葉高木", desc: "若芽は天ぷらなどに使われます。放置すると高くなり、若芽に手が届かなくなります。" },
    { title: "種は2年目の春に発芽する", desc: "種が熟してからも休む性質があり、秋にまいても翌春にはほとんど発芽しません。群馬県の試験の発芽率は21〜48%でした。" },
    { title: "苗の成長が遅い", desc: "群馬県の試験では、種をまいて3年目の苗の平均が6.9cm、4年目が8.3cm、5年目が24.6cmでした。" },
    { title: "挿し木で増やしにくい", desc: "群馬県の試験では挿し木で根の出た苗が得られず、根挿しは苗になる割合が低かったと報告されています。" },
  ],
  stepsHeading: "苗を植えてから若芽を採るまでの手順",
  stepsIntro: <p>群馬県林業試験場の試験結果と、長野県林業総合センターの仕立ての試験をもとに、作業の順に並べました。</p>,
  steps: [
    { title: "植える場所を林の縁のような明るさにする", desc: "群馬県林業試験場は、相対照度25%程度の日当たりのよい林内が適しているとしています。畑や裸地にも植えられますが、枯れる苗が多く見られました。" },
    { title: "植えた最初の年の枯れに備える", desc: "山採りの苗を林に植えた試験では、1成長期目に約3分の2が枯れ、5成長期後の生存率は17.0%でした。予備の苗を用意し、枯れた場所に植え直します。" },
    { title: "3月に前年の枝を付け根の芽の上で切る", desc: "芽が開く前の3月に、前年に伸びた枝を付け根に集まった芽の直上で切ります。太さ10mm以上、できれば12.5mm以上の枝で枝数が2倍以上に増えました。" },
    { title: "高くなった株は下の芽を残して低くする", desc: "主幹の最も下の芽の直上で切った株では、その芽から新しい枝が伸びました。若芽を採りやすい高さへ誘導する方法とされています。" },
    { title: "若芽を採ったあとの切り戻しは控える", desc: "群馬県の試験では、若芽を採った後の5月に切った枝は、新しい枝が出たものが半数に満たず、枝数はほとんど増えませんでした。" },
  ],
  ngHeading: "コシアブラの栽培で避けたいこと",
  ngs: [
    { title: "日なたの開けた場所に植えることは避けます", desc: "群馬県の試験では、相対照度63.6%のアカマツ林の西側に植えた苗は7成長期後に残りませんでした。" },
    { title: "細い枝を切って枝数を増やそうとすることは避けます", desc: "太さ10mm未満の枝を切った場合、枝数の増加は見られませんでした。" },
    { title: "種をまいた翌春に発芽しないからと鉢を捨てることは避けます", desc: "群馬県の試験では、発芽はすべて種をまいてから一夏を越した春でした。" },
  ],
  proHeading: "増やし方の試験結果（接ぎ木・取り木・幹の切り詰め）",
  proParas: [
    <div key="t">{table(["方法", "試験の内容", "結果"], [["接ぎ木（畑）", "タラノキ・ヤマウコギ・ハリギリを台木に切り接ぎ", "活着率は最高50%。生存率は全体で28.3%"], ["接ぎ木（林内）", "林に植えたハリギリを台木に切り接ぎ", "3年間で活着率70%以上の試験区があった"], ["取り木", "7月下旬に前年の枝を環状に剥皮して水苔を巻く", "発根率23.8%。7mm以上の枝のほうが発根しやすい"], ["幹の切り詰め", "高さ0.1m・0.5m・1.0mで幹を切る", "1年に1本当たりの新しい枝は1.0mで2.6本、0.1m・0.5mで1.7本"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={G1} className={A} target="_blank" rel="noopener noreferrer">群馬県林業試験場研究報告第18号（PDF）</a>、<a href={G3} className={A} target="_blank" rel="noopener noreferrer">林内空間におけるコシアブラの接ぎ木栽培の検討（PDF）</a>、<a href={N2} className={A} target="_blank" rel="noopener noreferrer">長野県 技術情報 コシアブラの栽培（PDF）</a>、<a href={N1} className={A} target="_blank" rel="noopener noreferrer">長野県林業総合センター研究報告第28号（PDF）</a>（いずれも2026年12月17日確認）</p></div>,
    <p key="0">群馬県林業試験場の解説資料では、接ぎ穂は2月下旬から3月上旬に前年に伸びた太さ5mm以上の枝を採り、ソメイヨシノの開花日前後に切り接ぎを行うとしています。活着した後は、台木から出る芽の剪定、接ぎ木テープの除去、除草を行います（出典：<a href={G2} className={A} target="_blank" rel="noopener noreferrer">群馬県林業試験場 コシアブラの接ぎ木栽培</a>、2026年12月17日確認）。長野県の試験では、幹を切った翌年から、5月上旬に新しい枝の側芽を2〜3芽残して先を切る作業を繰り返しています。</p>,
    <p key="1">台木に使われるタラノキは同じウコギ科で、手入れの考え方は<Link href="/taranoki-sentei/" className={A}>タラノキの剪定</Link>で解説しています。剪定の切り方の基本は<Link href="/sentei-towa/" className={A}>剪定とは</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月17日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href={G1} className={A} target="_blank" rel="noopener noreferrer">群馬県林業試験場研究報告第18号 コシアブラ栽培技術確立のための調査（PDF）</a></li>
<li><a href={G3} className={A} target="_blank" rel="noopener noreferrer">群馬県林業試験場研究報告第18号 林内空間におけるコシアブラの接ぎ木栽培の検討（PDF）</a></li>
<li><a href={G2} className={A} target="_blank" rel="noopener noreferrer">群馬県林業試験場 コシアブラの接ぎ木栽培（PDF）</a></li>
<li><a href={N1} className={A} target="_blank" rel="noopener noreferrer">長野県林業総合センター研究報告第28号 森林空間の高度利用のための特用林産物生産・流通システムの開発（2）山菜（PDF）</a></li>
<li><a href={N2} className={A} target="_blank" rel="noopener noreferrer">長野県 技術情報 コシアブラの栽培（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "高くなった木の剪定や伐採を業者に相談する",
  ctaText: "コシアブラは樹高20m程度になる高木です。手の届かない高さまで伸びた場合は、木の高さと周囲の写真を用意し、剪定と伐採の見積もりを比較してご検討ください。",
  faqHeading: "コシアブラの育て方でよくある質問",
  faqs: [
    { q: "コシアブラは種から育てられますか？", a: "育てられますが、発芽は種をまいてから2年目の春で、群馬県の試験では5年目の苗の平均が24.6cmでした。若芽を採るまでには長い年数がかかります。" },
    { q: "コシアブラは日なたと日陰のどちらに植えますか？", a: "群馬県林業試験場は、相対照度25%程度の日当たりのよい林内が適しているとしています。強い日なたの林縁に植えた苗は残りませんでした。" },
    { q: "コシアブラの剪定はいつ行いますか？", a: "枝を増やす目的なら、芽が開く前の3月です。若芽を採った後の5月に切った場合は、枝数はほとんど増えませんでした。" },
    { q: "コシアブラは挿し木で増やせますか？", a: "群馬県の試験では、挿し木で根の出た苗は得られませんでした。試験では接ぎ木や取り木が検討されています。" },
  ],
  related: [
    { href: "/kuromoji-sodatekata/", label: "クロモジの育て方", desc: "林の中でも育つ香りの低木" },
    { href: "/taranoki-sentei/", label: "タラノキの剪定", desc: "同じウコギ科の山菜の木" },
    { href: "/sansho-sentei/", label: "山椒（サンショウ）の剪定", desc: "芽や葉を味わう木" },
    { href: "/kateisaien-niwaki/", label: "家庭菜園スペースと庭木の両立", desc: "日当たり・根の干渉の考え方" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "半日陰で育つ植物の選び方" },
    { href: "/sentei-towa/", label: "剪定とは", desc: "枝抜き・切り詰め・切り返しの違い" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
