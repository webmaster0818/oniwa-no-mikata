import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kalmia-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "カルミアの育て方｜酸性で水はけのよい半日陰に植え、花がらは咲いた直後に摘む｜お庭のミカタ" },
  description: "カルミアの育て方を解説します。鹿沼土などを混ぜた酸性で水はけのよい土に植え、午後に日陰になる場所で育てます。花後の花がら摘みと剪定の時期、大きさ、葉などの強い毒性への注意も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "カルミアの育て方",
    description: "カルミアの植える場所と土、花がら摘みと剪定の時期、病害虫、毒性への注意を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "kalmia-sodatekata",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "カルミアの育て方｜植える場所と酸性の土、花後の剪定、毒性への注意",
  breadcrumbLabel: "カルミアの育て方",
  tagChips: ["カルミア", "ツツジ科", "常緑低木", "酸性の土", "毒性に注意"],
  ldHeadline: "カルミアの育て方｜植える場所と酸性の土、花後の剪定、毒性への注意",
  ldDescription: "カルミアの植える場所と土、花がら摘みと剪定の時期、病害虫、毒性への注意を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">カルミアは寒さに強く、庭に植えて育てられる常緑の低木です。<Hl>鹿沼土などを多く混ぜた、水はけのよい酸性の土</Hl>を好みます。新潟県都市緑花センターは、シャクナゲに近い仲間で、新潟県では屋外の地植えでよく育つと回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=149" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「カルミア」</a>、2026年12月30日確認）。</p>
    <p className="mb-4">手入れで大切なのは、<Hl>花が終わったらすぐに花がらを摘むこと</Hl>です。翌年の花は前からある枝につくため、剪定も花の直後に軽く行います（出典：<a href="https://plants.ces.ncsu.edu/plants/kalmia-latifolia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Kalmia latifolia」</a>、同日確認）。葉などに強い毒性があるため、植える場所にも注意が必要です。</p>
  </>),
  conclusionTitle: "酸性で水はけのよい半日陰に植え、花後すぐに花がらを摘みます。",
  conclusionBody: (<><p className="mt-4">植える前に、次の条件を確かめます。</p>{table(["条件", "向く環境", "避けたい環境"], [["日当たり", "午前中に日が当たり、午後の早い時間から日陰になる場所", "特になし（日なたから日陰まで耐えるが、半日陰が最もよい）"], ["土の酸度", "酸性（pH6.0未満）", "石灰をまいた土など、酸性ではない土"], ["水はけ", "湿り気があり、水がたまらない土", "重い粘土や、いつも湿った場所"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://plants.ces.ncsu.edu/plants/kalmia-latifolia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Kalmia latifolia」</a>（2026年12月30日確認）。石灰の例は、酸性の土を保つために当サイトで補った説明です。</p></>),
  basicsHeading: "カルミアの性質",
  basicsIntro: <p>北アメリカ東部に自生する低木で、カルミア・ラティフォリアという種類が庭木として植えられます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さは1.8〜3mほど", desc: "成長はゆっくりです。若いうちは丸く茂り、年数がたつと枝が曲がった独特の姿になります。" },
    { title: "花は春の終わりから初夏", desc: "枝先に、おわん形の小さな花が集まって咲きます。1輪の大きさは2.5cmほどです。" },
    { title: "常緑で寒さに強い", desc: "冬も葉が残ります。新潟県では苗の生産も行われていると、新潟県都市緑花センターが紹介しています。" },
    { title: "花粉を飛ばす仕組みがある", desc: "花の中のおしべは、くぼみに収まっています。虫が触れるとはじけて、花粉を虫に付けます。" },
  ],
  stepsHeading: "植え付けから花後までの手順",
  stepsIntro: <p>水はけと酸性の土を先に整えると、植えた後の手入れが少なくなります。</p>,
  steps: [
    { title: "水はけを確かめる", desc: "穴に水を入れ、なかなか引かない場所は避けます。粘土質の庭では、土を盛って高くした所に植えます。" },
    { title: "酸性の用土を混ぜる", desc: "鹿沼土や、酸度を調整していないピートモスを多めにすき込みます。" },
    { title: "株元を覆う", desc: "植えた後に腐葉土などで土の表面を覆い、根を乾燥と熱から守ります。" },
    { title: "花がらを摘む", desc: "花が終わったら、花の集まりをすぐに取り除きます。" },
    { title: "枝を軽く切る", desc: "花後のうちに、伸びた枝の先を軽く切ります。枝数が増えて、こんもりした形になります。" },
  ],
  ngHeading: "カルミアの手入れで避けたいこと",
  ngs: [
    { title: "秋や冬に枝先を切ること", desc: "翌年の花は前からある枝につきます。花の時期から離れて枝先を切ると、咲く花が減ります。" },
    { title: "石灰をまくこと", desc: "酸性の土を好むため、土を中和する資材は使いません。" },
    { title: "粘土質の庭に、そのまま植えること", desc: "重い土や湿った土ではよく育ちません。盛り土で水はけを改善します。" },
    { title: "子どもやペットが葉に触れる場所に植えること", desc: "葉などを食べると中毒を起こします。口に入る高さの枝がある場所は避けます。" },
  ],
  proHeading: "カルミアの毒性と、剪定した枝の片付け",
  proParas: [
    <p key="0">ノースカロライナ州立大学は、カルミアの毒性を「高い」に分類しています。人のほか、猫、犬、馬にも有毒です。食べると、嘔吐や下痢、よだれ、脱力、脈が弱まるなどの症状が出るとされ、原因の成分にグラヤノトキシン類が挙げられています。この花の蜜を多く集めたハチミツも、人に有毒になることがあります（出典：<a href="https://plants.ces.ncsu.edu/plants/kalmia-latifolia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Kalmia latifolia」</a>）。</p>,
    <p key="1">剪定した枝や摘んだ花がらは、庭に放置せず、その日のうちに袋に入れて片付けてください。誤って食べた場合は、症状が出るのを待たずに医療機関に相談し、植物の名前を伝えます。同じツツジ科で毒をもつ庭木には<Link href="/asebi-sentei/" className={A}>アセビ</Link>があります。</p>,
    <p key="2">病害虫では、枝に入る虫、カイガラムシ、コナジラミ、グンバイムシのほか、葉に斑点が出る病気が挙げられています。葉の表が白くかすれたときは<Link href="/tsutsuji-gunbai/" className={A}>ツツジグンバイ</Link>の説明も参考にしてください。花後の手入れは<Link href="/shakunage-sodatekata/" className={A}>シャクナゲの育て方</Link>と共通する点が多くあります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=149" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「カルミア」</a>（6月中旬受付の回答）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/kalmia-latifolia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Kalmia latifolia」</a>（英語）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "カルミアの植え付けや剪定を業者に相談する",
  ctaText: "植える場所の日当たりと水はけ、木の高さ、子どもやペットの有無を伝えます。毒のある枝葉の処分まで頼めるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "カルミアの育て方でよくある質問",
  faqs: [
    { q: "カルミアの剪定時期はいつですか？", a: "花が終わった直後です。翌年の花は前からある枝につくため、軽く切る程度にします。" },
    { q: "カルミアに毒はありますか？", a: "あります。人のほか、猫、犬、馬にも有毒です。葉や花を口に入れないよう注意してください。" },
    { q: "カルミアは日陰でも育ちますか？", a: "日陰にも耐えますが、午前中に日が当たり、午後に日陰になる場所が最も向きます。" },
    { q: "どんな土に植えればよいですか？", a: "水はけのよい酸性の土です。鹿沼土や、酸度を調整していないピートモスを多めに混ぜます。" },
    { q: "カルミアはどのくらいの大きさになりますか？", a: "高さ1.8〜3mほどです。成長はゆっくりで、小さく育つ品種もあります。" },
  ],
  related: [
    { href: "/erica-sodatekata/", label: "エリカの育て方", desc: "花の直後の浅い剪定と夏越し" },
    { href: "/checkerberry-sodatekata/", label: "チェッカーベリーの育て方", desc: "酸性の土と日陰に向く、背の低い常緑の低木" },
    { href: "/cranberry-sodatekata/", label: "クランベリーの育て方", desc: "酸性の湿った土と、夏の暑さ・根の傷みへの備え" },
    { href: "/shakunage-sodatekata/", label: "シャクナゲの育て方", desc: "植え替えの時期と用土" },
    { href: "/asebi-sentei/", label: "アセビの剪定", desc: "花後の枝抜きと毒性" },
    { href: "/azalea-sodatekata/", label: "アザレアの育て方", desc: "花後の切り戻しと鹿沼土での植え替え" },
    { href: "/tsutsuji-satsuki-teire/", label: "ツツジ・サツキの剪定時期", desc: "花後すぐに切る理由" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽の考え方", desc: "日当たりが悪い庭の植物選び" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
