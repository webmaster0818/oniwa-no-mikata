import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/egonoki-sentei/";
const A = "text-[#2D7F3E] underline";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const SETAGAYA = "https://www.city.setagaya.lg.jp/documents/4728/29589_6.pdf";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=84";

export const metadata: Metadata = {
  title: { absolute: "エゴノキの剪定｜時期は落葉期の12月ごろ。花芽は7〜8月にできるため、夏以降は枝先を切り詰めない｜お庭のミカタ" },
  description: "エゴノキの剪定時期（花後と落葉期の12月ごろ）、花芽ができる時期、太い幹を切り詰めない枝抜きの方法を、熊本市の公共施設樹木の維持管理ガイドライン・世田谷区の掲載樹種特性表・新潟県都市緑花センターの回答をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "エゴノキの剪定",
    description: "エゴノキの剪定は、落葉期に枝のつけ根や分かれ目で切る枝抜きが基本です。花芽は7〜8月にできます。",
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
  slug: "egonoki-sentei",
  published: "2026-12-22",
  updatedLabel: "2026年12月22日",
  h1: "エゴノキの剪定｜落葉期に枝のつけ根で切る枝抜きが基本、太い幹の切り詰めは避ける",
  breadcrumbLabel: "エゴノキの剪定",
  tagChips: ["エゴノキ", "エゴノキ科", "落葉高木", "花木", "自然樹形"],
  ldHeadline: "エゴノキの剪定｜落葉期に枝のつけ根で切る枝抜きが基本、太い幹の切り詰めは避ける",
  ldDescription: "エゴノキの剪定は、落葉期に枝のつけ根や分かれ目で切る枝抜きが基本です。花芽は7〜8月にできます。",
  lead: (<>
    <p className="mb-4">エゴノキの剪定は、<Hl>落葉期に、枝のつけ根や枝分かれの所で切る</Hl>方法が基本です。新潟県都市緑花センターは、自然樹形を生かす樹木のため太い幹の切り詰めに注意し、<Hl>枝抜きによる剪定を続けること</Hl>が大切だと回答しています（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A エゴノキ</a>、2026年12月22日確認）。</p>
    <p className="mb-4">熊本市のガイドラインでは、エゴノキの花芽分化期を<Hl>7〜8月</Hl>、剪定時期を「花後と12月」、花芽の位置を頂芽としています。枝先に花芽がつくため、花芽ができた後に枝先を切り詰めると、翌年の花が減ります（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（令和5年8月）</a>、2026年12月22日確認）。</p>
  </>),
  conclusionTitle: "樹形を整える剪定は落葉期に行い、枝先を切りそろえずに不要な枝をつけ根から抜きます。",
  conclusionBody: (<><p className="mt-4">公的な資料に載っているエゴノキの時期は、次のとおりです。</p><>{table(["項目", "時期・内容", "出典"], [["開花", "5〜6月", "熊本市ガイドライン・世田谷区 特性表"], ["花芽分化期", "7〜8月（花芽は頂芽につく）", "熊本市ガイドライン"], ["剪定時期", "花後と12月", "熊本市ガイドライン（花芽分化と剪定の時期）"], ["剪定時期", "11〜3月", "熊本市ガイドライン（主要樹種の特徴）"], ["手入時期", "11〜3月", "世田谷区 特性表"], ["移植時期", "2月中旬〜3月上旬、11月", "世田谷区 特性表"]])}<p className="text-xs mt-2 text-gray-600">出典：熊本市 公共施設樹木の維持管理ガイドライン、世田谷区 掲載樹種特性表（いずれも2026年12月22日確認）。熊本市のガイドラインには、花後と12月とする表と、11〜3月とする表の2つがあります。どちらも落葉期を剪定の時期に含めています。</p></></>),
  basicsHeading: "エゴノキの性質",
  basicsIntro: (<><p>世田谷区の特性表と熊本市のガイドラインに載っている性質です。剪定の量や場所を決める前に確認します。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "エゴノキ科の落葉高木", desc: "世田谷区の特性表では、落葉高木に分類されています。幹は平滑な黒灰色です。" },
    { title: "白い花が枝から垂れて咲く", desc: "特性表の参考事項に「花は白色、枝垂」とあり、淡紅色の花の品種もあります。" },
    { title: "日なたを好む", desc: "特性表の日照は「◎（日照を好む）」です。好む土壌は壌土とされています。" },
    { title: "果皮に毒がある", desc: "熊本市のガイドラインの備考に「果皮は有毒（エゴサポニン）」とあります。実を落とした場所の片付けでは、子どもやペットが口に入れないよう注意します。" },
  ],
  stepsHeading: "落葉期にエゴノキを剪定する手順",
  stepsIntro: <p>葉が落ちて枝の配置が見やすい時期に進めます。</p>,
  steps: [
    { title: "残す幹と枝を決める", desc: "株立ちの場合は、残す幹を先に決めます。太い幹を途中で切り詰めることは避けます。" },
    { title: "枯れ枝・内向きの枝を抜く", desc: "枯れた枝や、株の内側へ向かう枝を、つけ根で切ります。" },
    { title: "重なった枝を分かれ目で切る", desc: "同じ方向に伸びて重なった枝は、一方を枝分かれの所で切ります。" },
    { title: "枝先は残す", desc: "花芽は枝先（頂芽）につきます。長さをそろえる目的で枝先を切ることは控えます。" },
    { title: "切った枝と落ちた実を片付ける", desc: "果皮に毒があるため、落ちた実も合わせて処分します。" },
  ],
  ngHeading: "エゴノキの剪定で避けたいこと",
  ngs: [
    { title: "太い幹を途中で切り詰めること", desc: "自然樹形を生かす樹木のため、太い幹の切り詰めには注意するよう回答されています。" },
    { title: "夏から秋に枝先を切り詰めること", desc: "花芽は7〜8月にできます。その後に枝先を切ると、翌年の花が減ります。" },
    { title: "毎年同じ高さで刈りそろえること", desc: "垂れて咲く花と枝の形が失われます。高さを抑える場合も、枝抜きで調整します。" },
  ],
  proHeading: "移植の時期と、大きくなった木の相談",
  proParas: [
    <p key="0">世田谷区の特性表では、エゴノキの移植時期を2月中旬〜3月上旬と11月、移植のしやすさを「○（移植時期や方法に注意が必要）」としています（出典：<a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 掲載樹種特性表</a>、2026年12月22日確認）。移植全般の注意点は<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植の基礎知識</Link>で確認できます。</p>,
    <p key="1">高木で脚立の上の作業になる場合は、無理をせず業者への依頼を検討します。高所作業の注意点は<Link href="/takagi-sentei-kiken/" className={A}>高木の剪定の危険</Link>で解説しています。同じく自然樹形を生かす花木の手入れは<Link href="/natsutsubaki-sentei/" className={A}>ナツツバキの剪定</Link>、<Link href="/yamaboushi-teire/" className={A}>ヤマボウシの手入れ</Link>も参考になります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月22日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 都市建設局 みどり公園課「公共施設樹木の維持管理ガイドライン」（令和5年8月）</a></li>
<li><a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 掲載樹種特性表（樹木）</a></li>
<li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A エゴノキ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "高くなったエゴノキの剪定を業者に相談する",
  ctaText: "高木の剪定は、木の高さと作業場所の広さで費用が変わります。木全体と周囲の写真を用意し、処分費を含む見積もりを比較してご検討ください。",
  faqHeading: "エゴノキの剪定でよくある質問",
  faqs: [
    { q: "エゴノキの剪定時期はいつですか？", a: "落葉期です。熊本市のガイドラインでは「花後と12月」「11〜3月」、世田谷区の特性表では手入時期を11〜3月としています。" },
    { q: "エゴノキを今切ってもよいか分かりません。", a: "12月下旬の相談に対し、落葉期につけ根や枝分かれの所から切るとよいと回答されています。夏から秋は花芽ができる時期のため、枝先の切り詰めは避けます。" },
    { q: "株立ちのエゴノキはどう剪定しますか？", a: "太い幹の切り詰めに注意し、枝抜きによる剪定を続けることが大切だと回答されています。" },
    { q: "エゴノキの実に毒はありますか？", a: "熊本市のガイドラインの備考に「果皮は有毒（エゴサポニン）」とあります。落ちた実は片付けます。" },
  ],
  related: [
    { href: "/natsutsubaki-sentei/", label: "ナツツバキの剪定", desc: "自然樹形を生かす花木" },
    { href: "/yamaboushi-teire/", label: "ヤマボウシの手入れ", desc: "同じ初夏の花木" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種ごとの時期の考え方" },
    { href: "/kaboku-kaika-teire/", label: "花木の開花を良くする手入れ", desc: "花が咲かない原因と剪定" },
    { href: "/kodemari-sentei/", label: "コデマリの剪定", desc: "花後の5〜6月に古い枝を抜く" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
