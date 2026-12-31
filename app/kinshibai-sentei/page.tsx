import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kinshibai-sentei/";
const A = "text-[#2D7F3E] underline";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=184";

export const metadata: Metadata = {
  title: { absolute: "キンシバイの剪定｜時期は花後の7月。強剪定すると花つきが悪くなるので軽く整える｜お庭のミカタ" },
  description: "キンシバイの剪定時期（花後の7月）、花芽ができる時期（4〜5月）と花芽の位置、強剪定を避ける理由、大きくなりすぎたときの刈り込みを、熊本市のガイドラインと新潟県都市緑花センターの回答をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "キンシバイの剪定",
    description: "キンシバイの剪定は花後の7月。強剪定をすると花つきが悪くなるとされています。",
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
  slug: "kinshibai-sentei",
  published: "2026-12-22",
  updatedLabel: "2026年12月22日",
  h1: "キンシバイの剪定｜時期は花が終わった後の7月、強く切らずに形を整える",
  breadcrumbLabel: "キンシバイの剪定",
  tagChips: ["キンシバイ", "オトギリソウ科", "低木", "花木", "6月に開花"],
  ldHeadline: "キンシバイの剪定｜時期は花が終わった後の7月、強く切らずに形を整える",
  ldDescription: "キンシバイの剪定は花後の7月。強剪定をすると花つきが悪くなるとされています。",
  lead: (<>
    <p className="mb-4">キンシバイの剪定は、花が終わった後の<Hl>7月</Hl>に行います。熊本市のガイドラインの「花芽分化と剪定の時期」では、キンシバイの開花を6月、剪定時期を7月、花芽ができる時期（花芽分化期）を<Hl>4〜5月</Hl>、花芽の位置を<Hl>頂芽</Hl>（枝の先端の芽）としています（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（令和5年8月）</a>、2026年12月22日確認）。</p>
    <p className="mb-4">同じガイドラインの主要樹種の表には、<Hl>「強剪定をすると花つきが悪くなる」</Hl>とあります。大きくなりすぎた株も、深く切り込まずに剪定や刈り込みで整える程度にとどめます。</p>
  </>),
  conclusionTitle: "花後の7月に軽く整え、春以降は花芽のついた枝先を残します。",
  conclusionBody: (<><p className="mt-4">熊本市のガイドラインに載っているキンシバイの時期をまとめると、次のとおりです。</p><>{table(["項目", "内容", "出典"], [["開花", "6月", "熊本市ガイドライン（花芽分化と剪定の時期）"], ["剪定時期", "7月", "熊本市ガイドライン（花芽分化と剪定の時期・主要樹種の特徴）"], ["花芽分化期", "4〜5月", "熊本市ガイドライン（花芽分化と剪定の時期）"], ["花芽の位置", "頂芽", "熊本市ガイドライン（花芽分化と剪定の時期）"], ["樹形", "半円", "熊本市ガイドライン（主要樹種の特徴）"], ["注意点", "強剪定をすると花つきが悪くなる", "熊本市ガイドライン（主要樹種の特徴）"]])}<p className="text-xs mt-2 text-gray-600">出典：熊本市 公共施設樹木の維持管理ガイドライン「花芽分化と剪定の時期」「熊本平野部の主要樹種の特徴」（2026年12月22日確認）。花芽は枝の先端（頂芽）につくため、花芽ができた後に枝先を切ると、その枝の花を落とすことになります。</p></></>),
  basicsHeading: "キンシバイの性質と、花後すぐに剪定する理由",
  basicsIntro: (<><p>熊本市のガイドラインでは、花木の剪定は花が終わってから花芽ができる前までに行う必要があり、花芽ができた後に剪定すると翌年の花芽を切り落とすとしています。キンシバイは6月に咲き、花の後の7月が剪定の時期です。枝の先端に花芽がつくため、枝先を切る時期を誤ると花が減ります。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "オトギリソウ科の低木", desc: "新潟県都市緑花センターの植物Q&Aでは、オトギリソウ科に分類されています。" },
    { title: "6月に黄色い花を咲かせる", desc: "熊本市のガイドラインでは、開花は6月です。" },
    { title: "株立ち・半円形にまとまる", desc: "熊本市のガイドラインは、キンシバイを樹形の分類で「他・株立ち等」に、主要樹種の表で「半円」に入れています。" },
    { title: "強く切ると花が減る", desc: "主要樹種の表の備考に「強剪定をすると花つきが悪くなる」とあります。" },
  ],
  stepsHeading: "花後の7月にキンシバイを剪定する手順",
  stepsIntro: <p>花が終わったら、時期を逃さずに作業します。</p>,
  steps: [
    { title: "咲き終わった花がらを確かめる", desc: "株全体の花が終わったことを確かめてから始めます。" },
    { title: "半円形の輪郭を決める", desc: "こんもりした丸い形を基準にし、そこから飛び出した枝を探します。" },
    { title: "飛び出した枝を軽く切り詰める", desc: "輪郭からはみ出した枝だけを、形に沿って短くします。深く切り込まないようにします。" },
    { title: "枯れ枝と混み合った枝を抜く", desc: "株の内側で枯れた枝や重なった枝を付け根から取り除き、風通しをよくします。" },
    { title: "切った枝を片付ける", desc: "株元にたまった花がらや枝を取り除きます。" },
  ],
  ngHeading: "キンシバイの剪定で避けたいこと",
  ngs: [
    { title: "強く切り詰めること", desc: "熊本市のガイドラインは、強剪定をすると花つきが悪くなるとしています。" },
    { title: "春に枝先を切ること", desc: "花芽は4〜5月に枝の先端にできます。この時期以降、花の前に枝先を切ると、その年の花を落とします。" },
    { title: "時期を考えずに刈り込むこと", desc: "熊本市のガイドラインは、花木の剪定は花後から花芽分化が行われる前の時期でなければならず、花芽分化後に剪定すると翌年開花しないとしています。" },
  ],
  proHeading: "大きくなりすぎた株の扱いと、似た花木",
  proParas: [
    <p key="0">新潟県都市緑花センターは、キンシバイが大きくなるかという質問に対し、「大きくなり過ぎたら剪定、刈り込みをすればよい」と回答しています（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A キンシバイ</a>、2026年12月22日確認）。その場合も、熊本市のガイドラインの注意に沿って、一度に強く切らず、花後の7月に形を整える程度にします。</p>,
    <p key="1">花が咲かない原因と花木の手入れ全般は<Link href="/kaboku-kaika-teire/" className={A}>花木の開花を良くする手入れ</Link>、同じく夏に花を咲かせて刈り込みで形を整える低木は<Link href="/abelia-sentei/" className={A}>アベリアの剪定</Link>で解説しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月22日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 都市建設局 みどり公園課「公共施設樹木の維持管理ガイドライン」（令和5年8月）</a></li>
<li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A キンシバイ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭木の手入れをまとめて業者に相談する",
  ctaText: "ほかの庭木と一緒に手入れを頼みたい場合は、樹種と本数、株の大きさを伝え、処分費を含む見積もりを比較してご検討ください。",
  faqHeading: "キンシバイの剪定でよくある質問",
  faqs: [
    { q: "キンシバイの剪定時期はいつですか？", a: "花が終わった後の7月です。熊本市のガイドラインでは、開花が6月、剪定時期が7月です。" },
    { q: "キンシバイを強く切り戻してもよいですか？", a: "熊本市のガイドラインは、強剪定をすると花つきが悪くなるとしています。形を整える程度の剪定にとどめます。" },
    { q: "キンシバイの花芽はいつできますか？", a: "熊本市のガイドラインでは、花芽分化期は4〜5月、花芽の位置は頂芽です。" },
    { q: "キンシバイが大きくなりすぎたらどうすればよいですか？", a: "新潟県都市緑花センターは、大きくなり過ぎたら剪定、刈り込みをすればよいと回答しています。花後の7月に、強く切りすぎないように整えます。" },
  ],
  related: [
    { href: "/hypericum-sodatekata/", label: "ヒペリカムの育て方", desc: "春の切り戻しと、樹液への注意" },
    { href: "/abelia-sentei/", label: "アベリアの剪定", desc: "刈り込みに耐える夏の花木" },
    { href: "/kaboku-kaika-teire/", label: "花木の開花を良くする手入れ", desc: "花が咲かない原因と剪定" },
    { href: "/kodemari-sentei/", label: "コデマリの剪定", desc: "花後に古い枝を抜く花木" },
    { href: "/kyou-sentei/", label: "強剪定とは", desc: "木への負担と切った後の管理" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種ごとの時期の考え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
