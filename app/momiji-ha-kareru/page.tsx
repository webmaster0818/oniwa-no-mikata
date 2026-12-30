import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/momiji-ha-kareru/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "もみじの葉が枯れる原因｜枝ごと枯れるならカミキリムシ、葉の縁だけなら乾燥と西日を確認｜お庭のミカタ" },
  description: "もみじの葉が枯れる原因を、枝ごと枯れる場合、葉の縁だけが茶色くなる場合、木全体が弱る場合に分けて解説します。幹の穴と木くずの見方、枯れ枝の切り方を、新潟県都市緑花センターと熊本市の資料をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "もみじの葉が枯れる原因",
    description: "もみじの葉が枯れる原因を、枝枯れ、葉の縁の傷み、木全体の弱りに分けて公的資料をもとに解説した記事です。",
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
  slug: "momiji-ha-kareru",
  published: "2026-12-25",
  updatedLabel: "2026年12月25日",
  h1: "もみじの葉が枯れる原因｜枝枯れ・葉の縁の傷み・木全体の弱りの見分け方",
  breadcrumbLabel: "もみじの葉が枯れる原因",
  tagChips: ["もみじ", "葉が枯れる", "カエデ", "カミキリムシ", "枝枯れ"],
  ldHeadline: "もみじの葉が枯れる原因｜枝枯れ・葉の縁の傷み・木全体の弱りの見分け方",
  ldDescription: "もみじの葉が枯れる原因を、枝枯れ、葉の縁の傷み、木全体の弱りに分けて公的資料をもとに解説した記事です。",
  lead: (<>
    <p className="mb-4">もみじの葉が枯れたときは、葉より先に<Hl>幹の低い位置に穴や木くずがないか</Hl>を確かめます。新潟県都市緑花センターは、枝枯れが進む相談や、紅葉の前に葉が色づいて落ちる相談に、カミキリムシの被害と回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=655" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「モミジ」</a>、2026年12月25日確認）。</p>
    <p className="mb-4">幹に異常がなく、葉の縁や先だけが茶色いときは、乾燥や強い日差しを疑います。熊本市の樹種表では、もみじ類は日当たりが「中」から「陰」、土の湿り気が「中」から「湿」の木とされています（出典：<a href="https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf" className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」（PDF）</a>巻末の樹種表、2026年12月25日確認）。日なたの乾いた場所は、もともと苦手な環境です。</p>
  </>),
  conclusionTitle: "枯れ方が「一部の枝」か「葉の縁」か「木全体」かで、確かめる場所を変えます。",
  conclusionBody: (<><p className="mt-4">枯れ方ごとに、考えられる原因と確かめる場所を整理しました。</p>{table(["枯れ方", "考えられる原因", "確かめる場所"], [["一部の枝の葉がまとめて枯れる", "カミキリムシの幼虫、枝枯病", "枯れた部分と元気な部分の境目、幹の樹皮"], ["大枝が片側から次々に枯れる", "胴枯病、カミキリムシの幼虫（テッポウムシ）、幹が腐る病気", "幹の穴、キノコの有無"], ["紅葉の時期より前に色づいて落ちる", "カミキリムシの幼虫", "地面から1.5mくらいまでの幹"], ["葉の縁や先だけが茶色く縮れる", "土の乾燥、強い日差しと西日", "株元の土、西日の当たる時間"], ["葉が食べられて減っていく", "ミノムシ、イラガなど葉を食べる虫", "葉の裏と枝"], ["木全体の勢いが急に落ちた", "カミキリムシの幼虫、根の傷み", "幹の穴、周囲の水の流れの変化"]])}<p className="text-xs mt-2 text-gray-600"><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=655" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「モミジ」</a>・<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=119" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「カエデ」</a>の複数の回答をもとに、当サイトで枯れ方ごとに整理しました（2026年12月25日確認）。「葉の縁や先だけが茶色く縮れる」の行は、熊本市の樹種表にある日当たりと湿り気の条件から当サイトが補ったものです。</p></>),
  basicsHeading: "もみじの葉と枝が枯れる主な原因",
  basicsIntro: <p>もみじはカミキリムシの被害を受けやすく、切り口からも枯れ込みやすい木です。</p>,
  basicsLabel: "原因",
  basics: [
    { title: "カミキリムシの幼虫", desc: "親の虫が6〜8月に樹皮へ卵を産み、ふ化した幼虫が幹の中を食べ進みます。幹を一周するように樹皮の下を食べられると、枯死も避けられないとされています。" },
    { title: "太い枝の切り口からの枯れ込み", desc: "新潟県都市緑花センターは、大枝を切ると切り口から枯れやすい樹種だと説明しています。剪定した年の後に枝が枯れてきたときは、切り口の周囲を確かめます。" },
    { title: "乾燥と強い日差し", desc: "もみじ類は湿り気のある土を好む木です。夏の西日が当たる場所や、根の範囲が狭い場所では、葉の縁から傷みやすくなります。海の近くでは、潮風にも弱い木とされています（熊本市の表の耐潮性は「弱」）。" },
    { title: "幹や根の病気", desc: "植えて70年ほどの木の大枝が枯れた相談では、胴枯病と、キノコが出る場合の腐朽菌による病気も挙げられています。腐朽菌の病気には、適切な防除法がないとされています。" },
  ],
  stepsHeading: "葉が枯れたもみじを確かめる手順",
  stepsIntro: <p>上から順に確かめると、急いで対処する必要があるかどうかを判断しやすくなります。</p>,
  steps: [
    { title: "幹の根元から1.5mの高さまでを一周見る", desc: "穴、木くずのような虫のふん、樹皮のはがれを探します。株元の草は、幹が見えるように刈っておきます。" },
    { title: "枯れた枝をたどり、境目を見る", desc: "元気な部分との境目に、樹皮のはがれや侵入した穴がないかを確かめます。" },
    { title: "穴があれば、ふんを除いてから薬剤を入れる", desc: "樹木のカミキリムシに使える、ノズル付きの殺虫剤を穴に差し込みます。対象の植物と使い方は、製品ラベルで確認します。" },
    { title: "枯れた枝を、生きている部分まで戻って切る", desc: "切り口はなめらかに、清潔に仕上げます。大きな切り口には保護剤を塗ります。" },
    { title: "株元の乾きを確かめ、水を与える", desc: "葉の縁だけが傷んでいる場合は、土が乾いていれば株元に水を与え、落ち葉などで地面を覆って乾燥を防ぎます。" },
  ],
  ngHeading: "もみじの葉が枯れたときに避けたいこと",
  ngs: [
    { title: "原因を確かめずに殺菌剤をまくこと", desc: "葉が枯れて早く落ちるため殺菌剤をまいたが、効果がなかったという相談があります。このときの回答は、病気ではなくカミキリムシの被害でした。" },
    { title: "夏に大枝を切ること", desc: "もみじは樹液の動きが早く、大枝の剪定は2月初め頃までに済ませるよう回答されています。夏は枯れた枝だけを取り除きます。" },
    { title: "弱った木に肥料を多く与えること", desc: "原因が幹の虫や根の傷みにある場合、肥料では回復しません。先に幹と株元を確かめます。" },
  ],
  proHeading: "回復を見込める状態と、業者に相談する目安",
  proParas: [
    <p key="0">葉の縁だけが傷んでいて、枝に張りがあり、冬芽が付いていれば、翌年の芽吹きを待って判断します。この目安は当サイトの補足です。枯れているかどうかの確かめ方は<Link href="/niwaki-kareta/" className={A}>庭木が枯れたかの見分け方</Link>、秋に色づかない場合は<Link href="/momiji-koyo-shinai/" className={A}>もみじが紅葉しない原因</Link>をご覧ください。</p>,
    <p key="1">木くずが出ている穴では、虫がかなり内部に入っていて、駆除が難しいことが多いとされています。穴がいくつもある木、樹皮が幹を一周してはがれた木、キノコが出た木は、枝や幹が折れる危険もあるため、早めに業者や樹木医へ相談してください。虫の種類と穴の見分け方は<Link href="/niwaki-kikuzu-ana/" className={A}>庭木の幹の木くず・穴の原因</Link>で解説しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月25日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=655" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「モミジ」</a></li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=119" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「カエデ」</a></li>
        <li><a href="https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf" className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」（PDF）</a> 巻末の樹種表</li>
      </ul>
    </div>,
  ],
  ctaHeading: "枯れてきたもみじの診断を業者に相談する",
  ctaText: "枯れ始めた時期、枯れた枝の位置、幹の穴や木くずの写真を伝え、診断だけか、枝の撤去や伐採まで含むかを分けて見積もりを比較してご検討ください。",
  faqHeading: "もみじの葉が枯れたときによくある質問",
  faqs: [
    { q: "もみじの葉が夏に茶色くなりました。枯れていますか？", a: "葉の縁だけの傷みなら、木が枯れたとは限りません。枝を軽く曲げて折れずにしなるか、幹に穴がないかを確かめます。" },
    { q: "枯れた枝はいつ切ればよいですか？", a: "枯死した枝は、見つけたときに生きている部分まで戻って切ります。生きている大枝の剪定は、2月初め頃までに済ませます。" },
    { q: "カミキリムシの被害を防ぐ方法はありますか？", a: "卵を産む6〜7月頃に、地面から1.5mくらいまでの幹を重点的に見て、かじった傷を見つけたら押しつぶす方法が示されています。成虫は見つけ次第、取り除きます。" },
    { q: "植えて数年のもみじに白い虫が付き、芽が出るのが遅れています。", a: "新潟県都市緑花センターは、弱ったところに虫が付いたとみて、冬の間の防除を勧めています。" },
  ],
  related: [
    { href: "/momiji-hachiue/", label: "もみじの鉢植え", desc: "水やりの目安、剪定の時期、冬の根の守り方" },
    { href: "/momiji-koyo-shinai/", label: "もみじが紅葉しない原因", desc: "気温・日当たり・肥料の確認" },
    { href: "/momiji-kaede-teire/", label: "モミジ・カエデの手入れ", desc: "強い剪定を避ける理由" },
    { href: "/niwaki-kikuzu-ana/", label: "庭木の幹の木くず・穴の原因", desc: "穴の大きさと虫の見分け方" },
    { href: "/niwaki-ha-ochiru/", label: "庭木の葉が季節外れに落ちる原因", desc: "水切れ・病気・虫の確認" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
