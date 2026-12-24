import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/minibara-sodatekata/";
const A = "text-[#2D7F3E] underline";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515";
const GREEN = "https://www.maff.go.jp/j/seisan/kaki/flower/attach/pdf/f_japanflower-47.pdf";

export const metadata: Metadata = {
  title: { absolute: "ミニバラの育て方｜日の当たる屋外に置き、水は土の表面が乾いてから。花後は半分〜3分の1に切る｜お庭のミカタ" },
  description: "ミニバラの置き場所、水やり、花後の切り戻し、根詰まりしたときの植え替え、葉が白くなる・クモの巣が付くときの対処を、新潟県都市緑花センターの回答と鉢植え植物の栽培資料をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ミニバラの育て方",
    description: "ミニバラの置き場所・水やり・花後の剪定・植え替え・ハダニ対策を、新潟県都市緑花センターの回答などをもとに整理した記事です。",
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
  slug: "minibara-sodatekata",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "ミニバラの育て方｜置き場所・水やり・花後の切り戻しとハダニ対策",
  breadcrumbLabel: "ミニバラの育て方",
  tagChips: ["ミニバラ", "鉢植え", "水やり", "剪定", "ハダニ"],
  ldHeadline: "ミニバラの育て方｜置き場所・水やり・花後の切り戻しとハダニ対策",
  ldDescription: "ミニバラの置き場所・水やり・花後の剪定・植え替え・ハダニ対策を、新潟県都市緑花センターの回答などをもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ミニバラは、<Hl>日の当たる屋外</Hl>に置き、<Hl>土の表面が乾いてから</Hl>鉢底から流れ出るまで水を与えます。花が終わった枝は、<Hl>半分から3分の1ほど</Hl>に切り詰めると次の枝が伸びます（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A「バラ」</a>、<a href={GREEN} className={A} target="_blank" rel="noopener noreferrer">全国鉢物類振興プロジェクト協議会「屋内緑化マニュアル」</a>、2026年12月23日確認）。</p>
    <p className="mb-4">枯らす原因になりやすいのは、<Hl>水の与えすぎ</Hl>と<Hl>ハダニ</Hl>です。新潟県都市緑花センターには、5本のうち4本が枯れたミニバラについて、ハダニの被害と回答した例があります。</p>
  </>),
  conclusionTitle: "症状が出たときは、葉の裏と鉢土の湿り具合を先に確かめます。",
  conclusionBody: (<><p className="mt-4">ミニバラについて新潟県都市緑花センターに寄せられた相談を、症状と対処に分けて整理しました。</p><>{table(["症状・相談", "考えられる原因", "対処"], [["葉がちりちりになり、クモの巣のようなものが付く", "ハダニ", "勢いの強い水で洗い流し、薬剤などと組み合わせる"], ["葉が白くなる", "うどんこ病", "殺菌剤で防除する"], ["根が鉢いっぱいに詰まっている", "根詰まり", "根をあまり崩さずに植え替える"], ["土がいつも湿っている", "ピートの多い用土で水が多すぎる", "用土の水持ちを考え、水やりを控える"], ["買って1週間ほどで葉が黄色くなって落ちる", "現物を見ないと判断できない", "鉢土の湿りと葉の裏を確認し、株や写真を持って相談する"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A「バラ」</a>（2026年12月23日確認）。最後の行の対処は、当サイトが補ったものです。</p></></>),
  basicsHeading: "ミニバラを育てる前に知っておきたい性質",
  basicsIntro: (<><p>光と水の条件は、鉢植え植物をまとめた「屋内緑化マニュアル」の一覧にある「バラ類」の値です。ミニバラだけの値はないため、同じ条件として扱います。</p></>),
  basicsLabel: "基本",
  basics: [
    { title: "光を多く必要とする", desc: "屋内緑化マニュアルの植物一覧では、「バラ類」の生育に最低限必要な光は3,000ルクス×10時間、それ以上は生育が変わらない光の量は25,000ルクス×10時間とされています。同じ表の観葉植物オキシカルジュウムは、最低500ルクス×10時間です。" },
    { title: "湿った土に特に弱い", desc: "同じ一覧で、バラ類は湿りすぎに対して「特に弱い」区分に入っています。" },
    { title: "根が細い", desc: "新潟県都市緑花センターは、ミニバラを、大きなタイプのバラに比べて細い根が出るタイプと説明しています。植え替えで根を強く崩さないのは、このためです。" },
    { title: "1鉢に数本の苗が入っていることがある", desc: "5号鉢に5本の挿し木苗を寄せ植えした株について、分けて植え直したほうがよいとした回答があります。株元を見て、茎が何本に分かれているかを確かめます。" },
  ],
  stepsHeading: "ミニバラの日常の手入れ",
  stepsIntro: <p>買ってきた鉢植えを、屋外で育て続ける場合の流れです。</p>,
  steps: [
    { title: "日が当たり、風の通る場所に置く", desc: "室内では光が足りず、空気も動きにくくなります。花を室内で楽しむときは日数を区切り、屋外に戻します。" },
    { title: "土の表面が乾いたら、たっぷり与える", desc: "少しの水を毎日与えると、根が下に伸びにくくなります。鉢底から出るまで与え、受け皿の水は捨てます。" },
    { title: "咲き終わった枝を切る", desc: "5枚葉の付け根で、外側を向いた芽のすぐ上を切ります。枝の長さの半分から3分の1が目安です。花後に高さ30cmほどで切ると枝分かれがよくなる、という回答もあります。" },
    { title: "葉の裏を見る", desc: "乾燥しやすいベランダや室内では、ハダニが急に増えます。高温の時期は特に注意します。" },
    { title: "根が詰まったら植え替える", desc: "適期は、芽が動き出す前の3月中です。芽が伸び始めた4月下旬でも、根を傷めないよう丁寧に行えば植え替えは可能とされています。" },
  ],
  ngHeading: "ミニバラで避けたい管理",
  ngs: [
    { title: "室内に置き続けること", desc: "光の不足に加え、乾燥した室内ではハダニが増えやすくなります。" },
    { title: "湿った土に水を足すこと", desc: "鉢の中がいつも湿っていると、根が呼吸できずに弱ります。葉がしおれていても、土が湿っている場合は水を足しません。" },
    { title: "枝を1本ずつ見ずに刈り込み続けること", desc: "全体を2分の1〜3分の1に刈り込む方法も紹介されていますが、鉢の数が少なければ、外側の充実した芽の上で1本ずつ切るほうが株のためによいとされています。" },
  ],
  proHeading: "寄せ植えの株を分けるときの用土",
  proParas: [
    <p key="0">5本を寄せ植えした鉢についての回答では、分けた苗の用土として、<Hl>赤玉土とピートを同量ずつ混ぜ、緩効性の粒状肥料を加えた土</Hl>が示されています。ピートは水を多く含むため、この配合にした後は、水やりの間隔を以前より長めに見ます。</p>,
    <p key="1">薬剤を使う場合は、製品のラベルで、バラに使えることと対象の病害虫を確かめます。ハダニの見分け方は<Link href="/hadani-kujo/" className={A}>庭木・バラのハダニの駆除</Link>、葉に黒い斑点が出る症状は<Link href="/bara-kokuseibyo/" className={A}>バラの黒星病</Link>をご覧ください。大きな鉢への植え替えは<Link href="/bara-hachiue/" className={A}>バラの鉢植えと植え替え</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A 「バラ」（質問ごとに受付時期を記載）</a></li>
        <li><a href={GREEN} className={A} target="_blank" rel="noopener noreferrer">全国鉢物類振興プロジェクト協議会「屋内緑化マニュアル 光に配慮した新しい屋内緑化のすすめ」（2／2）（農林水産省ウェブサイト掲載・PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭やベランダの植物の手入れを業者に相談する",
  ctaText: "鉢植えの数が増えて管理が難しい場合は、庭木の剪定とあわせて、鉢の整理や植え替えを頼めるかを業者に確認してください。",
  faqHeading: "ミニバラの育て方でよくある質問",
  faqs: [
    { q: "ミニバラは室内で育てられますか？", a: "長く育てるには屋外が向いています。バラ類は光を多く必要とし、乾燥した室内ではハダニも増えやすくなります。" },
    { q: "ミニバラの水やりの頻度はどのくらいですか？", a: "日数では決めず、土の表面が乾いてから与えます。1回の量は、鉢底から水が流れ出るまでです。" },
    { q: "ミニバラの花が終わったらどこで切りますか？", a: "花が終わった枝を半分から3分の1ほどに切り詰めます。位置は、5枚葉の付け根にある外向きの芽の上です。" },
    { q: "ミニバラの植え替えはいつですか？", a: "芽が動き出す前の3月中が適期です。根詰まりしている場合は、4月でも根をあまり崩さずに植え替えたほうが株によいと回答されています。" },
    { q: "ミニバラの葉が白いのは病気ですか？", a: "うどんこ病が考えられます。新潟県都市緑花センターは、殺菌剤による防除を案内しています。" },
  ],
  related: [
    { href: "/bara-nenkan-schedule/", label: "バラの年間スケジュール", desc: "月ごとの剪定・肥料・病害虫の作業" },
    { href: "/bara-hachiue/", label: "バラの鉢植えと植え替え", desc: "時期・鉢の大きさ・根詰まり" },
    { href: "/hadani-kujo/", label: "庭木・バラのハダニの駆除", desc: "葉裏の確認と水での対処" },
    { href: "/bara-kokuseibyo/", label: "バラの黒星病", desc: "葉に黒い斑点が出る病気" },
    { href: "/bara-hiryo/", label: "バラの肥料と土", desc: "時期・種類・与えすぎの症状" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
