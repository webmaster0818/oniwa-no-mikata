import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kingusari-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "キングサリの育て方｜寒風の当たらない場所に植え、花後のさやは毒があるため取り除く｜お庭のミカタ" },
  description: "キングサリの育て方を解説します。寒風を避けた、水はけのよい日なたに植え、小型に仕立てます。種とさやを含む全体に強い毒があるため、手袋をして、花後のさやを取り除きます。挿し木の時期や枯れる原因も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "キングサリの育て方",
    description: "キングサリの植え場所、仕立て方、挿し木、毒性への注意を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "kingusari-sodatekata",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "キングサリの育て方｜植える場所、小さく仕立てる方法、毒への注意",
  breadcrumbLabel: "キングサリの育て方",
  tagChips: ["キングサリ", "落葉樹", "黄色い花", "有毒", "寒風よけ"],
  ldHeadline: "キングサリの育て方｜植える場所、小さく仕立てる方法、毒への注意",
  ldDescription: "キングサリの植え場所、仕立て方、挿し木、毒性への注意を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">キングサリは、<Hl>寒風の当たらない、水はけのよい日なた</Hl>に植えます。新潟県都市緑花センターは、大きくなると枯れるという相談に、寒さで傷んだことが原因と答え、寒風を避けた場所に植えて小型に仕立てるよう勧めています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=183" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「キングサリ」</a>、2026年12月31日確認）。</p>
    <p className="mb-4"><Hl>木の全体に毒があります</Hl>。ノースカロライナ州立大学は毒性を「高い」とし、種は特に危険で、食べると命に関わることがあると説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/laburnum-anagyroides/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Laburnum anagyroides」</a>、同日確認）。小さな子どもやペットのいる庭では、植えるかどうかを慎重に判断します。</p>
  </>),
  conclusionTitle: "寒風と夏の暑さを避けて小さく仕立て、花後のさやを取り除きます。",
  conclusionBody: (<><p className="mt-4">育てる条件をまとめました。</p>{table(["項目", "目安", "注意"], [["場所", "日なた〜半日陰", "寒風の当たる場所を避ける"], ["土", "有機物が多く、水はけがよい", "水がたまる場所は避ける"], ["気候", "夏も冬も穏やかな地域", "暑さと湿気に弱い"], ["花", "米国の資料では5〜6月", "香りのある黄色い花が垂れる"], ["花後", "さやを取り除く", "手袋をする"]])}<p className="text-xs mt-2 text-gray-600">出典：寒風への備えは<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=183" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「キングサリ」</a>、そのほかは<a href="https://plants.ces.ncsu.edu/plants/laburnum-anagyroides/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Laburnum anagyroides」</a>（いずれも2026年12月31日確認）。</p></>),
  basicsHeading: "キングサリの性質",
  basicsIntro: <p>ヨーロッパ原産のマメ科の落葉樹です。フジに似た形の黄色い花が垂れ下がります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さは4.5〜9m", desc: "横にも4.5〜7.5mほど広がります。伸びる速さは「遅い」とされています。" },
    { title: "花の房は10〜25cm", desc: "甘い香りのある花が集まって垂れます。" },
    { title: "寿命は短め", desc: "米国の資料では、短命で暑さに耐えない木とされています。" },
    { title: "園芸品種もある", desc: "「ヴォシィ（Vossii）」という品種が販売されています。" },
  ],
  stepsHeading: "キングサリを育てる手順",
  stepsIntro: <p>植え付けから花後までの手順です。</p>,
  steps: [
    { title: "寒風を避けた場所を選ぶ", desc: "建物や塀で北風をさえぎれる、日当たりのよい場所にします。" },
    { title: "水はけを整える", desc: "水はけが特に大切な木です。雨の後に水が残る場所は避けます。" },
    { title: "小さく仕立てる", desc: "樹高を抑えると、寒さの害を受けにくくなります。生垣のように整えることもできます。" },
    { title: "根元の芽を取る", desc: "1本立ちにするなら、根元から出る芽を見つけるたびに取り除きます。" },
    { title: "花後にさやを取る", desc: "手袋をして、さやが割れて種がこぼれる前に取り除きます。地面に落ちた種も拾います。" },
  ],
  ngHeading: "キングサリで避けたいこと",
  ngs: [
    { title: "素手で作業すること", desc: "木の全体に毒があります。手袋をして、作業後は手を洗います。" },
    { title: "子どもやペットが近づく場所に植えること", desc: "さやは豆のさやに似ています。熟す前の種は特に毒が強いとされています。" },
    { title: "暑く湿気の多い場所に植えること", desc: "高温多湿の地域では育ちが悪いとされています。" },
    { title: "剪定した枝を放置すること", desc: "枝や葉にも毒があります。家畜やペットが食べないうちに片づけます。" },
  ],
  proHeading: "増やし方と、枯れてきたときの見方",
  proParas: [
    <p key="0">挿し木は<Hl>3月</Hl>に行います。新潟県都市緑花センターは、前の年に伸びた枝を15cmほどに切り、赤玉土や鹿沼土に挿す方法を回答しています。別の回答では、挿し木もできるものの、<Hl>種から育てるほうが確実</Hl>としています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=183" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「キングサリ」</a>）。種を扱うときも手袋をします。</p>,
    <p key="1">毒の成分はシチシン（cytisine）というアルカロイドです。症状は吐き気やおう吐で、量が多いと強い眠気、けいれん、意識の障害が起こるとされています（出典：<a href="https://plants.ces.ncsu.edu/plants/laburnum-anagyroides/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Laburnum anagyroides」</a>）。<Hl>口に入れた疑いがあるときは、症状がなくても医療機関に相談</Hl>します。</p>,
    <p key="2">葉が減ってきたときは、寒風と水はけのほかに、アブラムシやカイガラムシの仲間がついていないかを見ます。まれに小枝が枯れる病気も出ます（出典：<a href="https://plants.ces.ncsu.edu/plants/laburnum-anagyroides/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Laburnum anagyroides」</a>）。ほかの有毒な庭木の扱いは<Link href="/kyochikuto-doku/" className={A}>キョウチクトウの毒</Link>、子どものいる庭で確かめる点は<Link href="/kodomo-niwa-anzen/" className={A}>子どもと庭の安全</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=183" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「キングサリ」</a></li>
        <li><a href="https://plants.ces.ncsu.edu/plants/laburnum-anagyroides/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Laburnum anagyroides」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "キングサリの剪定や撤去を業者に相談する",
  ctaText: "毒のある木であることを先に伝えます。さやと枝の処分まで頼めるかを聞いたうえで、見積もりを比較してご検討ください。",
  faqHeading: "キングサリの育て方でよくある質問",
  faqs: [
    { q: "キングサリに毒はありますか？", a: "あります。根、樹皮、葉、花、さや、種の全体に毒があり、種は特に危険です。" },
    { q: "キングサリはどんな場所に植えますか？", a: "寒風が当たらず、水はけのよい日なたです。高温多湿の場所には向きません。" },
    { q: "キングサリが大きくなると枯れるのはなぜですか？", a: "寒さで傷んだことが考えられます。寒風を避けた場所に植え、小型に仕立てます。" },
    { q: "キングサリは挿し木で増やせますか？", a: "できます。3月に、前の年に伸びた枝を15cmほどに切って挿します。種から育てるほうが確実とされています。" },
    { q: "キングサリのさやは残してもよいですか？", a: "毒があるため、花後に取り除くことが勧められています。手袋をして作業します。" },
  ],
  related: [
    { href: "/fuji-sentei/", label: "フジの剪定", desc: "花芽を残す切り方" },
    { href: "/enishida-sentei/", label: "エニシダの剪定", desc: "花後の切り戻し" },
    { href: "/kyochikuto-doku/", label: "キョウチクトウの毒", desc: "剪定した枝の扱い" },
    { href: "/nemunoki-sodatekata/", label: "ネムノキの育て方", desc: "マメ科の落葉樹" },
    { href: "/kodomo-niwa-anzen/", label: "子どもと庭の安全", desc: "庭で気をつける場所" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
