import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/bara-hiryo/";
const A = "text-[#2D7F3E] underline";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515";
const SOIL = "https://www.maff.go.jp/j/seisan/kankyo/hozen_type/h_sehi_kizyun/pdf/tuti24.pdf";
const GREEN = "https://www.maff.go.jp/j/seisan/kaki/flower/attach/pdf/f_japanflower-47.pdf";

export const metadata: Metadata = {
  title: { absolute: "バラの肥料と土｜堆肥は冬の休眠期に株のまわりへ。土はpH5.5〜6.5、根が張る深さを確保する｜お庭のミカタ" },
  description: "バラに肥料を与える時期と種類、鉢植えの追肥、与えすぎたときの症状、庭の土のpHと深さの目安を、新潟県都市緑花センターの回答と花の土づくり資料をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "バラの肥料と土",
    description: "バラの肥料の時期と種類、与えすぎの症状、土のpHと深さの目安を、公的機関のウェブサイトに掲載された資料をもとに整理した記事です。",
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
  slug: "bara-hiryo",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "バラの肥料と土｜冬の元肥・生育中の追肥と、pH・土の深さの目安",
  breadcrumbLabel: "バラの肥料と土",
  tagChips: ["バラ", "肥料", "元肥", "用土", "土づくり"],
  ldHeadline: "バラの肥料と土｜冬の元肥・生育中の追肥と、pH・土の深さの目安",
  ldDescription: "バラの肥料の時期と種類、与えすぎの症状、土のpHと深さの目安を、公的機関のウェブサイトに掲載された資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">バラの肥料は、<Hl>冬の休眠期に堆肥などの有機質と化成肥料を合わせて施す</Hl>ことが基本です。新潟県都市緑花センターは、剪定を済ませた頃に株のまわりを掘って与え、生育中は株の様子を見ながら追加するよう回答しています（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A「バラ」</a>、2026年12月23日確認）。</p>
    <p className="mb-4">土は、切り花生産者向けの資料で<Hl>pH5.5〜6.5</Hl>、根が張る深さは<Hl>80〜100cm</Hl>が基準とされています（出典：<a href={SOIL} className={A} target="_blank" rel="noopener noreferrer">「各作物の土づくり 花き」</a>、農林水産省ウェブサイト掲載、2026年12月23日確認）。家庭の庭でこの深さをすべて改良する必要はありませんが、下の土が固い場所や水がたまる場所は、肥料より先に見直します。</p>
  </>),
  conclusionTitle: "肥料は「いつ・どこで育てているか」で種類を選びます。",
  conclusionBody: (<><p className="mt-4">庭植えと鉢植えに分けて、時期と肥料の種類を整理しました。</p><>{table(["育て方・時期", "肥料", "与え方"], [["庭植え・冬の休眠期", "堆肥などの有機質＋化成肥料", "剪定の後、株のまわりを掘って入れる"], ["庭植え・生育中", "様子を見て追加", "葉色や枝の伸びを確かめてから与える"], ["鉢植え・植え替え時", "緩効性の粒状肥料", "新しい土に混ぜる"], ["鉢植え・雨の当たる場所", "固形肥料（春と秋）", "土の上に置くか、浅く埋める"], ["鉢植え・雨の当たらないベランダ", "液体肥料（週1回程度）", "決められた倍率に薄め、水やりのときに与える"]])}<p className="text-xs mt-2 text-gray-600">出典：上の3行は<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A「バラ」</a>、下の2行は鉢植え植物全般を扱う<a href={GREEN} className={A} target="_blank" rel="noopener noreferrer">「屋内緑化マニュアル」</a>（いずれも2026年12月23日確認）。</p></></>),
  basicsHeading: "バラに向く土の条件",
  basicsIntro: (<><p><a href={SOIL} className={A} target="_blank" rel="noopener noreferrer">「各作物の土づくり 花き」</a>に掲載されたバラの基準です。畑や温室で切り花を生産する人に向けた数値のため、家庭では目安としてご覧ください。</p></>),
  basicsLabel: "基本",
  basics: [
    { title: "pHは5.5〜6.5", desc: "弱い酸性です。同じ表のトルコギキョウは6.0〜7.0、リンドウは5.0〜6.0で、バラはその中間にあたります。" },
    { title: "主な根が張る深さは50cm以上", desc: "有効な根が届く範囲としては80〜100cmが示されています。地下水や固い層が浅いと、根が浅くなり、株の勢いが弱まります。" },
    { title: "りん酸のためすぎに注意", desc: "バラは土にためられるりん酸の上限が低い植物です。過剰にたまると、鉄が不足する症状が出やすくなります。花を増やす目的でりん酸の多い肥料を続けている庭では、いったん量を見直します。" },
    { title: "分解の遅い有機物が向く", desc: "同じ場所で何年も育てるため、バーク堆肥など、土のすき間を長く保つ資材が効果的とされています。" },
  ],
  stepsHeading: "庭のバラに冬の肥料を施す手順",
  stepsIntro: <p>新潟県都市緑花センターの回答をもとにした、庭植えの手順です。</p>,
  steps: [
    { title: "剪定を先に済ませる", desc: "枝を減らしてから作業すると、株元に手が入りやすくなります。" },
    { title: "落ち葉を片付ける", desc: "黒星病などの病原菌を残さないため、株元の落ち葉を取り除きます。" },
    { title: "株のまわりを掘る", desc: "太い根を切らないように、株から離れた位置を浅めに掘って確かめながら進めます。" },
    { title: "堆肥と化成肥料を入れて埋め戻す", desc: "化成肥料の量は、製品のラベルにあるバラまたは花木の使用量に従います。" },
    { title: "生育中は株を見て足す", desc: "葉の色と新しい枝の伸びを見て、必要なときだけ追加します。" },
  ],
  ngHeading: "バラの肥料で避けたいこと",
  ngs: [
    { title: "しおれた鉢植えにすぐ肥料を与えること", desc: "土の表面が濡れているのにしおれている場合は、肥料の与えすぎが疑われます。追加せず、鉢土を洗うか植え替えます。" },
    { title: "真夏・真冬・植え替え直後の追肥", desc: "鉢植えの固形肥料は、この時期と、株の状態が悪いときには与えないとされています。" },
    { title: "肥料だけで生育不良を直そうとすること", desc: "根のコブ、水はけの悪さ、日照不足は肥料では改善しません。原因を分けて確かめます。" },
  ],
  proHeading: "肥料を与えすぎたときの対処と、土の深さによる違い",
  proParas: [
    <p key="0">鉢植えで肥料が多すぎたときは、<Hl>水を張ったバケツに鉢を10分ほど沈め、引き上げて10分ほど置く作業を2〜3回</Hl>繰り返すと、余分な肥料を洗い流せます。少量の水を30分ほど流し続ける方法もあります（出典：<a href={GREEN} className={A} target="_blank" rel="noopener noreferrer">屋内緑化マニュアル</a>、2026年12月23日確認）。</p>,
    <p key="1">土の深さの影響は、切り花の収穫本数に表れています。愛知県の基準を引用した表では、土の厚さが25cmの場合の2年間の合計は54.3、100cmでは63.2でした。<Hl>当サイトの計算では約16%の差</Hl>です。新しい枝（シュート）の発生数も、3.1に対して4.0と多くなっています（出典：<a href={SOIL} className={A} target="_blank" rel="noopener noreferrer">「各作物の土づくり 花き」表106</a>、2026年12月23日確認）。</p>,
    <p key="2">壁土の混じった場所に植えたいという相談に、新潟県都市緑花センターは、調整済みのピートを2割ほど混ぜる方法を回答しています。庭木全般の寒肥とお礼肥は<Link href="/niwaki-hiryo/" className={A}>庭木の肥料・施肥の基礎</Link>、花壇の土の改良は<Link href="/kadan-tsuchizukuri/" className={A}>花壇の土づくり</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A 「バラ」（質問ごとに受付時期を記載）</a></li>
        <li><a href={SOIL} className={A} target="_blank" rel="noopener noreferrer">「各作物の土づくり［４］花き」（農林水産省ウェブサイト掲載・PDF。青森県内の調査結果を含む切り花生産者向けの資料）</a></li>
        <li><a href={GREEN} className={A} target="_blank" rel="noopener noreferrer">全国鉢物類振興プロジェクト協議会「屋内緑化マニュアル 光に配慮した新しい屋内緑化のすすめ」（2／2）（農林水産省ウェブサイト掲載・PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭の土の入れ替えや植え付けを業者に相談する",
  ctaText: "下の土が固い、雨の後に水が引かないといった庭では、掘り起こしや土の入れ替えの範囲を業者に見てもらい、見積もりを比較してください。",
  faqHeading: "バラの肥料と土でよくある質問",
  faqs: [
    { q: "バラの肥料はいつ与えますか？", a: "堆肥などの有機質は、冬の休眠期に化成肥料と合わせて施します。生育中は、株の様子を見ながら追加します。" },
    { q: "鉢植えのバラには固形肥料と液体肥料のどちらがよいですか？", a: "雨の当たる場所では固形肥料、雨の当たらないベランダでは液体肥料が向いています。雨が当たらない場所では、粒の大きな肥料は溶けにくいとされています。" },
    { q: "バラの土は酸性とアルカリ性のどちらがよいですか？", a: "切り花生産者向けの資料では、pH5.5〜6.5の弱い酸性が基準です。" },
    { q: "鉢植えのバラの土には何を使いますか？", a: "バラ専用の用土のほか、普通の園芸用土でも育てられます。寄せ植えの株を分ける場合の配合として、赤玉土とピートを同量ずつ混ぜた土も示されています。" },
    { q: "肥料を与えすぎるとどうなりますか？", a: "根が傷み、生育がかえって悪くなります。鉢土が濡れているのにしおれるときは、与えすぎを疑います。" },
  ],
  related: [
    { href: "/bara-nenkan-schedule/", label: "バラの年間スケジュール", desc: "月ごとの剪定・肥料・病害虫の作業" },
    { href: "/bara-uekata/", label: "バラの植え方", desc: "庭に植える時期と土の準備" },
    { href: "/niwaki-hiryo/", label: "庭木の肥料・施肥の基礎", desc: "寒肥とお礼肥の考え方" },
    { href: "/bara-hachiue/", label: "バラの鉢植えと植え替え", desc: "土を替える時期と手順" },
    { href: "/bara-fuyugoshi/", label: "バラの冬越し", desc: "冬の剪定と雪への備え" },
    { href: "/kadan-tsuchizukuri/", label: "花壇の土づくりの基本", desc: "植え付け前の土の改良" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
