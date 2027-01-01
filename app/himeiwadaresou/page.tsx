import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/himeiwadaresou/";
const A = "text-[#2D7F3E] underline";
const ENV_LIST2 = "https://www.env.go.jp/nature/intro/2outline/list/list_plants.xlsx";
const ENV_LIST1 = "https://www.env.go.jp/nature/intro/2outline/list/list.pdf";
const ENV_POLICY = "https://www.env.go.jp/nature/intro/2outline/list/gaiyou_v2.pdf";
const ENV_TOKUTEI = "https://www.env.go.jp/nature/intro/2outline/list.html";

export const metadata: Metadata = {
  title: {
    absolute: "ヒメイワダレソウを庭に植える前に｜環境省の外来種リスト第2版では「防除推進外来種」、茎の切れ端からも増える｜お庭のミカタ",
  },
  description:
    "ヒメイワダレソウの性質と植える前の注意点を、環境省の外来種リスト第2版（2026年9月11日）と第1版（2015年）を比べて整理しました。リスト上の区分、植えられない場所かどうか、庭で広げないための管理をまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ヒメイワダレソウ",
    description:
      "環境省の外来種リスト第2版は、ヒメイワダレソウとその雑種を「防除推進外来種」とし、植物体の断片で繁殖するとしています。特定外来生物ではありません。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["リスト上の名前", "ヒメイワダレソウ（ヒメイワダレ）", "外来イワダレソウ類（ヒメイワダレソウおよびそれらが関与した雑種）"],
  ["区分", "重点対策外来種", "防除推進外来種"],
  ["定着段階・分布の記載", "小笠原・南西諸島", "本州、四国、九州、南西諸島の各地で局所的に分布。定着初期／限定分布"],
  ["問題となる環境", "河原や草原", "河原や草原、イワダレソウの生育地周辺"],
  ["対策優先度の要件", "①生態系への影響・被害、②生物多様性保全上重要な地域への侵入・定着", "①②（同じ）"],
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">第1版（2015年3月26日）</th>
          <th className="border px-2 py-2 text-left">第2版（2026年9月11日）</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.join("|")}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年12月13日に、環境省「我が国の生態系等に被害を及ぼすおそれのある外来種リスト」の第1版（PDF）と第2版（植物のExcel）を開き、ヒメイワダレソウの行を当サイトで並べました。区分の名称は版によって異なります。第2版の「防除推進外来種」は、総合対策外来種のうち被害の深刻度の基準に当たるものです。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "himeiwadaresou",
  published: "2026-12-13",
  updatedLabel: "2026年12月13日",
  h1: "ヒメイワダレソウを庭に植える前に｜環境省の外来種リスト第2版では「防除推進外来種」、茎の切れ端からも増える",
  breadcrumbLabel: "ヒメイワダレソウ",
  tagChips: ["ヒメイワダレソウ", "グランドカバー", "外来種", "防除推進外来種", "雑草対策"],
  ldHeadline: "ヒメイワダレソウを庭に植える前に｜環境省の外来種リスト第2版では「防除推進外来種」、茎の切れ端からも増える",
  ldDescription:
    "ヒメイワダレソウの外来種としての扱いと、庭で管理する際の注意点を、環境省の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        ヒメイワダレソウは、地面を低く覆う南米原産の植物です。在来種のイワダレソウとともに、法面や畦畔、公園などの緑化に利用されています。一方、環境省の外来種リスト第2版では、<Hl>雑種を含めて「防除推進外来種」</Hl>に区分されています（出典：<a href={ENV_LIST2} className={A} target="_blank" rel="noopener noreferrer">環境省 外来種リスト第2版 植物（Excel）</a>、2026年12月13日確認）。
      </p>
      <p>
        <Hl>特定外来生物ではないため、庭に植えることは外来生物法で禁止されていません</Hl>。ただし、同じリストは茎などの<Hl>断片で繁殖する</Hl>とし、海浜や河原などに侵入するおそれのある場所には持ち込まないよう求めています。本記事では、植えるかどうかの判断と、植えた後の管理を整理します。
      </p>
    </>
  ),
  conclusionTitle: "川・海岸・草原に近い庭では植えない選択が安全です。住宅地の庭で使う場合は、縁を区切り、刈った茎を庭の外に出さない管理が前提になります。",
  conclusionBody: (
    <>
      <p>環境省のリストは2026年9月に改定され、ヒメイワダレソウの扱いが次のように変わりました。</p>
      {table}
      <p className="mt-4">
        大きな変更点は、<Hl>対象に雑種（園芸品種）が加わったこと</Hl>と、分布の記載が本州・四国・九州まで広がったことです。備考欄には、園芸品種が野外へ逸出した場合、生態系への影響がヒメイワダレソウよりも大きいことが大阪府で確認されていると書かれています。
      </p>
    </>
  ),
  basicsHeading: "植える前に確認したいヒメイワダレソウの性質",
  basicsIntro: <p>環境省のリスト第2版に書かれている内容から、庭での利用に関わるものを選びました。</p>,
  basicsLabel: "性質",
  basics: [
    {
      title: "高さ0.3mほどの小低木",
      desc: "草のように見えますが、リストの形態欄は「0.3m、小低木」です。昭和初年（1926年）に園芸植物として渡来しました。",
    },
    {
      title: "切れ端、株分け、挿し芽、種のいずれでも増える",
      desc: "植物体の断片で繁殖し、株分けや挿し芽で容易に増やせるとされています。種でも繁殖します。刈り取った茎の扱いが管理の中心になります。",
    },
    {
      title: "寒さには弱く、乾き気味の粗い土に合う",
      desc: "耐寒性は弱く、粗い土壌で乾燥気味に栽培するとされています。寒冷地では冬に傷むことを見込んでおきます。",
    },
    {
      title: "在来のイワダレソウと交雑する可能性がある",
      desc: "在来種のイワダレソウと雑種を作る可能性があるため、その生育地の周辺には持ち込まないよう求めています。",
    },
    {
      title: "法面や畦畔の緑化にも使われてきた",
      desc: "在来種のイワダレソウとともに、法面・畦畔・公園などの緑化に利用されているとされています。利用の実績があることと、広がったときの影響は分けて考えます。",
    },
  ],
  stepsHeading: "庭で使う・減らすときの手順",
  stepsIntro: <p>リストの性質の記載をもとに、当サイトで家庭の庭の作業に置き換えました。</p>,
  steps: [
    {
      title: "庭の周りの環境を見る",
      desc: "河川敷、海岸、草原、水路、田畑に接する庭では、別の植物を選びます。地面を覆う植物の選び方は、場所の日当たりと踏まれる頻度から考えます。",
    },
    {
      title: "広げる範囲を先に区切る",
      desc: "隣地や道路との境、花壇との間に縁石や仕切り材を入れます。仕切りを越えた茎は、根付く前に切り戻します。",
    },
    {
      title: "刈った茎は、その日のうちに袋へ入れる",
      desc: "断片からも増えるため、刈った茎を庭の隅や空き地に積みません。袋に入れ、自治体の区分に従って処分します。",
    },
    {
      title: "なくしたいときは、根の付いた茎ごと掘り取る",
      desc: "地面をはう茎から根が出ているため、上だけを刈っても残ります。少しずつ区画を決めて掘り取り、数週間おきに芽を確認します。",
    },
  ],
  ngHeading: "ヒメイワダレソウで避けたいこと",
  ngs: [
    {
      title: "川沿いや海辺の土地に植えることは避けます",
      desc: "環境省は、海浜や河原などに侵入するおそれのある場所には持ち込まないとしています。",
    },
    {
      title: "残った苗や刈った茎を、野外に捨てることは避けます",
      desc: "切れ端から根付き、庭の外で広がるおそれがあります。",
    },
    {
      title: "花壇や他の草花と同じ区画に植えることは避けます",
      desc: "横に広がって地面を覆うため、低い草花と区別して管理しにくくなります。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      広い面積に広がったヒメイワダレソウを別の植物や防草シートに替える場合は、掘り取りと処分の量が多くなるため、造園・草刈りの業者に相談してください。見積もりでは、根の付いた茎まで取り除くか、刈った茎を持ち帰るかを確認します。
    </p>,
    <p key="2">
      区分の意味は<a href={ENV_POLICY} className={A} target="_blank" rel="noopener noreferrer">環境省 外来種リスト第2版 作成の基本方針（PDF）</a>、2015年の記載は<a href={ENV_LIST1} className={A} target="_blank" rel="noopener noreferrer">環境省 外来種リスト第1版（PDF）</a>、外来生物法の規制対象は<a href={ENV_TOKUTEI} className={A} target="_blank" rel="noopener noreferrer">環境省 特定外来生物等一覧</a>によります（いずれも2026年12月13日確認）。
    </p>,
    <p key="3">
      代わりの方法は<Link href="/groundcover-erabikata/" className={A}>グランドカバープランツの選び方</Link>、<Link href="/shibafu-towa/" className={A}>芝生の種類と特徴</Link>、<Link href="/bousou-sheet/" className={A}>防草シート</Link>で比べられます。
    </p>,
  ],
  ctaHeading: "庭の雑草対策やグランドカバーの植え替えを相談する",
  ctaText: "広がりすぎた植物の撤去と、その後の雑草対策をまとめて相談できる業者を比較できます。",
  faqHeading: "ヒメイワダレソウでよくある質問",
  faqs: [
    {
      q: "ヒメイワダレソウは植えてはいけない植物ですか？",
      a: "外来生物法の特定外来生物ではないため、庭に植えること自体は禁止されていません。ただし、環境省のリストでは防除推進外来種に区分され、海浜や河原などに侵入するおそれのある場所には持ち込まないよう求めています。",
    },
    {
      q: "園芸品種なら問題ありませんか？",
      a: "第2版のリストは、ヒメイワダレソウが関与した雑種も対象にしています。園芸品種が野外へ逸出した場合の影響は、ヒメイワダレソウよりも大きいことが大阪府で確認されているとしています。",
    },
    {
      q: "雑草対策になりますか？",
      a: "地面を密に覆う植物は、土に届く光を減らして雑草を生えにくくします。覆うまでの間は草取りが必要で、その後は広がりを抑える手入れが必要です。",
    },
    {
      q: "刈った茎はどう処分しますか？",
      a: "切れ端でも増えるため、袋に入れて自治体の区分に従って出します。庭の外に積んだり、捨てたりしないでください。",
    },
  ],
  related: [
    { href: "/konishikisou-kujo/", label: "コニシキソウの駆除", desc: "白い汁に触れない抜き方" },
    { href: "/lamium-sodatekata/", label: "ラミウムの育て方", desc: "半日陰を覆う斑入りの多年草" },
    { href: "/groundcover-erabikata/", label: "グランドカバープランツの選び方", desc: "場所に合う地被植物の考え方" },
    { href: "/bousou-sheet/", label: "防草シート", desc: "植物を使わない雑草対策" },
    { href: "/zasso-taisaku/", label: "雑草対策", desc: "庭の雑草対策の方法を比較" },
    { href: "/himemukashiyomogi-kujo/", label: "ヒメムカシヨモギの駆除", desc: "同じ環境省の資料で整理した外来の雑草" },
    { href: "/shibafu-towa/", label: "芝生とは", desc: "芝生の種類と特徴" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
