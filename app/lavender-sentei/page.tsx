import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/lavender-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ラベンダーの剪定｜花が終わったら切り戻す。葉のない古い枝まで切らない｜お庭のミカタ" },
  description: "ラベンダーの剪定時期と切る位置を解説します。花が終わったら茎を2分の1〜3分の1に切り詰め、株の内側の弱い枝を除いて蒸れを防ぎます。秋の強い剪定、種類による違い、刈り込んで芽が出ないときの原因も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ラベンダーの剪定",
    description: "ラベンダーの花後の切り戻し、秋の強い剪定、種類による切り方の違い、刈り込んで芽が出なくなる原因を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "lavender-sentei",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "ラベンダーの剪定｜花後の切り戻しと秋の剪定、切ってはいけない位置",
  breadcrumbLabel: "ラベンダーの剪定",
  tagChips: ["ラベンダー", "花後の切り戻し", "梅雨前", "蒸れ対策", "挿し木"],
  ldHeadline: "ラベンダーの剪定｜花後の切り戻しと秋の剪定、切ってはいけない位置",
  ldDescription: "ラベンダーの花後の切り戻し、秋の強い剪定、種類による切り方の違い、刈り込んで芽が出なくなる原因を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ラベンダーは、<Hl>花が終わったら切り戻します</Hl>。新潟県都市緑花センターは、株の内側の弱い枝を除き、伸びている茎を2分の1から3分の1くらいに切り詰めるよう回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=690" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ラベンダー」</a>、2026年12月29日確認）。</p>
    <p className="mb-4">目的は形を整えることだけではありません。ラベンダーは高温多湿に弱く、枝が込んだまま夏を迎えると株が蒸れて傷みます。一方、<Hl>葉のない古い枝まで切ると芽が出にくくなる</Hl>ため、葉の残る位置で止めます。</p>
  </>),
  conclusionTitle: "花後に切り戻して夏の蒸れを防ぎ、葉の残る位置より下は切りません。",
  conclusionBody: (<><p className="mt-4">時期ごとに、切る量の目安を分けました。</p>{table(["時期", "切る量", "目的"], [["花が終わった後", "茎を2分の1〜3分の1くらいに切り詰め、内側の弱い枝を除く", "夏の蒸れを防ぐ"], ["10月", "海に近く冬の風が強い庭では刈り込まない", "冬の傷みを防ぐ"], ["11月ごろ", "若い株は3分の1、古い株は2分の1を残す。枯れた枝と込んだ細い枝は付け根から切る", "形を作り直す"], ["春", "枯れた茎、傷んだ茎を取り除く", "新しい芽に日を当てる"]])}<p className="text-xs mt-2 text-gray-600">出典：花後・10月・11月は<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=690" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ラベンダー」</a>への個別の相談に対する回答、春は<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-lavender-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Lavender in Iowa」</a>（いずれも2026年12月29日確認）。</p></>),
  basicsHeading: "ラベンダーの種類と、剪定に関わる性質",
  basicsIntro: <p>同じラベンダーでも、種類によって寒さへの強さと切り方が異なります。苗の札で種類を確かめてください。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "イングリッシュラベンダー", desc: "寒さに強い種類です。ノースカロライナ州立大学は、毎年切り戻し、花が色あせたら花穂を取り除くよう案内しています。" },
    { title: "ストエカス（スパニッシュラベンダー）", desc: "夏の花の後に軽く刈り込みます。地際まで切り戻すと枯れることがあります。" },
    { title: "ラバンジン", desc: "イングリッシュラベンダーとスパイクラベンダーの雑種です。寒さへの強さは、イングリッシュラベンダーに劣ります。" },
    { title: "3〜4年で弱りやすい", desc: "新潟県都市緑花センターは、2〜3年ごとに挿し木や種で若い株に替える方法を勧めています。" },
  ],
  stepsHeading: "花後の切り戻しの手順",
  stepsIntro: <p>花が咲き終わる頃、晴れて株が乾いている日に行います。</p>,
  steps: [
    { title: "花穂を取り除く", desc: "色あせた花を茎ごと切ります。香りを楽しむために収穫する場合は、つぼみが開き始めた頃に切ると香りがよいとされています。" },
    { title: "葉の残る位置を確かめる", desc: "茎を分けて、緑の葉がどこまであるかを見ます。葉のない茶色い枝には切り込みません。" },
    { title: "茎を2分の1〜3分の1に切り詰める", desc: "葉を残しながら、株全体が丸くなるように長さをそろえます。" },
    { title: "内側の弱い枝を付け根から切る", desc: "込んだ部分を透かし、株の中に風が通るようにします。" },
    { title: "風通しのよい所で夏を越させる", desc: "鉢植えは、風が通る涼しい場所に移します。水のやりすぎは根腐れの原因になります。" },
  ],
  ngHeading: "株を弱らせる切り方",
  ngs: [
    { title: "葉のない古い枝まで切ること", desc: "アイオワ州立大学は、木質化した部分からは新しい芽が出にくいため、切り込みを避けるよう説明しています。" },
    { title: "一度に強く刈り込むこと", desc: "刈り込んだら芽が出てこないという相談に、新潟県都市緑花センターは、刈り込みが強すぎたことが原因ではないかと回答しています。" },
    { title: "切り戻さずに夏を迎えること", desc: "大株になるほど内側が蒸れます。花後の切り戻しは必ず行うよう勧められています。" },
    { title: "茂らせようと肥料を多く与えること", desc: "窒素が多いと葉ばかり茂り、花が減ります。多くの場合、肥料がなくてもよく育つとされています。" },
  ],
  proHeading: "秋の剪定と、株が弱ったときの考え方",
  proParas: [
    <p key="0">新潟県都市緑花センターは、11月の相談に、強い剪定は秋に行い、根の動かない時期なので早いより遅いほうがよいと回答しています。ただし、10月の別の相談では、海岸に近い庭について刈り込みを控えるよう勧めています。冬の風が強い場所では、秋の剪定を見送ってください。</p>,
    <p key="1"><a href="https://plants.ces.ncsu.edu/plants/lavandula/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Lavandula」</a>は、霜の心配がなくなってから高さ10〜15cmに切る方法を紹介しています。米国の気候を前提とした説明で、種類によっては深すぎます。葉の残る位置を優先して高さを決めてください。</p>,
    <p key="2">株の中心が枯れて枝が開いてしまった場合は、切って直すより、若い株に替えるほうが確実です。挿し木の方法は<Link href="/sashiki-yarikata/" className={A}>挿し木のやり方</Link>で説明しています。なお、<a href="https://plants.ces.ncsu.edu/plants/lavandula-angustifolia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Lavandula angustifolia」</a>は、ラベンダーに人への弱い毒性（吐き気など）があり、犬や猫、馬にも注意が必要としています。切った枝をペットの届く所に置かないでください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=690" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ラベンダー」</a>（質問ごとに受付時期を記載）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/growing-lavender-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Lavender in Iowa」</a>（英語・2026年5月更新。米国アイオワ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/lavandula/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Lavandula」</a>（英語）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/lavandula-angustifolia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Lavandula angustifolia」</a>（英語）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/lavandula-stoechas/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Lavandula stoechas」</a>（英語）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭の植え込みの手入れを業者に相談する",
  ctaText: "ラベンダーの株数と広さ、植えてからの年数、枯れている部分の写真を伝えます。低木や花壇の手入れに対応しているかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "ラベンダーの剪定でよくある質問",
  faqs: [
    { q: "ラベンダーの剪定時期はいつですか？", a: "基本は花が終わった後です。形を作り直す強い剪定は11月ごろに行いますが、冬の風が強い場所では控えます。" },
    { q: "どこで切ればよいですか？", a: "葉が残る位置で切ります。葉のない茶色い枝まで切ると、芽が出にくくなります。" },
    { q: "刈り込んだら芽が出なくなりました。なぜですか？", a: "刈り込みが強すぎたことが考えられます。挿し木などで若い株を育てておくと、枯れたときに替えられます。" },
    { q: "ラベンダーは何年くらいもちますか？", a: "新潟県都市緑花センターには3〜4年で弱るという相談があり、2〜3年ごとの株の更新が勧められています。" },
    { q: "剪定しないとどうなりますか？", a: "枝が込んで株の内側が蒸れ、高温多湿の夏に傷みやすくなります。" },
  ],
  related: [
    { href: "/mint-sentei/", label: "ミントの剪定", desc: "芽先の摘み取りと切り戻し、広がりの抑え方" },
    { href: "/rosemary-sentei/", label: "ローズマリーの剪定", desc: "花後に葉のある所で切る" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "若い株を育てる手順" },
    { href: "/shukkonso-ichinenso/", label: "宿根草と一年草の違い", desc: "植え替えの手間と選び方" },
    { href: "/yofu-garden-kanri/", label: "洋風の庭の管理", desc: "草花と低木の手入れ" },
    { href: "/teiboku-kanri/", label: "低木・植え込みの管理の基本", desc: "刈り込みの時期と頻度" },
    { href: "/calluna-sodatekata/", label: "カルーナの育て方", desc: "蒸れに弱い低木の管理" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
