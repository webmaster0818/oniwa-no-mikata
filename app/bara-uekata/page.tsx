import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/bara-uekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "バラの植え方｜庭植えは12月が最適、11月中旬から。深植えを避け、土を深く耕してから植える｜お庭のミカタ" },
  description: "バラを庭に植える時期と手順を解説します。鉢植えの株を庭に下ろす時期は11月中旬以降で最適は12月。土の深さとpH、植え穴の準備、深植えを避ける高さの決め方を公的資料をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "バラの植え方",
    description: "バラを庭に植える時期、土の深さとpH、植え穴の準備と植え付けの手順を公的資料をもとに整理した記事です。",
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
  slug: "bara-uekata",
  published: "2026-12-25",
  updatedLabel: "2026年12月25日",
  h1: "バラの植え方｜庭に植える時期・土の準備・深植えを避ける手順",
  breadcrumbLabel: "バラの植え方",
  tagChips: ["バラ", "植え方", "庭植え", "植え穴", "時期"],
  ldHeadline: "バラの植え方｜庭に植える時期・土の準備・深植えを避ける手順",
  ldDescription: "バラを庭に植える時期、土の深さとpH、植え穴の準備と植え付けの手順を公的資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">鉢植えのバラを庭に植える時期は、<Hl>11月中旬以降で、最適は12月</Hl>です。新潟県都市緑花センターは、鉢の土をすべて落とし、枯れた細い根や病気の根を切ってから植えるよう回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a>、2026年12月25日確認）。</p>
    <p className="mb-4">植える前に、土を深くまで耕しておきます。バラは同じ場所で何年も育つため、植えた後に下の土を直すことは難しくなります。このページでは、植える場所の準備から水やりまでを順に説明します。</p>
  </>),
  conclusionTitle: "葉の落ちる冬に、耕した土へ、株元が埋まりすぎない高さで植えます。",
  conclusionBody: (<><p className="mt-4">植える株の状態によって、時期と根の扱いが変わります。</p>{table(["植える株", "時期の目安", "根と土の扱い"], [["鉢で育てた株を庭に下ろす", "11月中旬以降。最適は12月", "鉢の土をすべて落とし、枯れた細い根と病気の根を切る"], ["庭のつるバラを別の場所へ移す", "花が終わり、葉が落ちた冬", "大きく掘り、枝を半分以下に減らす。根を乾かさない"], ["やむを得ず冬以外に移す", "適期外", "枝葉とつぼみを落とし、土をなるべく付けたまま移す。風と日の当たらない所で管理する"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a>（2026年12月25日確認）。複数の相談への回答を、当サイトで株の状態別にまとめました。新潟県での回答のため、時期は地域の気候に合わせて調整してください。</p></>),
  basicsHeading: "植える前に確かめる土の条件",
  basicsIntro: <p>土の数値は、<a href="https://www.maff.go.jp/j/seisan/kankyo/hozen_type/h_sehi_kizyun/pdf/tuti24.pdf" className={A} target="_blank" rel="noopener noreferrer">「各作物の土づくり 花き」（農林水産省ウェブサイト掲載・PDF）</a>にあるバラの項目によるものです。切り花を生産する人に向けた基準のため、家庭の庭では目安としてご覧ください。</p>,
  basicsLabel: "土",
  basics: [
    { title: "根が張れる深さは80cm〜1mが目標", desc: "下に固い層があって地下水が高く、水はけの悪い土では、根が浅くなり株の勢いが落ちるとされています。家庭の庭ですべてを掘り返す必要はありませんが、固い層がないかを確かめます。" },
    { title: "土が深いほど新しい枝が増える", desc: "同じ資料が引用する愛知県の基準では、新しい枝（シュート）の発生数は、土の厚さが25cmで3.1、50cmで3.2、100cmで4.0でした。" },
    { title: "混ぜるのは分解の遅い有機物", desc: "バーク堆肥など、土のすき間を長く保てる資材が効果的とされています。りん酸のためすぎは鉄の不足につながるため、りん酸の多い肥料を大量に入れないようにします。" },
    { title: "建物の跡地では土を確かめる", desc: "壁土の混じった場所に植えたいという相談に、新潟県都市緑花センターは、調整済みのピートを2割くらい混ぜてから植えるよう回答しています。" },
  ],
  stepsHeading: "バラを庭に植える手順",
  stepsIntro: <p>植え穴の作り方と水やりは、<a href="https://www.mlit.go.jp/common/001181132.pdf" className={A} target="_blank" rel="noopener noreferrer">国土交通省ウェブサイト「公園緑地工事共通仕様書」（平成27年4月版・PDF）</a>の植え付けの規定を家庭の庭に当てはめたものです。バラだけを対象にした規定ではありません。</p>,
  steps: [
    { title: "根より余裕のある大きさに穴を掘る", desc: "がれきや石を取り除き、穴の底も耕します。底が粘土で水がたまる場所は、別の場所を検討します。" },
    { title: "堆肥などの有機物を土に混ぜる", desc: "掘り上げた土に混ぜます。肥料は、根に直接触れないようにします。" },
    { title: "根を整える", desc: "鉢の土を落とし、黒く枯れた根や病気の根を切ります。根が乾かないうちに次の作業へ進みます。" },
    { title: "高さを合わせて据える", desc: "根の付け根の最上部が、土に隠れるくらいの高さに合わせます。深く植えることは避けます。" },
    { title: "水を入れながら土をなじませる", desc: "土を戻しながら水を注ぎ、棒でつついて根のまわりのすき間をなくします。" },
    { title: "株元に水鉢を作り、支柱を立てる", desc: "株のまわりに土手を作って水をたっぷり与えます。風で株が揺れないように、支柱で留めます。" },
  ],
  ngHeading: "バラを植えるときに避けたいこと",
  ngs: [
    { title: "深く植えること", desc: "国土交通省の仕様書は、樹木の深植えは絶対に避けると定めています。植えた後に土が沈むことも考え、高さを確かめながら土を戻します。" },
    { title: "根を乾かしたまま置くこと", desc: "掘り上げた株や鉢から抜いた株は、その日のうちに植えます。植えられないときは、根に土をかぶせて乾燥を防ぎます。" },
    { title: "根に大きなコブがある株を植えること", desc: "新潟県都市緑花センターは、根にコブができて育ちの悪い株を根頭がんしゅ病とみて、有効な防除法がないため処分するよう回答しています。" },
  ],
  proHeading: "植えた後の管理と、業者に任せる目安",
  proParas: [
    <p key="0">植え付けた後の仕上げの剪定は、新潟県では2月末から3月半ばが目安です。冬の備えは<Link href="/bara-fuyugoshi/" className={A}>バラの冬越し</Link>、肥料の時期と種類は<Link href="/bara-hiryo/" className={A}>バラの肥料と土</Link>で説明しています。月ごとの作業は<Link href="/bara-nenkan-schedule/" className={A}>バラの年間スケジュール</Link>にまとめました。</p>,
    <p key="1">下の土が固くて掘れない、雨の後に水が引かないという庭では、土の入れ替えや排水の工事が必要になることがあります。庭に植えずに育てる場合は、<Link href="/bara-hachiue/" className={A}>バラの鉢植えと植え替え</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月25日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a>（質問ごとに受付時期を記載）</li>
        <li><a href="https://www.maff.go.jp/j/seisan/kankyo/hozen_type/h_sehi_kizyun/pdf/tuti24.pdf" className={A} target="_blank" rel="noopener noreferrer">「各作物の土づくり 花き」（農林水産省ウェブサイト掲載・PDF）</a> 158ページ</li>
        <li><a href="https://www.mlit.go.jp/common/001181132.pdf" className={A} target="_blank" rel="noopener noreferrer">国土交通省ウェブサイト「公園緑地工事共通仕様書」（平成27年4月版・PDF）</a> 植栽 第4節 2-4-1 一般事項</li>
      </ul>
    </div>,
  ],
  ctaHeading: "バラを植える場所の土の改良を業者に相談する",
  ctaText: "植える本数と場所、雨の後に水が引くまでの時間、掘ったときに出た石やがれきの写真を伝え、土の入れ替えを含む見積もりを比較してご検討ください。",
  faqHeading: "バラの植え方でよくある質問",
  faqs: [
    { q: "バラを庭に植えるのに最適な月はいつですか？", a: "新潟県都市緑花センターは、鉢植えを庭に下ろす時期を11月中旬以降とし、最適は12月と回答しています。" },
    { q: "春に買った鉢植えのバラは、すぐ庭に植えられますか？", a: "鉢の土を落とす植え方は、葉の落ちた時期が向いています。春から秋は鉢のまま育て、冬に植える方法が安全です。根詰まりがひどいときは、先に一回り大きな鉢へ移します。" },
    { q: "バラを植える穴の深さはどのくらいですか？", a: "今回確認した公的資料に、家庭でバラ1株を植える穴の寸法は示されていません。根が無理なく広がる大きさに掘り、底も耕します。切り花の生産では、根が張れる土の深さとして80cm〜1mが目標とされています。" },
    { q: "バラの土は酸性がよいですか？", a: "弱い酸性が目安です。詳しい数値はバラの肥料と土のページで紹介しています。" },
  ],
  related: [
    { href: "/bara-nenkan-schedule/", label: "バラの年間スケジュール", desc: "月ごとの剪定・肥料・病害虫の作業" },
    { href: "/bara-hachiue/", label: "バラの鉢植えと植え替え", desc: "鉢で育てる場合の時期と頻度" },
    { href: "/bara-hiryo/", label: "バラの肥料と土", desc: "pHと元肥・追肥の目安" },
    { href: "/niwaki-uetsuke/", label: "庭木の植え付け", desc: "樹種別の時期と植え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
