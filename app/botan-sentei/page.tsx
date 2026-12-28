import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/botan-sentei/";
const A = "text-[#2D7F3E] underline";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=596";
const TOYAMA = "https://www.bgtym.org/fgbank/assets/file/techology/green_p113-p172.pdf";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";

export const metadata: Metadata = {
  title: { absolute: "牡丹の剪定｜花後は花首で摘み、枝を切るのは花芽を確かめられる11〜12月｜お庭のミカタ" },
  description: "牡丹（ボタン）の剪定時期と切る位置を解説します。花後は花首で摘み取り、枝の剪定は花芽と葉芽を見分けられる11〜12月に行います。丈を低く保つ芽つぶしの方法、台木の芽の処理も紹介します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "牡丹の剪定",
    description: "牡丹の剪定は、花後に花首で花を摘み、落葉後の11〜12月に花芽を残して枝を切ります。",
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
  slug: "botan-sentei",
  published: "2026-12-22",
  updatedLabel: "2026年12月22日",
  h1: "牡丹の剪定｜花後は花首で摘み取り、枝は11〜12月に花芽を残して切る",
  breadcrumbLabel: "牡丹の剪定",
  tagChips: ["牡丹", "ボタン科", "落葉低木", "花は5月ごろ", "芽つぶし"],
  ldHeadline: "牡丹の剪定｜花後は花首で摘み取り、枝は11〜12月に花芽を残して切る",
  ldDescription: "牡丹の剪定は、花後に花首で花を摘み、落葉後の11〜12月に花芽を残して枝を切ります。",
  lead: (<>
    <p className="mb-4">牡丹の手入れは年2回に分けます。花が終わったら<Hl>花首で花を摘み取り</Hl>、枝を切る剪定は<Hl>落葉後の11〜12月</Hl>に行います。時期は富山県の「とやま緑づくり」（<a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">花と緑の銀行</a>）、花後の扱いは<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センターの植物Q&A</a>によります（いずれも2026年12月22日確認）。</p>
    <p className="mb-4">冬まで待つのは、<Hl>花芽と葉芽を見分けてから切る</Hl>ためです。新潟県都市緑花センターは、ふっくらと大きい芽が花芽、やせて細かい芽が葉芽で、花芽を残すことが大切だと回答しています。</p>
  </>),
  conclusionTitle: "花後は花だけを摘み、枝は花芽が見える時期まで切りません。",
  conclusionBody: (<><p className="mt-4">1年の作業を時期順にまとめました。</p><>{table(["時期", "作業", "出典"], [["花の直後（5月ごろ）", "花首で花を摘み取る。株に肥料を与える", "新潟県都市緑花センター"], ["花の直後（丈を抑えたい場合）", "枝の上のほうの葉の付け根にある芽をつぶす", "新潟県都市緑花センター"], ["9月末〜11月", "植え替えと鉢替え。春の植え替えは避ける", "新潟県都市緑花センター"], ["11〜12月（落葉後）", "花芽を残して枝を切る。細い枝と込みすぎた枝は根元から整理する", "花と緑の銀行・新潟県都市緑花センター"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A ボタン</a>、<a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">花と緑の銀行「とやま緑づくり」157〜158ページ</a>（2026年12月22日確認）。</p></></>),
  basicsHeading: "牡丹の花芽ができる場所と、古い枝を短く切れない理由",
  basicsIntro: (<><p>花芽は、花が咲いた新しい枝の葉の付け根に作られます。一方、木質化した古い枝には芽が用意されていないため、葉のない位置で切っても枝分かれしません（新潟県都市緑花センター）。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "高さ1〜2mの落葉低木", desc: "5月ごろに直径約20cmの花を咲かせます（とやま緑づくり）。" },
    { title: "形を作る剪定は基本的に不要", desc: "「とやま緑づくり」は、整枝は特に行うことはないとしたうえで、放任すると小枝が密生し、風通しと日当たりが悪くなるとしています。" },
    { title: "花芽は充実した枝につく", desc: "太い枝を大切にし、細い枝を整理します（とやま緑づくり）。" },
    { title: "接ぎ木の苗が多い", desc: "ボタン台とシャクヤク台があり、台木から出る芽は取り除きます（とやま緑づくり）。" },
  ],
  stepsHeading: "牡丹の花後の手入れから冬の剪定までの手順",
  stepsIntro: <p>5月ごろの花後と、落葉後の2回に分けて進めます。</p>,
  steps: [
    { title: "散った花を花首で摘む", desc: "花びらごと花首から取り除きます。木質化した部分まで切り下げないようにします。" },
    { title: "上のほうの芽をつぶす", desc: "丈を低く保ちたい場合は、枝の上のほうの葉の付け根にある芽を、つまようじや削った竹の先でつぶします。下の芽が花芽に育ち、冬に切る位置を下げられます。" },
    { title: "夏は乾燥と肥料切れを防ぐ", desc: "花芽を充実させる期間です。鉢植えは特に乾きに注意します。" },
    { title: "落葉後に芽を見分ける", desc: "ふっくらと大きい花芽と、やせて細かい葉芽を枝ごとに確かめます。" },
    { title: "花芽の上で切り、細い枝を整理する", desc: "残す花芽より上を切ります。細い枝と込みすぎた枝は根元から切り、花芽の数を調整します。" },
  ],
  ngHeading: "牡丹の花が咲かなくなる切り方",
  ngs: [
    { title: "花後に丈を詰めて深く切ること", desc: "木質化した位置で切ると、芽が出る可能性は低くなります（新潟県都市緑花センター）。" },
    { title: "芽を確かめずに秋に切ること", desc: "新潟県都市緑花センターは、葉ばかり茂って咲かない株の原因として、花芽を確認しないまま切ったことを挙げています。" },
    { title: "枝先をむやみに切ること", desc: "「とやま緑づくり」は、花つきをよくする要点として、枝先をむやみに切らないことを挙げています。" },
    { title: "春に植え替えること", desc: "新潟県都市緑花センターは秋の植え替えを案内し、春は避けるよう回答しています。" },
  ],
  proHeading: "伸びすぎた株を低くする方法と、シャクヤクの芽が出たとき",
  proParas: [
    <p key="0">丈が高くなった株は、一度に短くせず、花後の芽つぶしと冬の剪定を毎年繰り返して少しずつ下げます。株元の近くにしっかりした枝がある場合は、伸びすぎた枝を切ることもできますが、古い枝からは芽が出にくいため、残す枝を見極めてから切ります（新潟県都市緑花センター）。</p>,
    <p key="1">シャクヤクを台木にした苗では、株元からシャクヤクの芽が伸びることがあります。放置するとボタンが弱るため、見つけたら欠き取ります。「とやま緑づくり」は、ボタン台の芽は淡い紅色で葉の切れ込みが多いことを見分け方に挙げています。</p>,
    <p key="2">鉢植えを庭に植える時期は、<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市の園芸相談</a>では10〜11月、冬の寒さが厳しければ3月、「とやま緑づくり」では10〜11月です。新潟県都市緑花センターは春を避けるよう回答しているため、秋の植え付けが無難です。手順は<Link href="/hachiue-jiue-uekae/" className={A}>鉢植えから地植えへの植え替え</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月22日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A ボタン</a></li>
        <li><a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">財団法人 花と緑の銀行「とやま緑づくり」（平成3年3月）157〜158ページ ボタン</a></li>
        <li><a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "牡丹を含む庭木の手入れを業者に相談する",
  ctaText: "牡丹は切る位置で翌年の花が変わります。依頼する場合は、花芽を残す剪定ができるかを確認し、ほかの庭木と合わせた見積もりを比較してご検討ください。",
  faqHeading: "牡丹の剪定でよくある質問",
  faqs: [
    { q: "牡丹の剪定時期はいつですか？", a: "枝を切るのは落葉後の11〜12月です。花が終わった直後は、花首で花を摘み取るだけにします。" },
    { q: "牡丹の花が終わったらどこで切りますか？", a: "花首で切ります。木質化した位置まで切ると、芽が出る可能性が低くなります。" },
    { q: "牡丹の花芽と葉芽はどう見分けますか？", a: "落葉後に見ると、花芽はふっくらと大きく、葉芽はやせて細かい形です。" },
    { q: "牡丹の丈を低くするにはどうすればよいですか？", a: "花後に枝の上のほうの芽をつぶし、下の芽を花芽に育てます。冬にその花芽を残して上を切ると、少しずつ低くできます。" },
  ],
  related: [
    { href: "/shakuyaku-hachiue/", label: "芍薬の鉢植え", desc: "鉢の大きさ・植える深さ・肥料" },
    { href: "/kaboku-kaika-teire/", label: "花木の開花を良くする手入れ", desc: "花が咲かない原因と剪定" },
    { href: "/hachiue-jiue-uekae/", label: "鉢植えから地植えへの植え替え", desc: "植え替えの時期と手順" },
    { href: "/shakunage-sentei/", label: "シャクナゲの剪定", desc: "花後の花がら摘みが大切な花木" },
    { href: "/bara-teire-kihon/", label: "バラの手入れの基本", desc: "冬に剪定する花木" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種ごとの時期の考え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
