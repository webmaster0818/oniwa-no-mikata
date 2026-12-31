import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/yamaajisai-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ヤマアジサイの剪定｜花後に花の下1節を切り、3〜4年たった枝は株元から切る｜お庭のミカタ" },
  description: "ヤマアジサイの剪定時期と切り方を解説します。花が終わったら花の下1節を切り取り、3〜4年以上たった枝は株元から切って新しい枝に替えます。鉢植えの置き場所、肥料、挿し木、芽が出ないときの見方も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ヤマアジサイの剪定",
    description: "ヤマアジサイの花後の剪定、古い枝の更新、鉢植えの管理を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "yamaajisai-sentei",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "ヤマアジサイの剪定｜花後に切る位置、古い枝の更新、鉢植えの管理",
  breadcrumbLabel: "ヤマアジサイの剪定",
  tagChips: ["ヤマアジサイ", "花後の剪定", "枝の更新", "半日陰", "鉢植え"],
  ldHeadline: "ヤマアジサイの剪定｜花後に切る位置、古い枝の更新、鉢植えの管理",
  ldDescription: "ヤマアジサイの花後の剪定、古い枝の更新、鉢植えの管理を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ヤマアジサイは、<Hl>花が終わったら花の下1節を切り取ります</Hl>。新潟県都市緑花センターが、育て方の要点として回答している切り方です（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=663" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ヤマアジサイ」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">花は前の年に伸びた枝に咲きます。ノースカロライナ州立大学も、<Hl>剪定は少しで足り、花後に行う</Hl>よう説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/hydrangea-serrata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hydrangea serrata」</a>、同日確認）。冬に枝先を切ると、次の花が減ります。</p>
  </>),
  conclusionTitle: "毎年の花後は軽く切り、古い枝だけを株元から切って入れ替えます。",
  conclusionBody: (<><p className="mt-4">切る枝ごとの方法をまとめました。</p>{table(["切る枝", "切り方", "時期"], [["花が終わった枝", "花の下1節を切り取る", "花後"], ["3〜4年以上たった枝", "株元から切り、新しい芽を育てる", "毎年少しずつ"], ["弱った枝・冬に傷んだ枝", "傷んだ部分を取り除く", "早春"]])}<p className="text-xs mt-2 text-gray-600">出典：花後の切り方と古い枝は<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=663" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ヤマアジサイ」</a>、早春の枝は<a href="https://plants.ces.ncsu.edu/plants/hydrangea-serrata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hydrangea serrata」</a>（いずれも2026年12月31日確認）。</p></>),
  basicsHeading: "ヤマアジサイの性質",
  basicsIntro: <p>日本と朝鮮半島に自生する落葉低木です。一般のアジサイより小ぶりで、葉も花も小さめです。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さ・幅とも0.6〜1.2m", desc: "1年に45cmほど伸びるとされています。" },
    { title: "涼しい半日陰を好む", desc: "強い日差しを避けると、葉と花が傷みにくくなります。" },
    { title: "乾燥に弱い", desc: "夏に水を切らさないと、花つきもよくなります。" },
    { title: "花の色は土で変わる", desc: "土の酸度によって、青から桃色まで変わります。" },
  ],
  stepsHeading: "ヤマアジサイを剪定する手順",
  stepsIntro: <p>花後の作業と、古い枝の更新の手順です。</p>,
  steps: [
    { title: "花が終わった枝を選ぶ", desc: "花の色があせてきた枝から切ります。" },
    { title: "花の下1節を切る", desc: "花とその下の1節だけを切り、残りの枝を残します。" },
    { title: "古い枝を見分ける", desc: "3〜4年以上たった枝は丈が高くなり、花が小さくなります。" },
    { title: "古い枝を株元から切る", desc: "一度に全部を切らず、毎年古いものから取り除きます。" },
    { title: "早春に傷んだ枝を取る", desc: "冬の間に枯れた枝だけを切ります。" },
  ],
  ngHeading: "ヤマアジサイの剪定で避けたいこと",
  ngs: [
    { title: "冬に枝先を切りそろえること", desc: "前の年の枝に咲くため、花が減ります。" },
    { title: "乾かしすぎること", desc: "乾燥に弱い木です。高温で乾く時期はハダニにも注意します。" },
    { title: "強い日差しの当たる場所に置くこと", desc: "葉と花が色あせたり、焼けたりします。" },
    { title: "ペットが葉を食べる場所に植えること", desc: "有毒の植物とされ、犬・猫・馬に害があります。" },
  ],
  proHeading: "鉢植えの管理と、挿し木の方法",
  proParas: [
    <p key="0">鉢植えは半日陰に置き、肥料は<Hl>月に1回の油かす</Hl>が目安です。植え替えは春の早い時期に、赤玉土3に腐葉土1ほどの割合の土で行います（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=663" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ヤマアジサイ」</a>）。</p>,
    <p key="1">挿し木は、3号鉢に鹿沼土の細かい粒を入れ、水を張った容器に浸して枝を挿します。根が出るまでは半日陰で乾かさないように管理します（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=663" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ヤマアジサイ」</a>）。6月に「七段花」の枝をもらった人への回答です。</p>,
    <p key="2">春になっても芽が出ないときは、<Hl>4月中旬</Hl>を目安に判断します。大和市は、この時期に新芽が伸びていなければ、水不足か寒さの害と考えられると回答しています（番号182。出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>）。</p>,
    <p key="3">アイオワ州立大学は、冬に枝が枯れ込む地域の方法として、春に芽が動いてから枯れた枝だけを切るよう説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-hydrangeas" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Hydrangeas」</a>）。寒い地域では、この方法も参考になります。一般のアジサイの切り方は<Link href="/ajisai-sentei-kanri/" className={A}>アジサイの剪定と管理</Link>、植え替えは<Link href="/ajisai-uekae/" className={A}>アジサイの植え替え</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=663" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ヤマアジサイ」</a></li>
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>（番号182 ヤマアジサイ）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/hydrangea-serrata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hydrangea serrata」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-hydrangeas" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Hydrangeas」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "アジサイの植え込みの手入れを業者に相談する",
  ctaText: "株の数、日当たり、花が減ったかどうかを伝えます。花後に来てもらえるかを聞いたうえで、見積もりを比較してご検討ください。",
  faqHeading: "ヤマアジサイの剪定でよくある質問",
  faqs: [
    { q: "ヤマアジサイの剪定はいつですか？", a: "花が終わった後です。花の下1節を切り取ります。" },
    { q: "ヤマアジサイは剪定しなくてもよいですか？", a: "少しの剪定で足ります。ただし、3〜4年以上たった枝は花が小さくなるため、株元から切って入れ替えます。" },
    { q: "ヤマアジサイの花が小さくなりました。", a: "枝が古くなったことが考えられます。古い枝を株元から切り、新しい芽を育てます。" },
    { q: "ヤマアジサイは日なたで育ちますか？", a: "育ちますが、明るい日陰から半日陰が最も向いています。暖かい地域では強い日差しを避けます。" },
    { q: "ヤマアジサイの芽が春に出ません。", a: "4月中旬になっても出ないときは、水不足か寒さの害が考えられます。" },
  ],
  related: [
    { href: "/ajisai-sentei-kanri/", label: "アジサイの剪定と管理", desc: "花後の切り方" },
    { href: "/ajisai-uekae/", label: "アジサイの植え替え", desc: "時期と土の割合" },
    { href: "/akiiro-ajisai/", label: "秋色アジサイとは", desc: "花の色の変化" },
    { href: "/pyramid-ajisai/", label: "ピラミッドアジサイの剪定", desc: "早春に切る種類" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "半日陰に向く植物" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
