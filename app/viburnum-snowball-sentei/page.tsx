import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/viburnum-snowball-sentei/";
const A = "text-[#2D7F3E] underline";
const CLEMSON = "https://hgic.clemson.edu/factsheet/viburnum/";
const NCSU = "https://plants.ces.ncsu.edu/plants/viburnum-opulus-roseum/";
const NCSU2 = "https://plants.ces.ncsu.edu/plants/viburnum-opulus/";
const APHID = "https://hgic.clemson.edu/factsheet/viburnum-diseases-insect-pests/";

export const metadata: Metadata = {
  title: { absolute: "ビバーナム・スノーボールの剪定｜花の直後に切る。大きくなった株は古い幹から更新する｜お庭のミカタ" },
  description: "ビバーナム・スノーボール（セイヨウカンボクの品種）の剪定時期と切り方を、米国クレムソン大学とノースカロライナ州立大学の普及資料をもとに解説します。花を残す切り方、早春の間引き、株の更新、オオデマリとの違いを説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ビバーナム・スノーボールの剪定",
    description: "ビバーナム・スノーボールの剪定は、花を残すなら花の直後に行います。大きさを抑える間引きや株の更新は早春に行います。",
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
  slug: "viburnum-snowball-sentei",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "ビバーナム・スノーボールの剪定｜花の直後に切り、古い幹を根元から更新する",
  breadcrumbLabel: "ビバーナム・スノーボールの剪定",
  tagChips: ["ビバーナム", "スノーボール", "落葉低木", "春の花", "古枝の更新"],
  ldHeadline: "ビバーナム・スノーボールの剪定｜花の直後に切り、古い幹を根元から更新する",
  ldDescription: "ビバーナム・スノーボールの剪定は、花を残すなら花の直後に行います。大きさを抑える間引きや株の更新は早春に行います。",
  lead: (<>
    <p className="mb-4">ビバーナム・スノーボールの剪定は、<Hl>花が終わった直後</Hl>に行います。クレムソン大学の資料は、ビバーナム類の花を残すには、花の直後まで剪定を待つよう案内しています（出典：<a href={CLEMSON} className={A} target="_blank" rel="noopener noreferrer">Clemson Cooperative Extension HGIC 1075「Viburnum」</a>、2026年12月23日確認）。</p>
    <p className="mb-4">大きさを抑える<Hl>間引き</Hl>と、伸びすぎた株の<Hl>更新</Hl>は、同じ資料で<Hl>早春</Hl>が適期とされています。早春に切った枝は、その春の花が減ることを見込んでおきます。スノーボールは高さ約3〜3.7m、幅約3.7〜4.6mになる木です（出典：<a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">NC State Extension Plant Toolbox「Viburnum opulus 'Roseum'」</a>、2026年12月23日確認）。</p>
    <p className="mb-4">ここでいう「早春」や花の時期は、米国南東部のサウスカロライナ州とノースカロライナ州の暦によるものです。日本でこの品種の剪定時期を示した資料は確認していません。月で判断せず、お住まいの地域で<Hl>花が終わった時点</Hl>と<Hl>芽が動く前</Hl>を目安にしてください。</p>
  </>),
  conclusionTitle: "花を優先するか、大きさを優先するかで時期を選びます。",
  conclusionBody: (<><p className="mt-4">目的ごとに、時期と切り方をまとめました。</p><>{table(["目的", "時期", "切り方", "花への影響"], [["花を残して整える", "花の直後", "飛び出した枝を分かれ目で切る", "少ない"], ["高さと幅を抑える", "早春", "枝を選んで付け根から間引く", "切った枝の花は減る"], ["大きくなりすぎた株の更新", "早春", "古い幹を中心に、強めに切り戻す", "その年の花は減る"], ["毎年の手入れ", "定期的に", "古い幹と弱い幹を株元から取り除く", "少ない"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={CLEMSON} className={A} target="_blank" rel="noopener noreferrer">Clemson HGIC 1075</a>（ビバーナム類全般の記載）、<a href={NCSU2} className={A} target="_blank" rel="noopener noreferrer">NC State Extension「Viburnum opulus」</a>（最も古い幹を切って更新）（2026年12月23日確認）。「花への影響」は、資料の記載をもとに当サイトで整理しました。</p></></>),
  basicsHeading: "スノーボールの性質と、オオデマリとの違い",
  basicsIntro: (<><p>日本で「スノーボール」の名で流通するのは、主にビバーナム・オプルスの品種「ロゼウム（Roseum）」です。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "花は緑から白へ変わる", desc: "丸い花房は緑色で咲き始め、白へ変わります。すべて実をつけない花のため、実はなりません（クレムソン大学）。" },
    { title: "葉はカエデに似る", desc: "葉は3〜5つに裂け、縁に粗いぎざぎざがあります。秋は赤みのある橙色に色づきます（ノースカロライナ州立大学）。" },
    { title: "オオデマリは別の種類", desc: "クレムソン大学は、日本のスノーボールとしてオオデマリ（Viburnum plicatum）を別に掲載しています。花房は約5〜7.5cmと小ぶりです。" },
    { title: "日なた〜半日陰で育つ", desc: "湿り気があって水はけのよい土を好みますが、ほかの土にも適応します（ノースカロライナ州立大学）。" },
  ],
  stepsHeading: "花の直後にスノーボールを剪定する手順",
  stepsIntro: <p>花房の色があせてきたら、なるべく早く始めます。</p>,
  steps: [
    { title: "枯れた枝と折れた枝を除く", desc: "先に不要な枝を取り除くと、残す枝が見分けやすくなります。" },
    { title: "古い幹を株元で切る", desc: "樹皮が荒れて太くなった幹から選び、地際で切ります。一度に多く切らず、数年に分けます。" },
    { title: "飛び出した枝を分かれ目で切る", desc: "枝の途中ではなく、別の枝と分かれている位置で切り、自然な形を残します。" },
    { title: "内側の込み合いを減らす", desc: "風通しが悪いと葉の病気が出やすくなります。重なった枝の片方を付け根から切ります。" },
    { title: "切り花として使う", desc: "長い枝についた花房は、咲いている間に切って飾ると、剪定を兼ねられます。" },
  ],
  ngHeading: "スノーボールの花が減る切り方",
  ngs: [
    { title: "刈り込みばさみで全体をそろえること", desc: "クレムソン大学は、葉の小さい常緑のビバーナム類について、刈り込むと花芽の大半が失われると注意しています。スノーボールも枝を1本ずつ選んで切ります。" },
    { title: "秋から早春に枝先を切りそろえること", desc: "春に咲く枝先を失います。落葉期の作業は、古い幹や枯れ枝の整理にとどめます。" },
    { title: "大きさを見込まずに植えること", desc: "幅は約3.7〜4.6mになります。狭い場所では毎年強く切ることになり、花が減ります。" },
  ],
  proHeading: "新芽が縮れるとき・種類が分からないとき",
  proParas: [
    <p key="0">クレムソン大学は、この品種の新芽にアブラムシがつき、葉がゆがみやすいとしています。別の資料では、被害の多くは軽く、天敵に任せて経過を見ることもできるとされています（出典：<a href={APHID} className={A} target="_blank" rel="noopener noreferrer">Clemson HGIC「Viburnum Diseases & Insect Pests」</a>、2026年12月23日確認）。見分け方は<Link href="/kaigaramushi-aburamushi/" className={A}>カイガラムシとアブラムシ</Link>で解説しています。</p>,
    <p key="1">葉がカエデのように裂けず、しわのある楕円形であれば、オオデマリの可能性があります。オオデマリの時期は<Link href="/oodemari-sentei/" className={A}>オオデマリの剪定</Link>、花木全般の考え方は<Link href="/kaboku-kaika-teire/" className={A}>花木の開花を良くする手入れ</Link>をご確認ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={CLEMSON} className={A} target="_blank" rel="noopener noreferrer">クレムソン大学 普及機関 HGIC 1075「Viburnum」（2021年1月25日改訂）</a></li>
        <li><a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学（NC State Extension）Plant Toolbox 「Viburnum opulus 'Roseum'」</a></li>
        <li><a href={NCSU2} className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学（NC State Extension）Plant Toolbox 「Viburnum opulus」</a></li>
        <li><a href={APHID} className={A} target="_blank" rel="noopener noreferrer">クレムソン大学 普及機関 HGIC 「Viburnum Diseases & Insect Pests」</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなった花木の切り戻しを業者に相談する",
  ctaText: "高さが3mを超えた株は、脚立での作業が必要です。翌年の花を残したいかどうかを伝え、花の直後に作業できる業者の見積もりを比較してご検討ください。",
  faqHeading: "ビバーナム・スノーボールの剪定でよくある質問",
  faqs: [
    { q: "ビバーナム・スノーボールの剪定時期はいつですか？", a: "花を残すには、花が終わった直後です。大きさを抑える間引きと、株を更新する切り戻しは早春に行います。" },
    { q: "冬に剪定してもよいですか？", a: "枯れ枝や古い幹の整理は可能ですが、枝先を切りそろえると春の花が減ります。形を整える作業は花の後まで待ちます。" },
    { q: "スノーボールとオオデマリの違いは何ですか？", a: "葉の形で見分けられます。スノーボールの葉はカエデのように3〜5つに裂けます。オオデマリはビバーナム・プリカツムという別の種類です。" },
    { q: "大きくなりすぎた株は切り戻せますか？", a: "早春に切り戻して更新できます。古い幹から順に株元で切り、数年に分けると花を残しながら小さくできます。" },
  ],
  related: [
    { href: "/viburnum-tinus-sentei/", label: "ビバーナム・ティヌスの剪定", desc: "常緑のビバーナム。花の直後に3分の1まで" },
    { href: "/oodemari-sentei/", label: "オオデマリの剪定", desc: "葉の形が異なる近縁の花木" },
    { href: "/kodemari-sentei/", label: "コデマリの剪定", desc: "古い枝を根元から抜く花木" },
    { href: "/kashiwaba-ajisai-sentei/", label: "カシワバアジサイの剪定", desc: "花後の7月中に切る" },
    { href: "/kaboku-kaika-teire/", label: "花木の開花を良くする手入れ", desc: "花が咲かない原因と剪定" },
    { href: "/kaigaramushi-aburamushi/", label: "カイガラムシとアブラムシ", desc: "新芽につく害虫の見分け方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
