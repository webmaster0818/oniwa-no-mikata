import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/shibafu-sprinkler/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "芝生のスプリンクラーの選び方と使い方｜空き缶で測る水量と時間の決め方｜お庭のミカタ" },
  description: "芝生のスプリンクラーの種類と、広さに合わせた選び方を解説します。空き缶で水の量を測って散水時間を決める方法、朝にまく理由、水のむらの直し方を、米国の2つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "芝生のスプリンクラー",
    description: "芝生用スプリンクラーの種類、散水時間の決め方、水のむらの直し方を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "shibafu-sprinkler",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "芝生のスプリンクラーの選び方と使い方｜種類の違い、空き缶での水量の測り方、まく時間",
  breadcrumbLabel: "芝生のスプリンクラー",
  tagChips: ["芝生", "スプリンクラー", "水やり", "散水時間", "水量"],
  ldHeadline: "芝生のスプリンクラーの選び方と使い方｜種類の違い、空き缶での水量の測り方、まく時間",
  ldDescription: "芝生用スプリンクラーの種類、散水時間の決め方、水のむらの直し方を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">芝生のスプリンクラーは、<Hl>まく場所の広さと形に合う種類を選び、実際に出る水の量を測って時間を決めます</Hl>。同じ時間でも、機種や水圧、ホースの長さで水の量が変わるためです（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/using-sprinklers-landscape-and-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Using Sprinklers in the Landscape and Garden」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">測る道具は、側面がまっすぐな空き缶と定規で足ります。水をまくのは朝が適しています。昼は蒸発と風で無駄が多く、夕方以降は病気が増えることがあるためです（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/watering-home-lawns" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Watering Home Lawns」</a>、同日確認）。水量の目安は米国の気候と土のものなので、日本では雨の量と芝の様子を見て減らします。</p>
  </>),
  conclusionTitle: "広さで種類を選び、15分間の水量を空き缶で測って、朝にまく時間を決めます。",
  conclusionBody: (<><p className="mt-4">持ち運べるスプリンクラーの種類と特徴です。</p>{table(["種類", "特徴と向く場所"], [["首振り式（オシレート式）", "細長い管が左右に動き、四角い範囲にまく。中くらいの広さ向き。外側に水が多く落ちやすい"], ["回転式（インパルス式）", "水の勢いで回り、円や扇形にまく。広い場所向き。中心に水が多く落ちやすい"], ["固定式", "動かずに、円・半円・四角などの形にまく。狭い場所向き"], ["自走式", "ケーブルなどに沿って動きながらまく。芝生向き"], ["穴あきホース", "細かい穴から水を出す。形の複雑な場所に使えるが、水の量にむらが出やすい"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/using-sprinklers-landscape-and-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Using Sprinklers in the Landscape and Garden」</a>（2027年1月2日確認）。</p></>),
  basicsHeading: "芝生に水が必要なときの見分け方",
  basicsIntro: <p>毎日決まった時刻に動かすより、芝の様子を見てまくほうが無駄がありません。</p>,
  basicsLabel: "種類",
  basics: [
    { title: "葉が青みがかった緑になる", desc: "寒さに強い西洋芝で、水が足りないときに早く出る変化です。" },
    { title: "歩いた足跡が残る", desc: "歩いた後に葉が起き上がらず、跡が残るのも水不足の合図です。" },
    { title: "葉が丸まる", desc: "フロリダ大学は、葉が巻いてきたときを水やりの目安にしています。" },
    { title: "夏に茶色くなる", desc: "西洋芝では、乾燥で休眠していることがあります。葉は枯れても、根と株元は生きている場合があります。" },
  ],
  stepsHeading: "空き缶で水量を測り、時間を決める手順",
  stepsIntro: <p>初めて使うときと、置き場所を変えたときに行います。</p>,
  steps: [
    { title: "空き缶を5〜10個用意する", desc: "側面がまっすぐな、同じ形の缶を使います。" },
    { title: "スプリンクラーから端まで一列に並べる", desc: "ホースにつなぐ型では、水の届く端まで等間隔に置きます。" },
    { title: "いつもの水圧で15分間まく", desc: "ホースの長さと太さも、普段と同じにします。" },
    { title: "缶にたまった水の深さを定規で測る", desc: "全部の深さを足し、缶の数で割って平均を出します。" },
    { title: "必要な時間を計算する", desc: "15分で5mmたまり、15mmまきたい場合は、45分が目安です。" },
    { title: "水の少ない場所に重ねてまく", desc: "缶ごとの差が大きいときは、置く位置をずらし、まく範囲を重ねます。" },
  ],
  ngHeading: "スプリンクラーで避けたいこと",
  ngs: [
    { title: "毎日少しずつまくこと", desc: "根が浅くなり、乾きに弱い芝になります。種まきの直後と、張ったばかりの芝は別です。" },
    { title: "夕方から夜にまくこと", desc: "葉がぬれたまま夜を越し、病気が増えることがあります。" },
    { title: "道路や駐車場に水をかけること", desc: "流れて無駄になります。向きと範囲を調整してください。" },
    { title: "止め忘れること", desc: "タイマーや携帯電話のアラームを使います。" },
  ],
  proHeading: "1回の水量の目安と、種まき・張り替えの後の水やり",
  proParas: [
    <p key="0">フロリダ大学は、同州の多くの土で、<Hl>1回の量を深さ13〜19mmほど</Hl>としています。水を長く保つ粘土質の土では少なめ、乾きやすい砂の土では多めにします（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/care/irrigation/calibrating-your-irrigation-system/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Calibrating Your Irrigation System」</a>）。</p>,
    <p key="1">アイオワ州立大学は、同州の芝生に必要な水を<Hl>1週間に25〜38mmほど</Hl>とし、1回か2回に分けてまくよう説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/watering-home-lawns" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Watering Home Lawns」</a>）。雨が降った週は、その分を引いて考えます。</p>,
    <p key="2">種をまいた後は、表面から2.5cmほどの土が乾かないように、1日1〜2回、軽く水をやります。芝が伸びてきたら、回数を減らして1回の量を増やします。張ったばかりの芝も、最初の7〜10日は1日1〜2回が目安です（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/watering-home-lawns" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Watering Home Lawns」</a>）。詳しい手順は<Link href="/shibafu-tanemaki/" className={A}>芝生の種まき</Link>と<Link href="/shibafu-harikae/" className={A}>芝生の張り替え</Link>にまとめています。</p>,
    <p key="3">水を高く飛ばす型は、途中で蒸発する量が増えます。気になるときは、<Hl>低い位置でまく型を選び、涼しい時間に使います</Hl>（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/using-sprinklers-landscape-and-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Using Sprinklers in the Landscape and Garden」</a>）。背の高い草花が手前にあると水がさえぎられるため、置き場所も確かめてください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/using-sprinklers-landscape-and-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Using Sprinklers in the Landscape and Garden」</a>（英語。機種の違いと測り方の解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/watering-home-lawns" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Watering Home Lawns」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/care/irrigation/calibrating-your-irrigation-system/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Calibrating Your Irrigation System」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "芝生の手入れを業者に相談する",
  ctaText: "芝生の広さと種類、水栓の位置、夏の水やりの回数を伝えます。散水設備の工事に対応しているか、芝刈りや穴あけも頼めるかを確かめ、比較してご検討ください。",
  faqHeading: "芝生のスプリンクラーでよくある質問",
  faqs: [
    { q: "芝生のスプリンクラーは何分まけばよいですか？", a: "機種と水圧で変わります。空き缶に15分間でたまる深さを測り、まきたい量になるまでの時間を計算してください。" },
    { q: "芝生の水やりは朝と夕方のどちらがよいですか？", a: "朝が適しています。アイオワ州立大学は、朝5〜9時を最もよい時間帯としています。" },
    { q: "スプリンクラーの水にむらがあるときはどうしますか？", a: "置く位置をずらし、まく範囲を重ねます。首振り式は外側、回転式は中心に水が多くなりやすいとされています。" },
    { q: "狭い庭に向くスプリンクラーはどれですか？", a: "固定式が狭い場所に向いています。円、半円、四角など、庭の形に合う型を選びます。" },
    { q: "芝生には毎日水をやる必要がありますか？", a: "根付いた芝では、毎日の少ない水やりは勧められていません。水が足りない様子が見えたときに、深くまで届く量をまきます。" },
  ],
  related: [
    { href: "/niwaki-mizuyari/", label: "庭木の水やり", desc: "頻度と時間帯の考え方" },
    { href: "/shibafu-tanemaki/", label: "芝生の種まき", desc: "芽が出るまでの水やり" },
    { href: "/shibafu-teire/", label: "芝生の手入れの基本", desc: "年間の作業" },
    { href: "/shibafu-sabibyo/", label: "芝生のさび病", desc: "オレンジ色の粉の見分け方" },
    { href: "/shibafu-aeration-jiki/", label: "エアレーションの時期", desc: "水がしみ込みにくい土の直し方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
