import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/yurinoki-sentei/";
const A = "text-[#2D7F3E] underline";
const KUMA = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const ASHI = "https://www.city.ashiya.lg.jp/gairoju/documents/gairojyu_kihonsyo.pdf";
const SETA = "https://www.city.setagaya.lg.jp/documents/4728/29589_7.pdf";
const HRO5 = "https://www.hro.or.jp/upload/3323/gairoju05.pdf";
const SAIT = "https://www.pref.saitama.lg.jp/documents/4144/gairozyusenntei1.pdf";
const KOBE = "https://www.city.kobe.lg.jp/documents/3051/omonazyumoku.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "ユリノキの剪定｜時期は落葉後の11〜2月。夏は枝を透かすだけにし、ぶつ切りと強い切り詰めはしない｜お庭のミカタ",
  },
  description:
    "ユリノキの剪定時期と切り方を、熊本市・芦屋市・世田谷区・埼玉県などの資料をもとに整理しました。花芽を残す切り方、夏の枝透かし、大きくなりすぎた木を縮める方法と、庭木としての注意点をまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ユリノキの剪定",
    description:
      "芦屋市の街路樹の基本書は、ユリノキは台風時の枝折れ防止のため夏に枝透かしを行い、ぶつ切りと強剪定はしないとしています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["熊本市（樹種の特徴の表）", "11〜2月", "自然樹形を生かして枝抜き程度にとどめる"],
  ["熊本市（花木の表）", "11〜2月", "花芽は9〜10月に枝の先端にでき、5月に開花する"],
  ["芦屋市（夏期剪定）", "7月上旬〜9月上旬", "枝透かし。幼木の間は3年ごと、以降は毎年"],
  ["芦屋市（冬期剪定）", "11月下旬〜2月中旬", "込み合う枝を間引き、自然に近い骨格を作る"],
  ["世田谷区（手入時期）", "11〜3月", "作業の内容の記載はなし"],
];

const fact = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">資料</th>
          <th className="border px-2 py-2 text-left">時期</th>
          <th className="border px-2 py-2 text-left">作業の内容</th>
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
    <p className="text-xs mt-2 text-gray-600">芦屋市の時期は街路樹の管理を対象としたものです。庭木では、交通の支障より隣地や建物への張り出しを目安に判断します。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "yurinoki-sentei",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "ユリノキの剪定｜時期は落葉後の11〜2月。夏は枝を透かすだけにし、ぶつ切りと強い切り詰めはしない",
  breadcrumbLabel: "ユリノキの剪定",
  tagChips: ["ユリノキ", "冬の剪定", "枝透かし", "花芽", "高木"],
  ldHeadline: "ユリノキの剪定｜時期は落葉後の11〜2月。夏は枝を透かすだけにし、ぶつ切りと強い切り詰めはしない",
  ldDescription: "ユリノキの剪定の時期と切り方、大きくなりすぎた木の扱いを、公的な資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        ユリノキの剪定は、葉が落ちた後の<Hl>11〜2月</Hl>に行います。熊本市のガイドラインは、自然樹形を生かして枝抜き程度にとどめるとしています（出典：<a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a>、2026年12月16日確認）。
      </p>
      <p>
        夏にも枝を減らす場合は、混んだ枝を透かす作業に限ります。芦屋市の基本書は、<Hl>台風時の枝折れを防ぎ、葉の量を減らすために枝透かしを行い、ぶつ切りと強剪定はしない</Hl>としています（出典：<a href={ASHI} className={A} target="_blank" rel="noopener noreferrer">芦屋市 街路樹等維持管理基本書（PDF）</a>、2026年12月16日確認）。樹高30mに達する木のため、庭では若いうちから高さを管理します。
      </p>
    </>
  ),
  conclusionTitle: "骨格を整える剪定は冬に、風への備えは7〜9月上旬の枝透かしで行います。花を見たい木は、枝先を一律に切らず、付け根から枝を抜きます。",
  conclusionBody: (
    <>
      <p className="mt-4">熊本市・芦屋市・世田谷区の資料にあるユリノキの剪定時期を比べました。</p>
      {fact}
    </>
  ),
  basicsHeading: "ユリノキを剪定する前に確かめること",
  basicsIntro: <p>木の大きさと枝の性質について、4つに分けて整理します。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "30mまで育つ、生長の早い木",
      desc: "芦屋市の一覧は樹高を30mとしています。北海道の街路樹の資料も、高木となるため、できるだけ大きく育てられる場所に植えるとしています。",
    },
    {
      title: "風に弱い",
      desc: "熊本市の表では、風への強さは弱い区分です。葉も大きいため、枝が混んだまま台風の時期を迎えると、枝が折れやすくなります。",
    },
    {
      title: "花芽は枝の先にできる",
      desc: "花芽は9〜10月に先端の芽に作られます。秋から冬に枝先を全て切り詰めると、翌年5月の花が見られなくなります。",
    },
    {
      title: "葉の形から別名がある",
      desc: "神戸市の資料は、葉が半纏に似ることからハンテンボクとも呼ばれるとしています。苗や古い植栽図の表記が違う場合は、同じ木かどうかを確かめます。",
    },
  ],
  stepsHeading: "ユリノキを剪定する手順",
  stepsIntro: <p>冬に、低い位置から手が届く範囲で行う場合の流れです。</p>,
  steps: [
    {
      title: "保ちたい高さと幅を決める",
      desc: "埼玉県のマニュアルは、ユリノキの樹高に対する枝張りの比を0.6としています。高さ5mに抑える場合、枝の幅は3mほどが釣り合う計算です。",
    },
    {
      title: "枯れ枝と折れかけの枝を切る",
      desc: "枝の下に人や物がないことを確かめ、落ちやすい枝から外します。",
    },
    {
      title: "込み合う枝を付け根から抜く",
      desc: "同じ方向に重なる枝、内側へ向かう枝を選びます。若く細いうちに抜くほど、切り口が小さくて済みます。",
    },
    {
      title: "高さを下げるときは、上向きの枝に切り替える",
      desc: "埼玉県のマニュアルは、幹から出た上向きの若い枝を探し、そのすぐ上で幹を斜めに切って切り替える方法を示しています。横の枝も、下へ行くほど長く残します。",
    },
    {
      title: "夏は混んだ枝だけを透かす",
      desc: "7月上旬から9月上旬に、伸びて重なった枝を抜きます。木陰が残る程度にとどめます。",
    },
  ],
  ngHeading: "ユリノキの剪定で避けたいこと",
  ngs: [
    {
      title: "太い枝や幹をぶつ切りにすることは避けます",
      desc: "切り口の周りから枝が集まって伸び、樹形が崩れます。埼玉県のマニュアルも、単に頂部を切って高さをそろえる方法を勧めていません。",
    },
    {
      title: "落葉前の秋に枝先を刈り込むことは避けます",
      desc: "できたばかりの花芽を落とします。葉が落ちて枝の重なりが見えるようになってから作業します。",
    },
    {
      title: "狭い庭に新しく植えることは避けます",
      desc: "生長が早く、落葉の時期には大きな葉が一度に落ちます。庭の広さが足りない場合は、小さく育つ木を選びます。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      高さが3mを超えて脚立の上での作業が必要な場合や、幹を切り下げる場合は、業者への依頼を検討してください。花の時期と移植の時期は世田谷区の資料（出典：<a href={SETA} className={A} target="_blank" rel="noopener noreferrer">世田谷区「建築にともなう緑化のための植栽ガイドブック」掲載樹種特性表（PDF）</a>、2026年12月16日確認）、落葉時の注意は北海道立総合研究機構の資料（出典：<a href={HRO5} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場「北海道の街路樹」（PDF）</a>、2026年12月16日確認）によります。移植の適期は、世田谷区の表では3月〜4月上旬と11月〜12月上旬です。
    </p>,
    <p key="2">
      木を縮小する方法は埼玉県のマニュアル（出典：<a href={SAIT} className={A} target="_blank" rel="noopener noreferrer">埼玉県 街路樹剪定マニュアル（PDF）</a>、2026年12月16日確認）、樹種の説明は神戸市の資料（出典：<a href={KOBE} className={A} target="_blank" rel="noopener noreferrer">神戸市 街路樹に用いられる主な樹木（PDF）</a>、2026年12月16日確認）を参照しました。庭に合わない大きさになった場合は、<Link href="/takagi-sentei-kiken/" className={A}>高い木の剪定の危険</Link>と<Link href="/niwaki-hikuku-suru/" className={A}>庭木を低くする方法</Link>もあわせてご覧ください。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a></li>
        <li><a href={ASHI} className={A} target="_blank" rel="noopener noreferrer">芦屋市 街路樹等維持管理基本書（PDF）</a></li>
        <li><a href={SETA} className={A} target="_blank" rel="noopener noreferrer">世田谷区「建築にともなう緑化のための植栽ガイドブック」掲載樹種特性表（PDF）</a></li>
        <li><a href={HRO5} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場「北海道の街路樹」（PDF）</a></li>
        <li><a href={SAIT} className={A} target="_blank" rel="noopener noreferrer">埼玉県 街路樹剪定マニュアル（PDF）</a></li>
        <li><a href={KOBE} className={A} target="_blank" rel="noopener noreferrer">神戸市 街路樹に用いられる主な樹木（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったユリノキの剪定を業者に相談する",
  ctaText: "高所での作業と太い枝の処分が必要になるため、高木に対応できる業者を比較して見積もりを依頼できます。",
  faqHeading: "ユリノキの剪定でよくある質問",
  faqs: [
    {
      q: "ユリノキは夏に切ってもよいですか？",
      a: "芦屋市の基本書は、7月上旬から9月上旬に枝透かしを行うとしています。混んだ枝を抜く作業にとどめ、太い枝の切り詰めは冬に行います。",
    },
    {
      q: "ユリノキの花が咲きません。",
      a: "枝先の切り詰めが原因の一つとして考えられます。花芽は9〜10月に枝の先端に作られるため、冬は枝先を残して付け根から抜く剪定に変えます。木が若い場合は、育つまで待ちます。",
    },
    {
      q: "ユリノキは庭木に向きますか？",
      a: "芦屋市の一覧で樹高30mとされる高木のため、一般的な広さの庭では管理が難しくなります。すでに植えてある場合は、毎年の剪定で高さを抑えます。",
    },
    {
      q: "ユリノキの葉が落ちる時期の対策はありますか？",
      a: "北海道立総合研究機構の資料は、葉が大きいため落葉時に注意が必要としています。側溝や雨どいの近くに張り出した枝を、夏のうちに透かして量を減らします。",
    },
  ],
  related: [
    { href: "/takagi-sentei-kiken/", label: "高い木の剪定の危険", desc: "自分で切れる高さの目安" },
    { href: "/niwaki-hikuku-suru/", label: "庭木を低くする方法", desc: "高さを抑える切り方" },
    { href: "/keyaki-sentei/", label: "ケヤキの剪定", desc: "大きくなる落葉樹の枝抜き" },
    { href: "/icho-sentei/", label: "イチョウの剪定", desc: "円錐形の高木の管理" },
    { href: "/yanagi-sentei/", label: "柳の剪定", desc: "枝垂れを残す切り方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
