import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/yamabuki-sentei/";
const A = "text-[#2D7F3E] underline";
const SETAGAYA_6 = "https://www.city.setagaya.lg.jp/documents/4728/29589_6.pdf";
const SETAGAYA_7 = "https://www.city.setagaya.lg.jp/documents/4728/29589_7.pdf";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "ヤマブキの剪定は花の後に｜古い茎を根元から切る株立ちの木、手入れは4〜6月が目安｜お庭のミカタ",
  },
  description:
    "ヤマブキ（山吹）の剪定の時期と切り方を、世田谷区の植栽ガイドブックの樹木一覧と熊本市の公共施設樹木の維持管理ガイドラインの樹種表をもとに整理しました。花の時期、手入れの時期、古い茎の間引き方、植え付けに向く場所を解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ヤマブキの剪定",
    description:
      "熊本市のガイドラインは、ヤマブキは株立ちで剪定時期は5〜6月、自然樹形を生かし古い茎を根元から切り取る程度にするとしています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["科名・樹型", "バラ科・落葉・低木", "—"],
  ["樹形", "—", "株立ち"],
  ["花の時期", "4〜5月（鑑賞時期）", "—"],
  ["手入れ・剪定の時期", "4〜5月（手入時期）", "5〜6月（剪定時期）"],
  ["剪定の仕方", "—", "自然樹形を生かし、古い茎を根元から切り取る程度にする"],
  ["移植の時期", "2月中旬〜3月、11月〜12月上旬（移植しやすく活着がよい）", "—"],
  ["日当たり・土", "半陰を好む。日照は中間（半日影）、乾湿は耐湿性あり、土壌は選ばず", "—"],
  ["そのほか", "若い幹、枝は緑色。花は黄色の一重又は八重", "—"],
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">世田谷区 植栽ガイドブック 樹木一覧</th>
          <th className="border px-2 py-2 text-left">熊本市 ガイドライン</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年12月15日に、世田谷区「建築にともなう緑化のための植栽ガイドブック」の樹木一覧（PDF）のヤマブキの行と、熊本市「公共施設樹木の維持管理ガイドライン」（PDF）の「熊本平野部の主要樹種の特徴」のヤマブキの行を開き、当サイトで項目ごとに並べました。◎○△の記号は同じガイドブックの凡例（掲載樹種特性表の見方）にしたがって言葉に置き換えています。「—」はその資料に記載がない項目です。時期は地域によって前後します。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "yamabuki-sentei",
  published: "2026-12-15",
  updatedLabel: "2026年12月15日",
  h1: "ヤマブキの剪定は花の後に｜古い茎を根元から切る株立ちの木、手入れは4〜6月が目安",
  breadcrumbLabel: "ヤマブキの剪定",
  tagChips: ["ヤマブキ", "山吹", "剪定時期", "株立ち", "花木の剪定"],
  ldHeadline: "ヤマブキの剪定は花の後に｜古い茎を根元から切る株立ちの木、手入れは4〜6月が目安",
  ldDescription: "ヤマブキの剪定の時期と切り方を、世田谷区と熊本市の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        ヤマブキは、根元から何本もの茎が立ち上がる株立ちの落葉低木です。熊本市のガイドラインは、ヤマブキの<Hl>剪定時期を5〜6月とし、自然樹形を生かし、古い茎を根元から切り取る程度にする</Hl>としています（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a>、2026年12月15日確認）。
      </p>
      <p>
        世田谷区の植栽ガイドブックの樹木一覧は、ヤマブキの<Hl>花の時期を4〜5月、手入れの時期を4〜5月</Hl>としています（出典：<a href={SETAGAYA_7} className={A} target="_blank" rel="noopener noreferrer">世田谷区 植栽ガイドブック 樹木一覧（PDF）</a>、2026年12月15日確認）。花が終わったら、古くなった茎を根元から間引くのが基本です。
      </p>
    </>
  ),
  conclusionTitle: "花が終わった4〜6月に、古くなった茎を根元から切って間引きます。枝先をそろえて刈り込むのではなく、株立ちの自然な形を残します。",
  conclusionBody: (
    <>
      <p>世田谷区と熊本市の資料にあるヤマブキの記載は次のとおりです。</p>
      {table}
    </>
  ),
  basicsHeading: "ヤマブキの剪定について確認しておきたい4つの点",
  basicsIntro: <p>世田谷区と熊本市の資料にある内容を項目ごとに整理しました。</p>,
  basicsLabel: "特徴",
  basics: [
    {
      title: "株立ちの木",
      desc: "熊本市のガイドラインは、ヤマブキの樹形を株立ちとしています。根元から出る茎の本数で株の大きさが決まります。",
    },
    {
      title: "剪定は花の後",
      desc: "世田谷区の一覧は花の時期を4〜5月、手入れの時期を4〜5月とし、熊本市のガイドラインは剪定時期を5〜6月としています。花が終わってから切ります。",
    },
    {
      title: "古い茎を根元から切る",
      desc: "熊本市のガイドラインは、自然樹形を生かし、古い茎を根元から切り取る程度にするとしています。",
    },
    {
      title: "半日陰でも育つ",
      desc: "世田谷区の一覧は、ヤマブキは半陰を好むとし、日照の欄を中間（半日影）、土壌を選ばずとしています。若い幹や枝は緑色で、花は黄色の一重又は八重としています。",
    },
  ],
  stepsHeading: "ヤマブキの剪定の手順",
  stepsIntro: <p>資料にある時期と切り方を、作業の順に並べました。</p>,
  steps: [
    {
      title: "花が終わるのを待つ",
      desc: "花の時期は4〜5月とされています。花が終わった後、手入れの時期（世田谷区 4〜5月・熊本市 5〜6月）に作業します。",
    },
    {
      title: "古い茎を見分ける",
      desc: "世田谷区の一覧は若い幹や枝は緑色としています。根元の茎のうち、古くなったものから切る候補にします。",
    },
    {
      title: "古い茎を根元から切る",
      desc: "熊本市のガイドラインにあるとおり、古い茎を根元から切り取ります。株の中が混み合っている場合は、間引く本数を増やします。",
    },
    {
      title: "株の形はそのまま残す",
      desc: "自然樹形を生かすとされているため、残した茎の先をそろえて刈り込むことはしません。",
    },
  ],
  ngHeading: "ヤマブキの剪定で避けたいこと",
  ngs: [
    {
      title: "株全体を同じ高さに刈り込むことは避けます",
      desc: "熊本市のガイドラインは、自然樹形を生かし、古い茎を根元から切り取る程度にするとしています。",
    },
    {
      title: "古い茎を残したまま新しい茎を切ることは避けます",
      desc: "根元から切るのは古い茎です。若い緑色の茎は残します。",
    },
    {
      title: "植え替えを夏に行うことは避けます",
      desc: "世田谷区の一覧は、移植の時期を2月中旬〜3月と11月〜12月上旬としています。植え替えはこの時期に行います。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      株が大きく広がって茎が密集している場合や、ほかの庭木とあわせて手入れしたい場合は、剪定を行う業者に相談してください。記号の意味は<a href={SETAGAYA_6} className={A} target="_blank" rel="noopener noreferrer">世田谷区 植栽ガイドブック「掲載樹種特性表の見方」（PDF）</a>によります（2026年12月15日確認）。
    </p>,
    <p key="2">
      同じように花の後に切る花木は<Link href="/yukiyanagi-sentei/" className={A}>ユキヤナギの剪定</Link>に、剪定の時期の考え方は<Link href="/sentei-jiki/" className={A}>庭木の剪定時期</Link>にまとめています。
    </p>,
    <div key="3" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月15日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={SETAGAYA_7} className={A} target="_blank" rel="noopener noreferrer">世田谷区 建築にともなう緑化のための植栽ガイドブック 樹木一覧（PDF）</a></li>
        <li><a href={SETAGAYA_6} className={A} target="_blank" rel="noopener noreferrer">世田谷区 建築にともなう緑化のための植栽ガイドブック 掲載樹種特性表の見方（PDF）</a></li>
        <li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "ヤマブキや花木の剪定を業者に相談する",
  ctaText: "大きく広がった株の間引きや、ほかの庭木とあわせた剪定は、対応できる業者を比較して相談できます。",
  faqHeading: "ヤマブキの剪定でよくある質問",
  faqs: [
    {
      q: "ヤマブキの剪定時期はいつですか？",
      a: "世田谷区の植栽ガイドブックは手入れの時期を4〜5月、熊本市のガイドラインは剪定時期を5〜6月としています。花が終わった後に切ります。",
    },
    {
      q: "ヤマブキはどこを切ればよいですか？",
      a: "熊本市のガイドラインは、自然樹形を生かし、古い茎を根元から切り取る程度にするとしています。",
    },
    {
      q: "ヤマブキは日陰でも育ちますか？",
      a: "世田谷区の一覧は、ヤマブキは半陰を好むとし、日照の欄を中間（半日影）としています。",
    },
    {
      q: "ヤマブキの植え替えはいつがよいですか？",
      a: "世田谷区の一覧は、移植の時期を2月中旬〜3月と11月〜12月上旬とし、移植しやすく活着がよい木としています。",
    },
  ],
  related: [
    { href: "/yukiyanagi-sentei/", label: "ユキヤナギの剪定", desc: "花が終わった直後に切る" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期", desc: "樹種ごとの考え方" },
    { href: "/abelia-sentei/", label: "アベリアの剪定", desc: "低木の手入れ" },
    { href: "/kyou-sentei/", label: "強剪定とは", desc: "太い枝を切り詰めるときの注意" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
