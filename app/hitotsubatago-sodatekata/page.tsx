import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/hitotsubatago-sodatekata/";
const A = "text-[#2D7F3E] underline";
const KUMAMOTO_PLAN6 = "https://www.city.kumamoto.jp/kiji00361844/3_61844_437335_up_u2bs5zpl.pdf";
const KUMAMOTO_PLAN = "https://www.city.kumamoto.jp/kiji00361844/index.html";
const SHIMANE = "https://www.pref.shimane.lg.jp/infra/road/kikan/matsue_kendo/ootemae/iinkai/nanjya_monjya.html";

export const metadata: Metadata = {
  title: {
    absolute: "ヒトツバタゴ（なんじゃもんじゃ）の育て方｜花は5月、花芽は7月ごろ枝先にできる。剪定は1〜2月に枝抜き｜お庭のミカタ",
  },
  description:
    "ヒトツバタゴ（なんじゃもんじゃ）の育て方を、熊本市「森の都再生プラン」の花木の剪定時期の表と、島根県 松江県土整備事務所の解説ページをもとに整理しました。開花・花芽・剪定・施肥の時期を並べています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ヒトツバタゴ（なんじゃもんじゃ）の育て方",
    description:
      "熊本市の表では、ヒトツバタゴの開花は5月、花芽形成は7月ごろ、剪定は1〜2月の枝抜き剪定、施肥は1月です。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { item: string; note: string }[] = [
  { item: "開花", note: "5月" },
  { item: "花芽形成", note: "7月ごろ（7月中旬から8月はじめにかけての線）。備考は「頂芽」" },
  { item: "剪定", note: "1〜2月。備考は「枝抜き剪定」" },
  { item: "施肥", note: "1月" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">作業等</th>
          <th className="border px-2 py-2 text-left">熊本市「花木の剪定時期等（例）」のヒトツバタゴの行</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.item}>
            <td className="border px-2 py-2">{r.item}</td>
            <td className="border px-2 py-2">{r.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月29日に、熊本市「森の都再生プラン」第6章 施設ごとのこれからの管理運営方針（PDF）の47ページ「花木の剪定時期等（例）」を開き、ヒトツバタゴの行の線が引かれた月を当サイトで読み取りました。表は月単位の図のため、上旬・下旬の区切りは目安です。時期は地域によって前後します。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "hitotsubatago-sodatekata",
  published: "2026-11-29",
  updatedLabel: "2026年11月29日",
  h1: "ヒトツバタゴ（なんじゃもんじゃ）の育て方｜花は5月、花芽は7月ごろ枝先にできる。剪定は1〜2月に枝抜き",
  breadcrumbLabel: "ヒトツバタゴの育て方",
  tagChips: ["ヒトツバタゴ", "なんじゃもんじゃ", "落葉高木", "花木", "剪定時期"],
  ldHeadline: "ヒトツバタゴ（なんじゃもんじゃ）の育て方｜花は5月、花芽は7月ごろ枝先にできる。剪定は1〜2月に枝抜き",
  ldDescription:
    "ヒトツバタゴ（なんじゃもんじゃ）の開花・花芽形成・剪定・施肥の時期と木の性質を、熊本市と島根県の公的資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        ヒトツバタゴは、5月ごろ白い花で木全体が覆われる落葉高木で、「なんじゃもんじゃ」の別名で知られます。熊本市の「森の都再生プラン」は、花木の剪定時期の例としてヒトツバタゴを挙げ、<Hl>開花5月、花芽形成7月ごろ、剪定1〜2月（枝抜き剪定）、施肥1月</Hl>を示しています（出典：<a href={KUMAMOTO_PLAN6} className={A} target="_blank" rel="noopener noreferrer">熊本市 森の都再生プラン 第6章 施設ごとのこれからの管理運営方針（PDF）</a>、2026年11月29日確認）。
      </p>
      <p>
        同じページで熊本市は、<Hl>花木類は花芽分化の時期に剪定すると花がつかない</Hl>ため注意するとしています。本記事では、この表と、島根県の解説ページにある木の性質をもとに、庭で育てるときの手入れの時期を整理します。
      </p>
    </>
  ),
  conclusionTitle: "ヒトツバタゴは、落葉している1〜2月に枝抜き剪定をし、1月に肥料を与えます。花芽は7月ごろに枝先（頂芽）にできるため、夏以降に枝先を切ると翌年5月の花が減ります。",
  conclusionBody: (
    <>
      <p>熊本市の表のヒトツバタゴの行を読み取ると、次のとおりです。</p>
      {table}
      <p className="mt-4">
        表の備考では、花芽の位置が<Hl>頂芽</Hl>、剪定の方法が<Hl>枝抜き剪定</Hl>とされています。花芽ができた後に枝先を切り詰めると、翌年の花芽を一緒に落とすことになります。冬の剪定は、込み合った枝を付け根から抜く方法で行い、残す枝の先は切らないのが基本です（当サイトの整理）。
      </p>
    </>
  ),
  basicsHeading: "ヒトツバタゴを育てる前に知っておきたい4つのこと",
  basicsIntro: (
    <p>
      以下は、島根県 松江県土整備事務所の解説ページ「なんじゃもんじゃ」（<a href={SHIMANE} className={A} target="_blank" rel="noopener noreferrer">島根県：なんじゃもんじゃ</a>、2026年11月29日確認）と、熊本市の表の内容を整理したものです。
    </p>
  ),
  basicsLabel: "ポイント",
  basics: [
    {
      title: "モクセイ科の落葉高木",
      desc: "島根県のページは、ヒトツバタゴをモクセイ科ヒトツバタゴ属の落葉高木とし、別名を「なんじゃもんじゃ」としています。",
    },
    {
      title: "自生地は限られる",
      desc: "島根県のページは、愛知県・岐阜県・対馬にだけ自生する珍木で、自生木は天然記念物に指定されているものも多いとしています。",
    },
    {
      title: "絶滅危惧II類（VU）",
      desc: "島根県のページは、生育地の減少により絶滅危惧II類（VU）に指定されているとしています。庭木として流通している苗を植えます（当サイトの注意）。",
    },
    {
      title: "花芽は枝先にできる",
      desc: "熊本市の表は、花芽形成を7月ごろ、備考を「頂芽」としています。夏以降の枝先の切り詰めは、翌年の花を減らします。",
    },
  ],
  stepsHeading: "ヒトツバタゴの1年の手入れ4つの手順",
  stepsIntro: <p>熊本市「花木の剪定時期等（例）」のヒトツバタゴの行にもとづく流れです。</p>,
  steps: [
    {
      title: "1月に肥料を与える",
      desc: "表の施肥の線は1月です。",
    },
    {
      title: "1〜2月に枝抜き剪定をする",
      desc: "枯れ枝・込み合った枝・内向きの枝を付け根から抜きます。残す枝の先は切り詰めません（当サイトの整理）。",
    },
    {
      title: "5月の花を楽しむ",
      desc: "表の開花の線は5月です。",
    },
    {
      title: "7月ごろからは枝先を切らない",
      desc: "表の花芽形成の線は7月中旬から8月はじめにかけてで、備考は「頂芽」です。この後の枝先の切り詰めは避けます。",
    },
  ],
  ngHeading: "ヒトツバタゴの手入れで避けたいこと",
  ngs: [
    {
      title: "夏から秋に枝先を切り詰めることは避けます",
      desc: "熊本市は、花木類は花芽分化の時期に剪定すると花がつかないとしています。ヒトツバタゴの花芽は7月ごろに頂芽にできます。",
    },
    {
      title: "冬に全体を短く刈り込むことは避けます",
      desc: "熊本市の表の剪定方法は「枝抜き剪定」です。",
    },
    {
      title: "自生地の木の枝や種を持ち帰らないようにします",
      desc: "島根県のページは、自生木は天然記念物に指定されているものも多いとしています（当サイトの注意）。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      ヒトツバタゴは落葉高木で、庭でも大きくなります。脚立が必要な高さになった場合や、隣地・電線に枝が近づいた場合は、剪定業者に相談してください。「1〜2月に、枝先を残したまま込み合った枝を抜いてほしい」と伝えると、花を残す考え方を共有しやすくなります。熊本市のプラン全体は<a href={KUMAMOTO_PLAN} className={A} target="_blank" rel="noopener noreferrer">熊本市「森の都再生プランについて」</a>から各章を開けます（2026年11月29日確認）。
    </p>,
    <p key="2">
      花木の時期の考え方は<Link href="/kaboku-kaika-teire/" className={A}>花木の開花と手入れ</Link>、庭のシンボルになる木は<Link href="/symboltree-teire/" className={A}>シンボルツリーの手入れ</Link>、業者ごとの料金の出し方は<Link href="/agents/" className={A}>庭業者の一覧・比較</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "ヒトツバタゴの手入れを業者に相談する",
  ctaText: "高くなったヒトツバタゴの枝抜きや、花を残す冬の剪定は、業者に任せると安心です。",
  faqHeading: "ヒトツバタゴの育て方でよくある質問",
  faqs: [
    {
      q: "ヒトツバタゴの剪定はいつ行えばよいですか？",
      a: "熊本市の表では1〜2月で、方法は枝抜き剪定です。",
    },
    {
      q: "花が咲かなくなりました。剪定が原因ですか？",
      a: "熊本市の表では花芽形成は7月ごろで、花芽は頂芽にできます。夏以降に枝先を切り詰めていた場合は、花芽を落としている可能性があります。",
    },
    {
      q: "ヒトツバタゴとなんじゃもんじゃは同じ木ですか？",
      a: "島根県のページは、ヒトツバタゴの別名をなんじゃもんじゃとしています。",
    },
    {
      q: "肥料はいつ与えればよいですか？",
      a: "熊本市の表の施肥の線は1月です。",
    },
  ],
  related: [
    { href: "/kaboku-kaika-teire/", label: "花木の開花と手入れ", desc: "花芽と剪定時期の関係" },
    { href: "/symboltree-teire/", label: "シンボルツリーの手入れ", desc: "庭の主役になる木の管理" },
    { href: "/hanamizuki-teire/", label: "ハナミズキの手入れ", desc: "同じ表に載る花木" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種によって適期が違う理由" },
  ],
};

export default function HitotsubatagoSodatekataPage() {
  return <KnowArticle data={data} />;
}
