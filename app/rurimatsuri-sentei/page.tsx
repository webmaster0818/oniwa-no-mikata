import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/rurimatsuri-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ルリマツリの剪定｜冬の終わりに切り戻し、花の咲く新しい枝を増やす｜お庭のミカタ" },
  description: "ルリマツリ（プルンバゴ）の剪定時期と切り方を解説します。花は新しい枝に咲くため、冬の終わりに切り戻します。花が少ないときの見直し方、鉢植えの冬越しと水やり、樹液によるかぶれを防ぐ手袋の着用を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ルリマツリの剪定",
    description: "ルリマツリの剪定時期、花を増やす切り方、冬越し、樹液によるかぶれを、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "rurimatsuri-sentei",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "ルリマツリの剪定｜切り戻しの時期と花を増やす切り方、冬越しとかぶれへの注意",
  breadcrumbLabel: "ルリマツリの剪定",
  tagChips: ["ルリマツリ", "プルンバゴ", "冬の終わり", "切り戻し", "かぶれに注意"],
  ldHeadline: "ルリマツリの剪定｜切り戻しの時期と花を増やす切り方、冬越しとかぶれへの注意",
  ldDescription: "ルリマツリの剪定時期、花を増やす切り方、冬越し、樹液によるかぶれを、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ルリマツリは、<Hl>冬の終わり</Hl>に切り戻します。ノースカロライナ州立大学は、年を越して育てる株について、次の季節の新しい枝を促すためにこの時期の切り戻しを勧めています（出典：<a href="https://plants.ces.ncsu.edu/plants/plumbago-auriculata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Plumbago auriculata」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">花が少ないという相談には、新潟県都市緑花センターが、<Hl>剪定をして新しい枝をたくさん出させる</Hl>よう回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=700" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ルリマツリ」</a>、同日確認）。作業のときは、樹液で肌がかぶれるため手袋を着けます。</p>
  </>),
  conclusionTitle: "冬の終わりに切り戻し、新しい枝を増やして夏から秋の花につなげます。",
  conclusionBody: (<><p className="mt-4">株の状態ごとに、剪定の目安をまとめました。</p>{table(["株の状態", "切り方", "時期"], [["冬を越した株", "伸びた枝を切り戻す", "冬の終わり"], ["花が少ない", "剪定で新しい枝を増やす", "冬の終わりを基本にする"], ["枝が間延びした", "伸びすぎた枝を切り戻す", "伸び方を見て行う"], ["暗い場所で冬越しさせる", "切り戻してから取り込む", "冬"]])}<p className="text-xs mt-2 text-gray-600">出典：切り戻しと冬越しは<a href="https://plants.ces.ncsu.edu/plants/plumbago-auriculata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Plumbago auriculata」</a>、花を増やす剪定は<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=700" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ルリマツリ」</a>（いずれも2026年12月31日確認）。花が少ない株の時期は回答に示されていないため、当サイトが冬の終わりの切り戻しに合わせた目安です。</p></>),
  basicsHeading: "ルリマツリの性質",
  basicsIntro: <p>南アフリカなどに自生する常緑の低木で、プルンバゴとも呼ばれます。薄い青、白、桃色の花が、枝先に集まって咲きます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "花は新しい枝に咲く", desc: "夏から秋に、その年に伸びた枝へ花がつきます。暖かい環境では一年を通して咲くこともあります。" },
    { title: "枝が弓なりに伸びる", desc: "本来の高さは1.8〜4.5mです。支柱に結ぶと、つる植物のように仕立てられます。" },
    { title: "株元から芽が出る", desc: "株元から新しい枝を出して広がる性質があります。" },
    { title: "実がくっつく", desc: "実にはとげがあり、べたつきます。衣服やペットの毛についていないかを確かめます。" },
  ],
  stepsHeading: "切り戻しの手順",
  stepsIntro: <p>肌を出さない服装を整えてから始めます。</p>,
  steps: [
    { title: "手袋と長袖を着用する", desc: "樹液だけでなく、葉や花、茎に触れてもかぶれることがあります。" },
    { title: "枯れた枝を取り除く", desc: "先に外すと、生きている枝を選びやすくなります。" },
    { title: "間延びした枝を切り戻す", desc: "株の形を見ながら、長く伸びた枝を短くします。" },
    { title: "込み合った枝を間引く", desc: "細く重なった枝を減らし、日が入るようにします。" },
    { title: "手と道具を洗う", desc: "樹液のついた手で顔や目に触れないようにします。" },
  ],
  ngHeading: "ルリマツリの剪定で避けたいこと",
  ngs: [
    { title: "素手で枝を切ること", desc: "ノースカロライナ州立大学は、触れた後に赤みや水ぶくれが出る、重い皮膚への刺激を挙げています。" },
    { title: "花の時期に枝先をまとめて刈ること", desc: "花は新しい枝につくため、咲いている枝とつぼみを失います。" },
    { title: "冬も夏と同じ量の水を与えること", desc: "鉢植えは、冬の水やりを控えめにします。" },
    { title: "支えなしで高く伸ばすこと", desc: "枝が弓なりに垂れます。高く仕立てるなら支柱やフェンスに結びます。" },
  ],
  proHeading: "鉢植えの冬越しと、かぶれたときの対応",
  proParas: [
    <p key="0">鉢植えは、寒い時期に<Hl>明るい室内</Hl>へ移して冬を越します。水は控えめにします。もう1つの方法として、切り戻したうえで、<Hl>涼しく暗い場所</Hl>に置いて休ませることもできます（出典：<a href="https://plants.ces.ncsu.edu/plants/plumbago-auriculata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Plumbago auriculata」</a>）。明るい場所がない家では、切り戻してから取り込む方法を選べます。</p>,
    <p key="1">毒性の分類は<Hl>「中」</Hl>で、樹皮・花・実・葉・根・種・茎のどの部分にも注意が必要です。原因の成分はプルンバギンとされています（出典：<a href="https://plants.ces.ncsu.edu/plants/plumbago-auriculata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Plumbago auriculata」</a>）。触れた後に赤みや水ぶくれが出たら、水で洗い流し、皮膚科を受診します。受診の際は植物の名前を伝えます。</p>,
    <p key="2">冬に取り込む花木は、<Link href="/bougainvillea-sentei/" className={A}>ブーゲンビリア</Link>や<Link href="/mandevilla-sodatekata/" className={A}>マンデビラ</Link>でも温度と切り戻しの時期を説明しています。花の時期が近い<Link href="/lantana-sodatekata/" className={A}>ランタナ</Link>と合わせて育てるときも、それぞれの毒性を確かめてから置き場所を決めます。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=700" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ルリマツリ」</a>（6月上旬受付の回答）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/plumbago-auriculata/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Plumbago auriculata」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "広がったルリマツリの剪定を業者に相談する",
  ctaText: "株の高さと幅、支えにしている物を伝えます。樹液でかぶれる植物であることも先に伝え、枝の処分まで含めた見積もりを比較してご検討ください。",
  faqHeading: "ルリマツリの剪定でよくある質問",
  faqs: [
    { q: "ルリマツリの剪定時期はいつですか？", a: "冬の終わりです。切り戻すと、花の咲く新しい枝が出やすくなります。" },
    { q: "ルリマツリの花が少ないのはなぜですか？", a: "花は新しい枝に咲きます。剪定をして新しい枝をたくさん出させる方法が、公的な園芸相談で回答されています。" },
    { q: "ルリマツリは触るとかぶれますか？", a: "かぶれることがあります。赤みや水ぶくれが出ることがあるため、手袋を着けて作業します。" },
    { q: "冬はどこに置きますか？", a: "鉢植えは明るい室内に移し、水やりを控えます。切り戻して涼しく暗い場所で休ませる方法もあります。" },
    { q: "フェンスにはわせられますか？", a: "枝を結びつければ、つる植物のように仕立てられます。自分では巻きつきません。" },
  ],
  related: [
    { href: "/pentas-sodatekata/", label: "ペンタスの育て方", desc: "晩春の植え付けと冬越し" },
    { href: "/duranta-sodatekata/", label: "デュランタの育て方", desc: "5℃以上の冬越しと花後の剪定" },
    { href: "/lantana-sodatekata/", label: "ランタナの育て方", desc: "冬の管理と種子の誤食への注意" },
    { href: "/bougainvillea-sentei/", label: "ブーゲンビリアの剪定", desc: "花後の切り戻しと仕立て直し" },
    { href: "/mandevilla-sodatekata/", label: "マンデビラの育て方", desc: "霜の前の切り戻しと冬越し" },
    { href: "/hibiscus-sentei/", label: "ハイビスカスの剪定", desc: "室内に取り込むときの切り詰め" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
