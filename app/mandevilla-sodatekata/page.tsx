import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/mandevilla-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "マンデビラの育て方｜春秋は日なたに置き、霜の前に切り戻して5℃以上で冬越し｜お庭のミカタ" },
  description: "マンデビラの育て方を解説します。春と秋は日の当たる場所に置き、土が乾いたらたっぷり水を与えます。霜が降りる前に20〜30cm切り戻して室内に入れる冬越しの手順、つるの誘引、出やすい害虫も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "マンデビラの育て方",
    description: "マンデビラの置き場所、水やり、つるの誘引と切り戻し、冬越しの手順を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "mandevilla-sodatekata",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "マンデビラの育て方｜置き場所と水やり、つるの誘引、霜の前の切り戻しと冬越し",
  breadcrumbLabel: "マンデビラの育て方",
  tagChips: ["マンデビラ", "つる性の花木", "鉢植え", "冬越し5℃", "切り戻し"],
  ldHeadline: "マンデビラの育て方｜置き場所と水やり、つるの誘引、霜の前の切り戻しと冬越し",
  ldDescription: "マンデビラの置き場所、水やり、つるの誘引と切り戻し、冬越しの手順を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">マンデビラは、<Hl>春と秋は一日中日の当たる場所</Hl>で育て、霜が降りる前に室内へ入れます。新潟県都市緑花センターは、冬越しの温度を5℃とし、霜の前に20〜30cm切り戻してから取り込むよう回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=622" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「マンデビラ」</a>、2026年12月30日確認）。</p>
    <p className="mb-4">熱帯に自生するつる植物で、寒さに弱い性質です。ノースカロライナ州立大学は、屋外で育てる場合も<Hl>鉢に植えて、霜の降りる地域では室内に移す</Hl>方法を案内しています（出典：<a href="https://plants.ces.ncsu.edu/plants/mandevilla/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Mandevilla」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "鉢植えで日に当て、霜の前に切り戻して室内へ移します。",
  conclusionBody: (<><p className="mt-4">季節ごとの置き場所と作業は次のとおりです。</p>{table(["季節", "置き場所", "作業"], [["春", "暖かくなってから屋外の日なた", "外に出す前に、伸びたつるを切る。支柱を立てる"], ["夏", "午後の強い日差しを避けた場所", "水を十分に与え、つるを支柱へ誘引する"], ["秋", "日なた。霜の前に室内へ", "20〜30cm切り戻してから取り込む"], ["冬", "南向きの室内。5℃を保つ", "水を控えて乾かし気味にする。葉は落ちる"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=622" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「マンデビラ」</a>のサンパラソル（マンデビラの品種群）の冬越しへの回答と、<a href="https://plants.ces.ncsu.edu/plants/mandevilla/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Mandevilla」</a>（いずれも2026年12月30日確認）。</p></>),
  basicsHeading: "マンデビラの性質",
  basicsIntro: <p>キョウチクトウ科の植物で、店で売られている株の多くは、複数の種を掛け合わせた園芸品種です。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "よく育つ温度は18〜21℃前後", desc: "ノースカロライナ州立大学は、華氏65〜70度で最もよく育つとしています。暖かくなる前に急いで外へ植える必要はありません。" },
    { title: "つるは支えが必要", desc: "つるを伸ばして育つため、支柱やトレリスに誘引します。つるが短く、低木のように育つ品種もあります。" },
    { title: "高さは0.9〜3m", desc: "種類や育て方で大きさが変わります。長いつるの先を摘むと、枝分かれして茂った形になります。" },
    { title: "切ると白い汁が出る", desc: "茎を切ると乳液のような汁が出ます。剪定のときは手袋を使い、汁が付いたら洗い流します。" },
  ],
  stepsHeading: "冬越しの手順",
  stepsIntro: <p>天気予報で霜の心配が出る前に、余裕をもって進めます。</p>,
  steps: [
    { title: "害虫を確かめる", desc: "葉の裏と新芽を見て、アブラムシなどが付いていれば取り除いてから室内に入れます。" },
    { title: "つるを20〜30cm切り戻す", desc: "支柱からつるを外し、伸びた部分を切って、取り込みやすい大きさにします。" },
    { title: "南向きの窓辺に置く", desc: "5℃を下回らない部屋を選びます。夜に冷える窓際からは離します。" },
    { title: "水を控える", desc: "土を乾かし気味に保ちます。葉が落ちても、そのまま春まで管理します。" },
    { title: "春に切ってから屋外へ戻す", desc: "外へ出す前につるを整理します。植え替えをする場合も、同じ時期につるを少し減らします。" },
  ],
  ngHeading: "株を弱らせやすい管理",
  ngs: [
    { title: "4月のうちに急いで外へ植えること", desc: "新潟県都市緑花センターは、温度が必要な植物なので外への植え付けは急がないよう回答しています。" },
    { title: "真夏の午後の強い日に当て続けること", desc: "春と秋は一日中日に当てますが、真夏の午後の強い光は避けます。" },
    { title: "冬も同じ量の水を与えること", desc: "冬は水を控えて乾かし気味にします。土が湿ったままの状態を避けてください。" },
    { title: "つるを放置すること", desc: "誘引しないつるは、ほかの植物にからみます。伸びるたびに支柱へ留めます。" },
  ],
  proHeading: "害虫への備えと、似た植物との見分け",
  proParas: [
    <p key="0">新潟県都市緑花センターは、マンデビラにはアブラムシが付きやすいと注意しています。ノースカロライナ州立大学は、ほかにハダニ、アザミウマ、コナジラミを挙げています。室内に取り込んだ後も、葉の裏をときどき確かめてください。葉がかすれたように白くなる症状は<Link href="/hadani-kujo/" className={A}>ハダニの駆除</Link>で説明しています。</p>,
    <p key="1">肥料は、ゆっくり効く種類を株元に施します（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=622" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「マンデビラ」</a>）。つるが長く伸びても花が少ないときは、まず日当たりを確かめ、つるの先を摘んで枝数を増やします。枝数を増やす方法は、ノースカロライナ州立大学が案内しているものです。</p>,
    <p key="2">同じように寒さに弱く、冬に取り込むつる性の花木に<Link href="/bougainvillea-sentei/" className={A}>ブーゲンビリア</Link>があります。ブーゲンビリアは枝にとげがあり、色づくのは花ではなく苞です。屋外で冬を越せるつる植物を探す場合は<Link href="/tsurusei-fence-katsuyo/" className={A}>つる性植物のフェンス活用</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=622" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「マンデビラ」</a>（4月中旬・5月上旬受付の回答）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/mandevilla/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Mandevilla」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "つる植物の誘引や庭の手入れを業者に相談する",
  ctaText: "フェンスやトレリスの大きさ、植えてある植物の種類、手入れの希望時期を伝えます。鉢植えの管理に対応しているかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "マンデビラの育て方でよくある質問",
  faqs: [
    { q: "マンデビラは屋外で冬越しできますか？", a: "霜の降りる地域では室内に入れます。新潟県都市緑花センターは冬越しの温度を5℃としています。" },
    { q: "冬に葉が全部落ちました。大丈夫ですか？", a: "冬に乾かし気味に管理すると葉は落ちます。水を控えて、春に暖かくなるまで待ちます。" },
    { q: "切り戻しはいつ行いますか？", a: "霜が降りる前の取り込み時に20〜30cm切り戻します。春に外へ出す前にも、伸びたつるを整理します。" },
    { q: "水やりの頻度はどのくらいですか？", a: "土が乾いたらたっぷり与えます。夏は水を多く必要とし、冬は控えます。" },
    { q: "サンパラソルはマンデビラと同じですか？", a: "サンパラソルはマンデビラの園芸品種のグループ名です。育て方の基本は同じです。" },
  ],
  related: [
    { href: "/santanka-sodatekata/", label: "サンタンカの育て方", desc: "酸性土と冬の温度" },
    { href: "/pentas-sodatekata/", label: "ペンタスの育て方", desc: "晩春の植え付けと冬越し" },
    { href: "/jasmine-sentei/", label: "ジャスミンの剪定", desc: "花後に切る理由と、伸びが悪いときの土の見直し" },
    { href: "/rurimatsuri-sentei/", label: "ルリマツリの剪定", desc: "冬の終わりの切り戻しと、かぶれを防ぐ手袋" },
    { href: "/nobotan-sodatekata/", label: "ノボタンの育て方", desc: "冬越しの温度と春の切り戻し" },
    { href: "/bougainvillea-sentei/", label: "ブーゲンビリアの剪定", desc: "花後の切り戻しと冬の水やり" },
    { href: "/hibiscus-sentei/", label: "ハイビスカスの剪定", desc: "室内に取り込むときの切り詰め方" },
    { href: "/tsurusei-fence-katsuyo/", label: "つる性植物のフェンス活用", desc: "選び方と誘引の基本" },
    { href: "/kanyo-shokubutsu-soto/", label: "観葉植物を屋外に出すときの注意", desc: "葉焼けと取り込みの判断" },
    { href: "/hadani-kujo/", label: "ハダニの駆除", desc: "葉の裏に付く害虫の対処" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
