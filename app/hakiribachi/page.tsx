import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/hakiribachi/";
const A = "text-[#2D7F3E] underline";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515";
const HRO = "https://www.hro.or.jp/forest/research/fri/database/zukanf/00top/bara.html";
const KYOTO = "https://www.city.kyoto.lg.jp/hokenfukushi/cmsfiles/contents/0000064/64979/HP005.pdf";
const TOBUNKEN = "https://www.tobunken.go.jp/ccr/pest-search/species/Hymenoptera-ant-bee/hime_hakiri_bachi/hime_hakiri_bachi.html";

export const metadata: Metadata = {
  title: {
    absolute: "ハキリバチとは｜バラの葉を縁から丸く切り取り、巣の材料にするハチ。鉢の移動と網で葉を守る｜お庭のミカタ",
  },
  description:
    "葉が直径1cmほどに丸く切り取られる原因となるハキリバチについて、巣の作り方、スズメバチとの暮らし方の違い、バラを守る方法、壁や柱の穴に巣を作られたときの対処を、北海道立総合研究機構・京都市・東京文化財研究所などの資料をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ハキリバチとは",
    description: "葉を食べるのではなく、丸く切り取って巣に運ぶハチです。幼虫やふんが見当たらないことが見分ける手がかりになります。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const SIGN: string[][] = [
  ["ハキリバチ類", "縁から丸く切り取られる（直径約1cm）", "葉の上に虫が残らない", "春〜夏"],
  ["アカスジチュウレンジ", "葉の全体が食べられる", "幼虫が集団でつく。最大約20mm", "春〜秋"],
  ["マメコガネ", "葉が食べられる", "体長9〜10mmの甲虫", "6〜8月"],
  ["ヒメコガネ", "葉が食べられる", "体長約15mm。緑・紫・銅色などに輝く", "6〜8月"],
];

const KIND: string[][] = [
  ["ヒメハキリバチ", "切り取った葉", "7〜8mmほどの細い穴や狭い隙間", "全長1cm前後。黒色で、腹の節に白い毛が密生"],
  ["オオハキリバチ", "集めた泥や樹脂", "筒状の空間。コンクリートの外壁の穴の例がある", "胸などにくすんだ黄色の毛が密生"],
];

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
  slug: "hakiribachi",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "ハキリバチとは｜バラの葉を縁から丸く切り取り、巣の材料にするハチ",
  breadcrumbLabel: "ハキリバチ",
  tagChips: ["ハキリバチ", "バラの害虫", "葉が丸く切れる", "ハチの巣", "庭の虫"],
  ldHeadline: "ハキリバチとは｜バラの葉を縁から丸く切り取り、巣の材料にするハチ",
  ldDescription: "ハキリバチの食害に似た切り跡の見分け方と、バラを守る方法、巣への対処を公的機関などの資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        バラの葉の縁が、型で抜いたように丸く切れていれば、ハキリバチの仲間の可能性があります。北海道立総合研究機構の林業試験場は、<Hl>葉が縁から円く切り取られ、直径は約1cm、発生は春から夏</Hl>としています（出典：<a href={HRO} className={A} target="_blank" rel="noopener noreferrer">道総研 林業試験場 バラの害虫</a>、2026年12月16日確認）。
      </p>
      <p>
        ハチは葉を食べているのではなく、幼虫の部屋を作る材料として運び出しています。京都市の資料によると、葉を丸や楕円に切り取って巣の材料にする種類がいることが、「葉切蜂」という名前の由来です（出典：<a href={KYOTO} className={A} target="_blank" rel="noopener noreferrer">京都市 オオハキリバチ（PDF）</a>、2026年12月16日確認）。
      </p>
    </>
  ),
  conclusionTitle: "葉に幼虫もふんも見当たらず、丸い切り跡だけが増える場合はハキリバチを疑います。鉢植えは場所を移し、動かせない株は網で覆うと、薬剤を使わずに葉を守れます。",
  conclusionBody: (
    <>
      <p className="mt-4">バラの葉が減る主な虫を、跡と時期で比べました。</p>
      {table(["虫", "葉の跡", "見つかるもの", "時期"], SIGN)}
      <p className="text-xs mt-2 text-gray-600">出典：道総研 林業試験場 バラの害虫（2026年12月16日確認）。時期は北海道の資料に基づくため、暖かい地域では前後します。「葉の上に虫が残らない」は、切った葉を巣へ運ぶ習性から当サイトで補いました。</p>
    </>
  ),
  basicsHeading: "ハキリバチの巣の作り方と種類",
  basicsIntro: (
    <>
      <p>同じハキリバチの仲間でも、葉を使わない種類がいます。資料で確認できた2種を比べました。</p>
      {table(["種類", "巣の材料", "巣を作る場所", "見た目"], KIND)}
      <p className="text-xs mt-2 text-gray-600">
        出典：<a href={TOBUNKEN} className={A} target="_blank" rel="noopener noreferrer">東京文化財研究所 ヒメハキリバチ</a>、京都市 オオハキリバチ（いずれも2026年12月16日確認）
      </p>
    </>
  ),
  basicsLabel: "習性",
  basics: [
    {
      title: "葉で部屋を作り、花粉の団子に卵を産む",
      desc: "ヒメハキリバチは、運んだ葉で部屋を作り、花粉を丸めた団子に卵を産み付けます。団子は、ふ化した幼虫の餌になります。",
    },
    {
      title: "雌が1匹で巣を作る",
      desc: "京都市のオオハキリバチの解説では、巣作りは1匹の雌だけで行い、雄は幼虫の世話に参加しません。多数の働きバチが巣に集まるハチとは、暮らし方が異なります。",
    },
    {
      title: "複数で飛んでいても雄の場合がある",
      desc: "京都市が外壁の穴の周りで採集した3匹は、すべて雄でした。雄には人を刺す針がありません。ただし、飛んでいる姿だけで雌雄や種類を見分けることは困難です。",
    },
    {
      title: "もとからある穴を使う",
      desc: "ヒメハキリバチは、細い穴や狭い隙間を巣に利用します。東京文化財研究所は、木材に穴をあける可能性も示唆されているとしています。",
    },
  ],
  stepsHeading: "バラの葉を守る手順",
  stepsIntro: (
    <p>
      新潟県都市緑花センターは、鉢植えのバラとレンギョウの葉が丸く切られるという相談に、薬剤を使わない方法を回答しています（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">植物Q&A バラ</a>、2026年12月16日確認）。
    </p>
  ),
  steps: [
    {
      title: "葉の裏まで見て、幼虫の有無を確かめる",
      desc: "チュウレンジハバチであれば、葉に幼虫が見つかるはずです。幼虫がいる場合は、ハキリバチとは別の対処が必要です。",
    },
    {
      title: "鉢植えは虫が飛んで来ない場所へ移す",
      desc: "同センターが最初に挙げている方法です。切り跡が増えなくなれば、しばらくその場所で管理します。",
    },
    {
      title: "動かせない株は網で覆う",
      desc: "庭植えの株は、虫よけの網を株全体にかけます。裾が開いていると入り込むため、地面との間をふさぎます。花が咲く株では、観賞の時期に合わせて外します。",
    },
    {
      title: "近くの穴や隙間を調べる",
      desc: "葉をくわえたハチが同じ場所へ通っていれば、近くに巣があります。竹筒の切り口、木部の穴、壁の隙間などを離れた所から確かめます。",
    },
    {
      title: "使い終わった巣穴を詰め物でふさぐ",
      desc: "東京文化財研究所は、巣穴が再利用されるため、詰め物で封じる方法を示しています。ハチが出入りしている間は手を出さず、姿が見えなくなってから作業します。",
    },
  ],
  ngHeading: "ハキリバチへの対応で避けたいこと",
  ngs: [
    {
      title: "種類が分からないまま巣穴に手を近づけることは避けます",
      desc: "穴に出入りするハチには、ミツバチやスズメバチの仲間もいます。多数が続けて出入りしている場合は、近づかずに自治体の窓口や業者へ相談します。",
    },
    {
      title: "切られた葉をすべて取り除くことは避けます",
      desc: "丸く欠けていても、残った緑の部分は働きます。病気の斑点が出ていない葉は、そのまま残して構いません。",
    },
    {
      title: "薬剤を確認せずに散布することは避けます",
      desc: "新潟県都市緑花センターには、バラハキリバチに殺虫剤の散布を挙げた回答もあります。使う場合は、製品ラベルの対象植物と害虫名を確かめ、記載どおりに使用します。",
    },
  ],
  proHeading: "業者や自治体に相談する目安",
  proParas: [
    <p key="1">
      葉が数枚切られた程度であれば、急いで駆除する必要はありません。一方、玄関や通路のそばの穴にハチが通い続けている場合や、ハチの種類が分からない場合は、自分で巣を探さずに相談してください。庭木の中に巣を見つけたときの確認方法は、<Link href="/niwaki-hachinosu/" className={A}>庭木に蜂の巣ができたときの対処</Link>で説明しています。
    </p>,
    <p key="2">
      京都市の事例では、倉庫の穴から出入りするハチの駆除を求められた保健所が現地を調べ、採集した個体からオオハキリバチと判断しました。電話で聞き取った内容だけでは、種類を特定できなかったとされています。相談する際は、離れた所から撮った写真と、出入りする数・時間帯を伝えると状況を説明しやすくなります。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={HRO} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 バラの害虫</a></li>
        <li><a href={KYOTO} className={A} target="_blank" rel="noopener noreferrer">京都市 衛生動物の相談事例 オオハキリバチ（PDF）</a></li>
        <li><a href={TOBUNKEN} className={A} target="_blank" rel="noopener noreferrer">東京文化財研究所 文化財害虫検索 ヒメハキリバチ</a></li>
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A バラ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭木やバラの害虫対策を業者に相談する",
  ctaText: "原因の虫が分からない場合や、株数が多く網をかけられない場合は、庭の手入れに対応する業者を比較して相談できます。",
  faqHeading: "ハキリバチでよくある質問",
  faqs: [
    {
      q: "ハキリバチは葉を食べるのですか？",
      a: "食べるためではなく、巣の材料として切り取ります。幼虫の餌は、雌が集めた花粉です。",
    },
    {
      q: "ハキリバチは刺しますか？",
      a: "雄には人を刺す針がありません。雌と見分けるのは難しいため、素手でつかんだり巣穴をふさいだりして刺激しないようにします。",
    },
    {
      q: "バラ以外の葉も切られますか？",
      a: "切られます。新潟県都市緑花センターには、バラとレンギョウの葉が丸く切り取られた相談が寄せられています。",
    },
    {
      q: "葉を切られるとバラは枯れますか？",
      a: "今回確認した資料に、株が枯れるという記載はありません。葉の多くを失った小さな株は、網をかけて新しい葉を守ります。",
    },
    {
      q: "巣は毎年同じ場所にできますか？",
      a: "東京文化財研究所は、ヒメハキリバチは巣穴を再利用するとしています。使われなくなった穴は、詰め物でふさいでおきます。",
    },
  ],
  related: [
    { href: "/churenji-habachi/", label: "チュウレンジハバチ", desc: "幼虫が群れでバラの葉を食べる" },
    { href: "/niwaki-ha-ana/", label: "庭木の葉に穴があく", desc: "食べ跡から原因の虫を見分ける" },
    { href: "/bara-teire-kihon/", label: "庭のバラの手入れの基本", desc: "剪定と病害虫の予防" },
    { href: "/niwaki-hachinosu/", label: "庭木に蜂の巣ができたとき", desc: "剪定前の確認と安全な対応" },
    { href: "/bara-kokuseibyo/", label: "バラの黒星病", desc: "葉の黒い斑点と落葉" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
