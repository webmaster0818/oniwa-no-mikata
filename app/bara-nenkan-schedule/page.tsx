import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/bara-nenkan-schedule/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "バラの年間スケジュール｜冬の剪定・花後の切り戻し・8月20日前後の秋剪定を月別の表で確認｜お庭のミカタ" },
  description: "庭と鉢のバラの年間スケジュールを月別の表にまとめました。冬の剪定と元肥、花後の切り戻し、秋の花に向けた8月20日前後の剪定、12月の植え付けの時期を、新潟県都市緑花センターと大阪市の説明をもとに整理しています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "バラの年間スケジュール",
    description: "バラの剪定・肥料・病害虫対策・植え付けの時期を、公的資料をもとに月別の表に整理した記事です。",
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
  slug: "bara-nenkan-schedule",
  published: "2026-12-25",
  updatedLabel: "2026年12月25日",
  h1: "バラの年間スケジュール｜剪定・肥料・病害虫対策・植え付けの月別作業表",
  breadcrumbLabel: "バラの年間スケジュール",
  tagChips: ["バラ", "年間スケジュール", "剪定", "肥料", "病害虫"],
  ldHeadline: "バラの年間スケジュール｜剪定・肥料・病害虫対策・植え付けの月別作業表",
  ldDescription: "バラの剪定・肥料・病害虫対策・植え付けの時期を、公的資料をもとに月別の表に整理した記事です。",
  lead: (<>
    <p className="mb-4">バラの1年の作業は、<Hl>冬の剪定と元肥、5〜6月の花後の切り戻し、8月20日前後の秋に向けた剪定、11〜12月の植え付け</Hl>の4つを軸に組み立てます。8月の剪定は、四季咲きの品種を10月10日頃に咲かせるための時期です（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a>、2026年12月25日確認）。</p>
    <p className="mb-4">冬の剪定の時期は地域で違います。大阪市は12月下旬から2月上旬、新潟県都市緑花センターは仕上げの剪定を2月末から3月半ばとしています（出典：<a href="https://www.city.osaka.lg.jp/kensetsu/cmsfiles/contents/0000009/9961/201501hihumi.pdf" className={A} target="_blank" rel="noopener noreferrer">大阪市「ひふみ」2015年1月号（PDF）</a>、2026年12月25日確認）。下の表は新潟県の回答を中心にしているため、暖かい地域では春の作業を早めに考えてください。</p>
  </>),
  conclusionTitle: "月別の表で、その月に行う作業と、行わない作業を確かめます。",
  conclusionBody: (<><p className="mt-4">新潟県都市緑花センターに寄せられた相談の受付時期と回答を、月ごとに並べ直しました。</p>{table(["月", "主な作業", "注意点"], [["1〜2月", "殺菌剤の散布、つるバラの誘引。暖かい地域は冬の剪定", "鉢は屋外でよいが、雪が落ちてくる場所を避ける"], ["2月末〜3月半ば", "仕上げの剪定、株のまわりへの元肥", "外向きの芽の上で切る"], ["3月", "ミニバラの植え替え", "芽が動き出す前に済ませる"], ["4月", "アブラムシ、うどんこ病の予防", "風通しをよくし、土の跳ね返りを防ぐ"], ["5月", "バラクキバチ、うどんこ病の確認", "しおれた枝は、傷より下の5枚葉の上で切る"], ["6月", "花後の切り戻し", "新しく伸びる太い枝（シュート）は、つぼみを摘んで育てる"], ["7〜8月", "ハダニ、黒星病の確認。株元を覆って乾燥を防ぐ", "乾燥するベランダは特に注意する"], ["8月20日前後", "四季咲きの品種の、秋の花に向けた剪定", "10月10日頃の開花に合わせる"], ["9〜10月", "うどんこ病の対処、秋の花", "弱いシュートは根元から切る"], ["11月", "上旬に鉢の植え替え、中旬以降に庭への植え付け", "落ち葉を片付け、病気を翌年に残さない"], ["12月", "庭への植え付けの最適期。つるバラの誘引", "雪の多い地域は、軽く剪定して枝を束ねる"]])}<p className="text-xs mt-2 text-gray-600"><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a>と<a href="https://www.city.osaka.lg.jp/kensetsu/cmsfiles/contents/0000009/9961/201501hihumi.pdf" className={A} target="_blank" rel="noopener noreferrer">大阪市「ひふみ」2015年1月号（PDF）</a>をもとに、当サイトで月別に整理しました（2026年12月25日確認）。品種と地域の気候によって時期は前後します。</p></>),
  basicsHeading: "作業の時期を決める4つの考え方",
  basicsIntro: <p>表の月にそのまま従うのではなく、株の状態と品種の性質を見て調整します。</p>,
  basicsLabel: "考え方",
  basics: [
    { title: "四季咲きか、一季咲きかを先に確かめる", desc: "8月の剪定は、秋にも咲く四季咲きの品種の作業です。つるバラや原種系には一季咲きや二季咲きが多いとされ、同じ時期に切ると翌年の花を減らすことがあります。" },
    { title: "つるバラは切るより傾ける", desc: "その年に伸びた枝に、翌年の花が付きます。葉が落ちた冬に、枝を45度くらいに傾けて留めると、各節から小枝が出て花が付きます。" },
    { title: "古い枝は4〜5年で入れ替える", desc: "新潟県都市緑花センターは、4〜5年たった枝はよい芽を出しにくくなるため、毎年シュートを何本か育てて交替させるよう回答しています。" },
    { title: "薬剤は同じものを続けない", desc: "有効成分の違うものを順に使うよう回答されています。使う前に、製品ラベルで対象の植物、使える時期と回数を確認します。" },
  ],
  stepsHeading: "初めて1年を通して育てるときの進め方",
  stepsIntro: <p>買ったばかりの株や、譲り受けた株を育て始めるときの順番です。</p>,
  steps: [
    { title: "品種名と咲き方を記録する", desc: "四季咲きか一季咲きか、つる性かどうかで、8月と冬の作業が変わります。" },
    { title: "花が終わったら5枚葉の上で切る", desc: "外側を向いた芽のある、5枚葉の上で切ります。ミニバラは、枝を半分から3分の1くらいに詰めます。" },
    { title: "夏は葉の裏と株元を見る", desc: "葉が黄色くなって落ちるときは、黒星病かハダニを疑います。ミニバラにハダニが付いたときは、強い水をかけて飛ばす方法も示されています。" },
    { title: "秋の落ち葉を集める", desc: "病気の付いた葉を残さないことが、翌年の予防になります。" },
    { title: "冬に剪定と元肥を済ませる", desc: "弱い枝、病気の枝、内側に向かう枝を先に除き、残した枝を切り詰めます。その後、株のまわりを掘って堆肥などを入れます。" },
  ],
  ngHeading: "時期を間違えやすい作業",
  ngs: [
    { title: "新芽が伸びてからの植え替え", desc: "ミニバラでは、芽が動き出す前の3月中がよいとされています。4月下旬に行う場合は、新しい根を傷めないように、ていねいに作業します。" },
    { title: "真夏に病気の葉をすべて取ること", desc: "黒星病の葉を除くことは有効ですが、7月に全部取ると葉がなくなるおそれがあると回答されています。残る葉の量を見ながら取ります。" },
    { title: "シュートに花を咲かせること", desc: "その年に伸びた太い枝は、つぼみが出たら摘み取り、枝を充実させます。冬に2分の1程度に切り詰めます。" },
  ],
  proHeading: "作業を減らしたいときの選び方と、業者に任せる目安",
  proParas: [
    <p key="0">すべての作業を行えない年は、冬の剪定、花後の切り戻し、落ち葉の片付けを優先する方法があります。この優先順は当サイトの提案です。冬の枝の切り方は<Link href="/bara-fuyugoshi/" className={A}>バラの冬越し</Link>、元肥と追肥は<Link href="/bara-hiryo/" className={A}>バラの肥料と土</Link>、庭への植え付けは<Link href="/bara-uekata/" className={A}>バラの植え方</Link>で詳しく説明しています。</p>,
    <p key="1">壁やフェンスの高い位置に広がったつるバラの誘引や、薬剤の散布が負担になる場合は、冬の作業だけを業者に依頼することもできます。枝が枯れ込んできたときは、作業を始める前に<Link href="/bara-kareru/" className={A}>バラが枯れる原因</Link>で症状を確かめてください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月25日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a>（質問ごとに受付時期を記載）</li>
        <li><a href="https://www.city.osaka.lg.jp/kensetsu/cmsfiles/contents/0000009/9961/201501hihumi.pdf" className={A} target="_blank" rel="noopener noreferrer">大阪市「ひふみ」2015年1月号（PDF）</a>「バラの冬季剪定」</li>
      </ul>
    </div>,
  ],
  ctaHeading: "冬の剪定や誘引を業者に相談する",
  ctaText: "株の数、つるバラの有無、作業してほしい月を伝え、年1回の作業か、年に数回の手入れかを分けて見積もりを比較してご検討ください。",
  faqHeading: "バラの年間スケジュールでよくある質問",
  faqs: [
    { q: "バラの剪定は年に何回行いますか？", a: "四季咲きの品種では、冬の剪定、花が終わるたびの切り戻し、秋の花に向けた8月20日前後の剪定があります。" },
    { q: "秋にバラを咲かせるには、いつ切りますか？", a: "8月20日前後が目安です。新潟県都市緑花センターは、10月10日頃に咲かせるための時期として回答しています。" },
    { q: "バラの植え替えは何月ですか？", a: "鉢植えは11月上旬頃、ミニバラは芽が動く前の3月中が目安です。鉢から庭へ下ろす場合は、12月が最適とされています。" },
    { q: "大阪と新潟で冬の剪定時期が違うのはなぜですか？", a: "2つの資料に理由の記載はありません。当サイトでは、雪と寒さの違いによるものと考えています。お住まいの地域の冬の長さに合わせて選んでください。" },
  ],
  related: [
    { href: "/tsuru-bara-sentei/", label: "つるバラの剪定", desc: "冬に残す枝と45度の誘引" },
    { href: "/bara-uekata/", label: "バラの植え方", desc: "庭に植える時期と土の準備" },
    { href: "/bara-teire-kihon/", label: "庭のバラの手入れの基本", desc: "品種による剪定の考え方の違い" },
    { href: "/bara-fuyugoshi/", label: "バラの冬越し", desc: "冬の置き場所と雪への備え" },
    { href: "/minibara-sodatekata/", label: "ミニバラの育て方", desc: "小さな鉢の水やりと切り戻し" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
