import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/tsuru-bara-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "つるバラの剪定｜時期は12月から2月末、古い枝を新しい枝に替えて45度に寝かせる｜お庭のミカタ" },
  description: "つるバラの剪定時期と切り方を解説します。葉が落ちた12月から2月末までに古い枝を切り、新しく伸びた枝を45度くらいに寝かせて留めます。花が咲かない原因、花後に切る位置も公的な園芸相談の回答をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "つるバラの剪定",
    description: "つるバラの剪定時期、切る枝と残す枝の見分け方、花を増やす誘引の角度、花後の切り方を公的な園芸相談の回答をもとに整理した記事です。",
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
  slug: "tsuru-bara-sentei",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "つるバラの剪定｜冬に切る枝・残す枝の見分け方と、花を増やす誘引の角度",
  breadcrumbLabel: "つるバラの剪定",
  tagChips: ["つるバラ", "剪定", "誘引", "12〜2月", "シュート"],
  ldHeadline: "つるバラの剪定｜冬に切る枝・残す枝の見分け方と、花を増やす誘引の角度",
  ldDescription: "つるバラの剪定時期、切る枝と残す枝の見分け方、花を増やす誘引の角度、花後の切り方を公的な園芸相談の回答をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">つるバラの剪定は、<Hl>葉が落ちた12月から2月末まで</Hl>に行います。大和市の園芸相談は「12月が良い」「2月末までに」と回答しています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a>、2026年12月29日確認）。</p>
    <p className="mb-4">切る量よりも、どの枝を残すかで翌年の花が決まります。古くなった枝を根元から出た新しい枝に入れ替え、残した枝を<Hl>45度くらいに寝かせて留める</Hl>と、枝の途中の節からも花が付きます（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "古い枝を減らし、新しい枝を斜めに寝かせます。残した枝から出る小枝は切り落としません。",
  conclusionBody: (<><p className="mt-4">冬に枝を分ける目安を、2つの園芸相談の回答からまとめました。</p>{table(["枝の種類", "冬の扱い", "理由"], [["根元から伸びた勢いのある新しい枝（シュート）", "残して、横から斜めに留める", "翌年、この枝の節から出る小枝に花が付く"], ["4年くらい以上たった古い枝", "新しい枝と入れ替えて切る", "花を付けるよい枝が出にくくなる"], ["褐色になり勢いの落ちた主枝", "根元からの新しい枝に交代させて切る", "株の勢いも弱るため"], ["株元付近から出た弱い枝", "付け根から切る", "翌年に必要な枝を充実させるため"], ["主枝から出た花の付く小枝", "込んだ所だけ間引く", "すべて切ると花が付かない"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a>、<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a>（2026年12月29日確認）。質問ごとの回答を、当サイトで枝の種類別に並べ直しました。</p></>),
  basicsHeading: "つるバラの花が付く場所と、木立ちのバラとの違い",
  basicsIntro: <p>木立ちのバラと同じように短く切り詰めると、つるバラは花を減らします。花の付く場所を知ってから切ってください。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "その年に伸びた枝には翌年に花が付く", desc: "新潟県都市緑花センターは、苗を植えて3mくらい伸びたのに咲かないという相談に、新しく伸びた枝には次の年に花が付くと回答しています。" },
    { title: "真上に伸ばすと先端だけに咲く", desc: "同センターは、枝を横から斜めの方向へ留めることが大切で、真上に向けておくと先端だけに咲くと説明しています。" },
    { title: "枝が古くなると花も勢いも衰える", desc: "毎年何本かの新しい枝を育てておき、古い枝と順に替えていきます。" },
    { title: "一季咲きの品種が多い", desc: "つるバラや原種系には、年に1回か2回だけ咲く品種も多くあります。四季咲きのバラの切り方をそのまま当てはめないようにします。" },
  ],
  stepsHeading: "つるバラの冬の剪定と誘引の手順",
  stepsIntro: <p>葉が落ちてから始めます。とげで手や腕を傷つけないように、前腕まで覆う革の手袋を使います。</p>,
  steps: [
    { title: "留めているひもを外し、枝を1本ずつほどく", desc: "からんだ枝を無理に引くと折れます。元の留め方が分かるように、外す前に写真を撮っておくと作業が進めやすくなります。" },
    { title: "枯れた枝と弱い枝を付け根から切る", desc: "枯れた枝、株元付近の弱い枝から減らすと、残す枝が見えてきます。" },
    { title: "古い枝を新しい枝と入れ替える", desc: "4年くらい以上たった枝を、根元から伸びた新しい枝と交代させます。新しい枝が少ない年は、古い枝を無理に減らしません。" },
    { title: "小枝の込んだ所を間引く", desc: "主枝から出た小枝は花の付く枝です。重なった所だけを減らします。" },
    { title: "残した枝を45度くらいに寝かせて留める", desc: "フェンスや支柱に沿わせ、枝と枝の間を空けて留めます。急に曲げず、少しずつ倒します。" },
    { title: "株元に元肥を与える", desc: "大和市の園芸相談は、冬に充実した枝を残して剪定し、元肥を施すよう回答しています。" },
  ],
  ngHeading: "つるバラの花が減る切り方",
  ngs: [
    { title: "主枝から出た小枝をすべて切ること", desc: "大和市の園芸相談は、つるから出た枝を剪定してしまうと花は付かないと回答しています。" },
    { title: "新しい枝を邪魔だからと根元で切ること", desc: "翌年以降に古い枝と入れ替える枝がなくなります。勢いのある枝は、冬まで支柱に仮留めしておきます。" },
    { title: "台木の芽を育て続けること", desc: "何年も花が咲かない株は、接ぎ木の台木が伸びていることがあります（大和市 園芸相談）。" },
    { title: "寒い地域で秋に切ること", desc: "冬の寒さが厳しい米国アイオワ州では、秋に切ると新しい芽が寒さで傷むため、芽が動き出す早春の剪定が勧められています。" },
  ],
  proHeading: "花後の手入れと、寒い地域での時期の考え方",
  proParas: [
    <p key="0">花が終わったら、花の下2〜3節で切り、新しい枝を出させます（大和市 園芸相談）。モッコウバラも、新しく伸びた枝ではなく2年目に出る小枝に咲くため、花が終わった枝を切り、込んだ部分を透かす程度にします（新潟県都市緑花センター）。</p>,
    <p key="1">12月から2月末という時期は、神奈川県大和市での回答です。雪の多い地域や寒さで枝先が枯れ込む地域では、枯れた部分を確かめられる早春まで待つ方法があります。<a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-roses" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Roses」</a>は、芽が動き始める頃に枯れた枝を取り除くよう案内しています。気候が日本と異なるため、月ではなく芽の様子を目安にしてください。地域ごとの違いは<Link href="/bara-fuyugoshi/" className={A}>バラの冬越し</Link>で説明しています。</p>,
    <p key="2">高い壁やアーチの上まで伸びた株は、はしごの上で太い枝を扱うことになります。とげのある枝が跳ね返ると危険なため、手の届かない部分は業者への依頼をご検討ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a>（質問ごとに受付時期を記載）</li>
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号86・87・122・128・132</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-roses" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Roses」</a>（英語・2025年2月更新。米国アイオワ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "つるバラの剪定と誘引を業者に相談する",
  ctaText: "株の数、枝が届いている高さ、フェンスやアーチの写真を伝えます。剪定だけか、枝を留め直す作業まで含むかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "つるバラの剪定でよくある質問",
  faqs: [
    { q: "つるバラの剪定時期はいつですか？", a: "葉が落ちた12月から2月末までです。大和市の園芸相談は12月を勧めています。寒さの厳しい地域では、芽が動き始める早春に枯れた枝を確かめてから切ります。" },
    { q: "つるバラが伸びるのに咲かないのはなぜですか？", a: "植えたばかりの株は、今年伸びた枝に翌年の花が付きます。枝が真上を向いている、小枝を切り落としている、台木が伸びているという原因も考えられます。" },
    { q: "つるバラは花が終わった後も切りますか？", a: "花の下2〜3節で切ります。株全体を切り詰める作業は冬に行います。" },
    { q: "枝は何度くらいに寝かせますか？", a: "新潟県都市緑花センターは45度くらいを目安としています。" },
    { q: "古い枝は何年で替えますか？", a: "4年くらい以上たった枝からは花を付けるよい枝が出にくいとされています。新しい枝の本数を見ながら、毎年少しずつ入れ替えます。" },
  ],
  related: [
    { href: "/mokkoubara-sentei/", label: "モッコウバラの剪定", desc: "初夏の花が終わった直後に切る" },
    { href: "/clematis-sentei/", label: "クレマチスの剪定", desc: "咲く時期で変わる冬の切り方" },
    { href: "/bara-nenkan-schedule/", label: "バラの年間スケジュール", desc: "月ごとの剪定・肥料・病害虫の作業" },
    { href: "/bara-teire-kihon/", label: "庭のバラの手入れの基本", desc: "四季咲きと一季咲きの違い" },
    { href: "/bara-fuyugoshi/", label: "バラの冬越し", desc: "雪への備えと地域で異なる剪定時期" },
    { href: "/bara-hiryo/", label: "バラの肥料と土", desc: "冬の元肥と追肥" },
    { href: "/tsuru-shokubutsu-kanri/", label: "ツル植物の管理の基本", desc: "フェンス・壁面の誘引と繁茂対策" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
