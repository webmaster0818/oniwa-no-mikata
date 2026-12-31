import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/ajisai-uekae/";
const A = "text-[#2D7F3E] underline";
const SAKAI = "https://water.city.sakai.lg.jp/material/files/group/15/1ajisainosodatekata.pdf";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";
const NAGOYA = "https://hananowa.city.nagoya.jp/wp-content/uploads/2025/07/%E8%8A%B1%E5%A3%87%E3%81%A5%E3%81%8F%E3%82%8A%E3%81%AE%E3%83%92%E3%83%B3%E3%83%88%EF%BC%91%EF%BC%92%E3%81%8B%E6%9C%88_7%E6%9C%88_%E3%82%A2%E3%82%B8%E3%82%B5%E3%82%A4%E3%81%AE%E8%82%B2%E3%81%A6%E6%96%B9.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "アジサイの植え替え｜時期は葉が落ちている11月〜3月頃、鉢植えは2〜3年に一度。土は赤玉土7・腐葉土3が目安｜お庭のミカタ",
  },
  description:
    "アジサイの植え替えの時期と頻度、土の配合、植え替え後の水やりと肥料を、堺市・大和市・なごや花の環ネットの資料をもとに整理しました。資料ごとの時期の違いと、地植えにする場合の場所の選び方もまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "アジサイの植え替え",
    description:
      "堺市の資料は、鉢植えのアジサイは根詰まりを起こしやすいため2〜3年に一度の植え替えを勧め、時期は11月〜翌年の3月頃までとしています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const JIKI_ROWS: string[][] = [
  ["植え替えの時期", "11月〜翌年の3月頃まで。地植えをする場合も同様の時期", "堺市"],
  ["植え替えの時期", "葉が落ちている間ならいつでも良い。10〜11月か2〜3月が良い", "大和市"],
  ["頻度", "鉢植えは根詰まりを起こしやすいため、2〜3年に一度", "堺市"],
  ["土", "水はけと水もちのよい土。鹿沼土や赤玉土と腐葉土を混合したものなど", "堺市"],
  ["土の配合", "赤玉小粒7・腐葉土（堆肥）3＋元肥", "なごや花の環ネット"],
  ["置き場所", "半日程度日の当たる場所が理想。寒風にさらされる場所は避ける", "堺市"],
  ["水やり", "春から秋は土の表面が乾いたら、鉢底から流れ出るくらい与える", "なごや花の環ネット"],
];

const jiki = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">資料にある内容</th>
          <th className="border px-2 py-2 text-left">資料</th>
        </tr>
      </thead>
      <tbody>
        {JIKI_ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">2026年12月15日に、堺市・大和市・なごや花の環ネットの資料（いずれもPDF）を開き、当サイトで項目ごとに並べました。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "ajisai-uekae",
  published: "2026-12-15",
  updatedLabel: "2026年12月15日",
  h1: "アジサイの植え替え｜時期は葉が落ちている11月〜3月頃、鉢植えは2〜3年に一度。土は赤玉土7・腐葉土3が目安",
  breadcrumbLabel: "アジサイの植え替え",
  tagChips: ["アジサイ", "植え替え", "鉢植え", "用土", "時期"],
  ldHeadline: "アジサイの植え替え｜時期は葉が落ちている11月〜3月頃、鉢植えは2〜3年に一度。土は赤玉土7・腐葉土3が目安",
  ldDescription: "アジサイの植え替えの時期・頻度・土・植え替え後の管理を、市の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        鉢植えのアジサイの植え替えは、葉が落ちている時期に行います。堺市の資料は、<Hl>時期を11月〜翌年の3月頃まで、頻度を2〜3年に一度</Hl>としています（出典：<a href={SAKAI} className={A} target="_blank" rel="noopener noreferrer">堺市 アジサイの育て方（PDF）</a>、2026年12月15日確認）。
      </p>
      <p>
        大和市の園芸相談の事例も、葉が落ちている間ならいつでも良く、10〜11月か2〜3月が良いと回答しています（出典：<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>、2026年12月15日確認）。花が咲いている時期に買った鉢は、花後に剪定を済ませ、落葉を待って植え替えます。
      </p>
    </>
  ),
  conclusionTitle: "植え替えは葉が落ちている11月〜3月頃に行い、鉢植えは2〜3年に一度を目安にします。土は赤玉土の小粒7に腐葉土3の割合で、水はけと水もちを両立させます。",
  conclusionBody: (
    <>
      <p className="mt-4">3つの資料にある植え替えの内容は次のとおりです。</p>
      {jiki}
    </>
  ),
  basicsHeading: "アジサイの植え替えの前に確認しておきたい4つの点",
  basicsIntro: <p>時期・土・場所・花芽について、資料にある内容を整理しました。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "根詰まりを起こしやすい",
      desc: "堺市の資料は、鉢植えのアジサイは根詰まりを起こしやすいため、2〜3年に一度の植え替えを勧めています。水がしみ込みにくくなった鉢は、植え替えの時期を待って作業します。",
    },
    {
      title: "花芽は夏の終わりにできる",
      desc: "なごや花の環ネットの資料は、ガクアジサイやセイヨウアジサイなどは前年に伸びた枝に8月下旬頃花芽が付くとしています。冬の植え替えのときに枝先を切り詰めると、翌年の花が減ります。",
    },
    {
      title: "寒風で枝先が枯れる",
      desc: "堺市の資料は、寒風にさらされると枝の先端から枯れていくとしています。冬に植え替えた鉢は、風の当たらない場所に置きます。",
    },
    {
      title: "土の酸度で花色が変わる",
      desc: "堺市の資料は、土が酸性であれば青色に、アルカリ性であれば赤色に変化し、白系の品種や西洋系のアジサイはほとんど色が変化しないとしています。",
    },
  ],
  stepsHeading: "アジサイの植え替えの手順",
  stepsIntro: <p>時期の見極めから植え替え後の管理までを、順に並べました。</p>,
  steps: [
    {
      title: "花後の剪定を先に済ませる",
      desc: "なごや花の環ネットの資料は、前年の枝に花が咲く種類の剪定を花後の7月中としています。植え替えの時期には、枯れた枝の整理だけにとどめます。",
    },
    {
      title: "葉が落ちるのを待つ",
      desc: "11月以降、葉が落ちてから作業します。大和市の事例は10〜11月か2〜3月を挙げています。",
    },
    {
      title: "水はけと水もちのよい土を用意する",
      desc: "赤玉土の小粒7、腐葉土3の割合に元肥を加えます。赤い花の色を出したい場合について、大和市の事例は苦土石灰を使って植え付けると良いと回答しています。",
    },
    {
      title: "根を傷めないように土を落として植える",
      desc: "堺市の資料は、株分けの方法として、根を傷つけないように手で土を落とすとしています。植え替えでも同じように扱い、鉢底に根が回っている場合は一回り大きな鉢を選びます。",
    },
    {
      title: "水を与え、風の当たらない場所に置く",
      desc: "植えた直後は、鉢底から流れ出るまで水を与えます。なごや花の環ネットの資料は、冬も土の様子を見て、乾いていたらたっぷり水やりをするとしています。",
    },
    {
      title: "12月〜2月に肥料を与える",
      desc: "堺市の資料は、花後1か月ほどしたころと、12月から2月の寒い時期に、油かすの固形肥料や化成肥料を与えるとしています。植え替えのときに元肥を入れた鉢は、重ねて与えすぎないようにします。",
    },
  ],
  ngHeading: "アジサイの植え替えで避けたいこと",
  ngs: [
    {
      title: "葉が茂っている時期に根をくずすことは避けます",
      desc: "2つの市の資料は、いずれも葉が落ちている時期を植え替えの時期としています。夏に鉢が乾きやすい場合は、水やりを1日2回以上に増やして落葉を待ちます。",
    },
    {
      title: "植え替えのついでに枝先を切り詰めることは避けます",
      desc: "大和市の事例は、8〜12月に剪定すると、できた花芽がなくなり、翌年の開花が望めなくなると回答しています。",
    },
    {
      title: "暗い日陰に植えることは避けます",
      desc: "堺市の資料は、日の当たらない場所では花つきが悪くなるとし、半日程度日の当たる場所を理想としています。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      大株に育った地植えのアジサイを別の場所へ移す作業は、掘り上げと運搬に人手がかかるため、業者に相談してください。掘り上げの考え方は<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植の基礎知識</Link>に整理しています。
    </p>,
    <p key="2">
      鉢から庭へ下ろす場合の場所選びと手順は<Link href="/hachiue-jiue-uekae/" className={A}>鉢植えから地植えへの植え替え</Link>に、花後の切り方は<Link href="/ajisai-sentei-kanri/" className={A}>アジサイの剪定と管理</Link>にまとめています。夏と冬の水やりは、なごや花の環ネットの資料によります（出典：<a href={NAGOYA} className={A} target="_blank" rel="noopener noreferrer">なごや花の環ネット 花壇づくりのヒント12か月 7月 アジサイの育て方（PDF）</a>、2026年12月15日確認）。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月15日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={SAKAI} className={A} target="_blank" rel="noopener noreferrer">堺市 アジサイの育て方（PDF）</a></li>
        <li><a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a></li>
        <li><a href={NAGOYA} className={A} target="_blank" rel="noopener noreferrer">なごや花の環ネット 花壇づくりのヒント12か月 7月 アジサイの育て方（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "アジサイの移植や剪定を業者に相談する",
  ctaText: "大きくなった株の移植や、数の多い植え込みの剪定は、対応できる業者を比較して相談できます。",
  faqHeading: "アジサイの植え替えでよくある質問",
  faqs: [
    {
      q: "アジサイの植え替えはいつ行いますか？",
      a: "堺市の資料は11月〜翌年の3月頃まで、大和市の園芸相談の事例は葉が落ちている間で、10〜11月か2〜3月が良いとしています。",
    },
    {
      q: "何年ごとに植え替えますか？",
      a: "堺市の資料は、鉢植えは根詰まりを起こしやすいため、2〜3年に一度の植え替えを勧めています。",
    },
    {
      q: "植え替えの土は何を使いますか？",
      a: "なごや花の環ネットの資料は、土を配合する場合の割合を赤玉小粒7、腐葉土（堆肥）3に元肥としています。堺市の資料は、鹿沼土や赤玉土と腐葉土を混合したものなどを挙げています。",
    },
    {
      q: "花が咲いている鉢をすぐに植え替えてもよいですか？",
      a: "2つの市の資料は、葉が落ちている時期を植え替えの時期としています。花の時期は水切れに注意して管理し、花後に剪定してから、落葉後に植え替えてください。",
    },
    {
      q: "植え替えたら花が咲かなくなりました。なぜですか？",
      a: "堺市の資料は、花が咲かない原因として、剪定の時期や場所の間違い、日陰、肥料不足、肥料の与えすぎ、寒さで花芽が枯れたことなどを挙げています。植え替えの前後の剪定と置き場所を確かめてください。",
    },
  ],
  related: [
    { href: "/yamaajisai-sentei/", label: "ヤマアジサイの剪定", desc: "花の下1節を切り、古い枝は株元から更新" },
    { href: "/annabelle-sentei/", label: "アナベルの剪定", desc: "冬の終わりに地際まで切れる種類" },
    { href: "/kashiwaba-ajisai-sentei/", label: "カシワバアジサイの剪定", desc: "花後の7月中に3枚目の葉の上で切る" },
    { href: "/akiiro-ajisai/", label: "秋色アジサイとは", desc: "秋に色が変わる仕組み" },
    { href: "/ajisai-sentei-kanri/", label: "アジサイの剪定と管理", desc: "花後の切り方と花芽" },
    { href: "/ajisai-byoki/", label: "アジサイの病気", desc: "葉化病と葉の斑点" },
    { href: "/hachiue-jiue-uekae/", label: "鉢植えから地植えへの植え替え", desc: "庭に下ろす前の確認事項" },
    { href: "/niwaki-ishoku/", label: "庭木の植え替え・移植の基礎知識", desc: "適期と根回し" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "アジサイは挿し木がしやすい木" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
