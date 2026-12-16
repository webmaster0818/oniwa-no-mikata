import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/takegaki-tsukurikata/";
const A = "text-[#2D7F3E] underline";
const TEBIKI = "https://www.jflc.or.jp/media/niwa_navi/20110412_1127_44_0031.pdf";
const WAZA = "https://www.jflc.or.jp/media/niwa_navi/20170327_1338_42_0121.pdf";
const ANNAKA = "https://www.city.annaka.lg.jp/uploaded/attachment/5355.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "竹垣の作り方｜四つ目垣は柱を約1.8m間隔・深さ50cmで立て、胴縁・立子の順に組む。幅1.8mの材料は柱3本・竹17本｜お庭のミカタ",
  },
  description:
    "竹垣のうち構造が簡素な四つ目垣の作り方を、日本造園組合連合会の手引と安中市の資料をもとに整理しました。幅1.8mの図面の寸法、必要な竹と柱の本数、道具、柱・胴縁・立子・シュロ縄の順の手順を掲載しています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "竹垣（四つ目垣）の作り方",
    description: "柱、横の竹（胴縁）、縦の竹（立子）、シュロ縄の順に組みます。幅1.8mの図面の寸法と材料の本数を掲載しています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const PARTS: string[][] = [
  ["親柱（両端の丸太）", "2本", "地上1.2m＋埋め込み50cm＝約1.7m"],
  ["間柱（中間の丸太）", "1本", "地上1.1m＋埋め込み50cm＝約1.6m"],
  ["胴縁（横の竹）", "4本", "約1.8m"],
  ["立子（縦の竹）", "13本", "地上1.1m＋地中に入る分"],
  ["シュロ縄で結ぶ箇所", "52か所", "胴縁4段×立子13本"],
];

const DIM: string[][] = [
  ["親柱の上端", "120cm"],
  ["立子・間柱の上端", "110cm"],
  ["胴縁の最上段（4段目）", "77cm"],
  ["胴縁の3段目", "55cm"],
  ["胴縁の2段目", "33cm"],
  ["胴縁の最下段（1段目）", "11cm"],
];

const TOOL: string[][] = [
  ["竹ひきノコ", "竹を切る。普通のノコギリより刃が細かい"],
  ["キリまたは電動ドリル", "釘を打つ前に竹へ穴をあける"],
  ["げんのう", "胴縁を柱に釘で留める"],
  ["かけや・木づち", "柱や立子を地中に打ち込む"],
  ["水糸・水平器", "立子の頭の高さをそろえる"],
  ["突き棒", "柱の穴に戻した土を突き固める"],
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
  slug: "takegaki-tsukurikata",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "竹垣の作り方｜四つ目垣は柱を約1.8m間隔で立て、胴縁・立子の順に組む",
  breadcrumbLabel: "竹垣の作り方",
  tagChips: ["竹垣", "四つ目垣", "DIY", "シュロ縄", "和風の庭"],
  ldHeadline: "竹垣の作り方｜四つ目垣は柱を約1.8m間隔で立て、胴縁・立子の順に組む",
  ldDescription: "四つ目垣の材料・寸法・道具・手順を、日本造園組合連合会の手引と安中市の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        自分で竹垣を作る場合は、丸竹を格子に組む四つ目垣が基本になります。作業は<Hl>柱、横の竹（胴縁）、縦の竹（立子）、シュロ縄</Hl>の順です。群馬県安中市の資料は、柱を約1.8mの間隔で50cmほど埋め込み、立子を30cm間隔で表側と裏側に立てる例を示しています（出典：<a href={ANNAKA} className={A} target="_blank" rel="noopener noreferrer">安中市 生け垣の作り方（四つ目垣）（PDF）</a>、2026年12月16日確認）。
      </p>
      <p>
        造園職人の団体である日本造園組合連合会の手引には、幅1.8m・高さ1.2mの図面があります。この記事では、<Hl>図面の寸法から必要な本数を計算</Hl>し、作る順番に沿って説明します（出典：<a href={TEBIKI} className={A} target="_blank" rel="noopener noreferrer">日本造園組合連合会 造園初級技能の手引（PDF）</a>、2026年12月16日確認）。
      </p>
    </>
  ),
  conclusionTitle: "幅1.8mの四つ目垣に必要なのは、柱3本、横の竹4本、縦の竹13本です。柱の位置と高さを水糸で決めてから竹を取り付けると、仕上がりがそろいます。",
  conclusionBody: (
    <>
      <p className="mt-4">幅1.8mを1区画とした場合の材料は次のとおりです。</p>
      {table(["材料", "数", "1本の長さの目安"], PARTS)}
      <p className="text-xs mt-2 text-gray-600">日本造園組合連合会の詳細図から読み取った本数・寸法に、安中市の資料の埋め込み深さ50cmを足して当サイトで計算しました（2026年12月16日確認）。安中市の図では、立子の地中に入る部分を20cmとしています。切り損じに備え、竹は多めに用意します。</p>
      <p className="mt-6">地面から測った高さは次のとおりです。</p>
      {table(["部分", "地面からの高さ"], DIM)}
      <p className="text-xs mt-2 text-gray-600">出典：日本造園組合連合会「造園初級技能の手引」四つ目垣 詳細図。図面の間隔（下から11cm・22cm・22cm・22cm・33cm・10cm）を当サイトで足し上げました。</p>
    </>
  ),
  basicsHeading: "四つ目垣の構造と道具",
  basicsIntro: (
    <>
      <p>準備する道具は次のとおりです。どれも、日本造園組合連合会の教材で竹垣作りの工具として紹介されています。</p>
      {table(["道具", "使い道"], TOOL)}
      <p className="text-xs mt-2 text-gray-600">
        出典：<a href={WAZA} className={A} target="_blank" rel="noopener noreferrer">日本造園組合連合会 竹の技（PDF）</a>（2026年12月16日確認）
      </p>
    </>
  ),
  basicsLabel: "構造",
  basics: [
    {
      title: "親柱と間柱は丸太を使う",
      desc: "親柱には、通常スギやヒノキの焼き丸太を使います。安中市の資料は、防腐処理をした丸太を勧めています。親柱は間柱より10〜15cmほど高くします。",
    },
    {
      title: "間柱は長さに合わせて増やす",
      desc: "手引では、約3.6mの垣に1本、約5.4mなら2本と、1.8mごとに1本ずつ加えるのが一般的とされています。図面の幅1.8mの例は、中央に1本を入れて90cm間隔にしたものです。",
    },
    {
      title: "胴縁は4段が正式とされる",
      desc: "3段や5段で作る例もあります。胴縁どうしの間隔は「割間」と呼ばれ、四つ目垣の見た目を決める部分です。低い垣にする場合は、段数を減らして割間を整えます。",
    },
    {
      title: "立子は表と裏に交互に立てる",
      desc: "横の竹を、縦の竹で前後から挟む形になります。2本を1組にして立てる方法もあり、「吹き寄せ」と呼ばれます。",
    },
  ],
  stepsHeading: "四つ目垣の作り方（7つの手順）",
  stepsIntro: <p>柱が傾くと後の竹がすべて傾くため、柱を立てる工程に時間をかけます。</p>,
  steps: [
    {
      title: "両端の親柱を垂直に立てる",
      desc: "丸太は細いほう（末口）を上、太いほう（元口）を下にします。上下を逆にすると「逆杭」と呼ばれ、見た目のバランスが悪くなります。穴に土を戻しながら、突き棒で固めます。",
    },
    {
      title: "立子の頭の高さに水糸を張る",
      desc: "図面どおりに作る場合は、地面から110cmの高さです。水平器で確かめながら、2本の親柱の間に張ります。",
    },
    {
      title: "水糸に合わせて間柱を立てる",
      desc: "間柱は、横の竹の太さの分だけ後ろへ下げます。同じ線上に立てると、胴縁が間柱の所で前へ押し出されます。",
    },
    {
      title: "胴縁を上の段から順に釘で留める",
      desc: "竹に直接釘を打つと繊維に沿って割れるため、先にキリで穴をあけます。1段ごとに竹の太いほうと細いほうの向きを入れ替え、全体の太さの偏りをなくします。",
    },
    {
      title: "胴縁は芽を真横に向ける",
      desc: "竹は、芽の側から見ると真っすぐに、芽の脇から見ると節ごとに曲がって見えます。芽の向きを真横にすると、正面から見た線が真っすぐになります。",
    },
    {
      title: "立子を表側、裏側の順に打ち込む",
      desc: "上になる切り口は節の所で切ります（節止め）。水糸の高さに合わせて木づちで軽く打ち、両端と間柱の前には必ず表側の立子がくるように割り付けます。",
    },
    {
      title: "交点をすべてシュロ縄で結ぶ",
      desc: "2本取りの黒いシュロ縄で結ぶ「イボ結び」が基本です。2段目か3段目を、縄を続けて巻く「からげ結び」にする方法もあります。結んだ後に立子を左右に動かし、ぐらつく所は結び直します。",
    },
  ],
  ngHeading: "竹垣作りで避けたいこと",
  ngs: [
    {
      title: "普通のノコギリで一気に切ることは避けます",
      desc: "竹は繊維が細かく、表皮が硬いため、切り口がささくれます。竹ひきノコを使い、竹を少しずつ回しながら切ります。",
    },
    {
      title: "節の間で切ったまま上に向けないようにします",
      desc: "節と節の間で切ると、筒の中に雨水がたまります。立子の上端は節の位置で切り、ふさがった面を上にします。",
    },
    {
      title: "境界を確かめずに柱を立てることは避けます",
      desc: "隣地との境に作る場合は、境界標の位置を確認し、隣の人に伝えてから作業します。地中の配管の位置も、掘る前に調べておきます。",
    },
  ],
  proHeading: "業者に依頼したほうがよい竹垣",
  proParas: [
    <p key="1">
      竹をすき間なく並べる建仁寺垣や、細い材を柱の溝に差し込む御簾垣は、竹を割る・削る・溝を彫る工程が加わります。専用のナタやくり針も必要になるため、目隠しを目的にした竹垣は業者への依頼が現実的です。四つ目垣は格子の間から向こう側が見えるので、視線を遮る用途には向きません。目隠しの方法は<Link href="/mekakushi-niwaki/" className={A}>目隠しになる庭木の選び方</Link>もご覧ください。
    </p>,
    <p key="2">
      四つ目垣の前に苗木を植え、生垣の支えとして使う方法もあります。安中市の資料は、竹を組んだ後に木を植え、枝を刈り込んで水を与えるまでを一連の手順としています。植える木は<Link href="/ikegaki-shurui/" className={A}>生垣に向く木の種類</Link>で比べています。庭にある竹を材料にする場合は、切る時期を<Link href="/chikurin-teire/" className={A}>竹林の手入れ</Link>で確認してください。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={TEBIKI} className={A} target="_blank" rel="noopener noreferrer">日本造園組合連合会 造園初級技能の手引（平成23年・PDF）</a></li>
        <li><a href={WAZA} className={A} target="_blank" rel="noopener noreferrer">日本造園組合連合会 第2章 竹の技（PDF）</a></li>
        <li><a href={ANNAKA} className={A} target="_blank" rel="noopener noreferrer">安中市 生け垣の作り方（四つ目垣）（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "竹垣の設置や張り替えを業者に相談する",
  ctaText: "長い距離の竹垣や、傷んだ柱の入れ替えは、材料の運搬と穴掘りの負担が大きくなります。庭の工事に対応する業者を比較して依頼できます。",
  faqHeading: "竹垣の作り方でよくある質問",
  faqs: [
    {
      q: "初心者でも作れる竹垣はどれですか？",
      a: "四つ目垣です。日本造園組合連合会の初級者向けの手引でも、柵・垣根工事の最初の課題として取り上げられています。",
    },
    {
      q: "柱はどのくらい埋めますか？",
      a: "安中市の資料は50cmほどとしています。土が軟らかい場所では、穴の底と周りを突き固めてから竹を取り付けます。",
    },
    {
      q: "立子の間隔は何cmですか？",
      a: "安中市の資料は、30cm間隔で表側と裏側に立てるとしています。日本造園組合連合会の図面では、幅1.8mに13本が描かれ、表裏を合わせると約15cm間隔です。",
    },
    {
      q: "シュロ縄は黒と茶色のどちらを使いますか？",
      a: "竹垣には主に黒く染めた縄を使います。染めていない赤茶色の縄は、支柱の結束に使われることが多いとされています。",
    },
    {
      q: "竹に釘を打つと割れるのはなぜですか？",
      a: "竹の繊維が縦に通っているためです。釘を打つ位置に、先にキリで穴をあけておくと割れを防げます。",
    },
  ],
  related: [
    { href: "/wafu-niwa-teire/", label: "和風の庭の手入れ", desc: "竹垣の傷みの点検と年間の作業" },
    { href: "/ikegaki-fence-hikaku/", label: "生垣とフェンスの違い", desc: "目隠し・境界での選び方" },
    { href: "/chikurin-teire/", label: "竹林の手入れ", desc: "竹を切る時期と残す本数" },
    { href: "/wood-fence-rekka/", label: "ウッドフェンスの劣化", desc: "木製の柱と板の傷みのサイン" },
    { href: "/niwaki-shichu/", label: "庭木の支柱の立て方", desc: "丸太と竹を使う支え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
