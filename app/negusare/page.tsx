import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/negusare/";
const A = "text-[#2D7F3E] underline";
const KUSA = "https://www.city.yamato.lg.jp/material/files/group/26/000050753.pdf";
const KANYO = "https://www.city.yamato.lg.jp/material/files/group/26/000050752.pdf";
const JIREI = "https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0566pdf/ks056607.pdf";
const KOHO = "https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0566pdf/ks056605.pdf";
const SHOGAI = "https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0566pdf/ks056608.pdf";
const FUKU = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "根腐れの原因と対処｜水の与え過ぎと水はけの悪さを直す。鉢は腐った根を取って植え替える｜お庭のミカタ",
  },
  description:
    "根腐れのサイン、原因、鉢植えの植え替え手順、庭木の水はけの直し方を、大和市の園芸相談・国土技術政策総合研究所・福岡県の資料をもとに整理しました。鉢植えと地植えに分けて、対処の違いを説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "根腐れの原因と対処",
    description:
      "根腐れは、湿り過ぎた土の中で根が傷む状態です。鉢植えは植え替え、庭木は土の水はけの改善が対処の中心になります。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["ポトス（鉢）", "葉に黒い点が出て黄色くなる", "水の与え過ぎ。回数を減らす", "大和市"],
  ["ポインセチア（鉢）", "葉が枯れて落ちる。1日おきに水やり", "1日おきでは多い。表面の土が乾いたら十分に与える。日当たりが強過ぎる可能性もある", "大和市"],
  ["クンシラン（鉢）", "育ちが悪い", "水はけが悪く根腐れ。大粒の赤玉土で植え替える", "大和市"],
  ["キキョウ", "増えない", "夏の水やりに注意。湿り過ぎると根が腐る", "大和市"],
  ["サワラの大木（庭園）", "葉の大きさと色の異常、樹勢の低下、コケ", "湿り過ぎと日照不足で根腐れ。土壌改良と施肥に効果", "国総研"],
];

const fact = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">植物</th>
          <th className="border px-2 py-2 text-left">症状・状況</th>
          <th className="border px-2 py-2 text-left">原因と対処</th>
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
    <p className="text-xs mt-2 text-gray-600">大和市の園芸相談の回答と、国土技術政策総合研究所の巨樹・老樹の事例を当サイトで要約しました。ポトスとポインセチアの回答は水の与え過ぎを指摘したもので、根腐れとは明記されていません。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "negusare",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "根腐れの原因と対処｜水の与え過ぎと水はけの悪さを直す。鉢は腐った根を取って植え替える",
  breadcrumbLabel: "根腐れ",
  tagChips: ["根腐れ", "水のやり過ぎ", "水はけ", "植え替え", "庭木"],
  ldHeadline: "根腐れの原因と対処｜水の与え過ぎと水はけの悪さを直す。鉢は腐った根を取って植え替える",
  ldDescription: "根腐れのサイン・原因・鉢植えと地植えの対処を、公的な資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        根腐れは、根が傷んで腐り、水や養分を吸えなくなった状態です。多くは<Hl>水の与え過ぎと、土の水はけの悪さ</Hl>から起こります。大和市の園芸相談は、育ちの悪いクンシランについて、水はけが悪く根腐れを起こしていると回答し、植え替えを勧めています（出典：<a href={KUSA} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《草花》（PDF）</a>、2026年12月16日確認）。
      </p>
      <p>
        見分けるときは、土の湿り具合を先に確かめます。<Hl>土が湿っているのに葉がしおれる、黄色くなって落ちる</Hl>場合は、水不足ではなく根の傷みが疑われます。この状態で水を足すと、さらに悪化します。
      </p>
    </>
  ),
  conclusionTitle: "まず水やりを止めて土を乾かします。鉢植えは腐った根を取り除いて新しい土に植え替え、庭木は水がたまる原因を取り除きます。",
  conclusionBody: (
    <>
      <p className="mt-4">公的な資料に掲載されている相談と事例を、症状と対処に分けて並べました。</p>
      {fact}
    </>
  ),
  basicsHeading: "根腐れの4つの原因",
  basicsIntro: <p>水やりだけが原因とは限りません。庭木では、土の固さや工事の影響も確認します。</p>,
  basicsLabel: "原因",
  basics: [
    {
      title: "土が乾く前に水を与えている",
      desc: "決まった曜日や1日おきの水やりでは、土が乾かないまま次の水が入ることがあります。回数ではなく、表面の乾きで判断します。",
    },
    {
      title: "土や鉢の水はけが悪い",
      desc: "古い土は粒が崩れて細かくなり、水が抜けにくくなります。受け皿の水をためたままにすることも、根を湿らせ続ける原因です。",
    },
    {
      title: "庭の土が踏み固められている",
      desc: "国土技術政策総合研究所の資料は、踏みつけや転圧で土が固まると、空気と水の通りが悪くなり、木の勢いが落ちるとしています。舗装や盛り土のやり過ぎも同じです。",
    },
    {
      title: "病原菌が根を腐らせている",
      desc: "水の問題だけでなく、菌が原因の根腐病もあります。福岡県の資料は、シャクナゲの根腐病が高温で湿った条件で多く、根が変色して腐り、地際の表皮が褐色になるとしています。",
    },
  ],
  stepsHeading: "鉢植えの根腐れの対処（植え替えの手順）",
  stepsIntro: <p>大和市の園芸相談にあるクンシランの植え替えを基に、鉢植えの手順を整理しました。適した時期と土は植物によって異なります。</p>,
  steps: [
    {
      title: "水やりを止め、土の湿りを確かめる",
      desc: "受け皿の水を捨て、雨の当たらない明るい日陰に移します。指を土に入れ、中まで湿っているかを確認します。",
    },
    {
      title: "鉢から抜き、外側の固まった根をほぐす",
      desc: "鉢の縁をたたいて株を抜きます。根を強く引かず、外側の固まりから順にほぐします。",
    },
    {
      title: "腐った根を取り除く",
      desc: "茶色や黒に変わり、触ると崩れる根を切ります。張りのある根は残します。",
    },
    {
      title: "鉢底石を2〜5cm入れて植える",
      desc: "大和市の回答では、新しい鉢に鉢底石を2〜5cmほど入れ、根鉢を置いて、すき間に用土を流し込みます。大き過ぎる鉢は土が乾きにくいため避けます。",
    },
    {
      title: "肥料は根が落ち着いてから与える",
      desc: "クンシランの例では、植え替えの約1か月後から固形の肥料を月1回与えるとしています。植え替えた直後には与えません。",
    },
  ],
  ngHeading: "根腐れのときに避けたいこと",
  ngs: [
    {
      title: "しおれた葉を見て水を足すことは避けます",
      desc: "根が吸えないためにしおれている場合、水を増やすと土の中の空気がさらに減ります。土の湿りを確かめてから判断します。",
    },
    {
      title: "弱った株に肥料や活力剤を重ねて与えることは避けます",
      desc: "傷んだ根には負担になります。新しい葉が動き出すまで待ちます。",
    },
    {
      title: "菌が疑われる株の土を使い回すことは避けます",
      desc: "福岡県の資料は、根腐病の菌が土の中と病気の株の中に残るとし、病気の株の除去と、病気のない土への植え付けを挙げています。",
    },
  ],
  proHeading: "庭木の根腐れと、業者に相談する目安",
  proParas: [
    <p key="1">
      地面に植えた木は、掘り上げて根を洗うことが難しいため、水を抜く方法を考えます。国土技術政策総合研究所の資料は、土の表面の水を溝で流す方法、地中に管を埋めて余分な水を流す方法、水を通さない層に縦穴を開けて下へ抜く方法の3つを示しています（出典：<a href={KOHO} className={A} target="_blank" rel="noopener noreferrer">国総研資料 第566号 保全対策の方法（PDF）</a>、2026年12月16日確認）。庭の水たまりの原因の調べ方は<Link href="/niwa-mizuhake/" className={A}>庭の水はけ改善</Link>で説明しています。
    </p>,
    <p key="2">
      葉が小さくなる、枝先から枯れる、根元にコケが増えるといった変化が木全体に及ぶ場合は、根の範囲を掘って確かめる必要があります。サワラの事例でも、根腐れに加えて根元の空洞の腐朽が進んでいました（出典：<a href={JIREI} className={A} target="_blank" rel="noopener noreferrer">国総研資料 第566号 保全対策事例（PDF）</a>、2026年12月16日確認）。大きな木は倒れるおそれもあるため、自分で掘らずに業者へ相談してください。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={KUSA} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《草花》（PDF）</a></li>
        <li><a href={KANYO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《観葉》（PDF）</a></li>
        <li><a href={KOHO} className={A} target="_blank" rel="noopener noreferrer">国土技術政策総合研究所 国総研資料 第566号 保全対策の方法（PDF）</a></li>
        <li><a href={JIREI} className={A} target="_blank" rel="noopener noreferrer">同 保全対策事例（PDF）</a></li>
        <li><a href={SHOGAI} className={A} target="_blank" rel="noopener noreferrer">同「樹木が受ける障害」（PDF）</a></li>
        <li><a href={FUKU} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "弱った庭木の状態の確認を業者に相談する",
  ctaText: "土の水はけや根の傷みが疑われる庭木は、木の状態を見て原因を説明できる業者を比較して依頼できます。",
  faqHeading: "根腐れでよくある質問",
  faqs: [
    {
      q: "根腐れした植物は復活しますか？",
      a: "健全な根が残っていれば、回復する可能性があります。腐った根を取り除いて新しい土に植え替え、乾いてから水を与えます。根のほとんどが崩れている株は、回復が難しくなります。",
    },
    {
      q: "水切れと根腐れはどう見分けますか？",
      a: "土の湿りで見分けます。土が乾いていて、水を与えると葉が戻る場合は水切れです。土が湿っているのに葉が戻らない場合は、根の傷みを疑います。",
    },
    {
      q: "水やりは何日おきにすればよいですか？",
      a: "日数では決めません。大和市の園芸相談は、ポインセチアについて、表面の土が乾いたら十分に与え、1日おきでは多過ぎると回答しています。",
    },
    {
      q: "庭木も根腐れしますか？",
      a: "地植えの木でも起こります。国の事例集には、伏流水で土が湿り過ぎ、日照も不足したサワラの大木が根腐れを起こした例があります。",
    },
    {
      q: "根腐病と根腐れは同じですか？",
      a: "根腐病は、病原菌による病気の名前です。根腐れは、水の与え過ぎなども含めて根が腐った状態を広く指します。周りの株にも同じ症状が広がる場合は、病気を疑います。",
    },
  ],
  related: [
    { href: "/hachiue-uekae-jiki/", label: "鉢植えの植え替え時期", desc: "庭木14種類の早見表と根詰まりのサイン" },
    { href: "/bara-hachiue/", label: "バラの鉢植えと植え替え", desc: "時期・頻度・鉢の大きさ" },
    { href: "/niwaki-mizuyari/", label: "庭木の水やり", desc: "季節と時間帯ごとの考え方" },
    { href: "/niwaki-ha-shioreru/", label: "葉がしおれる・垂れ下がる", desc: "水切れと根の傷みの見分け方" },
    { href: "/niwa-mizuhake/", label: "庭の水はけ改善", desc: "水たまりの原因と排水の方法" },
    { href: "/hachiue-jiue-uekae/", label: "鉢植えから地植えへの植え替え", desc: "根鉢のほぐし方と植え穴の準備" },
    { href: "/shirakinubyo/", label: "白絹病", desc: "地際から株が枯れる土の病気" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
