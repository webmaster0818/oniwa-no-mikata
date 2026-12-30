import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/momiji-koyo-shinai/";
const A = "text-[#2D7F3E] underline";
const MOMIJI = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=655";
const KUMA = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const CHUBU = "https://chubu.env.go.jp/blog/2009/10/859.html";
const KOYO = "https://www.maff.go.jp/j/pr/aff/1910/spe1_06.html";

export const metadata: Metadata = {
  title: { absolute: "もみじが紅葉しない原因｜気温・日当たり・肥料・虫の4つを確認。早く色づいて落ちるときは要注意｜お庭のミカタ" },
  description: "庭のもみじが紅葉しない、色がきれいにならない原因を解説します。赤い色素ができる気温と光の条件、肥料の与えすぎ、カミキリムシの被害で早く色づく場合の見分け方を、公的資料をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "もみじが紅葉しない原因",
    description: "庭のもみじが紅葉しない原因を、色素ができる条件、肥料、虫の被害に分けて公的資料をもとに解説した記事です。",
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
  slug: "momiji-koyo-shinai",
  published: "2026-12-24",
  updatedLabel: "2026年12月24日",
  h1: "もみじが紅葉しない原因｜気温・日当たり・肥料・虫の被害の見分け方",
  breadcrumbLabel: "もみじが紅葉しない原因",
  tagChips: ["もみじ", "紅葉しない", "カエデ", "日当たり", "カミキリムシ"],
  ldHeadline: "もみじが紅葉しない原因｜気温・日当たり・肥料・虫の被害の見分け方",
  ldDescription: "庭のもみじが紅葉しない原因を、色素ができる条件、肥料、虫の被害に分けて公的資料をもとに解説した記事です。",
  lead: (<>
    <p className="mb-4">庭のもみじが紅葉しない主な原因は、<Hl>秋に十分冷え込まないこと、光や水分の不足、肥料の与えすぎ</Hl>です。環境省中部環境局は、赤い色素ができるには8℃以下の低温と十分な光が必要とされていると紹介しています（出典：<a href={CHUBU} className={A} target="_blank" rel="noopener noreferrer">環境省中部環境局 アクティブ・レンジャー日記「紅葉のメカニズム」</a>、2026年12月24日確認）。</p>
    <p className="mb-4">一方、周りの木より早く色づいて葉が落ちる場合は、紅葉ではなく木の不調かもしれません。新潟県都市緑花センターは、紅葉の時期の前に色が付いて落ちるもみじについて、カミキリムシの被害と回答しています（出典：<a href={MOMIJI} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「モミジ」</a>、2026年12月24日確認）。</p>
  </>),
  conclusionTitle: "緑のまま落ちるのか、茶色くなるのか、早く色づくのかを見分けてから対処します。",
  conclusionBody: (<><p className="mt-4">葉の様子から、考えられる原因と確認する点を整理しました。</p>{table(["葉の様子", "考えられる原因", "確認すること"], [["緑色のまま、または色が薄い", "秋の気温が高い、昼と夜の温度差が小さい", "建物の壁や室外機の近くなど、熱がこもる場所ではないか"], ["葉は茂っているが、赤くならない", "肥料の与えすぎ", "春から秋に与えた肥料の回数と量"], ["日陰の部分だけ色が悪い", "夏の光の不足", "建物や周囲の木の陰になっていないか"], ["色づく前に茶色く縮れる", "乾燥などで葉が傷んだ", "夏から秋の水切れや、強い西日"], ["周囲より早く色づいて落ちる", "カミキリムシの幼虫などによる木の衰え", "幹の穴、木くず、樹皮のはがれ"], ["赤ではなく黄色になる", "種類の性質", "イタヤカエデなど、もともと黄色くなる種類ではないか"]])}<p className="text-xs mt-2 text-gray-600"><a href={CHUBU} className={A} target="_blank" rel="noopener noreferrer">環境省中部環境局の解説</a>と<a href={MOMIJI} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センターの回答</a>をもとに、当サイトで葉の様子ごとに整理しました（2026年12月24日確認）。熱がこもる場所の例、日陰の部分との比較、茶色く縮れる場合の見方は、当サイトが資料の条件を庭に当てはめたものです。</p></>),
  basicsHeading: "もみじが赤くなる仕組みと必要な条件",
  basicsIntro: <p>緑色の色素が分解されることと、赤い色素が新しく作られることの両方がそろって、葉が赤く見えます。</p>,
  basicsLabel: "条件",
  basics: [
    { title: "昼と夜の気温差", desc: "環境省中部環境局は、気温差が大きいと緑色の色素（クロロフィル）の分解が進むと説明しています。新潟県都市緑花センターも、紅葉が思わしくない相談に、温度差が大切だと回答しています。" },
    { title: "夏の十分な光", desc: "赤い色素のアントシアンは、夏の間に作られた糖分をもとにできます。夏に葉を傷めず、光を受けさせることが秋の色につながります。" },
    { title: "適度な湿度", desc: "環境省中部環境局は、葉が枯れてしまわないための条件として挙げています。土の乾きすぎにも注意します。熊本市の樹種表では、もみじ類は土の湿り気が「中」から「湿」の木とされています。" },
    { title: "肥料を控えた管理", desc: "新潟県都市緑花センターは、野村もみじが秋になってもきれいに紅葉しないという相談に、栄養がよすぎると起こりやすいため、肥料を控えるよう回答しています。" },
  ],
  stepsHeading: "来年の紅葉に向けた1年の手入れ",
  stepsIntro: <p>紅葉の時期になってからできる対策は限られます。冬から夏の手入れを見直します。</p>,
  steps: [
    { title: "冬：枝の混み合いを整理する", desc: "葉の内側まで光が届くようにします。もみじは樹液が早く動き出すため、新潟県都市緑花センターは、大枝の剪定を2月初め頃までに済ませるよう勧めています。" },
    { title: "春：肥料を与える前に枝の伸びを見る", desc: "葉がよく茂り、枝が勢いよく伸びている木には、肥料を控えます。" },
    { title: "6〜8月：幹を観察する", desc: "カミキリムシが産卵する時期です。地面から1.5mほどの高さまでを中心に、樹皮の傷や木くずがないかを確かめます。" },
    { title: "夏：水切れと葉の傷みを防ぐ", desc: "乾燥が続くときは株元に水を与えます。葉を傷めずに秋を迎えることが、色づきの前提になります。" },
    { title: "秋：色づきを記録する", desc: "色の悪い枝の位置、日当たり、気温を写真と一緒に残すと、翌年に原因を絞りやすくなります。" },
  ],
  ngHeading: "もみじの色を良くしようとして避けたいこと",
  ngs: [
    { title: "色が悪いからと肥料を増やすこと", desc: "栄養のよすぎる状態は、紅葉しない原因の一つです。木が弱っている場合も、先に幹と根元の状態を確認します。" },
    { title: "夏や秋に枝を強く切ること", desc: "光を入れる目的でも、大枝の剪定は避けます。もみじは切り口から枯れ込みやすく、熊本市の樹種表でも剪定に弱い木とされ、時期は11〜12月とされています。" },
    { title: "早い紅葉を放置すること", desc: "一部の枝だけが早く色づく場合は、虫や病気で水の通り道が傷んでいる可能性があります。幹に穴がないか、早めに確認します。" },
  ],
  proHeading: "カミキリムシの被害が疑われるときの対処",
  proParas: [
    <p key="0">幹に穴があり、木くずのような虫のふんが出ていれば、カミキリムシの幼虫が中にいる可能性があります。新潟県都市緑花センターは、ふんを取り除いてから、穴に殺虫剤を噴射する方法を挙げています。薬剤は、製品ラベルの対象に「もみじ」「かえで」や樹木類が含まれるものを選びます。穴の見分け方は<Link href="/niwaki-kikuzu-ana/" className={A}>庭木の幹の木くず・穴の原因</Link>で解説しています。</p>,
    <p key="1">幹の周囲を一周するように樹皮がはがれた木や、大きな枝が次々に枯れる木は、業者や樹木医への相談を検討します。冬の枝の切り方は<Link href="/momiji-kaede-teire/" className={A}>モミジ・カエデの手入れ</Link>をご覧ください。なお、農林水産省は、紅葉の見ごろを「カエデ類の木の大部分の葉の色が紅色に変わった状態」と説明しています（出典：<a href={KOYO} className={A} target="_blank" rel="noopener noreferrer">農林水産省 aff 2019年10月号「紅葉を楽しもう」</a>、2026年12月24日確認）。地域の見ごろより前であれば、しばらく様子を見てください。</p>,

    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月24日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={CHUBU} className={A} target="_blank" rel="noopener noreferrer">環境省中部環境局 アクティブ・レンジャー日記「紅葉のメカニズム」（2009年10月20日）</a></li>
        <li><a href={MOMIJI} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「モミジ」</a></li>
        <li><a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」（PDF）巻末の樹種表</a></li>
        <li><a href={KOYO} className={A} target="_blank" rel="noopener noreferrer">農林水産省 aff 2019年10月号「紅葉を楽しもう」</a></li>

      </ul>
    </div>,
  ],
  ctaHeading: "もみじの剪定や虫の被害を業者に相談する",
  ctaText: "葉の色が変わった時期、幹の穴や木くずの有無、日当たりを写真とともに伝え、診断と作業の見積もりを比較してご検討ください。",
  faqHeading: "もみじの紅葉でよくある質問",
  faqs: [
    { q: "もみじが緑のまま落葉するのはなぜですか？", a: "秋の冷え込みや光が足りず、赤い色素が十分に作られなかったことが考えられます。環境省中部環境局は、色素ができる条件として、8℃以下の低温と十分な光を挙げています。" },
    { q: "もみじが9月に赤くなりました。早い紅葉ですか？", a: "木の不調の可能性があります。紅葉の時期の前に色づいて落ちるという相談では、カミキリムシの被害と回答されています。幹に穴や木くずがないか確認してください。" },
    { q: "もみじに肥料は必要ですか？", a: "よく茂っている木では控えます。新潟県都市緑花センターは、野村もみじが紅葉しない原因として、栄養がよすぎることを挙げています。" },
    { q: "鉢植えのもみじが紅葉しません。", a: "基本の条件は庭植えと同じです。鉢は動かせるため、熱のこもる壁際を避け、夜に気温が下がる屋外に置きます。水切れで葉を傷めないことも大切です。" },
  ],
  related: [
    { href: "/momiji-hachiue/", label: "もみじの鉢植え", desc: "水やりの目安、剪定の時期、冬の根の守り方" },
    { href: "/momiji-ha-kareru/", label: "もみじの葉が枯れる原因", desc: "枝枯れと葉の縁の傷みの見分け方" },
    { href: "/momiji-kaede-teire/", label: "モミジ・カエデの手入れ", desc: "強い剪定を避ける理由" },
    { href: "/niwaki-kikuzu-ana/", label: "庭木の幹の木くず・穴の原因", desc: "穴の大きさと虫の見分け方" },
    { href: "/momiji-uekae/", label: "モミジの植え替え", desc: "時期と根の扱い" },
    { href: "/niwaki-ha-ochiru/", label: "庭木の葉が季節外れに落ちる原因", desc: "水切れ・病気・虫の確認" },
    { href: "/kohauchiwakaede-sodatekata/", label: "コハウチワカエデの育て方", desc: "湿りぎみの土を好むカエデ" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
