import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/momiji-uekae/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "モミジの植え替え｜時期は2〜3月上旬か11〜12月上旬。鉢は落葉後に剪定し、春先に植え替える｜お庭のミカタ" },
  description: "モミジの植え替え時期を、世田谷区の樹種一覧、大和市の園芸相談、北海道立総合研究機構の資料をもとに整理しました。鉢植えと庭木の違い、剪定との順番、植え替え後の肥料を表で確認できます。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "モミジの植え替え",
    description: "モミジの植え替えは落葉期に行います。鉢植えは、落葉後に剪定してから春先に植え替えます。",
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
  slug: "momiji-uekae",
  published: "2026-12-17",
  updatedLabel: "2026年12月17日",
  h1: "モミジの植え替え｜2〜3月上旬か11〜12月上旬の落葉期に、根を乾かさず行う",
  breadcrumbLabel: "モミジの植え替え",
  tagChips: ["モミジ", "カエデ", "植え替え", "移植", "鉢植え"],
  ldHeadline: "モミジの植え替え｜2〜3月上旬か11〜12月上旬の落葉期に、根を乾かさず行う",
  ldDescription: "モミジの植え替えは落葉期に行います。鉢植えは、落葉後に剪定してから春先に植え替えます。",
  lead: (<>
    <p className="mb-4">モミジの植え替えは、<Hl>2月〜3月上旬、または11月〜12月上旬</Hl>が適期です。世田谷区の樹種一覧がモミジの移植時期として示している期間で、どちらも葉のない時期に当たります（出典：<a href="https://www.city.setagaya.lg.jp/documents/4728/29589_7.pdf" className={A} target="_blank" rel="noopener noreferrer">世田谷区 樹種一覧</a>、2026年12月17日確認）。</p>
    <p className="mb-4">鉢植えで大きくなった株は、<Hl>落葉したら先に枝を整え、翌春に植え替え</Hl>ます。大和市の園芸相談が、2mに育った鉢植えのカエデとモミジを1本ずつに分けたいという質問に、この順番で回答しています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》</a>、2026年12月17日確認）。</p>
  </>),
  conclusionTitle: "落葉後に枝を整え、芽が動く前に植え替えます。切る作業と根を動かす作業は、どちらも葉のない間に終わらせます。",
  conclusionBody: (<><p className="mt-4">鉢植えと庭木では、準備の進め方が異なります。</p><>{table(["対象", "時期", "準備"], [["鉢植え", "春先（芽が動く前）", "前の冬、落葉後に整枝と剪定を済ませる"], ["庭の若木", "2〜3月上旬、11〜12月上旬", "根鉢をできるだけ大きく掘る"], ["庭の大きな木", "芽吹き前", "前もって春先に根回しを行い、細い根を出させておく"]])}<p className="text-xs mt-2 text-gray-600">出典：世田谷区 樹種一覧、大和市 園芸相談の事例、<a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/iji.html" className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのＱ＆Ａ</a>（いずれも2026年12月17日確認）。</p></></>),
  basicsHeading: "植え替えの前に知っておくモミジの性質",
  basicsIntro: (<><p>世田谷区の一覧で、モミジは移植の難易が「○（移植時期や方法に注意が必要）」に分類されています。時期を守れば植え替えられますが、根と切り口の扱いに注意します。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "掘り上げると細い根の大半を失う", desc: "北海道立総合研究機構によると、2m程度の苗木でも、移植で失われる細根は約90%に達します。大きな木ほど、残る細根は少なくなります。" },
    { title: "大枝の切り口が枯れ込みやすい", desc: "新潟県都市緑花センターは、大枝の切り口には保護剤を塗るよう回答しています。樹液の動きが早いため、剪定は2月初め頃までに済ませます。" },
    { title: "日なたを好み、土は壌土が合う", desc: "植える場所は日当たりと水はけで選びます。粘土のように固い土では、植え穴の周りも広めにほぐします。" },
    { title: "弱った株にはカミキリムシが入りやすい", desc: "植え替え前に、地上1m以下の幹を見て、傷や木くずのような虫のふんがないか確認します。被害がある株は、虫への対処を先に行います。" },
  ],
  stepsHeading: "モミジの植え替えの手順",
  stepsIntro: <p>鉢植えと、人の手で動かせる大きさの若木を想定した手順です。</p>,
  steps: [
    { title: "落葉後に枝を整える", desc: "枯れた枝と混み合った細い枝を先に切ります。根が減る分の枝を減らしておく準備にもなります。" },
    { title: "新しい場所や鉢を用意する", desc: "掘り上げる前に植え穴と土を用意し、根が外気にさらされる時間を短くします。" },
    { title: "根鉢を崩しすぎずに掘り上げる", desc: "庭木は根と土を一体のまま、できるだけ大きく掘ります。長い距離を運ぶ場合は、湿らせた布などで包みます。" },
    { title: "元と同じ深さに植え、水を与える", desc: "土と根の間に隙間が残らないように水を入れます。背の高い株は支柱で固定します。" },
    { title: "肥料は約2か月後から少しずつ", desc: "植え替え直後の多い肥料は適しません。同機構は、2か月ぐらいたってから少しずつ与えるよう説明しています。" },
  ],
  ngHeading: "モミジの植え替えで避けたいこと",
  ngs: [
    { title: "葉のある時期に掘り上げることは避けます", desc: "葉から水分が失われる一方で、細い根が減るため水を吸えません。夏に場所を変えたい場合は、落葉まで待ちます。" },
    { title: "植え替えの日に太い枝を何本も切ることは避けます", desc: "切り口からの枯れ込みと根の傷みが重なります。枝の整理は、前の冬の初めに済ませます。" },
    { title: "大きな木をいきなり掘ることは避けます", desc: "細い根がほとんど残りません。春先に根回しを行い、根が出てから動かします。" },
  ],
  proHeading: "大きなモミジの移植を依頼する目安",
  proParas: [
    <p key="0">幹が太く、根鉢を一人で持ち上げられない木は、掘り取りと運搬に人手や機械が必要です。根回しから移植まで期間があくため、動かしたい時期の前の年に相談します。費用の考え方と移植できる条件は、<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植の基礎知識</Link>で確認できます。</p>,
    <p key="1">植え替えた後に片側の枝だけが枯れる場合は、根の傷みのほか、カミキリムシの幼虫が幹に入っている可能性もあります。新潟県都市緑花センターの回答では、地上1m以下の樹皮をよく観察することが大切とされています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=655" className={A} target="_blank" rel="noopener noreferrer">植物Q&A モミジ</a>、2026年12月17日確認）。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月17日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href="https://www.city.setagaya.lg.jp/documents/4728/29589_7.pdf" className={A} target="_blank" rel="noopener noreferrer">世田谷区 樹種一覧（PDF）</a></li>
<li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a></li>
<li><a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/iji.html" className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのＱ＆Ａ（緑化樹・維持管理）</a></li>
<li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=655" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A モミジ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "モミジの移植を業者に相談する",
  ctaText: "移植は、木の大きさと搬出の経路で作業内容が変わります。写真と植え替え先を伝え、根回しの要否を含めた見積もりを比較してご検討ください。",
  faqHeading: "モミジの植え替えでよくある質問",
  faqs: [
    { q: "モミジの植え替え時期はいつですか？", a: "2月〜3月上旬、または11月〜12月上旬です。鉢植えは、落葉後に剪定してから春先に行います。" },
    { q: "夏にモミジを植え替えてもよいですか？", a: "避けます。葉が茂っている時期に根を減らすと、水の吸い上げが追いつかなくなります。" },
    { q: "植え替えと剪定は同時にできますか？", a: "剪定を先に行います。大和市の園芸相談では、落葉したら整枝と剪定をし、植え替えは翌春としています。" },
    { q: "植え替え後の肥料はいつからですか？", a: "約2か月たってから、少しずつ与えます。直後の与えすぎは避けます。" },
    { q: "大きなモミジも移植できますか？", a: "根回しをして細い根を出させてから、芽吹き前に移します。根鉢が重いため、業者への依頼が前提になります。" },
  ],
  related: [
    { href: "/momiji-hachiue/", label: "もみじの鉢植え", desc: "水やりの目安、剪定の時期、冬の根の守り方" },
    { href: "/nemawashi-yarikata/", label: "根回しのやり方", desc: "時期と環状はく皮の手順" },
    { href: "/momiji-koyo-shinai/", label: "もみじが紅葉しない原因", desc: "気温・日当たり・肥料・虫の見分け方" },
    { href: "/momiji-kaede-teire/", label: "モミジ・カエデの手入れ", desc: "強い剪定を避ける理由" },
    { href: "/niwaki-ishoku/", label: "庭木の植え替え・移植の基礎知識", desc: "できる条件と根回し" },
    { href: "/hachiue-jiue-uekae/", label: "鉢植えから地植えへの植え替え", desc: "庭に下ろす前の確認事項" },
    { href: "/kohauchiwakaede-sodatekata/", label: "コハウチワカエデの育て方", desc: "湿りぎみの土を好むカエデ" },
    { href: "/niwaki-shichu/", label: "庭木の支柱", desc: "植え替え後の固定" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
