import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kashiwaba-ajisai-sentei/";
const A = "text-[#2D7F3E] underline";
const TOYAMA = "https://www.bgtym.org/fgbank/_wp/wp-content/uploads/2020/11/216niwaki43.pdf";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=128";

export const metadata: Metadata = {
  title: { absolute: "カシワバアジサイの剪定｜花後の7月中に、花から3枚目の葉の上で切る。8月以降は花芽を落とす｜お庭のミカタ" },
  description: "カシワバアジサイの剪定時期（花後の7月中）と切る位置、株を小さくする切り方、若木を枝分かれさせる冬の剪定を、花と緑の銀行（富山県）の樹木医の解説と新潟県都市緑花センターの回答をもとに説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "カシワバアジサイの剪定",
    description: "カシワバアジサイの剪定は花後の7月中に行います。花がついた枝の先端から3枚目の葉の上が、切る位置の目安です。",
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
  slug: "kashiwaba-ajisai-sentei",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "カシワバアジサイの剪定｜花後の7月中に、花から3枚目の葉の上で切る",
  breadcrumbLabel: "カシワバアジサイの剪定",
  tagChips: ["カシワバアジサイ", "アジサイ科", "落葉低木", "花は6〜7月", "紅葉"],
  ldHeadline: "カシワバアジサイの剪定｜花後の7月中に、花から3枚目の葉の上で切る",
  ldDescription: "カシワバアジサイの剪定は花後の7月中に行います。花がついた枝の先端から3枚目の葉の上が、切る位置の目安です。",
  lead: (<>
    <p className="mb-4">カシワバアジサイの剪定は、花が終わった後の<Hl>7月中</Hl>に行います。富山県の公益財団法人 花と緑の銀行の「花緑だより」で、樹木医は「毎年7月下旬までに」剪定すれば毎年花が咲くとし、切る位置は<Hl>花がついた枝の先端から3枚目の葉の上</Hl>を目安としています（出典：<a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">花と緑の銀行 花緑だより216号 カシワバアジサイ</a>、2026年12月23日確認）。</p>
    <p className="mb-4">新潟県都市緑花センターも、7月中旬には切ってよく、<Hl>8月以降に切ると翌年の花がつかなくなる</Hl>と回答しています（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A カシワバアジサイ</a>、2026年12月23日確認）。咲き終わりが分かりにくい花のため、7月中旬を目安に作業を始めます。</p>
  </>),
  conclusionTitle: "花後の7月中に切り、秋以降は花芽を確かめてから整理します。",
  conclusionBody: (<><p className="mt-4">目的によって、切る時期と翌年の花への影響が異なります。</p><>{table(["目的", "時期", "切り方", "翌年の花"], [["毎年花を咲かせる", "花後〜7月下旬", "花の先端から3枚目の葉の上、または花の2〜3節下（新芽の見える節の上）で切る", "咲く"], ["秋に形を整える", "10月半ば以降", "丸くふくらんだ花芽を確認し、花芽より上で切る", "花芽を残せば咲く"], ["株を小さくする", "花後", "全体を強く刈り込む", "期待できない"], ["花を残しながら小さくする", "花後に2年がかり", "1年目は株の半分だけを刈り込む", "刈り込まない半分に咲く"], ["若木の枝数を増やす", "11〜12月", "地際付近で切る", "咲かない"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">花緑だより216号</a>（3枚目の葉・若木の剪定）、<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター</a>（2〜3節下・秋の整理・小さくする方法）。新潟県の回答は鉢植え（高さ150cm）の相談に対するものです（2026年12月23日確認）。</p></></>),
  basicsHeading: "カシワバアジサイの性質と、剪定がなくても育つ理由",
  basicsIntro: (<><p>新潟県都市緑花センターは、枯れた枝や邪魔な枝を取り除く以外の剪定は行わなくてもよいとしています。剪定が必要になるのは、大きさを抑えたいときと、枝数を増やしたいときです。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "高さは1〜2mほど", desc: "北米東南部が原産の落葉低木です。庭に植えやすい大きさに収まります（花と緑の銀行）。" },
    { title: "切らないと枝分かれしにくい", desc: "剪定をせずに育てると、枝が分かれないまま伸びる傾向があります（花と緑の銀行）。" },
    { title: "花は円錐形の大きな房になる", desc: "6月上旬〜7月上旬に、枝先へ長さ15〜30cmほどの房を出します。白い部分はガクが発達した装飾花です（花と緑の銀行）。" },
    { title: "花芽は秋に見分けられる", desc: "10月半ばになると、花後に切った部分の少し下のわきに花芽が確認できます。葉芽は細長く、花芽は丸みがあります（新潟県都市緑花センター）。" },
  ],
  stepsHeading: "花後にカシワバアジサイを剪定する手順",
  stepsIntro: <p>7月中旬から下旬に行う想定です。</p>,
  steps: [
    { title: "咲き終わった房を選ぶ", desc: "装飾花が残っていても、7月中旬を目安に作業を始めます。" },
    { title: "房の下の葉を数える", desc: "先端から3枚目の葉を探し、その葉の付け根に新芽があるかを見ます。" },
    { title: "新芽の上で切る", desc: "芽を傷つけないように、芽のすぐ上の茎を切ります。" },
    { title: "古枝と枯れ枝を地際から抜く", desc: "枯れた枝、古い枝、込み合った枝は、途中で切らずに地際から取り除きます。" },
    { title: "花後の肥料を与える", desc: "新潟県都市緑花センターは、鉢植えの肥料として8月上旬と3月下旬〜4月上旬の緩効性化成肥料を案内しています。" },
  ],
  ngHeading: "カシワバアジサイの花が咲かなくなる切り方",
  ngs: [
    { title: "8月以降に枝先を切りそろえること", desc: "翌年の花芽を失います。時期を過ぎた場合は、10月半ばに花芽を確認できるまで待ちます。" },
    { title: "冬に全体を短く切ること", desc: "花芽も一緒に切り取られます。若木の枝を増やす場合を除いて行いません。" },
    { title: "株全体を一度に刈り込むこと", desc: "翌年の花は期待できません。花を残したい場合は2年に分けます。" },
  ],
  proHeading: "花つきが悪いとき・植える場所を選ぶとき",
  proParas: [
    <p key="0">剪定の時期が合っていても花が少ない場合は、日当たりを確認します。花と緑の銀行は、半日陰から日向を好み、光が足りないと花つきに影響するとしています。植える場所は、夏に土が極端に乾かず、水はけのよいところが向いています。</p>,
    <p key="1">新潟県都市緑花センターは、鉢植えを7月頃から9月中旬まで半日陰に置くよう案内しています。ほかの種類を含むアジサイ全般の切り方は<Link href="/ajisai-sentei-kanri/" className={A}>アジサイの剪定と管理</Link>、鉢の植え替えは<Link href="/ajisai-uekae/" className={A}>アジサイの植え替え</Link>で解説しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 花と緑の銀行「花緑だより」216号（2020年8月）庭木に利用する樹種の特徴と管理 カシワバアジサイ</a></li>
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A カシワバアジサイ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "広がりすぎたカシワバアジサイの整理を業者に相談する",
  ctaText: "複数の株をまとめて小さくしたい場合は、翌年の花を残したいかどうかを伝え、2年に分ける方法も含めて見積もりを比較してご検討ください。",
  faqHeading: "カシワバアジサイの剪定でよくある質問",
  faqs: [
    { q: "カシワバアジサイの剪定はいつまでに行えばよいですか？", a: "7月下旬までが目安です。新潟県都市緑花センターは、8月以降に切ると翌年の花がつかなくなるとしています。" },
    { q: "カシワバアジサイはどこで切りますか？", a: "花がついた枝の先端から3枚目の葉の上が目安です。新潟県都市緑花センターは、花の2〜3節下で、新芽が見えている節の上と案内しています。" },
    { q: "カシワバアジサイを剪定しないとどうなりますか？", a: "枝分かれしないまま伸びる傾向があります。新潟県都市緑花センターは、枯れ枝と邪魔な枝を取り除く以外の剪定は行わなくてもよいとしています。" },
    { q: "冬に切ってしまったカシワバアジサイは咲きますか？", a: "切った枝の花は望めません。花芽は秋にはできているためです。残した枝に丸い花芽があれば、その枝には花が期待できます。" },
  ],
  related: [
    { href: "/pyramid-ajisai/", label: "ピラミッドアジサイの剪定と育て方", desc: "早春に枝を選んで切る" },
    { href: "/annabelle-sentei/", label: "アナベルの剪定", desc: "冬の終わりに地際まで切れる種類" },
    { href: "/viburnum-snowball-sentei/", label: "ビバーナム・スノーボールの剪定", desc: "花の直後に切り、古い幹を更新する" },
    { href: "/ajisai-sentei-kanri/", label: "アジサイの剪定と管理", desc: "種類による花芽の付き方の違い" },
    { href: "/akiiro-ajisai/", label: "秋色アジサイとは", desc: "花を秋まで残す場合の切り方" },
    { href: "/oodemari-sentei/", label: "オオデマリの剪定", desc: "花の直後に切る落葉低木" },
    { href: "/ajisai-byoki/", label: "アジサイの病気", desc: "葉化病と葉の斑点" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "半日陰で育つ植物の選び方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
