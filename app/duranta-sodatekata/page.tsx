import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/duranta-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "デュランタの育て方｜冬は5℃以上で管理、剪定は花後。実と葉の毒に注意｜お庭のミカタ" },
  description: "デュランタの育て方を解説します。寒さにやや弱く、冬は5℃以上を保ち、霜と雪に当てません。日当たりと土、花が終わった後の剪定、春に芽が出ないときの判断、子どもやペットが実や葉を食べないための注意を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "デュランタの育て方",
    description: "デュランタの置き場所、冬越し、花後の剪定、実と葉の毒性を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "duranta-sodatekata",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "デュランタの育て方｜冬越しの温度と花後の剪定、実と葉の毒への注意",
  breadcrumbLabel: "デュランタの育て方",
  tagChips: ["デュランタ", "常緑低木", "冬越し5℃", "花後の剪定", "実と葉に毒"],
  ldHeadline: "デュランタの育て方｜冬越しの温度と花後の剪定、実と葉の毒への注意",
  ldDescription: "デュランタの置き場所、冬越し、花後の剪定、実と葉の毒性を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">デュランタは、<Hl>5℃以上</Hl>を保って冬を越します。大和市の園芸相談では、やや寒さに弱い木とし、強い霜や雪に当てて凍らせないよう回答しています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号92、2026年12月30日確認）。</p>
    <p className="mb-4">植える前に、実と葉に<Hl>強い毒</Hl>があることも確かめます。ノースカロライナ州立大学は毒性を「高い」に分類し、子どもや犬が実を食べると命に関わるとしています（出典：<a href="https://plants.ces.ncsu.edu/plants/duranta-erecta/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Duranta erecta」</a>、同日確認）。小さな子どもやペットのいる家では、手の届く場所に置かないようにします。</p>
  </>),
  conclusionTitle: "日なたで育て、花後に切り戻し、冬は5℃以上の場所に置きます。",
  conclusionBody: (<><p className="mt-4">季節ごとの管理は次のとおりです。</p>{table(["時期", "置き場所", "作業"], [["春", "霜の心配がなくなってから屋外へ", "芽の動きを確かめる"], ["夏〜秋", "よく日の当たる場所", "花を楽しみ、終わった枝を切る"], ["花の後", "同じ場所", "剪定する。実がつく前に花の終わった房を取り除く"], ["冬", "5℃以上を保てる場所", "霜と雪に当てない"]])}<p className="text-xs mt-2 text-gray-600">出典：冬の温度は<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号92、日当たりと花後の剪定は<a href="https://plants.ces.ncsu.edu/plants/duranta-erecta/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Duranta erecta」</a>（いずれも2026年12月30日確認）。</p></>),
  basicsHeading: "デュランタの性質",
  basicsIntro: <p>クマツヅラ科の常緑低木で、中南米など熱帯・亜熱帯のアメリカに自生します。青紫や白の小さな花が房になって咲き、黄橙色の丸い実がなります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "新しい枝の先に咲く", desc: "その年に伸びた枝の先に花がつきます。伸びている途中の枝先を何度も切ると、花が減ります。" },
    { title: "暖かい場所では3m以上になる", desc: "冬も暖かい地域では、高さ3〜4.5mになります。寒い地域で一年草として育てると、ひと夏で60cm〜1.2mほどです。" },
    { title: "枝が垂れて広がる", desc: "やや垂れ下がる枝ぶりです。鉢植えでは、花後の剪定で形をまとめます。" },
    { title: "枝にトゲが出ることがある", desc: "成長した株には、トゲのあるものがあります。剪定のときは手袋を着けます。" },
  ],
  stepsHeading: "花後の剪定から冬越しまでの手順",
  stepsIntro: <p>花が一通り終わったら、寒くなる前に形を整えます。</p>,
  steps: [
    { title: "手袋と長袖を着用する", desc: "トゲから手と腕を守ります。" },
    { title: "花の終わった房を切る", desc: "実がなる前に取り除くと、誤って食べる事故を防げます。落ちた実も拾います。" },
    { title: "伸びた枝を切り戻す", desc: "花の終わった枝を中心に切り、株をまとめます。" },
    { title: "切った枝と実を片付ける", desc: "子どもやペットが触れない袋に入れます。" },
    { title: "寒くなる前に取り込む", desc: "鉢植えは5℃以上を保てる室内へ移します。" },
  ],
  ngHeading: "デュランタで避けたいこと",
  ngs: [
    { title: "実をつけたまま通路に置くこと", desc: "黄橙色の実は目につきやすく、子どもが口に入れるおそれがあります。食べたおそれがあるときは、すぐに医療機関へ連絡します。" },
    { title: "冬も屋外に置いたままにすること", desc: "大和市の回答は、東京では加温しない温室で越冬できるとされる程度の耐寒性だと説明しています。屋外では芽が出なくなることがあります。" },
    { title: "水はけの悪い土に植えること", desc: "水はけのよい土でよく育ちます。鉢の受け皿に水をためたままにしないようにします。" },
    { title: "コナジラミに気づかないまま取り込むこと", desc: "ノースカロライナ州立大学が注意を挙げている害虫です。室内へ入れる前に、葉の裏を見ます。" },
  ],
  proHeading: "春に芽が出ないときの判断と、毒への備え",
  proParas: [
    <p key="0">外で冬を越した株から芽が出ないという相談に、大和市は、寒さが厳しい場合、<Hl>芽を吹いてこなければ枯れていると考えたほうがよい</Hl>と回答しています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号92）。暖かくなっても動きがなければ、枝を少し切り、中が乾いているかを確かめてから処分を決めます。枝の状態による確かめ方は当サイトの補足です。</p>,
    <p key="1">毒を含むのは<Hl>実と葉</Hl>です。人のほか、犬や猫にも有害とされています。一方で、触れて皮膚がかぶれる植物には分類されていません（出典：<a href="https://plants.ces.ncsu.edu/plants/duranta-erecta/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Duranta erecta」</a>）。食べた量がわからないときも、植物の名前を伝えて医療機関や動物病院に相談します。</p>,
    <p key="2">鉢植えで冬に取り込む花木には、<Link href="/hibiscus-sentei/" className={A}>ハイビスカス</Link>や<Link href="/bougainvillea-sentei/" className={A}>ブーゲンビリア</Link>もあります。同じクマツヅラ科の<Link href="/lantana-sodatekata/" className={A}>ランタナ</Link>も、種子の誤食に注意が必要な植物です。毒のある庭木を避けたいときは、植える前に<Link href="/kodomo-niwa-anzen/" className={A}>子どもと庭の安全</Link>もご確認ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号92</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/duranta-erecta/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Duranta erecta」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "毒のある庭木の剪定や撤去を業者に相談する",
  ctaText: "デュランタという名前と、実がついているか、トゲがあるかを伝えます。枝と実を持ち帰って処分できるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "デュランタの育て方でよくある質問",
  faqs: [
    { q: "デュランタは屋外で冬を越せますか？", a: "5℃以上で管理したい植物です。霜や雪に当たると枯れることがあるため、寒い地域では室内に入れます。" },
    { q: "デュランタの剪定時期はいつですか？", a: "花が終わった後です。株をまとまった形に保てます。" },
    { q: "デュランタに毒はありますか？", a: "実と葉にあります。ノースカロライナ州立大学は毒性を「高い」に分類しています。" },
    { q: "春になっても芽が出ません。", a: "寒さに当たった株で芽が出ないときは、枯れていると考えたほうがよいと大和市が回答しています。" },
    { q: "日陰でも育ちますか？", a: "1日2〜6時間ほど日が当たる半日陰でも育ちますが、日なたが向きます。" },
  ],
  related: [
    { href: "/pentas-sodatekata/", label: "ペンタスの育て方", desc: "晩春の植え付けと冬越し" },
    { href: "/rurimatsuri-sentei/", label: "ルリマツリの剪定", desc: "冬の終わりの切り戻しと、かぶれを防ぐ手袋" },
    { href: "/lantana-sodatekata/", label: "ランタナの育て方", desc: "小さな苗の冬越しと種子の誤食" },
    { href: "/hibiscus-sentei/", label: "ハイビスカスの剪定", desc: "室内に取り込むときの切り詰め方" },
    { href: "/bougainvillea-sentei/", label: "ブーゲンビリアの剪定", desc: "花後の切り戻しと冬の水やり" },
    { href: "/angel-trumpet-sodatekata/", label: "エンジェルストランペットの育て方", desc: "強い毒をもつ花木の扱い" },
    { href: "/kanyo-shokubutsu-soto/", label: "観葉植物を外で育てる", desc: "屋外に出す時期と取り込み" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
