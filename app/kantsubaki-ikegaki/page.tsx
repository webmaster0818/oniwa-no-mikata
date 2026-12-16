import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kantsubaki-ikegaki/";
const A = "text-[#2D7F3E] underline";
const ASHIYA = "https://www.city.ashiya.lg.jp/gairoju/documents/gairojyu_kihonsyo.pdf";
const SETAGAYA_5 = "https://www.city.setagaya.lg.jp/documents/4728/29589_5.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "寒椿（カンツバキ）の生垣｜刈り込みは花後〜5月の年1回。6月上旬から花芽ができるので夏以降は控える｜お庭のミカタ",
  },
  description:
    "寒椿（カンツバキ）の生垣の刈り込み時期と方法を、芦屋市「街路樹等維持管理基本書」と世田谷区の植栽ガイドブックをもとに整理しました。花芽ができる時期、裾と天端の刈り方、チャドクガへの注意を並べています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "寒椿（カンツバキ）の生垣",
    description:
      "芦屋市の基本書は、カンツバキの刈込みを花後〜5月・年1回とし、花芽の分化期を6月上旬〜9月上旬、開花期を11月中旬〜2月中旬としています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { item: string; value: string; src: string }[] = [
  { item: "刈込みの時期・頻度", value: "花後〜5月、1回／年", src: "芦屋市（低木の刈込み）" },
  { item: "花芽の分化期", value: "6月上旬〜9月上旬（花芽の位置は頂芽）", src: "芦屋市（花芽分化期の表）" },
  { item: "開花期", value: "11月中旬〜2月中旬", src: "芦屋市（花芽分化期の表）" },
  { item: "生垣の刈り方", value: "裾を弱く、天端を強く刈込む（下枝の枯れ上がりを防ぐ）", src: "芦屋市" },
  { item: "花芽分化後の花木", value: "9〜10月の刈り込みは控える", src: "世田谷区" },
  { item: "害虫", value: "チャドクガはツバキ、サザンカ、チャノキなどツバキの仲間を食害。幼虫は4〜9月の間に年2回発生", src: "世田谷区" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">資料の記載</th>
          <th className="border px-2 py-2 text-left">出典</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.item}>
            <td className="border px-2 py-2">{r.item}</td>
            <td className="border px-2 py-2">{r.value}</td>
            <td className="border px-2 py-2">{r.src}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月29日に、芦屋市「街路樹等維持管理基本書」（令和3年3月・PDF）の中低木の刈込み剪定の表と花木の花芽分化期の表、世田谷区「建築にともなう緑化のための植栽ガイドブック」維持・管理（PDF）を開き、当サイトで1つの表にまとめました。芦屋市の資料は街路樹の管理のための基本書で、時期は地域によって前後します。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "kantsubaki-ikegaki",
  published: "2026-11-29",
  updatedLabel: "2026年11月29日",
  h1: "寒椿（カンツバキ）の生垣｜刈り込みは花後〜5月の年1回。6月上旬から花芽ができるので夏以降は控える",
  breadcrumbLabel: "寒椿（カンツバキ）の生垣",
  tagChips: ["寒椿", "カンツバキ", "生垣", "刈り込み", "チャドクガ"],
  ldHeadline: "寒椿（カンツバキ）の生垣｜刈り込みは花後〜5月の年1回。6月上旬から花芽ができるので夏以降は控える",
  ldDescription:
    "寒椿（カンツバキ）の生垣の刈り込み時期、花芽ができる時期、裾と天端の刈り方、チャドクガへの注意を、芦屋市と世田谷区の公的資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        寒椿（カンツバキ）は、冬に花を咲かせる低木で、生垣にも使われます。芦屋市の街路樹等維持管理基本書は、カンツバキの刈込みを<Hl>花後〜5月・年1回</Hl>とし、花芽の分化期を<Hl>6月上旬〜9月上旬</Hl>、開花期を11月中旬〜2月中旬としています（出典：<a href={ASHIYA} className={A} target="_blank" rel="noopener noreferrer">芦屋市「街路樹等維持管理基本書」（PDF）</a>、2026年11月29日確認）。
      </p>
      <p>
        世田谷区の植栽ガイドブックは、花芽分化後の花木では<Hl>9〜10月の刈り込みは控えましょう</Hl>としています（出典：<a href={SETAGAYA_5} className={A} target="_blank" rel="noopener noreferrer">世田谷区「建築にともなう緑化のための植栽ガイドブック」維持・管理（PDF）</a>、同日確認）。花を楽しむ生垣にするには、刈る時期を花の後に寄せることが要点です。
      </p>
    </>
  ),
  conclusionTitle: "寒椿の生垣は、冬の花が終わってから5月までに年1回刈り込みます。6月上旬からは翌冬の花芽ができ始めるため、夏から秋に刈ると花が減ります（当サイトの整理）。生垣は裾を弱く、上部を強く刈り、下枝の枯れ上がりを防ぎます。",
  conclusionBody: (
    <>
      <p>本日開いた2つの資料の記載を並べると、次のとおりです。</p>
      {table}
      <p className="mt-4">
        芦屋市の表では、花芽の位置は<Hl>頂芽</Hl>（枝の先端）です。枝先を刈り込むと花芽を落とすことになるため、花芽ができ始める6月上旬より前に刈り込みを終えると、冬の花を残しやすくなります（当サイトの整理）。なお、芦屋市の同じ表は、サザンカの刈込みも花後〜5月・年1回としています。
      </p>
    </>
  ),
  basicsHeading: "寒椿を生垣にする前に知っておきたい4つの点",
  basicsIntro: <p>以下は、各資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "冬に咲く花木です",
      desc: "芦屋市の表は、カンツバキの開花期を11月中旬〜2月中旬としています。",
    },
    {
      title: "花芽は夏の間にできます",
      desc: "芦屋市の表は、花芽の分化期を6月上旬〜9月上旬、花芽の位置を頂芽としています。",
    },
    {
      title: "刈り込みは年1回が目安です",
      desc: "芦屋市の低木の刈込みの表は、カンツバキを花後〜5月・1回／年としています。",
    },
    {
      title: "チャドクガがつくツバキの仲間です",
      desc: "世田谷区は、チャドクガはツバキ、サザンカ、チャノキなどツバキの仲間を食害する害虫で、幼虫は4〜9月の間に年2回発生するとしています。",
    },
  ],
  stepsHeading: "寒椿の生垣を刈り込む4つの手順",
  stepsIntro: <p>芦屋市の基本書と世田谷区の植栽ガイドブックの記載にもとづく流れです。</p>,
  steps: [
    {
      title: "花が終わったら刈り込みの準備をする",
      desc: "芦屋市の表の刈込み時期は花後〜5月です。花が終わった株から刈り込みます。",
    },
    {
      title: "枝の密生した部分を中すかしする",
      desc: "世田谷区は、枝の密生した箇所は、内部に日光を入れるために中すかしを行い、樹冠の外側のラインを一定の形に添わせて切るとしています。",
    },
    {
      title: "上部を強く、裾を弱く刈る",
      desc: "芦屋市は、生垣式に植栽されているものは裾を弱く、天端を強く刈込むとしています（下枝の枯れ上がりを防ぐ）。世田谷区も、上部の枝を強く、下部の枝を弱く刈り込むと裾のラインを美しく保てるとしています。",
    },
    {
      title: "4〜9月はチャドクガを確認する",
      desc: "世田谷区は、発生初期は葉の裏に固まって群生するため、その部分の枝を切り取り廃棄処分するとしています。毒毛があるため素手で触れないようにします。",
    },
  ],
  ngHeading: "寒椿の生垣で避けたいこと",
  ngs: [
    {
      title: "6月以降の刈り込みは避けます",
      desc: "芦屋市の表では花芽の分化期が6月上旬〜9月上旬です。この時期以降に枝先を刈ると、冬の花が減ります（当サイトの整理）。",
    },
    {
      title: "9〜10月の刈り込みは避けます",
      desc: "世田谷区は、花芽分化後の花木では9〜10月の刈り込みは控えるとしています。",
    },
    {
      title: "チャドクガの毛に素手で触れることは避けます",
      desc: "世田谷区は、チャドクガは全身に無数の毒毛があり、直接触れたときはもちろん、抜け殻に触れても炎症を起こすとしています。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      生垣が長い場合や、チャドクガが広がってしまった場合は、剪定業者・植木屋に相談してください。「寒椿なので、花後から5月までに刈り込んでほしい」と伝えると、花芽を落とす時期の作業を避けやすくなります。見積もりでは、刈り込んだ枝葉の処分費が含まれるかを確認してください。
    </p>,
    <p key="2">
      ツバキ・サザンカ全般の手入れは<Link href="/tsubaki-sazanka-teire/" className={A}>ツバキ・サザンカの手入れ</Link>、生垣の刈り込みの基本は<Link href="/ikegaki-karikomi/" className={A}>生垣の刈り込みの基礎知識</Link>、生垣に向く樹種は<Link href="/ikegaki-shurui/" className={A}>生垣に向く木の種類</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "寒椿の生垣の刈り込みを業者に相談する",
  ctaText: "長い生垣の刈り込みや、チャドクガがついた枝の処理は、業者に任せると安心です。",
  faqHeading: "寒椿の生垣でよくある質問",
  faqs: [
    {
      q: "寒椿の生垣はいつ刈り込めばよいですか？",
      a: "芦屋市の街路樹等維持管理基本書は、カンツバキの刈込みを花後〜5月・年1回としています。",
    },
    {
      q: "夏に刈り込んだら花が咲きませんでした。なぜですか？",
      a: "芦屋市の表では、カンツバキの花芽の分化期は6月上旬〜9月上旬で、花芽の位置は頂芽です。この時期以降に枝先を刈ると、できた花芽を切ることになります（当サイトの整理）。",
    },
    {
      q: "生垣の下の方がすかすかになってきました。",
      a: "芦屋市は、生垣式の植栽は裾を弱く、天端を強く刈込むことで下枝の枯れ上がりを防ぐとしています。詳しくは生垣の下枝が枯れるときの記事も参考にしてください。",
    },
    {
      q: "寒椿にもチャドクガはつきますか？",
      a: "世田谷区は、チャドクガはツバキ、サザンカ、チャノキなどツバキの仲間を食害するとしています。幼虫は4〜9月の間に年2回発生します。",
    },
  ],
  related: [
    { href: "/tsubaki-sazanka-teire/", label: "ツバキ・サザンカの手入れ", desc: "剪定時期とチャドクガへの注意" },
    { href: "/ikegaki-karikomi/", label: "生垣の刈り込みの基礎知識", desc: "時期・頻度・道具と手順" },
    { href: "/ikegaki-shitaeda-kare/", label: "生垣の下枝が枯れる", desc: "すき間があくときの原因と再生" },
    { href: "/kemushi-chui/", label: "毛虫に触れたときの注意と予防", desc: "チャドクガなどの毛虫" },
    { href: "/ochanoki-sentei/", label: "お茶の木の剪定", desc: "深さ別の切り方と時期" },
  ],
};

export default function KantsubakiIkegakiPage() {
  return <KnowArticle data={data} />;
}
