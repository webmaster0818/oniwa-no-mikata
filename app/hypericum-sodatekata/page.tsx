import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/hypericum-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ヒペリカムの育て方｜春に切り戻し、日なたで花を増やす。樹液に注意｜お庭のミカタ" },
  description: "ヒペリカムの育て方を、地面を覆う種類と赤い実を楽しむ種類に分けて解説します。日当たりと土、春の切り戻し、広がりすぎを防ぐ植え場所、葉と樹液の毒性への注意を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ヒペリカムの育て方",
    description: "ヒペリカムの日当たり、土、切り戻しの時期、毒性の注意点を、米国の大学の資料をもとに種類ごとに整理した記事です。",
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
  slug: "hypericum-sodatekata",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "ヒペリカムの育て方｜種類による違い、春の切り戻し、広がりすぎと毒性への注意",
  breadcrumbLabel: "ヒペリカムの育て方",
  tagChips: ["ヒペリカム", "オトギリソウ科", "グランドカバー", "切り戻し", "毒性に注意"],
  ldHeadline: "ヒペリカムの育て方｜種類による違い、春の切り戻し、広がりすぎと毒性への注意",
  ldDescription: "ヒペリカムの日当たり、土、切り戻しの時期、毒性の注意点を、米国の大学の資料をもとに種類ごとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ヒペリカムは、日なたから半日陰の<Hl>水はけのよい土</Hl>で育ちます。花を多く楽しむなら、日当たりのよい場所に植えます。ノースカロライナ州立大学は、地面を覆うカリシナム種（セイヨウキンシバイ）について、新しく伸びた枝に咲くため、<Hl>春に地際まで切り戻せる</Hl>と説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/hypericum-calycinum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hypericum calycinum」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">同じ資料は、カリシナム種を<Hl>食べると強い毒性がある</Hl>とし、葉と樹液に触れると皮膚炎を起こすことがあるとしています。手入れのときは手袋を着け、子どもやペットが口に入れない場所を選びます。</p>
  </>),
  conclusionTitle: "日なたの水はけのよい土に植え、春に切り戻します。",
  conclusionBody: (<><p className="mt-4">よく植えられる2つの種類を比べました。</p>{table(["項目", "カリシナム種（地面を覆う）", "アンドロサエマム種（実を楽しむ）"], [["高さ", "30〜45cm", "60〜90cm（品種ピカソ）"], ["広がり方", "地下の茎で広がる", "株元でまとまる"], ["花", "夏。黄色で直径7〜8cmほど", "6〜8月。黄色で直径2cmほど"], ["楽しみ方", "花と、地面を覆う葉", "花と、赤から黒に変わる実"], ["切り戻し", "春に地際まで切れる", "冬に枯れ込んだら地際まで切る"]])}<p className="text-xs mt-2 text-gray-600">出典：カリシナム種は<a href="https://plants.ces.ncsu.edu/plants/hypericum-calycinum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hypericum calycinum」</a>、アンドロサエマム種は<a href="https://plants.ces.ncsu.edu/plants/hypericum-androsaemum-picasso/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hypericum androsaemum &#39;Picasso&#39;」</a>（いずれも2027年1月1日確認）。</p></>),
  basicsHeading: "ヒペリカムの性質",
  basicsIntro: <p>ヒペリカムはオトギリソウ科の仲間の総称で、種類によって育ち方が違います。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "日なたでも日陰でも育つ", desc: "どちらの種類も日陰で育ちますが、花つきは日なたのほうがよくなります。" },
    { title: "酸性で水はけのよい土が向く", desc: "カリシナム種は、砂地や重い粘土でも、適度に湿り気があれば育ちます。" },
    { title: "根づいた後は乾燥に強い", desc: "2種とも、根づいた株は乾燥に耐えるとされています。" },
    { title: "寒さで地上部が枯れることがある", desc: "冬に地上部が枯れても、春に根元から芽を出します。" },
  ],
  stepsHeading: "ヒペリカムを育てる手順",
  stepsIntro: <p>植える場所選びから、毎年の切り戻しまでの流れです。</p>,
  steps: [
    { title: "種類を確かめる", desc: "名札で、地面を覆う種類か、株立ちで実を楽しむ種類かを確かめます。" },
    { title: "水はけのよい場所を選ぶ", desc: "花を増やしたいときは日なたにします。" },
    { title: "間隔を空けて植える", desc: "株の間隔は30〜90cmが目安です。" },
    { title: "根づくまで土の乾きを確かめる", desc: "乾燥に強くなるのは根づいた後です。" },
    { title: "春に切り戻す", desc: "カリシナム種は、新しい芽が伸びる前に地際まで切ると、低くそろった姿に戻せます。" },
  ],
  ngHeading: "ヒペリカムを育てるときに避けたいこと",
  ngs: [
    { title: "小さな草花の隣に植えること", desc: "カリシナム種は勢いが強く、小さい植物を覆ってしまうことがあります。" },
    { title: "素手で切ること", desc: "葉と樹液で皮膚炎を起こすことがあります。手袋と長袖で作業します。" },
    { title: "切った枝を放置すること", desc: "食べると強い毒性があるとされるため、子どもやペットが触れないように片付けます。" },
    { title: "蒸れる場所に植えること", desc: "アンドロサエマム種は、高温多湿の気候で、しおれる病気や根腐れが問題になることがあります。" },
  ],
  proHeading: "広がりすぎたとき、赤い実を楽しみたいとき",
  proParas: [
    <p key="0">カリシナム種は、地下の茎を伸ばして急速に広がります。斜面や木の下を覆うには便利ですが、<Hl>広がってよい範囲を先に決めてから</Hl>植えます。広がりを抑える考え方は<Link href="/groundcover-erabikata/" className={A}>グランドカバープランツの選び方</Link>もご覧ください。</p>,
    <p key="1">切り花で見かける赤い実は、アンドロサエマム種などの実です。実は赤から黒へ変わります。種がこぼれて増えやすい種類ですが、ノースカロライナ州立大学が育成した品種「ピカソ」は<Hl>種ができず、勝手に広がりにくい</Hl>とされています（出典：<a href="https://plants.ces.ncsu.edu/plants/hypericum-androsaemum-picasso/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hypericum androsaemum &#39;Picasso&#39;」</a>）。</p>,
    <p key="2">同じオトギリソウ科で日本の庭に多い<Link href="/kinshibai-sentei/" className={A}>キンシバイ</Link>は、花後の7月に軽く整える木です。カリシナム種と同じように地際まで切らないよう、種類を確かめてから剪定してください。</p>,
    <p key="3">この記事の出典は米国の資料だけです。日本の公的な資料では、ヒペリカムの育て方をまとめて説明したものを確認できませんでした。夏の蒸し暑さが強い地域では、風通しのよい場所を選びます。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/hypericum-calycinum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hypericum calycinum」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/hypericum-androsaemum-picasso/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hypericum androsaemum &#39;Picasso&#39;」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "広がったヒペリカムの整理を業者に相談する",
  ctaText: "広がっている面積と、残したい範囲を伝えます。葉と樹液に触れないよう処分まで頼めるかを聞き、見積もりを比較してご検討ください。",
  faqHeading: "ヒペリカムの育て方でよくある質問",
  faqs: [
    { q: "ヒペリカムの剪定はいつですか？", a: "地面を覆うカリシナム種は、春に地際まで切り戻せます。新しく伸びた枝に夏の花が咲きます。" },
    { q: "ヒペリカムに毒はありますか？", a: "カリシナム種は、食べると強い毒性があり、葉と樹液で皮膚炎を起こすことがあるとされています。" },
    { q: "ヒペリカムは日陰でも育ちますか？", a: "育ちます。花を多く咲かせたいときは、日なたに植えます。" },
    { q: "ヒペリカムが冬に枯れたように見えます。", a: "寒さで地上部が枯れることがあります。根が生きていれば、春に根元から芽が出ます。" },
    { q: "赤い実がなるのはどの種類ですか？", a: "アンドロサエマム種などです。実は赤から黒へ変わり、切り花にも使われます。" },
  ],
  related: [
    { href: "/kinshibai-sentei/", label: "キンシバイの剪定", desc: "花後の7月に軽く整える" },
    { href: "/groundcover-erabikata/", label: "グランドカバープランツの選び方", desc: "雑草対策と景観の両立" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "日当たりに合う植物" },
    { href: "/lamium-sodatekata/", label: "ラミウムの育て方", desc: "半日陰を覆う草花" },
    { href: "/teiboku-kanri/", label: "低木の管理", desc: "混み合いを防ぐ手入れ" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
