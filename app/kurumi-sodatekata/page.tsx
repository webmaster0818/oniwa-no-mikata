import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kurumi-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "くるみの木の育て方｜広い日なたに植え、収穫まで4〜6年を見込む｜お庭のミカタ" },
  description: "くるみの木の育て方を解説します。必要な広さと土、実がなるまでの年数、剪定の時期、収穫と乾燥の手順、近くの植物が育ちにくいといわれる理由を、米国の2つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "くるみの木の育て方",
    description: "くるみの木の植え場所、実がなるまでの年数、剪定、収穫と保存を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "kurumi-sodatekata",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "くるみの木の育て方｜必要な広さ、実がなるまでの年数、剪定の時期と収穫の手順",
  breadcrumbLabel: "くるみの木の育て方",
  tagChips: ["くるみ", "ペルシャグルミ", "果樹", "落葉高木", "収穫"],
  ldHeadline: "くるみの木の育て方｜必要な広さ、実がなるまでの年数、剪定の時期と収穫の手順",
  ldDescription: "くるみの木の植え場所、実がなるまでの年数、剪定、収穫と保存を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">くるみの木は、<Hl>広い庭の日なた</Hl>に植える落葉高木です。ノースカロライナ州立大学は、食用の実がなるペルシャグルミ（Juglans regia）について、高さも幅も12〜18mになり、日陰ややせた土、湿った土には耐えないと説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/juglans-regia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Juglans regia」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">実がなり始めるのは<Hl>樹齢4〜6年ごろ</Hl>、まとまった量が採れるのは15〜20年ごろからとされています。このページの出典は米国の2大学です。日本に自生するオニグルミの栽培資料ではないため、時期や大きさは目安としてお読みください。</p>
  </>),
  conclusionTitle: "広い日なたに植え、実が採れるまで数年かかる木として計画します。",
  conclusionBody: (<><p className="mt-4">育て方の要点を項目ごとにまとめました。</p>{table(["項目", "目安"], [["広さ", "成木は高さ・幅とも12〜18m"], ["日当たり", "日なた（1日6時間以上）"], ["土", "水はけがよく、適度に湿った肥えた土"], ["剪定の時期", "2〜3月の休眠期"], ["実がなり始める", "樹齢4〜6年"], ["まとまった収穫", "樹齢15〜20年"], ["収穫", "秋。外側の皮がへこむほど柔らかくなったら"]])}<p className="text-xs mt-2 text-gray-600">出典：広さ・土・樹齢は<a href="https://plants.ces.ncsu.edu/plants/juglans-regia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Juglans regia」</a>、剪定の時期は<a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>の落葉樹全般の説明、収穫の目安は<a href="https://yardandgarden.extension.iastate.edu/how-to/how-harvest-crack-and-store-black-walnuts" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Harvest, Crack, and Store Black Walnuts」</a>のクログルミの説明（いずれも2027年1月1日確認）。</p></>),
  basicsHeading: "くるみの木の性質",
  basicsIntro: <p>ノースカロライナ州立大学が、ペルシャグルミについて説明している性質です。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "根が深く伸びる", desc: "太い根がまっすぐ下へ伸びるため、植え替えはとても難しい木です。最初に場所を決めてから植えます。" },
    { title: "蒸し暑い気候は苦手", desc: "暑く湿度の高い地域ではよく育たないとされています。" },
    { title: "雄花と雌花がある", desc: "雄花は房になって垂れ、雌花が実になります。" },
    { title: "秋に実や殻が落ちる", desc: "落ちた実の片付けが必要です。" },
  ],
  stepsHeading: "収穫から保存までの手順",
  stepsIntro: <p>アイオワ州立大学が、近い仲間のクログルミについて説明している流れです。</p>,
  steps: [
    { title: "熟したかを確かめる", desc: "緑の皮が黄色みを帯び、親指で押すとへこむようになったら収穫できます。" },
    { title: "試しに数個割る", desc: "中身が詰まっていない年もあるため、集める前に確かめます。" },
    { title: "すぐに外側の皮を取る", desc: "皮の汁は手や服、コンクリートを染めます。ゴム手袋を着けて作業します。" },
    { title: "洗って選別する", desc: "水に浮くものは中身が入っていません。沈んだものを残します。" },
    { title: "2〜3週間乾かす", desc: "風通しのよい涼しい場所で、重ねすぎないように広げます。" },
    { title: "中身は冷凍する", desc: "油分が多く傷みやすいため、長く置く場合は冷凍庫に入れます。" },
  ],
  ngHeading: "くるみの木を育てるときに避けたいこと",
  ngs: [
    { title: "狭い庭に植えること", desc: "隣地や建物に枝が届くうえ、後から移すのも難しくなります。" },
    { title: "水がたまる場所に植えること", desc: "湿った土には耐えません。根腐れにも注意します。" },
    { title: "収穫した実を皮付きのまま置くこと", desc: "汁が中身まで染み、味が強くなります。" },
    { title: "車や白い舗装の上に枝を伸ばすこと", desc: "落ちた実の汁が染みになります。" },
  ],
  proHeading: "近くの植物が枯れるといわれる理由",
  proParas: [
    <p key="0">くるみの根は、ユグロンという物質を出します。ノースカロライナ州立大学は、<Hl>ツツジ、シャクナゲ、ブルーベリー、シャクヤク、トマト、ピーマン、ジャガイモなどに有害</Hl>と説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/juglans-regia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Juglans regia」</a>）。</p>,
    <p key="1">一方、アイオワ州立大学は、クログルミについて、<Hl>庭の土で一貫した影響を示した研究はほとんどない</Hl>としています。木の下の植物が弱る原因には、乾燥や日陰も考えられるためです。同大学は、木の下には日陰に強い植物を選び、乾く時期には水を与え、株元を木のチップで覆うよう勧めています（出典：<a href="https://yardandgarden.extension.iastate.edu/faq/what-plants-are-sensitive-juglone-produced-black-walnuts" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「What plants are sensitive to the juglone produced by black walnuts?」</a>）。</p>,
    <p key="2">2つの大学で見方が分かれているため、家庭菜園や上に挙げた植物は、<Hl>木から離して植える</Hl>のが無難です。実のなる落葉樹を比べるなら、<Link href="/kuri-sentei/" className={A}>栗の剪定</Link>も参考にしてください。大きくなりすぎた木の扱いは<Link href="/niwaki-bassai-kyoka/" className={A}>庭木の伐採と許可</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/juglans-regia/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Juglans regia」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-harvest-crack-and-store-black-walnuts" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Harvest, Crack, and Store Black Walnuts」</a>（英語。クログルミの収穫と保存）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/what-plants-are-sensitive-juglone-produced-black-walnuts" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「What plants are sensitive to the juglone produced by black walnuts?」</a>（英語。ユグロンと周りの植物）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったくるみの木の剪定や伐採を業者に相談する",
  ctaText: "木の高さと幹の太さ、建物や隣地までの距離を伝えます。高い位置の作業は落下の危険があるため、作業方法と処分費を含めた見積もりを比較してご検討ください。",
  faqHeading: "くるみの木の育て方でよくある質問",
  faqs: [
    { q: "くるみの木は何年で実がなりますか？", a: "ペルシャグルミは樹齢4〜6年で実がなり始め、15〜20年ごろからまとまった量が採れるとされています。" },
    { q: "くるみの木の剪定時期はいつですか？", a: "落葉樹全般の目安として、葉のない2〜3月が挙げられています。アイオワ州立大学は、葉が開ききった5月下旬〜6月中旬も切れる時期としています。" },
    { q: "くるみの木を庭に植えてはいけないのですか？", a: "高さも幅も12〜18mになるため、狭い庭には向きません。広さがあり、落ちた実を片付けられる場所なら植えられます。" },
    { q: "くるみの木の下に植物は植えられますか？", a: "日陰に強い植物なら育つ例があります。トマトやツツジなどは、木から離して植えるのが無難です。" },
    { q: "くるみの実はいつ収穫しますか？", a: "秋です。緑の皮が黄色みを帯び、親指で押してへこむようになったら収穫できます。" },
  ],
  related: [
    { href: "/kuri-sentei/", label: "栗の剪定", desc: "実のなる落葉高木" },
    { href: "/niwaki-bassai-kyoka/", label: "庭木の伐採と許可", desc: "大きくなりすぎた木の扱い" },
    { href: "/popo-sodatekata/", label: "ポポーの育て方", desc: "家庭で育てる果樹" },
    { href: "/plum-sodatekata/", label: "プラムの育て方", desc: "庭で育てやすい大きさの果樹" },
    { href: "/ichijiku-saibai/", label: "イチジクの栽培", desc: "小さく仕立てる果樹" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
