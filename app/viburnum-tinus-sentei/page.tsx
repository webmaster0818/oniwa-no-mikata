import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/viburnum-tinus-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ビバーナム・ティヌスの剪定｜春に花が終わった直後、切る量は3分の1まで｜お庭のミカタ" },
  description: "常緑のビバーナム・ティヌスの剪定時期と切り方を解説します。花は冬から春に咲くため、花の直後に切るのが目安です。青い実を残したいときの切り方、植える間隔、病気と虫も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ビバーナム・ティヌスの剪定",
    description: "常緑低木ビバーナム・ティヌスの剪定時期、切る量、実を残す切り方を、米国の大学の資料をもとに整理した記事です。",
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
  slug: "viburnum-tinus-sentei",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "ビバーナム・ティヌスの剪定｜花の直後に切る理由、切る量、青い実を残す方法",
  breadcrumbLabel: "ビバーナム・ティヌスの剪定",
  tagChips: ["ビバーナム", "ティヌス", "常緑低木", "花後の剪定", "青い実"],
  ldHeadline: "ビバーナム・ティヌスの剪定｜花の直後に切る理由、切る量、青い実を残す方法",
  ldDescription: "常緑低木ビバーナム・ティヌスの剪定時期、切る量、実を残す切り方を、米国の大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ビバーナム・ティヌスの剪定は、<Hl>春に花が終わった直後</Hl>が目安です。アイオワ州立大学は、前の年に伸びた枝に咲く春咲きの低木について、花の直後に切れば、次の花芽を作る時間を取れると説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">切る量は、<Hl>株全体の3分の1まで</Hl>を目安にします。ノースカロライナ州立大学が、同じ仲間の常緑樹「チンドウ」について示している量です（出典：<a href="https://plants.ces.ncsu.edu/plants/viburnum-awabuki-chindo/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Viburnum awabuki &#39;Chindo&#39;」</a>、同日確認）。ティヌスそのものの剪定時期と量を直接示した公的な資料は確認できなかったため、近い種類の目安を当てはめています。</p>
  </>),
  conclusionTitle: "花の直後に、3分の1までを切ります。実を楽しむなら花がらを残します。",
  conclusionBody: (<><p className="mt-4">目的ごとの切り方をまとめました。</p>{table(["目的", "切り方", "時期"], [["大きさを抑えたい", "伸びすぎた枝を切る。全体の3分の1まで", "花の直後"], ["実を楽しみたい", "花がらを残し、花のない枝だけを切る", "花の直後"], ["枯れた枝を除きたい", "枯れた部分を付け根から切る", "見つけたとき"]])}<p className="text-xs mt-2 text-gray-600">出典：時期は<a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>、量は<a href="https://plants.ces.ncsu.edu/plants/viburnum-awabuki-chindo/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Viburnum awabuki &#39;Chindo&#39;」</a>、花がらと実の関係は<a href="https://plants.ces.ncsu.edu/plants/viburnum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Viburnum」</a>（いずれも2026年12月31日確認）。近い種類の資料をもとにした目安です。</p></>),
  basicsHeading: "ビバーナム・ティヌスの性質",
  basicsIntro: <p>地中海沿岸と北アフリカ原産の常緑低木です。つぼみは桃色で、開くと白い花になります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さ1.8〜3.6m、幅1.8〜3m", desc: "横にも広がります。伸びる速さは「中くらい」とされています。" },
    { title: "花は冬の終わりから春", desc: "5〜10cmの花の集まりが枝先につき、香りがあります。" },
    { title: "実は約1cm", desc: "金属のような光沢のある青い実が、熟すと黒っぽくなります。" },
    { title: "乾燥と潮風に強い", desc: "日なたから半日陰で育ち、水はけのよい土が向きます。" },
  ],
  stepsHeading: "ビバーナム・ティヌスを剪定する手順",
  stepsIntro: <p>春に花が終わってからの手順です。</p>,
  steps: [
    { title: "花が終わったことを確かめる", desc: "枝先のつぼみと花が残っていないかを見ます。" },
    { title: "残す花がらを決める", desc: "実を見たい枝は、花がらをつけたままにします。" },
    { title: "枯れ枝と混んだ枝を切る", desc: "内側で重なった枝を付け根から切ります。" },
    { title: "飛び出した枝を短くする", desc: "外へ伸びた枝を、枝分かれの位置まで切り戻します。" },
    { title: "切った量を確かめる", desc: "株から離れて見て、3分の1に達する前にやめます。" },
  ],
  ngHeading: "ビバーナム・ティヌスの剪定で避けたいこと",
  ngs: [
    { title: "秋から冬に枝先を刈り込むこと", desc: "枝先のつぼみを落とすと、冬から春の花が減ります。" },
    { title: "花がらをすべて取ること", desc: "ビバーナムの仲間は、花がらを摘むと実がつきません。" },
    { title: "狭い場所に植えること", desc: "育つと幅が広がるため、1.8〜3.6mの場所を見込みます。" },
    { title: "実だけを期待して1株で植えること", desc: "実をつけるには、別のビバーナムを近くに植える必要があるとされています。" },
  ],
  proHeading: "実がつかないとき、葉に異常が出たとき",
  proParas: [
    <p key="0">実がつかない原因は、剪定のほかに受粉の相手がいないことも考えられます。ノースカロライナ州立大学は、ティヌスに実をつけるには<Hl>別の種類のビバーナムを近くに植える</Hl>必要があると説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/viburnum-tinus/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Viburnum tinus」</a>）。</p>,
    <p key="1">葉の斑点、うどんこ病、べと病が出ることがあります。虫では、アブラムシ、アザミウマ、ハダニ、カイガラムシ、ゾウムシの仲間が挙げられています（出典：<a href="https://plants.ces.ncsu.edu/plants/viburnum-tinus/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Viburnum tinus」</a>）。混んだ枝を花後に切るときに、葉の裏と枝も見ておきます。</p>,
    <p key="2">落葉するビバーナムは、手入れの考え方が少し違います。白い手まり形の花が咲く種類は<Link href="/viburnum-snowball-sentei/" className={A}>ビバーナム・スノーボールの剪定</Link>で説明しています。同じ仲間の生垣は<Link href="/sangoju-sentei/" className={A}>サンゴジュの剪定</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/viburnum-tinus/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Viburnum tinus」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/viburnum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Viburnum」</a>（英語。ビバーナムの仲間全体の解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/viburnum-awabuki-chindo/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Viburnum awabuki &#39;Chindo&#39;」</a>（英語。同じ仲間の常緑樹の解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったビバーナムの剪定を業者に相談する",
  ctaText: "樹高と幅、実を残したいかどうかを伝えます。切る時期と量を聞いたうえで、見積もりを比較してご検討ください。",
  faqHeading: "ビバーナム・ティヌスの剪定でよくある質問",
  faqs: [
    { q: "ビバーナム・ティヌスの剪定はいつですか？", a: "春に花が終わった直後が目安です。秋から冬に枝先を切ると、花が減ります。" },
    { q: "どのくらいまで切れますか？", a: "同じ仲間の常緑樹では、株全体の3分の1までとされています。" },
    { q: "ビバーナム・ティヌスの実がなりません。", a: "花がらを切ったか、近くに別のビバーナムがないことが考えられます。" },
    { q: "ビバーナム・ティヌスはどのくらい大きくなりますか？", a: "米国の資料では高さ1.8〜3.6m、幅1.8〜3mとされています。" },
    { q: "生垣にできますか？", a: "できます。米国の資料では、生垣や目隠しの使い方が挙げられています。" },
  ],
  related: [
    { href: "/viburnum-snowball-sentei/", label: "ビバーナム・スノーボールの剪定", desc: "古い幹の更新" },
    { href: "/sangoju-sentei/", label: "サンゴジュの剪定", desc: "刈り込みに強い生垣" },
    { href: "/abelia-sentei/", label: "アベリアの剪定", desc: "年2回の刈り込み" },
    { href: "/gekkeiju-sentei/", label: "月桂樹の剪定", desc: "常緑樹の刈り込み" },
    { href: "/utsugi-sentei/", label: "ウツギの剪定", desc: "花後と落葉期" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
