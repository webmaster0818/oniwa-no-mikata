import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/mokkoubara-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "モッコウバラの剪定｜時期は初夏の花が終わった直後、咲いた枝を切り込んだ所を透かす｜お庭のミカタ" },
  description: "モッコウバラの剪定時期と切り方を解説します。初夏の花が終わった直後に、咲き終わった枝を切り、込んだ所を透かします。冬に短く切ると花が減る理由、花が咲かない原因、白花と黄花の違いも公的な園芸相談をもとに説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "モッコウバラの剪定",
    description: "モッコウバラの剪定時期、切る枝と残す枝、花が咲かない原因、白花と黄花の違いを公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "mokkoubara-sentei",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "モッコウバラの剪定｜花後に切る枝、花が咲かない原因、白花と黄花の違い",
  breadcrumbLabel: "モッコウバラの剪定",
  tagChips: ["モッコウバラ", "つる性", "花後", "一季咲き", "フェンス"],
  ldHeadline: "モッコウバラの剪定｜花後に切る枝、花が咲かない原因、白花と黄花の違い",
  ldDescription: "モッコウバラの剪定時期、切る枝と残す枝、花が咲かない原因、白花と黄花の違いを公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">モッコウバラの剪定は、<Hl>初夏の花が終わった直後</Hl>に行います。新潟県都市緑花センターは、花が終わったら咲いた後の枝を切り、込み合った部分を思い切って透かすよう回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a>、2026年12月29日確認）。</p>
    <p className="mb-4">花は、その年に伸びた枝にはつきません。<Hl>翌年、その枝から出る小枝に咲く</Hl>ため、夏から冬に伸びた枝を短く切ると、次の春の花が減ります。一般的なつるバラの冬の剪定とは、時期が異なります。</p>
  </>),
  conclusionTitle: "花後すぐに切り、夏以降に伸びた枝は残します。",
  conclusionBody: (<><p className="mt-4">枝の状態ごとに、扱い方を分けました。</p>{table(["枝の状態", "扱い", "理由"], [["花が咲き終わった枝", "花後すぐに切る", "翌年の花は新しい枝に準備されるため"], ["その年に勢いよく伸びた枝", "残して、支えに留める", "翌年、この枝から出る小枝に花がつく"], ["込み合った枝", "花後に付け根から透かす", "風と光を通すため"], ["古くなった枝", "新しい枝に入れ替えるように切る", "大和市が、花が咲かない場合の対処として回答"], ["枯れた枝", "見つけたら取り除く", "ノースカロライナ州立大学が必ず取り除くよう案内"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a>、<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a>、<a href="https://plants.ces.ncsu.edu/plants/rosa-banksiae-lutea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Rosa banksiae 'Lutea'」</a>（いずれも2026年12月29日確認）。質問ごとの回答を、当サイトで枝の状態別に並べ直しました。</p></>),
  basicsHeading: "モッコウバラの性質と、白花・黄花の違い",
  basicsIntro: <p>とげがなく、病気も比較的少ないため、フェンスや竹垣によく使われます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "大きく伸びる", desc: "ノースカロライナ州立大学の資料では、高さは最大で12mほど、幅は1.8〜3mほどです。黄花の「ルテア」はやや小さく、高さ3〜6mほどとされています。" },
    { title: "年に1回だけ咲く", desc: "白花も黄花も、初夏の一季咲きです。花後に切っても、同じ年にもう一度咲くことはありません。" },
    { title: "とげがない", desc: "新潟県都市緑花センターは、隣家との境の竹垣にからませるとげのないつるバラとして、モッコウバラを勧めています。" },
    { title: "香りは白花で楽しめる", desc: "同センターは、白花には香りもあると回答しています。ノースカロライナ州立大学は、黄花にもわずかに香りがあるとしています。" },
  ],
  stepsHeading: "モッコウバラを花後に剪定する手順",
  stepsIntro: <p>花が茶色くなり始めたら、早めに取りかかります。</p>,
  steps: [
    { title: "枯れた枝を取り除く", desc: "葉のない乾いた枝を付け根から外します。株の中が見えやすくなります。" },
    { title: "咲き終わった枝を切る", desc: "花のついていた枝を切ります。全体を同じ長さに刈りそろえる必要はありません。" },
    { title: "込み合った所を透かす", desc: "枝が重なった部分を、付け根から減らします。光と風の入るすき間を作ります。" },
    { title: "古い枝を減らし、新しい枝を残す", desc: "太く古い枝を一部切り、根元近くから出た新しい枝に場所を空けます。" },
    { title: "新しい枝を支えに留める", desc: "枝が重くなるため、しっかりした支柱やフェンスに留めます。夏以降に伸びた枝も、切らずに留めておきます。" },
  ],
  ngHeading: "モッコウバラの花が減る手入れ",
  ngs: [
    { title: "冬に短く切り詰めること", desc: "翌春に花のつく枝を失います。冬は枯れた枝を取り、枝を留め直す程度にします。" },
    { title: "夏から秋に伸びた枝をすべて切ること", desc: "その枝から出る小枝が、翌年の花になります。邪魔な枝だけを選んで切ります。" },
    { title: "毎年、必要以上に切ること", desc: "黄花の資料では、剪定は最小限にするよう案内されています。大きさに問題がなければ、枯れた枝と込んだ所だけで足ります。" },
    { title: "日当たりの悪い場所に植えること", desc: "黄花は半日陰でも育ちますが、花つきが悪くなるとされています。" },
  ],
  proHeading: "花が咲かないときの見直しと、大きくなりすぎた株",
  proParas: [
    <p key="0">花つきが悪いという相談に、大和市の園芸相談は、肥料を十分に施すこと、古い枝を更新するように剪定すること、病気と害虫を防ぐことの3つを挙げています。切る時期が合っているのに咲かない場合は、肥料と日当たりを確かめてください。肥料は、冬の終わりから早春に与えるとされています（ノースカロライナ州立大学）。</p>,
    <p key="1">来年も咲かせるための手入れとして、新潟県都市緑花センターは、特別な作業は必要なく、込み合う所を透かす程度でよいと回答しています。大きさを抑えたい年だけ、花後に切る量を増やします。強く切ると、翌年の花は少なくなることがあります。</p>,
    <p key="2">ほかのつるバラは、葉が落ちた冬に剪定します。並べて植えている場合は、<Link href="/tsuru-bara-sentei/" className={A}>つるバラの剪定</Link>と時期を分けてください。フェンスや壁面での広がり方は<Link href="/tsuru-shokubutsu-kanri/" className={A}>ツル植物の管理</Link>、枝を使った増やし方は<Link href="/bara-sashiki/" className={A}>バラの挿し木</Link>で説明しています。2階の高さまで伸びた株は、はしごでの作業になるため、業者への依頼をご検討ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a></li>
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号119</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/rosa-banksiae/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Rosa banksiae」</a>（英語）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/rosa-banksiae-lutea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Rosa banksiae 'Lutea'」</a>（英語。米国の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "伸びすぎたモッコウバラの剪定を業者に相談する",
  ctaText: "株の高さと幅、からんでいるフェンスや壁の種類、希望する大きさを伝えます。花後の時期に作業できるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "モッコウバラの剪定でよくある質問",
  faqs: [
    { q: "モッコウバラの剪定時期はいつですか？", a: "初夏の花が終わった直後です。咲き終わった枝を切り、込み合った所を透かします。" },
    { q: "冬に剪定してもよいですか？", a: "枯れた枝を取る程度にします。冬に枝を短く切ると、次の春に花のつく枝が減ります。" },
    { q: "モッコウバラの花が咲かないのはなぜですか？", a: "夏以降に伸びた枝を切っていないかを確かめます。肥料不足や枝の老化、日当たりの悪さでも花が減ります。" },
    { q: "モッコウバラは剪定しないとどうなりますか？", a: "花は咲きますが、枝が重なって大きく広がります。枯れた枝と込んだ所だけでも、花後に減らします。" },
    { q: "白花と黄花で剪定の時期は変わりますか？", a: "変わりません。どちらも花が終わった直後に切ります。" },
  ],
  related: [
    { href: "/jasmine-sentei/", label: "ジャスミンの剪定", desc: "花後に切る理由と、伸びが悪いときの土の見直し" },
    { href: "/nouzenkazura-sentei/", label: "ノウゼンカズラの剪定", desc: "春に切る理由と、地下から出る芽の抑え方" },
    { href: "/tsuru-bara-sentei/", label: "つるバラの剪定", desc: "冬に古い枝を入れ替える切り方" },
    { href: "/bara-sashiki/", label: "バラの挿し木", desc: "モッコウバラの枝の選び方" },
    { href: "/tsuru-shokubutsu-kanri/", label: "ツル植物の管理の基本", desc: "フェンス・壁面の誘引と繁茂対策" },
    { href: "/bara-hiryo/", label: "バラの肥料と土", desc: "冬の元肥と追肥" },
    { href: "/bara-teire-kihon/", label: "庭のバラの手入れの基本", desc: "四季咲きと一季咲きの違い" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
