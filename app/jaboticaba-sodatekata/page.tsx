import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/jaboticaba-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ジャボチカバの育て方｜鉢で育てて霜を避ける。実がなるまで最長で8年ほど｜お庭のミカタ" },
  description: "ジャボチカバの育て方を解説します。日当たりと土の条件、鉢植えでの冬越し、実がなるまでの年数、収穫の見分け方と保存、付きやすい害虫を、米国の2つの大学の資料をもとに説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ジャボチカバの育て方",
    description: "ジャボチカバの植え場所、鉢植えでの冬越し、収穫を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "jaboticaba-sodatekata",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "ジャボチカバの育て方｜土と日当たり、鉢植えの冬越し、実がなるまでの年数と収穫",
  breadcrumbLabel: "ジャボチカバの育て方",
  tagChips: ["ジャボチカバ", "熱帯果樹", "鉢植え", "常緑樹", "冬越し"],
  ldHeadline: "ジャボチカバの育て方｜土と日当たり、鉢植えの冬越し、実がなるまでの年数と収穫",
  ldDescription: "ジャボチカバの植え場所、鉢植えでの冬越し、収穫を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ジャボチカバは、<Hl>幹や枝に直接、ぶどうに似た実がなる</Hl>常緑の果樹です。フロリダ大学は、実がなるまで<Hl>最長で8年ほど</Hl>かかると説明しています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/jaboticaba/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Jaboticaba」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">霜に弱いため、日本では鉢植えが基本になります。ノースカロライナ州立大学は、<Hl>鉢や盆栽で育て、冬の気温が下がるときに室内へ入れる</Hl>方法を紹介しています（出典：<a href="https://plants.ces.ncsu.edu/plants/plinia-cauliflora/common-name/jaboticaba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Plinia cauliflora」</a>、同日確認）。どちらも米国の資料で、収穫の時期は日本と異なることがあります。</p>
  </>),
  conclusionTitle: "水はけのよい酸性土で鉢植えにし、冬は霜の当たらない室内に置きます。",
  conclusionBody: (<><p className="mt-4">育て方の要点を項目ごとにまとめました。</p>{table(["項目", "目安"], [["日当たり", "日なた〜半日陰"], ["土", "有機質が多く、湿り気と水はけのある酸性土"], ["冬", "霜に当てない。鉢植えは室内へ"], ["根付くまで", "植え替えから最長で2年ほど"], ["実がなるまで", "最長で8年ほど"], ["熟すまで", "花が咲いてから25日ほど"], ["増やし方", "接ぎ木、種"]])}<p className="text-xs mt-2 text-gray-600">出典：土・冬の管理・増やし方は<a href="https://plants.ces.ncsu.edu/plants/plinia-cauliflora/common-name/jaboticaba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Plinia cauliflora」</a>、そのほかは<a href="https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/jaboticaba/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Jaboticaba」</a>（いずれも2027年1月2日確認）。</p></>),
  basicsHeading: "ジャボチカバの性質",
  basicsIntro: <p>育てる前に知っておきたい点をまとめました。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "成長が遅い", desc: "フロリダ州では、育っても高さ5mほどまでです。" },
    { title: "実は直径2.5cmほど", desc: "皮は赤紫から黒、果肉は白く、種が1〜5個入ります。甘酸っぱい味です。" },
    { title: "花も幹に咲く", desc: "小さな白い花で、強い香りがあります。" },
    { title: "樹皮がはがれる", desc: "赤茶色の皮がむけ、下から灰色の木肌が出てきます。" },
  ],
  stepsHeading: "ジャボチカバを鉢で育てる手順",
  stepsIntro: <p>日本で育てる場合を想定し、2つの大学の資料から鉢植えの流れをまとめました。</p>,
  steps: [
    { title: "酸性の土を用意する", desc: "有機質が多く、水はけのよい土を選びます。" },
    { title: "日なたか半日陰に置く", desc: "実が落ちても困らない場所にします。濃い色の実は、床や敷石に染みを残します。" },
    { title: "土を乾かしすぎない", desc: "湿り気を保ちながら、水はたまらないようにします。" },
    { title: "霜が降りる前に室内へ移す", desc: "寒さにさらさないうちに動かします。" },
    { title: "黒く熟した実を採る", desc: "緑から紫、黒に変わったら、数日のうちに収穫します。" },
  ],
  ngHeading: "ジャボチカバを育てるときに避けたいこと",
  ngs: [
    { title: "霜に当てること", desc: "熱帯の植物で、霜にはほとんど耐えません。" },
    { title: "海の近くで潮風に当てること", desc: "塩分に弱く、フロリダ大学は海沿いへの植え付けを避けるよう説明しています。" },
    { title: "数年で実を期待すること", desc: "成長が遅い木です。年数がかかることを見込んで育てます。" },
    { title: "採った実を室温に置いておくこと", desc: "2日ほどで傷み始めます。早めに冷蔵か冷凍にします。" },
  ],
  proHeading: "実がならないときの考え方と、鉢の水やり",
  proParas: [
    <p key="0">実がならないときは、まず木の年齢を確かめます。植え替えた木が根付くまでに<Hl>最長で2年</Hl>、実がなるまでには<Hl>最長で8年ほど</Hl>かかるとされています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/jaboticaba/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Jaboticaba」</a>）。ノースカロライナ州立大学は、別の株の花粉が付くほうが実はよくなると説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/plinia-cauliflora/common-name/jaboticaba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Plinia cauliflora」</a>）。条件がそろえば、年に5〜6回実を付けることもあるとされています。</p>,
    <p key="1">鉢植えは庭の土より早く乾きます。アイオワ州立大学は、鉢植え全般について、<Hl>土の表面から2.5〜5cmの深さが乾いたら、底から流れ出るまで与える</Hl>よう説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/care-plants-growing-containers" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Care of Plants Growing in Containers」</a>）。夏は毎日、土の乾き具合を見ます。</p>,
    <p key="2">大きな病害虫の被害は少ない木ですが、アブラムシ、カイガラムシ、ハダニが付くことがあります（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/jaboticaba/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Jaboticaba」</a>）。室内へ入れる前に葉と幹を見ておきます。見分け方は<Link href="/kaigaramushi-aburamushi/" className={A}>カイガラムシ・アブラムシ</Link>と<Link href="/hadani-kujo/" className={A}>ハダニの駆除</Link>で説明しています。なお、今回確かめた2つの大学の資料に、剪定の時期の記載はありません。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/jaboticaba/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Jaboticaba」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/plinia-cauliflora/common-name/jaboticaba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Plinia cauliflora」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/care-plants-growing-containers" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Care of Plants Growing in Containers」</a>（英語。鉢植え全般の水やり）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "鉢の植え替えや庭木の手入れを業者に相談する",
  ctaText: "鉢の大きさ、木の高さ、冬の置き場所を伝えます。熱帯果樹を扱った経験があるかも確かめ、見積もりを比較してご検討ください。",
  faqHeading: "ジャボチカバの育て方でよくある質問",
  faqs: [
    { q: "ジャボチカバは何年で実がなりますか？", a: "フロリダ大学は、最長で8年ほどかかると説明しています。成長が遅い木のため、年数を見込んで育てます。" },
    { q: "ジャボチカバは日本で育てられますか？", a: "霜に弱いため、鉢植えにして冬は室内へ入れます。今回確かめた資料は米国のもので、日本で地植えにできる地域の記載はありません。" },
    { q: "ジャボチカバの収穫時期はいつですか？", a: "フロリダ州では3月下旬から4月が中心です。日本では時期が変わることがあるため、皮が紫から黒になったかどうかで判断します。" },
    { q: "ジャボチカバは1本で実がなりますか？", a: "ノースカロライナ州立大学は、別の株の花粉が付くほうが実はよくなると説明しています。1本でならないとは書かれていません。" },
    { q: "ジャボチカバの実は保存できますか？", a: "室温では2日ほどで傷み始めます。採ったら早めに冷蔵か冷凍にします。" },
  ],
  related: [
    { href: "/guava-sodatekata/", label: "グァバの育て方", desc: "冬の温度が要点の熱帯果樹" },
    { href: "/lychee-sodatekata/", label: "ライチの育て方", desc: "鉢で育てる熱帯果樹" },
    { href: "/lemon-sodatekata/", label: "レモンの育て方", desc: "寒さに注意したい果樹" },
    { href: "/popo-sodatekata/", label: "ポポーの育て方", desc: "珍しい果樹" },
    { href: "/hachiue-uekae-jiki/", label: "鉢植えの植え替え時期", desc: "根詰まりの見分け方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
