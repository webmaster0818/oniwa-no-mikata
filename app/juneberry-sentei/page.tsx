import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/juneberry-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ジューンベリーの剪定｜基本は不要、小さくするなら古い幹を株元で切り、数本を残す｜お庭のミカタ" },
  description: "ジューンベリーの剪定時期と切り方を解説します。特別な剪定はいらず、内側に向かう弱い枝を付け根で切る程度です。小さくしたいときは株元から出た幹を数本残し、大きく育った幹を切ります。ひこばえの扱いも説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ジューンベリーの剪定",
    description: "ジューンベリーの剪定時期、株立ちを小さく保つ幹の入れ替え、ひこばえの扱い、病気の枝の切り方を公的な資料をもとに整理した記事です。",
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
  slug: "juneberry-sentei",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "ジューンベリーの剪定｜切る時期、株立ちを小さく保つ方法、ひこばえの扱い",
  breadcrumbLabel: "ジューンベリーの剪定",
  tagChips: ["ジューンベリー", "バラ科", "落葉樹", "株立ち", "ひこばえ"],
  ldHeadline: "ジューンベリーの剪定｜切る時期、株立ちを小さく保つ方法、ひこばえの扱い",
  ldDescription: "ジューンベリーの剪定時期、株立ちを小さく保つ幹の入れ替え、ひこばえの扱い、病気の枝の切り方を公的な資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ジューンベリーは、<Hl>毎年の剪定が欠かせない木ではありません</Hl>。新潟県都市緑花センターは「特別に剪定という程のことはいらない」と回答し、切るとしても株の内側に向かう弱い枝を付け根から取り除くくらいとしています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=329" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ジューンベリー」</a>、2026年12月29日確認）。</p>
    <p className="mb-4">木を小さく保ちたいときは、枝先を刈り込まず、<Hl>大きく育った幹を株元で切って若い幹に替えます</Hl>。鉢植えの枝を整える時期は、同センターの回答では実が終わった後です。</p>
  </>),
  conclusionTitle: "枝先は刈り込まず、込んだ枝と古い幹を付け根から減らします。",
  conclusionBody: (<><p className="mt-4">目的ごとに、切る場所と時期を分けました。</p>{table(["目的", "切る場所", "時期の目安"], [["形を整える", "株の内側に向かう弱い枝を付け根から", "実が終わった後（鉢植えへの回答）"], ["小さくする", "株元から出た幹を数本残し、大きく育った幹を切る", "回答に時期の記載なし。落葉期は幹の並びを確かめやすい"], ["ひこばえを減らす", "土の表面のすぐ下、付け根から", "落葉期。必要に応じて生育期にも"], ["病気で黒く枯れた枝を除く", "傷んだ部分を切り取る", "夏。切るたびに刃を消毒する"]])}<p className="text-xs mt-2 text-gray-600">出典：形・小さくする方法は<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=329" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ジューンベリー」</a>、ひこばえと病気の枝は<a href="https://yardandgarden.extension.iastate.edu/how-to/serviceberries" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Serviceberries」</a>（いずれも2026年12月29日確認）。後者は米国アイオワ州の気候を前提とした解説です。</p></>),
  basicsHeading: "剪定の前に知っておきたいジューンベリーの性質",
  basicsIntro: <p>北米に分布するザイフリボク属には30以上の種があり、6月に実が熟す種類がジューンベリーと呼ばれます（アイオワ州立大学）。種類によって育つ高さが違うため、苗の札で品種を確かめておくと、剪定の量を見積もれます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "種類によって高さが大きく違う", desc: "アイオワ州立大学の表では、ラマルキー種は15〜25フィート（約4.6〜7.6m）、アルニフォリア種は3〜15フィート（約0.9〜4.6m）です。" },
    { title: "株元から新しい幹が出る種類がある", desc: "地下から芽を出して広がる種類があり、株立ちの若い幹として育てることも、付け根で切って減らすこともできます。" },
    { title: "日当たりがよいほど花と実が増える", desc: "日なたから半日陰で、水はけがよく適度に湿った土が向くとされています。枝が込んで日が入らないときは、間引く剪定が役立ちます。" },
    { title: "植えてすぐは実が少ない", desc: "ケンタッキー大学の資料では、実がなり始めるのは植え付けから2〜4年後です。若い木は切る枝を少なくして育てます。" },
  ],
  stepsHeading: "ジューンベリーを小さく保つ剪定の手順",
  stepsIntro: <p>株元から何本も幹が出ている株立ちを前提にした手順です。幹が1本の木は、幹を切ると樹形が戻らないため、枝の間引きにとどめます。</p>,
  steps: [
    { title: "株元の幹を数え、残す幹を決める", desc: "太さの違う幹を数本選びます。若い幹を残しておくと、次に入れ替えるときに使えます。" },
    { title: "大きく育った幹を株元で切る", desc: "新潟県都市緑花センターが、コンパクトにしたいという相談に回答している方法です。一度に何本も切らず、1本ずつ様子を見ます。" },
    { title: "内側に向かう弱い枝を付け根から切る", desc: "枝の途中で止めず、付け根で切ります。" },
    { title: "不要なひこばえを取り除く", desc: "土を少しよけ、付け根から切ります。株元に光と風が入り、葉の病気を抑えることにもつながります。" },
    { title: "離れて全体を見る", desc: "垂れた枝が気になる場合も、原則は自然に育ててよいとされています。どうしても地面に付くときは支柱で支えます。" },
  ],
  ngHeading: "ジューンベリーの剪定で避けたいこと",
  ngs: [
    { title: "冬に枝先を一律に刈り込むこと", desc: "春に咲く木のため、枝先を全体に刈ると花と実が減ります。アイオワ州立大学も、春に咲く低木の剪定は花の直後を基本としています。" },
    { title: "夏の終わりに強く切ること", desc: "8月から9月初めに切ると、遅く伸びた枝が寒さまでに固まらず、傷みやすくなるとされています（米国アイオワ州の例）。" },
    { title: "病気の枝を切った刃をそのまま使うこと", desc: "葉や実が黒く縮れ、枝先が焼けたように見える症状は、火傷病の特徴です。この木がかかる病気の一つとして挙げられています。切るたびに、薄めた漂白剤で刃を消毒します。" },
    { title: "実の収穫前に切ること", desc: "実は濃い赤から青黒く変わる頃が採り頃です。実を楽しむ場合は、収穫を終えてから枝を整えます。" },
  ],
  proHeading: "実を採りやすい高さと、業者に任せる目安",
  proParas: [
    <p key="0"><a href="https://ccd.uky.edu/sites/default/files/2024-11/ccd-cp-011_juneberries.pdf" className={A} target="_blank" rel="noopener noreferrer">ケンタッキー大学「Juneberries」（PDF）</a>は、実を採る栽培では木を6〜9フィート（約1.8〜2.7m）に保つとしています。背の低い木のほうが実を採りやすく、鳥よけもしやすいためです。植えて3〜4年を過ぎたら毎年春に剪定し、6〜8年たつとより多く切る場合があると説明しています。これは農園向けの管理で、庭木では毎年切る必要はありません。</p>,
    <p key="1">花や実を多く残したいなら実が終わった後、幹を入れ替えるなら葉のない時期と、目的で分けると迷いません。実のなる庭木に共通する手入れは<Link href="/kaju-niwaki-teire/" className={A}>果樹の庭木の手入れ</Link>、株元から出る芽の扱いは<Link href="/hikobae-dobukieda/" className={A}>ひこばえと胴吹き枝</Link>をご覧ください。</p>,
    <p key="2">幹が太くなり、のこぎりで切ると隣家や窓の側へ倒れるおそれがある場合は、無理をせず業者にご相談ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=329" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ジューンベリー」</a></li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/serviceberries" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Serviceberries」</a>（英語・2024年6月更新）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">同「Proper Time to Prune Trees and Shrubs」</a>（英語）</li>
        <li><a href="https://ccd.uky.edu/sites/default/files/2024-11/ccd-cp-011_juneberries.pdf" className={A} target="_blank" rel="noopener noreferrer">ケンタッキー大学「Juneberries」（PDF）</a>（英語・米国ケンタッキー州の農園向け資料）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "ジューンベリーの剪定を業者に相談する",
  ctaText: "木の高さ、株元の幹の本数、実を残したいかどうかを伝えます。株立ちの幹を入れ替える剪定ができるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "ジューンベリーの剪定でよくある質問",
  faqs: [
    { q: "ジューンベリーの剪定時期はいつですか？", a: "枝を整えるなら実が終わった後です。ひこばえの整理は落葉期が基本で、必要なら生育期にも行えます。" },
    { q: "ジューンベリーは剪定しなくても大丈夫ですか？", a: "新潟県都市緑花センターは、特別な剪定はいらず、自然に育ててよいと回答しています。込んだ枝や病気の枝があるときだけ切ります。" },
    { q: "大きくなりすぎたジューンベリーはどう切りますか？", a: "株元から出ている幹のうち数本を残し、大きく育った幹を株元で切ります。枝先だけを短くするより、自然な形を保てます。" },
    { q: "枝が垂れて地面に付きます。切ったほうがよいですか？", a: "新枝が垂れても、原則はそのまま育てます。どうしても気になる場合は支柱で支えます。" },
    { q: "鉢植えで小さく育てられますか？", a: "6号以上の大きな鉢に植え、実が終わった後に剪定します。" },
  ],
  related: [
    { href: "/aronia-sodatekata/", label: "アロニアの育て方", desc: "1本でも実がなる低木の植え場所と枝の更新" },
    { href: "/kaju-niwaki-teire/", label: "果樹の庭木の手入れ", desc: "実のなる木に共通する管理" },
    { href: "/hikobae-dobukieda/", label: "ひこばえと胴吹き枝", desc: "株元や幹から出る芽の扱い" },
    { href: "/symboltree-teire/", label: "シンボルツリーの手入れ", desc: "大きくなりすぎを防ぐ管理" },
    { href: "/yamaboushi-teire/", label: "ヤマボウシの剪定と手入れ", desc: "花後と冬の剪定の使い分け" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種ごとの時期の考え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
