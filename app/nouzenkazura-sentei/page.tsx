import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/nouzenkazura-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ノウゼンカズラの剪定｜時期は春の早いうち。花は今年伸びる枝に咲く｜お庭のミカタ" },
  description: "ノウゼンカズラの剪定時期と切り方を解説します。花は今年伸びた枝に咲くため、早春に切っても夏の花に影響しません。花がらの切り方、地下から出る芽の抑え方、つぼみが落ちる原因、樹液によるかぶれへの注意を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ノウゼンカズラの剪定",
    description: "ノウゼンカズラの剪定時期、花がらの扱い、地下から出る芽の抑え方、つぼみが落ちる原因を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "nouzenkazura-sentei",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "ノウゼンカズラの剪定｜春に切る理由と切り方、広がる芽とつぼみ落ちの対処",
  breadcrumbLabel: "ノウゼンカズラの剪定",
  tagChips: ["ノウゼンカズラ", "つる性", "春の剪定", "ひこばえ", "かぶれに注意"],
  ldHeadline: "ノウゼンカズラの剪定｜春に切る理由と切り方、広がる芽とつぼみ落ちの対処",
  ldDescription: "ノウゼンカズラの剪定時期、花がらの扱い、地下から出る芽の抑え方、つぼみが落ちる原因を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ノウゼンカズラは、<Hl>芽が伸び出す前の早春</Hl>に剪定します。花は今年伸びる枝に咲くため、早春に切っても夏の花に影響しません。近い種類のアメリカノウゼンカズラについて、ノースカロライナ州立大学が説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/campsis-radicans/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Campsis radicans」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">ノウゼンカズラも同じように新しい枝に咲き、株が育った後は<Hl>春の剪定で広がりを抑えられる</Hl>とされています（出典：<a href="https://plants.ces.ncsu.edu/plants/campsis-grandiflora/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Campsis grandiflora」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "早春に伸びすぎたつるを切り、夏は咲き終わった花を取り除きます。",
  conclusionBody: (<><p className="mt-4">時期ごとの作業は次のとおりです。</p>{table(["時期", "作業", "目的"], [["早春", "伸びすぎたつると枯れた枝を切る", "広がりを抑える"], ["春の芽出し後", "遅霜に注意する", "傷みやすい新芽を守る"], ["夏", "咲き終わった花を切る", "実に養分を使わせず、次の花を促す"], ["伸びる時期を通して", "地下から出た芽を取り除く", "庭の中で広がるのを防ぐ"]])}<p className="text-xs mt-2 text-gray-600">出典：春の剪定・花がら・新芽の霜害は<a href="https://plants.ces.ncsu.edu/plants/campsis-grandiflora/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Campsis grandiflora」</a>、早春の剪定と花の関係は<a href="https://plants.ces.ncsu.edu/plants/campsis-radicans/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Campsis radicans」</a>（いずれも2026年12月31日確認）。米国の資料のため、月ではなく芽の動きで時期を示しています。</p></>),
  basicsHeading: "ノウゼンカズラの性質",
  basicsIntro: <p>中国原産の落葉するつる植物です。夏にラッパ形のオレンジ色から赤色の花が咲きます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "4〜9mほどまで伸びる", desc: "幅は1.8〜2.7mほどです。伸びが早いため、支える場所の大きさを先に決めます。" },
    { title: "支えが必要", desc: "茎から出る根が少なく、巻きつきながら登ります。支えがないと地面をはい、枝の途中から根を出します。" },
    { title: "花がつくまで年数がかかる", desc: "植えてから株が落ち着くまで、数年かかることがあります。" },
    { title: "日陰では育ちにくい", desc: "日当たりのよい場所を好みます。花をよく咲かせるには、夏の暑さが必要です。" },
  ],
  stepsHeading: "早春の剪定の手順",
  stepsIntro: <p>芽がふくらむ前に、つるの重なりを見ながら進めます。</p>,
  steps: [
    { title: "手袋と長袖を着用する", desc: "葉や樹液に触れて、肌が赤くなることがあります。" },
    { title: "残す太いつるを決める", desc: "棚やフェンスに沿わせる骨組みを数本選びます。" },
    { title: "枯れたつると絡んだつるを切る", desc: "一度に引き抜かず、短く切り分けて外します。" },
    { title: "伸びたつるを切り戻す", desc: "骨組みから出た枝を短くし、今年の枝が伸びる場所を空けます。" },
    { title: "地面から出た芽を取り除く", desc: "株元から離れた場所に出た芽も探します。" },
  ],
  ngHeading: "ノウゼンカズラの剪定で避けたいこと",
  ngs: [
    { title: "花が咲く前の夏に枝先を刈り込むこと", desc: "花は今年の枝の先につきます。つぼみごと切ると、その夏の花が減ります。" },
    { title: "弱い支柱に登らせること", desc: "育った株は重くなります。丈夫な棚やフェンスを使います。" },
    { title: "地下から出た芽を放っておくこと", desc: "肥えた土では特に広がりやすく、ほかの植物を覆うことがあります。" },
    { title: "素手で切った枝を片付けること", desc: "アメリカノウゼンカズラでは、樹液で肌が赤く腫れることがあるとされています。" },
  ],
  proHeading: "つぼみが落ちる原因と、増えすぎたときの対処",
  proParas: [
    <p key="0">つぼみが多く落ちるという相談に、新潟県都市緑花センターは、<Hl>悪天候が続いたときや、ほかの木の枝が上に広がって日が足りないとき</Hl>に落ちやすいと回答しています。ほかの原因があるかは不明としています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=477" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ノウゼンカズラ」</a>）。上にかぶさる木があれば、その枝も合わせて整理します。</p>,
    <p key="1">株元から出るひこばえは、分けて植えると容易に増やせます（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=477" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ノウゼンカズラ」</a>）。増やしたくないときは早めに取り除きます。アメリカノウゼンカズラについては、芝刈り機で刈れる場所やコンクリートのそばに植えると、<Hl>広がりを抑えやすい</Hl>とされています（出典：<a href="https://plants.ces.ncsu.edu/plants/campsis-radicans/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Campsis radicans」</a>）。株元の芽の見分け方は<Link href="/hikobae-dobukieda/" className={A}>胴吹き枝・ひこばえ</Link>で説明しています。</p>,
    <p key="2">毒については、資料の書き方に差があります。新潟県都市緑花センターは、有毒植物とされるものの、強さや多く含む部分はわからないとしています。ノースカロライナ州立大学は、アメリカノウゼンカズラの花と葉の毒性を<Hl>「低い」</Hl>に分類し、樹液による皮膚の炎症を挙げています（出典：<a href="https://plants.ces.ncsu.edu/plants/campsis-radicans/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Campsis radicans」</a>）。口に入れず、作業後は手を洗います。つるを棚に仕立てる方法は<Link href="/fuji-sentei/" className={A}>藤の剪定</Link>や<Link href="/tsuru-shokubutsu-kanri/" className={A}>ツル植物の管理</Link>と比べられます。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=477" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ノウゼンカズラ」</a>（6月中旬・7月下旬・9月上旬受付の回答）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/campsis-grandiflora/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Campsis grandiflora」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/campsis-radicans/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Campsis radicans」</a>（英語。近い種類のアメリカノウゼンカズラの資料）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "広がったノウゼンカズラの剪定や撤去を業者に相談する",
  ctaText: "つるの高さ、絡んでいる物、地面から芽が出ている範囲を伝えます。根まで取り除くかどうかで費用が変わるため、見積もりを比較してご検討ください。",
  faqHeading: "ノウゼンカズラの剪定でよくある質問",
  faqs: [
    { q: "ノウゼンカズラの剪定時期はいつですか？", a: "芽が伸び出す前の早春です。花は今年伸びる枝に咲くため、早春の剪定では花が減りません。" },
    { q: "つぼみが咲かずに落ちます。", a: "悪天候が続いたときや、日が足りないときに落ちやすいとされています。上にかぶさる枝がないかを確かめます。" },
    { q: "植えたのに花が咲きません。", a: "花がつくまで数年かかることがあります。日当たりを確かめ、夏の枝先を切らずに待ちます。" },
    { q: "地面のあちこちから芽が出ます。", a: "地下を伸びる茎から出た芽です。早めに切るか掘り取ります。放っておくと広がります。" },
    { q: "ノウゼンカズラに毒はありますか？", a: "有毒とされますが、強さははっきりしていません。樹液で肌が赤くなることがあるため、手袋を着けて作業します。" },
  ],
  related: [
    { href: "/carolina-jasmine-sodatekata/", label: "カロライナジャスミンの育て方", desc: "花後の剪定と毒性の注意" },
    { href: "/jasmine-sentei/", label: "ジャスミンの剪定", desc: "花後に切る理由と、伸びが悪いときの土の見直し" },
    { href: "/fuji-sentei/", label: "藤の剪定", desc: "夏と冬の年2回の切り方" },
    { href: "/clematis-sentei/", label: "クレマチスの剪定", desc: "咲く時期で変わる冬の切り方" },
    { href: "/tsuru-shokubutsu-kanri/", label: "ツル植物の管理", desc: "フェンス・壁面の誘引と繁茂対策" },
    { href: "/mokkoubara-sentei/", label: "モッコウバラの剪定", desc: "花後に切る枝" },
    { href: "/hikobae-dobukieda/", label: "胴吹き枝・ひこばえ", desc: "出る理由と切り方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
