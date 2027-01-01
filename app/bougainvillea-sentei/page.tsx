import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/bougainvillea-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ブーゲンビリアの剪定｜時期は花が終わった直後。咲かないときは水を控える｜お庭のミカタ" },
  description: "ブーゲンビリアの剪定時期と切る位置を解説します。花は新しく伸びた枝に咲くため、花が終わった直後に伸びた枝を切り戻します。直立の形に仕立て直す切り方、枯れた枝の見分け方、花が咲かない原因と冬の水やりも説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ブーゲンビリアの剪定",
    description: "ブーゲンビリアの剪定時期、仕立て直すときの切る位置、枯れた枝の見分け方、花が咲かない原因を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "bougainvillea-sentei",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "ブーゲンビリアの剪定｜花後の切り戻しと仕立て直し、花が咲かないときの見直し方",
  breadcrumbLabel: "ブーゲンビリアの剪定",
  tagChips: ["ブーゲンビリア", "つる性の花木", "花後の剪定", "鉢植え", "冬越し"],
  ldHeadline: "ブーゲンビリアの剪定｜花後の切り戻しと仕立て直し、花が咲かないときの見直し方",
  ldDescription: "ブーゲンビリアの剪定時期、仕立て直すときの切る位置、枯れた枝の見分け方、花が咲かない原因を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ブーゲンビリアの剪定は、<Hl>花が終わった直後</Hl>に行います。ノースカロライナ州立大学は、形を保つために花後すぐに切るよう案内しています（出典：<a href="https://plants.ces.ncsu.edu/plants/bougainvillea-glabra/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Bougainvillea glabra」</a>、2026年12月30日確認）。</p>
    <p className="mb-4">花は<Hl>新しく伸びた枝</Hl>に咲きます（出典：<a href="https://plants.ces.ncsu.edu/plants/bougainvillea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Bougainvillea」</a>、同日確認）。花後に切ると、次の花をつける枝が伸びる時間を取れます。色づいて見える部分は花ではなく苞（ほう）と呼ばれる葉の一種で、本当の花は中心の小さな筒の部分です。</p>
  </>),
  conclusionTitle: "花後に伸びすぎた枝を切り、花が少ない株は水やりと日当たりを見直します。",
  conclusionBody: (<><p className="mt-4">目的によって、切る時期と位置が変わります。</p>{table(["目的", "切る位置", "時期"], [["形を保つ", "伸びすぎた枝を切り戻す", "花が終わった直後"], ["支柱に巻いた形をやめ、幹をまっすぐ立てる", "仕立て直したい部分のすぐ下", "4月中旬の相談への回答"], ["冬に傷んだ株を整理する", "先端から少しずつ切り下げ、生きている部分で止める", "4月中旬の相談への回答"]])}<p className="text-xs mt-2 text-gray-600">出典：形を保つ剪定は<a href="https://plants.ces.ncsu.edu/plants/bougainvillea-glabra/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Bougainvillea glabra」</a>、仕立て直しと枯れた枝の整理は<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=550" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ブーゲンビレア」</a>（いずれも2026年12月30日確認）。</p></>),
  basicsHeading: "剪定の前に知っておきたいブーゲンビリアの性質",
  basicsIntro: <p>つる性で成長が早く、枝にとげがあります。寒さに弱いため、日本の多くの地域では鉢植えで育てて冬は室内に入れる方法が向きます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "新しい枝に咲く", desc: "花後に切っても、その後に伸びた枝に花がつきます。古い枝を残すことにこだわる必要はありません。" },
    { title: "枝に長いとげがある", desc: "葉の付け根にとげがあります。ノースカロライナ州立大学は、人がよく通る場所を避けて植えるよう案内しています。" },
    { title: "暑さと乾燥に強い", desc: "根づいた株は乾燥に耐えます。水は土が乾いてから、たっぷり与えます。" },
    { title: "大きさは3m以上になる", desc: "よく育つと高さ3〜6m、種類によってはさらに大きくなります。鉢植えでは、剪定で低木のような形にもできます。" },
  ],
  stepsHeading: "花が終わった後に剪定する手順",
  stepsIntro: <p>とげで手を傷めないよう、厚手の手袋と長袖を身につけてから始めます。</p>,
  steps: [
    { title: "花が終わったことを確かめる", desc: "色づいた苞があせて落ち始めたら、切る時期です。" },
    { title: "枯れた枝を取り除く", desc: "枝先を少し切り、切り口が枯れていれば、生きている部分まで少しずつ下げて切ります。" },
    { title: "伸びすぎた枝を切り戻す", desc: "支柱やフェンスからはみ出した枝を、残したい形に合わせて切ります。" },
    { title: "残した枝を支柱に結ぶ", desc: "自分では巻きつきにくいつるです。フェンスや支柱にひもで留めます。" },
    { title: "水と肥料を減らす", desc: "ノースカロライナ州立大学は、花後は水と肥料を減らし、休ませる期間を取るよう案内しています。" },
  ],
  ngHeading: "花を減らす手入れ",
  ngs: [
    { title: "水と肥料を与え続けること", desc: "新潟県都市緑花センターは、水と肥料が効き続けると枝葉ばかりが育ち、花がつきにくくなると説明しています。" },
    { title: "日陰や室内の暗い場所に置くこと", desc: "日当たりが悪いと花つきは期待できず、咲いた花も落ちやすくなります。" },
    { title: "春に葉が出ないからと処分すること", desc: "5月中旬に葉が出ないという相談には、木が生きていればもう少し暖かくなるのを待つよう回答しています。" },
    { title: "とげの残る枝を素手で片付けること", desc: "切った枝にもとげが残ります。束ねる前に短く切り、袋を破らないようにします。" },
  ],
  proHeading: "花が咲かないときの水やりと、冬越し・植え替えの時期",
  proParas: [
    <p key="0">新潟県都市緑花センターは、ブーゲンビレアが咲くには一定期間の乾燥が必要と回答しています。枝が充実する8〜9月頃に、新芽が見えるまで水を控える方法です。葉はよく茂っているのに咲かない株は、剪定よりも先に水やりを見直してください（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=550" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ブーゲンビレア」</a>）。</p>,
    <p key="1">冬に室内で管理する株は、葉が落ちるくらいまで水を控えたほうが寒さに耐えるとされています。暖かくなる頃に水やりを少しずつ戻します。同じように冬に取り込む花木は<Link href="/hibiscus-sentei/" className={A}>ハイビスカスの剪定</Link>でも説明しています。</p>,
    <p key="2">鉢植えで年々花が減るときは、根詰まりも原因になります。大和市は4〜5年に1回の植え替えが必要とし、時期は10月頃と3月頃を挙げています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号150）。新潟県都市緑花センターは、9月の相談に、翌年4月頃の植え替えを勧めています。寒い地域では、暖かくなる春に行うほうが安全です。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=550" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ブーゲンビレア」</a>（質問ごとに受付時期を記載）</li>
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号150</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/bougainvillea-glabra/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Bougainvillea glabra」</a>（英語）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/bougainvillea-spectabilis/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Bougainvillea spectabilis」</a>（英語）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/bougainvillea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Bougainvillea」</a>（英語）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったブーゲンビリアの剪定を業者に相談する",
  ctaText: "株の高さと幅、フェンスや壁にからんでいる範囲、とげがあることを伝えます。切った枝の処分まで含まれるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "ブーゲンビリアの剪定でよくある質問",
  faqs: [
    { q: "ブーゲンビリアの剪定時期はいつですか？", a: "花が終わった直後です。新しく伸びる枝に次の花が咲くため、花後に切ると枝が伸びる時間を取れます。" },
    { q: "葉は茂るのに花が咲かないのはなぜですか？", a: "水と肥料が多い、または日当たりが足りないことが考えられます。8〜9月頃に新芽が見えるまで水を控えます。" },
    { q: "冬に葉が落ちました。枯れていますか？", a: "葉が落ちただけでは枯れたとは言えません。枝先を少しずつ切り、生きている部分があるかを確かめます。" },
    { q: "ブーゲンビリアの植え替え時期はいつですか？", a: "春が目安です。大和市は10月頃と3月頃、新潟県都市緑花センターは4月頃を挙げています。" },
    { q: "ブーゲンビリアとブーゲンビレアは違う植物ですか？", a: "同じ植物の呼び方の違いです。学名の Bougainvillea に由来します。" },
  ],
  related: [
    { href: "/santanka-sodatekata/", label: "サンタンカの育て方", desc: "酸性土と冬の温度" },
    { href: "/jacaranda-sodatekata/", label: "ジャカランダの育て方", desc: "若木の剪定と、花が咲くまでの年数" },
    { href: "/rurimatsuri-sentei/", label: "ルリマツリの剪定", desc: "冬の終わりの切り戻しと、かぶれを防ぐ手袋" },
    { href: "/duranta-sodatekata/", label: "デュランタの育て方", desc: "5℃以上の冬越しと花後の剪定、実の毒" },
    { href: "/nobotan-sodatekata/", label: "ノボタンの育て方", desc: "冬越しの温度と春の切り戻し" },
    { href: "/hibiscus-sentei/", label: "ハイビスカスの剪定", desc: "室内に取り込むときの切り詰め方" },
    { href: "/mandevilla-sodatekata/", label: "マンデビラの育て方", desc: "霜の前の切り戻しと冬越し" },
    { href: "/tsuru-shokubutsu-kanri/", label: "ツル植物の管理の基本", desc: "フェンス・壁面の誘引と繁茂対策" },
    { href: "/kanyo-shokubutsu-soto/", label: "観葉植物を屋外に出すときの注意", desc: "葉焼けと取り込みの判断" },
    { href: "/hachiue-uekae-jiki/", label: "鉢植えの植え替え時期", desc: "根詰まりのサイン" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
