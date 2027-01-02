import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/dogrun-shibafu/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "庭のドッグランの芝生｜すり切れに強い芝の選び方と、犬の尿で枯れた跡の直し方｜お庭のミカタ" },
  description: "庭のドッグランを芝生にするときの芝の選び方と手入れを解説します。すり切れへの強さと回復の早さの違い、犬の尿で枯れた場所の直し方、踏み固められた土の穴あけを、米国の大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ドッグランの芝生",
    description: "犬が走る庭の芝の選び方、尿で枯れた場所の直し方、踏み固めへの対処を、米国の2つの大学と環境省の資料をもとに整理した記事です。",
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
  slug: "dogrun-shibafu",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "庭のドッグランの芝生｜芝の選び方、犬の尿で枯れた跡の直し方、土の固まりへの対処",
  breadcrumbLabel: "ドッグランの芝生",
  tagChips: ["ドッグラン", "芝生", "犬の尿", "すり切れ", "エアレーション"],
  ldHeadline: "庭のドッグランの芝生｜芝の選び方、犬の尿で枯れた跡の直し方、土の固まりへの対処",
  ldDescription: "犬が走る庭の芝の選び方、尿で枯れた場所の直し方、踏み固めへの対処を、米国の2つの大学と環境省の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">庭のドッグランの芝は、<Hl>すり切れへの強さと、傷んだ後の回復の早さ</Hl>の両方で選びます。アイオワ州立大学は、子どもやペットがよく使う芝生について、両方の性質を持つように芝を混ぜる方法を挙げています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/choosing-right-turfgrass-your-lawn" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Choosing the Right Turfgrass for Your Lawn」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">同じ場所に尿がかかると、<Hl>尿に多く含まれる窒素で芝が枯れます</Hl>（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/managing-large-brown-or-dead-patches-grass-spring" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Managing Large Brown or Dead Patches of Grass in Spring」</a>、同日確認）。枯れた跡は、水で流してから種をまき直します。犬が毎日走る庭では傷みを完全には防げないため、直しながら使う前提で計画してください。以下の手順は米国の気候での解説をもとにしているため、種まきや穴あけの時期は日本の芝の種類に合わせて変えます。</p>
  </>),
  conclusionTitle: "傷みに強く回復の早い芝を選び、尿の跡は水で流してから直します。",
  conclusionBody: (<><p className="mt-4">芝の種類ごとに、犬の庭で気になる点を比べました。</p>{table(["芝の種類", "すり切れへの強さと回復"], [["コウライシバ・ノシバの仲間（ゾイシア）", "踏まれることに強いものがある。伸びが遅い"], ["ケンタッキーブルーグラス", "地下茎で広がり、傷んだ場所が早く埋まる。暑さと乾燥に弱い"], ["ペレニアルライグラス", "すり切れに強い。株で育つため、回復は遅い"], ["トールフェスク", "すり切れに強く、暑さと乾燥にも耐える。株で育つため、回復は遅い"]])}<p className="text-xs mt-2 text-gray-600">出典：ゾイシアは<a href="https://gardeningsolutions.ifas.ufl.edu/lawns/turf-types/zoysiagrass/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Zoysiagrass」</a>、ほかの3種は<a href="https://yardandgarden.extension.iastate.edu/how-to/choosing-right-turfgrass-your-lawn" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Choosing the Right Turfgrass for Your Lawn」</a>（いずれも2027年1月2日確認）。4種を同じ条件で比べた試験の結果ではありません。</p></>),
  basicsHeading: "犬のいる芝生で起こりやすい傷み",
  basicsIntro: <p>原因によって直し方が変わります。</p>,
  basicsLabel: "傷み方",
  basics: [
    { title: "尿の跡が丸く枯れる", desc: "同じ場所でくり返し尿をすると、窒素が多くなりすぎて枯れます。" },
    { title: "通り道がすり切れる", desc: "いつも走る場所の芝が薄くなり、土が見えます。" },
    { title: "土が踏み固められる", desc: "水と養分が土に入りにくくなり、芝の育ちが悪くなります。" },
    { title: "日陰の芝が薄くなる", desc: "日陰への強さは芝の種類で違います。ケンタッキーブルーグラスは日陰に弱い芝です。" },
  ],
  stepsHeading: "尿で枯れた場所を直す手順",
  stepsIntro: <p>西洋芝の種をまく場合の進め方です。</p>,
  steps: [
    { title: "たっぷりと水をかける", desc: "土にたまった成分を、深くへ流します。" },
    { title: "枯れた葉を熊手で取り除く", desc: "土の表面が見えるまで、枯れた葉をかき出します。" },
    { title: "種と土を混ぜる", desc: "今の芝と同じ種類の種を、少量の庭土と混ぜます。" },
    { title: "枯れた場所にまく", desc: "土と混ぜておくと、種が土に触れやすくなります。" },
    { title: "芽が出るまで乾かさない", desc: "雨がなければ、毎日の水やりが必要なこともあります。2〜4週間で緑が戻ります。" },
    { title: "育つまで犬を入れない", desc: "柵などで囲み、若い芝が踏まれないようにします。" },
  ],
  ngHeading: "犬のいる芝生で避けたいこと",
  ngs: [
    { title: "枯れた場所に肥料を足すこと", desc: "窒素が多すぎて枯れた場所では、さらに傷めるおそれがあります。" },
    { title: "尿の成分が残ったまま種をまくこと", desc: "先に水で流してから、種をまきます。" },
    { title: "とがった棒で穴を開けるだけで済ませること", desc: "穴のまわりの土を押し固めてしまいます。" },
    { title: "薬剤をまいた直後に犬を入れること", desc: "除草剤や殺虫剤は、立ち入りについての表示を必ず守ってください。" },
  ],
  proHeading: "踏み固められた土の穴あけと、芝の種を選ぶときの注意",
  proParas: [
    <p key="0">ペットがよく通る芝生では、<Hl>年2回の穴あけ（コアエアレーション）</Hl>が勧められています。中が空いた筒で土を抜き取る道具を使い、土がほどよく湿っている日に行います（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/core-aeration-lawns" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Core Aeration of Lawns」</a>）。同州の西洋芝では4月と9月が適期です。コウライシバなどの夏に育つ芝は時期が違うため、<Link href="/shibafu-aeration-jiki/" className={A}>エアレーションの時期</Link>で確かめてください。</p>,
    <p key="1">コウライシバやノシバは、ほふく茎を伸ばして広がります。枯れた場所が小さければ、まわりから埋まるのを待つか、同じ種類の芝を切って張ります。手順は<Link href="/shibafu-runner/" className={A}>芝生のランナー</Link>と<Link href="/shibafu-harikae/" className={A}>芝生の張り替え</Link>で説明しています。</p>,
    <p key="2">表に挙げた西洋芝3種は、環境省の外来種リストで<Hl>産業管理外来種</Hl>とされています。庭での使用を禁じるものではありませんが、自然の多い場所では種が外へ広がらないようにする配慮が求められています（出典：<a href="https://www.env.go.jp/nature/intro/2outline/list/list_plants.xlsx" className={A} target="_blank" rel="noopener noreferrer">環境省「我が国の生態系等に被害を及ぼすおそれのある外来種リスト（第2版）＜植物＞」</a>）。種が付く前に刈ると、広がりにくくなります。</p>,
    <p key="3">傷みが続く通り道は、芝生にこだわらず、ほかの素材に替える方法もあります。素材ごとの違いは<Link href="/jinkoshiba-tennenshiba/" className={A}>人工芝と天然芝の比較</Link>、庭全体の安全は<Link href="/pet-to-niwa/" className={A}>ペットと庭</Link>にまとめています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/choosing-right-turfgrass-your-lawn" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Choosing the Right Turfgrass for Your Lawn」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/managing-large-brown-or-dead-patches-grass-spring" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Managing Large Brown or Dead Patches of Grass in Spring」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/core-aeration-lawns" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Core Aeration of Lawns」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/lawns/turf-types/zoysiagrass/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Zoysiagrass」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://www.env.go.jp/nature/intro/2outline/list/list_plants.xlsx" className={A} target="_blank" rel="noopener noreferrer">環境省「我が国の生態系等に被害を及ぼすおそれのある外来種リスト（第2版）＜植物＞」</a>（オニウシノケグサ・ドクムギ属・ナガハグサの項。リストの記載を要約）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "犬が使う庭の芝生を業者に相談する",
  ctaText: "庭の広さ、日当たり、犬の大きさと頭数、傷んでいる場所を伝えます。芝張りだけか、土の入れ替えや穴あけも含むかを見積もりで確かめ、比較してご検討ください。",
  faqHeading: "ドッグランの芝生でよくある質問",
  faqs: [
    { q: "犬の尿で芝生が枯れるのはなぜですか？", a: "尿に含まれる窒素が多く、同じ場所に続けてかかると芝が耐えられなくなるためです。" },
    { q: "犬の尿がかかった芝生はどうすればよいですか？", a: "枯れた場所は、たっぷりの水で成分を流してから、種をまくか芝を張り替えます。" },
    { q: "ドッグランに向く芝はどれですか？", a: "すり切れに強く、回復も早い芝が向きます。西洋芝では、回復の早いケンタッキーブルーグラスと、すり切れに強いペレニアルライグラスを混ぜる方法があります。" },
    { q: "コウライシバの庭で犬を走らせてもよいですか？", a: "コウライシバを含むゾイシアの仲間には、踏まれることに強いものがあります。ただし伸びが遅いため、土が見えた場所は休ませてください。" },
    { q: "枯れた芝はどれくらいで戻りますか？", a: "西洋芝の種をまいた場合は、2〜4週間で緑が戻るとされています。まわりの芝となじむまでは、さらに時間がかかります。" },
  ],
  related: [
    { href: "/pet-to-niwa/", label: "ペットと庭", desc: "植物と素材の安全" },
    { href: "/shibafu-madani/", label: "芝生のマダニ対策", desc: "春から秋の注意" },
    { href: "/jinkoshiba-tennenshiba/", label: "人工芝と天然芝の比較", desc: "手入れと暑さの違い" },
    { href: "/kentucky-bluegrass/", label: "ケンタッキーブルーグラス", desc: "寒さに強い西洋芝" },
    { href: "/shibafu-aeration-jiki/", label: "エアレーションの時期", desc: "土をほぐす作業" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
