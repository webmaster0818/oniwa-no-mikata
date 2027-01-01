import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/mokusakueki-tsukaikata/";
const A = "text-[#2D7F3E] underline";
const RINYA = "https://www.rinya.maff.go.jp/j/tokuyou/mokutan/mokusaku.html";
const ABOUT = "https://www.maff.go.jp/j/nouyaku/n_tokutei/about_tokutei.html";
const RONTEN = "https://www.maff.go.jp/j/council/sizai/tokutei_noyaku/14/attach/pdf/index-6.pdf";
const TSUCHI = "https://www.maff.go.jp/j/nouyaku/n_tokutei/pdf/h26tokuteinouyaku_kenntoutaishogai.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "木酢液の使い方｜庭では薄めて土や消臭に使う。農薬としての効果は公的に確定していない｜お庭のミカタ",
  },
  description:
    "木酢液を庭で使うときの用途、薄め方の考え方、注意点を、林野庁と農林水産省の資料をもとに整理しました。審議会に提出された試験の希釈倍率と結果を表にまとめ、虫よけや病気の予防を目的に使う場合の位置づけも説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "木酢液の使い方と注意点",
    description:
      "木酢液は、炭を焼くときの煙から採った液体です。林野庁は、土壌改良資材や消臭用としての利用を挙げています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["きゅうりの苗立枯病", "植え付け7日前に5倍液を1㎡あたり3L、植え付け直後と7日後に50倍液を2L、土に注ぐ", "防除価80.1〜89.0。子葉の縁にごく軽い色抜け"],
  ["稲のもみ枯細菌病", "種を12倍液に24時間浸す", "防除価70.1〜70.5"],
  ["稲のもみ枯細菌病", "種を25倍・50倍・100倍液に24時間浸す", "防除価0"],
  ["しいたけのなめくじ（近寄らせない効果）", "雨どいで作った枠に原液または2倍液を深さ2cmほど入れ、その内側にほだ木を置く", "食害率0〜5.4（水の区は32.6〜37.5）"],
];

const fact = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">対象</th>
          <th className="border px-2 py-2 text-left">試験での使い方</th>
          <th className="border px-2 py-2 text-left">結果</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r[0] + r[1]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">出典：農林水産省・環境省の合同会合（第14回）資料5「木酢液の論点整理」（2026年12月16日確認）。関係団体が提案した方法で作った木酢液による試験です。防除価は、数値が大きいほど病気を抑えたことを示します。家庭の庭木での使い方を示したものではありません。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "mokusakueki-tsukaikata",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "木酢液の使い方｜庭では薄めて土や消臭に使う。農薬としての効果は公的に確定していない",
  breadcrumbLabel: "木酢液の使い方",
  tagChips: ["木酢液", "竹酢液", "希釈", "土壌改良", "特定農薬"],
  ldHeadline: "木酢液の使い方｜庭では薄めて土や消臭に使う。農薬としての効果は公的に確定していない",
  ldDescription: "木酢液の用途・希釈・注意点を、林野庁と農林水産省の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        木酢液（もくさくえき）は、木を炭にするときの煙を冷やして採った液体です。林野庁は主な用途として、<Hl>土壌改良資材、畜舎・犬小屋・家庭ごみなどの消臭、入浴剤</Hl>を挙げています。主成分は酢酸で、ほかに約200種以上の成分を含みます（出典：<a href={RINYA} className={A} target="_blank" rel="noopener noreferrer">林野庁「木酢液・竹酢液」</a>、2026年12月16日確認）。
      </p>
      <p>
        庭では、製品に書かれた倍率まで水で薄めて使います。虫よけや病気の予防に使われることもありますが、<Hl>国が効果と安全性を確かめて指定した「特定農薬」には、木酢液は含まれていません</Hl>。平成26年の通知で特定農薬とされているのは、エチレン、次亜塩素酸水、重曹、食酢、天敵の5つです（出典：<a href={TSUCHI} className={A} target="_blank" rel="noopener noreferrer">農林水産省・環境省の通知（PDF）</a>、2026年12月16日確認）。
      </p>
    </>
  ),
  conclusionTitle: "木酢液は、製品の表示どおりに薄め、土や消臭に使うことが基本です。薄め方によって結果が大きく変わるため、病害虫への効果を前提にした使い方は勧められません。",
  conclusionBody: (
    <>
      <p className="mt-4">国の審議会には、木酢液の試験結果が提出されています。倍率と結果の関係は次のとおりです。</p>
      {fact}
      <p className="mt-4">稲の種を浸した試験では、12倍液で効果が見られた一方、25倍より薄い液では防除価が0でした。「薄めてかければ病気を防げる」とは言えない結果です。</p>
    </>
  ),
  basicsHeading: "木酢液の成分と、法律の中での位置づけ",
  basicsIntro: <p>農林水産省の説明と、審議会の資料から4点を整理します。</p>,
  basicsLabel: "基本",
  basics: [
    {
      title: "農薬として売ることはできない",
      desc: "農林水産省は、判断が保留された資材について、農薬の効果をうたって販売することは取り締まると説明しています。「虫が死ぬ」「病気が治る」と書かれた未登録の製品には注意が必要です。",
    },
    {
      title: "使う人が自分の判断で使うことはできる",
      desc: "同じ説明の中で、効果は分からないものの、使用者が自分の判断と責任で使うことは可能とされています。安全性の問題が分かった場合は、使用が禁止されることもあります。",
    },
    {
      title: "強い酸性の液体である",
      desc: "審議会の試験に使われた木酢液は、pHが2.1〜2.8でした。原液を葉や根に直接かける使い方は、植物を傷めるおそれがあります。",
    },
    {
      title: "製品によって成分が異なる",
      desc: "審議会では、高い濃度のホルムアルデヒドを含む例があったことが論点になりました。原料の木を変えた測定では、16〜2100ppmと大きな差が出ています。",
    },
  ],
  stepsHeading: "木酢液を庭で使う手順",
  stepsIntro: <p>決まった倍率はないため、製品の表示を基準に、薄い方から試します。</p>,
  steps: [
    {
      title: "原料と作り方の表示を確認する",
      desc: "関係団体は、住宅や家具の廃材ではなく、殺虫や防腐の処理をしていない木を原料とし、90日以上置いて上の油と下のタールを除く方法を提案しています。原料の書かれていない製品は避けます。",
    },
    {
      title: "風通しの良い場所で薄める",
      desc: "手袋と保護めがねを着け、水の入った容器へ木酢液を加えます。使う分だけを作り、余らせないようにします。",
    },
    {
      title: "目立たない場所で試す",
      desc: "一部の土や葉に少量を使い、数日様子を見ます。葉の縁の色が抜ける、しおれるといった変化があれば中止します。",
    },
    {
      title: "土には植え付けの前に使う",
      desc: "土に混ぜる目的で使う場合は、植物のない時期に行い、植えるまでに日数を空けます。植えたあとの土に濃い液を注ぐことは控えます。",
    },
    {
      title: "臭いの残る場所に注意する",
      desc: "煙のような強い臭いがあります。隣家の窓や洗濯物の近く、風の強い日の散布は避けます。",
    },
  ],
  ngHeading: "木酢液で避けたいこと",
  ngs: [
    {
      title: "原液を植物にかけることは避けます",
      desc: "しいたけの試験で原液が使われたのは、ほだ木を囲む雨どいに入れる方法です。植物に直接かける使い方ではありません。",
    },
    {
      title: "農薬の代わりとして量や回数を増やすことは避けます",
      desc: "病気や虫の被害が続く場合は、原因を確かめ、登録のある農薬か、取り除く作業に切り替えます。",
    },
    {
      title: "飲み物の容器に移して保管することは避けます",
      desc: "茶色い液体のため、誤って飲むおそれがあります。購入時の容器のまま、子どもの手が届かない場所に置きます。",
    },
  ],
  proHeading: "病害虫の対策が目的の場合",
  proParas: [
    <p key="1">
      特定農薬は、農作物や人、水産動植物に害を及ぼすおそれがないことが明らかなものとして国が指定する農薬です。指定が保留された資材は、効果と安全性のデータがそろってから判断するとされています（出典：<a href={ABOUT} className={A} target="_blank" rel="noopener noreferrer">農林水産省「特定農薬（特定防除資材）とは？」</a>、2026年12月16日確認）。庭木の虫や病気を確実に抑えたい場合は、木の名前と病害虫の名前がラベルにある農薬を選んでください。
    </p>,
    <p key="2">
      なめくじが目的であれば、隠れ場所を片付けて捕まえる方法が先です。手順は<Link href="/niwa-namekuji/" className={A}>庭のナメクジ対策</Link>で説明しています。木全体に虫や病気が広がっている場合は、散布の要否を含めて業者に相談してください。試験結果の詳細は審議会の資料で確認できます（出典：<a href={RONTEN} className={A} target="_blank" rel="noopener noreferrer">木酢液の論点整理（PDF）</a>、2026年12月16日確認）。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={RINYA} className={A} target="_blank" rel="noopener noreferrer">林野庁「木酢液・竹酢液」</a></li>
        <li><a href={ABOUT} className={A} target="_blank" rel="noopener noreferrer">農林水産省「特定農薬（特定防除資材）とは？」</a></li>
        <li><a href={TSUCHI} className={A} target="_blank" rel="noopener noreferrer">農林水産省・環境省「特定農薬（特定防除資材）の検討対象としない資材について」平成26年3月28日（PDF）</a></li>
        <li><a href={RONTEN} className={A} target="_blank" rel="noopener noreferrer">農林水産省・環境省 合同会合（第14回）資料5「木酢液の論点整理」（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭木の病害虫の対処を業者に相談する",
  ctaText: "原因が分からない虫や病気は、木の状態を見たうえで、剪定や登録農薬の散布に対応できる業者を比較して依頼できます。",
  faqHeading: "木酢液の使い方でよくある質問",
  faqs: [
    {
      q: "木酢液は何倍に薄めますか？",
      a: "公的に定められた倍率はありません。製品の表示に従ってください。審議会の試験では、葉への散布に50〜200倍、土への使用に5〜50倍が使われていますが、家庭での使い方を示したものではありません。",
    },
    {
      q: "木酢液と竹酢液は違うものですか？",
      a: "原料が異なります。木酢液は木材、竹酢液は竹を炭にするときの煙から採ります。林野庁は、両方を合わせて「木酢液等」として用途を説明しています。",
    },
    {
      q: "虫よけになりますか？",
      a: "効果があるとは断定できません。審議会の資料には、しいたけの周りに置いてなめくじの食害を減らした試験がありますが、庭の虫全般に当てはまるものではありません。",
    },
    {
      q: "野菜や果樹にかけても大丈夫ですか？",
      a: "関係団体の方法で作った木酢液では、こまつなと玄米にホルムアルデヒドは検出されませんでした（検出限界2ppm）。ほかの製品や作物の安全性を示すものではないため、食べる部分への使用は慎重に判断してください。",
    },
    {
      q: "米ぬかや焼酎と混ぜて使えますか？",
      a: "混合液の効果や安全性を示す公的な資料は確認できませんでした。農薬や石灰など、ほかの資材と混ぜることも控えてください。",
    },
  ],
  related: [
    { href: "/shio-josou/", label: "塩での除草", desc: "土と植木に残る害と、代わりの方法" },
    { href: "/niwa-namekuji/", label: "庭のナメクジ対策", desc: "隠れ場所の片付けと捕まえ方" },
    { href: "/niwaki-byogaichu/", label: "庭木の病害虫対策の基本", desc: "異変のサインと対処の考え方" },
    { href: "/niwaki-shodoku-gyosha-handan/", label: "庭木の消毒を業者に頼む判断", desc: "時期・回数・自分で行う範囲" },
    { href: "/kadan-tsuchizukuri/", label: "花壇の土づくり", desc: "土の状態の確かめ方と改良" },
    { href: "/negusare/", label: "根腐れ", desc: "水はけと水やりの見直し" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
