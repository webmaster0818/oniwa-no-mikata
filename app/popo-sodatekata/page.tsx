import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/popo-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ポポーの育て方｜実をつけるには違う品種を2本。受粉の手伝いと収穫時の注意｜お庭のミカタ" },
  description: "ポポー（ポーポー）の育て方を解説します。自分の花粉では実がつかないため、違う品種を2本以上植えます。日当たりと土、花粉を保管して行う人工授粉、摘果、根から出る芽の処理、葉や種の毒性への注意を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ポポーの育て方",
    description: "ポポーの植える場所、2本植える理由、人工授粉と摘果、ひこばえの処理、毒性への注意を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "popo-sodatekata",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "ポポーの育て方｜植える場所と品種の組み合わせ、受粉と収穫、毒性への注意",
  breadcrumbLabel: "ポポーの育て方",
  tagChips: ["ポポー", "ポーポー", "落葉樹", "人工授粉", "家庭果樹"],
  ldHeadline: "ポポーの育て方｜植える場所と品種の組み合わせ、受粉と収穫、毒性への注意",
  ldDescription: "ポポーの植える場所、2本植える理由、人工授粉と摘果、ひこばえの処理、毒性への注意を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ポポーに実をならせるには、<Hl>違う品種を2本以上植えます</Hl>。1つの花にめしべとおしべがありますが、自分の花粉では実がつきません（出典：<a href="https://plants.ces.ncsu.edu/plants/asimina-triloba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Asimina triloba」</a>、2026年12月30日確認）。</p>
    <p className="mb-4">花が咲いても小さいうちに実が落ちるときは、受粉の失敗が考えられます。新潟県都市緑花センターは、<Hl>早く咲いた花の花粉を取っておき、遅く咲いた花に付ける</Hl>方法を回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=603" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ポポー」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "日当たりと水はけのよい場所に、違う品種を2本植えます。",
  conclusionBody: (<><p className="mt-4">植える前に、次の条件を確かめます。</p>{table(["項目", "目安", "理由"], [["本数", "違う品種を2本以上", "互いに花粉を出し合う相手が必要"], ["日当たり", "日なた。半日陰でも育つ", "実は日なたで最も多くなる"], ["土", "水はけがよく、湿り気を保つ弱い酸性の土", "水がたまり続ける場所には向かない"], ["広さ", "高さ・幅とも4.5〜9m", "2本分の場所を見込む"]])}<p className="text-xs mt-2 text-gray-600">出典：本数は<a href="https://plants.ces.ncsu.edu/plants/asimina-triloba-sunflower/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Asimina triloba 'Sunflower'」</a>、日当たり・土・大きさは<a href="https://plants.ces.ncsu.edu/plants/asimina-triloba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Asimina triloba」</a>（いずれも2026年12月30日確認）。原文の15〜30フィートをmに直しています。</p></>),
  basicsHeading: "ポポーの性質",
  basicsIntro: <p>北アメリカ東部の森に自生する、バンレイシ科の落葉樹です。根付いた後は、手入れの少ない果樹とされています。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "花は葉より先に咲く", desc: "春の早い時期に、紫がかった茶色の花が咲きます。花びらは6枚です。" },
    { title: "めしべが先に熟す", desc: "新潟県都市緑花センターによると、花粉が出る頃には、同じ花のめしべは受粉する力を失っています。" },
    { title: "花の匂いでハエや甲虫を呼ぶ", desc: "花には不快な匂いがあり、ハエや甲虫が花粉を運びます。玄関や窓のすぐそばは避けます。" },
    { title: "実は夏の終わりから初秋", desc: "長さ6〜15cmほどの実が熟し、果肉はカスタードのような舌ざわりです。" },
  ],
  stepsHeading: "植え付けから収穫までの流れ",
  stepsIntro: <p>受粉の相手を先に決めておくと、実がならない失敗を減らせます。</p>,
  steps: [
    { title: "品種の違う苗を2本選ぶ", desc: "苗の札で品種名を確かめます。同じ品種どうしは、受粉の相手になりません。" },
    { title: "水はけのよい場所に植える", desc: "水がたまる場所を避けます。湿り気を保てる、日の当たる所が向きます。" },
    { title: "早く咲いた花から花粉を取る", desc: "花粉を保管し、遅れて咲いた花のめしべに付けます。" },
    { title: "実の数を減らす", desc: "固まってついた実は、1か所に1個を残します。実が大きくなり、種に対する果肉の割合も増えます。" },
    { title: "手袋をして収穫する", desc: "実に触れて皮膚がかぶれることがあります。熟した実を選びます。" },
  ],
  ngHeading: "ポポーで避けたいこと",
  ngs: [
    { title: "1本だけ植えて実を待つこと", desc: "自分の花粉では実がつきません。近くに違う品種がなければ、花が咲いても落ちてしまいます。" },
    { title: "水がたまる場所に植えること", desc: "一時的に湿る程度なら耐えますが、いつも湿っている土は好みません。" },
    { title: "熟していない実や種を食べること", desc: "種と未熟な実は、胃や腸の痛みの原因になることがあります。葉と茎も食べません。" },
    { title: "根から出た芽を放っておくこと", desc: "株のまわりに芽が増えて広がることがあります。早めに付け根から切ります。" },
  ],
  proHeading: "毒性への注意と、根から出る芽の処理",
  proParas: [
    <p key="0">ノースカロライナ州立大学は、ポポーの毒性を「低い」に分類しています。毒の成分を含むのは実・葉・種・茎です。<Hl>実の皮と種は食べません</Hl>。熟した果肉でも、人によっては胃の不調や皮膚のかぶれが出るため、初めて食べるときは少量にとどめます（出典：<a href="https://plants.ces.ncsu.edu/plants/asimina-triloba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Asimina triloba」</a>）。体調が悪くなったときは、食べたものを伝えて医療機関に相談してください。</p>,
    <p key="1">ポポーは、根から芽を出すことがあります。アイオワ州立大学は、果樹などの根元から出る芽を、長さ15〜30cmになる前に、土を少しよけて付け根で切るよう案内しています。切り残すと、そこから何本も芽が出ます。芽に除草剤を使うと、親の木まで傷めるおそれがあります（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/managing-suckers-fruit-ornamental-and-shade-trees" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Managing Suckers on Fruit, Ornamental, and Shade Trees」</a>）。くわしくは<Link href="/hikobae-dobukieda/" className={A}>ひこばえと胴吹き枝</Link>で説明しています。</p>,
    <p key="2">品種によって熟す時期が違います。ノースカロライナ州立大学の資料では、「NC-1」は早生、「サンフラワー」は遅い時期の品種です（出典：<a href="https://plants.ces.ncsu.edu/plants/asimina-triloba-nc-1/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Asimina triloba 'NC-1'」</a>、<a href="https://plants.ces.ncsu.edu/plants/asimina-triloba-sunflower/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Asimina triloba 'Sunflower'」</a>）。受粉には花の時期が重なる必要があるため、組み合わせは購入先で確かめてください。ほかの実のなる木は<Link href="/kaju-niwaki-teire/" className={A}>庭の果樹の手入れの基本</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/asimina-triloba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Asimina triloba」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/asimina-triloba-sunflower/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Asimina triloba 'Sunflower'」</a>（英語）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/asimina-triloba-nc-1/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Asimina triloba 'NC-1'」</a>（英語）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/managing-suckers-fruit-ornamental-and-shade-trees" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Managing Suckers on Fruit, Ornamental, and Shade Trees」</a>（英語・2022年10月更新）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=603" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ポポー」</a>（9月中旬受付の回答）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "果樹の植え付けや手入れを業者に相談する",
  ctaText: "植えたい本数、庭の広さ、日当たりと水はけを伝えます。広がった株の整理では、根から出た芽の処理まで含まれるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "ポポーの育て方でよくある質問",
  faqs: [
    { q: "ポポーは1本でも実がなりますか？", a: "自分の花粉では実がつきません。違う品種を2本以上植えます。" },
    { q: "実が小さいうちに落ちるのはなぜですか？", a: "受粉がうまくいかなかったことが考えられます。早く咲いた花の花粉を取っておき、遅く咲いた花に付けます。" },
    { q: "日陰でも育ちますか？", a: "育ちますが、実は日なたで最も多くなります。" },
    { q: "どのくらい大きくなりますか？", a: "ノースカロライナ州立大学の資料では、高さ・幅とも4.5〜9mほどです。" },
    { q: "種や皮は食べられますか？", a: "食べません。胃や腸の痛みの原因になることがあります。葉と茎も同じです。" },
  ],
  related: [
    { href: "/jaboticaba-sodatekata/", label: "ジャボチカバの育て方", desc: "鉢植えの冬越しと、実がなるまでの年数" },
    { href: "/kurumi-sodatekata/", label: "くるみの木の育て方", desc: "必要な広さと、収穫までの年数" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/hikobae-dobukieda/", label: "ひこばえと胴吹き枝", desc: "根元から出る芽の処理" },
    { href: "/plum-sodatekata/", label: "プラムの育て方", desc: "受粉の相手が必要な果樹" },
    { href: "/biwa-sodatekata/", label: "びわの育て方", desc: "植える場所と年間の作業" },
    { href: "/kiwi-sentei/", label: "キウイの剪定", desc: "2本植える果樹の冬の切り方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
