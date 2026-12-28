import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/bara-fuyugoshi/";
const A = "text-[#2D7F3E] underline";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515";
const OSAKA = "https://www.city.osaka.lg.jp/kensetsu/cmsfiles/contents/0000009/9961/201501hihumi.pdf";
const GREEN = "https://www.maff.go.jp/j/seisan/kaki/flower/attach/pdf/f_japanflower-47.pdf";

export const metadata: Metadata = {
  title: { absolute: "バラの冬越し｜鉢は屋外のままでよい。雪の前に枝を束ね、仕上げの剪定は大阪で12月下旬〜、新潟で2月末〜｜お庭のミカタ" },
  description: "バラの冬の置き場所、雪折れを防ぐ支柱と結束、冬の剪定時期の地域による違い、つるバラの誘引、水やりの減らし方を、新潟県都市緑花センターと大阪市の資料をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "バラの冬越し",
    description: "バラの冬の置き場所・雪への備え・剪定時期・水やりを、新潟県都市緑花センターと大阪市の資料を比べて整理した記事です。",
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
  slug: "bara-fuyugoshi",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "バラの冬越し｜鉢の置き場所、雪への備え、地域で異なる剪定時期",
  breadcrumbLabel: "バラの冬越し",
  tagChips: ["バラ", "冬越し", "雪折れ", "冬の剪定", "誘引"],
  ldHeadline: "バラの冬越し｜鉢の置き場所、雪への備え、地域で異なる剪定時期",
  ldDescription: "バラの冬の置き場所・雪への備え・剪定時期・水やりを、新潟県都市緑花センターと大阪市の資料を比べて整理した記事です。",
  lead: (<>
    <p className="mb-4">バラは、<Hl>冬も屋外に置いて越冬させます</Hl>。新潟県都市緑花センターは、鉢植えを家の中に入れるべきかという相談に、乾燥しすぎる心配が少ない屋外のほうが安全と回答しています。避けたいのは、<Hl>雪で枝が折れる場所</Hl>です（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A「バラ」</a>、2026年12月23日確認）。</p>
    <p className="mb-4">冬の剪定時期は、地域によって異なります。<Hl>大阪市は12月下旬〜2月上旬</Hl>、雪の多い<Hl>新潟県では仕上げの剪定を2月末〜3月半ば</Hl>としています（出典：<a href={OSAKA} className={A} target="_blank" rel="noopener noreferrer">大阪市「ひふみ」2015年1月号</a>、同Q&A、2026年12月23日確認）。お住まいの地域の雪と寒さに近いほうを目安にします。</p>
  </>),
  conclusionTitle: "暖かい地域では年明け前後に剪定し、雪の多い地域では先に枝を束ねて春を待ちます。",
  conclusionBody: (<><p className="mt-4">大阪市と新潟県都市緑花センターの説明を並べました。</p><>{table(["項目", "大阪市", "新潟県都市緑花センター"], [["剪定の時期", "12月下旬〜2月上旬の休眠期", "雪の前に軽く切り、仕上げは2月末〜3月半ば"], ["切る高さ", "剪定前の枝の約3分の1の高さ", "全体を2分の1〜3分の1程度に切り詰める"], ["残す枝", "新しく充実した太い枝を3〜4本", "外向きの芽のよいものを残し、5年以上の古枝は順に交替"], ["切る位置", "外向きの芽の5mm〜1cm上", "外向きの芽の上"], ["雪への備え", "記載なし", "竹の支柱を立て、株全体を束ねる"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={OSAKA} className={A} target="_blank" rel="noopener noreferrer">大阪市「ひふみ」2015年1月号</a>、<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A「バラ」</a>（2026年12月23日確認）。新潟県の「2月末〜3月半ば」は、フロリバンダ系「アンネのバラ」についての回答です。当サイトで比較表に加工しました。</p></></>),
  basicsHeading: "冬のバラの置き場所と水やり",
  basicsIntro: (<><p>休眠中のバラは、葉が落ちても枯れたわけではありません。枝と根を守ることが冬の管理の中心です。</p></>),
  basicsLabel: "基本",
  basics: [
    { title: "鉢植えも屋外に置く", desc: "軒下でも、屋根から雪が落ちる位置は避けます。強い風で鉢が倒れる場所では、壁ぎわに寄せます。" },
    { title: "寒さの目安は−7℃", desc: "鉢植え植物をまとめた「屋内緑化マニュアル」の一覧では、バラ類の最低生育温度（この温度以下では生育できないとする値）は−7℃です。これを下回る日が続く地域では、鉢を寒風の当たらない場所へ移すなどの備えを検討します。" },
    { title: "水やりは回数を減らし、午前中に", desc: "同じマニュアルは、寒い時期は水やりの間隔を長くし、夜に多くの水が鉢に残らないよう、できるだけ午前中に与えるとしています。" },
    { title: "残った葉は病気の元になる", desc: "新潟県都市緑花センターは、黒星病の対策として、秋の遅い時期に落ち葉などをきれいに片付けることを挙げています。" },
  ],
  stepsHeading: "雪の降る地域でバラを冬越しさせる手順",
  stepsIntro: <p>新潟県都市緑花センターの回答を、作業の順に並べました。</p>,
  steps: [
    { title: "落ち葉を集めて処分する", desc: "株元と鉢の表面に残った葉を取り除きます。" },
    { title: "雪の前に軽く剪定する", desc: "長く伸びた枝を短くし、雪が積もる面を減らします。" },
    { title: "支柱を立てて枝を束ねる", desc: "竹などの支柱を株に添え、枝全体をひもでまとめます。" },
    { title: "つるバラは枝を斜めに誘引する", desc: "葉が落ちた後、枝を約45度に傾けて留めると、各節から花の付く小枝が出ます。真上に伸ばしたままでは、先端にしか咲きません。" },
    { title: "春先に仕上げの剪定をする", desc: "2月末から3月半ばに高さを決め、古い枝、弱い枝、内側に向かう枝を除きます。肥料は剪定の後に施します。" },
  ],
  ngHeading: "バラの冬越しで避けたいこと",
  ngs: [
    { title: "暖房の効いた部屋に入れること", desc: "乾燥が進み、休眠も妨げられます。屋内に入れる必要があるときも、暖房のない場所を選びます。この点は当サイトの補足です。" },
    { title: "一季咲きのつるバラの新しい枝を切り詰めること", desc: "つるバラは、その年に伸びた枝に翌年の花が付きます。冬は短く切るより、傾けて留める作業を優先します。" },
    { title: "湿ったままの鉢に水を足すこと", desc: "冬は土が乾くまでに時間がかかります。土の表面が乾いたことを確かめてから与えます。" },
  ],
  proHeading: "冬に済ませておくと春が楽になる作業",
  proParas: [
    <p key="0">庭植えのつるバラの<Hl>移植</Hl>について、新潟県都市緑花センターは、秋の花が終わって葉が落ちた冬がよいと回答しています。根をなるべく大きく掘り、枝を半分以下に減らして、根を乾かさずに移します。</p>,
    <p key="1">大阪市は、強く剪定すると花は大きく数は少なめに、中くらいの剪定では花がやや小さく数が多くなると説明しています。<Hl>樹勢の弱い品種は弱い剪定</Hl>にします。花の大きさと数のどちらを優先するかを、切る前に決めておきます。</p>,
    <p key="2">休眠期の殺菌剤の散布も、病気の予防として案内されています。使用する場合は、ラベルでバラへの使用と時期を確認してください。肥料の種類は<Link href="/bara-hiryo/" className={A}>バラの肥料と土</Link>、鉢の土の交換は<Link href="/bara-hachiue/" className={A}>バラの鉢植えと植え替え</Link>、品種ごとの剪定の考え方は<Link href="/bara-teire-kihon/" className={A}>庭のバラの手入れの基本</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A 「バラ」（質問ごとに受付時期を記載）</a></li>
        <li><a href={OSAKA} className={A} target="_blank" rel="noopener noreferrer">大阪市「ひふみ」2015年1月号（バラの冬季剪定）（大阪市ホームページ・PDF）</a></li>
        <li><a href={GREEN} className={A} target="_blank" rel="noopener noreferrer">全国鉢物類振興プロジェクト協議会「屋内緑化マニュアル 光に配慮した新しい屋内緑化のすすめ」（2／2）（農林水産省ウェブサイト掲載・PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "冬の剪定やつるバラの誘引を業者に相談する",
  ctaText: "壁やフェンスに広がったつるバラの誘引は、高い位置での作業になります。枝の範囲が分かる写真を用意し、冬の作業に対応できる業者の見積もりを比較してください。",
  faqHeading: "バラの冬越しでよくある質問",
  faqs: [
    { q: "鉢植えのバラは冬に室内へ入れますか？", a: "屋外のままで越冬できます。新潟県都市緑花センターは、乾燥しすぎる心配が少ないため、屋外のほうが安全と回答しています。" },
    { q: "冬に残っている葉は取りますか？", a: "落ちた葉は病気の予防のために片付けます。枝に残る葉をいつ取るかについて、今回確認した資料に時期の記載はありません。" },
    { q: "バラの冬の剪定はいつ行いますか？", a: "大阪市は12月下旬〜2月上旬、新潟県都市緑花センターは仕上げの剪定を2月末〜3月半ばとしています。2つの資料では、雪の多い新潟県のほうが遅い時期です。" },
    { q: "雪の重みで枝が折れるのを防ぐにはどうしますか？", a: "雪の前に軽く剪定し、竹などの支柱を立てて株全体を束ねます。鉢植えは、屋根からの落雪がない場所に移します。" },
    { q: "冬もバラに水やりは必要ですか？", a: "必要ですが、回数は減らします。土の表面が乾いてから、できるだけ午前中に与えます。" },
  ],
  related: [
    { href: "/tsuru-bara-sentei/", label: "つるバラの剪定", desc: "冬に残す枝と45度の誘引" },
    { href: "/bara-nenkan-schedule/", label: "バラの年間スケジュール", desc: "月ごとの剪定・肥料・病害虫の作業" },
    { href: "/bara-uekata/", label: "バラの植え方", desc: "庭に植える時期と土の準備" },
    { href: "/bara-teire-kihon/", label: "庭のバラの手入れの基本", desc: "四季咲きと一季咲きの違い" },
    { href: "/bara-hachiue/", label: "バラの鉢植えと植え替え", desc: "土を替える時期と手順" },
    { href: "/bara-hiryo/", label: "バラの肥料と土", desc: "冬の元肥と追肥" },
    { href: "/bara-kokuseibyo/", label: "バラの黒星病", desc: "落ち葉の処分と防除の時期" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
