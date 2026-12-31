import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/privet-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "プリペットの剪定｜強く切るのは冬の終わり、刈り込みは年2回以上｜お庭のミカタ" },
  description: "プリペットの生垣を剪定する時期と回数を解説します。大きく切るのは冬の終わり、形を整える刈り込みは新芽が伸びた後と夏の年2回が目安です。下枝を枯らさない形、実とひこばえの扱いも説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "プリペットの剪定",
    description: "プリペットの生垣を刈り込む時期、回数、形の整え方を、米国の大学の資料をもとに整理した記事です。",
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
  slug: "privet-sentei",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "プリペットの剪定｜生垣を刈る時期と回数、下枝を残す形、実とひこばえの扱い",
  breadcrumbLabel: "プリペットの剪定",
  tagChips: ["プリペット", "生垣", "刈り込み", "モクセイ科", "ひこばえ"],
  ldHeadline: "プリペットの剪定｜生垣を刈る時期と回数、下枝を残す形、実とひこばえの扱い",
  ldDescription: "プリペットの生垣を刈り込む時期、回数、形の整え方を、米国の大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">プリペットの生垣は、大きく切るなら<Hl>冬の終わり</Hl>、形を整える刈り込みは<Hl>新芽が伸びた後と夏の年2回</Hl>が目安です。アイオワ州立大学は、プリペットを、四角く刈り込む生垣として管理できる数少ない落葉低木の一つに挙げています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">伸びるのが速く、形を保つには年に2〜4回、場合によってはそれ以上の刈り込みが必要です。<Hl>高さ90cmより低く保とうとすると、手入れの回数が増えます</Hl>（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-formal-hedges" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Formal Hedges」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "冬の終わりに大きく切り、5月頃と7月頃に刈り込みます。",
  conclusionBody: (<><p className="mt-4">作業ごとの時期をまとめました。</p>{table(["作業", "時期の目安", "ポイント"], [["大きく切り詰める", "2月下旬〜3月", "葉が出る前に行う"], ["1回目の刈り込み", "5月頃", "新芽が伸びそろった後"], ["2回目の刈り込み", "7月頃", "形が乱れたときに行う"], ["強い刈り込みを控える", "真夏より後", "遅く伸びた枝が冬までに固まりにくい"]])}<p className="text-xs mt-2 text-gray-600">出典：切り詰めは<a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-formal-hedges" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Formal Hedges」</a>、刈り込みは<a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>（いずれも2027年1月1日確認）。寒さの厳しいアイオワ州の時期のため、新芽の伸び方に合わせて調整します。</p></>),
  basicsHeading: "プリペットの性質",
  basicsIntro: <p>プリペットは、モクセイ科イボタノキ属の木の英語名です。複数の種類があり、ここではノースカロライナ州立大学が解説するシネンセ種（Ligustrum sinense）の性質を挙げます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さ2〜4.5mになる", desc: "剪定をしないと、幅も3m以上に広がります。" },
    { title: "常緑または半常緑", desc: "冬に葉がどのくらい残るかは、種類や環境によって変わります。" },
    { title: "斑入りや黄色い葉の品種がある", desc: "斑入りの品種は、元の種類より小さめです。" },
    { title: "ひこばえと種で増える", desc: "根元から芽を出して茂みになり、種も多くつけます。" },
  ],
  stepsHeading: "プリペットの生垣を刈り込む手順",
  stepsIntro: <p>新芽が伸びそろった頃の作業です。</p>,
  steps: [
    { title: "刈る高さを決める", desc: "ひもを水平に張り、仕上げの高さをそろえます。" },
    { title: "側面を下から上へ刈る", desc: "下を広く、上を狭くして、下の葉にも日が当たる形にします。" },
    { title: "上面を平らに刈る", desc: "張ったひもに合わせて刈ります。" },
    { title: "根元のひこばえを切る", desc: "生垣の幅からはみ出した芽を付け根で切ります。" },
    { title: "刈った枝葉を片付ける", desc: "葉と実には弱い毒性があるため、残さず集めます。" },
  ],
  ngHeading: "プリペットの剪定で避けたいこと",
  ngs: [
    { title: "上を広く下を狭く刈ること", desc: "下の枝に日が当たらず、裾の葉が減ります。" },
    { title: "真夏より後に強く刈ること", desc: "遅く伸びた枝が、寒くなるまでに固まりにくくなります。" },
    { title: "実をつけたままにすること", desc: "鳥が実を食べて種を運び、庭の外で芽を出す原因になります。" },
    { title: "狭い場所で低く保とうとすること", desc: "伸びる力が強いため、刈り込みの回数が増えます。" },
  ],
  proHeading: "花と実をどう扱うか、増えすぎを防ぐには",
  proParas: [
    <p key="0">シネンセ種は、晩春に小さな白い花を咲かせます。香りを不快に感じる人が多いとされています。<Hl>次の年の花は新しく伸びた枝につく</Hl>ため、剪定をしても花がなくなるわけではありません（出典：<a href="https://plants.ces.ncsu.edu/plants/ligustrum-sinense/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Ligustrum sinense」</a>）。花の後に刈り込むと、実の数を減らせます。</p>,
    <p key="1">米国の東部と南部では、シネンセ種が野外に広がって問題になっています。ノースカロライナ州立大学は<Hl>庭に植えることを勧めていません</Hl>（出典：<a href="https://plants.ces.ncsu.edu/plants/ligustrum-sinense/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Ligustrum sinense」</a>）。日本で植える場合も、林や川に近い庭では実を残さず、ひこばえを早めに切ります。</p>,
    <p key="2">害虫では、コナジラミやゾウムシ、カイガラムシの仲間が挙げられています。刈り込みのときに葉の裏と枝を見ておきます。冬も葉が多く残る常緑の生垣は、4月頃から刈り始めるのが目安です（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-formal-hedges" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Formal Hedges」</a>）。生垣の樹種を選び直したいときは、<Link href="/ikegaki-shurui/" className={A}>生垣に向く木の種類</Link>をご覧ください。日本の公的な資料では、プリペットの剪定を扱ったものを確認できませんでした。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-formal-hedges" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Formal Hedges」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/ligustrum-sinense/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Ligustrum sinense」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "伸びたプリペットの生垣の刈り込みを業者に相談する",
  ctaText: "生垣の長さと高さ、前に刈った時期を伝えます。年に何回の手入れが必要か、枝葉の処分を含むかを聞き、見積もりを比較してご検討ください。",
  faqHeading: "プリペットの剪定でよくある質問",
  faqs: [
    { q: "プリペットの剪定はいつですか？", a: "大きく切るのは冬の終わり、刈り込みは新芽が伸びそろった5月頃と、必要に応じて7月頃が目安です。" },
    { q: "プリペットは年に何回刈り込みますか？", a: "生垣の形を保つには、少なくとも年2回です。整った形を保つには4回以上になることもあります。" },
    { q: "プリペットの下枝がなくなりました。", a: "上が広いと下に日が当たりません。上を狭く、下を広く刈る形に直していきます。" },
    { q: "プリペットに毒はありますか？", a: "シネンセ種は葉と実に弱い毒性があり、腹痛や吐き気などを起こすことがあるとされています。" },
    { q: "プリペットを増やさないようにするには？", a: "花の後に刈り込んで実を減らし、根元から出る芽を早めに切ります。" },
  ],
  related: [
    { href: "/boxwood-sodatekata/", label: "ボックスウッドの育て方", desc: "浅い根の守り方と、刈り込みの時期" },
    { href: "/ikegaki-karikomi/", label: "生垣の刈り込みの基礎知識", desc: "時期・頻度・道具" },
    { href: "/ikegaki-shurui/", label: "生垣に向く木の種類", desc: "目的別の選び方" },
    { href: "/nezumimochi-sentei/", label: "ネズミモチの剪定", desc: "同じ仲間の常緑樹" },
    { href: "/ikegaki-shitaeda-kare/", label: "生垣の下枝が枯れるとき", desc: "原因と直し方" },
    { href: "/hikobae-dobukieda/", label: "ひこばえ・胴吹き枝の処理", desc: "根元から出る芽の扱い" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
