import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/temarishimotsuke-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "アメリカテマリシモツケの剪定｜花の直後に軽く、古い株は冬に切り戻す｜お庭のミカタ" },
  description: "アメリカテマリシモツケの剪定と育て方を解説します。花の直後に行う軽い剪定、大きくなった株を地際まで切り戻す方法、3年かけて枝を入れ替える方法、日当たりと病気の注意点を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "アメリカテマリシモツケの剪定",
    description: "アメリカテマリシモツケの剪定時期、株の若返らせ方、日当たりと葉色の関係を、米国の大学の資料をもとに整理した記事です。",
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
  slug: "temarishimotsuke-sentei",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "アメリカテマリシモツケの剪定｜花後の軽い剪定と、大きくなった株を若返らせる2つの方法",
  breadcrumbLabel: "アメリカテマリシモツケの剪定",
  tagChips: ["アメリカテマリシモツケ", "カラーリーフ", "落葉低木", "花後の剪定", "切り戻し"],
  ldHeadline: "アメリカテマリシモツケの剪定｜花後の軽い剪定と、大きくなった株を若返らせる2つの方法",
  ldDescription: "アメリカテマリシモツケの剪定時期、株の若返らせ方、日当たりと葉色の関係を、米国の大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">アメリカテマリシモツケは前の年に伸びた枝に花がつくため、形を整える剪定は<Hl>花の直後</Hl>に行います。ノースカロライナ州立大学は、必要なときだけ花の直後に切り、遅くとも8月中旬までに終えるよう説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/physocarpus-opulifolius/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Physocarpus opulifolius」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">大きく乱れた株は、<Hl>冬の終わりから早春に地面から15〜30cmの高さまで</Hl>切り戻せます。アイオワ州立大学は、その年の花は減るものの、勢いのある新しい枝が伸びて葉の色と姿がよくなるとしています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/all-about-ninebark" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「All About Ninebark」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "毎年の手入れは花の直後、株の若返りは冬の終わりに行います。",
  conclusionBody: (<><p className="mt-4">3つの剪定方法を比べました。</p>{table(["方法", "時期", "切り方", "花への影響"], [["軽い剪定", "花の直後", "伸びすぎた枝と交差した枝を切る", "翌年も咲きやすい"], ["3年かけて入れ替える", "冬の終わり〜早春", "最も古い枝の3分の1を毎年地際から抜く", "毎年の花を残せる"], ["全体を切り戻す", "冬の終わり〜早春", "株全体を高さ15〜30cmで切る", "その年の花が減る"]])}<p className="text-xs mt-2 text-gray-600">出典：軽い剪定の時期は<a href="https://plants.ces.ncsu.edu/plants/physocarpus-opulifolius/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Physocarpus opulifolius」</a>、2つの若返りの方法は<a href="https://yardandgarden.extension.iastate.edu/how-to/all-about-ninebark" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「All About Ninebark」</a>。3年かける方法の時期は<a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-large-overgrown-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Large, Overgrown Shrubs」</a>の低木全般の説明（いずれも2027年1月1日確認）。</p></>),
  basicsHeading: "アメリカテマリシモツケの性質",
  basicsIntro: <p>北米原産のバラ科の落葉低木です。「ディアボロ」など、葉の色を楽しむ品種が多くあります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さ1.5〜2.4m、幅1.2〜1.8m", desc: "原種の目安です。高さ1m前後の小さい品種もあります。" },
    { title: "日なたから半日陰で育つ", desc: "日なたのほうが株が締まります。暑い地域では少し日陰がある場所も向きます。" },
    { title: "土を選ばない", desc: "水はけがあれば、粘土質でも砂質でも育ちます。根づいた後は一時的な乾燥にも耐えます。" },
    { title: "古い枝は皮がはがれる", desc: "樹皮が薄くはがれ、葉のない冬に目立ちます。" },
  ],
  stepsHeading: "アメリカテマリシモツケを剪定する手順",
  stepsIntro: <p>毎年の軽い剪定を例にした流れです。</p>,
  steps: [
    { title: "花が終わるのを待つ", desc: "晩春から初夏の花が終わったら始めます。" },
    { title: "枯れた枝と傷んだ枝を切る", desc: "交差してこすれ合う枝も取り除きます。" },
    { title: "古い枝を選んで抜く", desc: "太く古い枝を地際から少し間引きます。" },
    { title: "弓なりの枝を残す", desc: "枝先を一直線に刈りそろえず、自然な広がりを生かします。" },
    { title: "8月中旬までに終える", desc: "それより遅い剪定では、翌年の花が減ります。" },
  ],
  ngHeading: "アメリカテマリシモツケの剪定で避けたいこと",
  ngs: [
    { title: "四角い生垣に刈り込むこと", desc: "枝が弓なりに広がる木で、刈りそろえる生垣には向かないとされています。" },
    { title: "秋に枝先を切ること", desc: "翌年に花をつける枝を落とすことになります。" },
    { title: "毎年低く切り戻して樹皮を期待すること", desc: "低く保つことはできますが、皮がはがれる古い枝が育ちません。" },
    { title: "肥料を多く与えること", desc: "枝が勢いよく伸びすぎて、姿が乱れることがあります。" },
  ],
  proHeading: "葉の色とうどんこ病、増やし方",
  proParas: [
    <p key="0">葉の色と日当たりの関係は、2つの大学で説明が分かれています。アイオワ州立大学は、日なたのほうが特に濃い色の品種で発色がよいとし、ノースカロライナ州立大学は、<Hl>紫の葉の品種は長く日に当たると色が薄れるように見える</Hl>としています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/all-about-ninebark" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「All About Ninebark」</a>、<a href="https://plants.ces.ncsu.edu/plants/physocarpus-opulifolius/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Physocarpus opulifolius」</a>）。夏の日差しが強い庭では、午後に日陰になる場所も候補になります。</p>,
    <p key="1">目立つ病気はうどんこ病です。アイオワ州立大学は、<Hl>日当たりと風通しが悪い場所で出やすい</Hl>とし、病気に強い品種を選ぶことと、株の間隔を空けることを勧めています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/all-about-ninebark" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「All About Ninebark」</a>）。症状が出た部分は切り取って処分します。</p>,
    <p key="2">増やすときは挿し木ができます。初夏の柔らかい枝は湿度を保つと根が出やすく、冬の枝も使えますが、根が出るまで時間がかかります。種から育てた株は、葉の色や大きさが親の品種と同じになりません（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/all-about-ninebark" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「All About Ninebark」</a>）。名前の似た<Link href="/shimotsuke-sentei/" className={A}>シモツケ</Link>は別の属の木で、剪定の時期も異なります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/all-about-ninebark" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「All About Ninebark」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/physocarpus-opulifolius/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Physocarpus opulifolius」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-large-overgrown-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Large, Overgrown Shrubs」</a>（英語。落葉低木の枝を3年で入れ替える方法）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなった株の切り戻しを業者に相談する",
  ctaText: "株の高さと幅、花を残したいかどうかを伝えます。一度に切るか数年に分けるかを相談し、見積もりを比較してご検討ください。",
  faqHeading: "アメリカテマリシモツケの剪定でよくある質問",
  faqs: [
    { q: "アメリカテマリシモツケの剪定時期はいつですか？", a: "形を整える剪定は花の直後で、遅くとも8月中旬までが目安です。株を若返らせる強い剪定は、冬の終わりから早春に行います。" },
    { q: "地際まで切っても枯れませんか？", a: "地面から15〜30cmまでの切り戻しによく耐えるとされています。その年の花は減ります。" },
    { q: "アメリカテマリシモツケは生垣になりますか？", a: "自然な形で並べる生垣には向きます。四角く刈り込む生垣には向きません。" },
    { q: "葉が白い粉をふいたようになるのはなぜですか？", a: "うどんこ病の可能性があります。日当たりと風通しを確かめ、傷んだ部分を切り取ります。" },
    { q: "鉢植えでも同じように剪定しますか？", a: "今回確認した資料は庭植えの説明です。花の直後に軽く切る考え方は同じですが、鉢植えの資料は確認できていません。" },
  ],
  related: [
    { href: "/shimotsuke-sentei/", label: "シモツケの剪定", desc: "名前の似た別の低木" },
    { href: "/smoketree-sentei/", label: "スモークツリーの剪定", desc: "葉色を楽しむ落葉樹" },
    { href: "/kodemari-sentei/", label: "コデマリの剪定", desc: "花後に古い枝を抜く" },
    { href: "/hakoneutsugi-sentei/", label: "ハコネウツギの剪定", desc: "花の直後に軽く切る" },
    { href: "/teiboku-kanri/", label: "低木の管理", desc: "高さと手入れの目安" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
