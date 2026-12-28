import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/shakuyaku-hachiue/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "芍薬の鉢植え｜直径40〜50cmの大鉢なら育つ、植え替えは3〜4年後が目安｜お庭のミカタ" },
  description: "芍薬（シャクヤク）の鉢植えの育て方を解説します。直径40〜50cm、深さ30〜40cmの大鉢を使い、芽は土の表面から2.5〜5cmの深さに植えます。水やり、肥料の時期、つぼみが咲かない原因を公的な園芸相談の回答をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "芍薬の鉢植え",
    description: "芍薬を鉢植えで育てるときの鉢の大きさ、植える深さ、水やりと肥料、植え替えの間隔、花が咲かない原因を公的な資料をもとに整理した記事です。",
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
  slug: "shakuyaku-hachiue",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "芍薬の鉢植えの育て方｜鉢の大きさ・植える深さ・肥料・花が咲かない原因",
  breadcrumbLabel: "芍薬の鉢植え",
  tagChips: ["芍薬", "シャクヤク", "鉢植え", "植え替え", "花が咲かない"],
  ldHeadline: "芍薬の鉢植えの育て方｜鉢の大きさ・植える深さ・肥料・花が咲かない原因",
  ldDescription: "芍薬を鉢植えで育てるときの鉢の大きさ、植える深さ、水やりと肥料、植え替えの間隔、花が咲かない原因を公的な資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">芍薬は、<Hl>直径40〜50cm、深さ30〜40cmの大鉢</Hl>であれば、ベランダでも育てられます。植え替えの目安は3〜4年後です（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050753.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（草花・PDF）</a>、2026年12月29日確認）。</p>
    <p className="mb-4">鉢植えで多い相談は、つぼみが付かない、付いても開かないというものです。新潟県都市緑花センターは、<Hl>夏の乾燥、肥料不足、日当たり不足</Hl>を大きな原因に挙げています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=320" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「シャクヤク」</a>、同日確認）。鉢は庭より乾きやすいため、夏の水やりがとくに大切です。</p>
  </>),
  conclusionTitle: "大きな鉢に浅く植え、夏に乾かさず、株分けを急ぎません。",
  conclusionBody: (<><p className="mt-4">鉢植えの管理を項目ごとにまとめました。</p>{table(["項目", "目安", "出典"], [["鉢の大きさ", "直径40〜50cm、深さ30〜40cm", "大和市"], ["植える深さ", "芽が土の表面から約2.5〜5cm下になる深さ", "アイオワ州立大学"], ["日当たり", "直射日光が1日6時間以上", "アイオワ州立大学"], ["水やり", "土の表面から約2.5〜5cmが乾いたら、鉢底から流れるまで", "アイオワ州立大学（鉢植え全般）"], ["肥料", "3月頃に1回。または10月頃に有機物・緩効性肥料", "大和市／新潟県都市緑花センター"], ["つぼみ", "1本の茎に、頂点の1個だけを残す", "大和市"], ["植え替え", "3〜4年たった頃", "大和市"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050753.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（草花・PDF）</a>、<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=320" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「シャクヤク」</a>、<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-peonies-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Peonies in Iowa」</a>、<a href="https://yardandgarden.extension.iastate.edu/how-to/care-plants-growing-containers" className={A} target="_blank" rel="noopener noreferrer">同「Care of Plants Growing in Containers」</a>（いずれも2026年12月29日確認）。アイオワ州立大学の資料は米国の気候を前提とし、インチの表記を約2.5cmで換算しました。</p></>),
  basicsHeading: "芍薬の鉢植えで先に決めておくこと",
  basicsIntro: <p>芍薬は、冬に地上の茎と葉が枯れ、春に土の中の芽から伸びる多年草です。植え場所を頻繁に変えずに育てるため、最初の鉢選びが何年も影響します。</p>,
  basicsLabel: "準備",
  basics: [
    { title: "鉢は最初から大きなものを使う", desc: "根が太く場所を取ります。土を入れると重くなるため、置き場所を決めてから植えます。" },
    { title: "植え付けは秋に行う", desc: "アイオワ州立大学は、芍薬の移植と株分けに最もよい時期を9月としています。日本では暑さが落ち着いてからを目安にします。" },
    { title: "深植えにしない", desc: "芽の上の土が約5cmを超えると、花付きが悪くなることが多いとされています。鉢で売られている苗は、元の深さに合わせます。" },
    { title: "風の通る場所に置く", desc: "日当たりに加えて風通しも確保すると、葉の病気を防ぎやすくなります。" },
  ],
  stepsHeading: "芍薬を鉢で育てる1年の手順",
  stepsIntro: <p>植え付けから、翌年に花を咲かせるまでの流れです。</p>,
  steps: [
    { title: "秋に大鉢へ植える", desc: "水はけのよい土を使い、芽の深さを確かめながら植えます。植えた後は、鉢底から流れるまで水を与えます。" },
    { title: "春に芽が出たら肥料を与える", desc: "大和市の園芸相談は、3月頃に1回、バラ用の肥料がよいと回答しています。芽や株元に触れると傷むため、離れた位置に置きます。" },
    { title: "つぼみを1個に絞る", desc: "茎の頂点にあるつぼみだけを残します。植えた最初の春は、つぼみを取って根と葉を育てる方法もあります。" },
    { title: "つぼみから開花まで水を切らさない", desc: "この時期に乾くと、つぼみが大きくならず開かないことがあります。" },
    { title: "咲き終わった花を切り取る", desc: "実を付けさせないほうが、翌年に使う養分を根に蓄えられます。" },
    { title: "夏の乾燥を防ぐ", desc: "土の表面を敷きわらなどで覆うと乾きにくくなります。暑い時期は毎日、土の湿り具合を確かめます。" },
    { title: "枯れ始めてから地際で刈る", desc: "新潟県都市緑花センターは、株全体が黄ばんで枯れ込みが始まるまで、緑の葉は切らないよう回答しています。" },
  ],
  ngHeading: "芍薬の鉢植えで花を減らす管理",
  ngs: [
    { title: "小さく株分けすること", desc: "新潟県都市緑花センターは、3〜5芽くらいを付けて分けるよう回答しています。4年くらいは分けないほうがよいとも説明しています。" },
    { title: "花が終わってすぐ葉を刈ること", desc: "葉は、翌年の花に使う養分を作ります。緑のうちは残します。" },
    { title: "窒素の多い肥料を与えること", desc: "葉ばかりが茂り、花が付きにくくなります。鉢植え全般に共通する注意です。" },
    { title: "線虫の疑いがある土を使い回すこと", desc: "つぼみが付いても開かない状態が続くときは、線虫の被害も考えられます。同センターは、駆除が難しいため新しい株を入手するよう勧めています。" },
  ],
  proHeading: "つぼみが咲かないときの見分け方",
  proParas: [
    <p key="0">まず、夏に乾かしていないか、肥料を与えているか、日が6時間以上当たるかを確かめます。3つとも問題がなく、葉も元気なのに開かない年が続く場合は、線虫を疑います。つぼみが褐色になって腐るときは、灰色かび病の可能性があります。症状は<Link href="/haiiro-kabibyo/" className={A}>灰色かび病</Link>で説明しています。</p>,
    <p key="1">肥料の時期は、大和市が3月頃、新潟県都市緑花センターが秋と、回答が分かれています。咲かない株には秋の施肥を足し、翌年の花付きで判断するとよいでしょう。</p>,
    <p key="2">同じボタン科の牡丹は、冬も幹が残る木で、切り方が異なります。<Link href="/botan-sentei/" className={A}>牡丹の剪定</Link>と取り違えないようにしてください。鉢から庭へ移す場合の注意は<Link href="/hachiue-jiue-uekae/" className={A}>鉢植えから地植えへの植え替え</Link>にまとめています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050753.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（草花・PDF）</a> 番号46〜48</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=320" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「シャクヤク」</a>（質問ごとに受付時期を記載）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/growing-peonies-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Peonies in Iowa」</a>（英語・2023年4月更新）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/transplanting-and-dividing-peonies" className={A} target="_blank" rel="noopener noreferrer">同「Transplanting and Dividing Peonies」</a>（英語）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/care-plants-growing-containers" className={A} target="_blank" rel="noopener noreferrer">同「Care of Plants Growing in Containers」</a>（英語・2024年6月更新）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭や鉢の植え替えを業者に相談する",
  ctaText: "大鉢は土を含めると重く、一人で動かすと腰を痛めるおそれがあります。鉢の大きさと数、置き場所までの段差を伝え、庭の手入れと合わせた見積もりを比較してご検討ください。",
  faqHeading: "芍薬の鉢植えでよくある質問",
  faqs: [
    { q: "芍薬は鉢植えで育てられますか？", a: "育てられます。大和市の園芸相談は、直径40〜50cm、深さ30〜40cmの大鉢であればできると回答しています。" },
    { q: "芍薬の鉢植えは何年で植え替えますか？", a: "3〜4年たった頃が目安です。株分けは、4年くらいは行わないほうがよいとされています。" },
    { q: "芍薬のつぼみが開かないのはなぜですか？", a: "夏の乾燥、肥料不足、日当たり不足が主な原因です。条件がそろっても開かない場合は、線虫の被害が考えられます。" },
    { q: "植えた年に咲かないのは失敗ですか？", a: "失敗とは限りません。最初の春は咲かないことがあり、3〜4年目にかけて花が増えるとされています。" },
    { q: "花が終わった芍薬はいつ切りますか？", a: "花は咲き終わったら早めに切り取ります。茎と葉は、株全体が黄ばんで枯れ始めてから地際で刈ります。" },
  ],
  related: [
    { href: "/botan-sentei/", label: "牡丹の剪定", desc: "花後の摘み取りと冬の剪定" },
    { href: "/hachiue-uekae-jiki/", label: "鉢植えの植え替え時期", desc: "庭木14種類の早見表と根詰まりのサイン" },
    { href: "/hachiue-jiue-uekae/", label: "鉢植えから地植えへの植え替え", desc: "庭に下ろす前の確認事項" },
    { href: "/haiiro-kabibyo/", label: "灰色かび病", desc: "つぼみや花が腐る病気の対策" },
    { href: "/kaboku-kaika-teire/", label: "花木の開花を良くする手入れ", desc: "花が咲かない原因と剪定" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
