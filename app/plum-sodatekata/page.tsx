import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/plum-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "プラム（スモモ）の育て方｜1本では実がつきにくい。受粉の相手を用意し、剪定は落葉期に行う｜お庭のミカタ" },
  description: "プラム（スモモ）の実がならない原因と、受粉の方法、剪定時期、病害虫の時期を解説します。新潟県・大和市・世田谷区・福井県の資料をもとに、1年の作業を表で確認できます。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "プラム（スモモ）の育て方",
    description: "プラム（スモモ）は別の品種の花粉で実がつきます。剪定は落葉期が原則です。",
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
  slug: "plum-sodatekata",
  published: "2026-12-17",
  updatedLabel: "2026年12月17日",
  h1: "プラム（スモモ）の育て方｜別の品種を近くに置いて受粉させ、落葉期に剪定する",
  breadcrumbLabel: "プラム（スモモ）の育て方",
  tagChips: ["プラム", "スモモ", "受粉", "剪定", "家庭果樹"],
  ldHeadline: "プラム（スモモ）の育て方｜別の品種を近くに置いて受粉させ、落葉期に剪定する",
  ldDescription: "プラム（スモモ）は別の品種の花粉で実がつきます。剪定は落葉期が原則です。",
  lead: (<>
    <p className="mb-4">プラム（スモモ）は、花が咲いても1本だけでは実がつきにくい果樹です。<Hl>別の品種を近くに植えるか、花のついた別品種の枝を瓶に挿して木につるす</Hl>と、受粉の機会を作れます（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=365" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A スモモ</a>、2026年12月17日確認）。</p>
    <p className="mb-4">剪定は<Hl>落葉期が原則</Hl>です。世田谷区の樹種一覧は、スモモの手入れ時期を11〜3月としています（出典：<a href="https://www.city.setagaya.lg.jp/documents/4728/29589_6.pdf" className={A} target="_blank" rel="noopener noreferrer">世田谷区 樹種一覧</a>、2026年12月17日確認）。夏に伸びた枝は、風通しと日当たりを遮るものだけを取り除きます。</p>
  </>),
  conclusionTitle: "植える前に受粉の相手を決め、花の後は実を減らし、葉が落ちてから枝を整えます。実がならない木は、剪定より先に受粉の条件を確かめます。",
  conclusionBody: (<><p className="mt-4">庭で育てる場合の主な作業を、時期の順に示します。</p><>{table(["時期", "木の様子", "作業"], [["11〜3月", "落葉期", "剪定。植え付け・移植は2月中旬〜3月中旬、11〜12月上旬"], ["4月", "開花", "別の品種の花粉で受粉させる"], ["花の30〜40日後", "実がふくらみ始める", "1回目の摘果"], ["花の50〜60日後", "実が大きくなる", "2回目の摘果で数を決める"], ["7月", "実が熟す", "収穫。虫の入った実を取り除く"], ["8月中旬〜下旬", "葉が茂る", "モンクロシャチホコの幼虫を探す"]])}<p className="text-xs mt-2 text-gray-600">出典：世田谷区 樹種一覧、<a href="https://www.pref.fukui.lg.jp/doc/enken/ume/fukui-kazyu5_d/fil/fukui-kazyu5.pdf" className={A} target="_blank" rel="noopener noreferrer">福井県 ふくいの果樹（スモモ）</a>、新潟県都市緑花センター 植物Q&A（いずれも2026年12月17日確認）。摘果の日数は福井県の産地向けの目安で、収穫期は品種と地域で変わります。</p></></>),
  basicsHeading: "プラムの実がならない原因と受粉の方法",
  basicsIntro: (<><p>スモモには、自分の花粉では実ができない「自家不和合性」があります。一部に、自分の花粉で実がつく品種もあります。木の状況ごとに対応を分けます。</p><>{table(["状況", "対応", "補足"], [["1本だけ植えている", "別の品種を近くに植える", "同じ品種を2本植えても受粉の相手になりにくい"], ["植える場所がない", "花のついた別品種の枝を瓶に挿し、木の枝につるす", "花が咲いている間に行う"], ["相手の木と花の時期が合わない", "つぼみから花粉を取り、冷蔵庫で保存して人工授粉する", "大和市はウメやアンズの花粉も使えるとしている"], ["サンタローザを植えている", "同じ木の花で人工授粉する", "自分の花粉で実がつく品種とされている"], ["長い枝が多く、短い枝が少ない", "長い枝を切り戻す", "実のつく短い枝を増やす"]])}<p className="text-xs mt-2 text-gray-600">出典：新潟県都市緑花センター 植物Q&A スモモ、<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《果樹》</a>（いずれも2026年12月17日確認）。</p></></>),
  basicsLabel: "性質",
  basics: [
    { title: "日当たりと乾き気味の土を好む", desc: "世田谷区の一覧では、日照を好み、乾燥に耐える木に区分されています。水がたまる場所は向きません。" },
    { title: "移植しやすい", desc: "同じ一覧で、移植の難易は最もしやすい区分です。作業は落葉している時期に行います。" },
    { title: "実は摘んで数を減らす", desc: "福井県の資料は、受粉の後に2回の摘果を行う流れを示しています。残した実に養分を回すための作業です。" },
    { title: "秋に花が咲くことがある", desc: "11月に咲いた相談への回答は、サクラの仲間と同じ狂い咲きという説明です。" },
  ],
  stepsHeading: "落葉期に行う剪定の手順",
  stepsIntro: <p>葉が落ちて枝の並びが見えるようになったら始めます。</p>,
  steps: [
    { title: "枯れた枝と樹液の出ている所を探す", desc: "飴のような樹液が出る幹は、コスカシバの幼虫が入っている可能性があります。切る前に位置を確認します。" },
    { title: "内側へ伸びる枝を付け根から切る", desc: "幹の近くで混み合うふところ枝を減らし、中まで光を入れます。" },
    { title: "長く伸びた枝を切り戻す", desc: "途中で切ると、実のつく短い枝が出やすくなります。大和市の園芸相談でも、この切り方が示されています。" },
    { title: "残したい徒長枝は曲げて誘引する", desc: "将来実をつけさせたい枝は、切らずに先端を曲げてひもで固定します。" },
    { title: "切った枝と落ち葉を片付ける", desc: "病気の出た枝葉を木の下に残さないようにします。" },
  ],
  ngHeading: "プラムの手入れで避けたいこと",
  ngs: [
    { title: "春に出た新芽をむやみに切ることは避けます", desc: "5月の相談では、新芽の切除は不要で、極端に内側へ伸びる枝だけ切ってよいと回答されています。" },
    { title: "同じ品種を受粉用に追加することは避けます", desc: "木が2本あっても、同じ品種どうしでは実がつかないことがあります。苗の品種名を確かめます。" },
    { title: "実に虫が入ってから薬剤を使い始めることは避けます", desc: "モモノマダラメイガなどの防除は、実が熟す前の6月中旬〜7月上旬が目安とされています。薬剤はラベルでスモモに使えるものを選び、記載の回数と時期を守ります。" },
  ],
  proHeading: "葉と幹に出やすい異常の見分け方",
  proParas: [
    <p key="0">葉が縮れている場合は、縮葉病かアブラムシが疑われます。縮葉病は、冬から早春の殺菌剤で予防する病気です。枝先の葉が葉脈だけになり、綿のようなものが付いていれば、アメリカシロヒトリの被害が考えられます。被害の範囲が小さいうちは、枝ごと切り取ります（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=568" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A プラム</a>、2026年12月17日確認）。</p>,
    <p key="1">幹から飴状の樹液が出て穴があく被害では、樹皮の下にいる幼虫を探して捕まえる方法が挙げられています。高い位置の幹や、広い範囲が枯れた木は、無理に登らず造園業者へ相談します。樹液の見分け方は<Link href="/niwaki-jueki-yani/" className={A}>庭木の幹から樹液・ヤニが出ている場合</Link>、8月の幼虫は<Link href="/monkuro-shachihoko/" className={A}>モンクロシャチホコの解説</Link>で確認できます。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月17日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=365" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A スモモ</a></li>
<li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=568" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A プラム</a></li>
<li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《果樹》（PDF）</a></li>
<li><a href="https://www.city.setagaya.lg.jp/documents/4728/29589_6.pdf" className={A} target="_blank" rel="noopener noreferrer">世田谷区 樹種一覧（PDF）</a></li>
<li><a href="https://www.pref.fukui.lg.jp/doc/enken/ume/fukui-kazyu5_d/fil/fukui-kazyu5.pdf" className={A} target="_blank" rel="noopener noreferrer">福井県 ふくいの果樹 スモモ（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭の果樹の剪定を業者に相談する",
  ctaText: "高く伸びたプラムは、実をつける枝を残せるかどうかを業者に確認します。作業する高さと枝の処分費を含めた見積もりを比較してご検討ください。",
  faqHeading: "プラムの育て方でよくある質問",
  faqs: [
    { q: "プラムは1本でも実がなりますか？", a: "多くは別の品種の花粉が必要です。自分の花粉で実がつく品種もあるため、苗の品種名を確かめます。" },
    { q: "プラムの剪定時期はいつですか？", a: "落葉期の11〜3月です。夏は、風通しや日当たりを遮る枝だけを取り除きます。" },
    { q: "プラムとスモモは違う果物ですか？", a: "このページでは同じ果樹として扱っています。世田谷区の一覧では、ソルダムとサンタローザがスモモの果樹品種に挙げられています。" },
    { q: "プラムの葉が縮れるのはなぜですか？", a: "縮葉病かアブラムシの被害が考えられます。葉の裏に虫がいるかどうかを最初に確かめます。" },
  ],
  related: [
    { href: "/guava-sodatekata/", label: "グァバの育て方", desc: "冬の温度と、低く保つ剪定" },
    { href: "/kurumi-sodatekata/", label: "くるみの木の育て方", desc: "必要な広さと、収穫までの年数" },
    { href: "/anzu-sentei/", label: "杏（アンズ）の剪定", desc: "落葉期の切り方と7月の軽い整枝" },
    { href: "/prune-sentei/", label: "プルーンの剪定", desc: "短い枝の残し方と太い枝を切る位置" },
    { href: "/biwa-sodatekata/", label: "びわの育て方", desc: "植える場所と年間の作業" },
    { href: "/momo-sentei/", label: "桃の剪定", desc: "冬の剪定と6月・9月の軽い剪定" },
    { href: "/ringo-sentei/", label: "りんごの剪定", desc: "切る枝の見分け方と若い木の仕立て方" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/ume-mi-naranai/", label: "梅の実がならない原因", desc: "受粉と花の時期" },
    { href: "/himeringo-sentei/", label: "姫リンゴの剪定", desc: "短い枝を残す切り方" },
    { href: "/monkuro-shachihoko/", label: "モンクロシャチホコ", desc: "8〜9月に出る幼虫" },
    { href: "/raspberry-sodatekata/", label: "ラズベリーの育て方", desc: "収穫期で変わる冬の切り方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
