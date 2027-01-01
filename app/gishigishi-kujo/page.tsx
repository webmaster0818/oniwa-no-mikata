import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/gishigishi-kujo/";
const A = "text-[#2D7F3E] underline";
const ENV_DETAIL = "https://www.env.go.jp/nature/intro/2outline/list/detail_sho.pdf";
const ENV_TOKUTEI = "https://www.env.go.jp/nature/intro/2outline/list.html";
const ENV_LIST2 = "https://www.env.go.jp/nature/intro/2outline/list/list2_plants.pdf";
const NAGANO = "https://www.pref.nagano.lg.jp/shizenhogo/kurashi/shizen/hogo/gairai/documents/30_gishigishi.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "ギシギシの駆除｜根茎で再生し種は長く残る。根掘りで根ごと抜き、花穂は種ができる前に刈る｜お庭のミカタ",
  },
  description:
    "ギシギシ類（エゾノギシギシ・ナガバギシギシ）の駆除の考え方を、環境省の外来種の資料と長野県版外来種対策ハンドブックをもとに整理しました。根からの抜き取り、花穂の刈り取り、抜いた株の捨て方をまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ギシギシの駆除",
    description:
      "長野県のハンドブックは、根からの抜き取りは素手では難しく、スコップや根掘りで根を残さないように抜くとしています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { src: string; item: string; value: string }[] = [
  { src: "環境省（要注意外来生物 詳細資料）", item: "エゾノギシギシの性質", value: "タデ科の多年草で高さ0.5〜1.3m。開花期は6〜9月。1個体の種子の生産量は5,000〜100,000個、種子の寿命は20年以上との報告がある。根茎による繁殖力が強い" },
  { src: "同上", item: "生える場所", value: "牧草地、樹園地、芝地、畑地、路傍、河岸、荒地、林地など。周年にわたって発生・生育し、耐寒性が強い" },
  { src: "同上", item: "防除", value: "抜き取りや、刈り取りで防除が行われている" },
  { src: "環境省（外来種リスト 第2版・植物）", item: "リスト上の扱い", value: "ナガバギシギシ・エゾノギシギシ（ヒロハギシギシ）とも防除検討外来種。定着段階は分布拡大期〜まん延期" },
  { src: "環境省（特定外来生物等一覧）", item: "外来生物法", value: "ギシギシ類は特定外来生物等一覧に載っていない" },
  { src: "長野県（外来種対策ハンドブック）", item: "防除方法", value: "根から抜き取る（素手では困難・スコップや根掘り等で根を残さないように）か、花の部分を刈り取る。4〜9月に、年1回以上続ける" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">資料</th>
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">記載の内容</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r, i) => (
          <tr key={i}>
            <td className="border px-2 py-2">{r.src}</td>
            <td className="border px-2 py-2">{r.item}</td>
            <td className="border px-2 py-2">{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月29日に、環境省「要注意外来生物に係る情報及び注意事項」（詳細資料 2-41〜2-42 エゾノギシギシ）、環境省「我が国の生態系等に被害を及ぼすおそれのある外来種リスト（第２版）＜植物＞」（2026.9.11 の表記があるPDF）、環境省「特定外来生物等一覧」、長野県「長野県版外来種対策ハンドブック 対策に取り組みたい外来種㉚」（PDF）を開き、当サイトで1つの表にまとめました。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "gishigishi-kujo",
  published: "2026-11-29",
  updatedLabel: "2026年11月29日",
  h1: "ギシギシの駆除｜根茎で再生し種は長く残る。根掘りで根ごと抜き、花穂は種ができる前に刈る",
  breadcrumbLabel: "ギシギシの駆除",
  tagChips: ["ギシギシ", "エゾノギシギシ", "外来種", "雑草対策", "抜き取り"],
  ldHeadline: "ギシギシの駆除｜根茎で再生し種は長く残る。根掘りで根ごと抜き、花穂は種ができる前に刈る",
  ldDescription:
    "ギシギシ類の駆除の考え方を、環境省の外来種の資料と長野県版外来種対策ハンドブックをもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        ギシギシは、大きな葉を地面に広げ、春から夏に長い花穂を立てるタデ科の多年草です。環境省の資料は、外来のエゾノギシギシについて、<Hl>根茎による繁殖力が強く、1個体の種子の生産量は5,000〜100,000個、種子の寿命は20年以上との報告がある</Hl>としています（出典：<a href={ENV_DETAIL} className={A} target="_blank" rel="noopener noreferrer">環境省 要注意外来生物に係る情報及び注意事項（詳細資料・PDF）</a>、2026年11月29日確認）。
      </p>
      <p>
        生える場所には<Hl>芝地</Hl>も挙げられており、庭や芝生に入り込むことがあります。本記事では、長野県の外来種対策ハンドブックの防除方法とあわせて、庭での駆除の考え方を整理します。
      </p>
    </>
  ),
  conclusionTitle: "ギシギシは、スコップや根掘りで根ごと抜くのが基本です。根が残ると再生し、種は土の中に長く残るため、抜けない株は花穂を種ができる前に刈り、4〜9月に年1回以上くり返します。",
  conclusionBody: (
    <>
      <p>環境省と長野県の資料の記載を並べると、次のとおりです。</p>
      {table}
      <p className="mt-4">
        長野県は、花の部分だけを刈り取る方法は<Hl>根から抜くより簡易で、開花や種子生産を抑えられるが、再び成長して花をつけるため根絶はできない</Hl>としています。庭では、抜ける株は根ごと抜き、数が多い場所はまず花穂を刈って種を増やさないようにする、という順で進めると手間を抑えやすくなります（当サイトの整理）。
      </p>
    </>
  ),
  basicsHeading: "ギシギシを駆除する前に知っておきたい4つの性質",
  basicsIntro: <p>以下は、環境省と長野県の資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "性質",
  basics: [
    {
      title: "根茎で再生する",
      desc: "環境省はエゾノギシギシの根茎による繁殖力が強いとし、長野県も根茎でも繁殖し再生力が強いとしています。",
    },
    {
      title: "種が多く、土の中に長く残る",
      desc: "1個体の種子の生産量は5,000〜100,000個、種子の寿命は20年以上との報告があります（環境省）。長野県は土壌シードバンクを形成している可能性があるとしています。",
    },
    {
      title: "花の時期が長い",
      desc: "長野県のハンドブックは、花期をエゾノギシギシ5〜9月、ナガバギシギシ4〜7月としています。冬はロゼット（葉を地面に広げた形）で越冬します。",
    },
    {
      title: "特定外来生物ではない",
      desc: "エゾノギシギシ・ナガバギシギシは環境省の外来種リストで防除検討外来種とされていますが、外来生物法の特定外来生物等一覧には載っていません。",
    },
  ],
  stepsHeading: "庭のギシギシを駆除する4つの手順",
  stepsIntro: <p>長野県版外来種対策ハンドブックの防除方法にもとづく流れです。</p>,
  steps: [
    {
      title: "花で見分けやすい4〜9月に作業する",
      desc: "長野県は、開花結実の期間が長く、花で見分けやすいことから、4〜9月の間に実施するとしています。",
    },
    {
      title: "根掘りやスコップで根ごと抜く",
      desc: "根からの抜き取りは素手では難しいため、スコップや根掘りなどを使い、できるだけ根を残さないように抜きます。",
    },
    {
      title: "抜けない株は花穂を刈る",
      desc: "花をつけた茎だけを刈り取ると、開花や種子生産を抑えられます。再び花をつけるため、見つけ次第くり返します。",
    },
    {
      title: "抜いた株は袋に密閉して捨てる",
      desc: "刈った花や抜いた株は、種が飛び散らないよう密閉できるごみ袋などに入れて枯らし、自治体のごみの出し方に従って処分します。",
    },
  ],
  ngHeading: "ギシギシの駆除で避けたいこと",
  ngs: [
    {
      title: "葉だけちぎって終わりにしないようにします",
      desc: "根茎で再生する力が強いため、地上部だけを取っても再び伸びてきます（環境省・長野県の記載からの当サイトの整理）。",
    },
    {
      title: "種がついた株をその場に放置しないようにします",
      desc: "長野県は、刈った花や抜いた株は種子が飛散しないよう密閉できる袋に入れるとしています。種は土の中に長く残ります。",
    },
    {
      title: "1回で終わったと考えないようにします",
      desc: "長野県は、年1回以上継続して実施し、定期的な実施のほか見つけ次第抜き取ることが望まれるとしています。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      空き地や広い庭一面に広がっている場合、太い根が深く入っていて抜けない場合は、草刈り業者や造園業者に相談してください。「ギシギシは根ごと抜いてほしい。花穂のついた株は持ち帰ってほしい」と伝えると、種を残さない作業を頼みやすくなります。外来種リストの扱いは<a href={ENV_LIST2} className={A} target="_blank" rel="noopener noreferrer">環境省 外来種リスト（第２版）＜植物＞（PDF）</a>と<a href={ENV_TOKUTEI} className={A} target="_blank" rel="noopener noreferrer">環境省 特定外来生物等一覧</a>、防除方法は<a href={NAGANO} className={A} target="_blank" rel="noopener noreferrer">長野県版外来種対策ハンドブック 対策に取り組みたい外来種㉚（PDF）</a>によります（いずれも2026年11月29日確認）。
    </p>,
    <p key="2">
      雑草対策の方法の比べ方は<Link href="/zasso-taisaku/" className={A}>雑草対策の方法比較</Link>、地下茎で広がる草は<Link href="/dokudami-sugina-taisaku/" className={A}>ドクダミ・スギナなどしつこい雑草の対策</Link>、芝生の中の雑草は<Link href="/shibafu-zasso/" className={A}>芝生に雑草が増える</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "広がったギシギシの除草を業者に相談する",
  ctaText: "根が深く抜けない株や、空き地一面に広がったギシギシは、業者に任せると根ごとの除去と処分までまとめて頼めます。",
  faqHeading: "ギシギシの駆除でよくある質問",
  faqs: [
    {
      q: "ギシギシは刈るだけではだめですか？",
      a: "長野県は、花の部分を刈り取ると開花や種子生産を抑えられるが、再び成長して花をつけるため根絶はできないとしています。なくしたい場合は根ごと抜きます。",
    },
    {
      q: "駆除に向いている時期はいつですか？",
      a: "長野県のハンドブックは、花で見分けやすい4〜9月の間に、年1回以上続けて実施するとしています。",
    },
    {
      q: "ギシギシは特定外来生物ですか？",
      a: "いいえ。エゾノギシギシとナガバギシギシは環境省の外来種リストで防除検討外来種とされていますが、特定外来生物等一覧には載っていません（2026年11月29日確認）。",
    },
    {
      q: "抜いたギシギシはどう捨てればよいですか？",
      a: "長野県は、種子が飛散しないよう密閉できるごみ袋などに入れて枯らし、自治体のごみ処理方法に従って処分するとしています。",
    },
  ],
  related: [
    { href: "/hamasuge-kujo/", label: "ハマスゲの駆除", desc: "塊茎ごと掘り取る手順" },
    { href: "/dokudami-sugina-taisaku/", label: "ドクダミ・スギナなどしつこい雑草の対策", desc: "地下で広がる草の考え方" },
    { href: "/himemukashiyomogi-kujo/", label: "ヒメムカシヨモギの駆除", desc: "同じ環境省の資料で整理した外来の雑草" },
    { href: "/shibafu-zasso/", label: "芝生に雑草が増える", desc: "芝地に入り込んだ草の対処" },
    { href: "/zasso-taisaku/", label: "雑草対策の方法比較", desc: "手取り・除草剤・防草シート" },
  ],
};

export default function GishigishiKujoPage() {
  return <KnowArticle data={data} />;
}
