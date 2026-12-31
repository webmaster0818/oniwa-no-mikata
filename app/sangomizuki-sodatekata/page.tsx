import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/sangomizuki-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "サンゴミズキの育て方｜古い幹を毎年数本切ると、冬の赤い枝が鮮やかになる｜お庭のミカタ" },
  description: "サンゴミズキの育て方と剪定を解説します。赤い色は若い枝ほど鮮やかなため、冬の終わりに古い幹を数本ずつ根元から切ります。植える場所、根元から出る芽の広がり、病気への注意も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "サンゴミズキの育て方",
    description: "冬の赤い枝を楽しむサンゴミズキの植え場所、剪定、広がりへの注意を、米国の大学の資料をもとに整理した記事です。",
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
  slug: "sangomizuki-sodatekata",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "サンゴミズキの育て方｜赤い枝を保つ剪定、植える場所、広がりへの注意",
  breadcrumbLabel: "サンゴミズキの育て方",
  tagChips: ["サンゴミズキ", "落葉低木", "赤い枝", "冬の終わりの剪定", "ひこばえ"],
  ldHeadline: "サンゴミズキの育て方｜赤い枝を保つ剪定、植える場所、広がりへの注意",
  ldDescription: "冬の赤い枝を楽しむサンゴミズキの植え場所、剪定、広がりへの注意を、米国の大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">サンゴミズキの枝の赤色は、<Hl>若い枝ほど鮮やか</Hl>です。アイオワ州立大学は、もとになる種類のシラタマミズキ（Cornus alba）について、<Hl>毎年、冬の終わりに最も古い幹を数本切る</Hl>よう説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/dogwoods-iowa-landscapes" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Dogwoods for Iowa Landscapes」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">植える場所は、湿り気があり、水はけのよい日なたが向きます。<Hl>夏の暑い地域では病気が出やすくなる</Hl>ため、弱らせない場所を選びます（出典：<a href="https://plants.ces.ncsu.edu/plants/cornus-alba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Cornus alba」</a>、同日確認）。このページの出典は米国の2つの大学の資料です。日本の公的な資料は確認できませんでした。</p>
  </>),
  conclusionTitle: "湿り気のある日なたに植え、冬の終わりに古い幹を数本ずつ更新します。",
  conclusionBody: (<><p className="mt-4">育てる条件をまとめました。</p>{table(["項目", "目安", "注意"], [["場所", "日なた〜半日陰", "夏に弱らせない場所を選ぶ"], ["土", "湿り気があり、水はけがよい", "土の種類は幅広く耐える"], ["剪定", "冬の終わり〜春", "最も古い幹を数本だけ切る"], ["大きさ", "高さ2.4〜3m、幅1.5〜3m", "伸びる速さは「早い」"], ["花と実", "春に白い花、その後に青みのある白い実", "—"]])}<p className="text-xs mt-2 text-gray-600">出典：剪定は<a href="https://yardandgarden.extension.iastate.edu/how-to/dogwoods-iowa-landscapes" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Dogwoods for Iowa Landscapes」</a>と<a href="https://plants.ces.ncsu.edu/plants/cornus-alba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Cornus alba」</a>、そのほかは<a href="https://plants.ces.ncsu.edu/plants/cornus-alba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Cornus alba」</a>（いずれも2026年12月31日確認）。</p></>),
  basicsHeading: "サンゴミズキの性質",
  basicsIntro: <p>ミズキ科の落葉低木です。根元から多くの幹が立ち、葉が落ちた後の赤い枝を観賞します。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "枝は秋から冬に赤くなる", desc: "夏の枝は緑がかった赤色です。" },
    { title: "赤い枝の品種がある", desc: "「シビリカ（Sibirica）」は珊瑚色の枝の品種として載っています。" },
    { title: "葉に模様の入る品種もある", desc: "白い縁取りの葉や、黄色と桃色の縁取りの葉の品種があります。" },
    { title: "根元から芽が出て広がる", desc: "放っておくと大きな群れになることがあります。" },
  ],
  stepsHeading: "サンゴミズキを育てる手順",
  stepsIntro: <p>植え付けから、枝の更新までの手順です。</p>,
  steps: [
    { title: "広がる幅を見込んで植える", desc: "幅が3mほどになることもあります。通路や境界から離します。" },
    { title: "乾きやすい場所を避ける", desc: "湿り気のある土を好みます。" },
    { title: "冬に枝の色を見る", desc: "葉が落ちたら、赤みの薄い古い幹に印をつけます。" },
    { title: "冬の終わりに古い幹を切る", desc: "印をつけた幹のうち数本を、根元から切ります。" },
    { title: "広がった芽を取る", desc: "残したい範囲の外に出た芽を、早いうちに取り除きます。" },
  ],
  ngHeading: "サンゴミズキで避けたいこと",
  ngs: [
    { title: "何年も切らずに置くこと", desc: "古い幹が増えると、鮮やかな赤い枝の割合が減ります。" },
    { title: "狭い場所や境界のそばに植えること", desc: "根元の芽で広がり、後から取り除くのが難しくなることがあります。" },
    { title: "古い幹と若い枝を区別せずに刈ること", desc: "色の鮮やかな若い枝を残し、古い幹を選んで切ります。" },
    { title: "弱った株をそのままにすること", desc: "弱ると病気が出やすくなります。枯れた枝は早めに取ります。" },
  ],
  proHeading: "切る時期の違いと、病気への備え",
  proParas: [
    <p key="0">切る時期の書き方は、資料によって少し違います。アイオワ州立大学は<Hl>冬の終わり</Hl>、ノースカロライナ州立大学は<Hl>春</Hl>としています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/dogwoods-iowa-landscapes" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Dogwoods for Iowa Landscapes」</a>、<a href="https://plants.ces.ncsu.edu/plants/cornus-alba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Cornus alba」</a>）。冬の枝を楽しんでから、芽が伸び出す前に切ると、両方の目安に近くなります。</p>,
    <p key="1">最も深刻な病気として、ミズキの仲間に出る炭疽病が挙げられています。ほかに、うどんこ病、葉の斑点、枝や幹の病気、根腐れがあります。幹に入る虫の害も受けやすくなります（出典：<a href="https://plants.ces.ncsu.edu/plants/cornus-alba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Cornus alba」</a>）。<Hl>暑さと乾燥で弱らせないこと</Hl>が備えになります。</p>,
    <p key="2">紅葉を楽しむ低木は<Link href="/nishikigi-sentei/" className={A}>ニシキギの剪定</Link>、花を楽しむ同じ仲間は<Link href="/hanamizuki-teire/" className={A}>ハナミズキの剪定時期</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/dogwoods-iowa-landscapes" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Dogwoods for Iowa Landscapes」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/cornus-alba/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Cornus alba」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "広がったサンゴミズキの剪定を業者に相談する",
  ctaText: "株の幅、残したい範囲、赤い枝を楽しみたいことを伝えます。切る幹の選び方を聞いたうえで、見積もりを比較してご検討ください。",
  faqHeading: "サンゴミズキの育て方でよくある質問",
  faqs: [
    { q: "サンゴミズキの剪定はいつですか？", a: "冬の終わりから春が目安です。最も古い幹を数本、根元から切ります。" },
    { q: "サンゴミズキの枝が赤くなりません。", a: "古い幹が多いことが考えられます。若い枝ほど赤色が鮮やかです。夏の枝は緑がかっています。" },
    { q: "サンゴミズキはどのくらい大きくなりますか？", a: "もとになる種類は、高さ2.4〜3m、幅1.5〜3mとされています。" },
    { q: "サンゴミズキは日陰でも育ちますか？", a: "日なたから半日陰で育ちます。" },
    { q: "サンゴミズキは広がりますか？", a: "根元から芽が出て、大きな群れになることがあります。範囲の外に出た芽は早めに取ります。" },
  ],
  related: [
    { href: "/hakuronishiki-sentei/", label: "ハクロニシキの剪定", desc: "冬の終わりの切り戻しと、春の葉色" },
    { href: "/hanamizuki-teire/", label: "ハナミズキの剪定時期", desc: "花芽を残す切り方" },
    { href: "/nishikigi-sentei/", label: "ニシキギの剪定", desc: "落葉期の枝の整理" },
    { href: "/tosamizuki-sentei/", label: "トサミズキの剪定", desc: "花後の枝抜き" },
    { href: "/yanagi-sentei/", label: "ヤナギの剪定", desc: "枝の伸びが早い木" },
    { href: "/yamaboushi-teire/", label: "ヤマボウシの手入れ", desc: "ミズキ科の花木" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
