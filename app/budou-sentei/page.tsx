import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/budou-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ぶどうの剪定｜時期は葉が落ちた12〜2月、庭では今年の枝を2〜3芽残して切る｜お庭のミカタ" },
  description: "ぶどうの剪定時期と切り方を解説します。葉が落ちた12〜2月に、その年に伸びた枝を2〜3芽残して切り詰めます。残す枝の選び方、芽の数の目安、実がつかないときの見直し方を、園芸相談の回答をもとに説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ぶどうの剪定",
    description: "庭のぶどうの剪定時期、短く切る方法と長く残す方法の違い、残す枝の選び方、実がつかない原因を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "budou-sentei",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "ぶどうの剪定｜冬に残す芽の数と枝の選び方、実がつかないときの見直し方",
  breadcrumbLabel: "ぶどうの剪定",
  tagChips: ["ぶどう", "つる性の果樹", "12〜2月", "短枝剪定", "棚・フェンス"],
  ldHeadline: "ぶどうの剪定｜冬に残す芽の数と枝の選び方、実がつかないときの見直し方",
  ldDescription: "庭のぶどうの剪定時期、短く切る方法と長く残す方法の違い、残す枝の選び方、実がつかない原因を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ぶどうの剪定は、<Hl>葉が落ちた後の12月から2月</Hl>に行います。大和市の園芸相談は、庭では枝を2〜3芽残して短く切る方法が向くと回答しています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（果樹・PDF）</a> 番号45、2026年12月29日確認）。</p>
    <p className="mb-4">翌年の実は、<Hl>今年伸びた枝の芽から出る新しい枝</Hl>につきます。新潟県都市緑花センターも、今年伸びて太った枝の根元を2〜3芽残して切れば、そこから伸びる芽に花房ができると説明しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=561" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ブドウ」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "今年伸びた枝を2〜3芽で切り、残す枝の間隔を空けます。",
  conclusionBody: (<><p className="mt-4">切る長さには2つの方法があります。庭で管理しやすいのは短く切る方法です。</p>{table(["方法", "残す芽の数", "向く場面"], [["短く切る（短枝剪定）", "2〜3芽", "庭の棚やフェンス。大和市の園芸相談が勧める方法"], ["長く残す（長枝剪定）", "5〜7芽", "枝を長く使って棚の空いた部分を埋めたいとき"]])}<p className="text-xs mt-2 text-gray-600">出典：芽の数は<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（果樹・PDF）</a> 番号45。長く残す方法の向く場面は、枝の長さから当サイトで補った説明です。</p></>),
  basicsHeading: "剪定の前に確かめたいぶどうの枝の種類",
  basicsIntro: <p>アイオワ州立大学の資料では、剪定前の株には500を超える芽がつくことがあり、そのまま残すと房が多くなりすぎて、粒が小さく甘くなりにくいとされています。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "今年伸びた枝", desc: "樹皮がなめらかで、翌年の実をつける芽を持っています。剪定で短く切るのはこの枝です。" },
    { title: "2年以上たった枝", desc: "樹皮が荒くなっています。ここから出る枝もありますが、実のつく割合は低くなります。" },
    { title: "色の濃い枝", desc: "寒さに強く実もつきやすい傾向があるため、同じ株の中で色の濃い枝を優先して残します。" },
    { title: "先が枯れた枝", desc: "枝先は冬までに固まらず枯れることがあります。枯れ込みが大きい枝は、付け根から外します。" },
  ],
  stepsHeading: "庭のぶどうを冬に剪定する手順",
  stepsIntro: <p>棚やフェンスに主になる枝（主枝）がすでに伸びている株の手順です。</p>,
  steps: [
    { title: "主枝を決める", desc: "棚やフェンスに沿って長く使う枝を決めます。毎年この枝は残します。" },
    { title: "横に出る枝の間隔を空ける", desc: "大和市の回答では、主枝から出る側枝の間隔は50cm〜1mが目安です。込んだ枝を付け根から減らします。" },
    { title: "残す枝を選ぶ", desc: "色が濃く、主枝に近い位置から出た枝を選びます。主枝から遠い枝を残し続けると、実のつく位置が年々離れていきます。" },
    { title: "2〜3芽を残して切る", desc: "芽のすぐ上ではなく、芽と芽の中間で切ります。残した芽を傷めないためです。" },
    { title: "切った枝を片付ける", desc: "病気のもとが残ることがあるため、切り落とした枝は株の近くに置いたままにしません。" },
  ],
  ngHeading: "ぶどうの剪定で避けたいこと",
  ngs: [
    { title: "もったいないと枝を多く残すこと", desc: "アイオワ州立大学は、1年に伸びた部分の9割以上を切るのが一般的と説明しています。切る量が多く見えても、異常ではありません。" },
    { title: "芽がふくらんでから切ること", desc: "切った枝を引き抜くときに、柔らかくなった芽が折れます。芽が動く前に終えます。" },
    { title: "太い古い枝を根元ぎりぎりで切ること", desc: "古い枝は切り口から乾きます。切り口の太さの2倍ほどを残して切ると、残した枝への影響を抑えられます。" },
    { title: "前の年のひもをそのままにすること", desc: "枝が太ると食い込みます。剪定のついでに、結び直しが必要かを確かめます。" },
  ],
  proHeading: "実がつかないときの見直しと、時期の違いについて",
  proParas: [
    <p key="0">庭に植えて10年ほどの巨峰に実がつかないという相談に、大和市は、剪定の仕方と日当たりの悪化を原因に挙げています。枝を減らして葉に日が当たるようにし、今年伸びた枝を残せているかを確かめてください。</p>,
    <p key="1"><a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-grapevines-home-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Grapevines in the Home Garden」</a>は、寒さの厳しい米国中西部の時期として1月から4月初めを挙げています。芽がふくらむ前に終えるという考え方は、日本の12〜2月と共通です。春先に切ると切り口から樹液が多く出ますが、株を弱らせることは一般にないとされています。同資料は、主枝の長さ約2.4mの株で40〜50芽を残す目安も示しています。</p>,
    <p key="2">成木の棚は40〜50㎡ほどになるという情報もありますが、新潟県都市緑花センターは、庭の広さに合わせて小さくしてよいと回答しています。ほかの実のなる木は<Link href="/kaju-niwaki-teire/" className={A}>果樹の庭木の手入れ</Link>、同じつる性の果樹は<Link href="/kiwi-sentei/" className={A}>キウイの剪定</Link>をご覧ください。棚の上に枝が重なり、脚立での作業が続く場合は、業者への依頼もご検討ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（果樹・PDF）</a> 番号45</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=561" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ブドウ」</a></li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-grapevines-home-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Grapevines in the Home Garden」</a>（英語・2024年1月更新。米国中西部の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "ぶどうの剪定を業者に相談する",
  ctaText: "棚の広さと高さ、植えてからの年数、前の冬に剪定したかどうかを伝えます。果樹の冬の剪定に対応しているかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "ぶどうの剪定でよくある質問",
  faqs: [
    { q: "ぶどうの剪定時期はいつですか？", a: "葉が落ちた後の12月から2月です。芽がふくらむ前に終えます。" },
    { q: "ぶどうは何芽残して切りますか？", a: "庭では2〜3芽を残して短く切ります。長く残す方法では5〜7芽です。" },
    { q: "春に切ったら樹液が出てきました。枯れますか？", a: "春の剪定では樹液が多く出ることがありますが、一般に株を傷めることはないとされています。" },
    { q: "種から育てたぶどうに実をつけるには、どう切りますか？", a: "葉が落ちてから、今年伸びて太った枝を2〜3芽残して切ります。5年ほど育てた株への新潟県都市緑花センターの回答です。" },
    { q: "鉢植えのぶどうも剪定しますか？", a: "行います。大和市の園芸相談は、鉢植えの寒さ対策として腐葉土を敷き、肥料と剪定を行うよう回答しています。" },
  ],
  related: [
    { href: "/akebi-saibai/", label: "アケビの栽培", desc: "別の系統を近くに植える理由と、花後の剪定" },
    { href: "/blackberry-sentei/", label: "ブラックベリーの剪定", desc: "収穫後に切る枝と残す本数" },
    { href: "/kaju-niwaki-teire/", label: "果樹の庭木の手入れ", desc: "実のなる木に共通する管理" },
    { href: "/kiwi-sentei/", label: "キウイの剪定", desc: "つる性の果樹の冬の切り方" },
    { href: "/tsuru-shokubutsu-kanri/", label: "ツル植物の管理の基本", desc: "棚・フェンスの誘引と繁茂対策" },
    { href: "/sarunashi-sodatekata/", label: "サルナシの育て方", desc: "棚で育てるつる性の果樹" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種ごとの時期の考え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
