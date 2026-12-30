import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/momiji-hachiue/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "もみじの鉢植え｜土は深さ2.5〜5cmが乾いたら水やり。剪定は葉が落ちた後の12月中に｜お庭のミカタ" },
  description: "もみじを鉢植えで育てる方法を解説します。水やりは土の深さ2.5〜5cmが乾いたときが目安です。剪定は落葉後の12月中、大きくなった株の植え分けは翌春に行います。鉢に向く小さな品種と、寒い地域での冬の根の守り方も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "もみじの鉢植え",
    description: "もみじを鉢で育てるときの水やり、剪定、植え分け、冬の根の守り方を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "momiji-hachiue",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "もみじの鉢植えの育て方｜水やり・剪定・冬越しの目安と、鉢に向く品種",
  breadcrumbLabel: "もみじの鉢植え",
  tagChips: ["もみじ", "鉢植え", "水やり", "落葉後の剪定", "冬越し"],
  ldHeadline: "もみじの鉢植えの育て方｜水やり・剪定・冬越しの目安と、鉢に向く品種",
  ldDescription: "もみじを鉢で育てるときの水やり、剪定、植え分け、冬の根の守り方を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">鉢植えのもみじは、<Hl>土の表面から2.5〜5cmの深さが乾いたら</Hl>、鉢底から流れ出るまで水を与えます。鉢植え全般について、アイオワ州立大学が示している目安です（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/care-plants-growing-containers" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Care of Plants Growing in Containers」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">剪定は葉が落ちた後に行います。大和市の園芸相談は、2mになった鉢植えのカエデとモミジについて、<Hl>落葉したらまず枝を整え、翌春に1本ずつ植え分ける</Hl>よう回答しています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>、同日確認）。</p>
  </>),
  conclusionTitle: "夏は水切れ、冬は根の凍結に気を配り、枝は葉が落ちてから切ります。",
  conclusionBody: (<><p className="mt-4">季節ごとの作業をまとめました。</p>{table(["時期", "作業", "目安"], [["春", "植え替え・植え分け", "前の年の落葉後に枝を整えておく"], ["夏", "水やり", "毎日土を確かめる。小さな鉢は1日1〜2回になることもある"], ["6〜8月", "虫の確認", "幹の低い位置にカミキリムシの産卵の跡がないか見る"], ["落葉後〜12月", "剪定", "遅れると枝が枯れることがある"], ["冬", "根の保護", "寒い地域では鉢を地面に埋めるか、凍りにくい場所へ移す"]])}<p className="text-xs mt-2 text-gray-600">出典：植え分けと剪定は<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>、虫は<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=655" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「モミジ」</a>、水やりは<a href="https://yardandgarden.extension.iastate.edu/how-to/care-plants-growing-containers" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Care of Plants Growing in Containers」</a>、冬の保護は<a href="https://yardandgarden.extension.iastate.edu/how-to/overwintering-unplanted-trees-shrubs-and-perennials" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Overwintering Unplanted Trees, Shrubs and Perennials」</a>（いずれも2026年12月31日確認）。</p></>),
  basicsHeading: "鉢植えのもみじの性質",
  basicsIntro: <p>庭植えに比べて土の量が少ないため、乾燥と寒さの影響が根に届きやすくなります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "鉢に向く小さな品種がある", desc: "「清姫（Kiyohime）」は高さ60〜90cmほどで、横に広がります。鉢植えや盆栽に使われます。" },
    { title: "好む土", desc: "腐植が多く、水はけのよい土が向きます。酸性から中性の土で育ちます。" },
    { title: "日当たり", desc: "日なたから半日陰で育ちます。清姫は夏の暑さによく耐えるとされています。" },
    { title: "根は枝より寒さに弱い", desc: "地上の幹や枝が寒さに耐えても、鉢の中の根は傷むことがあります。" },
  ],
  stepsHeading: "もみじを鉢で育てる手順",
  stepsIntro: <p>1年の流れに沿った手順です。</p>,
  steps: [
    { title: "置き場所を決める", desc: "日が当たり、風で倒れにくい場所に置きます。" },
    { title: "土の乾きを指で確かめる", desc: "指を2.5〜5cm差し込み、乾いていたら与えます。鉢底から流れ出るまで続けます。" },
    { title: "夏は毎日見る", desc: "風が強い日や暑い日は乾きが早まります。鉢が小さいほど回数が増えます。" },
    { title: "葉が落ちたら枝を整える", desc: "込み合った枝と伸びすぎた枝を、12月中に切ります。" },
    { title: "翌春に植え替える", desc: "根が詰まった株や、寄せ植えで大きくなった株は春に植え替えます。" },
  ],
  ngHeading: "鉢植えのもみじで避けたいこと",
  ngs: [
    { title: "土を完全に乾かすこと", desc: "乾ききった土は鉢との間にすき間ができ、水が素通りします。鉢ごと20〜30分水につけて湿らせ直します。" },
    { title: "春が近づいてから太い枝を切ること", desc: "もみじは樹液の動き出しが早い木です。新潟県都市緑花センターは、2月初め頃までに済ませるよう回答しています。" },
    { title: "太い枝の切り口をそのままにすること", desc: "切り口から枯れやすい樹種のため、保護剤を塗ります。" },
    { title: "肥料を与えすぎること", desc: "栄養が多すぎると、秋にきれいに色づかないことがあります。" },
  ],
  proHeading: "冬の置き場所と、枝が枯れたときの見方",
  proParas: [
    <p key="0">冬の寒さが厳しい地域では、<Hl>鉢を地面に埋める</Hl>方法があります。アイオワ州立大学は、葉が落ちて休眠した後、土が凍る前に、鉢のまま穴に入れて土を寄せるよう説明しています。暖房のない車庫などに移す場合は、約−7〜7℃に保てる場所を選び、土の湿り気も確かめます（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/overwintering-unplanted-trees-shrubs-and-perennials" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Overwintering Unplanted Trees, Shrubs and Perennials」</a>）。日本の暖かい地域では、ここまでの備えが要らないこともあります。</p>,
    <p key="1">剪定の期限は、資料によって少し違います。大和市は<Hl>12月中</Hl>に切るよう勧め、遅れると枝が枯れると説明しています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>）。新潟県都市緑花センターは<Hl>2月初め頃まで</Hl>としています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=655" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「モミジ」</a>）。迷うときは、早い12月中に済ませると両方の目安に合います。</p>,
    <p key="2">枝だけが枯れてきたら、水切れのほかにカミキリムシの幼虫も疑います。幹の低い位置に傷や木くずのようなふんがないかを見ます（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=119" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「カエデ」</a>）。見分け方は<Link href="/momiji-ha-kareru/" className={A}>もみじの葉が枯れる原因</Link>、植え替えの手順は<Link href="/momiji-uekae/" className={A}>モミジの植え替え</Link>、色づきが悪いときは<Link href="/momiji-koyo-shinai/" className={A}>もみじが紅葉しない原因</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>（番号19 カエデ、番号180 モミジ）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=655" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「モミジ」</a></li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=119" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「カエデ」</a></li>
        <li><a href="https://plants.ces.ncsu.edu/plants/acer-palmatum-kiyohime/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Acer palmatum &#39;Kiyohime&#39;」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/care-plants-growing-containers" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Care of Plants Growing in Containers」</a>（英語。鉢植え全般の水やりの説明）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/overwintering-unplanted-trees-shrubs-and-perennials" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Overwintering Unplanted Trees, Shrubs and Perennials」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなった鉢植えのもみじを業者に相談する",
  ctaText: "樹高、鉢の大きさ、庭に植え替えたいかどうかを伝えます。剪定と植え替えの時期を聞いたうえで、見積もりを比較してご検討ください。",
  faqHeading: "もみじの鉢植えでよくある質問",
  faqs: [
    { q: "鉢植えのもみじの水やりはどのくらいですか？", a: "土の表面から2.5〜5cmの深さが乾いたら、鉢底から流れ出るまで与えます。夏は毎日確かめます。" },
    { q: "鉢植えのもみじはいつ剪定しますか？", a: "葉が落ちた後の12月中が目安です。遅くとも2月初め頃までに済ませます。" },
    { q: "鉢植えに向くもみじの品種はありますか？", a: "「清姫」は高さ60〜90cmほどで横に広がり、鉢植えや盆栽に使われます。" },
    { q: "冬は室内に入れたほうがよいですか？", a: "冬の寒さで休眠する木のため、暖房のきいた部屋には向きません。寒い地域では、暖房のない車庫などに移す方法があります。" },
    { q: "寄せ植えのもみじが大きくなりました。", a: "葉が落ちたら枝を整え、翌春に1本ずつ植え分けます。" },
  ],
  related: [
    { href: "/momiji-uekae/", label: "モミジの植え替え", desc: "時期と根の扱い方" },
    { href: "/momiji-ha-kareru/", label: "もみじの葉が枯れる原因", desc: "枝枯れと葉の縁の枯れの違い" },
    { href: "/momiji-koyo-shinai/", label: "もみじが紅葉しない原因", desc: "気温・日当たり・肥料・虫" },
    { href: "/momiji-kaede-teire/", label: "もみじ・カエデの手入れ", desc: "庭植えの剪定と虫への備え" },
    { href: "/hachiue-uekae-jiki/", label: "鉢植えの植え替え時期", desc: "庭木14種類の早見表" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
