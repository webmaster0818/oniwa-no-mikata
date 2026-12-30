import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/nobotan-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ノボタン（シコンノボタン）の育て方｜冬は5℃以上、水を控えて春に切り戻す｜お庭のミカタ" },
  description: "ノボタン（シコンノボタン）の育て方を解説します。冬は5℃以上の明るい場所で水を控えめに管理し、春に枯れた枝先を切り戻します。剪定・植え替え・挿し木の時期、つぼみが落ちる原因、花が咲かないときの見直し方も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ノボタンの育て方",
    description: "ノボタン（シコンノボタン）の置き場所、冬越し、剪定と植え替えの時期、つぼみが落ちる原因を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "nobotan-sodatekata",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "ノボタンの育て方｜置き場所と冬越し、春の剪定、花が咲かないときの見直し方",
  breadcrumbLabel: "ノボタンの育て方",
  tagChips: ["ノボタン", "シコンノボタン", "鉢植え", "冬越し5℃", "春の剪定"],
  ldHeadline: "ノボタンの育て方｜置き場所と冬越し、春の剪定、花が咲かないときの見直し方",
  ldDescription: "ノボタン（シコンノボタン）の置き場所、冬越し、剪定と植え替えの時期、つぼみが落ちる原因を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ノボタンは、<Hl>冬に5℃以上を保てる明るい場所</Hl>へ移すと越冬できます。新潟県都市緑花センターは、玄関で冬越しに失敗する相談に、最低5℃ほどの暖かい場所へ移し、水を極力控えるよう回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=480" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ノボタン」</a>、2026年12月30日確認）。</p>
    <p className="mb-4">剪定は、<Hl>春になってから</Hl>行います。冬の間に枯れた枝先を切り詰め、高さが気になる株もこのときに整えます（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=302" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「シコンノボタン」</a>、同日確認）。紫色の花が咲くシコンノボタンも、同じ仲間の植物です。</p>
  </>),
  conclusionTitle: "鉢のまま育て、冬は5℃以上で乾かし気味に保ち、春に切り戻します。",
  conclusionBody: (<><p className="mt-4">季節ごとの置き場所と作業は次のとおりです。</p>{table(["季節", "置き場所", "作業"], [["春", "暖かくなってから屋外の日なた", "枯れた枝先を切る。4〜5月に植え替える"], ["夏", "暑い地域では午後の日差しを避けた場所", "鉢の底から流れるまで水を与える。6〜7月は挿し木ができる"], ["秋", "日の当たる場所", "咲き終わった花を摘む。寒くなる前に取り込む"], ["冬", "5℃以上の明るい室内", "水を控える。剪定はしない"]])}<p className="text-xs mt-2 text-gray-600">出典：冬の管理は<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=480" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ノボタン」</a>・<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=302" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「シコンノボタン」</a>、植え替えと挿し木は<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号53・54、夏の日差しは<a href="https://plants.ces.ncsu.edu/plants/tibouchina-urvilleana/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Tibouchina urvilleana」</a>（いずれも2026年12月30日確認）。</p></>),
  basicsHeading: "ノボタンの性質",
  basicsIntro: <p>庭や鉢で育てられるシコンノボタンは、ブラジル原産の常緑の低木です。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "新しい枝の先に咲く", desc: "花は新しく伸びた芽につき、枝の先に集まって咲きます。春に切った後に伸びる枝を大切にします。" },
    { title: "高さは1.8〜2.4mほど", desc: "冬も暖かい地域では、さらに大きくなります。鉢植えなら、春の剪定で高さを調整できます。" },
    { title: "寒さで地上部が枯れる", desc: "冬の寒さが強い所では地上の部分が枯れ、春に芽が出ることもあります。" },
    { title: "湿り気のある酸性の土を好む", desc: "水はけも必要です。根付いた後は、ある程度の乾燥に耐えます。" },
  ],
  stepsHeading: "冬越しから春の剪定までの手順",
  stepsIntro: <p>花が残っていても、寒さが強くなる前に取り込みます。</p>,
  steps: [
    { title: "鉢を明るい室内へ移す", desc: "最低5℃ほどを保てる場所を選びます。玄関は、夜に冷え込むことがあります。" },
    { title: "剪定をせずに冬を越す", desc: "背が伸びていても、冬の間は切りません。" },
    { title: "水を控える", desc: "乾き気味を保ちます。葉が落ちても、春まで待ちます。" },
    { title: "春に枯れた枝先を切る", desc: "生きている部分まで切り詰めます。込み合った枝も、このときに間引きます。" },
    { title: "一回り大きい鉢に植え替える", desc: "4〜5月に行い、このときに肥料も与えます。" },
  ],
  ngHeading: "花が減る育て方",
  ngs: [
    { title: "夏だけ地面に植え、冬に掘り上げること", desc: "根が自由に伸びて枝葉ばかりが育ち、掘り上げると株が弱ります。花が咲かない相談の原因とされた育て方です。" },
    { title: "夏に水を切らすこと", desc: "買ったばかりの鉢のつぼみが落ちる相談では、猛暑と水不足が原因に挙げられています。" },
    { title: "冬に何度も水を与えること", desc: "寒い時期は水を極力控えます。" },
    { title: "真冬に屋外へ置いたままにすること", desc: "霜や強い寒さで枝が傷みます。地面に植えられるのは、日当たりのよい南向きなど暖かい場所です。" },
  ],
  proHeading: "剪定・植え替え時期の回答の違いと、挿し木",
  proParas: [
    <p key="0">剪定の時期は、回答によって幅があります。大和市の事例集には、12〜3月に新しく伸びた部分を切る回答と、花がらを摘むだけにして春先に枯れた枝先を切る回答があります（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号52・53）。新潟県都市緑花センターは、冬は切らずに越し、春になってから剪定するとしています。このページでは、寒さで傷む枝を見てから切れる<Hl>春</Hl>を基本にしました。</p>,
    <p key="1">植え替えも、4〜5月とする回答と、10〜11月か3月とする回答があります（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号52〜54）。寒い地域では、暖かくなる4〜5月が向きます。つぼみを多くつけるには、枝が伸びる時期にだけ肥料を与え、8〜9月は乾かし気味に育てる方法も紹介されています。ただし、真夏に葉がしおれるほど乾かすと、つぼみが落ちる原因になります。</p>,
    <p key="2">挿し木は6〜7月に、赤玉土へ挿します（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号53）。手順は<Link href="/sashiki-yarikata/" className={A}>挿し木のやり方</Link>で説明しています。害虫では、カイガラムシやコナカイガラムシに注意します（出典：<a href="https://plants.ces.ncsu.edu/plants/tibouchina-urvilleana/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Tibouchina urvilleana」</a>）。冬に室内へ取り込む花木には、<Link href="/hibiscus-sentei/" className={A}>ハイビスカス</Link>や<Link href="/bougainvillea-sentei/" className={A}>ブーゲンビリア</Link>もあります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=480" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ノボタン」</a>（1月下旬・7月中旬・10月上旬受付の回答）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=302" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「シコンノボタン」</a>（4月中旬・12月中旬受付の回答）</li>
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号52〜54</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/tibouchina-urvilleana/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Tibouchina urvilleana」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "寒さに弱い花木の手入れを業者に相談する",
  ctaText: "株の高さ、鉢植えか地植えか、冬に置ける場所を伝えます。剪定と植え替えを一緒に頼めるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "ノボタンの育て方でよくある質問",
  faqs: [
    { q: "ノボタンは屋外で冬を越せますか？", a: "日当たりのよい南向きの暖かい場所なら、全部枯れることはないとする回答があります。寒い地域では、5℃以上の室内に入れます。" },
    { q: "ノボタンの剪定時期はいつですか？", a: "春です。冬は切らずに越し、枯れた枝先を確かめてから切り詰めます。" },
    { q: "つぼみが咲かずに落ちます。", a: "猛暑や水不足が考えられます。鉢の底から流れるまで水を与えて様子を見ます。" },
    { q: "花が咲かないのはなぜですか？", a: "夏だけ地面に植えると枝葉ばかりが育ちます。夏も鉢のまま管理します。" },
    { q: "挿し木はいつできますか？", a: "6〜7月です。赤玉土に挿します。" },
  ],
  related: [
    { href: "/duranta-sodatekata/", label: "デュランタの育て方", desc: "5℃以上の冬越しと花後の剪定、実の毒" },
    { href: "/hibiscus-sentei/", label: "ハイビスカスの剪定", desc: "室内に取り込むときの切り詰め方" },
    { href: "/bougainvillea-sentei/", label: "ブーゲンビリアの剪定", desc: "花後の切り戻しと冬の水やり" },
    { href: "/mandevilla-sodatekata/", label: "マンデビラの育て方", desc: "霜の前の切り戻しと冬越し" },
    { href: "/kanyo-shokubutsu-soto/", label: "観葉植物を外で育てる", desc: "屋外に出す時期と日差し" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "用土と挿した後の管理" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
