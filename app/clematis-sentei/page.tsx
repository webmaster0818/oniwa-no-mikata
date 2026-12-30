import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/clematis-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "クレマチスの剪定｜咲き方で3つに分け、冬に切る量を変える。不明なら花後に半分｜お庭のミカタ" },
  description: "クレマチスの剪定時期と切る位置を、咲き方の3つのグループに分けて解説します。春咲きは花の直後に整え、二季咲きは枯れた枝だけ、夏秋咲きは地際近くまで切ります。品種が分からない株の切り方も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "クレマチスの剪定",
    description: "クレマチスの咲き方による剪定の違い、花後の切り戻し、品種が分からない株の扱い、古い株の整理を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "clematis-sentei",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "クレマチスの剪定｜咲く時期で変わる冬の切り方と、品種が分からない株の扱い",
  breadcrumbLabel: "クレマチスの剪定",
  tagChips: ["クレマチス", "つる性植物", "冬〜早春", "花後の切り戻し", "テッセン"],
  ldHeadline: "クレマチスの剪定｜咲く時期で変わる冬の切り方と、品種が分からない株の扱い",
  ldDescription: "クレマチスの咲き方による剪定の違い、花後の切り戻し、品種が分からない株の扱い、古い株の整理を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">クレマチスの剪定は、<Hl>冬から早春の剪定と、花後の切り戻し</Hl>の2回に分かれます。冬にどこまで切れるかは、前の年の枝に咲く種類か、その年に伸びた枝に咲く種類かで決まります。</p>
    <p className="mb-4">品種が分からない株は、<Hl>花が終わり次第、つるを半分くらいに切り詰める</Hl>と大きな失敗を避けられます。新潟県都市緑花センターは、咲き方で剪定方法は異なるとしたうえで、この切り方を回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=211" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「クレマチス」</a>、2026年12月29日確認）。</p>
  </>),
  conclusionTitle: "春だけ咲く種類は冬に切らず、夏から秋に咲く種類は地際近くまで切れます。",
  conclusionBody: (<><p className="mt-4">咲く時期による3つのグループと、切り方の対応です。</p>{table(["グループ", "花がつく枝", "剪定の時期と位置"], [["春咲き（アルピナ、マクロペタラなど）", "前の年に伸びた枝", "花の直後に、形を整える程度。冬は切らない"], ["二季咲き（ザ・プレジデント、ヘンリー、ネリー・モーザーなど）", "春は前の年の枝、夏の終わりはその年の枝", "早春に枯れた枝だけを除き、生きた枝を多く残す"], ["夏〜秋咲き（ビチセラ系、ジャックマニーなど）", "その年に伸びた枝", "冬の終わりから早春に、地面から15〜30cmで切る"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-clematis-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Clematis in Iowa」</a>（2026年6月更新、2026年12月29日確認）。長さはインチから換算しました。米国アイオワ州では春咲きが5月ごろに咲くとされ、日本では地域により時期が異なります。</p></>),
  basicsHeading: "クレマチスの性質と、グループの見分け方",
  basicsIntro: <p>250を超える種があり、品種は数百に上ります。名札がない株は、咲いた時期を記録しておくと見分けられます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "春の早い時期だけに咲く", desc: "春咲きのグループと考えられます。冬に切ると、できている花芽を落とします。" },
    { title: "年に2回咲く", desc: "二季咲きのグループと考えられます。冬に深く切ると春の花が減りますが、夏の花は咲きます。" },
    { title: "夏以降だけに咲く", desc: "夏〜秋咲きか、冬に枝が枯れ込んだ二季咲きのどちらかです。" },
    { title: "葉の柄で支柱につかまる", desc: "葉の柄が巻きついて登ります。太い柱より、細い格子や網のほうがつかまりやすくなります。" },
  ],
  stepsHeading: "品種が分からないクレマチスの切り方",
  stepsIntro: <p>まず花後に切り、咲き方を1年観察してから冬の切り方を決める手順です。</p>,
  steps: [
    { title: "咲いた時期を書き留める", desc: "最初に咲いた月と、もう一度咲いたかどうかを記録します。" },
    { title: "花が終わったらつるを半分ほどに切る", desc: "その年に伸びたつるの中ほどを、芽の上で切ります。" },
    { title: "込んだつるを整理して肥料を与える", desc: "大和市の園芸相談は、花後につるを整理して風通しをよくし、化成肥料を施すよう回答しています。" },
    { title: "冬から早春に芽を確かめる", desc: "ふくらんだ充実した芽を残し、その上の枯れた部分を切ります。" },
    { title: "翌年の咲き方で見直す", desc: "花が咲かなかった場合は切り方が合っていません。翌年は別のグループの切り方を試します。" },
  ],
  ngHeading: "花が咲かなくなる切り方",
  ngs: [
    { title: "種類を確かめずに冬に地際で切ること", desc: "春咲きと二季咲きは、前の年の枝に春の花芽があります。すべて切ると、その春の花がなくなります。" },
    { title: "夏〜秋咲きを何年も切らないこと", desc: "前の年に咲いた位置から伸び始めるため、株元の葉がなくなり、花が上のほうだけに咲きます。" },
    { title: "咲かないからと、すぐに切り直すこと", desc: "地際で切った株は、品種によって咲く時期が遅れます。新潟県都市緑花センターは、そのまま様子を見るよう回答しています。" },
    { title: "肥料を与えすぎること", desc: "窒素が多いと、つるばかり伸びて花が減ります。" },
  ],
  proHeading: "古い株の整理と、急にしおれたとき",
  proParas: [
    <p key="0">30年ほど放任したクレマチスを誘引し直したいという相談に、新潟県都市緑花センターは、地際に2〜3節を残して切り、そこから伸びる芽を誘引すればよいと回答しています。前の年の枝に咲く種類では、切った次の春の花は期待できません。花を続けて見たい場合は、つるを半分ずつ2年に分けて切る方法もあります（分けて切る方法は当サイトの提案です）。</p>,
    <p key="1">つぼみがふくらむ頃に、大輪の品種のつるが急にしおれて枯れることがあります。アイオワ州立大学は、クレマチスの立枯病として、枯れたつるを地際で切って処分するよう案内しています。株全体が枯れることはまれで、新しい芽が出ることが多いため、根は掘り上げずに待ちます。</p>,
    <p key="2">植えてから咲き始めるまでに、3年ほどかかる株もあります。日当たりは1日6時間以上が目安です。フェンスや壁に絡むほかの植物の管理は<Link href="/tsuru-shokubutsu-kanri/" className={A}>ツル植物の管理の基本</Link>、つるバラと一緒に育てている場合は<Link href="/tsuru-bara-sentei/" className={A}>つるバラの剪定</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=211" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「クレマチス」</a>（質問ごとに受付時期を記載）</li>
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050753.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（草花・PDF）</a> 番号26</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/growing-clematis-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Clematis in Iowa」</a>（英語・2026年6月更新。米国アイオワ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "つる植物の整理を業者に相談する",
  ctaText: "株の数、つるが届いている高さ、フェンスや壁の素材、咲く時期を伝えます。つるの整理と誘引に対応しているかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "クレマチスの剪定でよくある質問",
  faqs: [
    { q: "クレマチスの剪定時期はいつですか？", a: "冬から早春と、花が終わった後です。春だけ咲く種類は冬に切らず、花の直後に整えます。" },
    { q: "品種が分からないときはどう切りますか？", a: "花が終わり次第、つるを半分くらいに切ります。咲いた時期を記録し、翌年の冬の切り方を決めます。" },
    { q: "四季咲きのクレマチスは花後に切りますか？", a: "切ります。新潟県都市緑花センターは、四季咲き性でも剪定しないと1回しか咲かないものがあると回答しています。" },
    { q: "冬に剪定しないと枯れますか？", a: "枯れません。アイオワ州立大学は、剪定は必須ではなく、切らなくても花は咲くとしています。株元の葉が減り、見た目が乱れやすくなります。" },
    { q: "古い株は株元から切っても大丈夫ですか？", a: "地際に2〜3節を残して切ります。節を残さずに切ることは避けてください。" },
  ],
  related: [
    { href: "/nouzenkazura-sentei/", label: "ノウゼンカズラの剪定", desc: "春に切る理由と、地下から出る芽の抑え方" },
    { href: "/mandevilla-sodatekata/", label: "マンデビラの育て方", desc: "霜の前の切り戻しと冬越し" },
    { href: "/tsuru-shokubutsu-kanri/", label: "ツル植物の管理の基本", desc: "フェンス・壁面の誘引と繁茂対策" },
    { href: "/tsuru-bara-sentei/", label: "つるバラの剪定", desc: "冬に残す枝と45度の誘引" },
    { href: "/tsurusei-fence-katsuyo/", label: "つる性植物のフェンス活用", desc: "絡ませ方と植物の選び方" },
    { href: "/fuji-sentei/", label: "フジの剪定", desc: "花芽を残す夏と冬の切り方" },
    { href: "/kaboku-kaika-teire/", label: "花木の開花を良くする手入れ", desc: "花が咲かない原因と剪定の考え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
