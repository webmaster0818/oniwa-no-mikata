import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kaizukaibuki-sentei/";
const A = "text-[#2D7F3E] underline";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const TOYAMA = "https://www.bgtym.org/fgbank/assets/file/techology/green_p53-p112.pdf";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=118";

export const metadata: Metadata = {
  title: { absolute: "カイヅカイブキの剪定｜時期は2〜3月と9〜10月。強く切るとスギのような葉が出る｜お庭のミカタ" },
  description: "カイヅカイブキの剪定時期（骨格剪定は2〜3月、軽剪定は9月中旬〜10月）、指で芽を摘む手入れ、強剪定で出るスギのような葉、葉のない幹から芽が出ない性質を、熊本市・富山県・新潟県の資料で解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "カイヅカイブキの剪定",
    description: "カイヅカイブキは2〜3月に骨格を整え、9月中旬〜10月に軽く剪定します。強剪定をするとスギのような葉が出ます。",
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
  slug: "kaizukaibuki-sentei",
  published: "2026-12-22",
  updatedLabel: "2026年12月22日",
  h1: "カイヅカイブキの剪定｜時期は2〜3月と9〜10月、強く切らずに芽を摘んで保つ",
  breadcrumbLabel: "カイヅカイブキの剪定",
  tagChips: ["カイヅカイブキ", "ヒノキ科", "常緑針葉樹", "生垣", "芽摘み"],
  ldHeadline: "カイヅカイブキの剪定｜時期は2〜3月と9〜10月、強く切らずに芽を摘んで保つ",
  ldDescription: "カイヅカイブキは2〜3月に骨格を整え、9月中旬〜10月に軽く剪定します。強剪定をするとスギのような葉が出ます。",
  lead: (<>
    <p className="mb-4">カイヅカイブキの剪定は、枝の骨組みを整える作業を<Hl>2〜3月</Hl>、軽い剪定を<Hl>9月中旬〜10月</Hl>に行います。熊本市のガイドラインにある「主要樹木の剪定の時期」の表で示されている時期です（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン</a>、2026年12月22日確認）。</p>
    <p className="mb-4">強く切ると、<Hl>スギのような葉</Hl>が出ることがあります。新潟県都市緑花センターは、強剪定をすると出るため注意するよう回答しています（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A カイヅカイブキ</a>、2026年12月22日確認）。普段は伸びた芽を指で摘み、切る量を少なく保ちます。</p>
  </>),
  conclusionTitle: "伸びた芽をこまめに摘み、葉のある位置より深く切らないようにします。",
  conclusionBody: (<><p className="mt-4">作業ごとの時期と注意点は次のとおりです。</p><>{table(["作業", "時期", "注意点", "出典"], [["骨格剪定", "2〜3月", "木の骨組みを整える", "熊本市"], ["軽剪定", "9月中旬〜10月", "飛び出した枝を整える", "熊本市"], ["芽摘み", "いつでもよい", "刃物で切ると切り口が枯れたように見えるため、早めに指で摘む", "花と緑の銀行"], ["折れた枝・幹の処理", "折れたとき", "葉がついている枝のすぐ上で切る", "新潟県都市緑花センター"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市ガイドライン</a>、<a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">花と緑の銀行「とやま緑づくり」69ページ</a>、<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A</a>（2026年12月22日確認）。熊本市の時期は表の色分けを読み取ったものです。</p></></>),
  basicsHeading: "カイヅカイブキの性質と、切りすぎると戻りにくい理由",
  basicsIntro: (<><p>新潟県都市緑花センターは、幹の途中から新芽は出ないと回答しています。葉のない位置まで切り込むと、元の姿に戻りにくくなります。小さくしたい場合も、葉を残せる範囲で進めます。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "高さ5〜8mになる常緑針葉樹", desc: "生育は遅く、横の枝がねじれながら伸びて炎のような形になります（とやま緑づくり）。" },
    { title: "円錐形・円筒形・玉仕立てにできる", desc: "「とやま緑づくり」は、和風の建物にも合い、列植や垣に多く利用されるとしています。" },
    { title: "日当たりを好む", desc: "日陰は避け、水はけをよくします（とやま緑づくり）。" },
    { title: "潮風と大気汚染に強い", desc: "乾燥にも耐えますが、冬は葉先の色が変わりやすい木です（とやま緑づくり）。" },
  ],
  stepsHeading: "カイヅカイブキの形を保つ手入れの手順",
  stepsIntro: <p>芽摘みを中心にし、はさみを使う量を減らす進め方です。</p>,
  steps: [
    { title: "輪郭から出た芽を指で摘む", desc: "やわらかい芽のうちに、指先でつまんで取ります。伸びきる前に、早めに行います。" },
    { title: "伸びた枝を葉のある位置で切る", desc: "指で摘めない太さの枝は、葉がついている枝のすぐ上で切ります。" },
    { title: "スギのような葉を確かめる", desc: "スギのような葉が増えている場合は、前回の剪定が強すぎた可能性があります。次回は切る量を減らします。" },
  ],
  ngHeading: "カイヅカイブキの剪定で避けたいこと",
  ngs: [
    { title: "一度に小さく切り詰めること", desc: "スギのような葉が出る原因になります。葉のない部分まで切ると、新芽も出ません。" },
    { title: "全体を刃物だけで刈り続けること", desc: "切り口が枯れたように見えます。「とやま緑づくり」は、早めに指で摘むよう案内しています。" },
    { title: "肥料切れのまま芽摘みを続けること", desc: "枝が貧弱になるため、肥料を与えながら芽摘みを繰り返します（とやま緑づくり）。" },
  ],
  proHeading: "赤星病（さび病）が出たときと、ナシの産地での植栽",
  proParas: [
    <p key="0">春に、枝へ赤っぽいゼリー状のものが付くことがあります。ナシなどに発生する赤星病（さび病）の菌で、カイヅカイブキとナシの間を行き来して増えます。新潟県都市緑花センターは、この病気でカイヅカイブキが枯れることはないとしたうえで、付いた部分を切り取って焼却するよう回答しています。家庭では、お住まいの自治体の分別方法に沿って処分してください。</p>,
    <p key="1">「とやま緑づくり」は、富山市呉羽のナシ地帯では植えないほうがよいとしています。果樹園の近くや、庭にナシ・ボケ・カリンがある場合の注意点は<Link href="/sabibyo-taisaku/" className={A}>さび病の対策</Link>、ほかの針葉樹は<Link href="/conifer-teire/" className={A}>コニファーの手入れ</Link>で解説しています。</p>,
    <p key="2">雪などで幹が途中で折れた場合は、葉がついている枝のすぐ上で幹を切り、その枝を上向きに誘引して新しい先端にする方法があります（新潟県都市緑花センター）。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月22日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 都市建設局 みどり公園課「公共施設樹木の維持管理ガイドライン」（令和5年8月）</a></li>
        <li><a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">財団法人 花と緑の銀行「とやま緑づくり」（平成3年3月）69ページ カイズカイブキ</a></li>
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A カイヅカイブキ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなりすぎたカイヅカイブキを業者に相談する",
  ctaText: "強く切ると元の姿に戻りにくい木です。依頼する場合は、葉を残して小さくできる範囲、数年に分ける方法、伐採した場合の費用を並べて見積もりを比較してご検討ください。",
  faqHeading: "カイヅカイブキの剪定でよくある質問",
  faqs: [
    { q: "カイヅカイブキの剪定時期はいつですか？", a: "熊本市のガイドラインでは、骨格剪定が2〜3月、軽剪定が9月中旬〜10月です。芽摘みはいつ行っても構いません。" },
    { q: "カイヅカイブキにスギのような葉が出たのはなぜですか？", a: "強剪定が原因です。新潟県都市緑花センターは、強剪定をすると出るため剪定に注意するよう回答しています。" },
    { q: "カイヅカイブキを小さくできますか？", a: "葉が残る範囲でなら可能です。幹の途中からは新芽が出ないため、葉のない位置までは切り込まず、少しずつ縮めます。" },
    { q: "カイヅカイブキの赤いゼリー状のものは何ですか？", a: "ナシなどに発生する赤星病（さび病）の菌です。カイヅカイブキが枯れることはないとされています。付いた部分は切り取って処分します。" },
  ],
  related: [
    { href: "/conifer-teire/", label: "コニファーの手入れ", desc: "枯れ込みを防ぐ剪定と管理" },
    { href: "/konotegashiwa-sentei/", label: "コノテガシワの剪定", desc: "同じヒノキ科の針葉樹" },
    { href: "/sabibyo-taisaku/", label: "さび病の対策", desc: "ビャクシン類とナシの赤星病" },
    { href: "/ikegaki-karikomi/", label: "生垣の刈り込み", desc: "形をそろえる手順" },
    { href: "/kyou-sentei/", label: "強剪定とは", desc: "木への負担と切った後の管理" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
