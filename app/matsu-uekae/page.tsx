import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/matsu-uekae/";
const A = "text-[#2D7F3E] underline";
const NAE = "https://www.rinya.maff.go.jp/kinki/kyoto/information/kotomatu/pdf/200310uekaetejun.pdf";
const SYU = "https://www.rinya.maff.go.jp/j/kanbatu/syubyou/attach/pdf/syubyou-59.pdf";
const NMATSU = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=612";
const NGOYO = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=248";

export const metadata: Metadata = {
  title: { absolute: "松の植え替え時期は2〜3月｜鉢の苗は3月中、庭の松は根回しして1年後に。用土と植え方の手順｜お庭のミカタ" },
  description: "松の植え替えの時期と手順を、鉢植えの苗と庭植えの松に分けて解説します。赤玉土と黒土を使う用土、深い鉢を選ぶ理由、植え替え後の水やりと肥料、葉が赤いときに植え替えを急がない理由も公的資料をもとにまとめました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "松の植え替え",
    description: "松の植え替えの時期・用土・手順と、庭の松を移すときの根回し、植え替え後の管理を公的資料をもとに解説した記事です。",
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
  slug: "matsu-uekae",
  published: "2026-12-25",
  updatedLabel: "2026年12月25日",
  h1: "松の植え替え｜時期は2〜3月、用土と鉢の選び方、植え替え後の育て方",
  breadcrumbLabel: "松の植え替え",
  tagChips: ["松", "植え替え", "黒松", "五葉松", "根回し"],
  ldHeadline: "松の植え替え｜時期は2〜3月、用土と鉢の選び方、植え替え後の育て方",
  ldDescription: "松の植え替えの時期・用土・手順と、庭の松を移すときの根回し、植え替え後の管理を公的資料をもとに解説した記事です。",
  lead: (<>
    <p className="mb-4">松の植え替えは、<Hl>新芽が伸び始める前の2〜3月</Hl>に行います。林野庁の近畿中国森林管理局は、鉢で育てる松の苗の植え替えを「3月中」とし、早い時期に行うほど後の成長がよくなると案内しています（出典：<a href={NAE} className={A} target="_blank" rel="noopener noreferrer">林野庁 近畿中国森林管理局「抵抗性マツの苗の植え替え手順」</a>、2026年12月25日確認）。</p>
    <p className="mb-4">庭に植えた黒松を動かす場合も、時期は2〜3月です。新潟県都市緑花センターは、時間に余裕があれば、先に根回しをして1年後に移すよう回答しています（出典：<a href={NMATSU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「マツ」</a>、2026年12月25日確認）。</p>
  </>),
  conclusionTitle: "鉢の苗は3月中に深い鉢へ、庭の松は2〜3月に移します。植え替えは毎年行う作業ではありません。",
  conclusionBody: (<><p className="mt-4">鉢の苗と庭の松では、準備が異なります。</p>{table(["項目", "鉢植えの松（苗）", "庭植えの松"], [["時期", "3月中。早いほうが後の成長がよい", "2〜3月（クロマツ）"], ["前もって行うこと", "深さのある鉢と用土の準備", "余裕があれば根回しをし、1年後に移す"], ["用土", "赤玉土の細粒と黒土を半々。鉢底に赤玉土の大粒・中粒", "水はけがよい場所を選ぶ"], ["植え方", "根が曲がらないように入れ、土を手で締め固める", "根を乾かさず、自然に下へ伸ばして植える"], ["植え替え後の肥料", "原則として不要", "根が落ち着くまで控える"]])}<p className="text-xs mt-2 text-gray-600">鉢植えの列は<a href={NAE} className={A} target="_blank" rel="noopener noreferrer">近畿中国森林管理局の手順書</a>、庭植えの列は<a href={NMATSU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センターの回答</a>（時期と根回し）と<a href={SYU} className={A} target="_blank" rel="noopener noreferrer">林野庁サイト掲載の育苗の資料</a>167ページ・182〜183ページ（場所と植え方）をもとに、当サイトで整理しました（2026年12月25日確認）。育苗の資料は、山に植える苗を畑で育てる場合の解説です。庭植えの肥料の欄は当サイトの目安です。</p></>),
  basicsHeading: "松の根の性質と、植え替えで守りたいこと",
  basicsIntro: <p>松の植え替えの要点は、根の伸び方から理解できます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "太い根がまっすぐ下へ伸びる", desc: "松の苗は、太く長い主根を地中深くへ伸ばします。近畿中国森林管理局は、根が十分に張れるよう、深さのある鉢を選ぶよう勧めています。浅い鉢は、根が底で曲がりやすくなります。" },
    { title: "黒松は新しい根を出す力が弱い", desc: "林野庁サイト掲載の資料は、クロマツを「発根性に乏しい」木としています。根を大きく切ると回復に時間がかかると考え、細い根をできるだけ残して作業します。" },
    { title: "水はけのよい弱酸性の土を好む", desc: "同じ資料では、アカマツの苗に合う土のpHは4.8〜5.6です。水がたまる土地は、苗を育てる場所として避けるべきとされています。石灰をまいて土を中和する必要はありません。" },
    { title: "植え替えは木の負担になる", desc: "近畿中国森林管理局は、植え替えが樹木にとって大きなストレスになるため、苗の植え替えは一度だけとし、翌年は行わないと説明しています。" },
  ],
  stepsHeading: "鉢植えの松を植え替える手順",
  stepsIntro: <p>近畿中国森林管理局が、松の苗を育てる人に向けて示した手順です。</p>,
  steps: [
    { title: "鉢底ネットと赤玉土を敷く", desc: "鉢底ネットを敷き、赤玉土の大粒、中粒の順に重ねます。" },
    { title: "赤玉土の細粒と黒土を半々で混ぜる", desc: "混ぜた土を、鉢底から3分の1くらいの高さまで入れます。" },
    { title: "根が曲がらないように苗を入れる", desc: "掘り出した苗を鉢に入れ、根が折れ曲がっていないことを確認します。1つの鉢に植える苗は、1本か2本までです。" },
    { title: "横から土を流し入れて締め固める", desc: "苗を支えたまま、混ぜた土をスコップで横から入れます。土がいっぱいになったら、手で締め固めます。" },
    { title: "水をそっと与え、日当たりに置く", desc: "ジョウロで静かに水を与えます。その後は日当たりのよい場所に置き、土が完全に乾く前に水を与えます。" },
  ],
  ngHeading: "松の植え替えで避けたいこと",
  ngs: [
    { title: "葉が赤いという理由だけで植え替えること", desc: "新潟県都市緑花センターには、葉が赤くなった五葉松を植え替えたところ、さらに赤くなったという相談が寄せられています。同センターは赤斑葉枯病の可能性を説明しました。植え替えの前に、葉の斑点や虫を確認します。" },
    { title: "植え替えた後に水と肥料を増やすこと", desc: "近畿中国森林管理局は、水のやりすぎ、日光不足、肥料の与えすぎに注意するよう案内しています。水のやりすぎは根腐れの原因になります。" },
    { title: "根を乾かしたまま置くこと", desc: "掘り上げた根は乾燥に弱いため、鉢と土を先に準備します。すぐに植えられない場合は、根に土をかけて乾燥を防ぎます。" },
  ],
  proHeading: "庭の松を移す場合と、業者に相談する目安",
  proParas: [
    <p key="0">庭の松を2〜3月に移すなら、前の年のうちに根回しを済ませておくと余裕があります。五葉松を9月に移したいという6月下旬の相談では、残り時間が短く根回しの効果があまり見込めないため、不要と思われると回答されています（出典：<a href={NGOYO} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ゴヨウマツ」</a>、2026年12月25日確認）。根回しの考え方は<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植の基礎知識</Link>で解説しています。</p>,
    <p key="1">人の背丈を超える松や、長年手入れしてきた仕立ての松は、根鉢が重く、失敗したときに元へ戻せません。根回しの段階から業者に相談してください。葉の変色がある場合は、先に<Link href="/matsu-ha-chairo/" className={A}>松の葉が茶色くなる原因</Link>で症状を確認します。肥料の考え方は<Link href="/matsu-hiryo/" className={A}>松の肥料</Link>にまとめています。</p>,

    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月25日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NAE} className={A} target="_blank" rel="noopener noreferrer">林野庁 近畿中国森林管理局「抵抗性マツの苗の植え替え手順」（PDF）</a></li>
        <li><a href={SYU} className={A} target="_blank" rel="noopener noreferrer">林野庁サイト掲載「第3部 林業種苗の生産技術」（PDF）153・167・169・182〜183ページ</a></li>
        <li><a href={NMATSU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「マツ」</a></li>
        <li><a href={NGOYO} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ゴヨウマツ」</a></li>

      </ul>
    </div>,
  ],
  ctaHeading: "庭の松の移植を業者に相談する",
  ctaText: "松の高さと幹の太さ、移す場所、希望の時期を伝え、根回しから移植までの見積もりを比較してご検討ください。",
  faqHeading: "松の植え替えでよくある質問",
  faqs: [
    { q: "松の植え替えは何月がよいですか？", a: "2〜3月です。鉢の苗は3月中のなるべく早い時期、庭の黒松は2〜3月が適期とされています。寒さの厳しい地域では、土が凍らない時期を選んでください。" },
    { q: "黒松の植え替えに使う土は何ですか？", a: "近畿中国森林管理局の手順では、赤玉土の細粒と黒土を半々に混ぜます。鉢底には、赤玉土の大粒と中粒を敷きます。" },
    { q: "松は毎年植え替えたほうがよいですか？", a: "毎年は行いません。近畿中国森林管理局は、苗の植え替えの後、約2年間はそのまま育てるとしています。仕立てた盆栽の植え替え間隔は、今回確認した資料には記載がありませんでした。" },
    { q: "植え替えた松に肥料は必要ですか？", a: "原則として不要です。松はやせた土地を好むため、与えすぎに注意します。" },
  ],
  related: [
    { href: "/nemawashi-yarikata/", label: "根回しのやり方", desc: "時期と環状はく皮の手順" },
    { href: "/matsu-hiryo/", label: "松の肥料", desc: "不要とされる理由と例外" },
    { href: "/matsu-ha-chairo/", label: "松の葉が茶色くなる原因", desc: "症状の表と対処" },
    { href: "/matsu-teire/", label: "松の手入れの基礎知識", desc: "みどり摘み・もみあげ" },
    { href: "/hachiue-uekae-jiki/", label: "鉢植えの植え替え時期", desc: "庭木14種類の早見表" },
    { href: "/niwaki-ishoku/", label: "庭木の植え替え・移植の基礎知識", desc: "根回しと移植できる条件" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
