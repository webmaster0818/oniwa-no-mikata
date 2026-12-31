import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/mominoki-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "もみの木の剪定｜枯れ枝を取る程度にとどめ、下枝は冬の終わりに切る｜お庭のミカタ" },
  description: "庭に植えたもみの木の剪定を解説します。もみの木は剪定で形を作る木ではなく、枯れ枝を取る程度が基本です。下枝を切る時期、枝を密にする春の切り方、庭に植えるときに必要な広さも説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "もみの木の剪定",
    description: "もみの木（モミ）の剪定時期、切る位置、庭での大きさの考え方を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "mominoki-sentei",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "もみの木の剪定｜切ってよい枝と時期、庭に植える前に確かめたい大きさ",
  breadcrumbLabel: "もみの木の剪定",
  tagChips: ["もみの木", "モミ", "針葉樹", "冬の終わり", "大きくなる木"],
  ldHeadline: "もみの木の剪定｜切ってよい枝と時期、庭に植える前に確かめたい大きさ",
  ldDescription: "もみの木（モミ）の剪定時期、切る位置、庭での大きさの考え方を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">もみの木は、<Hl>枯れた枝や折れた枝を取る程度</Hl>の剪定で足ります。アイオワ州立大学は、モミやトウヒなどの針葉樹はほとんど剪定が要らないとし、不要な下枝は<Hl>冬の終わり</Hl>に切るよう説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">剪定で小さく保つ使い方には向きません。新潟県都市緑花センターは、3〜4mの空間に植えたいという相談に、<Hl>本来大きくなる木で、剪定で樹形を作るものでもないため、一般の庭には向かない</Hl>と回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=654" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「モミ」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "枯れ枝はいつでも、下枝は冬の終わりに切ります。小さく保つための強い剪定はしません。",
  conclusionBody: (<><p className="mt-4">切る枝ごとの時期をまとめました。</p>{table(["切る枝", "時期", "切り方"], [["枯れた枝・折れた枝・病気の枝", "一年中", "見つけたときに取り除く"], ["不要な下枝", "冬の終わり", "必要な枝だけを切る"], ["枝を密にしたいとき", "早春", "新しい枝を、横向きの芽か枝のすぐ上で切る"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>（2026年12月31日確認）。冬の寒さが厳しいアイオワ州の目安です。</p></>),
  basicsHeading: "もみの木の性質",
  basicsIntro: <p>日本の中部から南部の山地に自生する、マツ科の常緑針葉樹です。円すい形に育ちます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "植えた場合でも12〜21m", desc: "自生地では45mほどになることもあります。枝の幅は9〜12mです。" },
    { title: "伸びる速さは遅い", desc: "植えた直後は小さくても、年数がたつと大きくなります。" },
    { title: "新しい枝に横向きの芽がある", desc: "マツと違い、横の芽の上で切ると枝を増やせます。" },
    { title: "やや酸性の湿った土を好む", desc: "日なたで、水はけがよく、乾きすぎない場所が向きます。" },
  ],
  stepsHeading: "もみの木を剪定する手順",
  stepsIntro: <p>冬の終わりから早春に行う手順です。</p>,
  steps: [
    { title: "枯れた枝を探す", desc: "葉のない枝、折れた枝、病気の枝を先に見つけます。" },
    { title: "届く範囲だけを切る", desc: "高い位置の枝は、自分で切らずに業者へ頼みます。" },
    { title: "不要な下枝を切る", desc: "通行や草取りの邪魔になる枝だけを選びます。" },
    { title: "飛び出した新しい枝を整える", desc: "早春に、横向きの芽か枝のすぐ上で切ります。" },
    { title: "全体の円すい形を確かめる", desc: "離れて見て、形が崩れる前にやめます。" },
  ],
  ngHeading: "もみの木の剪定で避けたいこと",
  ngs: [
    { title: "小さく保つ目的で強く切ること", desc: "剪定で樹形を作る木ではないとされています。" },
    { title: "狭い庭に植えること", desc: "3〜4mの空間では足りないと回答されています。" },
    { title: "マツと同じ切り方をすること", desc: "マツは新芽を摘んで伸びを抑えますが、もみの木は横向きの芽の上で切ります。" },
    { title: "高い枝をはしごで切ること", desc: "転落の危険があります。樹高のある木は業者に頼みます。" },
  ],
  proHeading: "庭で大きくなりすぎたときの考え方",
  proParas: [
    <p key="0">もみの木は、クリスマスツリーのほか、広い庭の目隠しや盆栽にも使われます（出典：<a href="https://plants.ces.ncsu.edu/plants/abies-firma/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Abies firma」</a>）。<Hl>鉢植えのツリーを庭に下ろす前に</Hl>、将来の高さと枝の幅が収まるかを確かめます。建物や電線の近くには植えません。</p>,
    <p key="1">枝先が枯れてきたら、病気と虫も疑います。ノースカロライナ州立大学は、枝枯れ、根腐れ、葉のさび病のほか、アブラムシ、ハダニ、カイガラムシ、ミノムシの仲間を挙げています。いずれも深刻なものはないとされています（出典：<a href="https://plants.ces.ncsu.edu/plants/abies-firma/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Abies firma」</a>）。</p>,
    <p key="2">高さを抑える方法で迷うときは、剪定で済むか、伐採したほうがよいかを業者に見てもらいます。高い木の危険は<Link href="/takagi-sentei-kiken/" className={A}>高い木の剪定を自分で行う危険性</Link>で説明しています。小さめの針葉樹を選びたいときは、<Link href="/conifer-teire/" className={A}>コニファーの剪定・手入れ</Link>もご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=654" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「モミ」</a></li>
        <li><a href="https://plants.ces.ncsu.edu/plants/abies-firma/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Abies firma」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったもみの木の剪定・伐採を業者に相談する",
  ctaText: "樹高、幹の太さ、建物や電線との距離を伝えます。剪定で済むか、伐採になるかを聞いたうえで、見積もりを比較してご検討ください。",
  faqHeading: "もみの木の剪定でよくある質問",
  faqs: [
    { q: "もみの木の剪定はいつですか？", a: "不要な下枝は冬の終わりに切ります。枯れた枝や折れた枝は、いつ取ってもかまいません。" },
    { q: "もみの木は剪定で小さく保てますか？", a: "向きません。本来大きくなる木で、剪定で樹形を作るものではないと回答されています。" },
    { q: "もみの木を庭に植えるには、どのくらいの広さが必要ですか？", a: "3〜4mでは足りません。植えた場合でも高さ12〜21m、枝の幅9〜12mになるとされています。" },
    { q: "もみの木の枝を増やすにはどうしますか？", a: "早春に、新しい枝を横向きの芽か枝のすぐ上で切ります。" },
    { q: "もみの木に出やすい病気は何ですか？", a: "枝枯れ、根腐れ、葉のさび病などが挙げられています。深刻なものはないとされています。" },
  ],
  related: [
    { href: "/conifer-teire/", label: "コニファーの剪定・手入れ", desc: "茶色く枯れ込む原因" },
    { href: "/himarayasugi-sentei/", label: "ヒマラヤスギの剪定", desc: "早めに枝を整える" },
    { href: "/goldcrest-sentei/", label: "ゴールドクレストの剪定", desc: "春に切る位置" },
    { href: "/hiba-sentei/", label: "ヒバの剪定", desc: "青い葉を残して切る" },
    { href: "/takagi-sentei-kiken/", label: "高い木の剪定の危険性", desc: "業者に頼む目安" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
