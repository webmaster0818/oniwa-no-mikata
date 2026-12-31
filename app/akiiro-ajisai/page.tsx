import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/akiiro-ajisai/";
const A = "text-[#2D7F3E] underline";
const RONBUN = "https://agriknowledge.affrc.go.jp/RN/2010940816.pdf";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=18";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";
const SAKAI = "https://water.city.sakai.lg.jp/material/files/group/15/1ajisainosodatekata.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "秋色アジサイとは｜夏の花が緑になった後、秋に赤〜青紫へ色づいたもの。光が当たらない部分は色づかない｜お庭のミカタ",
  },
  description:
    "秋色アジサイの色が変わる仕組みと、夏の花色ごとの秋の色、色づきを助ける花房の扱い、翌年の花を残す切り方を、栃木県農業試験場などの研究論文と緑花センター・大和市・堺市の資料をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "秋色アジサイとは",
    description: "夏に赤や青で咲いた花が緑色に変わり、秋に赤色や紫色を重ねて発色したものです。光の当たり方で色づきが変わります。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const COLOR: string[][] = [
  ["赤色", "赤色"],
  ["紫色", "赤紫色"],
  ["青色", "青紫色"],
];

const CUT: string[][] = [
  ["花後すぐに切る", "できない", "花芽ができる前に切るため、咲きやすい"],
  ["半分の枝だけ花後に切り、残りの花を秋まで置く", "残した枝で楽しめる", "花後に切った枝で花を見込める"],
  ["すべての花を秋まで置き、秋は花だけを取る", "株全体で楽しめる", "枝を切り詰めなければ花芽が残る"],
  ["秋に枝を短く切り戻す", "切り花にできる", "花芽を落とし、翌年は咲かないことがある"],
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
  slug: "akiiro-ajisai",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "秋色アジサイとは｜夏の花が緑になった後、秋に赤〜青紫へ色づいたもの",
  breadcrumbLabel: "秋色アジサイとは",
  tagChips: ["秋色アジサイ", "アンティークアジサイ", "花色", "剪定", "西洋アジサイ"],
  ldHeadline: "秋色アジサイとは｜夏の花が緑になった後、秋に赤〜青紫へ色づいたもの",
  ldDescription: "秋色アジサイの色が変わる仕組みと、翌年の花を残す切り方を、研究論文と自治体などの資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        秋色アジサイは、品種の名前ではなく花の状態を指す言葉です。栃木県農業試験場などの研究論文は、<Hl>夏に赤色や青色で咲いたがく片が、時間とともに緑色へ変わり、秋に緑色へ重ねて再び赤色や紫色を発色したもの</Hl>と説明しています。アンティークアジサイとも呼ばれます（出典：<a href={RONBUN} className={A} target="_blank" rel="noopener noreferrer">小玉ほか「秋色アジサイがく片における色素合成と発色機構」園芸学研究21巻1号（PDF）</a>、2026年12月16日確認）。
      </p>
      <p>
        庭のアジサイで楽しむ場合は、花を秋まで残すことになります。一方で、翌年の花を咲かせる剪定は花後すぐが適期です。<Hl>秋まで残した枝は短く切り戻さず、花だけを取る</Hl>と両立しやすくなります。
      </p>
    </>
  ),
  conclusionTitle: "秋色にしたい花は切らずに残し、葉や隣の花の陰にならないようにします。秋に枝を深く切ると翌年の花芽を落とすため、残す枝と花後に切る枝を分けておきます。",
  conclusionBody: (
    <>
      <p className="mt-4">切り方ごとに、秋色の楽しみ方と翌年の花への影響を比べました。</p>
      {table(["切り方", "秋色の花", "翌年の花"], CUT)}
      <p className="text-xs mt-2 text-gray-600">
        <a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A アジサイ</a>と<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>の剪定の回答をもとに、当サイトで整理しました（2026年12月16日確認）。花のつき方は品種で異なります。
      </p>
    </>
  ),
  basicsHeading: "秋色に変わる仕組みと、夏の花色との関係",
  basicsIntro: (
    <>
      <p>論文では、12の品種・系統を使い、夏の花色と秋の花色を比べています。</p>
      {table(["夏の花色", "秋の花色"], COLOR)}
      <p className="text-xs mt-2 text-gray-600">出典：園芸学研究21巻1号 73〜81ページ（2022年）。ガラス温室で育てた株の結果です。</p>
    </>
  ),
  basicsLabel: "仕組み",
  basics: [
    {
      title: "夏とは別の色素ができる",
      desc: "夏の花色を担う色素はデルフィニジン系、秋の花色を担う色素はシアニジン系のアントシアニンです。夏の色が残っているのではなく、一度緑色になった後に新しい色素が作られます。",
    },
    {
      title: "秋の色は夏より赤みを帯びる",
      desc: "色素の種類が変わるため、同じ花でも秋は赤みが強くなります。夏のような鮮やかな青色は、秋には見られません。",
    },
    {
      title: "外側の縁から色づく",
      desc: "秋の色はがく片の外側から始まり、内側よりも外側が濃くなります。外側が赤色や青紫色、内側が緑色のままの花もあります。",
    },
    {
      title: "重なって陰になった部分は緑のまま残る",
      desc: "ほかのがく片が重なった部分には色がつきません。論文は、秋の発色には光が必要であることが示唆されたとしています。この現象は八重咲きの品種で目立ちます。",
    },
  ],
  stepsHeading: "庭のアジサイを秋まで残す手順",
  stepsIntro: <p>色づきに必要な光を確保しながら、翌年の花芽を守る順番で進めます。</p>,
  steps: [
    {
      title: "花後に、残す枝と切る枝を決める",
      desc: "株の半分ほどは花の下2節くらいの位置で切り、残りの花を秋まで置きます。新潟県都市緑花センターは、株を低くしたい場合に、全部を一度に切らず半分だけ切り詰める方法を回答しています。この考え方を秋色にも応用します。",
    },
    {
      title: "残した花に光が当たるようにする",
      desc: "花房を覆っている葉や、隣の枝と重なっている所をほぐします。花房の内側は光が届きにくいため、緑色が残ることも見込んでおきます。",
    },
    {
      title: "夏の間は土を乾かさない",
      desc: "堺市の資料は、アジサイは水を好み、夏場は1日に2回以上の水やりが必要な場合もあるとしています。葉先の枯れは、乾き過ぎの合図です。",
    },
    {
      title: "病気の花と枯れた花は残さない",
      desc: "茶色く乾いた花や、白い粉・黒い斑点の出た葉がある枝は、秋まで待たずに取り除きます。緑色に変わっていく花と、傷んで茶色になった花を分けて見ます。",
    },
    {
      title: "色づきを楽しんだら、花のすぐ下で切る",
      desc: "観賞を終えた花は、花首の近くで切ります。大和市の園芸相談は、秋から年末に乱れた枝を切りたくなった場合、枝先を一斉に切らず間引き剪定を行うよう回答しています。",
    },
  ],
  ngHeading: "秋色アジサイを楽しむときに避けたいこと",
  ngs: [
    {
      title: "秋に株全体を丸く刈り込むことは避けます",
      desc: "大和市の回答では、8〜12月に剪定すると、できた花芽がなくなり翌年の開花が望めなくなるとされています。形を整える剪定は、翌年の花後まで待ちます。",
    },
    {
      title: "青い秋色を期待して土を変えることは避けます",
      desc: "夏に青く咲く株でも、秋は青紫色までです。土の酸度を調整しても、論文で示された範囲を超える鮮やかな青色にはなりません。",
    },
    {
      title: "緑色になった花を病気と決めつけないようにします",
      desc: "開花後に緑色へ変わるのは、アジサイの通常の変化です。ただし、咲き始めから緑色で葉のような形の花になる場合は、別の病気の可能性があります。",
    },
  ],
  proHeading: "緑色のまま咲く株と、大株の扱い",
  proParas: [
    <p key="1">
      花が最初から緑色で、葉のような形に変わっている株は、<Link href="/ajisai-byoki/" className={A}>アジサイの病気</Link>で説明している葉化病の症状と照らし合わせてください。秋色への変化とは異なり、株ごと取り除く対応が必要になります。
    </p>,
    <p key="2">
      寒風に当たる庭では、枝先から枯れることがあります。堺市の資料は、半日程度日が当たり、寒風を避けられる場所を勧めています（出典：<a href={SAKAI} className={A} target="_blank" rel="noopener noreferrer">堺市 アジサイの育て方（PDF）</a>、2026年12月16日確認）。背丈を超えた株の切り戻しや、数株をまとめて低くする作業は、翌年の花を残す枝の指定とあわせて業者に相談できます。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={RONBUN} className={A} target="_blank" rel="noopener noreferrer">小玉雅晴・井上博道・中山真義「秋色アジサイがく片における色素合成と発色機構」園芸学研究21巻1号（農林水産省 AgriKnowledge・PDF）</a></li>
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A アジサイ</a></li>
        <li><a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a></li>
        <li><a href={SAKAI} className={A} target="_blank" rel="noopener noreferrer">堺市上下水道局 アジサイの育て方（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "伸び過ぎたアジサイの剪定を業者に相談する",
  ctaText: "秋色の花を残したい枝と、低くしたい枝を伝えて依頼できます。低木の手入れに対応する業者を比較してご検討ください。",
  faqHeading: "秋色アジサイでよくある質問",
  faqs: [
    {
      q: "秋色アジサイは専用の品種ですか？",
      a: "秋に色づいた花の状態を指す言葉です。論文の試験では、使用した12の品種・系統のいずれも秋の色を発色しています。",
    },
    {
      q: "白いアジサイも秋色になりますか？",
      a: "今回の論文で調べたのは、夏に赤色・紫色・青色で咲く品種です。白色で咲く品種の結果は示されていません。縁が白い品種では、白い部分も秋に色づいたとされています。",
    },
    {
      q: "秋色アジサイはいつ切りますか？",
      a: "花を取るだけであれば、色づきを楽しんだ後に花首の近くで切ります。枝を短くする剪定は、翌年の花後に行います。",
    },
    {
      q: "花を秋まで残すと翌年咲かなくなりますか？",
      a: "枝を切らずに残すこと自体では、花芽は落ちません。新潟県都市緑花センターも、切らなくても花をつけると回答しています。秋以降に枝を短く切ると、花芽を失います。",
    },
    {
      q: "花の一部だけ緑色なのはなぜですか？",
      a: "がく片が重なり、光が届かない部分は色がつかないためです。八重咲きの品種では特に残りやすくなります。",
    },
  ],
  related: [
    { href: "/yamaajisai-sentei/", label: "ヤマアジサイの剪定", desc: "花の下1節を切り、古い枝は株元から更新" },
    { href: "/pyramid-ajisai/", label: "ピラミッドアジサイの剪定と育て方", desc: "早春に枝を選んで切る" },
    { href: "/annabelle-sentei/", label: "アナベルの剪定", desc: "冬の終わりに地際まで切れる種類" },
    { href: "/kashiwaba-ajisai-sentei/", label: "カシワバアジサイの剪定", desc: "花後の7月中に3枚目の葉の上で切る" },
    { href: "/ajisai-sentei-kanri/", label: "アジサイの剪定と管理", desc: "花後の切り方と年間の手入れ" },
    { href: "/ajisai-uekae/", label: "アジサイの植え替え", desc: "時期・頻度・土の配合" },
    { href: "/ajisai-byoki/", label: "アジサイの病気", desc: "花が緑のまま葉のようになる葉化病" },
    { href: "/haiiro-kabibyo/", label: "灰色かび病", desc: "咲き終わった花に出やすいかび" },
    { href: "/niwaki-mizuyari/", label: "庭木の水やりの基本", desc: "夏の乾燥を防ぐ与え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
