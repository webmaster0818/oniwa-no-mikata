import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/mint-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ミントの剪定｜芽先を摘んで枝を増やし、花が咲いたら花穂ごと切り戻す｜お庭のミカタ" },
  description: "ミントの剪定方法を解説します。育つ間は芽先を摘んで枝を増やし、花穂は出てきたら切り取ります。乾燥用に刈るときは、地面から数cm以上残して切ります。株分けの間隔と、地下茎で庭に広がるのを防ぐ植え方も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ミントの剪定",
    description: "ミントの切り方、収穫を兼ねた手入れ、株分け、庭での広がりの抑え方を、大学の資料をもとに整理した記事です。",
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
  slug: "mint-sentei",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "ミントの剪定｜芽先の摘み取り、花後の切り戻し、広がりを抑える株分け",
  breadcrumbLabel: "ミントの剪定",
  tagChips: ["ミント", "ハーブ", "芽先の摘み取り", "株分け", "地下茎"],
  ldHeadline: "ミントの剪定｜芽先の摘み取り、花後の切り戻し、広がりを抑える株分け",
  ldDescription: "ミントの切り方、収穫を兼ねた手入れ、株分け、庭での広がりの抑え方を、大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ミントは、<Hl>育っている間に芽先を摘み取る</Hl>と枝分かれし、柔らかい葉が増えます。アイオワ州立大学は、こまめな収穫が新しい芽を促すと説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-mint-home-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Mint in the Home Garden」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">花が咲いたら、<Hl>花穂を切り取って新しい葉を出させます</Hl>。ノースカロライナ州立大学は、スペアミントについて、花後に刈り込む方法を挙げています（出典：<a href="https://plants.ces.ncsu.edu/plants/mentha-spicata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Mentha spicata」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "普段は芽先を摘み、花が出たら切り、3〜4年ごとに株を分けます。",
  conclusionBody: (<><p className="mt-4">目的別の切り方をまとめました。</p>{table(["目的", "切る場所", "時期"], [["枝を増やす", "芽先を摘む", "育っている間"], ["葉の質を保つ", "出てきた花穂を切る", "花穂が見えたとき"], ["乾燥用に収穫する", "地面から数cm以上残し、葉も残して切る", "つぼみが出る直前〜出始め"], ["花後に整える", "花穂を刈り取る", "夏の終わり〜秋"], ["込み合いを直す", "株を分ける", "3〜4年ごと"]])}<p className="text-xs mt-2 text-gray-600">出典：芽先の摘み取り・収穫・株分けは<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-mint-home-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Mint in the Home Garden」</a>、花後の刈り込みは<a href="https://plants.ces.ncsu.edu/plants/mentha-spicata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Mentha spicata」</a>（いずれも2026年12月31日確認）。</p></>),
  basicsHeading: "ミントの性質",
  basicsIntro: <p>シソ科の多年草で、冬に地上部が枯れても春に芽を出します。種類が多く、広がり方にも差があります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "地下茎と茎の両方で広がる", desc: "地下茎が伸びるほか、茎が地面に触れた所からも根が出ます。" },
    { title: "高さは30〜60cm", desc: "スペアミントとペパーミントの目安です。アップルミントは60〜90cmになります。" },
    { title: "湿り気のある土を好む", desc: "乾いた土では育ちが悪くなります。暑さと乾燥が重なると、葉の縁が茶色くなります。" },
    { title: "スペアミントの和名", desc: "オランダハッカ、ミドリハッカとも呼ばれます。" },
  ],
  stepsHeading: "ミントを剪定する手順",
  stepsIntro: <p>鉢植えにも庭植えにも使える手順です。</p>,
  steps: [
    { title: "傷んだ葉を取り除く", desc: "斑点のある葉や枯れた葉を先に取り、株の中に風を通します。" },
    { title: "芽先を摘む", desc: "伸びた茎の先を摘みます。摘んだ若い葉は料理やお茶に使えます。" },
    { title: "花穂を切る", desc: "花を楽しまないなら、出てきたものから切ります。" },
    { title: "収穫で刈るときは葉を残す", desc: "根元から刈り切らず、芽を出すための葉を残します。" },
    { title: "水を与える", desc: "切った後は土を乾かさないようにします。鉢植えは回数を増やし、肥料もときどき与えます。" },
  ],
  ngHeading: "ミントの手入れで避けたいこと",
  ngs: [
    { title: "庭にそのまま植えること", desc: "地下茎で隣の花壇まで広がります。鉢や、仕切りのある場所に植えます。" },
    { title: "葉を残さず刈ること", desc: "芽を出す力が弱まります。収穫のときも葉をつけた茎を残します。" },
    { title: "込み合ったままにすること", desc: "風が通らないと、さび病や葉の斑点が出やすくなります。" },
    { title: "犬や猫が食べる場所に植えること", desc: "スペアミントは、犬・猫・馬に害のある植物とされています。人も大量に食べると、おう吐や下痢を起こすことがあります。" },
  ],
  proHeading: "広がりを抑える植え方と、増やし方",
  proParas: [
    <p key="0">すでに庭で広がっているときは、剪定だけでは止まりません。<Hl>地上を刈っても地下茎が残る</Hl>ためです。アイオワ州立大学は、鉢や区切った場所で育てるか、鉢を地面に埋めて縁を土より高く出す方法を勧めています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-mint-home-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Mint in the Home Garden」</a>）。茎が縁を越えて地面に触れると根づくので、垂れた茎は切ります。</p>,
    <p key="1">株分けは<Hl>3〜4年ごと</Hl>が目安です。株の勢いを保ち、込み合いと広がりを抑える働きがあります（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-mint-home-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Mint in the Home Garden」</a>）。切った茎は、水か湿らせた土に挿すと根が出やすく、親と同じ性質の株が増やせます。種から育てると香りに差が出ることがあります。</p>,
    <p key="2">この記事の時期は、米国の2つの大学の資料をもとにしています。日本では地域によって花の時期が前後するため、<Hl>花穂が見えたかどうか</Hl>で判断します。木になるハーブは切り方が異なります。<Link href="/rosemary-sentei/" className={A}>ローズマリーの剪定</Link>と<Link href="/lavender-sentei/" className={A}>ラベンダーの剪定</Link>もご覧ください。地面を覆う植物を選びたいときは<Link href="/groundcover-erabikata/" className={A}>グランドカバーの選び方</Link>が参考になります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/growing-mint-home-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Mint in the Home Garden」</a>（英語。米国アイオワ州の家庭の庭を対象とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/mentha-spicata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Mentha spicata」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=362" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「スペアミント」</a>（スペアミントの和名）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭に広がったミントの撤去を業者に相談する",
  ctaText: "広がっている範囲、残したい植物、薬剤を使ってよいかを伝えます。地下茎の扱い方を聞いたうえで、見積もりを比較してご検討ください。",
  faqHeading: "ミントの剪定でよくある質問",
  faqs: [
    { q: "ミントはどこを切ればよいですか？", a: "普段は茎の先の芽を摘みます。収穫で刈るときは、地面から数cm以上、葉も残して切ります。" },
    { q: "ミントの花は切ったほうがよいですか？", a: "葉を使うなら切ります。花穂を取ると、葉の質を保ちやすくなります。" },
    { q: "ミントを切り戻すとまた生えますか？", a: "葉を残して切れば、新しい芽が伸びます。" },
    { q: "ミントが庭に広がるのを防ぐには？", a: "鉢で育てます。庭に植えるなら、鉢ごと埋めて縁を地面より高く出します。" },
    { q: "ミントは挿し木で増やせますか？", a: "増やせます。茎を水か湿った土に挿すと、根が出やすい植物です。" },
  ],
  related: [
    { href: "/rosemary-sentei/", label: "ローズマリーの剪定", desc: "葉のある所で切る" },
    { href: "/lavender-sentei/", label: "ラベンダーの剪定", desc: "花後の切り戻し" },
    { href: "/groundcover-erabikata/", label: "グランドカバーの選び方", desc: "場所に合う植物の選び方" },
    { href: "/lamium-sodatekata/", label: "ラミウムの育て方", desc: "日陰を覆う多年草" },
    { href: "/shukkonso-ichinenso/", label: "宿根草と一年草の違い", desc: "手入れの周期の違い" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
