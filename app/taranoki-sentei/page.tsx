import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/taranoki-sentei/";
const A = "text-[#2D7F3E] underline";
const YAMANASHI = "https://www.pref.yamanashi.jp/documents/24738/taranoki_1.pdf";
const YAMANASHI_SEIKA = "https://www.pref.yamanashi.jp/documents/41855/taranoki_.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "タラノキの剪定｜芽を摘んだ後、地際に3芽ほど残して切り戻す。仕立ては1〜2本｜お庭のミカタ",
  },
  description:
    "タラノキの剪定を、山梨県の栽培資料「たらのき」と成果情報「耕作放棄地におけるタラノキの粗放栽培」をもとに整理しました。切り戻しの時期と位置、仕立て本数、肥料のタイミングを並べています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "タラノキの剪定",
    description:
      "山梨県の資料は、頂芽・側芽を収穫した後に、地際を3芽程度残して切り戻し剪定するとしています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { item: string; note: string }[] = [
  { item: "1年目（植え付けた年）", note: "植え付け後に2芽以上出た株は、1本に仕立てる" },
  { item: "2年目以降の剪定", note: "頂芽・側芽を収穫した後、地際を3芽程度残して切り戻し剪定する。作型表では、露地栽培の収穫（4〜5月）の後、5月下旬に剪定の印がある" },
  { item: "仕立て本数", note: "原木を育てる場合は2本を基本とし、翌年以降も続ける。本数が多いと充実した若芽が得られず、盛夏期に茎葉が茂りすぎて軟腐病が出やすくなる" },
  { item: "わき芽", note: "地際から出てくる腋芽は順次間引く" },
  { item: "肥料", note: "剪定直後、新芽が伸びて葉が開かないうちに施す。立枯疫病の予防のため多肥は避ける" },
  { item: "病害虫の予防", note: "6〜7月は排水対策も行う（立枯疫病）。センノカミキリの被害を防ぐため根際をきれいに保つ" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">山梨県「たらのき」の記載（露地普通栽培）</th>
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
      2026年11月29日に、山梨県の栽培資料「たらのき」（PDF）を開き、露地普通栽培の作型表と「各作型のポイント」から剪定にかかわる記載を当サイトで項目ごとに並べました。山梨県の資料は出荷用の栽培を前提としています。庭の1〜2株に当てはめる際は、時期を地域の芽吹きに合わせて前後させてください。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "taranoki-sentei",
  published: "2026-11-29",
  updatedLabel: "2026年11月29日",
  h1: "タラノキの剪定｜芽を摘んだ後、地際に3芽ほど残して切り戻す。仕立ては1〜2本",
  breadcrumbLabel: "タラノキの剪定",
  tagChips: ["タラノキ", "タラの芽", "切り戻し剪定", "剪定時期", "山菜"],
  ldHeadline: "タラノキの剪定｜芽を摘んだ後、地際に3芽ほど残して切り戻す。仕立ては1〜2本",
  ldDescription:
    "タラノキの切り戻し剪定の時期と位置、仕立て本数、肥料のタイミングを、山梨県の栽培資料と成果情報をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        タラノキは、春に摘む新芽（タラの芽）のために育てられる木です。山梨県の栽培資料「たらのき」は、露地栽培の2年目以降について<Hl>頂芽・側芽を収穫した後、地際を3芽程度残して切り戻し剪定する</Hl>としています（出典：<a href={YAMANASHI} className={A} target="_blank" rel="noopener noreferrer">山梨県「たらのき」（PDF）</a>、2026年11月29日確認）。
      </p>
      <p>
        つまり、芽を摘み終えたら幹を低く切り戻し、翌春の芽を出す枝を新しく伸ばさせる、という手入れです。本記事では、山梨県の2つの資料の記載をもとに、剪定の時期・位置・本数と、剪定の後の手入れを整理します。
      </p>
    </>
  ),
  conclusionTitle: "タラノキは、春に芽を摘み終えた後（山梨県の作型表では5月下旬）に、地際に3芽ほど残して切り戻します。伸ばす枝は1〜2本に絞り、地際から出るわき芽は間引きます。肥料は剪定の直後、新芽の葉が開く前に少なめに与えます。",
  conclusionBody: (
    <>
      <p>山梨県の資料の記載を項目ごとに並べると、次のとおりです。</p>
      {table}
      <p className="mt-4">
        山梨県の成果情報「耕作放棄地におけるタラノキの粗放栽培」の管理モデルの図でも、2年目以降は<Hl>収穫の後に剪定</Hl>を行う流れになっています（出典：<a href={YAMANASHI_SEIKA} className={A} target="_blank" rel="noopener noreferrer">山梨県 成果情報「耕作放棄地におけるタラノキの粗放栽培」（PDF）</a>、2026年11月29日確認）。2つの資料とも、剪定は芽を摘んだ後に置かれています。
      </p>
    </>
  ),
  basicsHeading: "タラノキを剪定する前に知っておきたい4つのこと",
  basicsIntro: <p>以下は、山梨県の2つの資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "剪定は芽を摘んだ後",
      desc: "「たらのき」の作型表では、露地栽培の収穫（4〜5月）の後に剪定の印があります。成果情報の管理モデルでも、収穫の後に剪定が置かれています。",
    },
    {
      title: "切る位置は地際から3芽程度",
      desc: "頂芽・側芽を収穫した後、地際を3芽程度残して切り戻します（「たらのき」）。",
    },
    {
      title: "伸ばす本数を絞る",
      desc: "1年目は2芽以上出た株を1本に仕立て、原木を育てる場合は2本を基本とします。本数が多いと充実した若芽が得られず、夏に茂りすぎて軟腐病が出やすくなります。",
    },
    {
      title: "株元を清潔に保つ",
      desc: "センノカミキリの被害を防ぐため根際をきれいに保ち、立枯疫病の予防のため排水対策を行います（「たらのき」）。",
    },
  ],
  stepsHeading: "タラノキの剪定と手入れ4つの手順",
  stepsIntro: <p>山梨県「たらのき」の露地普通栽培のポイントにもとづく流れです。</p>,
  steps: [
    {
      title: "春に頂芽・側芽を摘む",
      desc: "作型表では、露地栽培の収穫は4〜5月です。芽の伸び方は地域と年によって前後します。",
    },
    {
      title: "摘み終えたら地際に3芽ほど残して切り戻す",
      desc: "頂芽・側芽を収穫した後に、地際を3芽程度残して切り戻し剪定します。作型表の剪定の印は5月下旬です。",
    },
    {
      title: "剪定の直後に肥料を与える",
      desc: "施肥は、剪定直後の新芽が伸びて葉が開かないうちに行います。立枯疫病の予防のため、多肥は避けます。",
    },
    {
      title: "伸びてきた芽を1〜2本に絞る",
      desc: "仕立て本数が多いと、充実した若芽が得られず、盛夏期に茎葉が茂りすぎて軟腐病が出やすくなります。地際から出てくる腋芽は順次間引きます。",
    },
  ],
  ngHeading: "タラノキの剪定で避けたいこと",
  ngs: [
    {
      title: "何本も伸ばしたままにすることは避けます",
      desc: "山梨県の資料は、仕立て本数が多いと若芽が充実せず、夏に茂りすぎて軟腐病が出やすくなるとしています。",
    },
    {
      title: "肥料を多く与えすぎないようにします",
      desc: "立枯疫病の予防のため、多肥は避けるとされています。",
    },
    {
      title: "株元を草や落ち葉で覆ったままにしないようにします",
      desc: "センノカミキリの被害を防ぐため、根際をきれいに保つとされています。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      タラノキは地際に近い位置で切り戻すため、家庭でも作業しやすい木です。株が増えて庭の一角を覆うほど広がった場合や、不要になった株をまとめて片付けたい場合は、剪定業者や草刈りもあわせて受ける業者に相談してください。「芽を摘んだ後に、地際から3芽ほど残して切り戻してほしい」と伝えると、仕上がりの考え方を共有しやすくなります。
    </p>,
    <p key="2">
      菜園の近くに植える場合の配置は<Link href="/kateisaien-niwaki/" className={A}>家庭菜園スペースと庭木の両立</Link>、春先の手入れ全体は<Link href="/haru-niwa-checklist/" className={A}>春の庭仕事チェックリスト</Link>、業者ごとの料金の出し方は<Link href="/agents/" className={A}>庭業者の一覧・比較</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "タラノキの手入れを業者に相談する",
  ctaText: "増えすぎたタラノキの切り戻しや、不要になった株の片付けは、業者に任せると安心です。",
  faqHeading: "タラノキの剪定でよくある質問",
  faqs: [
    {
      q: "タラノキの剪定はいつ行えばよいですか？",
      a: "山梨県の資料は、頂芽・側芽を収穫した後に剪定するとしています。作型表では、露地栽培の収穫（4〜5月）の後、5月下旬に剪定の印があります。",
    },
    {
      q: "どこで切ればよいですか？",
      a: "地際を3芽程度残して切り戻します（山梨県「たらのき」）。",
    },
    {
      q: "芽が何本も出てきました。全部伸ばしてよいですか？",
      a: "山梨県の資料は、1年目は2芽以上出た株を1本に仕立て、原木を育てる場合も2本を基本としています。地際から出てくる腋芽は順次間引きます。",
    },
    {
      q: "肥料はいつ与えればよいですか？",
      a: "剪定直後、新芽が伸びて葉が開かないうちに与えます。多肥は立枯疫病の原因になりやすいため避けます。",
    },
  ],
  related: [
    { href: "/kateisaien-niwaki/", label: "家庭菜園スペースと庭木の両立", desc: "日当たり・根の干渉の考え方" },
    { href: "/sansho-sentei/", label: "山椒（サンショウ）の剪定", desc: "同じく芽や葉を味わう木" },
    { href: "/koshiabura-sodatekata/", label: "コシアブラの育て方", desc: "同じウコギ科の山菜の木" },
    { href: "/sentei-towa/", label: "剪定とは", desc: "枝抜き・切り詰め・切り返しの違い" },
    { href: "/niwaki-byogaichu/", label: "庭木の病害虫対策の基本", desc: "病気と害虫の基本" },
  ],
};

export default function TaranokiSenteiPage() {
  return <KnowArticle data={data} />;
}
