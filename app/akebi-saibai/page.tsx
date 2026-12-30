import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/akebi-saibai/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "アケビの栽培｜実をならせるには別の系統を近くに植える。剪定は花が終わった後｜お庭のミカタ" },
  description: "アケビの栽培方法を解説します。1本だけでは実がつきにくいため、別の系統の株を近くに植え、必要なら人の手で受粉させます。花は前の年までに伸びた枝につくので、剪定は花後に行います。棚の材料やつるの広がりへの備えも説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "アケビの栽培",
    description: "アケビの植え方、受粉、剪定、つるの管理を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "akebi-saibai",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "アケビの栽培方法｜実がならない原因、受粉の手順、つるの剪定",
  breadcrumbLabel: "アケビの栽培",
  tagChips: ["アケビ", "つる性", "2株以上", "人工受粉", "花後の剪定"],
  ldHeadline: "アケビの栽培方法｜実がならない原因、受粉の手順、つるの剪定",
  ldDescription: "アケビの植え方、受粉、剪定、つるの管理を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">アケビに実をならせるには、<Hl>系統の違う株を2株以上、近くに植えます</Hl>。新潟県都市緑花センターは、同じ系統の花粉では実がなりにくく、挿し木で増やした同じ性質の株どうしでも実がつきにくいと回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=11" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「アケビ」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">剪定は<Hl>花が終わった後</Hl>に行います。ノースカロライナ州立大学は、花が古い枝につくため、花後に切るよう説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/akebia-quinata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Akebia quinata」</a>、同日確認）。冬に強く切ると、春の花が減ります。</p>
  </>),
  conclusionTitle: "別の系統を組み合わせて植え、花後につるを切って広がりを抑えます。",
  conclusionBody: (<><p className="mt-4">栽培の条件をまとめました。</p>{table(["項目", "目安", "注意"], [["株の数", "系統の違う2株以上", "挿し木で増やした同じ株どうしは避ける"], ["組み合わせ", "アケビ・ミツバアケビ・ゴヨウアケビ", "違う種類を近くに植えると実がつきやすい"], ["日当たり", "日なたから日陰まで育つ", "—"], ["剪定", "花が終わった後", "花は古い枝につく"], ["実の時期", "秋", "熟すと実が割れる"]])}<p className="text-xs mt-2 text-gray-600">出典：株の組み合わせは<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=11" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「アケビ」</a>、日当たり・剪定・実の時期は<a href="https://plants.ces.ncsu.edu/plants/akebia-quinata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Akebia quinata」</a>（いずれも2026年12月31日確認）。</p></>),
  basicsHeading: "アケビの性質",
  basicsIntro: <p>日本、中国、朝鮮半島に自生するつる性の木です。支柱や棚に巻きついて伸びます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "つるは10mを超えることがある", desc: "米国の資料では最大で約12mまで伸びるとされています。伸びる速さも「早い」とされています。" },
    { title: "雄花と雌花が同じ株に咲く", desc: "花は春に咲きます。小さい雄花が集まり、柄の長い雌花が少数つきます。" },
    { title: "実は約10cm", desc: "紫色の実が秋に割れ、白く甘い果肉と黒い種が見えます。" },
    { title: "乾燥と病害虫に強い", desc: "土の質を選ばず、水はけがよければ育ちます。冬に葉が落ちる地域と、一部が残る地域があります。" },
  ],
  stepsHeading: "アケビに実をならせる手順",
  stepsIntro: <p>受粉の作業を中心にまとめました。</p>,
  steps: [
    { title: "別の系統の苗を用意する", desc: "ミツバアケビだけを植えているなら、アケビかゴヨウアケビを加えます。" },
    { title: "棚か支柱を立てる", desc: "つるが巻きつける太さの材料を選びます。伸びる長さを見込んで場所を取ります。" },
    { title: "雄花と雌花を見分ける", desc: "雄花と雌花は形が違います。柄が長く、数の少ない花が雌花です。" },
    { title: "別の株の花粉を雌花につける", desc: "綿棒などの先に花粉を取り、雌花の先端につけます。" },
    { title: "花後につるを切る", desc: "込み合ったつると、棚の外へ伸びたつるを切ります。" },
  ],
  ngHeading: "アケビの栽培で避けたいこと",
  ngs: [
    { title: "同じ株の花粉で受粉させること", desc: "実がつきにくくなります。花粉は別の系統の株から取ります。" },
    { title: "挿し木で増やした2株だけを植えること", desc: "見た目は2株でも性質が同じため、受粉の相手になりません。" },
    { title: "ほかの庭木の近くに放っておくこと", desc: "つるが低木などを覆うことがあります。米国では野外に広がり、侵略的な植物とされている州があります。" },
    { title: "日の当たる金属の棚に直接はわせること", desc: "金属の管は熱くなります。別の材料を添えて、そこに巻きつけます。" },
  ],
  proHeading: "花は咲くのに実がならないときと、虫への対応",
  proParas: [
    <p key="0">新潟県都市緑花センターには、<Hl>ミツバアケビを3本植え、雄花も雌花も咲くのに実がつかない</Hl>という相談が寄せられています。回答は、別の種類のアケビやゴヨウアケビを一緒に植える方法を勧めています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=11" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「アケビ」</a>）。株の数より、系統の違いを先に確かめます。</p>,
    <p key="1">ノースカロライナ州立大学は、実をつけるには<Hl>人の手による受粉が必要</Hl>だと説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/akebia-quinata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Akebia quinata」</a>）。花が多いのに実が少ない年は、別の株の花粉を手でつける方法を試します。</p>,
    <p key="2">白い綿のようなものがつき、触ると飛ぶ虫は、アオバハゴロモの幼虫と考えられます。汁を吸うため、数が多いときは殺虫剤で対応します。実の表面の色がおかしいときは、幼い実の時期にアザミウマの被害を受けた可能性があります。秋になっていれば、特別な手当ては要りません（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=11" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「アケビ」</a>）。薬剤はアケビに使えるかをラベルで確かめます。</p>,
    <p key="3">つる性の果樹を比べたいときは、<Link href="/sarunashi-sodatekata/" className={A}>サルナシの育て方</Link>や<Link href="/kiwi-sentei/" className={A}>キウイの剪定</Link>もご覧ください。つるの広がり方は<Link href="/tsuru-shokubutsu-kanri/" className={A}>つる植物の管理</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=11" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「アケビ」</a></li>
        <li><a href="https://plants.ces.ncsu.edu/plants/akebia-quinata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Akebia quinata」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "アケビの棚やつるの手入れを業者に相談する",
  ctaText: "棚の大きさ、つるが伸びている範囲、残したい株を伝えます。切る時期と量を聞いたうえで、見積もりを比較してご検討ください。",
  faqHeading: "アケビの栽培でよくある質問",
  faqs: [
    { q: "アケビは1本でも実がなりますか？", a: "なることもありますが、実がつきにくい性質です。別の系統の株を近くに植えます。" },
    { q: "アケビの剪定はいつですか？", a: "花が終わった後です。花は古い枝につくため、花の前に切ると花が減ります。" },
    { q: "アケビの受粉はどうしますか？", a: "別の株の雄花から綿棒などで花粉を取り、雌花の先端につけます。" },
    { q: "アケビのつるが絡みません。", a: "剪定の強さや株の栄養状態で変わります。種から育てた株では、性質の違いも考えられます。" },
    { q: "アケビは日陰でも育ちますか？", a: "育ちます。日なたから日陰まで幅広く耐えます。" },
  ],
  related: [
    { href: "/sarunashi-sodatekata/", label: "サルナシの育て方", desc: "雌株を挿し木の苗で選ぶ" },
    { href: "/kiwi-sentei/", label: "キウイの剪定", desc: "落葉後〜1月の切り方" },
    { href: "/budou-sentei/", label: "ぶどうの剪定", desc: "今年の枝を2〜3芽残す" },
    { href: "/tsuru-shokubutsu-kanri/", label: "つる植物の管理", desc: "広がりを抑える手入れ" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れ", desc: "実がならないときの見方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
