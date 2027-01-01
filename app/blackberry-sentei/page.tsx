import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/blackberry-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ブラックベリーの剪定｜実がなった枝は収穫後に地際で切り、新しい枝を4〜6本残す｜お庭のミカタ" },
  description: "ブラックベリーの剪定時期と切り方を解説します。実をつけた枝は収穫後に地際で切り、翌年用の新しい枝を1株に4〜6本残します。夏の先端の摘み取り、早春の枝の長さ、秋にも実がなる品種の切り方も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ブラックベリーの剪定",
    description: "ブラックベリーの収穫後と夏と早春の剪定、残す枝の本数、秋にも実がなる品種の切り方を大学の資料と公的な園芸相談の回答をもとに整理した記事です。",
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
  slug: "blackberry-sentei",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "ブラックベリーの剪定｜収穫後・夏・早春に切る枝と、残す本数の目安",
  breadcrumbLabel: "ブラックベリーの剪定",
  tagChips: ["ブラックベリー", "キイチゴ属", "収穫後", "早春", "誘引"],
  ldHeadline: "ブラックベリーの剪定｜収穫後・夏・早春に切る枝と、残す本数の目安",
  ldDescription: "ブラックベリーの収穫後と夏と早春の剪定、残す枝の本数、秋にも実がなる品種の切り方を大学の資料と公的な園芸相談の回答をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ブラックベリーの剪定は、<Hl>収穫が終わった枝を地際で切る</Hl>ことが基本です。枝の寿命は2年で、1年目は葉だけを伸ばし、2年目に花と実をつけて枯れます（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-blackberries" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Blackberries」</a>、2026年12月30日確認）。</p>
    <p className="mb-4">新潟県都市緑花センターも、古い枝には実がならないため、<Hl>毎年新しい枝をしっかり育てて翌年の実をつける枝にする</Hl>よう回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=567" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ブラックベリー」</a>、同日確認）。1年目の枝と2年目の枝を見分けることが、剪定の出発点です。</p>
  </>),
  conclusionTitle: "収穫後に古い枝を地際で切り、早春に残す枝を4〜6本に絞ります。",
  conclusionBody: (<><p className="mt-4">夏に実がなる一般的な品種では、年に3回の作業があります。</p>{table(["時期", "切る枝", "切り方"], [["早春（芽が動く前）", "傷んだ枝、込み合った枝、横枝", "1株に元気な枝を4〜6本残す。横枝は30〜38cmに切り詰める"], ["夏", "その年に伸びた新しい枝の先", "高さ90cmほどになったら先端を摘む"], ["収穫が終わった後", "実をつけ終えた枝", "地際で切り、庭の外へ片付ける"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-blackberries" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Blackberries」</a>（2026年12月30日確認）。原文の長さ（12〜15インチ、36インチ）をcmに直しています。早春はアイオワ州では3月〜4月初めです。</p></>),
  basicsHeading: "ブラックベリーの枝と品種の種類",
  basicsIntro: <p>品種によって枝の伸び方が異なり、支柱が必要かどうかも変わります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "1年目の枝", desc: "春に株元から伸びる新しい枝です。翌年に実をつけるため、切らずに残します。" },
    { title: "2年目の枝", desc: "横枝を出して実をつけ、収穫後に枯れます。" },
    { title: "立ち性の品種", desc: "枝が上に伸び、支柱がなくても育ちます。とげのある品種が多く、作業には厚手の手袋が必要です。" },
    { title: "半立ち性・つる性の品種", desc: "支柱やフェンスへの誘引が必要です。とげのない品種もあります。" },
  ],
  stepsHeading: "収穫後から早春までの剪定の手順",
  stepsIntro: <p>実がついていた枝に印をつけておくと、葉が落ちた後も見分けられます。</p>,
  steps: [
    { title: "実をつけた枝を見分ける", desc: "横枝に実の跡が残っている枝が2年目の枝です。株元からまっすぐ伸びた枝と分けます。" },
    { title: "2年目の枝を地際で切る", desc: "途中で切らず、株元で切ります。切った枝は庭に残さず片付けます。" },
    { title: "新しい枝を支柱に結ぶ", desc: "つる性の品種は、翌年に実をつける枝をフェンスや支柱に留めます。" },
    { title: "早春に本数を絞る", desc: "芽が動く前に、傷んだ枝と細い枝を切り、4〜6本を残します。" },
    { title: "横枝を短くする", desc: "残した枝から出ている横枝を30〜38cmに切り詰めます。実を大きくするための作業です。" },
  ],
  ngHeading: "実が減る切り方",
  ngs: [
    { title: "冬に全部の枝を地際で切ること", desc: "夏に実がなる品種では、翌年に実をつける枝がなくなります。全部切ってよいのは、その年の枝に実がなる品種だけです。" },
    { title: "古い枝を残しておくこと", desc: "枯れた枝を残すと株が込み合います。収穫が終わったら早めに切ります。" },
    { title: "新しい枝の先を摘まないこと", desc: "先端を摘むと横枝が増え、実のつく部分が多くなります。伸ばしたままでは横枝が増えにくくなります。" },
    { title: "土を乾かしすぎること", desc: "新潟県都市緑花センターは、乾燥に弱い植物と説明しています。鉢植えでは下葉から枯れる原因になります。" },
  ],
  proHeading: "秋にも実がなる品種の切り方と、広がりへの注意",
  proParas: [
    <p key="0">その年に伸びた枝に、夏の終わりから秋に実をつける品種もあります。この品種は、冬の終わりから早春に<Hl>全部の枝を地際で切る</Hl>だけで、ほかの剪定は必要ありません。苗の札で「二季なり」などの表示を確かめてください。品種が分からない株は、1年だけ枝を残し、どの枝に実がなるかを見てから切り方を決めます。</p>,
    <p key="1">日当たりと水はけのよい場所を選びます。アイオワ州立大学は、水のたまりやすい低い場所を避け、株の間を約90cm空けるよう案内しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-blackberries-home-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Blackberries in the Home Garden」</a>）。枝先がしおれて、その下に輪のような傷があるときは、カミキリムシの仲間が原因の場合があります。傷の少し下で切り取り、処分してください。</p>,
    <p key="2">株元の芽のほか、根から芽を出す品種もあります。環境省の過去の資料には、キイチゴ属の植物が国内で野生化した例として、セイヨウヤブイチゴなどが挙げられています（出典：<a href="https://www.env.go.jp/nature/intro/2outline/list/detail_sho.pdf" className={A} target="_blank" rel="noopener noreferrer">環境省「要注意外来生物に係る情報及び注意事項」（PDF）</a>）。離れた場所に出た芽は早めに切り、抜いた株を野外に捨てないでください。同じ仲間の切り方は<Link href="/raspberry-sodatekata/" className={A}>ラズベリーの育て方</Link>、株元の芽の扱いは<Link href="/hikobae-dobukieda/" className={A}>ひこばえの切り方</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-blackberries" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Blackberries」</a>（英語・2023年1月更新。米国アイオワ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/growing-blackberries-home-garden" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Blackberries in the Home Garden」</a>（英語・2026年7月更新）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=567" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ブラックベリー」</a>（6月中旬・6月下旬・9月上旬受付の回答）</li>
        <li><a href="https://www.env.go.jp/nature/intro/2outline/list/detail_sho.pdf" className={A} target="_blank" rel="noopener noreferrer">環境省「要注意外来生物に係る情報及び注意事項」（PDF）</a>（このリストは2015年に廃止され、当時の情報として参照）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "茂りすぎたブラックベリーの整理を業者に相談する",
  ctaText: "広がっている範囲、とげの有無、残したい株の数を伝えます。根の掘り取りと枝の処分まで含まれるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "ブラックベリーの剪定でよくある質問",
  faqs: [
    { q: "ブラックベリーの剪定時期はいつですか？", a: "実をつけた枝は収穫後、残す枝の整理は芽が動く前の早春です。夏には新しい枝の先を摘みます。" },
    { q: "何本の枝を残せばよいですか？", a: "アイオワ州立大学は、1株に元気な枝を4〜6本残すよう案内しています。" },
    { q: "実がなった枝を切らないとどうなりますか？", a: "その枝は枯れます。残しておくと株が込み合うため、収穫後に地際で切ります。" },
    { q: "冬に全部切ってしまいました。実はなりますか？", a: "夏に実がなる品種では、次の年の実は期待できません。春に伸びる枝を育てると、その翌年に実がなります。" },
    { q: "ラズベリーと同じ切り方でよいですか？", a: "2年目の枝に実がなる点は共通です。品種によって切り方が変わるため、いつ実がなるかを先に確かめます。" },
  ],
  related: [
    { href: "/mulberry-sodatekata/", label: "マルベリーの育て方", desc: "植え場所と、1本で実がなる品種" },
    { href: "/cranberry-sodatekata/", label: "クランベリーの育て方", desc: "酸性の湿った土と、夏の暑さ・根の傷みへの備え" },
    { href: "/raspberry-sodatekata/", label: "ラズベリーの育て方", desc: "収穫したい季節で変わる冬の切り方" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/budou-sentei/", label: "ぶどうの剪定", desc: "冬に残す芽の数" },
    { href: "/hikobae-dobukieda/", label: "胴吹き枝・ひこばえとは", desc: "株元の芽の切り方と時期" },
    { href: "/tsurusei-fence-katsuyo/", label: "つる性植物のフェンス活用", desc: "誘引の基本" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
