import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/zakuro-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ザクロの剪定｜春先に花芽を確かめ、長く伸びた枝を間引く。強く切ると咲きにくい｜お庭のミカタ" },
  description: "ザクロの剪定時期と切り方を解説します。春先に花芽を確かめながら切るか、花が終わったらすぐに切ります。長く伸びた枝を間引く程度にとどめ、強い剪定は避けます。花が咲かない・実がならない原因も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ザクロの剪定",
    description: "ザクロの剪定時期と切る枝、花が咲かない原因、実がならないときの受粉、枝の枯れ込みへの対処を公的な園芸相談の回答をもとに整理した記事です。",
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
  slug: "zakuro-sentei",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "ザクロの剪定｜春先と花後の切り方、花が咲かない・実がならないときの見直し方",
  breadcrumbLabel: "ザクロの剪定",
  tagChips: ["ザクロ", "落葉樹", "春先", "花後", "間引き剪定"],
  ldHeadline: "ザクロの剪定｜春先と花後の切り方、花が咲かない・実がならないときの見直し方",
  ldDescription: "ザクロの剪定時期と切る枝、花が咲かない原因、実がならないときの受粉、枝の枯れ込みへの対処を公的な園芸相談の回答をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ザクロの剪定は、<Hl>春先に花芽を確かめながら切るか、花が終わった後すぐに</Hl>行います。新潟県都市緑花センターは、強い剪定を嫌う木で、長く伸びた枝を間引く程度にするよう回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=265" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ザクロ」</a>、2026年12月30日確認）。</p>
    <p className="mb-4">花は<Hl>枝の先</Hl>に集まって咲きます（出典：<a href="https://plants.ces.ncsu.edu/plants/punica-granatum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Punica granatum」</a>、同日確認）。木全体の枝先を刈りそろえると花の数が減るため、残す枝と付け根から抜く枝を分けて考えます。</p>
  </>),
  conclusionTitle: "長く伸びた枝を付け根から間引き、残した枝の先は切りません。",
  conclusionBody: (<><p className="mt-4">目的ごとに、切る時期と枝を分けました。</p>{table(["目的", "切る枝", "時期"], [["花を咲かせる", "長く伸びた枝、込み合った枝", "春先に花芽を確かめながら、または花の直後"], ["高さを抑える", "上に伸びた枝を、横枝の出ている位置まで", "花の直後。数年に分ける"], ["枯れ込みを止める", "腐った部分", "見つけたとき。切り口に水がたまらない形にする"]])}<p className="text-xs mt-2 text-gray-600">出典：時期と切る枝、枯れ込みの処置は<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=265" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ザクロ」</a>（2026年12月30日確認）。高さを数年に分けて下げる方法は、強い剪定を避けるために当サイトで補った説明です。</p></>),
  basicsHeading: "剪定に関わるザクロの性質",
  basicsIntro: <p>暖かい地域を好む落葉樹です。春に芽が出る時期がほかの木より遅いため、枯れたと間違えて切らないようにします。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "花芽は8月下旬からできる", desc: "新潟県都市緑花センターは、今年伸びた枝の先に8月下旬から花芽ができ、翌年に咲くと説明しています。秋に枝先を切ると花が減ります。" },
    { title: "高さは3〜3.7mほど", desc: "ノースカロライナ州立大学の資料では、幅は2.4〜3mです。高さ1mほどの小型の品種もあります。" },
    { title: "幹が何本も立ちやすい", desc: "株元から複数の幹が出る木です。残す幹を決め、不要な芽は早めに取り除きます。" },
    { title: "寒さで地上部が枯れることがある", desc: "約−12℃を下回ると、地上の部分が枯れるとされています。寒い地域では、鉢植えにして冬に取り込む方法もあります。" },
  ],
  stepsHeading: "春先に剪定する手順",
  stepsIntro: <p>枝先に花芽が見え始める頃に、切りすぎないよう少しずつ進めます。</p>,
  steps: [
    { title: "枯れた枝を取り除く", desc: "芽の出ていない枝は、少し折って確かめます。芽が出る時期が遅い木なので、急いで切る必要はありません。" },
    { title: "長く伸びた枝を付け根で切る", desc: "勢いよく真上に伸びた枝を、途中ではなく付け根から抜きます。" },
    { title: "込み合った枝を減らす", desc: "内側に向かう枝と、重なった枝を減らして、日が入るようにします。" },
    { title: "残した枝の先は切らない", desc: "花芽がついている枝先を残します。" },
    { title: "太い枝の切り口を確かめる", desc: "切り口がくぼんで水がたまらないように整えます。" },
  ],
  ngHeading: "花と実を減らす手入れ",
  ngs: [
    { title: "木全体を短く刈り込むこと", desc: "花は枝先に咲きます。枝先をそろえて切ると、花芽も一緒になくなります。" },
    { title: "肥料を多く与えること", desc: "新潟県都市緑花センターは、肥料の与えすぎも花が咲かない原因に挙げています。リン酸とカリを中心にした有機肥料が勧められています。" },
    { title: "太い枝を一度に何本も切ること", desc: "大枝を切った跡から枯れ込んだ相談があります。腐った部分は取り除き、水がたまらないようにします。" },
    { title: "落ち葉をそのままにすること", desc: "葉に斑点が出て落ちる病気は、落ち葉が翌年の発生源になるとされています。集めて処分します。" },
  ],
  proHeading: "剪定の回答の違いと、実がならないときの受粉",
  proParas: [
    <p key="0">新潟県都市緑花センターには、ザクロの剪定について2つの回答があります。4月の回答は、今年伸びた枝に花をつけるため、原則としてどこで切ってもよいという内容です。6月の回答は、花が咲かない高さ3mの木について、強い剪定を避け、花芽を確かめて切るという内容でした。このページでは、花が減る心配の少ない後者の方法を基本にしています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=265" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ザクロ」</a>）。</p>,
    <p key="1">花は咲くのに実がならない木では、受粉がうまくいっていない場合があります。早く咲く花にはめしべが見られず、遅れて咲くめしべのある花の頃には花粉が少ない、という相談がありました。回答では、花粉を乾かして冷蔵庫で保管し、めしべの状態がよいときに綿棒などで付ける方法が紹介されています。</p>,
    <p key="2">幹に穴や木くずがあるときは、虫が入っている可能性があります。対処は<Link href="/niwaki-kikuzu-ana/" className={A}>庭木の幹の穴と木くず</Link>で説明しています。長く伸びた枝の抜き方は<Link href="/tochoushi-sentei/" className={A}>徒長枝の剪定</Link>、ほかの実のなる木は<Link href="/kaju-niwaki-teire/" className={A}>庭の果樹の手入れの基本</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=265" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ザクロ」</a>（質問ごとに受付時期を記載）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/punica-granatum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Punica granatum」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "ザクロの剪定を業者に相談する",
  ctaText: "木の高さ、前に剪定した時期、花や実がつくかどうかを伝えます。花芽を残す間引き剪定に対応しているかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "ザクロの剪定でよくある質問",
  faqs: [
    { q: "ザクロの剪定時期はいつですか？", a: "春先に花芽を確かめながら切るか、花が終わった後すぐに切ります。" },
    { q: "ザクロを強く切っても大丈夫ですか？", a: "強い剪定は避けます。長く伸びた枝を間引く程度にし、低くしたい場合は数年に分けます。" },
    { q: "花が咲かないのはなぜですか？", a: "枝先の花芽を切った、肥料が多すぎる、強く切りすぎたことが考えられます。" },
    { q: "花は咲くのに実がなりません。", a: "めしべのある花と花粉の時期がずれていることがあります。花粉を保管して綿棒などで付ける方法があります。" },
    { q: "春になっても芽が出ません。枯れていますか？", a: "ザクロは芽が出るのが遅い木です。移植した木では、その年に芽が出ないこともあります。枝が生きていれば様子を見ます。" },
  ],
  related: [
    { href: "/jaboticaba-sodatekata/", label: "ジャボチカバの育て方", desc: "鉢植えの冬越しと、実がなるまでの年数" },
    { href: "/lychee-sodatekata/", label: "ライチの育て方", desc: "冬越しの温度と、実がなるまでの年数" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/sarusuberi-sentei/", label: "サルスベリの剪定", desc: "春に伸びた枝先に咲く花木" },
    { href: "/tochoushi-sentei/", label: "徒長枝の剪定", desc: "勢いよく伸びた枝の切り方" },
    { href: "/niwaki-hikuku-suru/", label: "庭木を低くする方法", desc: "芯止めと切り下げの限界" },
    { href: "/momo-sentei/", label: "桃の剪定", desc: "実を残すための冬の切り方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
