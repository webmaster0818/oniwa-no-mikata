import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/hakuronishiki-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ハクロニシキの剪定｜冬の終わりに毎年軽く切り、春の葉色を楽しむ｜お庭のミカタ" },
  description: "ハクロニシキ（イヌコリヤナギの園芸品種）の剪定時期と切り方を解説します。冬の終わりから早春に軽く切る理由、葉の色が緑に戻る時期、水と日当たり、挿し木の方法を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ハクロニシキの剪定",
    description: "ハクロニシキの剪定時期、葉色の変化、植え場所、挿し木の方法を、米国の大学と新潟県都市緑花センターの資料をもとに整理した記事です。",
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
  slug: "hakuronishiki-sentei",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "ハクロニシキの剪定｜冬の終わりの軽い切り戻しと、ピンクと白の葉を楽しむ育て方",
  breadcrumbLabel: "ハクロニシキの剪定",
  tagChips: ["ハクロニシキ", "イヌコリヤナギ", "カラーリーフ", "冬の剪定", "挿し木"],
  ldHeadline: "ハクロニシキの剪定｜冬の終わりの軽い切り戻しと、ピンクと白の葉を楽しむ育て方",
  ldDescription: "ハクロニシキの剪定時期、葉色の変化、植え場所、挿し木の方法を、米国の大学と新潟県都市緑花センターの資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ハクロニシキの剪定は、<Hl>冬の終わりから早春</Hl>に行います。ノースカロライナ州立大学は、この時期に必要に応じて軽く切ると、勢いのある枝が伸び、大きさも抑えられると説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/salix-integra-hakuro-nishiki/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Salix integra &#39;Hakuro Nishiki&#39;」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">同じ資料は、<Hl>毎年軽く切り戻すと、斑（ふ）の入った葉を最も楽しめる</Hl>としています。ピンクや白に色づくのは春に伸びる新しい葉のため、芽が動く前に枝先を整えておきます。</p>
  </>),
  conclusionTitle: "芽が動く前に、毎年軽く切り戻します。",
  conclusionBody: (<><p className="mt-4">季節ごとの姿と手入れをまとめました。</p>{table(["時期", "株の様子", "手入れ"], [["冬の終わり〜早春", "葉がなく、枝ぶりが見える", "枝先を軽く切り戻す"], ["春〜初夏", "新しい葉がピンク、白、緑に色づく", "色を楽しむ。土の乾きに注意する"], ["夏", "葉がほぼ緑に変わっていく", "暑い場所では午後の日差しを避ける"], ["秋", "新しい枝を中心に赤くなる", "冬の枝の色を楽しむために残す"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://plants.ces.ncsu.edu/plants/salix-integra-hakuro-nishiki/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Salix integra &#39;Hakuro Nishiki&#39;」</a>（2027年1月1日確認）。枝の赤みは寒さなどの条件で変わります。</p></>),
  basicsHeading: "ハクロニシキの性質",
  basicsIntro: <p>日本、中国、朝鮮半島などに分布するイヌコリヤナギの園芸品種です。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さ1.8m、幅2.1mほど", desc: "高さ3mになった例もあります。小さく保つには毎年の剪定が必要です。" },
    { title: "成長が早い", desc: "切った後の枝もよく伸びます。" },
    { title: "湿った土を好む", desc: "湿り気のある肥えた土が向きます。ヤナギの仲間では乾いた土にも耐えるほうです。" },
    { title: "枝先が少し垂れる", desc: "丸くまとまり、枝の先がゆるく下がります。" },
  ],
  stepsHeading: "ハクロニシキを剪定する手順",
  stepsIntro: <p>庭植えの株立ちを例にした流れです。</p>,
  steps: [
    { title: "芽が動く前に始める", desc: "冬の終わりに、枯れた枝がないかを確かめます。" },
    { title: "枯れた枝と傷んだ枝を除く", desc: "病気の跡がある枝も付け根から切ります。" },
    { title: "枝先を軽く切り戻す", desc: "全体の丸い形に沿って、長く伸びた枝を短くします。" },
    { title: "混んだ枝を間引く", desc: "内側で重なる枝を抜き、風を通します。" },
    { title: "春の葉を確かめる", desc: "新しい葉の色と伸び方を見て、翌年の切る量を決めます。" },
  ],
  ngHeading: "ハクロニシキの手入れで避けたいこと",
  ngs: [
    { title: "何年も切らずに置くこと", desc: "成長が早く、狭い庭では幅も問題になります。" },
    { title: "夏に葉が緑になった株を弱ったと決めつけること", desc: "夏に向けて緑が増えるのは、この品種の普通の変化です。" },
    { title: "西日の強い乾いた場所に植えること", desc: "夏が暑い地域では、午後に日陰になる場所が勧められています。" },
    { title: "鉢植えに肥料を与え続けること", desc: "新潟県都市緑花センターは、花が咲かない同属のネコヤナギについて、肥料の与えすぎで枝葉だけが育っていると回答しています。" },
  ],
  proHeading: "挿し木の方法と、注意したい病気・害虫",
  proParas: [
    <p key="0">剪定で切った枝は、挿し木に使えます。アイオワ州立大学は、ヤナギの仲間について、<Hl>冬の終わりに直径1.3cmほどの枝を30〜45cmに切り、春に下の15〜20cmを土に挿す</Hl>方法を紹介しています（出典：<a href="https://yardandgarden.extension.iastate.edu/faq/how-can-i-propagate-willow" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How can I propagate a willow?」</a>）。水を入れた容器で根を出させる方法もあり、水はこまめに替えます。ヤナギ全般の説明のため、細い枝の多いハクロニシキでは長さを加減します。</p>,
    <p key="1">病気ではうどんこ病、葉の斑点、さび病、枝が枯れ込む病気など、害虫ではアブラムシ、カイガラムシ、幹に入る虫、甲虫などが挙げられています（出典：<a href="https://plants.ces.ncsu.edu/plants/salix-integra-hakuro-nishiki/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Salix integra &#39;Hakuro Nishiki&#39;」</a>）。株元に木くずが出ていないか、剪定のときに確かめます。</p>,
    <p key="2">ここで説明した剪定は、株元から枝が立つ<Hl>株立ちの株</Hl>を前提にしています。幹の上で丸く茂らせた仕立ての苗について、手入れを説明した資料は今回確認できていません。購入店の説明書きも確かめてください。大きく育つ<Link href="/yanagi-sentei/" className={A}>シダレヤナギの剪定</Link>とは切り方が異なります。挿し木の基本は<Link href="/sashiki-yarikata/" className={A}>挿し木のやり方</Link>で確かめられます。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/salix-integra-hakuro-nishiki/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Salix integra &#39;Hakuro Nishiki&#39;」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/how-can-i-propagate-willow" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How can I propagate a willow?」</a>（英語。ヤナギ全般の挿し木。米国アイオワ州の解説）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=475" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ネコヤナギ」</a>（同じヤナギ属のネコヤナギへの回答）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "広がったハクロニシキの剪定を業者に相談する",
  ctaText: "株の高さと幅、株立ちか幹の上で茂る仕立てかを伝えます。小さく保ちたい大きさを決めておき、見積もりを比較してご検討ください。",
  faqHeading: "ハクロニシキの剪定でよくある質問",
  faqs: [
    { q: "ハクロニシキの剪定時期はいつですか？", a: "冬の終わりから早春、芽が動く前が目安です。" },
    { q: "ハクロニシキの葉が緑になったのはなぜですか？", a: "夏に向けて斑が薄れ、ほぼ緑になるのが普通です。翌年の冬の終わりに軽く切ると、春に色づく新しい葉が出ます。" },
    { q: "ハクロニシキはどのくらい大きくなりますか？", a: "高さ1.8m、幅2.1mほどが目安で、高さ3mになった例もあります。" },
    { q: "ハクロニシキは日陰でも育ちますか？", a: "日なたから半日陰で育ちます。夏が暑い地域では、午後に日陰になる場所が向きます。" },
    { q: "切った枝は挿し木にできますか？", a: "ヤナギの仲間は挿し木で根が出やすい木です。冬の終わりに切った枝を、春に土へ挿します。" },
  ],
  related: [
    { href: "/yanagi-sentei/", label: "柳（シダレヤナギ）の剪定", desc: "垂れる枝を残す切り方" },
    { href: "/smoketree-sentei/", label: "スモークツリーの剪定", desc: "葉色を楽しむ落葉樹" },
    { href: "/sangomizuki-sodatekata/", label: "サンゴミズキの育て方", desc: "冬に赤い枝を楽しむ低木" },
    { href: "/temarishimotsuke-sentei/", label: "アメリカテマリシモツケの剪定", desc: "葉色の品種が多い低木" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "時期と土の選び方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
