import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/tsutsuji-gaichu/";
const A = "text-[#2D7F3E] underline";
const FUKUOKA = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";
const TOKYO = "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/150_200_000_ueki_r8-pdf";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "ツツジ・サツキの害虫｜葉が白い・葉が丸坊主・つぼみが食べられる症状から4種類を見分ける｜お庭のミカタ",
  },
  description:
    "ツツジ・サツキに付くグンバイムシ類・ベニモンアオリンガ・ムシクソハムシ・ルリチュウレンジの症状、発生の時期、防除の方法を、福岡県の病害虫の発生生態と防除の資料・東京都の登録農薬の表・大和市の園芸相談の事例をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ツツジ・サツキの害虫",
    description:
      "福岡県の資料は、ツツジ類の主な害虫としてグンバイムシ類・ベニモンアオリンガ・ムシクソハムシ・ルリチュウレンジを挙げています。症状と時期で見分け方を整理しました。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["グンバイムシ類（ツツジグンバイ・トサカグンバイ）", "葉裏で汁を吸い、葉が白くなる", "ツツジグンバイは4月中下旬からふ化、年3世代", "第1世代の幼虫が出そろう4月下旬〜5月上旬に防除。アセビを近くに植えない"],
  ["ベニモンアオリンガ", "新葉を食べ、3世代目の幼虫はつぼみに食い入り翌年に花が咲かなくなる", "幼虫は4月下旬・6月下旬・8月下旬の3回", "被害つぼみを摘み取り処分。越冬マユをかき取る"],
  ["ムシクソハムシ", "5〜6月頃に葉が坊主になり、小枝にネズミの糞のような袋をかぶった虫が付く", "成虫は7月。幼虫は4月下旬から食害", "7〜8月に地上に細砂を敷くと産卵予防になる"],
  ["ルリチュウレンジ", "幼虫が群れて葉やつぼみを食べる", "年3回。最初の幼虫は5月からふ化", "5月に葉が少なくなったら葉裏を探して群生幼虫を捕殺"],
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">害虫</th>
          <th className="border px-2 py-2 text-left">症状</th>
          <th className="border px-2 py-2 text-left">時期</th>
          <th className="border px-2 py-2 text-left">防除法</th>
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
      2026年12月15日に、福岡県「花き花木の病害虫・雑草の発生生態と防除」（PDF）の「ツツジ類」の害虫の項（グンバイムシ類・ベニモンアオリンガ・ムシクソハムシ・ルリチュウレンジ）を開き、当サイトで症状・時期・防除法に分けて並べました。時期は福岡県の資料によるもので、地域によりずれることがあります。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "tsutsuji-gaichu",
  published: "2026-12-15",
  updatedLabel: "2026年12月15日",
  h1: "ツツジ・サツキの害虫｜葉が白い・葉が丸坊主・つぼみが食べられる症状から4種類を見分ける",
  breadcrumbLabel: "ツツジ・サツキの害虫",
  tagChips: ["ツツジの害虫", "サツキの害虫", "グンバイムシ", "ルリチュウレンジ", "ムシクソハムシ"],
  ldHeadline: "ツツジ・サツキの害虫｜葉が白い・葉が丸坊主・つぼみが食べられる症状から4種類を見分ける",
  ldDescription: "ツツジ・サツキに付く主な害虫4種類の症状・時期・防除法を、県と市の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        福岡県の資料は、ツツジ類の害虫として<Hl>グンバイムシ類、ベニモンアオリンガ、ムシクソハムシ、ルリチュウレンジ</Hl>の4つの項を設け、このほかにコガネムシ幼虫・ハダニ類・アザミウマ類・ハマキガ類・ミノガ類・センチュウ類を共通の害虫として参照するよう示しています（出典：<a href={FUKUOKA} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a>、2026年12月15日確認）。
      </p>
      <p>
        葉が白くかすれるのか、葉が食べられてなくなるのか、つぼみが食べられるのかで、付いている虫の見当がつきます。本記事では、4種類の症状と時期、防除の方法を一覧にします。
      </p>
    </>
  ),
  conclusionTitle: "葉が白くかすれるならグンバイムシ類、5月ごろに葉が食べられて丸坊主になるならルリチュウレンジかムシクソハムシ、つぼみが食べられて翌年咲かないならベニモンアオリンガを疑います。",
  conclusionBody: (
    <>
      <p>福岡県の資料にある、ツツジ類の主な害虫4種類は次のとおりです。</p>
      {table}
    </>
  ),
  basicsHeading: "ツツジ・サツキの害虫について確認しておきたい4つの点",
  basicsIntro: <p>福岡県・東京都・大和市の資料にある内容を項目ごとに整理しました。</p>,
  basicsLabel: "特徴",
  basics: [
    {
      title: "葉が白くなるのはグンバイムシ類",
      desc: "福岡県の資料は、ツツジグンバイは幼虫・成虫とも葉裏で汁を吸い、被害葉は白くなるとしています。大和市の園芸相談の事例も、シャクナゲの葉が白くなった相談にツツジグンバイムシの被害と回答しています。",
    },
    {
      title: "葉を食べる虫は5月ごろに目立つ",
      desc: "福岡県の資料は、ルリチュウレンジの最初の幼虫は5月から加害を始めるとし、ムシクソハムシは5〜6月頃にツツジ・サツキの葉が坊主になるとしています。",
    },
    {
      title: "つぼみを食べる虫は翌年の花に響く",
      desc: "福岡県の資料は、ベニモンアオリンガの3世代目の幼虫はつぼみに食い入るため、翌年に花が咲かなくなるとしています。",
    },
    {
      title: "サツキの登録農薬は東京都の表で確かめられる",
      desc: "東京都の「樹種別の病害虫と主な登録農薬」では、サツキの欄にチュウレンジハバチとツツジグンバイが載っています。",
    },
  ],
  stepsHeading: "季節ごとの見回りと対処の手順",
  stepsIntro: <p>福岡県の資料の時期と防除法を、季節の順に並べました。</p>,
  steps: [
    {
      title: "冬〜早春に越冬マユを取る",
      desc: "福岡県の資料は、ベニモンアオリンガは小枝上のマユ内の蛹で越冬するとし、越冬マユをかき取ることを防除法に挙げています。",
    },
    {
      title: "4月下旬〜5月は葉の裏を見る",
      desc: "ツツジグンバイは第1世代の幼虫が出そろう4月下旬〜5月上旬の防除が効果的とされています。5月に葉が少なくなっていたら、葉裏にルリチュウレンジの幼虫の群れがいないか探して取り除きます。",
    },
    {
      title: "7〜8月に株元へ細かい砂を敷く",
      desc: "福岡県の資料は、ムシクソハムシの成虫は7月に現れて地上に産卵するとし、7〜8月に地上に細砂を敷くと産卵予防になるとしています。",
    },
    {
      title: "夏の終わりはつぼみを確かめる",
      desc: "ベニモンアオリンガの幼虫は8月下旬にも発生するとされています。食べられたつぼみは摘み取って処分します。",
    },
  ],
  ngHeading: "ツツジ・サツキの害虫で避けたいこと",
  ngs: [
    {
      title: "アセビをツツジの近くに植えることは避けます",
      desc: "福岡県の資料は、トサカグンバイがアセビの葉の中で卵で越冬してツツジに移るため、防除法に「アセビを近くに植えない」を挙げています。",
    },
    {
      title: "症状を確かめずに同じ対処を続けることは避けます",
      desc: "葉の汁を吸う虫、葉を食べる虫、つぼみに食い入る虫で、時期も防除法も異なります。どの症状かを先に確かめます。",
    },
    {
      title: "ラベルを見ずに薬剤を使うことは避けます",
      desc: "薬剤を使う場合は、東京都の表なども参考に、対象の樹木と害虫に登録があるかをラベルで確認してください。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      生垣や植え込み全体に被害が広がっている場合は、庭木の消毒や剪定を行う業者に相談してください。東京都の表は<a href={TOKYO} className={A} target="_blank" rel="noopener noreferrer">東京都 樹種別の病害虫と主な登録農薬（PDF）</a>、大和市の事例は<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>によります（いずれも2026年12月15日確認）。
    </p>,
    <p key="2">
      葉が白くなるツツジグンバイの詳しい時期は<Link href="/tsutsuji-gunbai/" className={A}>ツツジグンバイ</Link>に、剪定の時期は<Link href="/tsutsuji-satsuki-teire/" className={A}>ツツジ・サツキの剪定時期</Link>にまとめています。
    </p>,
    <div key="3" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月15日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={FUKUOKA} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a></li>
        <li><a href={TOKYO} className={A} target="_blank" rel="noopener noreferrer">東京都 樹種別の病害虫と主な登録農薬（PDF）</a></li>
        <li><a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "ツツジ・サツキの消毒や剪定を業者に相談する",
  ctaText: "生垣や植え込み全体の消毒や剪定は、対応できる業者を比較して相談できます。",
  faqHeading: "ツツジ・サツキの害虫でよくある質問",
  faqs: [
    {
      q: "ツツジの葉が白くなるのは何の虫ですか？",
      a: "福岡県の資料は、ツツジグンバイが葉裏で汁を吸うと被害葉は白くなるとしています。",
    },
    {
      q: "ツツジの葉が食べられて丸坊主になりました。",
      a: "福岡県の資料は、5月から幼虫が群れて葉を食べるルリチュウレンジと、5〜6月頃に葉を坊主にするムシクソハムシを挙げています。葉裏や小枝に虫がいないか確かめます。",
    },
    {
      q: "ツツジの花が咲かないのは虫のせいですか？",
      a: "福岡県の資料は、ベニモンアオリンガの3世代目の幼虫はつぼみに食い入るため、翌年に花が咲かなくなるとしています。剪定の時期が遅い場合も花が咲かないことがあります。",
    },
    {
      q: "サツキにも同じ虫が付きますか？",
      a: "福岡県の資料は、ツツジグンバイはサツキ及びツツジ類全般を加害するとし、ムシクソハムシもツツジ・サツキの葉を食べるとしています。",
    },
  ],
  related: [
    { href: "/tsutsuji-gunbai/", label: "ツツジグンバイ", desc: "葉が白くかすれる原因" },
    { href: "/tsutsuji-satsuki-teire/", label: "ツツジ・サツキの剪定時期", desc: "花が終わった直後に切る" },
    { href: "/tsutsuji-satsuki-chigai/", label: "ツツジとサツキの違い", desc: "見分け方と手入れ" },
    { href: "/churenji-habachi/", label: "チュウレンジハバチ", desc: "群れで葉を食べる幼虫" },
    { href: "/niwaki-byogaichu/", label: "庭木の病害虫対策の基本", desc: "異変のサインの見つけ方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
