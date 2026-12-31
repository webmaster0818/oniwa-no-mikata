import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/nishikigi-sentei/";
const A = "text-[#2D7F3E] underline";
const TOYAMA = "https://www.bgtym.org/fgbank/assets/file/techology/green_p113-p172.pdf";
const GOYOMI = "https://www.bgtym.org/fgbank/assets/file/techology/green_p173-p216.pdf";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const TOHOKU = "https://www.rinya.maff.go.jp/tohoku/sidou/jumoku/shubetu/nisikigi.html";

export const metadata: Metadata = {
  title: { absolute: "ニシキギの剪定｜紅葉が終わった落葉期に、飛び出した枝だけを切る。放任でも形が整う｜お庭のミカタ" },
  description: "ニシキギの剪定時期と切り方を、花と緑の銀行「とやま緑づくり」と熊本市のガイドラインをもとに解説します。飛び枝の整理で足りる理由、紅葉と日当たりの関係、移植の時期、コマユミとの違いも説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ニシキギの剪定",
    description: "ニシキギは放任しても形が整う木です。剪定は紅葉が終わった落葉期に、飛び出した枝を整理する程度で足ります。",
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
  slug: "nishikigi-sentei",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "ニシキギの剪定｜紅葉が終わった落葉期に、飛び出した枝だけを整理する",
  breadcrumbLabel: "ニシキギの剪定",
  tagChips: ["ニシキギ", "ニシキギ科", "落葉低木", "紅葉", "枝の翼"],
  ldHeadline: "ニシキギの剪定｜紅葉が終わった落葉期に、飛び出した枝だけを整理する",
  ldDescription: "ニシキギは放任しても形が整う木です。剪定は紅葉が終わった落葉期に、飛び出した枝を整理する程度で足ります。",
  lead: (<>
    <p className="mb-4">ニシキギの剪定は、<Hl>長く飛び出した枝を整理する程度</Hl>で足ります。富山県の財団法人 花と緑の銀行が発行した「とやま緑づくり」は、放任していても形をつくる木で、剪定の時期は「いつでもよい」としています（出典：<a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">とやま緑づくり 153ページ</a>、2026年12月23日確認）。</p>
    <p className="mb-4">紅葉を楽しむなら、<Hl>葉が落ちた後の11〜2月ごろ</Hl>が作業しやすい時期です。熊本市のガイドラインは、紅葉の美しい樹木は紅葉が終わってから剪定するとし、寒さが厳しい場合は厳寒期を避けたほうがよいとしています（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン</a> 10ページ、2026年12月23日確認）。</p>
  </>),
  conclusionTitle: "毎年の強い剪定は不要です。飛び枝を抜き、紅葉のために日当たりを保ちます。",
  conclusionBody: (<><p className="mt-4">ニシキギの手入れの時期を、資料ごとにまとめました。</p><>{table(["作業", "時期", "資料の記載"], [["飛び枝の整理", "いつでもよい", "とやま緑づくり（ニシキギの項）"], ["枝を整える冬の剪定", "11〜2月ごろ。厳寒期は避ける", "熊本市（落葉樹全般・紅葉する木は紅葉の後）"], ["伸びすぎを抑える夏の剪定", "7〜8月ごろに軽く", "熊本市（落葉樹全般）"], ["植え付け・移植", "落葉中がよい。手入暦では10月と12月", "とやま緑づくり"], ["種の採取とまき付け", "10月", "とやま緑づくり（手入暦）"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">とやま緑づくり 153ページ</a>、<a href={GOYOMI} className={A} target="_blank" rel="noopener noreferrer">同 210〜211ページ 庭と庭木のおもな手入暦</a>、<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市ガイドライン 10ページ</a>（2026年12月23日確認）。熊本市の記載はニシキギに限定したものではありません。</p></></>),
  basicsHeading: "ニシキギの性質と、剪定が少なくて済む理由",
  basicsIntro: (<><p>ニシキギは高さ3mほどの落葉低木です。枝は四方に広がって密生し、手を加えなくてもまとまった姿になります。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "枝に板状の翼がつく", desc: "東北森林管理局の樹木図鑑は、枝に著しく発達した翼があることを特徴に挙げています。翼が発達しないものはコマユミと呼ばれる品種です。" },
    { title: "株によって見どころが異なる", desc: "紅葉のよいもの、翼が目立つもの、実つきがよいものなど個体差があります。苗は株を見て選びます（とやま緑づくり）。" },
    { title: "日陰に耐えるが、紅葉には日が必要", desc: "高い木の下にも植えられる一方で、紅葉を見る木のため日当たりのよいことが大切とされています（とやま緑づくり）。" },
    { title: "花は5〜6月、実は秋", desc: "黄緑色の小さな花をつけ、秋に赤い実がなります（とやま緑づくり）。" },
  ],
  stepsHeading: "落葉期にニシキギを整える手順",
  stepsIntro: <p>紅葉した葉が落ち、枝の並びが見えるようになってから始めます。</p>,
  steps: [
    { title: "木から離れて輪郭を見る", desc: "丸くまとまった輪郭から、長く飛び出している枝を探します。" },
    { title: "飛び枝を付け根で切る", desc: "枝の途中ではなく、分かれている位置までたどって切ります。" },
    { title: "内側の枯れ枝を取り除く", desc: "密に茂る木のため、内側で枯れた細枝を抜いて光を入れます。" },
    { title: "翼のある枝を残す", desc: "冬の姿を楽しむ場合は、翼の目立つ枝を残して周りの細枝を減らします。" },
  ],
  ngHeading: "ニシキギの剪定で避けたいこと",
  ngs: [
    { title: "紅葉の直前に枝を切りそろえること", desc: "色づく枝先を失います。形を整える作業は落葉後まで待ちます。" },
    { title: "周りの木の陰になったままにすること", desc: "日陰に耐える木ですが、紅葉には日当たりが大切です。上を覆う枝がある場合は、そちらの整理を検討します。" },
    { title: "夏に強く切り詰めること", desc: "熊本市のガイドラインは、夏の剪定は樹体への負担が大きいため、軽い剪定にとどめるとしています。" },
  ],
  proHeading: "ニシキギを移したいとき・生垣にしたいとき",
  proParas: [
    <p key="0">「とやま緑づくり」は、ニシキギを細根性の木とし、移植は落葉中がよいものの、時期をあまりこだわらなくてもよいとしています。紅葉の色が物足りない場合は、日当たりのよい場所へ移すことも選択肢です。掘り上げ方は<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植の基礎知識</Link>をご確認ください。</p>,
    <p key="1">同じ資料は、庭木のほかに盆栽・生垣・生花の材料にも利用されるとしています。生垣として面をそろえる場合は刈り込みの回数が増えるため、紅葉を重視する木とは管理を分けて考えます。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">財団法人 花と緑の銀行「とやま緑づくり」（平成3年3月）153ページ ニシキギ</a></li>
        <li><a href={GOYOMI} className={A} target="_blank" rel="noopener noreferrer">同書 207〜212ページ 庭と庭木のおもな手入暦</a></li>
        <li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 都市建設局 みどり公園課「公共施設樹木の維持管理ガイドライン」（令和5年8月）10ページ</a></li>
        <li><a href={TOHOKU} className={A} target="_blank" rel="noopener noreferrer">林野庁 東北森林管理局 管内の樹木図鑑 ニシキギ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "込み合ったニシキギの整理を業者に相談する",
  ctaText: "ほかの庭木と枝が重なっている場合は、紅葉を残したい希望を伝え、周囲の木の枝抜きも含めた見積もりを比較してご検討ください。",
  faqHeading: "ニシキギの剪定でよくある質問",
  faqs: [
    { q: "ニシキギの剪定時期はいつですか？", a: "「とやま緑づくり」は、飛び枝の整理であれば時期はいつでもよいとしています。紅葉を楽しむ場合は、葉が落ちた後の11〜2月ごろに、厳寒期を避けて行います。" },
    { q: "ニシキギは剪定しなくてもよいですか？", a: "放任していても形が整う木とされています。通路にはみ出す枝や、長く飛び出した枝だけを切れば足ります。" },
    { q: "ニシキギが紅葉しないのはなぜですか？", a: "日当たりが足りない可能性があります。株による個体差もあり、紅葉のよいものを選んで植えることが勧められています。" },
    { q: "ニシキギとコマユミの違いは何ですか？", a: "コマユミは、枝にコルク質の翼が発達しない品種です。東北森林管理局の樹木図鑑による区別です。" },
  ],
  related: [
    { href: "/sangomizuki-sodatekata/", label: "サンゴミズキの育て方", desc: "古い幹を毎年数本切って赤い枝を保つ" },
    { href: "/kohauchiwakaede-sodatekata/", label: "コハウチワカエデの育て方", desc: "落葉期に剪定する紅葉の木" },
    { href: "/nanakamado-niwaki/", label: "ナナカマドを庭木にする", desc: "紅葉と赤い実を楽しむ落葉樹" },
    { href: "/umemodoki-sodatekata/", label: "ウメモドキの育て方", desc: "秋の実を楽しむ落葉低木" },
    { href: "/niwaki-uetsuke/", label: "庭木の植え付け", desc: "月別の樹種と植え方の手順" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "落葉樹と常緑樹の違い" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
