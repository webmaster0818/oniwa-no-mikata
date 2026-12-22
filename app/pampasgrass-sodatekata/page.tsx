import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/pampasgrass-sodatekata/";
const A = "text-[#2D7F3E] underline";
const NCSU = "https://plants.ces.ncsu.edu/plants/cortaderia-selloana/";
const ENV2 = "https://www.env.go.jp/nature/intro/2outline/list/list_plants.xlsx";
const ENVG = "https://www.env.go.jp/nature/intro/2outline/list/gaiyou_v2.pdf";
const ENVT = "https://www.env.go.jp/nature/intro/2outline/list.html";
const CLEMSON = "https://hgic.clemson.edu/factsheet/ornamental-grasses-and-grass-like-plants/";

export const metadata: Metadata = {
  title: { absolute: "パンパスグラスの育て方｜株の間隔は約3m。早春に刈り戻し、種で広がる前に穂を切る｜お庭のミカタ" },
  description: "パンパスグラスの育て方を、米国ノースカロライナ州立大学とクレムソン大学の普及資料をもとに解説します。環境省の外来種リストでの区分（防除検討外来種）、必要な広さ、日当たり、水と肥料、早春の刈り戻し、株分け、鋭い葉と種の飛散への注意を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "パンパスグラスの育て方",
    description: "パンパスグラスは高さ1.8〜3.7mになる大型の多年草です。植える前に約3mの間隔を確保できるかを確かめます。",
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
  slug: "pampasgrass-sodatekata",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "パンパスグラスの育て方｜植える広さ・早春の刈り戻し・種の管理",
  breadcrumbLabel: "パンパスグラスの育て方",
  tagChips: ["パンパスグラス", "イネ科", "大型の多年草", "日なた", "葉で手を切る"],
  ldHeadline: "パンパスグラスの育て方｜植える広さ・早春の刈り戻し・種の管理",
  ldDescription: "パンパスグラスは高さ1.8〜3.7mになる大型の多年草です。植える前に約3mの間隔を確保できるかを確かめます。",
  lead: (<>
    <p className="mb-4">パンパスグラスは、<Hl>高さ約1.8〜3.7m</Hl>になるイネ科の多年草です。日なたと水はけのよい土があれば育ちますが、ノースカロライナ州立大学は株の間隔を<Hl>約3m</Hl>としています。植える前に、広さを確保できるかを確かめます（出典：<a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">NC State Extension Plant Toolbox「Cortaderia selloana」</a>、2026年12月23日確認）。</p>
    <p className="mb-4">手入れの中心は、<Hl>新芽が動く前の晩冬〜早春の刈り戻し</Hl>です。一方で、クレムソン大学は、種でよく増えて自然環境へ逃げ出すおそれがあるため、<Hl>庭への植栽を勧めない植物</Hl>に挙げています（出典：<a href={CLEMSON} className={A} target="_blank" rel="noopener noreferrer">Clemson Cooperative Extension HGIC 1178</a>、2026年12月23日確認）。</p>
    <p className="mb-4">日本では、環境省の外来種リスト第2版（2026年9月11日）に「シロガネヨシ（パンパスグラス）」の名で載っており、区分は<Hl>防除検討外来種</Hl>です。風で種が散って巨大な株を作ることから、<Hl>生物多様性の保全上重要な地域に侵入するおそれのある場所には持ち込まない</Hl>よう求められています（出典：<a href={ENV2} className={A} target="_blank" rel="noopener noreferrer">環境省ホームページ 外来種リスト第2版＜植物＞（Excel）</a>、2026年12月23日確認）。栽培中の株は防除の対象ではありませんが、敷地の外へ逃がさないよう十分な注意が必要です（出典：<a href={ENVG} className={A} target="_blank" rel="noopener noreferrer">環境省ホームページ リスト作成の基本方針（PDF）</a>、2026年12月23日確認）。</p>
  </>),
  conclusionTitle: "広さと種の管理に見合うかを確かめてから植えます。",
  conclusionBody: (<><p className="mt-4">1年の作業と、植える前に確認する条件をまとめました。作業の時期は米国の大学が自州の気候に合わせて示したもので、日本での適期を示す資料は確認していません。環境省のリストには、東北と北海道で露地のまま冬を越した記録がないと記載されています。</p><>{table(["項目", "内容", "資料"], [["植え付け", "春（暖かい時期に育つグラス類の適期）", "クレムソン大学"], ["日当たり・土", "日なた。水はけがよければ土質の幅は広い", "ノースカロライナ州立大学"], ["水と肥料", "生育期には水と肥料を十分に必要とする", "ノースカロライナ州立大学"], ["花穂", "夏の終わり〜秋。冬まで残る", "ノースカロライナ州立大学"], ["刈り戻し", "晩冬〜早春、新芽が伸びる前に地際から10cm前後", "クレムソン大学"], ["株分け", "3〜4年ごと、早春", "クレムソン大学"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">NC State Extension Plant Toolbox</a>、<a href={CLEMSON} className={A} target="_blank" rel="noopener noreferrer">Clemson HGIC 1178</a>（2026年12月23日確認）。クレムソン大学の植え付け・刈り戻し・株分けは、観賞用グラス全般に対する記載です。刈り戻しの高さは「数インチ」を当サイトで換算しました。</p></></>),
  basicsHeading: "パンパスグラスの性質",
  basicsIntro: (<><p>南アメリカ原産で、学名は Cortaderia selloana です。葉が弓なりに垂れた大きな株になり、銀白色の羽のような穂を立てます。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "穂は雌株のほうが見栄えがする", desc: "ノースカロライナ州立大学は、雌株の穂が雄株より目立つとしています。切り花やドライフラワーにも使えます。" },
    { title: "葉の縁が鋭い", desc: "細かいのこぎり状の縁をもち、触れると手を切ります。通路や玄関のそばには向きません。" },
    { title: "乾燥と潮風に強い", desc: "根づいた株は乾燥にも塩分にも耐えます。ただし、環境省のリストは特に問題となる環境に海岸の砂丘を挙げているため、海の近くの庭には植えないようにします。" },
    { title: "小型の品種がある", desc: "「プミラ（Pumila）」は高さ約1.2〜1.8mです。広さが足りない庭では、小型の品種を選びます。" },
  ],
  stepsHeading: "早春にパンパスグラスを刈り戻す手順",
  stepsIntro: <p>枯れた葉が残る晩冬から、新芽が伸び出す前までに行います。</p>,
  steps: [
    { title: "手と目を保護する", desc: "厚手の手袋、長袖、長ズボン、保護めがねを着用します。" },
    { title: "株をひもで束ねる", desc: "葉をまとめて縛ると、刈った後の片付けがしやすくなります。" },
    { title: "外側から少しずつ刈る", desc: "刈り込みばさみや電動の刈り込み機を使い、地際から10cm前後の高さで切りそろえます。" },
    { title: "刈った葉をすぐに片付ける", desc: "ノースカロライナ州立大学は、燃えやすい植物に分類しています。枯れ葉を建物のそばに積み置かないようにします。" },
    { title: "大きくなりすぎた株は分ける", desc: "スコップやのこぎりで株を切り分け、外側の勢いのある部分を植え直します。根を乾かさないことが大切です。" },
  ],
  ngHeading: "パンパスグラスを植えて後悔しやすい点",
  ngs: [
    { title: "狭い庭に標準サイズを植えること", desc: "株の幅は約1.2〜2mになります。境界の近くでは葉が隣の敷地へはみ出すため、間隔を確保できない場所には植えません。" },
    { title: "穂を冬の間そのままにすること", desc: "種で広がるおそれがあります。環境省のリストも、風で種が散って分布を広げるとしています。穂は種が飛ぶ前に切り取り、袋に入れて処分します。" },
    { title: "株分けを先延ばしにすること", desc: "分けないまま育つと、中心部が薄くなったり枯れたりします。大きくなった株は掘り上げが非常に難しくなります。" },
  ],
  proHeading: "撤去したいとき・別の植物に替えたいとき",
  proParas: [
    <p key="0">クレムソン大学は、育ちすぎたグラス類の掘り上げと株分けは非常に難しいとしています。根の力が強く、スコップのほかにのこぎりや斧が必要になる場合もあります。株が大きい場合は、地上部を刈ってから根株を分割して掘り出します。</p>,
    <p key="1">似た姿のススキの仲間も、同じ資料で庭への植栽を勧めない種類に含まれています。背の高い植物で視線を遮りたい場合は<Link href="/mekakushi-niwaki/" className={A}>目隠しに使う庭木</Link>、庭の主役になる木を探している場合は<Link href="/symboltree-teire/" className={A}>シンボルツリーの手入れ</Link>をご確認ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学（NC State Extension）Plant Toolbox 「Cortaderia selloana」</a></li>
        <li><a href={CLEMSON} className={A} target="_blank" rel="noopener noreferrer">クレムソン大学 普及機関 HGIC 1178「Ornamental Grasses and Grass-Like Plants」（2017年8月27日改訂）</a></li>
        <li><a href={ENV2} className={A} target="_blank" rel="noopener noreferrer">環境省ホームページ「我が国の生態系等に被害を及ぼすおそれのある外来種リスト（第2版）＜植物＞」（2026年9月11日。当サイトで該当の行を要約）</a></li>
        <li><a href={ENVG} className={A} target="_blank" rel="noopener noreferrer">環境省ホームページ「外来種リスト 作成の基本方針」（2026年9月）</a></li>
        <li><a href={ENVT} className={A} target="_blank" rel="noopener noreferrer">環境省ホームページ「特定外来生物等一覧」</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったパンパスグラスの撤去を業者に相談する",
  ctaText: "根株まで取り除く作業は重労働で、葉で手を切る危険もあります。株の高さと幅、本数を写真とともに伝え、処分費を含む見積もりを比較してご検討ください。",
  faqHeading: "パンパスグラスの育て方でよくある質問",
  faqs: [
    { q: "パンパスグラスはいつ刈り込みますか？", a: "晩冬から早春の、新芽が伸び出す前です。地際から10cm前後の高さで切りそろえます。" },
    { q: "パンパスグラスは鉢植えで育てられますか？", a: "標準的な株は高さ約1.8〜3.7mになるため、鉢では管理が難しくなります。育てる場合は、高さ約1.2〜1.8mの小型品種から検討します。" },
    { q: "パンパスグラスは庭に植えてはいけませんか？", a: "環境省の特定外来生物の一覧には載っておらず、栽培を一律に禁じられた植物ではありません。ただし、環境省の外来種リスト第2版では「防除検討外来種」とされ、生物多様性の保全上重要な地域に侵入するおそれのある場所には持ち込まないよう求められています。海岸の砂丘、川岸、草原の近くでは植えることを避け、ほかの場所でも種が飛ぶ前に穂を切ります。" },
    { q: "パンパスグラスの株分けはいつ行いますか？", a: "新芽が伸びる直前の早春です。クレムソン大学は、グラス類全般の目安を3〜4年ごととしています。" },
  ],
  related: [
    { href: "/yofu-garden-kanri/", label: "洋風ガーデンの管理", desc: "花壇中心の庭の1年" },
    { href: "/shukkonso-ichinenso/", label: "宿根草と一年草の使い分け", desc: "毎年咲く植物の選び方" },
    { href: "/mekakushi-niwaki/", label: "目隠しに使う庭木", desc: "視線を遮る木の選び方" },
    { href: "/symboltree-teire/", label: "シンボルツリーの手入れ", desc: "庭の主役になる木" },
    { href: "/teire-raku-niwaki/", label: "手入れが楽な庭木", desc: "管理の少ない植物選び" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
