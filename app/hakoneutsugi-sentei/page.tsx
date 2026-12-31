import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/hakoneutsugi-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ハコネウツギの剪定｜花の直後に軽く、古い枝は冬の終わりに根元から｜お庭のミカタ" },
  description: "ハコネウツギの剪定時期と切り方を解説します。同じタニウツギ属の資料をもとに、花の直後に軽く整える剪定と、冬の終わりに古い枝を根元から抜く剪定を分けて説明します。挿し木の時期も紹介します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ハコネウツギの剪定",
    description: "ハコネウツギの剪定時期、古い枝の抜き方、挿し木の時期を、同じタニウツギ属を扱う公的な園芸相談と大学の資料をもとに整理した記事です。",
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
  slug: "hakoneutsugi-sentei",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "ハコネウツギの剪定｜花の直後の軽い剪定と、冬の終わりに古い枝を抜く方法",
  breadcrumbLabel: "ハコネウツギの剪定",
  tagChips: ["ハコネウツギ", "タニウツギ属", "落葉低木", "花後の剪定", "挿し木"],
  ldHeadline: "ハコネウツギの剪定｜花の直後の軽い剪定と、冬の終わりに古い枝を抜く方法",
  ldDescription: "ハコネウツギの剪定時期、古い枝の抜き方、挿し木の時期を、同じタニウツギ属を扱う公的な園芸相談と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ハコネウツギの剪定は、形を整えるだけなら<Hl>花が終わった直後</Hl>が目安です。ノースカロライナ州立大学は、同じタニウツギ属のオオベニウツギについて、前の年に伸びた枝に花がつくため、花の直後に切るのがよいと説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/weigela-florida/common-name/old-fashoned-weiglea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Weigela florida」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">大きくなった株は、<Hl>冬の終わりから春先に、太く古い枝を数本だけ</Hl>根元から取り除きます。アイオワ州立大学がタニウツギ属の低木について示している方法です（出典：<a href="https://yardandgarden.extension.iastate.edu/faq/when-should-i-prune-my-weigela" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「When should I prune my weigela?」</a>、同日確認）。ハコネウツギだけを取り上げた公的な剪定資料は確認できなかったため、近い種類の目安を当てはめています。</p>
  </>),
  conclusionTitle: "軽い剪定は花の直後、古い枝の整理は冬の終わりに行います。",
  conclusionBody: (<><p className="mt-4">目的ごとに時期と切り方をまとめました。</p>{table(["目的", "時期", "切り方"], [["形を整えたい", "花の直後", "伸びすぎた枝を軽く切る"], ["古い株を若返らせたい", "冬の終わり〜春先", "太く古い枝を数本、根元から取り除く"], ["枯れた枝を除きたい", "冬の終わり〜春先", "冬に枯れ込んだ部分を切り落とす"]])}<p className="text-xs mt-2 text-gray-600">出典：花の直後の剪定は<a href="https://plants.ces.ncsu.edu/plants/weigela-florida/common-name/old-fashoned-weiglea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Weigela florida」</a>と<a href="https://yardandgarden.extension.iastate.edu/faq/when-should-i-prune-my-weigela" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「When should I prune my weigela?」</a>、古い枝と枯れ枝は<a href="https://yardandgarden.extension.iastate.edu/faq/when-should-i-prune-my-weigela" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「When should I prune my weigela?」</a>（いずれも2027年1月1日確認）。</p></>),
  basicsHeading: "ハコネウツギと同じ仲間の性質",
  basicsIntro: <p>ノースカロライナ州立大学がオオベニウツギについて説明している性質です。ハコネウツギでは大きさなどが異なる場合があります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "枝が弓なりに垂れる", desc: "成長すると枝先が地面に向かって曲がり、放っておくと噴水のような形になります。" },
    { title: "高さ1.8〜3m、幅2.7〜3.6m", desc: "高さより横幅が出やすい木です。園芸品種には小さいものが多くあります。" },
    { title: "日なたで花つきがよい", desc: "明るい日陰でも育ちますが、日当たりのよい場所のほうが花も葉の色もよくなります。" },
    { title: "害虫と病気は少なめ", desc: "大きな被害は少ない一方、冬に枝が枯れ込むことがあります。" },
  ],
  stepsHeading: "ハコネウツギを剪定する手順",
  stepsIntro: <p>花の直後と冬の終わりの2回に分けて考えます。</p>,
  steps: [
    { title: "花が終わるのを待つ", desc: "つぼみや花が残っている間は、大きく切らずに待ちます。" },
    { title: "飛び出した枝を軽く切る", desc: "全体の形から外れた枝を選び、長さを整えます。" },
    { title: "冬の終わりに枯れ枝を探す", desc: "芽が動く前に株を見て、枯れた部分を切り落とします。" },
    { title: "古い枝を数本だけ抜く", desc: "最も太く古い枝を選び、根元から切ります。一度に全部は切りません。" },
    { title: "新しい枝を残す", desc: "根元から出た若い枝は、次の花をつける枝として残します。" },
  ],
  ngHeading: "ハコネウツギの剪定で避けたいこと",
  ngs: [
    { title: "冬にすべての枝先を切ること", desc: "花の多くは前の年の枝につくため、枝先を刈りそろえると春の花が減ります。" },
    { title: "古い枝を一度に全部切ること", desc: "アイオワ州立大学が勧めているのは、大きな枝を数本だけ取り除く方法です。" },
    { title: "剪定をせずに放置すること", desc: "年数がたつと枝が乱れ、雑然とした姿になることがあります。" },
    { title: "狭い場所に植えること", desc: "同じ仲間のオオベニウツギは幅が3mを超えることもあります。通路や隣地との境では広がりを見込みます。" },
  ],
  proHeading: "花がつく枝の違いと、増やし方",
  proParas: [
    <p key="0">花がつく枝については、2つの大学で説明が少し違います。ノースカロライナ州立大学は前の年の枝に咲くとし、アイオワ州立大学は<Hl>前の年の枝に多く咲き、その年に伸びた枝にも夏に少し咲く</Hl>としています（出典：<a href="https://plants.ces.ncsu.edu/plants/weigela-florida/common-name/old-fashoned-weiglea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Weigela florida」</a>、<a href="https://yardandgarden.extension.iastate.edu/faq/when-should-i-prune-my-weigela" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「When should I prune my weigela?」</a>）。どちらの説明でも、春の花を多く残すなら、花の前に枝先を切らないことが大切です。</p>,
    <p key="1">増やすときは挿し木ができます。新潟県都市緑花センターは、同じ属のタニウツギについて、<Hl>3月頃に前の年の枝を15cmに切り、水はけのよい土に挿す</Hl>と回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=391" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「タニウツギ」</a>）。冬の終わりに切った枝のうち、前の年に伸びたものを使えます。挿し木の基本は<Link href="/sashiki-yarikata/" className={A}>挿し木のやり方</Link>で説明しています。</p>,
    <p key="2">名前の似た<Link href="/utsugi-sentei/" className={A}>ウツギ</Link>は別の仲間の木です。剪定の前に名札や花の形で種類を確かめてください。アイオワ州は日本の多くの地域より冬の寒さが厳しいため、枯れ込みの程度は地域によって変わります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/weigela-florida/common-name/old-fashoned-weiglea/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Weigela florida」</a>（英語。オオベニウツギの解説。米国ノースカロライナ州の気候を前提とした内容）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/when-should-i-prune-my-weigela" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「When should I prune my weigela?」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=391" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「タニウツギ」</a>（挿し木の時期）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きく広がったハコネウツギの剪定を業者に相談する",
  ctaText: "株の高さと幅、最後に切った時期、花を残したいかどうかを伝えます。古い枝を何本抜くかを聞いたうえで、見積もりを比較してご検討ください。",
  faqHeading: "ハコネウツギの剪定でよくある質問",
  faqs: [
    { q: "ハコネウツギの剪定はいつですか？", a: "形を整える剪定は花の直後、古い枝を抜く剪定は冬の終わりから春先が目安です。同じタニウツギ属の資料をもとにしています。" },
    { q: "冬に剪定すると花は咲かなくなりますか？", a: "枝先をすべて切ると春の花が減ります。古い枝を数本だけ根元から抜く方法なら、残した枝に花が咲きます。" },
    { q: "ハコネウツギは挿し木で増やせますか？", a: "同じ属のタニウツギは、3月頃に前の年の枝を15cmに切り、水はけのよい土に挿すと案内されています。" },
    { q: "ハコネウツギは日陰でも育ちますか？", a: "同じ仲間のオオベニウツギは明るい日陰でも育ちますが、花は日なたのほうがよく咲きます。" },
    { q: "枯れた枝はいつ切ればよいですか？", a: "冬の終わりから春先に株を見て、枯れた部分を切り落とします。" },
  ],
  related: [
    { href: "/baikautsugi-sentei/", label: "バイカウツギの剪定", desc: "花の直後の剪定と、古い枝の入れ替え" },
    { href: "/utsugi-sentei/", label: "ウツギの剪定", desc: "名前の似た別の花木" },
    { href: "/abelia-sentei/", label: "アベリアの剪定", desc: "刈り込みに強い低木" },
    { href: "/rengyo-sentei/", label: "レンギョウの剪定", desc: "花後すぐに切る低木" },
    { href: "/kodemari-sentei/", label: "コデマリの剪定", desc: "古い枝を根元から抜く" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "時期と土の選び方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
