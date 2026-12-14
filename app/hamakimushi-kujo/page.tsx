import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/hamakimushi-kujo/";
const A = "text-[#2D7F3E] underline";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";
const TOKYO = "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/150_200_000_ueki_r8-pdf";

export const metadata: Metadata = {
  title: {
    absolute: "ハマキムシの駆除｜綴じた葉の上から潰す、薬剤は5月下旬〜6月上旬の第1回が適期｜お庭のミカタ",
  },
  description:
    "庭木の葉を綴じたり巻いたりするハマキムシの見分け方と駆除の方法、薬剤散布の時期を、大和市の園芸相談の事例《庭木》と東京都の樹種別の病害虫と主な登録農薬の表をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ハマキムシの駆除",
    description:
      "大和市の園芸相談の事例は、ハマキムシは少なければ手で潰し、多ければ薬剤を散布するとし、モッコクでは5月下旬〜6月上旬が第1回の防除適期と回答しています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["カナメモチ（生垣）", "葉を閉じるのはハマキムシ。年5回も発生するので、葉のつづりを見つけたら殺虫剤を散布。大量発生の場合以外は捕殺"],
  ["キンモクセイ・サルスベリ・ツゲ・ツバキ・ドウダンツツジ・ハナズオウ", "葉を閉じるのはハマキムシ。少なければ手で潰す。多ければスミチオン乳剤1000倍液を散布"],
  ["モッコク（葉が綴じられている）", "モッコクハマキの幼虫が葉を綴じ合わせ、中で葉肉を食べて育つ。綴じた葉の上から手で潰す（葉を開くと虫が落ちて捕まえられない）"],
  ["モッコク（防除の時期）", "幼虫で越冬し、4〜5月上旬に第1回の成虫が発生、産卵からふ化まで2週間ぐらい。5月下旬〜6月上旬が第1回の防除適期"],
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">相談のあった庭木</th>
          <th className="border px-2 py-2 text-left">大和市の回答（要約）</th>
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
    <p className="text-xs mt-2 text-gray-600">
      2026年12月15日に、大和市「園芸相談の事例《庭木》」（PDF）を開き、ハマキムシについて回答している相談を当サイトで樹種ごとにまとめました。同じ回答が複数の樹種にある場合は1行にまとめています。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "hamakimushi-kujo",
  published: "2026-12-15",
  updatedLabel: "2026年12月15日",
  h1: "ハマキムシの駆除｜綴じた葉の上から潰す、薬剤は5月下旬〜6月上旬の第1回が適期",
  breadcrumbLabel: "ハマキムシの駆除",
  tagChips: ["ハマキムシ", "葉が綴じる", "葉が巻く", "モッコクハマキ", "庭木の害虫"],
  ldHeadline: "ハマキムシの駆除｜綴じた葉の上から潰す、薬剤は5月下旬〜6月上旬の第1回が適期",
  ldDescription: "ハマキムシの見分け方・駆除の方法・薬剤散布の時期を、市と都の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        庭木の葉がくっついて綴じられていたり、巻かれていたりする場合は、中にハマキムシの幼虫がいる可能性があります。大和市の園芸相談の事例は、葉を閉じる虫の相談に<Hl>葉を閉じるのはハマキムシ。少なければ手で潰し、多ければ薬剤を散布する</Hl>と回答しています（出典：<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>、2026年12月15日確認）。
      </p>
      <p>
        モッコクの相談には、幼虫で越冬して4〜5月上旬に第1回の成虫が発生するため、<Hl>5月下旬〜6月上旬が第1回の防除適期</Hl>と回答しています。本記事では、見つけたときの駆除の仕方と、薬剤を使う時期を整理します。
      </p>
    </>
  ),
  conclusionTitle: "綴じた葉や巻いた葉を見つけたら、開かずに葉の上から押しつぶすか、葉ごと摘み取ります。数が多い場合は、5月下旬〜6月上旬の第1回の時期に、綴じた葉の中まで薬剤が届くよう丁寧に散布します。",
  conclusionBody: (
    <>
      <p>大和市の園芸相談の事例で、ハマキムシについて回答している庭木は次のとおりです。</p>
      {table}
    </>
  ),
  basicsHeading: "ハマキムシについて確認しておきたい4つの点",
  basicsIntro: <p>大和市と東京都の資料にある内容を項目ごとに整理しました。</p>,
  basicsLabel: "特徴",
  basics: [
    {
      title: "葉を綴じた中に幼虫がいる",
      desc: "大和市の事例は、モッコクハマキの幼虫が葉を綴じ合わせ、中にいて葉肉を食べて成長し成虫になると回答しています。",
    },
    {
      title: "年に何度も発生する",
      desc: "大和市の事例は、カナメモチの生垣の相談に、ハマキムシは年5回も発生すると回答しています。",
    },
    {
      title: "多くの庭木に付く",
      desc: "大和市の事例では、カナメモチ、キンモクセイ、サルスベリ、ツゲ、ツバキ、ドウダンツツジ、ハナズオウ、モッコクの相談にハマキムシと回答しています。",
    },
    {
      title: "モッコクには専用の登録農薬の欄がある",
      desc: "東京都の「樹種別の病害虫と主な登録農薬」では、モッコクの欄にモッコクハマキが載っています。",
    },
  ],
  stepsHeading: "ハマキムシの駆除の手順",
  stepsIntro: <p>大和市の事例にある方法を、作業の順に並べました。</p>,
  steps: [
    {
      title: "綴じた葉・巻いた葉を探す",
      desc: "葉が重なって糸で綴じられている箇所を探します。大和市の事例は、葉のつづりを発見したら対処するとしています。",
    },
    {
      title: "葉を開かずに上から潰す",
      desc: "大和市の事例は、綴じた葉の上から手で潰すとし、葉を開くと虫が落下して捕まえられないと回答しています。",
    },
    {
      title: "数が多ければ薬剤を散布する",
      desc: "大和市の事例は、多ければスミチオン乳剤1000倍液を散布すると回答しています。使う前にラベルで対象の樹木と害虫に登録があるかを確かめてください。",
    },
    {
      title: "第1回の時期に丁寧に散布する",
      desc: "モッコクの相談には、5月下旬〜6月上旬が第1回の防除適期とし、綴じた幼虫に薬が届くよう十分丁寧に散布すると回答しています。",
    },
  ],
  ngHeading: "ハマキムシの駆除で避けたいこと",
  ngs: [
    {
      title: "綴じた葉を開いて虫を探すことは避けます",
      desc: "大和市の事例は、葉を開くと虫が落下して捕まえられないとしています。葉の上から潰すか、葉ごと取ります。",
    },
    {
      title: "1回の駆除で終わりにすることは避けます",
      desc: "年5回も発生するとされているため、葉のつづりがまた出ていないか、その後も確かめます。",
    },
    {
      title: "葉の表面だけに薬剤をかけることは避けます",
      desc: "大和市の事例は、綴じた幼虫に薬が届くように十分丁寧に散布するとしています。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      生垣全体や背の高い木に被害が広がっている場合は、庭木の消毒や剪定を行う業者に相談してください。東京都の表は<a href={TOKYO} className={A} target="_blank" rel="noopener noreferrer">東京都 樹種別の病害虫と主な登録農薬（PDF）</a>によります（2026年12月15日確認）。
    </p>,
    <p key="2">
      葉が丸まる原因はハマキムシのほかにもあります。見分け方は<Link href="/niwaki-ha-makuru/" className={A}>庭木の葉が丸まる・縮れる</Link>に、モッコクの手入れは<Link href="/mokkoku-sentei/" className={A}>モッコクの剪定</Link>に、キンモクセイに付くほかの虫は<Link href="/kinmokusei-gaichu/" className={A}>キンモクセイの害虫</Link>にまとめています。
    </p>,
    <div key="3" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月15日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a></li>
        <li><a href={TOKYO} className={A} target="_blank" rel="noopener noreferrer">東京都 樹種別の病害虫と主な登録農薬（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭木の消毒や剪定を業者に相談する",
  ctaText: "生垣全体や高い木の消毒・剪定は、対応できる業者を比較して相談できます。",
  faqHeading: "ハマキムシでよくある質問",
  faqs: [
    {
      q: "葉がくっついて閉じているのは何の虫ですか？",
      a: "大和市の園芸相談の事例は、葉を閉じる虫の相談に、葉を閉じるのはハマキムシと回答しています。",
    },
    {
      q: "ハマキムシの駆除の時期はいつですか？",
      a: "大和市の事例は、モッコクでは幼虫で越冬し、4〜5月上旬に第1回の成虫が発生するため、5月下旬〜6月上旬が第1回の防除適期と回答しています。",
    },
    {
      q: "薬剤を使わずに駆除できますか？",
      a: "大和市の事例は、少なければ手で潰すとし、大量発生の場合以外は捕殺するよう回答しています。綴じた葉は開かずに上から潰します。",
    },
    {
      q: "ハマキムシは年に何回発生しますか？",
      a: "大和市の事例は、カナメモチの生垣の相談に年5回も発生すると回答しています。",
    },
  ],
  related: [
    { href: "/niwaki-ha-makuru/", label: "庭木の葉が丸まる・縮れる", desc: "虫・乾燥などの原因の見分け方" },
    { href: "/mokkoku-sentei/", label: "モッコクの剪定", desc: "6月と10月が目安" },
    { href: "/kinmokusei-gaichu/", label: "キンモクセイの害虫", desc: "ハダニ・カイガラムシなど" },
    { href: "/niwaki-shodoku/", label: "庭木の消毒", desc: "薬剤散布の基本" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
