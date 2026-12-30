import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/pyracantha-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ピラカンサの剪定｜花と実は前年の枝。花後の強い剪定を避けて実を残す｜お庭のミカタ" },
  description: "ピラカンサ（トキワサンザシなど）の剪定を解説します。花は前年に伸びた枝につき、花の直後に強く切ると実が減ります。実を残す切り方、鋭いトゲへの備え、環境省の外来種リストでの区分と、鳥が種を運んで広がることへの注意を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ピラカンサの剪定",
    description: "ピラカンサの花と実がつく枝、実を残す剪定、トゲへの備え、野外への広がりを防ぐ注意を、環境省と大学の資料をもとに整理した記事です。",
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
  slug: "pyracantha-sentei",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "ピラカンサの剪定｜実を残す切り方と大きさの抑え方、トゲと広がりへの注意",
  breadcrumbLabel: "ピラカンサの剪定",
  tagChips: ["ピラカンサ", "トキワサンザシ", "トゲ", "生垣", "防除検討外来種"],
  ldHeadline: "ピラカンサの剪定｜実を残す切り方と大きさの抑え方、トゲと広がりへの注意",
  ldDescription: "ピラカンサの花と実がつく枝、実を残す剪定、トゲへの備え、野外への広がりを防ぐ注意を、環境省と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ピラカンサの花と実は、<Hl>前の年に伸びた枝</Hl>につきます。ノースカロライナ州立大学は、花の直後に強く切ると実のつき方に影響するとしています（出典：<a href="https://plants.ces.ncsu.edu/plants/pyracantha-coccinea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pyracantha coccinea」</a>、2026年12月30日確認）。実を楽しむ木では、花後は飛び出した枝を選んで切る程度にとどめます。</p>
    <p className="mb-4">環境省の外来種リスト第2版（2026年9月11日）は、ピラカンサ属を<Hl>防除検討外来種</Hl>に区分しています。鳥が種を運び、河原の植物へ影響することが心配されているためです（出典：<a href="https://www.env.go.jp/nature/intro/2outline/list/list_plants.xlsx" className={A} target="_blank" rel="noopener noreferrer">環境省 外来種リスト第2版＜植物＞（Excel）</a>、同日確認）。川の近くなど、野外へ広がりやすい場所では植えることを控えます。</p>
  </>),
  conclusionTitle: "実を残すなら軽く間引き、大きさを優先するなら実が減ることを見込んで切ります。",
  conclusionBody: (<><p className="mt-4">何を優先するかで、切り方が変わります。</p>{table(["優先すること", "切り方", "実への影響"], [["秋の実", "花後は、長く飛び出した枝だけを切る", "残した枝に実がつく"], ["大きさを抑える", "花後に枝を切り戻す", "その年の実が減る"], ["野外への広がりを防ぐ", "実が鳥に食べられる前に、実のついた枝を切る", "実を楽しめる期間は短くなる"], ["生垣の形を保つ", "面から出た枝を刈りそろえる", "刈った部分の花と実がなくなる"]])}<p className="text-xs mt-2 text-gray-600">出典：花と実がつく枝、花後の強い剪定の影響、刈り込みができることは<a href="https://plants.ces.ncsu.edu/plants/pyracantha-coccinea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pyracantha coccinea」</a>、鳥による種の散布は<a href="https://www.env.go.jp/nature/intro/2outline/list/list_plants.xlsx" className={A} target="_blank" rel="noopener noreferrer">環境省 外来種リスト第2版＜植物＞（Excel）</a>（いずれも2026年12月30日確認）。優先することごとの切り分けは、これらをもとに当サイトがまとめたものです。</p></>),
  basicsHeading: "ピラカンサの性質",
  basicsIntro: <p>バラ科の常緑低木で、日本ではトキワサンザシ、タチバナモドキ、ヒマラヤトキワサンザシなどをまとめてピラカンサと呼びます。日本へは明治時代から昭和初期に渡来しました。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さは2〜6m", desc: "環境省のリストの数値です。成長が早く、伸びすぎやすいため、定期的な剪定が必要とされています。" },
    { title: "鋭いトゲがある", desc: "トゲは長さ2.5cm未満ですが、手に刺さります。人やペットがよく通る場所には向きません。" },
    { title: "鳥が実を好む", desc: "秋に赤や橙の実が熟し、冬まで残ることもあります。鳥が食べて種を運びます。" },
    { title: "芽を出す力が強い", desc: "環境省のリストは、萌芽（枝や株から新しく出る芽）で急速に広がるとしています。撤去するときは、切った後の芽にも注意します。" },
  ],
  stepsHeading: "トゲに備えて剪定する手順",
  stepsIntro: <p>枝が込み合う前に、毎年少しずつ切ると作業が楽になります。</p>,
  steps: [
    { title: "厚手の手袋・長袖・保護めがねを着用する", desc: "枝が跳ね返って顔に当たることがあります。" },
    { title: "切る枝を外側から見て決める", desc: "花や実のついた枝を確かめ、長く飛び出した枝を選びます。" },
    { title: "飛び出した枝を切る", desc: "通路や隣の敷地へ伸びた枝を先に片付けます。" },
    { title: "込み合った枝を間引く", desc: "枝を引き抜くときは、周りのトゲに引っかからないようゆっくり動かします。" },
    { title: "枝と実を残さず集める", desc: "厚手の袋か箱に入れます。トゲが袋を破ることがあるため、処分の方法は市区町村の案内に従います。" },
  ],
  ngHeading: "ピラカンサで避けたいこと",
  ngs: [
    { title: "花の直後に全体を強く刈り込むこと", desc: "花のついた枝がなくなり、秋の実が減ります。" },
    { title: "河原や草地の近くに植えること", desc: "環境省は、河川などへ侵入するおそれのある場所では、利用を控えるなどの配慮が必要としています。" },
    { title: "通路や子どもの遊び場の脇に植えること", desc: "トゲによるけがのおそれがあります。すでにある木は、通路側の枝を短く保ちます。" },
    { title: "大きくなった木を移植しようとすること", desc: "移植の難しい木とされています。植える前に場所を決めます。" },
  ],
  proHeading: "剪定の時期の考え方と、外来種としての扱い",
  proParas: [
    <p key="0">日本でのピラカンサの剪定適期を直接示す公的資料は、今回の確認では利用できませんでした。参考として、大和市の園芸相談は、庭木全般の剪定を<Hl>6月と10月</Hl>とし、花の咲く木の10月の剪定は、軽く徒長枝を除くだけにするよう回答しています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号103の回答）。ピラカンサの花は晩春から初夏に咲くため、6月頃に花の終わりを見て、実を残す枝を選びながら切る方法が合います。</p>,
    <p key="1">防除検討外来種は、国内に定着しているものの、防除推進外来種ほどの被害ではないとされる区分です。地域や被害の状況に応じて防除を行う対象とされています（出典：<a href="https://www.env.go.jp/nature/intro/2outline/list/gaiyou_v2.pdf" className={A} target="_blank" rel="noopener noreferrer">環境省 外来種リスト第2版の概要（PDF）</a>）。<Hl>庭のピラカンサをすべて切るよう求めるものではありません</Hl>が、実をつけたまま放置すると、鳥が種を運びます。実を減らしたいときは、熟す前に枝先を切ります。</p>,
    <p key="2">病気では、黒星病・火傷病など、害虫ではアブラムシ・グンバイムシ・カイガラムシが挙げられています（出典：<a href="https://plants.ces.ncsu.edu/plants/pyracantha-coccinea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pyracantha coccinea」</a>。米国の資料）。冬に防犯や目隠しを兼ねて残すときも、道路側へはみ出したトゲのある枝は切っておきます。トゲのある生垣では、<Link href="/hiiragi-sentei/" className={A}>ヒイラギの剪定</Link>も参考になります。大きな木を下げるときは<Link href="/niwaki-hikuku-suru/" className={A}>庭木を低くする方法</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/pyracantha-coccinea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pyracantha coccinea」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://www.env.go.jp/nature/intro/2outline/list/list_plants.xlsx" className={A} target="_blank" rel="noopener noreferrer">環境省 外来種リスト第2版＜植物＞（Excel）</a>（2026年9月11日版）</li>
        <li><a href="https://www.env.go.jp/nature/intro/2outline/list/gaiyou_v2.pdf" className={A} target="_blank" rel="noopener noreferrer">環境省 外来種リスト第2版の概要（PDF）</a></li>
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号103（ハナズオウの相談での、庭木全般についての回答）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=544" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ピラカンサ」</a>（6月上旬受付。トゲのある木の名前の回答）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "トゲのあるピラカンサの剪定を業者に相談する",
  ctaText: "木の高さと幅、トゲがあること、実を残したいかどうかを伝えます。枝の処分費と、撤去する場合の根の扱いを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "ピラカンサの剪定でよくある質問",
  faqs: [
    { q: "ピラカンサの剪定時期はいつですか？", a: "花の終わりを見て切る方法があります。大和市は庭木全般の剪定を6月と10月としています。花の直後に強く切ると実が減ります。" },
    { q: "実がならないのはなぜですか？", a: "前の年に伸びた枝を切り落としていることが考えられます。花と実はその枝につくため、切る量を減らします。" },
    { q: "庭のピラカンサは切らなければいけませんか？", a: "環境省の区分は防除検討外来種で、庭の木をすべて切るよう求めるものではありません。河川などへ広がるおそれのある場所では、利用を控えるなどの配慮が必要とされています。" },
    { q: "生垣にできますか？", a: "できます。トゲがあるため、人の通る側の枝は短く保ちます。" },
    { q: "トゲのない品種はありますか？", a: "ノースカロライナ州立大学の資料には、高さ90cmほどでトゲのない「タイニー・ティム」が載っています。" },
  ],
  related: [
    { href: "/ikegaki-karikomi/", label: "生垣の刈り込み", desc: "時期・頻度と道具の使い方" },
    { href: "/hiiragi-sentei/", label: "ヒイラギの剪定", desc: "強く切らずに形を保つ方法" },
    { href: "/sanzashi-sodatekata/", label: "サンザシの育て方", desc: "花の咲く短い枝の増やし方" },
    { href: "/niwaki-hikuku-suru/", label: "庭木を低くする方法", desc: "芯止めと切り下げの限界" },
    { href: "/senteieda-shobun/", label: "剪定枝の処分方法", desc: "自治体ごみ・持ち込み・業者回収" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
