import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/prune-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "プルーンの剪定｜冬の終わりに切り、短い枝を残す。ほうき状の枝を防ぐ切り方｜お庭のミカタ" },
  description: "プルーンの剪定時期と切り方を解説します。冬の終わりに込み合った枝を間引き、花のつく短い枝を残します。太い枝を切った後に枝がほうき状に伸びる原因と切る位置、実がならないときの受粉、病気の枝の片付けも説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "プルーンの剪定",
    description: "プルーンの剪定時期、花のつく短い枝の残し方、太い枝を切る位置、実がならないときの受粉を、公的な園芸相談の回答と大学・県の資料をもとに整理した記事です。",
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
  slug: "prune-sentei",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "プルーンの剪定｜残す枝と切る位置、ほうき状に伸びる枝と実がならないときの対処",
  breadcrumbLabel: "プルーンの剪定",
  tagChips: ["プルーン", "西洋スモモ", "冬の剪定", "短い枝", "受粉"],
  ldHeadline: "プルーンの剪定｜残す枝と切る位置、ほうき状に伸びる枝と実がならないときの対処",
  ldDescription: "プルーンの剪定時期、花のつく短い枝の残し方、太い枝を切る位置、実がならないときの受粉を、公的な園芸相談の回答と大学・県の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">プルーンの剪定は、<Hl>冬の終わり、葉のない時期</Hl>に行います。アイオワ州立大学は、最も寒い時期を過ぎてから切り、枝が枯れる病気を避けるには芽がふくらみ始めるまで待つよう案内しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-plums-home-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Plums in the Home Garden」</a>、2026年12月30日確認）。</p>
    <p className="mb-4">花は、<Hl>長く伸びずに短く止まった枝</Hl>につきます。新潟県都市緑花センターは、勢いよく伸びた枝をそのままにしたり、付け根から切り取ったりを繰り返していると、実がつかないと注意しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=573" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「プルーン」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "短い枝を残し、太い枝は残す枝のすぐ上で切ります。",
  conclusionBody: (<><p className="mt-4">時期ごとの作業は次のとおりです。</p>{table(["時期", "作業", "ねらい"], [["冬の終わり〜芽がふくらむ頃", "枯れた枝、病気の枝、交差した枝を切り、込み合った所を間引く", "日当たりと風通しをよくする"], ["6月頃", "勢いよく伸びた枝が多い所を間引く", "木の内側に日を当てる"], ["見つけたとき", "根元から出た芽を、出ている所で切る", "養分を取られるのを防ぐ"]])}<p className="text-xs mt-2 text-gray-600">出典：冬の終わりの剪定と根元の芽は<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-plums-home-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Plums in the Home Garden」</a>、6月の間引きは<a href="https://www.pref.yamaguchi.lg.jp/uploaded/attachment/207364.pdf" className={A} target="_blank" rel="noopener noreferrer">山口県 果樹の栽培指針「すもも」（PDF）</a>（いずれも2026年12月30日確認）。山口県の資料は日本のスモモを対象とし、冬の剪定を12〜2月としています。</p></>),
  basicsHeading: "剪定に関わるプルーンの性質",
  basicsIntro: <p>プルーンは、西洋スモモと呼ばれる果樹の仲間です。日本のスモモとは種類が異なります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "花は短い枝につく", desc: "長い枝ばかりの木では、花が少なくなります。花のつく短い枝を、込み合わない範囲で残します。" },
    { title: "若い枝によく実がなる", desc: "アイオワ州立大学は、スモモの仲間は比較的若い枝によく実をつけるため、毎年の剪定が必要としています。" },
    { title: "実には受粉の相手があるとよい", desc: "西洋スモモは1本でも実がつくことがありますが、違う品種を2本植えると実が多くなります。" },
    { title: "根元から芽が出やすい", desc: "根元の芽は、養分と水を木と取り合います。" },
  ],
  stepsHeading: "冬の終わりの剪定の手順",
  stepsIntro: <p>切る前に木を一周して、残す太い枝を決めておきます。</p>,
  steps: [
    { title: "枯れた枝と病気の枝を取り除く", desc: "黒いこぶのある枝は、こぶから8〜10cm以上下で切って処分します。" },
    { title: "交差した枝と内側に向かう枝を切る", desc: "木の中に日が入り、実の病気を減らせます。" },
    { title: "太い枝は、残す枝のすぐ上で切る", desc: "余分な部分を残さず、切りすぎもしません。幹との境のふくらみを傷つけない位置です。" },
    { title: "短い枝を残す", desc: "花のつく短い枝を数えながら、込み合った所だけを減らします。" },
    { title: "枝に残った古い実を片付ける", desc: "ひからびた実は、翌年の病気の発生源になります。" },
  ],
  ngHeading: "実が減る切り方",
  ngs: [
    { title: "太い枝を中途半端な長さで切ること", desc: "切り残した部分から、ほうきのように細い枝が何本も出ます。" },
    { title: "長い枝をすべて付け根から切ること", desc: "毎年繰り返すと、花のつく短い枝が育ちません。" },
    { title: "窒素の多い肥料を与えすぎること", desc: "枝ばかりが伸び、寒さにも弱くなるとされています。" },
    { title: "根元の芽を地面の高さで切ること", desc: "残った部分から、また芽が出ます。土をよけて、出ている所で切ります。" },
  ],
  proHeading: "枝がほうき状に伸びたときと、実がならないとき",
  proParas: [
    <p key="0">太い枝を切った後に、切り口のまわりから枝がほうき状に伸びた相談が2件あります。新潟県都市緑花センターは、<Hl>切る位置</Hl>が原因と回答しています。残す幹や枝から離れた所で切ると、余った部分から枝がたくさん出ます。幹との境にあるふくらみ（バークリッジ）を傷つけず、残す枝のすぐ上で切ります（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=573" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「プルーン」</a>）。すでに出た枝の整理は<Link href="/tochoushi-sentei/" className={A}>徒長枝の剪定</Link>で説明しています。</p>,
    <p key="1">花が咲いても実がならないときは、違う品種の花粉を付けてみます（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=573" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「プルーン」</a>）。アイオワ州立大学は、西洋スモモと日本系の雑種は、互いに受粉の相手になりにくいとしています。2本目も、同じ西洋スモモの仲間から選びます（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-plums-home-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Plums in the Home Garden」</a>）。日本のスモモは<Link href="/plum-sodatekata/" className={A}>プラム（スモモ）の育て方</Link>をご覧ください。</p>,
    <p key="2">枝や幹からゼリーのような樹液が出ることがあります。アイオワ州立大学は、これ自体は病気ではなく、寒さの害、虫、枝の病気などの傷みを示すものと説明しています。実に虫が入る、実が茶色く腐るといった相談もあり、新潟県都市緑花センターは、枝の重なりを減らして風通しをよくする剪定と、病気の実を早く片付けることを挙げています。虫の見分け方は<Link href="/niwaki-kikuzu-ana/" className={A}>庭木の幹の穴と木くず</Link>も参考になります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/growing-plums-home-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Plums in the Home Garden」</a>（英語・2026年10月更新。米国アイオワ州の気候を前提とした解説）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=573" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「プルーン」</a>（質問ごとに受付時期を記載）</li>
        <li><a href="https://www.pref.yamaguchi.lg.jp/uploaded/attachment/207364.pdf" className={A} target="_blank" rel="noopener noreferrer">山口県 果樹の栽培指針「すもも」（PDF）</a>（農家向けの指針。日本のスモモが対象）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "伸びすぎたプルーンの剪定を業者に相談する",
  ctaText: "木の高さ、前に太い枝を切った時期、実のつき方を伝えます。果樹の剪定に対応しているか、短い枝を残せるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "プルーンの剪定でよくある質問",
  faqs: [
    { q: "プルーンの剪定時期はいつですか？", a: "葉のない冬の終わりです。枝の病気が心配な木では、芽がふくらみ始める頃まで待ちます。" },
    { q: "枝がほうき状に伸びました。なぜですか？", a: "太い枝を切る位置が、残す枝から離れていたことが考えられます。残す枝のすぐ上で切り直します。" },
    { q: "花は咲くのに実がなりません。", a: "違う品種の花粉を付けてみます。西洋スモモどうしの組み合わせを選びます。" },
    { q: "長く伸びた枝は全部切ってよいですか？", a: "全部を付け根から切ることを繰り返すと、花のつく短い枝が育ちません。込み合う枝だけを間引きます。" },
    { q: "日本のスモモと同じ切り方でよいですか？", a: "葉のない時期に切り、日当たりをよくする点は共通です。受粉の相手は異なります。" },
  ],
  related: [
    { href: "/plum-sodatekata/", label: "プラム（スモモ）の育て方", desc: "受粉の相手と落葉期の剪定" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/tochoushi-sentei/", label: "徒長枝の剪定", desc: "勢いよく伸びた枝の切り方" },
    { href: "/momo-sentei/", label: "桃の剪定", desc: "実を残すための冬の切り方" },
    { href: "/ume-mi-naranai/", label: "梅の実がならない原因", desc: "受粉と花の時期" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
