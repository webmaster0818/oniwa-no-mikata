import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/tansobyo/";
const A = "text-[#2D7F3E] underline";
const FUKU = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";
const NILIM = "https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0566pdf/ks056608.pdf";
const TOKU = "https://www.pref.tokushima.lg.jp/file/attachment/436108.pdf";
const ISHI = "https://www.pref.ishikawa.lg.jp/noken/noushi/sindanzirei/kensakuitiran/kakitanso_eda.html";
const TOKYO = "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/150_200_000_ueki_r8-pdf";

export const metadata: Metadata = {
  title: {
    absolute: "炭疽病とは｜葉の黒褐色の斑点が広がり、雨で移るカビの病気。病葉は冬の間に取り除く｜お庭のミカタ",
  },
  description:
    "炭疽病（たんそびょう）の見分け方、発生しやすい時期、広がる仕組み、庭でできる対処を、福岡県・国土技術政策総合研究所・徳島県・石川県・東京都の資料をもとに整理しました。クスノキ・ツバキ・カキ・キンモクセイなど樹種ごとの症状も表にまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "炭疽病とは｜症状の見分け方と庭での対処",
    description:
      "炭疽病は、葉や枝に黒褐色の斑点ができるカビの病気です。雨の跳ね返りで移るため、梅雨から夏に多く発生します。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["クスノキ", "苗木や若木の葉・葉柄・緑の枝が侵され、病斑が若い枝を取り巻くと、その上が萎れて枯れる", "徳島県"],
  ["ツバキ・サザンカ", "葉の縁から褐色〜赤褐色の不整形の病斑が広がり、輪紋と黒い小さな粒が現れる。果実や若い枝にも出る", "徳島県"],
  ["カキ", "枝に暗褐色・楕円形のへこんだ病斑ができる。葉柄には黒い楕円形の斑点が出る", "石川県"],
  ["キンモクセイ・ギンモクセイ・ヒイラギ", "秋頃から目立ち、葉の縁から褐色、のちに灰褐色に枯れる", "福岡県"],
];

const fact = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">庭木</th>
          <th className="border px-2 py-2 text-left">炭疽病の症状</th>
          <th className="border px-2 py-2 text-left">資料</th>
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
    <p className="text-xs mt-2 text-gray-600">各資料の記載を当サイトで要約しました。掲載のない木で発生しないという意味ではありません。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "tansobyo",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "炭疽病とは｜葉の黒褐色の斑点が広がり、雨で移るカビの病気。病葉は冬の間に取り除く",
  breadcrumbLabel: "炭疽病",
  tagChips: ["炭疽病", "黒い斑点", "カビの病気", "梅雨", "庭木"],
  ldHeadline: "炭疽病とは｜葉の黒褐色の斑点が広がり、雨で移るカビの病気。病葉は冬の間に取り除く",
  ldDescription: "炭疽病の症状・発生時期・伝染の仕組みと庭での対処を、公的な資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        炭疽病（たんそびょう）は、コレトトリカム属などのカビが原因で起こる植物の病気です。福岡県の資料は、<Hl>はじめ黒褐色の小さな斑点が生じ、やがてつながって大きくなる</Hl>と説明しています。斑点の内側が淡い褐色や灰白色になり、葉に穴が開くこともあります（出典：<a href={FUKU} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a>、2026年12月16日確認）。
      </p>
      <p>
        対処の中心は、菌が残る葉と枝を減らすことです。国土技術政策総合研究所の資料は、病気の葉や枝の上で冬を越した菌が翌春に胞子を作り、風・雨滴・昆虫で移るとし、<Hl>冬の間に病葉や病枝を切り取って処分する</Hl>方法を挙げています（出典：<a href={NILIM} className={A} target="_blank" rel="noopener noreferrer">国総研資料 第566号「樹木が受ける障害」（PDF）</a>、2026年12月16日確認）。
      </p>
    </>
  ),
  conclusionTitle: "黒褐色の斑点が広がる葉を見つけたら、取り除いて庭に残さないことが基本です。雨の跳ね返りを防ぎ、冬の間に残った病葉と病枝も片付けます。",
  conclusionBody: (
    <>
      <p className="mt-4">症状の出方は木によって異なります。庭木ごとの特徴は次のとおりです。</p>
      {fact}
    </>
  ),
  basicsHeading: "炭疽病を見分ける5つの手がかり",
  basicsIntro: <p>斑点が出る病気は多いため、色だけでなく、湿ったときの様子や時期も合わせて確認します。</p>,
  basicsLabel: "手がかり",
  basics: [
    {
      title: "雨のあとに桃色〜オレンジ色の粘りが出る",
      desc: "国総研の資料は、雨のあとなどに斑点の上へ淡い桃色の粘ったかたまりが現れることを、診断の目印としています。福岡県の資料では、鮭肉色からオレンジ色と表現されています。",
    },
    {
      title: "斑点に輪の模様や黒い粒がある",
      desc: "同心円状の輪紋を伴うことがあります。斑点の表面には、ごく小さな黒い点が散らばります。",
    },
    {
      title: "梅雨から夏にかけて増える",
      desc: "比較的高温で湿った条件を好むため、梅雨の時期を中心に夏の発生が多いとされています。",
    },
    {
      title: "枝や果実にも出る",
      desc: "葉だけの病気ではありません。若い枝や葉柄では、黒い長円形の病斑が盛り上がり、かさぶた状になることがあります。",
    },
    {
      title: "感染してもすぐに症状が出ないことがある",
      desc: "菌は表皮の下の狭い範囲で生き続け、木の活力が落ちたときに発病する場合が多いとされています。弱った木で急に斑点が増えるのはこのためです。",
    },
  ],
  stepsHeading: "炭疽病が出たときの対処の手順",
  stepsIntro: <p>薬剤の前に、伝染源と水はねを減らします。</p>,
  steps: [
    {
      title: "斑点のある葉と枝を取り除く",
      desc: "病斑のある葉、枯れ込んだ若い枝を切り取ります。切ったはさみは、次の木に移る前に汚れを落とします。",
    },
    {
      title: "落ち葉を集めて袋に入れる",
      desc: "資料には焼却や埋却とありますが、家庭の庭では燃やさず、お住まいの市区町村のごみの区分に従って出します。",
    },
    {
      title: "株元を覆って泥はねを防ぐ",
      desc: "福岡県の資料は、敷きわらやマルチで雨滴の跳ね返りを抑える方法を挙げています。庭では、株元に敷いた資材の上へ病葉を残さないようにします。",
    },
    {
      title: "水は葉ではなく株元に与える",
      desc: "頭上からの水やりでも、水滴の跳ね返りで移ることがあります。ホースの水を葉に直接かけることは控えます。",
    },
    {
      title: "カキは3月中に枝の病斑を切る",
      desc: "石川県は、気温が15℃を超える4月上旬頃に枝の病斑から胞子が飛ぶとし、遅くとも3月中にへこんだ病斑を切り取るよう案内しています。",
    },
  ],
  ngHeading: "炭疽病で避けたいこと",
  ngs: [
    {
      title: "病葉を堆肥や株元の敷き材に使うことは避けます",
      desc: "菌は病気の葉の上で冬を越します。庭に残すと、翌春の伝染源になります。",
    },
    {
      title: "斑点を見ただけで病名を決めることは避けます",
      desc: "キンモクセイでは、先葉枯病や褐斑病も葉先や縁を褐色にします。斑点の色だけでは区別が難しいため、複数の手がかりを確かめます。",
    },
    {
      title: "「殺菌剤」という表示だけで薬を選ぶことは避けます",
      desc: "農薬は、ラベルに書かれた植物と病名に使うものです。木の名前と炭疽病の両方が適用に含まれるかを確認します。",
    },
  ],
  proHeading: "薬剤を使う場合と、業者に相談する目安",
  proParas: [
    <p key="1">
      東京都の病害虫防除指針は、炭疽病に使える主な登録農薬を樹種別に示しています。掲載があるのは、カシ、シキミ、ジンチョウゲ、セイヨウキンシバイ、センリョウ、ボケ、ポプラ、ヤナギの8種類です。特に注釈のない木には、樹木類の登録農薬も使えるとされています（出典：<a href={TOKYO} className={A} target="_blank" rel="noopener noreferrer">東京都 樹種別の病害虫と主な登録農薬（PDF）</a>、2026年12月16日確認）。登録の内容は変わるため、使用前に製品のラベルを確かめてください。
    </p>,
    <p key="2">
      徳島県の資料は、クスノキの若木の被害が軽く、生長が良い場合は、薬剤の散布は必要ないとしています。一方、苗木では枯れることもあります。高い枝まで斑点が広がった木や、毎年若い枝が枯れる木は、病気の枝の切除を業者に相談してください（出典：<a href={TOKU} className={A} target="_blank" rel="noopener noreferrer">徳島県 緑化木の病害虫の資料（PDF）</a>、2026年12月16日確認）。斑点がなく葉の色だけが変わる場合は、<Link href="/niwaki-ha-henshoku/" className={A}>庭木の葉が黄色・茶色になる原因</Link>をご覧ください。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={FUKU} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a></li>
        <li><a href={NILIM} className={A} target="_blank" rel="noopener noreferrer">国土技術政策総合研究所 国総研資料 第566号「樹木が受ける障害」（PDF）</a></li>
        <li><a href={TOKU} className={A} target="_blank" rel="noopener noreferrer">徳島県 緑化木の病害虫の資料（PDF）</a></li>
        <li><a href={ISHI} className={A} target="_blank" rel="noopener noreferrer">石川県 病害虫診断事例集 カキ炭疽病（枝の症状）</a></li>
        <li><a href={TOKYO} className={A} target="_blank" rel="noopener noreferrer">東京都 樹種別の病害虫と主な登録農薬（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "病気の枝の切除を業者に相談する",
  ctaText: "高い枝の枯れ込みや、混み合って風の通らない木の枝抜きは、庭木の手入れに慣れた業者を比較して依頼できます。",
  faqHeading: "炭疽病でよくある質問",
  faqs: [
    {
      q: "炭疽病はほかの植物に移りますか？",
      a: "移ることがあります。福岡県の資料は、炭疽病菌が花き・花木・樹木・野菜・果樹・牧草まで広い範囲の植物に被害を及ぼすとしています。病葉は早めに取り除きます。",
    },
    {
      q: "炭疽病の葉は切ったほうがよいですか？",
      a: "切り取って処分します。残った病葉は翌春の伝染源になるため、落ちた葉も集めます。",
    },
    {
      q: "いつ発生しやすいですか？",
      a: "梅雨の時期を中心に、夏に多く発生します。徳島県の資料は、防除の時期をクスノキで5〜10月、ツバキ・サザンカで6〜10月としています。",
    },
    {
      q: "カキの実が黒くなるのは炭疽病ですか？",
      a: "炭疽病の可能性がありますが、虫などほかの原因もあります。枝にへこんだ暗褐色の病斑がないか、葉柄に黒い斑点がないかを合わせて確認します。",
    },
    {
      q: "炭疽病と黒星病はどう違いますか？",
      a: "原因となる菌が異なる別の病気です。炭疽病では、湿ったときに桃色〜オレンジ色の粘ったかたまりが出ることが手がかりになります。バラの場合は黒星病も確認してください。",
    },
  ],
  related: [
    { href: "/haiiro-kabibyo/", label: "灰色かび病", desc: "花びらや茎に灰色のカビが出る病気" },
    { href: "/bara-kokuseibyo/", label: "バラの黒星病", desc: "黒い斑点が出て葉が落ちる病気" },
    { href: "/kinmokusei-gaichu/", label: "キンモクセイの害虫", desc: "葉が白い・食べられる症状の見分け方" },
    { href: "/niwaki-ha-henshoku/", label: "葉が黄色・茶色になる", desc: "病気・水・根の原因の切り分け" },
    { href: "/niwaki-byogaichu/", label: "庭木の病害虫対策の基本", desc: "異変のサインの見つけ方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
