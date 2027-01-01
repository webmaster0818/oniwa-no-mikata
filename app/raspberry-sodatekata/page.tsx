import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/raspberry-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ラズベリーの育て方｜秋に収穫するなら冬に根元まで切る。夏も採るなら前年の枝を残す｜お庭のミカタ" },
  description: "ラズベリーの剪定は、夏に採るか秋に採るかで残す枝が変わります。山形県の試験で測った切り戻しと収量の関係を表で示し、ひこばえの扱いや混み合った株の直し方を解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ラズベリーの育て方",
    description: "ラズベリーは、夏に採るなら前年の枝を残し、秋だけ採るなら冬に根元近くまで切ります。",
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
  slug: "raspberry-sodatekata",
  published: "2026-12-17",
  updatedLabel: "2026年12月17日",
  h1: "ラズベリー（キイチゴ）の育て方｜収穫したい季節で冬の切り方を変える",
  breadcrumbLabel: "ラズベリーの育て方",
  tagChips: ["ラズベリー", "キイチゴ", "剪定", "二季成り", "家庭果樹"],
  ldHeadline: "ラズベリー（キイチゴ）の育て方｜収穫したい季節で冬の切り方を変える",
  ldDescription: "ラズベリーは、夏に採るなら前年の枝を残し、秋だけ採るなら冬に根元近くまで切ります。",
  lead: (<>
    <p className="mb-4">ラズベリーの手入れは、<Hl>どの季節に実を採りたいか</Hl>を決めることから始めます。夏に採る場合は前年に伸びた枝を残し、秋だけ採る場合は、二季成り品種の枝を冬のうちに根元近くまで切ります。二季成り品種には、前年の枝から夏の実が、春に伸びた新しい枝から秋の実がつく性質があります（出典：<a href="https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/062/062-113.pdf" className={A} target="_blank" rel="noopener noreferrer">東北農業研究62号 二季成り性ラズベリーの切り戻し試験</a>、2026年12月17日確認）。</p>
    <p className="mb-4">一方、前年の枝に実がつくタイプでは、根元まで全部切ると次の収穫がなくなります。北海道立総合研究機構 林業試験場は、<Hl>前年の枝や幹を少し残して剪定する</Hl>よう説明しています（出典：<a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/iji.html" className={A} target="_blank" rel="noopener noreferrer">森とみどりのＱ＆Ａ</a>、2026年12月17日確認）。品種名が分からない株は、秋にも実がつくかどうかを1年見てから切り方を選びます。</p>
  </>),
  conclusionTitle: "夏の実は前年の枝に、二季成り品種の秋の実はその年に伸びた枝につきます。残す枝を間違えなければ、株が大きくなっても収穫を続けられます。",
  conclusionBody: (<><p className="mt-4">二季成り品種「サマーフェスティバル」を積雪前に約10cm（2芽程度）まで切った株と、雪囲いをして春に約50cmへ切った株を比べた、山形県の試験結果です。</p><>{table(["2008年の結果（1株当たり）", "積雪前に約10cmへ", "融雪後に約50cmへ"], [["夏の収量", "33.2g", "170.2g"], ["秋の収量", "3,507.2g", "3,228.3g"], ["夏と秋の合計", "3,540.4g", "3,398.4g"], ["新しく伸びた枝の数", "91.7本", "77.3本"], ["秋の収穫が半分に達した日", "9月24日", "10月1日"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/062/062-113.pdf" className={A} target="_blank" rel="noopener noreferrer">東北農業研究62号</a>（山形県最上総合支庁産地研究室・定植3年目の株、2026年12月17日確認）。多雪地の畑での試験のため、庭や鉢の収量の目安にはなりません。</p></></>),
  basicsHeading: "ラズベリーの枝が実をつけるまで",
  basicsIntro: (<><p>ラズベリーはバラ科キイチゴ属の低木です。地際から毎年新しい枝が出て、古い枝と入れ替わります。収穫の時期と、残す枝の関係は次のとおりです。</p><>{table(["採りたい時期", "実がつく枝", "冬の切り方"], [["夏だけ", "前年の枝から出た小枝", "前年の枝を残し、手の届く高さで先端を切る"], ["夏と秋（二季成り品種）", "前年の枝と、春に伸びた枝", "前年の枝を半分ほどの長さで残す"], ["秋だけ（二季成り品種）", "春に伸びた枝", "前年の枝を2芽、約10cmまで切る"]])}<p className="text-xs mt-2 text-gray-600">道総研 林業試験場の回答と、山形県の試験の処理内容をもとに当サイトで整理しました。</p></></>),
  basicsLabel: "性質",
  basics: [
    { title: "寒さの厳しい地域に向く", desc: "山形県の研究報告は、寒冷地での栽培に適し、多雪で日照の少ない最上地域でも育てられる品目と紹介しています。" },
    { title: "結実が早い", desc: "二季成り品種の「ヒンボートップ」は、植えた年から実がつくと報告されています。" },
    { title: "混み合うと実が減る", desc: "枝や幹が込み合うと実のつきが悪くなり、収穫の手も入りにくくなります。" },
    { title: "根の先からも芽が出る", desc: "株元から離れた場所に出るひこばえは、放置すると庭に広がります。育てない芽は切り取ります。" },
  ],
  stepsHeading: "大きくなりすぎた株を整える手順",
  stepsIntro: <p>落葉して枝の重なりが見える時期に、次の順で進めます。</p>,
  steps: [
    { title: "実をつけ終えた枝と、その年に伸びた枝を分ける", desc: "枝分かれがあり実の跡が残る枝と、地際からまっすぐ伸びた枝を見分けます。" },
    { title: "枯れた枝を地際で切る", desc: "実をつけ終えて枯れた枝を先に取り除くと、残す枝を選びやすくなります。" },
    { title: "残す枝の高さをそろえる", desc: "伸びすぎた枝は、手の届く範囲まで先端を切り下げます。" },
    { title: "離れた場所のひこばえを切る", desc: "通路や隣の植え込みに出た芽は、増やす予定がなければ切ります。" },
    { title: "秋に採る株は7月上旬にもう一度見る", desc: "その年に伸びた枝の一部を切ると、収穫を遅らせられます。時期の差は下の専門情報で示しています。" },
  ],
  ngHeading: "ラズベリーの手入れで避けたいこと",
  ngs: [
    { title: "品種を確かめずに全部の枝を切ることは避けます", desc: "夏だけ実がつく株では、前年の枝がなくなるとその年の収穫が見込めません。" },
    { title: "夏に枝を8割も切り詰めることは避けます", desc: "7月4日に長さの8割を切った山形県の試験では、1本当たりの収量が0.7gまで減りました。切らなかった枝は183.6gです。" },
    { title: "出てきた芽をすべて伸ばすことは避けます", desc: "込み合った株は実が少なくなります。育てる場所の幅を決め、外側の芽を取り除きます。" },
  ],
  proHeading: "秋の収穫を分散させる夏の切り戻し",
  proParas: [
    <p key="0">山形県の別の試験では、7月4日に新しい枝を切る長さを変えています。切らない枝の収穫の盛りは9月6日、3割切った枝は10月9日、5割切った枝は10月18日でした（出典：<a href="https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/067/067-089.pdf" className={A} target="_blank" rel="noopener noreferrer">東北農業研究67号 ラズベリーの二段仕立て</a>、2026年12月17日確認）。一度に熟して採りきれない株では、一部の枝だけを半分に切る方法が参考になります。ただし、5割切った枝の収量は1本当たり139.6gで、切らない枝より少なくなりました。</p>,
    <p key="1">同じキイチゴ属のブラックベリーも、古い枝には実がならず、毎年の新しい枝を翌年用に育てます。乾き過ぎる場所は好みません（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=567" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A ブラックベリー</a>、2026年12月17日確認）。庭の果樹全般の見方は<Link href="/kaju-niwaki-teire/" className={A}>庭の果樹の手入れの基本</Link>で確認できます。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月17日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href="https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/062/062-113.pdf" className={A} target="_blank" rel="noopener noreferrer">東北農業研究62号 二季成り性ラズベリー‘サマーフェスティバル’の結果母枝の切り戻し程度が収量に及ぼす影響（PDF）</a></li>
<li><a href="https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/067/067-089.pdf" className={A} target="_blank" rel="noopener noreferrer">東北農業研究67号 ラズベリーの二段仕立てによる安定多収技術（PDF）</a></li>
<li><a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/iji.html" className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのＱ＆Ａ（緑化樹・維持管理）</a></li>
<li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=567" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A ブラックベリー</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "広がりすぎた低木の整理を業者に相談する",
  ctaText: "根から出た芽が庭全体に広がった場合は、掘り取りの範囲と処分の方法を伝え、見積もりの内容を比較してご検討ください。",
  faqHeading: "ラズベリーの育て方でよくある質問",
  faqs: [
    { q: "ラズベリーの剪定で残すのはどの枝ですか？", a: "夏に採るなら前年に伸びた枝です。二季成り品種を秋だけ採る場合は、冬に前年の枝を約10cmまで切り、春に出る枝へ実をつけさせます。" },
    { q: "ラズベリーの冬越しに雪囲いは必要ですか？", a: "山形県の試験では、積雪前に約10cmまで切ることで雪囲いを省略できました。比較した従来の育て方では、前年の枝を残すために雪囲いをしていました。" },
    { q: "ラズベリーが庭に広がって困っています。", a: "根の先から出たひこばえを切り取ります。同県の別の試験では、芽の出る幅を40cmに限り、ほかを防草シートで覆っていました。" },
    { q: "ラズベリーとキイチゴは違う植物ですか？", a: "ラズベリーは、バラ科キイチゴ属に含まれる低木です。ブラックベリーも同じ属の植物です。" },
  ],
  related: [
    { href: "/mulberry-sodatekata/", label: "マルベリーの育て方", desc: "植え場所と、1本で実がなる品種" },
    { href: "/cranberry-sodatekata/", label: "クランベリーの育て方", desc: "酸性の湿った土と、夏の暑さ・根の傷みへの備え" },
    { href: "/blackberry-sentei/", label: "ブラックベリーの剪定", desc: "収穫後に切る枝と残す本数" },
    { href: "/elderflower-sodatekata/", label: "エルダーフラワーの育て方", desc: "植える場所・剪定・毒性の注意" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/plum-sodatekata/", label: "プラム（スモモ）の育て方", desc: "受粉の相手と剪定時期" },
    { href: "/sarunashi-sodatekata/", label: "サルナシの育て方", desc: "実がつくまでの年数" },
    { href: "/haskap-sodatekata/", label: "ハスカップの育て方", desc: "受粉の相手と植える間隔" },
    { href: "/hikobae-dobukieda/", label: "胴吹き枝・ひこばえとは", desc: "根元から出る枝の切り方" },
    { href: "/fuyugakoi-yukigakoi/", label: "冬囲い・雪囲い", desc: "雪の重みから枝を守る" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
