import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/monkuro-shachihoko/";
const A = "text-[#2D7F3E] underline";
const NILIM = "https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0669pdf/ks066916.pdf";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const FUKUOKA = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "モンクロシャチホコの幼虫は8〜9月にサクラの葉を食べる｜集まっているうちに枝ごと除去、冬は根元の落ち葉ごと蛹を処分｜お庭のミカタ",
  },
  description:
    "サクラやウメの葉を食べるモンクロシャチホコの幼虫について、発生時期、見分け方、駆除の方法を、国土技術政策総合研究所と福岡県の資料をもとに整理しました。サクラに付くほかの毛虫との違いも表にまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "モンクロシャチホコ",
    description:
      "福岡県は、モンクロシャチホコの孵化幼虫が8〜9月に加害し、集合幼虫は枝ごと除去するとしています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["モンクロシャチホコ", "年1回", "8月下旬にふ化し、8〜9月に加害", "3齢まで集団、その後分散", "土中で蛹", "国総研・福岡県"],
  ["アメリカシロヒトリ", "年2回（一部9月に第3化）", "成虫は5月と7〜8月", "5齢までは糸を張った巣で集団、6齢以降は単独", "蛹", "福岡県"],
  ["イラガ", "年1〜2回", "幼虫は6〜9月（熊本市）", "（集団の記載なし）", "枝の固いマユの中", "国総研・福岡県"],
  ["マイマイガ", "年1回", "4月頃ふ化", "若い幼虫は糸でぶら下がり風で分散", "樹幹の卵塊", "国総研"],
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">虫</th>
          <th className="border px-2 py-2 text-left">発生回数</th>
          <th className="border px-2 py-2 text-left">幼虫・成虫の時期</th>
          <th className="border px-2 py-2 text-left">幼虫の行動</th>
          <th className="border px-2 py-2 text-left">冬の姿</th>
          <th className="border px-2 py-2 text-left">資料</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.join("|")}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年12月14日に、国土技術政策総合研究所 資料第669号の参考資料「街路樹に見られる害虫」（PDF）と、福岡県「【花き花木】病害虫・雑草の発生生態と防除」（PDF）のサクラ・共通の項を開き、サクラの葉を食べる毛虫を当サイトで並べました。イラガの幼虫の時期は<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a>によります。地域や年によって時期は前後します。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "monkuro-shachihoko",
  published: "2026-12-14",
  updatedLabel: "2026年12月14日",
  h1: "モンクロシャチホコの幼虫は8〜9月にサクラの葉を食べる｜集まっているうちに枝ごと除去、冬は根元の落ち葉ごと蛹を処分",
  breadcrumbLabel: "モンクロシャチホコ",
  tagChips: ["モンクロシャチホコ", "サクラの毛虫", "毛虫", "庭木の害虫", "バラ科"],
  ldHeadline: "モンクロシャチホコの幼虫は8〜9月にサクラの葉を食べる｜集まっているうちに枝ごと除去、冬は根元の落ち葉ごと蛹を処分",
  ldDescription:
    "モンクロシャチホコの幼虫の時期・見分け方・駆除の方法を、国と県の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        夏の終わりにサクラの葉が急に減り、黒っぽい毛虫が並んでいる場合は、モンクロシャチホコの可能性があります。福岡県の資料は、<Hl>年1化で成虫は7〜8月頃現れ、孵化幼虫が8〜9月に加害する</Hl>とし、加害樹種にサクラ類、ボケ、アンズ、カイドウ、ナシ、ビワを挙げています（出典：<a href={FUKUOKA} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a>、2026年12月14日確認）。
      </p>
      <p>
        同じ資料は防除法として、<Hl>集合幼虫を枝ごと除去すること、越冬期に地際の蛹を落葉ごと集めて処分すること</Hl>の2つを挙げています。本記事では、見分け方と時期ごとの対処を整理します。
      </p>
    </>
  ),
  conclusionTitle: "8月下旬から9月は、幼虫が集まっているうちに付いた枝ごと切り取ります。分散した後に取りきれなかった場合は、冬に根元の落ち葉と土の浅い所にいる蛹を集めて処分します。",
  conclusionBody: (
    <>
      <p>サクラの葉を食べる主な毛虫の違いは、次のとおりです。</p>
      {table}
      <p className="mt-4">
        国土技術政策総合研究所は、モンクロシャチホコは<Hl>サクラにときどき異常発生し、葉を食い尽くすことがある</Hl>としています（出典：<a href={NILIM} className={A} target="_blank" rel="noopener noreferrer">国総研 資料第669号 街路樹に見られる害虫（PDF）</a>、2026年12月14日確認）。8〜9月は、サクラやウメの枝先の葉裏をこまめに確かめてください。
      </p>
    </>
  ),
  basicsHeading: "モンクロシャチホコについて確認しておきたい5つの点",
  basicsIntro: <p>国と県の資料にある内容を項目ごとに整理しました。</p>,
  basicsLabel: "特徴",
  basics: [
    {
      title: "付くのはサクラなどバラ科の木",
      desc: "国総研は主な加害樹にサクラ、ウメ、カイドウ、ナシ、リンゴなどバラ科植物を挙げています。福岡県はボケ、アンズ、ビワも挙げています。",
    },
    {
      title: "育つと赤褐色から紫黒色に変わる",
      desc: "国総研によると、頭部は黒色、胴部ははじめ赤褐色で、成長すると紫黒色に変わり、黄白色の長毛を密生させます。成熟すると体長約50mm（福岡県は55mm）に達します。",
    },
    {
      title: "頭と尾を反らせて止まる",
      desc: "福岡県は、頭胸部と尾部を背方にそり返して静止するとしています。枝に並んで同じ姿勢をとっていれば、見分ける手がかりになります。",
    },
    {
      title: "若いうちは集団で、育つと分散する",
      desc: "国総研は、成虫が葉裏に約30粒の卵を塊状に産み、幼虫は3齢まで集団で食害し、その後に分散するとしています。",
    },
    {
      title: "秋に土に降りて蛹で冬を越す",
      desc: "国総研は、10月ごろ地上に降り、土中で繭を作って蛹化し、蛹で越冬するとしています。福岡県は9〜10月に土中の浅い場所で蛹化越冬するとしています。",
    },
  ],
  stepsHeading: "時期ごとの対処の手順",
  stepsIntro: <p>福岡県の防除法を、家庭の庭の作業順に並べました。</p>,
  steps: [
    {
      title: "7〜8月は、葉裏の卵の塊と食べ跡を見る",
      desc: "成虫は7〜8月に現れて葉裏に卵を産みます。サクラ・ウメの枝先の葉裏を確かめ、葉が透けたり縁から欠けたりしている枝を探します。",
    },
    {
      title: "8月下旬〜9月は、集まっている幼虫を枝ごと切り取る",
      desc: "長袖と手袋を着け、幼虫が集まった枝を切って袋に受けます。3齢を過ぎると分散するため、見つけた日に作業するのが目安です。",
    },
    {
      title: "分散した後は、目に付く幼虫を取り除く",
      desc: "高い枝まで広がった場合は、脚立で無理をせず、業者への相談を考えます。",
    },
    {
      title: "冬は、根元の落ち葉ごと蛹を集める",
      desc: "福岡県は、越冬期に地際の蛹を落葉ごと集めて処分するとしています。木の根元の落ち葉と、浅い土の中を確かめます。",
    },
  ],
  ngHeading: "モンクロシャチホコで避けたいこと",
  ngs: [
    {
      title: "分散するまで様子を見ることは避けます",
      desc: "集団でいる時期は枝ごと取り除けますが、分散すると取り残しが増えます。",
    },
    {
      title: "太い枝を切って幼虫を取ることは避けます",
      desc: "熊本市の樹木管理ガイドラインは、サクラ類は太い枝の切口から腐朽菌が入りやすいとしています。幼虫が付いた細い枝先だけを切ります。剪定の考え方は桜の剪定の記事にまとめています。",
    },
    {
      title: "実を食べる木に、樹木用の薬剤を使うことは避けます",
      desc: "ウメ・ナシ・ビワなど実を食べる木では、その果樹に登録のある薬剤かどうかを農薬のラベルで確認してください。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      大きく育ったサクラの高い枝に幼虫が広がっている場合や、毎年のように葉が食べ尽くされる場合は、庭木の消毒や剪定を行う業者に相談してください。「サクラに黒い毛虫が集まっている」「木の高さ」を先に伝えると、作業方法と見積もりを確認しやすくなります。
    </p>,
    <p key="2">
      サクラの手入れは<Link href="/sakura-sentei/" className={A}>桜（サクラ）の剪定</Link>と<Link href="/sakura-byoki/" className={A}>桜の病気</Link>に、春に出る毛虫は<Link href="/maimaiga-yochu/" className={A}>マイマイガの幼虫</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "毛虫の駆除や剪定を業者に相談する",
  ctaText: "高い枝の毛虫取りや、毎年葉が食べられる木の手入れは、対応できる業者を比較して相談できます。",
  faqHeading: "モンクロシャチホコでよくある質問",
  faqs: [
    {
      q: "モンクロシャチホコはいつ出ますか？",
      a: "福岡県の資料は、成虫は7〜8月頃に現れ、孵化幼虫が8〜9月に加害するとしています。国総研は8月下旬に孵化するとしています。",
    },
    {
      q: "モンクロシャチホコに毒はありますか？",
      a: "国総研と福岡県の資料は、いずれも食葉性の害虫として記載しており、毒の記載はありません。ただし毛の多い虫なので、作業には手袋を使ってください。",
    },
    {
      q: "どの木に付きますか？",
      a: "国総研はサクラ、ウメ、カイドウ、ナシ、リンゴなどバラ科植物、福岡県はサクラ類、ボケ、アンズ、カイドウ、ナシ、ビワを挙げています。",
    },
    {
      q: "秋に毛虫がいなくなったら終わりですか？",
      a: "10月ごろ土に降りて蛹で冬を越します。福岡県は越冬期に地際の蛹を落葉ごと集めて処分するとしています。",
    },
  ],
  related: [
    { href: "/sakura-sentei/", label: "桜（サクラ）の剪定", desc: "太い枝を切らない手入れの考え方" },
    { href: "/maimaiga-yochu/", label: "マイマイガの幼虫", desc: "春にサクラなどの葉を食べる毛虫" },
    { href: "/iraga-yochu/", label: "イラガの幼虫", desc: "とげのある幼虫の時期とマユの取り方" },
    { href: "/boke-sodatekata/", label: "ボケの育て方", desc: "モンクロシャチホコが付くバラ科の花木" },
    { href: "/kemushi-chui/", label: "毛虫に触れたときの注意と予防", desc: "初期対応と医療機関に相談する目安" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
