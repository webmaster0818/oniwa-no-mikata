import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/hiba-sentei/";
const A = "text-[#2D7F3E] underline";
const RINYA = "https://www.rinya.maff.go.jp/tohoku/sidou/jumoku/shubetu/hiba.html";
const MLIT = "https://www.mlit.go.jp/toshi/park/content/001743004.pdf";
const CHABO = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=402";
const IOWA_TIME = "https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";

const NODA = "https://www.city.noda.chiba.jp/_res/projects/default_project/_page_/001/025/495/plantcard_1903-6_C.pdf";
const NCSU = "https://plants.ces.ncsu.edu/plants/";
const IOWA = "https://yardandgarden.extension.iastate.edu/how-to/browning-and-dieback-conifers";
const ext = (href: string, text: string) => (
  <a href={href} className={A} target="_blank" rel="noopener noreferrer">{text}</a>
);

export const metadata: Metadata = {
  title: {
    absolute: "ヒバの剪定時期と方法｜手入れは6〜7月上旬と冬。芯止め・イトヒバ・枯れるときの見方｜お庭のミカタ",
  },
  description:
    "ヒバ（アスナロ）の剪定の時期と方法を、国土交通省の公園緑地工事共通仕様書、新潟県都市緑花センターと大和市の園芸相談の回答をもとにまとめました。芯止めで高さを抑える位置、イトヒバの剪定時期、庭木のヒバの種類、赤くなる・枯れるときの見方も整理しています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ヒバの剪定",
    description:
      "ヒバ（アスナロ）の手入れの時期、生垣の刈り込み、葉が赤くなる・枯れるときの見方を公的な資料をもとに整理しました。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { src: string; tree: string; time: string; note: string }[] = [
  {
    src: "国土交通省 公園緑地工事共通仕様書",
    tree: "常緑樹全般",
    time: "春の新しい枝の伸びが止まる時期、または初秋（厳寒期を除く）",
    note: "公園の樹木を剪定する工事の基準",
  },
  {
    src: "国土交通省 公園緑地工事共通仕様書",
    tree: "針葉樹全般",
    time: "初冬か春先（厳寒期を除く）",
    note: "刈り込みでは、不定芽（ふつう芽の付かない所から出る芽）が出にくい性質に注意する",
  },
  {
    src: "大和市 園芸相談の事例",
    tree: "ヒノキの垣根",
    time: "普通の刈込みは古葉が落ちる11月頃。大きく切りつめるには春",
    note: "垣根が伸び過ぎたときの相談への回答",
  },
  {
    src: "大和市 園芸相談の事例",
    tree: "イトヒバ",
    time: "まず枯枝を切り、春になってから整枝",
    note: "5月に剪定した後、ボサボサで枯枝が増えた木への回答",
  },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">資料</th>
          <th className="border px-2 py-2 text-left">樹種</th>
          <th className="border px-2 py-2 text-left">手入れ・剪定の時期</th>
          <th className="border px-2 py-2 text-left">記載</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.src + r.tree}>
            <td className="border px-2 py-2">{r.src}</td>
            <td className="border px-2 py-2">{r.tree}</td>
            <td className="border px-2 py-2">{r.time}</td>
            <td className="border px-2 py-2">{r.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      国土交通省の仕様書と大和市の園芸相談の事例の記載を当サイトで整理しました（2026年12月30日確認）。仕様書の時期はヒバだけのものではなく、常緑樹・針葉樹に共通の基準です。庭木の「ヒバ」は呼び名の幅が広いため、植えてある木の正式な樹種が分かる場合は、その樹種の剪定時期を参考にしてください。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "hiba-sentei",
  published: "2026-11-23",
  updatedLabel: "2026年12月30日",
  h1: "ヒバの剪定｜手入れは6〜7月上旬と冬。生育が遅く、葉の青い部分を残して切る",
  breadcrumbLabel: "ヒバの剪定",
  tagChips: ["ヒバ", "アスナロ", "生垣", "針葉樹", "刈り込み"],
  ldHeadline: "ヒバの剪定｜手入れは6〜7月上旬と冬。生育が遅く、葉の青い部分を残して切る",
  ldDescription:
    "ヒバ（アスナロ）の剪定の時期と方法、生垣のヒバが赤くなる・枯れるときの見方を、国土交通省・新潟県都市緑花センター・大和市などの資料をもとに解説した記事です。",
  lead: (
    <>
      <p className="mb-4">
        林野庁東北森林管理局の樹木図鑑では、<Hl>アスナロは変種ヒノキアスナロを含めて古くから（林業では）ヒバと呼ばれている</Hl>としています（出典：<a href={RINYA} className={A} target="_blank" rel="noopener noreferrer">林野庁 東北森林管理局「管内の樹木図鑑 ヒバ」</a>、2026年11月23日確認）。手入れの時期は、<Hl>春に出た新しい枝の伸びが落ち着く初夏（6〜7月上旬ごろ）と、厳しい寒さの時期を外した初冬・春先</Hl>が目安です。国土交通省の仕様書は、常緑樹の剪定を春の新しい枝の伸びが止まる時期か初秋、針葉樹を初冬か春先とし、どちらも厳寒期を除いています（出典：<a href={MLIT} className={A} target="_blank" rel="noopener noreferrer">国土交通省「公園緑地工事共通仕様書」令和8年6月（PDF）</a>、2026年12月30日確認）。
      </p>
      <p>
        本記事では、これらの資料と大和市の園芸相談の事例を照合し、庭のヒバの剪定を整理します。
      </p>
    </>
  ),
  conclusionTitle: "ヒバは生育が遅いため、初夏と冬の手入れで伸びた分を整える程度にとどめます。葉の青い部分がなくなるまで切り込まないことが大切です。",
  conclusionBody: (
    <>
      <p>
        大和市の園芸相談の事例では、移植後に葉が枯れてきたヒバについて<Hl>ヒバは葉に青い所がなければ枯れてしまっている。修復の可能性はない</Hl>と回答しています（出典：<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>、2026年12月30日確認）。剪定の時期について、国土交通省の仕様書と大和市の回答を整理すると、次のとおりです。
      </p>
      {table}
    </>
  ),
  basicsHeading: "ヒバの剪定に関する4つの基本",
  basicsIntro: <p>以下は、各資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "基本",
  basics: [
    {
      title: "「ヒバ」はアスナロの呼び名",
      desc: "林野庁東北森林管理局の樹木図鑑では、アスナロは変種ヒノキアスナロを含めてヒバと呼ばれているとし、青森のヒバ林を日本三大美林のひとつとしています。",
    },
    {
      title: "生育が遅い",
      desc: "米国ノースカロライナ州立大学の植物データベースは、アスナロの生長を遅いとしています。一度に大きく切ると、元に戻るまで時間がかかります。",
    },
    {
      title: "手入れは初夏と冬",
      desc: "国土交通省の仕様書は、常緑樹は春の新しい枝の伸びが止まる時期か初秋、針葉樹は初冬か春先に剪定するとしています。真冬の厳寒期は避けます。",
    },
    {
      title: "葉の青い部分を残す",
      desc: "大和市の事例では、葉に青い所がなければ枯れてしまっており修復の可能性はないとしています。新潟県都市緑花センターも、チャボヒバは葉のない部分から新しい芽が出ないと答えています。緑の葉が残る位置で切ります。",
    },
  ],
  extraSections: [
    {
      heading: "ヒバの芯止め｜緑の葉が付いた横枝を残して止める",
      body: (
        <>
          <p className="mb-4">
            アスナロは、放置すると大きくなる木です。米国ノースカロライナ州の大学の植物データベースは、植栽されたヒバ（アスナロ）の大きさを<Hl>高さ約9〜15m、幅約4.6〜7.6m</Hl>、生長は遅いとしています。庭で高さを抑えるには、目標の高さで幹の先を止める「芯止め」を行います。
          </p>
          <p className="mb-4">
            アイオワ州立大学の資料によると、針葉樹は新しい枝を出せる予備の芽が少なく、その芽の多くは枝先側の若い部分にあります。葉のない太い幹だけを残すと、緑が戻りにくくなります。芯を止める位置は、<Hl>すぐ下に緑の葉が付いた横枝が残るところ</Hl>を選びます。背丈を大きく下げたい場合は、横枝の葉がどこまで残っているかを先に確かめてください。芯止めと切り下げの違いは<Link href="/niwaki-hikuku-suru/" className={A}>大きくなりすぎた庭木を低くする</Link>にまとめています。
          </p>
          <p className="text-xs text-gray-600">
            出典：{ext(NCSU + "thujopsis-dolabrata/", "ノースカロライナ州立大学ほか「Thujopsis dolabrata」")}（英語。フィートを当サイトでメートルに換算）、{ext(IOWA, "アイオワ州立大学「Browning and Dieback on Conifers」")}（英語）。2026年12月29日確認。大きさは米国で植えられた木の目安で、日本の庭では気候や土によって変わります。
          </p>
        </>
      ),
    },
    {
      heading: "イトヒバの剪定時期｜枯れ枝を先に切り、春に整枝する",
      body: (
        <>
          <p className="mb-4">
            イトヒバは、<Hl>毎年春に整枝するのが普通</Hl>と、大和市の園芸相談の事例で回答されています。植えて30年の木を5月に剪定した翌年、枝が乱れて枯れ枝が増えたという相談への回答です。枯れ枝を先に切っておき、整枝は春になってから行うよう案内しています。
          </p>
          <p className="mb-4">
            野田市の植物図鑑によると、イトヒバは「ヒヨクヒバ」ともいい、サワラの園芸品種です。枝葉が糸のように長く伸びて垂れ下がります。葉が黄色い小型の品種「ゴールデンモップ」は、高さ約60cmになるまでに10年かかることもある生長の遅い木で、剪定はほとんど要らないとされています（米国の大学の資料）。
          </p>
          <p className="text-xs text-gray-600">
            出典：{ext(YAMATO, "大和市 園芸相談の事例《庭木》（PDF）")}、{ext(NODA, "野田市の植物図鑑「サワラ」（PDF）")}、{ext(NCSU + "chamaecyparis-pisifera-golden-mop/", "ノースカロライナ州立大学ほか「Golden Mop」")}（英語）。2026年12月29日確認。
          </p>
        </>
      ),
    },
    {
      heading: "庭木の「ヒバ」の種類と見分け方",
      body: (
        <>
          <p className="mb-4">
            「ヒバ」と呼ばれる庭木には、アスナロのほか、イトヒバのようなサワラの園芸品種があります。サワラとよく似たヒノキも、庭木や生垣に使われます。元の樹種が分かると、剪定の時期や大きさの目安を選びやすくなります。サワラとヒノキは、<Hl>枝葉を裏返したときの白い部分の形</Hl>で見分けられます。園芸品種でも同じ方法が使えます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#f3f7f1]">
                  <th className="border px-2 py-2 text-left">樹種</th>
                  <th className="border px-2 py-2 text-left">見分けるところ</th>
                  <th className="border px-2 py-2 text-left">庭木での呼び名</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-2 py-2">アスナロ</td>
                  <td className="border px-2 py-2">うろこ状の葉が厚く、つやのある緑色。裏に白い帯がある</td>
                  <td className="border px-2 py-2">ヒバ（林業での呼び名）</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">サワラ</td>
                  <td className="border px-2 py-2">葉の裏の白い部分がX字の形</td>
                  <td className="border px-2 py-2">イトヒバ（ヒヨクヒバ）</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">ヒノキ</td>
                  <td className="border px-2 py-2">葉の裏の白い部分がY字の形</td>
                  <td className="border px-2 py-2">ヒノキ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs mt-2 text-gray-600">
            サワラとヒノキは{ext(NODA, "野田市の植物図鑑「サワラ」（PDF）")}、アスナロの葉は{ext(NCSU + "thujopsis-dolabrata/", "ノースカロライナ州立大学ほか「Thujopsis dolabrata」")}（英語）をもとに当サイトで整理しました。2026年12月29日確認。
          </p>
        </>
      ),
    },
    {
      heading: "ヒバが茶色くなる・枯れるときの見分け方",
      body: (
        <>
          <p className="mb-4">
            茶色くなった場所と時期で、様子を見てよい場合と手当てが要る場合に分かれます。
          </p>
          <ul className="list-disc pl-5 space-y-2 mb-4">
            <li><Hl>秋に、内側の古い葉だけが茶色い</Hl>：針葉樹の自然な落葉の場合があります。枝先の緑が保たれていれば、特別な手当ては要らないとされています。</li>
            <li><Hl>冬から春に、枝先が茶色い</Hl>：寒さと乾いた風で葉の水分が失われた場合があります。植えて5年以内の若い木に多い症状です。</li>
            <li><Hl>夏に、若い木の枝先が茶色い</Hl>：水不足が考えられます。アスナロは乾燥に弱く、風が強く当たる場所も避けたい木です。</li>
          </ul>
          <p className="mb-4">
            冬や春先に枝先が茶色くなっても、すぐには切らないでください。芽が生きていれば、春に新しい葉が出ます。新芽が出そろってから、芽の出なかった枝を生きている部分まで切り戻します。
          </p>
          <p className="text-xs text-gray-600">
            出典：{ext(IOWA, "アイオワ州立大学「Browning and Dieback on Conifers」")}、{ext(NCSU + "thujopsis-dolabrata/", "ノースカロライナ州立大学ほか「Thujopsis dolabrata」")}（いずれも英語）。2026年12月29日確認。アイオワ州は冬に土が凍る寒冷な地域です。日本の暖かい地域では冬の乾燥害の出方が異なるため、水切れや根の傷みもあわせてご確認ください。
          </p>
        </>
      ),
    },
  ],
  stepsHeading: "ヒバの生垣を整える4つの手順",
  stepsIntro: <p>国土交通省の仕様書と、園芸相談の回答にもとづく流れです。刈り込みの方法は、同じヒノキ科のチャボヒバについての回答も参考にしています。</p>,
  steps: [
    {
      title: "枯れ枝・折れ枝を先に取り除く",
      desc: "国土交通省の仕様書は、主に剪定する枝として、枯れ枝、病害虫の被害が大きい枝、折れて危険になるおそれのある枝などを挙げています。大和市の事例でも、イトヒバはまず枯枝を切るとしています。",
    },
    {
      title: "6〜7月上旬に伸びた分を刈る",
      desc: "春に出た新しい枝の伸びが落ち着いてから刈ります。アイオワ州立大学の資料も、常緑樹の生垣の刈り込みは新芽が伸びた直後の晩春から初夏に始め、真夏を過ぎてからの強い剪定は避けるとしています（米国中西部の時期で、日本では芽の伸びに合わせます）。",
    },
    {
      title: "上を強く、裾を弱く刈る",
      desc: "新潟県都市緑花センターは、チャボヒバの垣根について、下枝は勢いが弱いため、台形に仕立てるつもりで上の方を強く刈ると答えています。国土交通省の仕様書も、裾の枝が大切な木は上を強く、下を弱く刈り込むとしています。",
    },
    {
      title: "大きく低くしたいときは春に行う",
      desc: "大和市の事例では、伸び過ぎたヒノキの垣根を大きく切りつめるには春が良く、普通の刈込みは古葉が落ちる11月頃が良いとしています。",
    },
  ],
  ngHeading: "ヒバの剪定で避けたいこと",
  ngs: [
    {
      title: "緑の葉がなくなるまで切り込むことは避けます",
      desc: "大和市の事例では、ヒバは葉に青い所がなければ枯れてしまっているとしています。枝の途中で緑の葉が残るように切ります。",
    },
    {
      title: "成長した木を気軽に移植することは避けます",
      desc: "大和市の事例では、移植後に葉が枯れたヒバについて修復の可能性はないと回答しています。",
    },
    {
      title: "一部が赤くなった木を放置することは避けます",
      desc: "大和市の事例では、生垣のヒバが4本だけ赤くなったという相談に、生育状態が悪いものと思われるとし、少し肥料を施して様子をみるとしています。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      <Hl>生垣が長い、背丈を大きく下げたい、一部が赤茶色になって原因が分からない</Hl>といった場合は、庭木の剪定業者に相談すると作業がまとまります。依頼するときは、木の高さと本数、赤くなっている位置、希望の高さを伝えてください。
    </p>,
    <p key="2">
      洋風の針葉樹の手入れは<Link href="/conifer-teire/" className={A}>コニファーの剪定・手入れ</Link>、生垣の刈り込みの基本は<Link href="/ikegaki-karikomi/" className={A}>生垣の刈り込み</Link>、裾が透けてきたときの見方は<Link href="/ikegaki-shitaeda-kare/" className={A}>生垣の下枝が枯れる原因</Link>、業者ごとの料金の出し方は<Link href="/agents/" className={A}>庭業者の一覧・比較</Link>にまとめています。刈り込みの方法の出典は、国土交通省「公園緑地工事共通仕様書」、{ext(CHABO, "新潟県都市緑花センター 植物Q&A「チャボヒバ」")}、{ext(IOWA_TIME, "アイオワ州立大学「Proper Time to Prune Trees and Shrubs」")}（英語）です（いずれも2026年12月30日確認）。
    </p>,
  ],
  ctaHeading: "木の高さと葉の色の変化を伝えて相談する",
  ctaText:
    "ヒバは生育が遅く、切り過ぎると戻りにくい木です。背丈を大きく下げたいときや、葉が赤茶色に変わったときは、業者と相談すると安心です。",
  faqHeading: "ヒバの剪定のよくある質問",
  faqs: [
    {
      q: "ヒバの剪定はいつがよいですか？",
      a: "春に出た新しい枝の伸びが落ち着く初夏と、厳寒期を外した初冬・春先が目安です。国土交通省の仕様書は、常緑樹は春の新しい枝の伸びが止まる時期か初秋、針葉樹は初冬か春先としています。大和市の園芸相談の事例では、ヒノキの垣根の普通の刈込みは古葉が落ちる11月頃、大きく切りつめるには春が良いとしています。",
    },
    {
      q: "イトヒバの剪定時期はいつですか？",
      a: "大和市の園芸相談の事例では、イトヒバは毎年春に整枝するのが普通としています。枯れ枝は先に切っておき、春になってから形を整えます。",
    },
    {
      q: "ヒバは芯止めをして低くできますか？",
      a: "幹の先を止めて高さを抑えることはできます。針葉樹は葉のない部分から新しい枝が出にくいため、すぐ下に緑の葉が付いた横枝が残る位置で止めます。背丈を大きく下げたい場合は、残る葉の量を業者に見てもらうと判断しやすくなります。",
    },
    {
      q: "ヒバとアスナロは同じ木ですか？",
      a: "林野庁東北森林管理局の樹木図鑑では、アスナロは変種ヒノキアスナロを含めて古くから（林業では）ヒバと呼ばれているとしています。庭木の名前としては、ほかのヒノキ科の木にも「ヒバ」が付くことがあります。",
    },
    {
      q: "生垣のヒバの一部だけが赤くなりました。",
      a: "大和市の園芸相談の事例では、生垣のヒバが4本だけ赤くなったという相談に、生育状態が悪いものと思われるとし、少し肥料を施して様子をみるとしています。",
    },
    {
      q: "茶色くなったヒバの枝は元に戻りますか？",
      a: "大和市の園芸相談の事例では、ヒバは葉に青い所がなければ枯れてしまっており、修復の可能性はないとしています。緑の葉が残っている枝を生かして形を整えます。",
    },
  ],
  related: [
    { href: "/nioihiba-sentei/", label: "ニオイヒバの剪定", desc: "葉のある位置で切る、生垣の刈り方" },
    { href: "/mominoki-sentei/", label: "もみの木の剪定", desc: "枯れ枝を取る程度にとどめる理由と、必要な広さ" },
    {
      href: "/conifer-teire/",
      label: "コニファーの剪定・手入れ",
      desc: "茶色く枯れ込む原因",
    },
    {
      href: "/ikegaki-karikomi/",
      label: "生垣の刈り込み",
      desc: "時期と刈り方の基本",
    },
    {
      href: "/ikegaki-shurui/",
      label: "生垣に向く木の種類",
      desc: "4市の資料に共通する樹種",
    },
    {
      href: "/inutsuge-sentei/",
      label: "イヌツゲの剪定",
      desc: "生垣に多い常緑樹",
    },
  ],
};

export default function HibaSenteiPage() {
  return <KnowArticle data={data} />;
}
