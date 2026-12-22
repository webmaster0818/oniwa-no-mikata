import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/gekkeiju-sentei/";
const A = "text-[#2D7F3E] underline";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=226";
const TOYAMA = "https://www.bgtym.org/fgbank/assets/file/techology/green_p113-p172.pdf";

export const metadata: Metadata = {
  title: { absolute: "月桂樹の剪定｜時期は4〜6月と9月ごろ。刈り込みに強く、根元のひこばえも切る｜お庭のミカタ" },
  description: "月桂樹（ローリエ）の剪定時期を、熊本市・富山県・新潟県の公的資料で比較しました。刈り込みに強い性質、円錐形・円筒形の仕立て方、ひこばえの処理、冬の寒風対策も解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "月桂樹の剪定",
    description: "月桂樹の剪定は春の4〜6月と秋口の9月ごろが目安です。刈り込みに強く、円錐形や円筒形に仕立てられます。",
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
  slug: "gekkeiju-sentei",
  published: "2026-12-22",
  updatedLabel: "2026年12月22日",
  h1: "月桂樹（ローリエ）の剪定｜時期は4〜6月と9月ごろ、刈り込みで形を保つ",
  breadcrumbLabel: "月桂樹の剪定",
  tagChips: ["月桂樹", "ゲッケイジュ", "ローリエ", "クスノキ科", "常緑樹"],
  ldHeadline: "月桂樹（ローリエ）の剪定｜時期は4〜6月と9月ごろ、刈り込みで形を保つ",
  ldDescription: "月桂樹の剪定は春の4〜6月と秋口の9月ごろが目安です。刈り込みに強く、円錐形や円筒形に仕立てられます。",
  lead: (<>
    <p className="mb-4">月桂樹（ゲッケイジュ・ローリエ）の剪定は、<Hl>4〜6月</Hl>と<Hl>9月ごろ</Hl>が目安です。熊本市のガイドラインは、枝の骨組みを整える骨格剪定を5〜6月、軽い剪定を9月とし、樹種別の表では4〜5月と7〜9月を剪定時期に挙げています（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン</a>、2026年12月22日確認）。</p>
    <p className="mb-4">熊本市は月桂樹を<Hl>「萌芽力が旺盛で、刈込に耐える」</Hl>樹種としています。切った後に芽が出やすく、樹形が乱れた木も刈り込みで整え直せます。根元から出るひこばえは、剪定のたびに取り除きます。</p>
  </>),
  conclusionTitle: "春から初夏に形を作り、9月ごろに伸びた枝を軽く整えます。",
  conclusionBody: (<><p className="mt-4">剪定時期は資料によって幅があります。3つの資料の記載を並べました。</p><>{table(["資料", "剪定の時期", "切り方の記載"], [["熊本市（主要樹木の剪定の時期）", "骨格剪定5〜6月、軽剪定9月", "時期の表のみ"], ["熊本市（主要樹種の特徴）", "4〜5月、7〜9月", "萌芽力が旺盛で、刈込に耐える"], ["花と緑の銀行（富山県）", "4月中旬か10月中旬", "円筒仕上げがよい。樹形が乱れたら思い切って剪定する"], ["新潟県都市緑花センター", "7月下旬の相談に「今でも良い」と回答", "ひこばえの始末もしっかり行う"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市ガイドライン</a>、<a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">花と緑の銀行「とやま緑づくり」115ページ</a>、<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A ゲッケイジュ</a>（2026年12月22日確認）。</p></></>),
  basicsHeading: "月桂樹が大きくなりやすい理由と、合う樹形",
  basicsIntro: (<><p>「とやま緑づくり」は、月桂樹を高さ6〜10mになる常緑樹とし、生長が早く、芽を出す力があると説明しています。庭で小さく保つには、定期的な刈り込みが必要です。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "根元からひこばえが出やすい", desc: "「とやま緑づくり」と新潟県都市緑花センターの両方が、根元から出る枝の多さを挙げています。" },
    { title: "単純な形の仕立てに向く", desc: "円錐形・円筒形・球形などに刈り込めます。新潟県都市緑花センターは、ツゲやモッコクのような貝造りにはあまり向かないとしています。" },
    { title: "日陰にも耐える", desc: "「とやま緑づくり」は、日陰用の木や生垣としても利用できるとしています。" },
    { title: "冬の寒い風を嫌う", desc: "寒風を防げる場所に植えます。植えた年の冬は、寒冷紗やこもで枝葉を包む方法があります（新潟県都市緑花センター）。" },
  ],
  stepsHeading: "月桂樹を刈り込んで形を保つ手順",
  stepsIntro: <p>骨格を整える剪定は、熊本市の表に沿って5〜6月に行う想定です。</p>,
  steps: [
    { title: "根元のひこばえを取り除く", desc: "株元から伸びた細い枝を付け根で切り、残す幹を決めます。株立ちで育てている場合は、更新に使う枝だけを残します。" },
    { title: "仕上げる形を決める", desc: "円錐形か円筒形など、単純な輪郭を選びます。現在の枝張りに近い形を選ぶと、切る量を抑えられます。" },
    { title: "輪郭に沿って刈り込む", desc: "上から見て偏りが出ないよう、木の周りを移動しながら少しずつ刈ります。" },
    { title: "込み合った枝を抜く", desc: "刈り込みで外側に葉が密集した部分は、内側の枝を付け根から間引いて風を通します。" },
    { title: "9月ごろに軽く整える", desc: "夏の間に輪郭から飛び出した枝だけを切り、冬に向けて深く切りすぎないようにします。" },
  ],
  ngHeading: "月桂樹の剪定で避けたいこと",
  ngs: [
    { title: "秋に強く切ること", desc: "熊本市のガイドラインは、常緑樹は剪定後に寒風を受けると残した葉が枯れることがあるため、秋の強剪定は避けたほうがよいとしています。" },
    { title: "ひこばえを放置すること", desc: "幹の数が増えて株元が込み合い、円錐形などの樹形を保ちにくくなります。" },
    { title: "雪の多い地域で枝を伸ばしたままにすること", desc: "「とやま緑づくり」は、生長がよいため雪害で枝が折れることがあるとしています。" },
  ],
  proHeading: "病害虫の確認と、切った葉の使い道",
  proParas: [
    <p key="0">「とやま緑づくり」は、月桂樹に発生する病害虫として、うどんこ病・ハマキムシ・カイガラムシを挙げています。うどんこ病は6月の新しい枝が伸びる時期に発生します。葉が白くなったときは<Link href="/niwaki-ha-shiroi/" className={A}>庭木の葉が白くなる原因</Link>、葉が巻いているときは<Link href="/hamakimushi-kujo/" className={A}>ハマキムシの対策</Link>をご確認ください。</p>,
    <p key="1">同じ資料は、月桂樹の葉を乾燥させて肉料理の臭み取りに利用できると紹介しています。剪定枝の葉を料理に使う場合は、薬剤を散布していない枝を選びます。残りの枝の出し方は<Link href="/senteieda-shobun/" className={A}>剪定枝の処分方法</Link>で解説しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月22日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 都市建設局 みどり公園課「公共施設樹木の維持管理ガイドライン」（令和5年8月）</a></li>
        <li><a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">財団法人 花と緑の銀行「とやま緑づくり」（平成3年3月）115ページ ゲッケイジュ</a></li>
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A ゲッケイジュ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなった月桂樹の剪定を業者に相談する",
  ctaText: "高さ6〜10mになる木のため、脚立で届かない場合は無理に作業せず、希望する高さと形、ひこばえの処理の有無を伝えて見積もりを比較してご検討ください。",
  faqHeading: "月桂樹の剪定でよくある質問",
  faqs: [
    { q: "月桂樹の剪定時期はいつですか？", a: "4〜6月と9月ごろが目安です。熊本市のガイドラインでは骨格剪定が5〜6月、軽剪定が9月、富山県の「とやま緑づくり」では4月中旬か10月中旬です。" },
    { q: "月桂樹は強く切っても枯れませんか？", a: "熊本市は「萌芽力が旺盛で、刈込に耐える」としています。「とやま緑づくり」も、樹形が乱れたら思い切って剪定するとしています。ただし、秋の強剪定は寒風で葉が枯れることがあるため避けます。" },
    { q: "月桂樹の根元から出る枝は切りますか？", a: "切ります。新潟県都市緑花センターは、ひこばえが多く出るため、その始末もしっかり行うよう回答しています。" },
    { q: "月桂樹は円錐形に仕立てられますか？", a: "仕立てられます。新潟県都市緑花センターは、刈り込みに強く、単純な形の大型のトピアリーに向くとしています。" },
  ],
  related: [
    { href: "/kusunoki-sentei/", label: "クスノキの剪定", desc: "同じクスノキ科の常緑樹" },
    { href: "/hikobae-dobukieda/", label: "ひこばえ・胴吹き枝の処理", desc: "根元から出る枝の切り方" },
    { href: "/kanamemochi-sentei/", label: "カナメモチの剪定", desc: "刈り込みで保つ常緑樹" },
    { href: "/hamakimushi-kujo/", label: "ハマキムシの対策", desc: "葉を巻く虫の見分け方" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種ごとの時期の考え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
