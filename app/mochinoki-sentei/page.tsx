import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/mochinoki-sentei/";
const A = "text-[#2D7F3E] underline";
const TOYAMA = "https://www.bgtym.org/fgbank/assets/file/techology/green_p53-p112.pdf";
const KAROKU = "https://www.bgtym.org/fgbank/_wp/wp-content/uploads/2022/01/222niwaki47.pdf";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";

export const metadata: Metadata = {
  title: { absolute: "モチノキの剪定｜時期は6〜7月と11月の年2回。11月は軽く、玉仕立ては芽摘みで保つ｜お庭のミカタ" },
  description: "モチノキの剪定時期（6〜7月と11月）を、熊本市のガイドラインと花と緑の銀行「とやま緑づくり」で照合しました。玉仕立ての作り方、胴吹き枝の処理、葉が黒くなるすす病とカイガラムシへの対応も解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "モチノキの剪定",
    description: "モチノキの剪定は6〜7月と11月の年2回が目安です。6〜7月に骨格を整え、11月は軽い剪定にとどめます。",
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
  slug: "mochinoki-sentei",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "モチノキの剪定｜6〜7月に形を整え、11月に軽く切る年2回が目安",
  breadcrumbLabel: "モチノキの剪定",
  tagChips: ["モチノキ", "モチノキ科", "常緑高木", "玉仕立て", "すす病"],
  ldHeadline: "モチノキの剪定｜6〜7月に形を整え、11月に軽く切る年2回が目安",
  ldDescription: "モチノキの剪定は6〜7月と11月の年2回が目安です。6〜7月に骨格を整え、11月は軽い剪定にとどめます。",
  lead: (<>
    <p className="mb-4">モチノキの剪定は、<Hl>6〜7月と11月の年2回</Hl>が目安です。花と緑の銀行（富山県）の「とやま緑づくり」が示す時期で、熊本市のガイドラインの表でも、枝の骨組みを整える骨格剪定が6月〜7月前半、軽剪定が11月と、ほぼ同じ時期になっています（出典：<a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">とやま緑づくり 66ページ</a>、<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン</a> 11ページ、2026年12月23日確認）。</p>
    <p className="mb-4">「とやま緑づくり」は<Hl>強い剪定に耐える</Hl>木としています。生長はやや遅く、毎回深く切る必要はありません。形を変える作業は6〜7月に済ませ、11月は飛び出した枝を整える程度にとどめます。</p>
  </>),
  conclusionTitle: "6〜7月に骨格を整え、11月は軽く仕上げます。",
  conclusionBody: (<><p className="mt-4">2つの資料の時期を、作業ごとに並べました。</p><>{table(["作業", "時期", "出典"], [["形を整える剪定（骨格剪定）", "6月〜7月前半", "熊本市（表の色分けから読み取り）"], ["軽い剪定", "11月", "熊本市（同上）"], ["整枝・剪定", "6〜7月と11月の2回", "とやま緑づくり"], ["植え付け", "5〜10月中旬。6〜7月と9月がとくによい", "とやま緑づくり"], ["カイガラムシ・ハマキムシの確認", "6〜7月ごろ", "とやま緑づくり"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市ガイドライン 11ページ</a>、<a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">とやま緑づくり 66ページ</a>（2026年12月23日確認）。</p></></>),
  basicsHeading: "モチノキの樹形と、クロガネモチとの見分け方",
  basicsIntro: (<><p>樹木医による「花緑だより」の解説では、モチノキはモッコクとともに「庭木の王」とされる木です。成長がゆっくりしているため、放任してもある程度まとまった樹形になります。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "庭では高さ6〜10mになる", desc: "「とやま緑づくり」は高さ6〜10m、「花緑だより」は育つと10m以上の大木になるとしています。" },
    { title: "北側の庭にも植えられる", desc: "日当たりを好みますが、半日陰でも育ちます。家の北側にも植えられます（花緑だより）。" },
    { title: "赤い実がつくのは雌株", desc: "雄株と雌株があり、秋に径1cmほどの赤い実がなるのは雌株だけです（花緑だより）。" },
    { title: "若い枝の色で見分ける", desc: "若い枝が紫色を帯びていればクロガネモチ、そうでなければモチノキです（花緑だより）。" },
  ],
  stepsHeading: "モチノキを玉仕立てに剪定する手順",
  stepsIntro: <p>「とやま緑づくり」が勧める玉仕立ての考え方に沿った手順です。若木のうちは刈り込みを控え、大きくなってから形を作ります。</p>,
  steps: [
    { title: "胴吹き枝と徒長枝を取り除く", desc: "若いうちは幹から出る枝と勢いよく伸びる枝が多く出ます。付け根から取り除きます。" },
    { title: "玉にする太い枝を選ぶ", desc: "太い枝を数本残し、配置が重ならないものを玉の土台にします。" },
    { title: "小枝を出させて玉を大きくする", desc: "残した枝から出る小枝を増やし、少しずつ玉の形にまとめます。" },
    { title: "芽を摘んで形を保つ", desc: "玉ができた後は、伸びてくる芽を摘んで輪郭を維持します。" },
    { title: "11月に飛び枝を軽く切る", desc: "輪郭から出た枝だけを整えます。深く切る作業は翌年の6〜7月に回します。" },
  ],
  ngHeading: "モチノキの剪定で避けたいこと",
  ngs: [
    { title: "若木のうちから強く刈り込むこと", desc: "「とやま緑づくり」は、若いときはあまり刈り込まず、大きくなってから形を作るとしています。" },
    { title: "秋に深く切り詰めること", desc: "熊本市のガイドラインは、常緑樹は剪定後に寒風を受けると残した葉が枯れることがあるため、秋の強剪定は避けたほうがよいとしています。" },
    { title: "枝葉が密生したまま放置すること", desc: "「花緑だより」は、枝葉が込み合うとカイガラムシが発生しやすくなり、大発生すると樹勢が衰えるとしています。" },
  ],
  proHeading: "モチノキの葉が黒いとき・黄色くなったとき",
  proParas: [
    <p key="0">葉が黒くなる症状は、カイガラムシの排出物に発生するすす病の可能性があります。黒い汚れだけを落としても虫が残れば再発するため、カイガラムシへの対応が必要です。症状の見分け方は<Link href="/susubyo/" className={A}>すす病</Link>、発生時期は<Link href="/ruby-rou-kaigaramushi/" className={A}>ルビーロウカイガラムシ</Link>をご確認ください。薬剤を使う場合は、現在の製品ラベルで適用樹種と使用方法を確認します。</p>,
    <p key="1">「花緑だより」は、富山市内のモチノキで2017年に葉が黄変した例を紹介しています。その年だけの現象で翌年以降は見られず、原因は不明としています。剪定で葉を減らす前に、翌年の新芽の様子を確認する方法もあります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">財団法人 花と緑の銀行「とやま緑づくり」（平成3年3月）66ページ モチノキ</a></li>
        <li><a href={KAROKU} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 花と緑の銀行「花緑だより」222号（2022年1月）庭木に利用する樹種の特徴と管理 モチノキ</a></li>
        <li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 都市建設局 みどり公園課「公共施設樹木の維持管理ガイドライン」（令和5年8月）10〜11ページ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "高くなったモチノキの剪定を業者に相談する",
  ctaText: "高さ6〜10mになる木で、玉仕立ては枝ごとの作業が必要です。現在の高さと仕立て方の希望、カイガラムシの有無を伝え、見積もりを比較してご検討ください。",
  faqHeading: "モチノキの剪定でよくある質問",
  faqs: [
    { q: "モチノキの剪定時期はいつですか？", a: "6〜7月と11月の年2回が目安です。熊本市のガイドラインでは、骨格剪定が6月〜7月前半、軽剪定が11月です。" },
    { q: "モチノキは強剪定しても大丈夫ですか？", a: "「とやま緑づくり」は強い剪定に耐えるとしています。ただし、秋の強剪定は寒風で葉が枯れることがあるため、形を大きく変える場合は6〜7月に行います。" },
    { q: "モチノキの葉が黒くなるのはなぜですか？", a: "カイガラムシの排出物にすす病が発生している可能性があります。枝葉が込み合うと虫が発生しやすいため、枝を抜いて風を通します。" },
    { q: "モチノキに実がならないのはなぜですか？", a: "雄株には実がなりません。赤い実を楽しむ場合は、雌株を選んで植えます。" },
  ],
  related: [
    { href: "/kuroganemochi-sentei/", label: "クロガネモチの剪定", desc: "若い枝が紫色を帯びる同じ仲間" },
    { href: "/mokkoku-sentei/", label: "モッコクの剪定", desc: "庭の主木になる常緑樹" },
    { href: "/susubyo/", label: "すす病", desc: "葉や枝が黒くなる原因" },
    { href: "/ruby-rou-kaigaramushi/", label: "ルビーロウカイガラムシ", desc: "6〜7月の防除の時期" },
    { href: "/hikobae-dobukieda/", label: "ひこばえ・胴吹き枝の処理", desc: "幹から出る枝の切り方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
