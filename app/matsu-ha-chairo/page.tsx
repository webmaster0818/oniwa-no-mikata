import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/matsu-ha-chairo/";
const A = "text-[#2D7F3E] underline";
const SYU = "https://www.rinya.maff.go.jp/j/kanbatu/syubyou/attach/pdf/syubyou-59.pdf";
const KUI = "https://www.rinya.maff.go.jp/j/hogo/higai/matukui.html";
const NMATSU = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=612";
const NKURO = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=216";
const NAKA2 = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=9";
const NGOYO = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=248";

export const metadata: Metadata = {
  title: { absolute: "松の葉が茶色くなる原因｜全体が急に変色なら松くい虫、斑点や春の落葉は葉の病気。時期と場所で見分ける｜お庭のミカタ" },
  description: "松の葉が茶色くなる原因を、変色した時期と場所から見分ける表にまとめました。松くい虫、葉ふるい病、赤斑葉枯病、葉枯病、枝先に入る虫の特徴と、落ち葉の処分、急いで業者に相談すべき症状を公的資料をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "松の葉が茶色くなる原因",
    description: "松の葉が茶色くなる原因を、変色の時期と場所から見分け、病気・虫ごとの対処を公的資料をもとに解説した記事です。",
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
  slug: "matsu-ha-chairo",
  published: "2026-12-25",
  updatedLabel: "2026年12月25日",
  h1: "松の葉が茶色くなる原因｜時期と場所で見分ける病気・虫と対処",
  breadcrumbLabel: "松の葉が茶色くなる原因",
  tagChips: ["松", "葉が茶色", "葉ふるい病", "赤斑葉枯病", "松くい虫"],
  ldHeadline: "松の葉が茶色くなる原因｜時期と場所で見分ける病気・虫と対処",
  ldDescription: "松の葉が茶色くなる原因を、変色の時期と場所から見分け、病気・虫ごとの対処を公的資料をもとに解説した記事です。",
  lead: (<>
    <p className="mb-4">松の葉が茶色くなったら、まず<Hl>木全体か、一部の枝や葉だけか</Hl>を確認します。新潟県都市緑花センターは、9月下旬に全体が急に褐色になって枯れてきた松について、マツノザイセンチュウの被害と思われ、伐採するしかないと回答しています（出典：<a href={NMATSU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「マツ」</a>、2026年12月25日確認）。</p>
    <p className="mb-4">一部の葉だけに斑点がある、春に前年の葉だけが落ちるといった場合は、葉の病気が疑われます。葉の病気では、落ちた葉を集めて処分し、伝染を抑えることが対処の基本です。</p>
  </>),
  conclusionTitle: "全体の急な変色は早急に業者へ。一部の変色は、時期と葉の模様から原因を絞ります。",
  conclusionBody: (<><p className="mt-4">変色の様子から、疑われる原因を整理しました。</p>{table(["変色の様子", "目立つ時期", "疑われる原因"], [["木全体が急に黄色や褐色になる", "夏〜秋", "松くい虫（マツノザイセンチュウ）"], ["前年の葉が淡い黄褐色〜灰白色になり、落ちる", "春", "葉ふるい病"], ["今年の葉に小さな褐色の点が出て、暗褐色になる", "夏以降", "赤斑葉枯病"], ["葉に灰色と暗緑色の帯が交互に出て、下の葉から枯れ上がる", "7月頃から、9〜10月に激しくなる", "葉枯病（苗木の病気）"], ["葉に赤褐色の小さな点が出た後、黄色い粉が飛ぶ", "4〜5月", "葉さび病"], ["枝先や新芽だけが枯れる", "春〜秋", "シンクイムシ類やメイガ類の幼虫、ディプロディア病"], ["葉の色が全体にさえない", "梅雨明け後の高温乾燥期", "ハダニ類"]])}<p className="text-xs mt-2 text-gray-600">新潟県都市緑花センターの<a href={NMATSU} className={A} target="_blank" rel="noopener noreferrer">マツ</a>・<a href={NKURO} className={A} target="_blank" rel="noopener noreferrer">クロマツ</a>・<a href={NAKA2} className={A} target="_blank" rel="noopener noreferrer">アカマツ</a>・<a href={NGOYO} className={A} target="_blank" rel="noopener noreferrer">ゴヨウマツ</a>の回答と、<a href={SYU} className={A} target="_blank" rel="noopener noreferrer">林野庁サイト掲載の育苗の資料</a>242〜244ページ（葉枯病・葉さび病）をもとに、当サイトで整理しました（2026年12月25日確認）。葉だけでは判断できないこともあります。</p></>),
  basicsHeading: "松の葉が茶色くなる主な原因",
  basicsIntro: <p>原因によって、急ぐ度合いが大きく異なります。</p>,
  basicsLabel: "原因",
  basics: [
    { title: "松くい虫：線虫が木の中に入る", desc: "林野庁によると、松くい虫の被害は、体長1ミリに満たないマツノザイセンチュウが松の中に入ることで起こります。線虫を運ぶのは、マツノマダラカミキリです。8月に葉が急に黄色くなった黒松の相談では、葉の基部から変色し、病斑もないことが判断の手がかりとされました。" },
    { title: "葉ふるい病：前年の葉が春に落ちる", desc: "葉の斑点は11月頃から現れ、冬を越して翌年4月頃から茶色くなります。病原菌の胞子は、7〜9月の雨の後に多く飛びます。有機質が不足したやせ地での発生が多いとされています。" },
    { title: "赤斑葉枯病：今年の葉に点が出る", desc: "夏以降に、今年出た葉へ小さな褐色の点が生じます。傷んだ葉はすぐに落ちず、年を越すものが多いため、木に残った葉も翌年の伝染源になります。" },
    { title: "枝先の虫：食べられた跡やふんが残る", desc: "枯れた部分の葉が綴られ、虫のふんが付いていれば、メイガ類の幼虫の害と判断できます。数が少なければ、その部分を切り取って処分する方法が確実とされています。" },
  ],
  stepsHeading: "葉が茶色くなった松を確認する手順",
  stepsIntro: <p>写真を残しながら確認すると、業者や相談窓口に状況を伝えやすくなります。</p>,
  steps: [
    { title: "木から離れて全体を見る", desc: "変色が木全体か、一部の枝かを確かめます。全体が急に変色している場合は、次の確認を待たずに相談します。" },
    { title: "変色した葉が新しいか古いかを見る", desc: "枝先の今年の葉か、その内側の前年の葉かを区別します。葉ふるい病は前年の葉、赤斑葉枯病は今年の葉に出ます。" },
    { title: "葉の点や帯、白い粉を見る", desc: "褐色の点、灰色と暗緑色の帯、葉の付け根の白い粉（コナカイガラムシ類）がないかを確認します。" },
    { title: "枝先に穴や虫のふんがないかを見る", desc: "小さな穴やふんがあれば、枯れた部分を切り取って処分します。" },
    { title: "落ちた葉を集めて処分する", desc: "葉ふるい病も赤斑葉枯病も、傷んだ葉が伝染源になります。処分の方法は、お住まいの自治体のごみの出し方に従います。" },
  ],
  ngHeading: "松の葉が茶色いときに避けたいこと",
  ngs: [
    { title: "原因を確かめずに植え替えること", desc: "葉が赤くなった五葉松を植え替えたところ、さらに赤くなったという相談があります。病気が原因の場合、根を傷める植え替えは負担を重ねることになります。" },
    { title: "枯れた松を庭に置いたままにすること", desc: "新潟県都市緑花センターは、松くい虫が疑われる黒松を切った場合、ほかの松の近くに置かずに処分するよう回答しています。" },
    { title: "対象を確かめずに薬剤をまくこと", desc: "病気には殺菌剤、虫には殺虫剤、ハダニには殺ダニ剤というように、薬の種類が異なります。製品ラベルで、松や樹木類と、対象の病害虫に使えることを確認します。" },
  ],
  proHeading: "業者に急いで相談する症状と、回復を助ける手入れ",
  proParas: [
    <p key="0">次のどれかに当てはまる場合は、早めに造園業者や樹木医へ相談してください。夏から秋に木全体が急に変色した、近所でも松が枯れている、幹にカミキリムシの出た穴がある、の3つです。被害木の中にいるカミキリムシの幼虫は、林野庁の資料では、くん蒸・破砕・焼却などで駆除するとされています（出典：<a href={KUI} className={A} target="_blank" rel="noopener noreferrer">林野庁「松くい虫被害」</a>、2026年12月25日確認）。ほかの松への予防は<Link href="/matsukuimushi-yobo/" className={A}>庭の松の松くい虫対策</Link>で解説しています。</p>,
    <p key="1">葉ふるい病が出る松では、完熟堆肥で土を整える方法が挙げられています。肥料の考え方は<Link href="/matsu-hiryo/" className={A}>松の肥料</Link>をご覧ください。常緑樹も古い葉を入れ替えるため、内側の古い葉だけが少しずつ落ちる場合は、<Link href="/niwaki-ha-ochiru/" className={A}>庭木の葉が季節外れに落ちる原因</Link>も参考になります。古い葉を取り除く作業は<Link href="/matsu-teire/" className={A}>松の手入れの基礎知識</Link>にまとめています。</p>,

    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月25日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NMATSU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「マツ」</a></li>
        <li><a href={NKURO} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「クロマツ」</a></li>
        <li><a href={NAKA2} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「アカマツ」</a></li>
        <li><a href={NGOYO} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ゴヨウマツ」</a></li>
        <li><a href={SYU} className={A} target="_blank" rel="noopener noreferrer">林野庁サイト掲載「第3部 林業種苗の生産技術」（PDF）242〜244ページ</a></li>
        <li><a href={KUI} className={A} target="_blank" rel="noopener noreferrer">林野庁「松くい虫被害」</a></li>

      </ul>
    </div>,
  ],
  ctaHeading: "松の変色の診断や伐採を業者に相談する",
  ctaText: "変色に気づいた日、変色した範囲、周囲の松の状態を写真とともに伝え、診断と作業の見積もりを比較してご検討ください。",
  faqHeading: "松の葉の変色でよくある質問",
  faqs: [
    { q: "茶色くなった松は元に戻りますか？", a: "枯れた葉は緑に戻りません。葉の病気で一部だけが変色した場合は、落ち葉を片付けて新しい葉を守ります。木全体が急に褐色になった場合は、伐採が必要になることが多いとお考えください。" },
    { q: "松の葉先だけが茶色いのはなぜですか？", a: "病気や虫のほか、苗木ではカリウムなどの養分不足でも、葉の先から変色します。斑点の有無と、今年の葉か前年の葉かを確認してください。" },
    { q: "毎年秋に葉が半分ほど茶色くなります。", a: "新潟県都市緑花センターは、同じ内容の相談に、秋口から葉が茶色くなる葉枯れの病気と回答しています。夏から定期的に殺菌剤をまく方法が示されています。使う薬剤は、製品ラベルで対象を確認してください。" },
    { q: "松の葉の付け根が白いのは病気ですか？", a: "コナカイガラムシという虫の可能性があります。新潟県都市緑花センターは、葉の付け根の白い粉について、この虫と回答しています。" },
  ],
  related: [
    { href: "/matsukuimushi-yobo/", label: "庭の松の松くい虫対策", desc: "樹幹注入と伐採の時期" },
    { href: "/matsu-hiryo/", label: "松の肥料", desc: "不要とされる理由と例外" },
    { href: "/matsu-uekae/", label: "松の植え替え", desc: "時期・用土・根回し" },
    { href: "/matsu-teire/", label: "松の手入れの基礎知識", desc: "みどり摘み・もみあげ" },
    { href: "/niwaki-byogaichu/", label: "庭木の病害虫", desc: "症状から考える病気と害虫" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
