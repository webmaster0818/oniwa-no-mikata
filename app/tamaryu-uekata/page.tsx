import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/tamaryu-uekata/";
const A = "text-[#2D7F3E] underline";
const SETA = "https://www.city.setagaya.lg.jp/documents/4728/29589_7.pdf";
const LEGEND = "https://www.city.setagaya.lg.jp/documents/4728/29589_6.pdf";
const JIREI = "https://www.nilim.go.jp/lab/ddg/seika/ks.html";

export const metadata: Metadata = {
  title: {
    absolute: "タマリュウの植え方｜時期は4〜10月、1㎡に40〜60本。間隔は13〜16cmが目安｜お庭のミカタ",
  },
  description:
    "タマリュウの植え付け時期、1㎡当たりの本数、広さごとの必要数、植える手順と手入れの時期を、世田谷区の資料をもとに整理しました。リュウノヒゲ・ヤブラン・フッキソウなど、日陰で使える下草との違いも表で比べています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "タマリュウの植え方",
    description:
      "世田谷区の資料は、タマリュウの移植時期を4〜10月、植え付け本数を1㎡当たり40〜60本としています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const QTY: string[][] = [
  ["0.5㎡", "20〜30本"],
  ["1㎡", "40〜60本"],
  ["3㎡", "120〜180本"],
  ["5㎡", "200〜300本"],
  ["10㎡", "400〜600本"],
];

const COMP: string[][] = [
  ["タマリュウ", "4〜10月", "5〜6月", "日なた〜日陰", "40〜60本"],
  ["リュウノヒゲ", "4〜10月", "5〜6月", "日なた〜日陰", "40〜60本"],
  ["ヤブラン", "4〜6月", "12〜2月", "半日陰〜日陰", "20〜40本"],
  ["フッキソウ", "4〜10月", "9〜10月", "半日陰〜日陰", "30〜40本"],
  ["キチジョウソウ", "3〜4月", "3〜4月", "半日陰〜日陰", "20〜30本"],
  ["アジュガ", "3〜4月", "7〜9月", "半日陰〜日陰", "20〜40本"],
];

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
  slug: "tamaryu-uekata",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "タマリュウの植え方｜時期は4〜10月、1㎡に40〜60本。間隔は13〜16cmが目安",
  breadcrumbLabel: "タマリュウの植え方",
  tagChips: ["タマリュウ", "グランドカバー", "下草", "日陰", "植え付け本数"],
  ldHeadline: "タマリュウの植え方｜時期は4〜10月、1㎡に40〜60本。間隔は13〜16cmが目安",
  ldDescription: "タマリュウの植え付け時期・本数・手順・手入れを、世田谷区の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        タマリュウは、地面を低く覆う常緑の草です。世田谷区の資料は、<Hl>移植の時期を4〜10月、植え付ける本数を1㎡当たり40〜60本</Hl>としています。移植のしやすさは3段階で最も上の「移植がしやすく活着がよい」に区分されています（出典：<a href={SETA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 地被類の特性表（PDF）</a>、2026年12月16日確認）。
      </p>
      <p>
        この本数を等間隔に並べると、<Hl>株の間隔は約13〜16cm</Hl>になります（当サイトの計算）。日なたから日陰まで植えられるため、建物の北側や木の下の地面を緑にしたい場合に使えます。
      </p>
    </>
  ),
  conclusionTitle: "4〜10月に、雑草の根を取り除いた土へ13〜16cmの間隔で植えます。早く地面を覆いたい場合は1㎡に60本、費用を抑えたい場合は40本を目安にします。",
  conclusionBody: (
    <>
      <p className="mt-4">広さごとの必要な本数は次のとおりです。</p>
      {table(["植える広さ", "必要な本数の目安"], QTY)}
      <p className="text-xs mt-2 text-gray-600">世田谷区の資料にある1㎡当たり40〜60本を基に、当サイトで計算しました（2026年12月16日確認）。</p>
    </>
  ),
  basicsHeading: "タマリュウの性質と、ほかの下草との違い",
  basicsIntro: (
    <>
      <p>同じ資料に掲載されている下草を、植える時期・手入れの時期・日当たり・本数で比べました。</p>
      {table(["植物", "移植の時期", "手入れの時期", "日当たり", "1㎡当たりの本数"], COMP)}
      <p className="text-xs mt-2 text-gray-600">出典：世田谷区 地被類の特性表（2026年12月16日確認）。日当たりは表の記号を当サイトで読み取ったものです。黒丸の記号は凡例に説明がないため、日陰としました。</p>
    </>
  ),
  basicsLabel: "性質",
  basics: [
    {
      title: "日なたでも日陰でも育つ",
      desc: "日当たりの幅が広く、乾き気味の土から湿り気のある土まで対応します。1つの庭の中で日なたと日陰がつながる場所でも、同じ草でそろえられます。",
    },
    {
      title: "土は壌土を好む",
      desc: "粘土と砂がほどよく混ざった土が適しています。凡例には、ほかの土壌でも特殊な樹種を除いてほとんど生育すると説明されています。",
    },
    {
      title: "必要な本数が多い",
      desc: "1㎡当たりの本数は、ヤブランやキチジョウソウよりも多くなります。広い面積では、苗の数と植える手間を先に見積もります。",
    },
    {
      title: "リュウノヒゲと条件は同じ",
      desc: "移植の時期、手入れの時期、日当たり、本数は、表の上ではリュウノヒゲと同じです。苗を選ぶときは、葉の長さなどの見た目で決めて問題ありません。",
    },
  ],
  stepsHeading: "タマリュウの植え方の手順",
  stepsIntro: <p>植えたあとの草取りを減らすため、最初の雑草処理に時間をかけます。</p>,
  steps: [
    {
      title: "植える場所の雑草を根から抜く",
      desc: "スギナやドクダミなど、地下の茎で増える草は特に残さないようにします。植えたあとに株の間から出ると、抜きにくくなります。",
    },
    {
      title: "土を耕し、石を取り除く",
      desc: "表面の土を移植ごてが楽に入る深さまでほぐし、平らにならします。水がたまるくぼみは埋めておきます。",
    },
    {
      title: "苗を並べて間隔を確かめる",
      desc: "植える前に、13〜16cmの間隔で仮に置きます。列ごとに半分ずつずらすと、すき間が目立ちにくくなります。",
    },
    {
      title: "株元の高さをそろえて植える",
      desc: "苗の土の表面と、庭の土の高さを合わせます。株の中心を土に埋めないようにし、周りの土を軽く押さえます。",
    },
    {
      title: "水を十分に与え、根付くまで乾かさない",
      desc: "植えた直後は、根と土がなじむように水をたっぷり与えます。夏に植える場合は乾きやすいため、朝か夕方に土の様子を確認します。",
    },
  ],
  ngHeading: "タマリュウを植えるときに避けたいこと",
  ngs: [
    {
      title: "11月から3月の植え付けは避けます",
      desc: "世田谷区の表では、移植の時期は4〜10月です。冬に苗を購入した場合は、鉢のまま春まで管理します。",
    },
    {
      title: "すき間をあけ過ぎることは避けます",
      desc: "1㎡に40本を大きく下回ると、地面が見える期間が長くなり、その間に雑草が生えます。苗が足りない場合は、狭い範囲から順に仕上げます。",
    },
    {
      title: "木の根を切って植え穴を掘ることは避けます",
      desc: "庭木の根元に植えるときは、太い根のない所を選びます。根を切ると、木が弱る原因になります。",
    },
  ],
  proHeading: "手入れの時期と、業者に相談する目安",
  proParas: [
    <p key="1">
      手入れの時期は5〜6月です。傷んだ葉を整理し、株の間に生えた雑草を抜きます。表の記号の意味は、同じ冊子の凡例で確認できます（出典：<a href={LEGEND} className={A} target="_blank" rel="noopener noreferrer">世田谷区 掲載樹種特性表の見方（PDF）</a>、2026年12月16日確認）。踏まれる場所や日当たりから植物を選び直したい場合は、<Link href="/groundcover-erabikata/" className={A}>グランドカバーの選び方</Link>をご覧ください。
    </p>,
    <p key="2">
      庭木の根元を舗装で覆っている場合は、舗装を外して下草に替える方法もあります。国土技術政策総合研究所の事例集には、根元のアスファルトを撤去して土を入れ替え、石畳とタマリュウにしたヒノキで、樹勢の回復が確認された例があります（出典：<a href={JIREI} className={A} target="_blank" rel="noopener noreferrer">国総研資料 第566号 保全対策事例（国総研資料の一覧ページ）</a>、2026年12月16日確認）。舗装の撤去や土の入れ替えを伴う場合は、業者に相談してください。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={SETA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 地被類の特性表（PDF）</a></li>
        <li><a href={LEGEND} className={A} target="_blank" rel="noopener noreferrer">世田谷区 掲載樹種特性表の見方（PDF）</a></li>
        <li><a href={JIREI} className={A} target="_blank" rel="noopener noreferrer">国土技術政策総合研究所 国総研資料 第566号 保全対策事例（国総研資料の一覧ページ）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "広い面積の草取りと植え付けを業者に相談する",
  ctaText: "雑草の根の処理や、数百本の苗の植え付けは時間がかかります。庭の手入れに対応できる業者を比較して依頼できます。",
  faqHeading: "タマリュウの植え方でよくある質問",
  faqs: [
    {
      q: "タマリュウは1㎡に何本必要ですか？",
      a: "40〜60本が目安です。等間隔に植えると、40本で約16cm、60本で約13cmの間隔になります。",
    },
    {
      q: "タマリュウはいつ植えますか？",
      a: "世田谷区の資料は、移植の時期を4〜10月としています。真夏は土が乾きやすいため、水やりの負担を考えると春か秋が作業しやすくなります。",
    },
    {
      q: "日陰でも育ちますか？",
      a: "育ちます。世田谷区の表では、日なたから日陰までの幅に区分されています。",
    },
    {
      q: "タマリュウに実はなりますか？",
      a: "なります。世田谷区の表は、淡い紫色の実を9〜10月に観賞できるとしています。",
    },
    {
      q: "植えれば草取りは不要になりますか？",
      a: "不要にはなりません。株の間が埋まるまでは雑草が生えるため、小さいうちに抜きます。",
    },
  ],
  related: [
    { href: "/tokusa-sodatekata/", label: "トクサの育て方", desc: "増えすぎを防ぐ鉢植え" },
    { href: "/yaburan-sodatekata/", label: "ヤブランの育て方", desc: "2月の葉刈りと、植えた年の水やり" },
    { href: "/fukkiso-sodatekata/", label: "フッキソウの育て方", desc: "日陰に15〜30cm間隔で植える下草" },
    { href: "/checkerberry-sodatekata/", label: "チェッカーベリーの育て方", desc: "酸性の土と日陰に向く、背の低い常緑の低木" },
    { href: "/lamium-sodatekata/", label: "ラミウムの育て方", desc: "半日陰を覆う斑入りの多年草" },
    { href: "/groundcover-erabikata/", label: "グランドカバーの選び方", desc: "日当たりと踏まれ方で選ぶ基本" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "日の当たらない場所の植物選び" },
    { href: "/wafu-niwa-teire/", label: "和風の庭の手入れ", desc: "庭石・下草・庭木の管理" },
    { href: "/niwa-mizuhake/", label: "庭の水はけ改善", desc: "植える前の水たまりの確認" },
    { href: "/zasso-taisaku/", label: "雑草対策の方法比較", desc: "手取り・防草シートなどの違い" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
