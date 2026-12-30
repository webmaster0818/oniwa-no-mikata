import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/aronia-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "アロニアの育て方｜1本でも実がなる。剪定は芽吹き前に古い枝を根元から切る｜お庭のミカタ" },
  description: "アロニア（チョークベリー）の育て方を解説します。自分の花粉で実がつくため1本で育てられます。日当たりと土、植えて1〜2年目の水やり、芽吹き前に5年目の枝を根元から切る剪定、渋い実の使い方を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "アロニアの育て方",
    description: "アロニアの植え場所、水やり、枝を入れ替える剪定、収穫と実の使い方を、大学の資料と公的な園芸相談の回答をもとに整理した記事です。",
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
  slug: "aronia-sodatekata",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "アロニアの育て方｜植え場所と水やり、古い枝を入れ替える剪定、実の渋み",
  breadcrumbLabel: "アロニアの育て方",
  tagChips: ["アロニア", "チョークベリー", "落葉低木", "1本で実がなる", "芽吹き前の剪定"],
  ldHeadline: "アロニアの育て方｜植え場所と水やり、古い枝を入れ替える剪定、実の渋み",
  ldDescription: "アロニアの植え場所、水やり、枝を入れ替える剪定、収穫と実の使い方を、大学の資料と公的な園芸相談の回答をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">アロニアは、<Hl>1本だけでも実がなる</Hl>落葉低木です。アイオワ州立大学は、自分の花粉で実がつき、家庭の庭で比較的育てやすい果樹だと説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-aronia-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Aronia in Iowa」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">剪定は、<Hl>冬の終わりから芽吹き前の早春</Hl>に行います。5年目になった枝を根元から切り、若い枝と入れ替えます（出典：同上）。</p>
  </>),
  conclusionTitle: "日なたに植え、2年目までは水を切らさず、芽吹き前に古い枝を切ります。",
  conclusionBody: (<><p className="mt-4">株の年数ごとに、手入れの目安をまとめました。</p>{table(["枝や株の年数", "状態", "手入れ"], [["植えて1〜2年目", "根づく途中", "水を与える"], ["2年目ごろ", "条件がよければ花が咲き、実がつき始める", "株元の草を抑える"], ["枝が3年目", "実のつきが最も多い", "残す"], ["枝が5年目", "実のつきが落ちている", "芽吹き前に根元から切る"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-aronia-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Aronia in Iowa」</a>（2026年12月31日確認）。米国アイオワ州の気候を前提とした資料のため、月は日本の地域によってずれます。</p></>),
  basicsHeading: "アロニアの性質",
  basicsIntro: <p>北アメリカ原産のバラ科の落葉低木です。チョークベリーとも呼ばれます。リンゴに近い仲間で、枝先に10〜15粒の実がまとまってつきます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "大きさは剪定で変わる", desc: "毎年切れば直径90cmほどに保てます。切らずに育てると、幅も高さも2.4m近くになります。" },
    { title: "土を選びにくい", desc: "水はけのよい土が最も向きますが、湿りがちな土や乾きやすい土にも耐えます。弱い酸性の土を好みます。" },
    { title: "日当たりで実が変わる", desc: "半日陰でも育ちます。実を多くとり、同じ時期に熟させたいときは日なたに植えます。" },
    { title: "実は渋い", desc: "実は直径6mmほどです。渋みが強く、ジュースやジャムにすると和らぎます。" },
  ],
  stepsHeading: "植え付けから枝の入れ替えまでの手順",
  stepsIntro: <p>植えた後の水やりと、数年後の枝の更新を続けて行います。</p>,
  steps: [
    { title: "日当たりのよい場所を選ぶ", desc: "将来の幅を考え、隣の木との間を空けます。" },
    { title: "植えた後は水を与える", desc: "最初の1〜2年は水やりを続けます。その後は、雨が少ない時期だけ与えます。" },
    { title: "株元を覆う", desc: "わら、木のチップなどで覆い、草と乾燥を抑えます。" },
    { title: "枝の年数を見分ける", desc: "新しい枝に印をつけておくと、5年目の枝を選べます。" },
    { title: "芽吹き前に古い枝を切る", desc: "枝の途中ではなく、根元で切ります。" },
  ],
  ngHeading: "アロニアの手入れで避けたいこと",
  ngs: [
    { title: "株元を草刈り機で刈ること", desc: "枝を傷つけると、実が減り、病気にもかかりやすくなります。株元の草は手で取ります。" },
    { title: "すべての枝を同じ年に切ること", desc: "地際ですべて切って作り直す方法もありますが、その後少なくとも2年は実がなりません。" },
    { title: "若い木を囲わずに植えること", desc: "シカ、ウサギ、鳥、ネズミの仲間に食べられることがあります。動物が出る地域では柵を設けます。" },
    { title: "名前の似た木と間違えること", desc: "英名の似たチョークチェリーは別の木です。葉、茎、種に有毒な成分を含みます。" },
  ],
  proHeading: "収穫の時期と、日本での実つき",
  proParas: [
    <p key="0">アイオワ州では、実は<Hl>8月下旬から9月中旬</Hl>に熟します。熟しても枝に残りやすく、4〜6週間ほどの間に収穫できます（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-aronia-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Aronia in Iowa」</a>）。味を確かめながら、使う分だけ摘めます。生で食べるより加工に向くことは、新潟県都市緑花センターも回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=44" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「アロニア（チョークベリー）」</a>）。</p>,
    <p key="1">日本で実がつくのは珍しいのかという相談には、同センターが、<Hl>群馬県付近でも実がついた報告があり、それほど珍しくない</Hl>と回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=43" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「アロニア」</a>）。寒さには強い木です。実がつかないときは、日当たりと、枝が古くなっていないかを確かめます。</p>,
    <p key="2">病害虫は少ないとされますが、リンゴと同じバラ科のため、共通の害虫がつくことがあります。葉に斑点が出るさび病も報告されています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-aronia-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Aronia in Iowa」</a>）。病名や使える薬剤は日本と米国で異なるため、症状の写真を撮って園芸相談の窓口に確認します。同じバラ科の低木は<Link href="/juneberry-sentei/" className={A}>ジューンベリーの剪定</Link>、姫リンゴは<Link href="/himeringo-sentei/" className={A}>姫リンゴの剪定</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/growing-aronia-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Aronia in Iowa」</a>（英語。米国アイオワ州の気候を前提とした解説）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=43" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「アロニア」</a>（9月下旬受付の回答）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=44" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「アロニア（チョークベリー）」</a>（6月上旬受付の回答）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "実のなる木の植え付けや剪定を業者に相談する",
  ctaText: "植える場所の日当たりと広さ、残したい高さを伝えます。株元から切る枝の本数も相談し、見積もりを比較してご検討ください。",
  faqHeading: "アロニアの育て方でよくある質問",
  faqs: [
    { q: "アロニアは1本でも実がなりますか？", a: "なります。自分の花粉で実がつくため、別の品種を植える必要はありません。" },
    { q: "アロニアの剪定時期はいつですか？", a: "冬の終わりから芽吹き前の早春です。5年目になった枝を根元から切ります。" },
    { q: "アロニアの実はそのまま食べられますか？", a: "食べられますが、渋みが強い実です。ジュースやジャムなどに加工すると渋みが和らぎます。" },
    { q: "何年目から実がなりますか？", a: "条件がよければ2年目に花が咲き、実がつき始めます。" },
    { q: "アロニアはどのくらい大きくなりますか？", a: "切らずに育てると幅も高さも2.4m近くになります。毎年の剪定で直径90cmほどに保てます。" },
  ],
  related: [
    { href: "/juneberry-sentei/", label: "ジューンベリーの剪定", desc: "株立ちを小さく保つ方法" },
    { href: "/himeringo-sentei/", label: "姫リンゴの剪定", desc: "短い枝を残す切り方" },
    { href: "/haskap-sodatekata/", label: "ハスカップの育て方", desc: "2〜3系統を混ぜて植える" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れ", desc: "実がならないときの見方" },
    { href: "/hikobae-dobukieda/", label: "胴吹き枝・ひこばえ", desc: "出る理由と切り方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
