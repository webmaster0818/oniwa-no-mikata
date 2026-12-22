import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/sakaki-sodatekata/";
const A = "text-[#2D7F3E] underline";
const KUMA = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const WAKA = "https://www.pref.wakayama.lg.jp/prefg/070100/070109/gaiyou/006/seika/pamphlet/d00157498_d/fil/wakayama_sakaki.pdf";
const YAMA = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";
const FUKU = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "サカキ（榊）の育て方｜日陰に植えて風通しを保つ。剪定は5〜6月と9〜10月、挿し木は6月が目安｜お庭のミカタ",
  },
  description:
    "サカキの植え場所、剪定の時期と切り方、挿し木、葉に白い斑点が出る虫の対処を、和歌山県林業試験場・熊本市・大和市・福岡県の資料をもとに整理しました。神棚に供える枝を庭で育てる場合の仕立て方もまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "サカキの育て方",
    description:
      "熊本市のガイドラインは、サカキの剪定時期を5〜6月と9〜10月とし、自然に樹形が整うため枝抜き程度でよいとしています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["日当たり", "陰", "熊本市"],
  ["土の湿り気", "中間", "熊本市"],
  ["寒さ・風", "寒さには強い。風には中程度", "熊本市"],
  ["樹形と生長", "円錐形。生長は中程度", "熊本市"],
  ["剪定の時期", "5〜6月、9〜10月", "熊本市"],
  ["高さの止め方", "主幹を2.5〜3.0mで切り、残した枝を横に伸ばす", "和歌山県"],
  ["挿し木", "普通は6月。地温が20℃以上必要", "大和市（ホンサカキ）"],
  ["ヨコバイの多い時期", "成虫は5月・8月・10月", "和歌山県"],
  ["グンバイムシの時期", "5〜9月", "福岡県"],
];

const fact = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">資料にある内容</th>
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
    <p className="text-xs mt-2 text-gray-600">熊本市の日当たり・湿り気・寒さ・風・生長は、ガイドライン巻末の表の区分を読み取ったものです。和歌山県の資料は、山で枝を出荷するサカキ林の管理を説明したものです。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "sakaki-sodatekata",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "サカキ（榊）の育て方｜日陰に植えて風通しを保つ。剪定は5〜6月と9〜10月、挿し木は6月が目安",
  breadcrumbLabel: "サカキの育て方",
  tagChips: ["サカキ", "榊", "挿し木", "神棚", "白い斑点"],
  ldHeadline: "サカキ（榊）の育て方｜日陰に植えて風通しを保つ。剪定は5〜6月と9〜10月、挿し木は6月が目安",
  ldDescription: "サカキの植え場所・剪定・挿し木・害虫の対処を、公的な資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        サカキは日陰で育つ常緑樹です。熊本市のガイドラインは、サカキの日当たりの条件を「陰」に区分し、剪定は<Hl>5〜6月と9〜10月、自然に樹形が整うので枝抜き程度でよい</Hl>としています（出典：<a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a>、2026年12月16日確認）。強い刈り込みを繰り返す必要はありません。
      </p>
      <p>
        葉をきれいに保つには、枝を混ませないことが重要です。国産サカキの6〜7割を生産する和歌山県の林業試験場は、<Hl>枝葉が重なって暗く風通しが悪くなると、葉に白い点を残すヨコバイが繁殖しやすくなる</Hl>としています（出典：<a href={WAKA} className={A} target="_blank" rel="noopener noreferrer">和歌山県林業試験場「サカキを加害する新種ヨコバイ防除マニュアル」（PDF）</a>、2026年12月16日確認）。
      </p>
    </>
  ),
  conclusionTitle: "日陰から半日陰に植え、重なった枝を抜いて風を通します。主幹を2.5〜3mで止めると、枝を採る高さに保てます。増やすときは6月に挿し木をします。",
  conclusionBody: (
    <>
      <p className="mt-4">育てるための条件と作業の時期を、資料ごとにまとめました。</p>
      {fact}
    </>
  ),
  basicsHeading: "サカキを庭で育てるときの4つの特徴",
  basicsIntro: <p>似た木との違いと、葉の傷み方について整理します。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "建物の北側でも育てられる",
      desc: "日陰に耐える木のため、日当たりの悪い場所の植栽に向きます。夏の西日が長く当たる場所より、明るい日陰を選びます。",
    },
    {
      title: "神棚に供える枝を採る木",
      desc: "和歌山県の資料は、サカキが古くから神社や神棚に供える木として使われてきたとしています。庭で使う分だけ採る場合は、残す枝を決めて順番に切ります。",
    },
    {
      title: "葉の白い点は消えない",
      desc: "ヨコバイの吸った跡は、葉が生え替わるまで残ります。ただし、落葉が早まったり、木が枯れたりすることはないとされています。",
    },
    {
      title: "同じ科のヒサカキとは剪定の時期が異なる",
      desc: "熊本市の表では、ヒサカキの剪定時期は3〜7月です。庭にある木がどちらかを確かめてから作業を決めます。",
    },
  ],
  stepsHeading: "サカキの育て方の手順",
  stepsIntro: <p>植え付けから、枝を採り続けられる形に仕立てるまでの流れです。</p>,
  steps: [
    {
      title: "日陰で水がたまらない場所に植える",
      desc: "湿り気が中程度の場所を選びます。隣の木と枝が重ならない間隔を空けます。",
    },
    {
      title: "主幹を決めて育てる",
      desc: "根元から出る芽は残さずに切り、幹と骨格になる枝に力を回します。和歌山県の資料は、根元から二股に分かれた主枝も可としています。",
    },
    {
      title: "2.5〜3mで幹の先を止める",
      desc: "作業しやすい高さで主幹を切り、残った枝を横へ伸ばします。庭では、脚立を使わずに枝先へ届く高さに止めても構いません。",
    },
    {
      title: "重なる枝と立ち枝を抜く",
      desc: "日の当たらない枝、上へまっすぐ伸びる枝を切ります。枝を採るときは元まで切らず、幹に近い小枝を残すと、再び新芽が出ます。",
    },
    {
      title: "8月以降は葉の裏を確認する",
      desc: "新しい葉は、硬くなる前の7月頃まで白い点がほとんど出ません。8月以降、低い枝から被害が広がるため、下の葉から見ます。",
    },
    {
      title: "6月に挿し木で増やす",
      desc: "大和市の園芸相談は、挿し木は普通6月に行い、地温が20℃以上ないと無理と回答しています。",
    },
  ],
  ngHeading: "サカキで避けたいこと",
  ngs: [
    {
      title: "生垣のように表面だけを刈り続けることは避けます",
      desc: "外側の葉だけが密になり、内側が暗くなります。枝を付け根から抜いて、内側へ光と風を入れます。",
    },
    {
      title: "白い点を病気と決めて殺菌剤を使うことは避けます",
      desc: "虫が吸った跡には殺菌剤は効きません。葉の裏に小さな虫がいるか、黄色い粘着シートに捕まるかを確かめます。",
    },
    {
      title: "黄色くなって葉が落ちる株を放置することは避けます",
      desc: "大和市の園芸相談は、木全体が黄色くなって葉が落ちたサカキについて、根の病気である紫紋羽病の可能性を挙げ、掘り上げて焼却すると回答しています。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      薬剤を使う場合は、サカキとヨコバイの両方に登録があるものを選びます。和歌山県のマニュアルには発行時点の登録薬剤が記載されていますが、内容は変わるため、使用前に最新の登録情報とラベルを確認してください。グンバイムシの症状は福岡県の資料によります（出典：<a href={FUKU} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a>、2026年12月16日確認）。
    </p>,
    <p key="2">
      複数の株が急に黄色くなった場合は、土の中の病気が隣へ広がるおそれがあるため、抜き取りと土の処理を業者に相談してください。挿し木と病気の回答は、大和市の相談事例に掲載されています（出典：<a href={YAMA} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>、2026年12月16日確認）。よく似た木の管理は<Link href="/hisakaki-sentei/" className={A}>ヒサカキの剪定</Link>をご覧ください。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a></li>
        <li><a href={WAKA} className={A} target="_blank" rel="noopener noreferrer">和歌山県林業試験場「サカキを加害する新種ヨコバイ防除マニュアル」（PDF）</a></li>
        <li><a href={YAMA} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a></li>
        <li><a href={FUKU} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "混み合ったサカキの枝抜きを業者に相談する",
  ctaText: "高くなりすぎた株の芯止めや、生垣の内側の枝抜きは、常緑樹の剪定に慣れた業者を比較して依頼できます。",
  faqHeading: "サカキの育て方でよくある質問",
  faqs: [
    {
      q: "サカキは日なたでも育ちますか？",
      a: "熊本市の資料は、日当たりの条件を陰に区分しています。日なたに植える場合は、西日と乾燥を避けられる場所を選びます。",
    },
    {
      q: "神棚用の枝はどこで切ればよいですか？",
      a: "元の枝から全て切り落とさず、幹に近い小枝を残して切ります。和歌山県の資料は、残した枝から再び新芽が出て、収穫できる枝に育つとしています。",
    },
    {
      q: "サカキの葉に白い点がたくさん出ます。",
      a: "サカキブチヒメヨコバイが葉の裏から吸った跡の可能性があります。混んだ枝を抜いて風通しを良くし、発生が続く場合は登録のある薬剤を検討します。グンバイムシでも葉の表が白いかすり状になります。",
    },
    {
      q: "サカキの剪定はいつ行いますか？",
      a: "5〜6月と9〜10月が目安です。自然に円錐形に整うため、混んだ枝を抜く程度にします。",
    },
    {
      q: "サカキの挿し木は冬でもできますか？",
      a: "大和市の園芸相談は、地温が20℃以上ないと無理と回答しています。冬は避け、6月まで待ちます。",
    },
  ],
  related: [
    { href: "/kuromoji-sodatekata/", label: "クロモジの育て方", desc: "林の中でも育つ香りの低木" },
    { href: "/hisakaki-sentei/", label: "ヒサカキの剪定", desc: "萌芽力が強い同じ科の常緑樹" },
    { href: "/mokkoku-sentei/", label: "モッコクの剪定", desc: "6月と10月が目安の常緑樹" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "用土と挿した後の管理" },
    { href: "/tsutsuji-gunbai/", label: "ツツジグンバイ", desc: "葉が白くかすれる虫の時期" },
    { href: "/tsubaki-sazanka-teire/", label: "ツバキ・サザンカの手入れ", desc: "花後の剪定と毛虫" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
