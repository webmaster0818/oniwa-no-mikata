import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/nemawashi-yarikata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "根回しのやり方｜移植の半年〜1年前に、太い根は切らずに皮をはぎ、細い根を出させる｜お庭のミカタ" },
  description: "庭木の根回しのやり方と時期を解説します。移植の半年から1年ほど前に行い、一部の太い根は切らずに皮を環状にはぎます。掘る前の準備から埋め戻し、水やり、支柱までの手順を、国土交通省と国総研の資料をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "根回しのやり方",
    description: "庭木を移植する前の根回しの時期、手順、環状はく皮の方法を国の資料をもとに整理した記事です。",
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
  slug: "nemawashi-yarikata",
  published: "2026-12-25",
  updatedLabel: "2026年12月25日",
  h1: "根回しのやり方｜庭木の移植前に行う時期・手順・環状はく皮",
  breadcrumbLabel: "根回しのやり方",
  tagChips: ["根回し", "移植", "環状はく皮", "庭木", "植え替え"],
  ldHeadline: "根回しのやり方｜庭木の移植前に行う時期・手順・環状はく皮",
  ldDescription: "庭木を移植する前の根回しの時期、手順、環状はく皮の方法を国の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">根回しは、<Hl>庭木を移す半年から1年ほど前</Hl>に、根の一部を切って養生し、幹の近くに細い根を出させる作業です。水や養分を吸う細い根は根の先に多く、いきなり掘り取ると失われるため、先に行います（出典：国土技術政策総合研究所「街路樹再生の手引き」（国総研資料 第885号）第1編 113ページ、2026年12月25日確認）。</p>
    <p className="mb-4">すべての根を切るわけではありません。国土交通省の仕様書は、一部の太い根は切断せずに残し、形成層まで皮を環状にはぐよう定めています（出典：<a href="https://www.mlit.go.jp/common/001181132.pdf" className={A} target="_blank" rel="noopener noreferrer">国土交通省ウェブサイト「公園緑地工事共通仕様書」（平成27年4月版・PDF）</a>2-4-3 根回し工、2026年12月25日確認）。このページでは、公共工事の規定を家庭の庭木に当てはめて、手順と注意点を説明します。</p>
  </>),
  conclusionTitle: "移す時期を先に決め、そこから半年から1年さかのぼって根回しをします。",
  conclusionBody: (<><p className="mt-4">木の種類ごとに、移植に向く時期から逆算した根回しの時期を整理しました。</p>{table(["木の種類", "移植に向く時期", "根回しの時期（逆算）"], [["落葉樹", "休眠期から芽が出る前まで（厳冬期を除く）", "前年の春〜初夏"], ["常緑広葉樹", "春の芽が動き始める直前と、梅雨の時期", "前年の春〜初夏、または秋"], ["針葉樹", "2月上旬から芽が出る前までと、休眠期に入った時期", "2〜3月に移すなら、前年の春〜初夏"]])}<p className="text-xs mt-2 text-gray-600">移植に向く時期は国土技術政策総合研究所「街路樹再生の手引き」（国総研資料 第885号）第1編 113ページによります。根回しの時期の列は、同書の「半年から1年ほど前」をもとに当サイトが計算した目安です（2026年12月25日確認）。街路樹向けの資料のため、樹種や地域に合わせて調整してください。</p></>),
  basicsHeading: "根回しの前に知っておく4つの点",
  basicsIntro: <p>国総研の手引きと国土交通省の仕様書から、家庭の庭木にも関わる点を抜き出しました。</p>,
  basicsLabel: "要点",
  basics: [
    { title: "可能なら行ったほうがよい作業", desc: "国総研の手引きは、移植を成功させるために可能な限り実施することが望ましいとしています。小さな若い木では、根鉢を大きく取って直接移す場合もあります。" },
    { title: "待つ期間は半年から1年", desc: "養生にかかる期間は、樹種と木の大きさで変わります。工事の予定が決まっている場合は、細い根が出るまでの期間を先に確保します。" },
    { title: "期間が短いと効果が小さい", desc: "五葉松を9月に移したいという6月下旬の相談に、新潟県都市緑花センターは、時間的にあまり効果がないため根回しは不要と思われると回答しています。" },
    { title: "木によって難しさが違う", desc: "根の形、根の出やすさ、樹齢によって移植の難易度が変わります。国総研の手引きは、十分に検討して移植するかどうかを決める必要があるとしています。" },
  ],
  stepsHeading: "根回しの手順",
  stepsIntro: <p>大人の背丈より低い庭木を想定した手順です。根の範囲と溝の幅は、資料に寸法の記載がないため、道具が入る広さを目安にしてください。</p>,
  steps: [
    { title: "移す時期と移す先を決める", desc: "移植に向く時期から半年から1年さかのぼって、根回しの日を決めます。樹種によって適した時期が違います。" },
    { title: "支柱を立て、枝を減らす", desc: "根を切ると木が揺れやすくなり、水を吸う力も落ちます。必要に応じて支柱を付け、混んだ枝を抜き、葉を減らします。" },
    { title: "掘り取る範囲の外側に沿って溝を掘る", desc: "後で掘り上げる根の塊（根鉢）の大きさを決め、その外側を掘り下げます。水道管や電線が埋まっていないかを先に確かめます。" },
    { title: "細い根と中くらいの根を切る", desc: "切り口がつぶれないように、よく切れる刃物を使います。" },
    { title: "太い根を何本か残し、皮を環状にはぐ", desc: "木を支える太い根は切らずに残します。適切な幅で、形成層まで皮を一周はぎます。形成層は、皮と木部の間にある薄い層です。" },
    { title: "埋め戻して、たっぷり水を与える", desc: "根鉢のまわりに土を戻し、十分に水を与えます。掘り取る日まで、乾燥が続く時期は水やりを続けます。" },
  ],
  ngHeading: "根回しで避けたいこと",
  ngs: [
    { title: "太い根を全部切ること", desc: "国土交通省の仕様書は、一部の太い根を切断せずに残すよう定めています。支えを失うと、風で倒れるおそれもあります。" },
    { title: "枝葉を減らさずに根だけ切ること", desc: "国総研の手引きは、地上と地下の水の釣り合いを取るために、根の状態に応じた枝抜きが有効だとしています。一方で、樹形が大きく変わるほどの切り詰めは、根付きに影響するとしています。" },
    { title: "根回しをした後、すぐに掘り上げること", desc: "新しい細い根が出る前に掘ると、根回しをした意味がなくなります。" },
  ],
  proHeading: "椿と松の根切りの例と、業者に任せる目安",
  proParas: [
    <p key="0">根を切る作業は、木の伸びを抑える目的でも行われます。新潟県都市緑花センターは、椿の枝の伸びを抑える方法として、幹の直径の5〜6倍くらいの範囲にスコップを差し込んで根を切ることを挙げています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ツバキ」</a>、2026年12月25日確認）。移植のための根回しの寸法ではないため、目的を分けて考えます。クロマツでは、移植の時期を2〜3月とし、時間に余裕があれば根回しをして1年後に移すよう回答しています。詳しくは<Link href="/matsu-uekae/" className={A}>松の植え替え</Link>をご覧ください。</p>,
    <p key="1">背丈を超える木、傾いた場所の木、建物や塀のすぐ近くの木は、溝を掘ることで倒れる危険があります。根回しから移植まで、同じ業者に続けて依頼すると、根鉢の大きさや時期の計画を合わせやすくなります。移植できる木の条件と、移した後の管理は<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植の基礎知識</Link>で解説しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月25日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li>国土技術政策総合研究所「街路樹再生の手引き」（国総研資料 第885号） 第1編 113〜114ページ（www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0885.htm）</li>
        <li><a href="https://www.mlit.go.jp/common/001181132.pdf" className={A} target="_blank" rel="noopener noreferrer">国土交通省ウェブサイト「公園緑地工事共通仕様書」（平成27年4月版・PDF）</a> 植栽 第4節 移植工</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ツバキ」</a></li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=248" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ゴヨウマツ」</a></li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=612" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「マツ」</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "根回しと移植をまとめて業者に相談する",
  ctaText: "木の種類、高さ、幹の太さ、移したい時期と場所を伝えます。根回しと移植の両方を含む見積もりを、作業の時期とあわせて比較してご検討ください。",
  faqHeading: "根回しでよくある質問",
  faqs: [
    { q: "根回しはいつ行いますか？", a: "移植の半年から1年ほど前です。先に移植の時期を決め、そこからさかのぼって日程を組みます。" },
    { q: "根回しをしないと移植できませんか？", a: "必ず必要とは限りませんが、国総研の手引きは、可能な限り行うことが望ましいとしています。小さな木では、根鉢を大きく取って移すこともあります。" },
    { q: "環状はく皮の幅は何cmですか？", a: "国土交通省の仕様書には「適切な幅」とあり、数値は示されていません。皮が残ってつながらないように、根を一周させてはぎます。" },
    { q: "根回しの後に葉がしおれてきました。", a: "根が減り、水を吸う力が落ちていることが考えられます。土が乾いていれば水を与え、混んだ枝を減らします。しおれが続くときは業者に相談してください。" },
  ],
  related: [
    { href: "/niwaki-ishoku/", label: "庭木の植え替え・移植の基礎知識", desc: "移植できる条件と適期" },
    { href: "/matsu-uekae/", label: "松の植え替え", desc: "時期・用土・植え替え後の管理" },
    { href: "/niwaki-uetsuke/", label: "庭木の植え付け", desc: "植え穴と水ぎめの手順" },
    { href: "/momiji-uekae/", label: "モミジの植え替え", desc: "落葉期に行う移植" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
