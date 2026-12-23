import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/sotetsu-sodatekata/";
const A = "text-[#2D7F3E] underline";
const KAGA = "https://www.pref.kagoshima.jp/ad09/documents/113252_20240502140041-1.pdf";
const KAGP = "https://www.pref.kagoshima.jp/ad07/sangyo-rodo/rinsui/shinrin/hogo/cycas_kaigaramusi2506.html";
const KAGL = "https://www.pref.kagoshima.jp/ad07/sangyo-rodo/rinsui/shinrin/hogo/documents/107624_20240308164804-1.pdf";
const CHURA = "https://www.churashima.okinawa/userfiles/files/240813_kaigaramusi.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "ソテツの育て方｜元気な葉は切らずに残し、夏の強い日差しは和らげる。子株は根元からはぎ取って3月に植える｜お庭のミカタ",
  },
  description:
    "ソテツの葉の扱い、肥料、夏の葉焼け、植え替えと子株の植え付けを、鹿児島県森林技術総合センターの栽培試験をもとに整理しました。葉を枯らす外来のカイガラムシの見つけ方と、発生したときの葉の処分方法もまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ソテツの育て方",
    description:
      "鹿児島県森林技術総合センターの試験では、古い葉を全て切ったソテツは翌春の葉の数と長さが減り、残したソテツは増えました。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["古い葉の剪定", "全て切った株は翌春の葉の数・長さが減少。残した株は増加。葉の色は差なし", "緑の葉は残す"],
  ["肥料", "3年生の苗に量を変えて与えても、葉の色に差は出なかった。葉の詰まり方は無施肥の株が同等か高い傾向", "葉を良くする目的で多く与えない"],
  ["夏の日差し", "遮光しない株は夏に葉が激しく黄変。遮光率20%で葉焼けが緩和", "葉焼けする場所は夏だけ軽く遮光する"],
  ["夏以外の日差し", "遮光による葉の改善は見られなかった", "夏以外は覆いを外す"],
  ["子株のはぎ取り", "5株中5株が活着。殺菌処理の有無で差なし", "増やす方法の第一候補"],
  ["根元からの掘り取り", "5株中5株が活着。根の量が最も多い", "株ごと移すときの方法"],
  ["幹の途中での切断", "殺菌処理なしは5株中0株、処理ありは5株中4株が活着", "処理なしでは行わない"],
];

const fact = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">試験の結果</th>
          <th className="border px-2 py-2 text-left">庭での扱い</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">右の列は、試験の結果をもとに当サイトが庭での扱いとして整理したものです。試験は切り葉の生産を目的とし、2004年から2007年にかけて奄美大島の畑などで行われています。鉢植えと寒い地域での結果は含まれていません。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "sotetsu-sodatekata",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "ソテツの育て方｜元気な葉は切らずに残し、夏の強い日差しは和らげる。子株は根元からはぎ取って3月に植える",
  breadcrumbLabel: "ソテツの育て方",
  tagChips: ["ソテツ", "葉の剪定", "子株", "葉焼け", "カイガラムシ"],
  ldHeadline: "ソテツの育て方｜元気な葉は切らずに残し、夏の強い日差しは和らげる。子株は根元からはぎ取って3月に植える",
  ldDescription: "ソテツの葉・肥料・日差し・植え替え・害虫の管理を、鹿児島県の栽培試験と防除資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        ソテツは、元気な葉をできるだけ残して育てます。鹿児島県森林技術総合センターが奄美大島で行った試験では、<Hl>新しい葉が出る前に古い葉を全て切り落とした株は、翌年の春に出た葉の数も長さも減りました</Hl>。古い葉を残した株は、どちらも増えています（出典：<a href={KAGA} className={A} target="_blank" rel="noopener noreferrer">鹿児島県森林技術総合センター 研究報告11「ソテツ切り葉の生産技術について」（PDF）</a>、2026年12月16日確認）。
      </p>
      <p>
        あわせて確認が必要なのは、葉を枯らす外来のカイガラムシです。鹿児島県は、<Hl>虫の付いた葉を切り取って処分したうえで、株全体に薬剤を散布する</Hl>方法を案内しています（出典：<a href={KAGP} className={A} target="_blank" rel="noopener noreferrer">鹿児島県「ソテツを加害するカイガラムシについて」</a>、2026年12月16日確認）。葉の管理、日差し、植え替え、害虫の順に整理します。
      </p>
    </>
  ),
  conclusionTitle: "緑の葉は残し、枯れた葉と虫の付いた葉だけを切ります。真夏に葉が黄色く焼ける場所では、20%程度の遮光を検討します。増やすときは、幹から出た子株をはぎ取って植えます。",
  conclusionBody: (
    <>
      <p className="mt-4">鹿児島県の試験で確かめられた内容を、家庭の庭での扱いとあわせて表にしました。</p>
      {fact}
    </>
  ),
  basicsHeading: "ソテツの葉の出方と増え方について",
  basicsIntro: <p>手入れの時期を決めるうえで関わる、ソテツの性質を4つに分けて整理します。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "葉は春と秋にまとめて出る",
      desc: "奄美群島のソテツは、年2回葉を広げます。試験では4〜6月に開いた葉を春葉、それ以降の葉を秋葉として区別しています。",
    },
    {
      title: "花が付いた年は葉が出ないことがある",
      desc: "雄株は開花すると春葉が出ず、秋葉から出る傾向がありました。雌株は春葉も秋葉も出ず、翌年の春に出る傾向です。花の後に葉が出なくても、すぐに枯れたとは判断できません。",
    },
    {
      title: "暗すぎる場所では葉が間のびする",
      desc: "光を完全に遮った株は葉が伸びるだけで、小さな葉が育ちませんでした。夏の遮光も、濃くするほど葉の詰まりが粗くなる傾向があります。",
    },
    {
      title: "幹から出た子株で増やせる",
      desc: "成木の幹から出ている子株をはぎ取り、葉を除いて植える方法で、試験では全ての株が根付いています。",
    },
  ],
  stepsHeading: "ソテツの手入れの手順",
  stepsIntro: <p>春の芽出しから植え替えまで、作業の順に整理しました。</p>,
  steps: [
    {
      title: "春、新芽の時期に虫の有無を見る",
      desc: "外来のカイガラムシの幼虫は、奄美大島では4月の新芽に多く見られます。葉の表だけでなく、葉の裏と付け根、幹の綿状の部分も確認します。",
    },
    {
      title: "枯れた葉だけを付け根から切る",
      desc: "茶色くなった葉を選んで切り、緑の葉は残します。葉の縁と先端がとがっているため、厚手の手袋と長袖で作業します。",
    },
    {
      title: "真夏に葉が黄色く焼けたら軽く日よけをする",
      desc: "試験で効果があったのは遮光率20%の日よけです。夏が過ぎたら外します。",
    },
    {
      title: "子株は付け根からはぎ取る",
      desc: "幹から出た子株を付け根から外し、付いている葉を取り除きます。試験では、倉庫で10日間置いた後、3月に畑へ植えています。",
    },
    {
      title: "植え付けの前に根元を殺菌剤に浸す方法もある",
      desc: "試験では根元を殺菌剤に1時間浸した株のほうが、根の量が多くなりました。使う場合は、ソテツに使える登録の薬剤かどうかと使用方法をラベルで確かめます。",
    },
  ],
  ngHeading: "ソテツで避けたいこと",
  ngs: [
    {
      title: "緑の葉を丸坊主に刈り取ることは避けます",
      desc: "古い葉を毎回全て切った株は、翌年の葉が少なく、短くなりました。見た目を整える場合も、枯れた葉にとどめます。",
    },
    {
      title: "虫の付いた葉を庭に積んでおくことは避けます",
      desc: "鹿児島県は、被害葉が少ない場合は焼却するか、袋に入れてごみに出すとしています。庭先での焼却は自治体の規則で制限されることがあるため、袋に入れて出します。",
    },
    {
      title: "発生地域からソテツを持ち出すことは避けます",
      desc: "鹿児島県は、被害の拡大を防ぐため、奄美大島からソテツを持ち出さないよう協力を求めています。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      葉が次々に白くなって枯れる場合は、早めに造園業者へ相談してください。鹿児島県の防除資料は、カイガラムシを放置すると一気に増えて葉枯れが急速に進むとし、春から2週間おきの散布で繁殖が抑えられたことを紹介しています（出典：<a href={KAGL} className={A} target="_blank" rel="noopener noreferrer">鹿児島県森林技術総合センター「ソテツシロカイガラムシからソテツを守ろう！」（PDF）</a>、2026年12月16日確認）。幹の隙間や綿状の部分は、表面に散布しただけでは薬剤が虫に届きません。
    </p>,
    <p key="2">
      この虫は奄美大島のほか、沖縄島でも2023年に確認されました。沖縄美ら島財団の調査では、18市町村の518本のうち147本で被害が確認されています（出典：<a href={CHURA} className={A} target="_blank" rel="noopener noreferrer">沖縄美ら島財団「外来のカイガラムシによるソテツの被害と防除」（PDF）</a>、2026年12月16日確認）。鹿児島県のページには、2026年11月末時点で9市町村の発生が記載されています。ほかのカイガラムシの見分け方は<Link href="/kaigaramushi-aburamushi/" className={A}>カイガラムシ・アブラムシの対策</Link>に整理しています。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={KAGA} className={A} target="_blank" rel="noopener noreferrer">鹿児島県森林技術総合センター 研究報告11「ソテツ切り葉の生産技術について」（PDF）</a></li>
        <li><a href={KAGP} className={A} target="_blank" rel="noopener noreferrer">鹿児島県「ソテツを加害するカイガラムシについて」</a></li>
        <li><a href={KAGL} className={A} target="_blank" rel="noopener noreferrer">鹿児島県森林技術総合センター「ソテツシロカイガラムシからソテツを守ろう！」（PDF）</a></li>
        <li><a href={CHURA} className={A} target="_blank" rel="noopener noreferrer">沖縄美ら島財団「外来のカイガラムシによるソテツの被害と防除」（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きなソテツの葉の処分や移植を業者に相談する",
  ctaText: "株が重く葉もとがっているため、大株の掘り取りや高い位置の葉の処分は、対応できる業者を比較して依頼すると安全です。",
  faqHeading: "ソテツの育て方でよくある質問",
  faqs: [
    {
      q: "ソテツの葉は全部切ってもよいですか？",
      a: "鹿児島県の試験では、古い葉を全て切った株は翌春の葉の数と長さが減りました。元気な葉は残し、枯れた葉や虫の付いた葉だけを切ってください。",
    },
    {
      q: "ソテツに肥料は必要ですか？",
      a: "試験では、肥料の量を変えても葉の色に差はなく、葉の詰まり方も良くなりませんでした。研究報告は施肥の必要性はないと考えられるとしています。畑に植えた苗での結果のため、鉢植えには当てはまらない場合があります。",
    },
    {
      q: "ソテツの子株はいつ植えますか？",
      a: "鹿児島県の試験では3月に植え、1年後に掘り上げて全ての株の活着を確認しています。寒い地域では、霜の心配がなくなる時期まで待ちます。",
    },
    {
      q: "花が咲いた後、新しい葉が出ません。枯れたのでしょうか？",
      a: "開花した雌株は、その年の葉が出ず、翌年の春に出る傾向が確認されています。幹が硬く、葉の付け根に虫がいなければ、翌春まで様子を見ます。",
    },
    {
      q: "葉に白い粉のようなものが付いています。",
      a: "外来のカイガラムシの可能性があります。葉の裏と付け根も確認し、虫の付いた葉を切って袋に入れ、残った株に登録のある薬剤を使います。",
    },
  ],
  related: [
    { href: "/yashi-jiue/", label: "ヤシの木の地植え", desc: "種類ごとの寒さの目安と高さ" },
    { href: "/kaigaramushi-aburamushi/", label: "カイガラムシ・アブラムシの対策", desc: "庭木に付く虫の見分け方と取り方" },
    { href: "/fuyugakoi-yukigakoi/", label: "庭木の冬囲い・雪囲い", desc: "寒さと雪から守る方法" },
    { href: "/niwaki-ishoku/", label: "庭木の植え替え・移植", desc: "株を移す時期と準備" },
    { href: "/niwaki-hiryo/", label: "庭木の肥料", desc: "与える時期と量の考え方" },
    { href: "/kinenju-osusume/", label: "記念樹のおすすめ", desc: "大きさと花の時期で選ぶ10種" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
