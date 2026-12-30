import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/sarunashi-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "サルナシ（コクワ）の育て方｜実がつくのは植えて4年目から。雌株を挿し木の苗で選ぶ｜お庭のミカタ" },
  description: "サルナシ（コクワ）の実がつくまでの年数を、山梨県の8年間の調査データで示します。雌株の選び方、土と日当たり、花が咲かない株の剪定を、公的機関の回答をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "サルナシ（コクワ）の育て方",
    description: "サルナシは、山梨県の調査で定植4年目から実がつき、7年目以降に収穫量が増えました。",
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
  slug: "sarunashi-sodatekata",
  published: "2026-12-17",
  updatedLabel: "2026年12月17日",
  h1: "サルナシ（コクワ）の育て方｜結実は定植4年目から、収穫が増えるのは7年目以降",
  breadcrumbLabel: "サルナシ（コクワ）の育て方",
  tagChips: ["サルナシ", "コクワ", "つる性", "雌雄異株", "家庭果樹"],
  ldHeadline: "サルナシ（コクワ）の育て方｜結実は定植4年目から、収穫が増えるのは7年目以降",
  ldDescription: "サルナシは、山梨県の調査で定植4年目から実がつき、7年目以降に収穫量が増えました。",
  lead: (<>
    <p className="mb-4">サルナシ（コクワ）は、植えてすぐには実がつきません。山梨県森林総合研究所が挿し木の苗を育てた調査では、<Hl>花が咲いたのは3年目、実がついたのは4年目</Hl>でした。1株の収穫量が300gを超えたのは7年目です（出典：<a href="https://www.pref.yamanashi.jp/documents/67329/byfri_2007_26_9_12_tozawa.pdf" className={A} target="_blank" rel="noopener noreferrer">サルナシの栽培特性</a>、2026年12月17日確認）。</p>
    <p className="mb-4">苗を選ぶ際は、<Hl>雌株かどうか</Hl>を確かめます。雄の木と雌の木があり、種から育てると両方が混ざります。北海道立総合研究機構 林業試験場は、実のなっている木から枝を取り、挿し木で増やす方法を勧めています（出典：<a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/zousyoku.html" className={A} target="_blank" rel="noopener noreferrer">森とみどりのＱ＆Ａ</a>、2026年12月17日確認）。</p>
  </>),
  conclusionTitle: "実のついた雌株から作った苗を、乾きすぎず水はけのよい場所へ植えます。最初の3年は収穫を見込まず、つるを寝かせて枝を育てます。",
  conclusionBody: (<><p className="mt-4">山梨県森林総合研究所が測定した、1株当たりの収穫量の推移です。</p><>{table(["栽培年", "実の数", "重さ", "1個の重さ"], [["1〜3年目", "0個", "0g", "―"], ["4年目", "8.7個", "28.7g", "3.3g"], ["5年目", "12.2個", "41.5g", "3.4g"], ["6年目", "21.4個", "79.2g", "3.7g"], ["7年目", "92.3個", "332.3g", "3.6g"], ["8年目", "152.8個", "550.1g", "3.6g"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.pref.yamanashi.jp/documents/67329/byfri_2007_26_9_12_tozawa.pdf" className={A} target="_blank" rel="noopener noreferrer">山梨県森林総合研究所研究報告No.26（2007）</a>（2026年12月17日確認）。研究所での栽培記録です。庭の日当たりや仕立て方で収量は変わります。</p></></>),
  basicsHeading: "サルナシの花が咲かない・実がつかない原因",
  basicsIntro: (<><p>実がつかない株は、年数、雌雄、枝の勢いの順に確かめます。新潟県都市緑花センターと大和市の相談例を、状況ごとに分けました。</p><>{table(["状況", "考えられること", "対応"], [["植えて3年以内", "まだ実のつく年数に達していない", "収穫を待ち、つるを伸ばす"], ["花は咲くが実が少ない", "受粉が足りない", "ほかの株の花粉をつける。伸びるつるを寝かせて誘引する"], ["大きく育ったのに花がつかない", "枝の勢いが強すぎる", "7月以降に新しいつるの先を少し摘む"], ["花の形が分からない", "雄株の可能性がある", "花を写真に撮り、雄花か雌花かを調べる"], ["実がつかない", "剪定と肥料の見直しが必要", "冬に剪定し、リン酸の多い肥料を寒肥として施す"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=281" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A サルナシ</a>、<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《果樹》</a>（いずれも2026年12月17日確認）。「植えて3年以内」の行は、山梨県の調査結果をもとにした当サイトの整理です。</p></></>),
  basicsLabel: "性質",
  basics: [
    { title: "キウイフルーツと同じマタタビ科", desc: "熟した実は生で食べられ、ジャムや果実酒にも使われます。山梨県の調査では1個3〜4gで、キウイより小さな実です。" },
    { title: "雌雄が別の株と、両方の花をつける株がある", desc: "1本で実がついた例もあります。接ぎ木に使われた木が、雄花と雌花の両方をつける性質だったと推測されています。" },
    { title: "乾きに弱い", desc: "谷筋に近い、乾き過ぎない場所に自生します。半日陰でも育ちます。" },
    { title: "水がたまる土は不向き", desc: "普通の土で育ちますが、湿りすぎる場所や排水の悪い土は向きません。乾燥と過湿の両方を避けます。" },
  ],
  stepsHeading: "挿し木の苗から育てる手順",
  stepsIntro: <p>山梨県森林総合研究所の調査では、次の日程で苗を作り、25株のうち23株が根付きました。</p>,
  steps: [
    { title: "3月下旬に挿し木をする", desc: "過去に実がついた株から枝を取ります。調査では3月20日に挿しています。夏に伸びた新しいつるも使えます。" },
    { title: "6月に鉢へ移す", desc: "根が出た苗を鉢に上げます。調査では6月10日の作業です。" },
    { title: "梅雨が明ける前に植え付ける", desc: "調査での定植は7月1日です。夏の乾燥が始まる前に、根を伸ばす期間を取ります。" },
    { title: "支えを用意してつるを横に誘引する", desc: "つるを寝かせると、勢いよく伸びる枝を抑えられます。年々重くなるため、丈夫な棚やフェンスを使います。" },
    { title: "3年目から花を確認する", desc: "調査では、3年目に20株のうち12株が開花しました。花を見て雌雄を確かめ、実のつく株を残します。" },
  ],
  ngHeading: "サルナシの栽培で避けたいこと",
  ngs: [
    { title: "種から育てた株に収穫を期待することは避けます", desc: "雄株が混ざります。花が咲くまで雌雄を見分けにくいため、年数をかけても実がつかないおそれがあります。" },
    { title: "キウイと同じ棚に植えることは避けます", desc: "強いほうが勝つと回答されています。一般に、キウイのほうが丈夫です。" },
    { title: "受粉をキウイの花粉に頼ることは避けます", desc: "キウイの花粉では、おそらく実がならないと回答されています。サルナシどうしで受粉させます。" },
  ],
  proHeading: "剪定で残す芽の数",
  proParas: [
    <p key="0">剪定はキウイの方法を参考にします。実がついた枝は、実のあった位置から先に3〜5芽を残して切ります。実がつかなかった枝は、付け根から5〜7節を残す位置が目安です。サルナシについては、秋の剪定で、その年に伸びたつるを付け根から11節残すという資料も紹介されています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=281" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A サルナシ</a>、2026年12月17日確認）。</p>,
    <p key="1">どの長さが合うかは、株の勢いで変わります。一度に全体を短くせず、枝ごとに残す節の数を変えて、翌年の花つきを比べると判断しやすくなります。つるがフェンスや隣の木に絡んでいる場合は、<Link href="/tsuru-shokubutsu-kanri/" className={A}>ツル植物の管理の基本</Link>も確認してください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月17日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href="https://www.pref.yamanashi.jp/documents/67329/byfri_2007_26_9_12_tozawa.pdf" className={A} target="_blank" rel="noopener noreferrer">山梨県森林総合研究所研究報告No.26 サルナシの栽培特性（PDF）</a></li>
<li><a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/zousyoku.html" className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのＱ＆Ａ（緑化樹・増殖）</a></li>
<li><a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/iji.html" className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのＱ＆Ａ（緑化樹・維持管理）</a></li>
<li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=281" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A サルナシ</a></li>
<li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《果樹》（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "つる性植物の剪定や棚の撤去を業者に相談する",
  ctaText: "つるが屋根や高い木に届いた場合は、絡んでいる範囲の写真を用意し、剪定と撤去の費用を分けた見積もりを比較してご検討ください。",
  faqHeading: "サルナシの育て方でよくある質問",
  faqs: [
    { q: "サルナシは何年で実がなりますか？", a: "山梨県の調査では、植え付けから4年目です。収穫量が大きく増えたのは7年目でした。" },
    { q: "サルナシは1本でも実がなりますか？", a: "雄花と雌花の両方をつける株なら、1本で実がつくことがあります。ほかの株の花粉をつけるほうが、実のつきの改善を見込めます。" },
    { q: "サルナシの挿し木はいつ行いますか？", a: "春の葉が出る前のつるか、夏に新しく伸びたつるを使います。山梨県の調査では3月20日に行っています。" },
    { q: "サルナシとコクワは同じ植物ですか？", a: "同じです。北海道立総合研究機構 林業試験場は「サルナシ（コクワ）」と表記しています。" },
  ],
  related: [
    { href: "/akebi-saibai/", label: "アケビの栽培", desc: "別の系統を近くに植える理由と、花後の剪定" },
    { href: "/budou-sentei/", label: "ぶどうの剪定", desc: "冬に2〜3芽残す切り方" },
    { href: "/kiwi-sentei/", label: "キウイの剪定", desc: "実がなった部分の先で切る冬の剪定" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/tsuru-shokubutsu-kanri/", label: "ツル植物の管理の基本", desc: "誘引と繁茂への対策" },
    { href: "/tsurusei-fence-katsuyo/", label: "つる性植物のフェンス活用", desc: "植物の選び方と誘引" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "時期と用土" },
    { href: "/raspberry-sodatekata/", label: "ラズベリーの育て方", desc: "植えた年から実がつく品種" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
