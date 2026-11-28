import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/ogatamanoki-sodatekata/";
const A = "text-[#2D7F3E] underline";
const SETAGAYA_6 = "https://www.city.setagaya.lg.jp/documents/4728/29589_6.pdf";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "オガタマノキの育て方｜生育が遅く剪定を好まない常緑高木。切るなら4〜5月、植え付けは3月下旬〜4月中旬｜お庭のミカタ",
  },
  description:
    "オガタマノキの育て方を、世田谷区の植栽ガイドブックの樹木一覧と熊本市「公共施設樹木の維持管理ガイドライン」をもとに整理しました。花の時期、植え付け・剪定の時期、日当たりと土を並べています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "オガタマノキの育て方",
    description:
      "熊本市のガイドラインは、オガタマノキは萌芽力が弱いので剪定を好まないとし、剪定時期を4〜5月としています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { item: string; setagaya: string; kumamoto: string }[] = [
  { item: "樹の種類", setagaya: "常緑・高木（科名はモクレン科と記載）", kumamoto: "高木・常緑樹。樹形は半卵" },
  { item: "花", setagaya: "鑑賞時期は花で3〜4月。花は黄色で芳香がある", kumamoto: "記載なし" },
  { item: "生育", setagaya: "生育が遅い", kumamoto: "萌芽力が弱いので、剪定を好まない" },
  { item: "剪定", setagaya: "手入時期の欄は空欄", kumamoto: "剪定時期 4〜5月。剪定の欄は「弱」に印" },
  { item: "植え付け（移植）", setagaya: "3月下旬〜4月中旬。移植難易は△（移植困難）", kumamoto: "記載なし" },
  { item: "日当たり・土", setagaya: "日照△（日影を好む）、乾湿○（中間）、好む土壌は砂壌土。都市適応性○（適応性中）", kumamoto: "日当たりの欄は「中」「陰」に印" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">世田谷区（樹木一覧）</th>
          <th className="border px-2 py-2 text-left">熊本市（主要樹種の特徴）</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.item}>
            <td className="border px-2 py-2">{r.item}</td>
            <td className="border px-2 py-2">{r.setagaya}</td>
            <td className="border px-2 py-2">{r.kumamoto}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月29日に、世田谷区「建築にともなう緑化のための植栽ガイドブック」の樹木一覧（PDF）と、熊本市「公共施設樹木の維持管理ガイドライン」（PDF）の「熊本平野部の主要樹種の特徴」を開き、オガタマノキの行を当サイトで並べました。記号の意味は世田谷区の一覧の凡例によります。時期は地域によって前後します。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "ogatamanoki-sodatekata",
  published: "2026-11-29",
  updatedLabel: "2026年11月29日",
  h1: "オガタマノキの育て方｜生育が遅く剪定を好まない常緑高木。切るなら4〜5月、植え付けは3月下旬〜4月中旬",
  breadcrumbLabel: "オガタマノキの育て方",
  tagChips: ["オガタマノキ", "オガタマ", "常緑高木", "モクレン科", "剪定時期"],
  ldHeadline: "オガタマノキの育て方｜生育が遅く剪定を好まない常緑高木。切るなら4〜5月、植え付けは3月下旬〜4月中旬",
  ldDescription:
    "オガタマノキの花の時期、植え付け・剪定の時期、日当たりと土を、世田谷区と熊本市の公的資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        オガタマノキは、早春に香りのある花を咲かせる常緑の高木です。熊本市のガイドラインは、<Hl>萌芽力が弱いので、剪定を好まない</Hl>とし、剪定時期を<Hl>4〜5月</Hl>としています（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a>、2026年11月29日確認）。
      </p>
      <p>
        世田谷区の植栽ガイドブックの樹木一覧は、<Hl>生育が遅い</Hl>こと、花は3〜4月で黄色く芳香があること、移植は難しいことを載せています（出典：<a href={SETAGAYA_6} className={A} target="_blank" rel="noopener noreferrer">世田谷区「建築にともなう緑化のための植栽ガイドブック」樹木一覧（PDF）</a>、同日確認）。本記事では、2つの資料の記載を並べて、庭で育てるときの手入れを整理します。
      </p>
    </>
  ),
  conclusionTitle: "オガタマノキは生育が遅く、萌芽力が弱いため、毎年切って形を整える木ではありません。切る必要がある枝だけを4〜5月に付け根から抜きます。移植が難しいため、植える場所は最初によく決め、植え付けは3月下旬〜4月中旬に行います。",
  conclusionBody: (
    <>
      <p>2つの自治体の資料の記載を並べると、次のとおりです。</p>
      {table}
      <p className="mt-4">
        萌芽力が弱い木は、切った後に新しい芽が出にくく、切り詰めた部分の枝葉が戻りにくくなります（当サイトの整理）。生育も遅いため、<Hl>大きくなりすぎない場所を選んで植え、剪定は枯れ枝・込み合った枝を抜く程度にとどめる</Hl>のが、2つの資料に沿った育て方です。
      </p>
    </>
  ),
  basicsHeading: "オガタマノキを育てる前に知っておきたい4つの性質",
  basicsIntro: <p>以下は、各資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "性質",
  basics: [
    {
      title: "常緑の高木",
      desc: "世田谷区は常緑・高木（モクレン科）、熊本市は高木・常緑樹で樹形を半卵としています。",
    },
    {
      title: "生育が遅く、萌芽力が弱い",
      desc: "世田谷区は生育が遅いとし、熊本市は萌芽力が弱いので剪定を好まないとしています。",
    },
    {
      title: "早春に香りのある黄色の花",
      desc: "世田谷区の一覧は、鑑賞時期を花で3〜4月とし、花は黄色で芳香があるとしています。",
    },
    {
      title: "移植が難しい",
      desc: "世田谷区の一覧の移植難易は△（移植困難）で、移植時期は3月下旬〜4月中旬です。",
    },
  ],
  stepsHeading: "オガタマノキの手入れ4つの手順",
  stepsIntro: <p>世田谷区の樹木一覧と熊本市のガイドラインの記載にもとづく流れです。</p>,
  steps: [
    {
      title: "植える場所を決める",
      desc: "世田谷区の一覧は、日照△（日影を好む）、乾湿○（中間）、好む土壌を砂壌土としています。移植が難しいため、将来の大きさを見込んで場所を選びます。",
    },
    {
      title: "3月下旬〜4月中旬に植え付ける",
      desc: "世田谷区の一覧の移植時期です。",
    },
    {
      title: "3〜4月の花を楽しむ",
      desc: "花は黄色で芳香があります（世田谷区）。",
    },
    {
      title: "切るなら4〜5月に、必要な枝だけ抜く",
      desc: "熊本市は剪定時期を4〜5月とし、萌芽力が弱いので剪定を好まないとしています。枯れ枝・込み合った枝を付け根から抜く程度にとどめます（当サイトの整理）。",
    },
  ],
  ngHeading: "オガタマノキの手入れで避けたいこと",
  ngs: [
    {
      title: "毎年の刈り込みや強い切り詰めは避けます",
      desc: "熊本市は萌芽力が弱いので剪定を好まないとしています。",
    },
    {
      title: "植えた後に何度も場所を変えることは避けます",
      desc: "世田谷区の一覧の移植難易は△（移植困難）です。",
    },
    {
      title: "すぐに大きくなると考えないようにします",
      desc: "世田谷区は生育が遅いとしています。目隠しなどを急ぐ場所には向きません（当サイトの整理）。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      高くなった枝の整理や、どうしても移植が必要になった場合は、剪定業者・植木屋に相談してください。「萌芽力が弱い木なので、4〜5月に必要な枝だけ抜いてほしい」と伝えると、強く切りすぎるのを避けやすくなります。移植は困難とされる木のため、事前に見積もりと作業方法の説明を受けてください。
    </p>,
    <p key="2">
      名前の似た木は<Link href="/karatane-ogatama-sentei/" className={A}>カラタネオガタマの剪定</Link>、同じモクレン科の木は<Link href="/taisanboku-sentei/" className={A}>タイサンボクの剪定</Link>、業者ごとの料金の出し方は<Link href="/agents/" className={A}>庭業者の一覧・比較</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "オガタマノキの手入れを業者に相談する",
  ctaText: "高くなったオガタマノキの枝の整理や移植の相談は、業者に任せると安心です。",
  faqHeading: "オガタマノキの育て方でよくある質問",
  faqs: [
    {
      q: "オガタマノキの剪定はいつ行えばよいですか？",
      a: "熊本市のガイドラインは剪定時期を4〜5月としています。萌芽力が弱いので剪定を好まないともしているため、必要な枝だけを切ります。",
    },
    {
      q: "花はいつ咲きますか？",
      a: "世田谷区の樹木一覧は、鑑賞時期を花で3〜4月とし、花は黄色で芳香があるとしています。",
    },
    {
      q: "植え替え（移植）はできますか？",
      a: "世田谷区の一覧の移植難易は△（移植困難）です。行う場合は移植時期の3月下旬〜4月中旬に、業者に相談します。",
    },
    {
      q: "日陰でも育ちますか？",
      a: "世田谷区の一覧の日照は△（日影を好む）です。熊本市の表も、日当たりの欄の「中」「陰」に印があります。",
    },
  ],
  related: [
    { href: "/karatane-ogatama-sentei/", label: "カラタネオガタマの剪定", desc: "名前の似た常緑の花木" },
    { href: "/taisanboku-sentei/", label: "タイサンボクの剪定", desc: "同じモクレン科の常緑高木" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "日の当たりにくい場所に植える木" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種によって適期が違う理由" },
  ],
};

export default function OgatamanokiSodatekataPage() {
  return <KnowArticle data={data} />;
}
