import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/toukaede-sodatekata/";
const A = "text-[#2D7F3E] underline";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const ASHIYA = "https://www.city.ashiya.lg.jp/gairoju/documents/gairojyu_kihonsyo.pdf";
const SAITAMA_2 = "https://www.pref.saitama.lg.jp/documents/4144/gairozyusenntei2.pdf";
const SAITAMA_1 = "https://www.pref.saitama.lg.jp/documents/4144/gairozyusenntei1.pdf";
const FUKUOKA = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "トウカエデの育て方｜成長が早く徒長枝が出やすい。剪定は落葉期の11〜2月に、芯を1本立てて毎年軽く整える｜お庭のミカタ",
  },
  description:
    "トウカエデの育て方と剪定を、熊本市の樹木管理ガイドライン・芦屋市の街路樹等維持管理基本書・埼玉県の街路樹剪定マニュアル・福岡県の病害虫資料をもとに整理しました。性質、剪定の時期と切り方、つきやすい虫を並べています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "トウカエデの育て方",
    description:
      "熊本市は、トウカエデは徒長枝が伸び樹形が乱れやすいので、こまめな剪定が必要としています。剪定時期は11〜2月です。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { src: string; item: string; value: string }[] = [
  { src: "熊本市（主要樹種の特徴）", item: "樹形・剪定時期", value: "樹形は半球。剪定時期は11〜2月。徒長枝が伸び樹形が乱れやすいので、こまめな剪定が必要" },
  { src: "芦屋市（街路樹等維持管理基本書）", item: "性質", value: "成長が早い樹種としてトウカエデを挙げる。樹形は卵円型・直幹形" },
  { src: "芦屋市（同上）", item: "冬期剪定", value: "幹が特に曲がるので、傾きの反対方向へ芯を立てて樹木の傾きを修正する" },
  { src: "埼玉県（街路樹剪定マニュアル 主要街路樹一覧）", item: "特性", value: "落葉・広葉、成長速度は早、陽樹、外来。剪定頻度は毎年。備考は「紅葉する、アブラムシがつく」" },
  { src: "福岡県（【花き花木】病害虫）", item: "害虫", value: "アメリカシロヒトリの加害樹種としてサクラ、クワ、スズカケノキとともにトウカエデを挙げる" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">資料</th>
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">記載の内容</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r, i) => (
          <tr key={i}>
            <td className="border px-2 py-2">{r.src}</td>
            <td className="border px-2 py-2">{r.item}</td>
            <td className="border px-2 py-2">{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月29日に、熊本市「公共施設樹木の維持管理ガイドライン」（熊本平野部の主要樹種の特徴）、芦屋市「街路樹等維持管理基本書」、埼玉県「街路樹剪定マニュアル」（7 主要街路樹の管理・剪定方法等）、福岡県「【花き花木】病害虫・雑草の発生生態と防除」（いずれもPDF）を開き、トウカエデの記載を当サイトで並べました。いずれも街路樹・公共施設の樹木としての記載で、庭木の場合は大きさや環境に合わせて読み替えが必要です。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "toukaede-sodatekata",
  published: "2026-11-29",
  updatedLabel: "2026年11月29日",
  h1: "トウカエデの育て方｜成長が早く徒長枝が出やすい。剪定は落葉期の11〜2月に、芯を1本立てて毎年軽く整える",
  breadcrumbLabel: "トウカエデの育て方",
  tagChips: ["トウカエデ", "カエデ", "落葉樹", "剪定時期", "紅葉"],
  ldHeadline: "トウカエデの育て方｜成長が早く徒長枝が出やすい。剪定は落葉期の11〜2月に、芯を1本立てて毎年軽く整える",
  ldDescription:
    "トウカエデの性質と剪定の時期・切り方、つきやすい虫を、熊本市・芦屋市・埼玉県・福岡県の公的資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        トウカエデは、街路樹や公園でよく見かける、紅葉するカエデの仲間です。熊本市の公共施設樹木の維持管理ガイドラインは、トウカエデの<Hl>剪定時期を11〜2月</Hl>とし、<Hl>徒長枝が伸び樹形が乱れやすいので、こまめな剪定が必要</Hl>としています（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a>、2026年11月29日確認）。
      </p>
      <p>
        芦屋市の街路樹等維持管理基本書も、トウカエデを<Hl>成長が早い樹種</Hl>として挙げています。本記事では、街路樹の管理資料に書かれている性質と剪定の考え方を、庭で育てるときの目安として整理します。
      </p>
    </>
  ),
  conclusionTitle: "トウカエデは成長が早く、徒長枝が伸びて樹形が乱れやすい木です。剪定は落葉期の11〜2月に、芯となる幹を1本立て、伸びすぎた枝を分かれ目で切り返す形で毎年軽く整えます。春から秋はアブラムシや毛虫に注意します。",
  conclusionBody: (
    <>
      <p>4つの自治体の資料の記載を並べると、次のとおりです。</p>
      {table}
      <p className="mt-4">
        熊本市は、落葉樹の冬季剪定（11〜2月頃）で骨格を整え、<Hl>紅葉の美しい樹木は紅葉が終わってから剪定</Hl>するとしています。トウカエデもこの考え方に合わせ、紅葉を見終えて葉が落ちてから切り始めると、秋の見どころを残せます（当サイトの整理）。成長が早いため、何年も放置してから強く切るより、<Hl>毎年少しずつ整える</Hl>ほうが樹形を保ちやすくなります。
      </p>
    </>
  ),
  basicsHeading: "トウカエデを育てる前に知っておきたい4つの性質",
  basicsIntro: <p>以下は、各資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "性質",
  basics: [
    {
      title: "成長が早い",
      desc: "芦屋市は成長が早い樹種としてトウカエデを挙げ、埼玉県の一覧でも成長速度は「早」です。",
    },
    {
      title: "徒長枝が出やすい",
      desc: "熊本市は、徒長枝が伸び樹形が乱れやすいので、こまめな剪定が必要としています。埼玉県の一覧の剪定頻度も「毎年」です。",
    },
    {
      title: "日当たりを好む",
      desc: "埼玉県の一覧では陽樹に分類されています。在来・外来の欄は「外」です。備考には「紅葉する」とあります。",
    },
    {
      title: "幹が曲がりやすい",
      desc: "芦屋市は、トウカエデは特に幹が曲がるので、傾きの反対方向へ芯を立てて樹木の傾きを修正するとしています。",
    },
  ],
  stepsHeading: "トウカエデの剪定4つの手順",
  stepsIntro: <p>熊本市・芦屋市・埼玉県の剪定の考え方にもとづく流れです。</p>,
  steps: [
    {
      title: "紅葉が終わった落葉期（11〜2月）に行う",
      desc: "熊本市は剪定時期を11〜2月とし、紅葉の美しい樹木は紅葉が終わってから剪定するとしています。寒さが厳しい時期は切り口の枯れ込みが心配なため、厳寒期を避けるとしています。",
    },
    {
      title: "芯となる幹を1本決める",
      desc: "芦屋市の冬期剪定は、芯となる幹を1本立てて先端まで直立させ、主枝が重ならないように配置するとしています（イチョウの要領に準じる）。トウカエデは傾きの反対方向へ芯を立てます。",
    },
    {
      title: "徒長枝・長すぎる枝を切り取る",
      desc: "芦屋市の図は、徒長枝や長すぎる枝を切り取り、よい方向に短く伸びた枝を残すとしています。",
    },
    {
      title: "高さを抑えるときは前年の枝に切り替える",
      desc: "埼玉県のマニュアルは、トウカエデなど幹が上まで通る樹形の高さを下げるときは、幹から出た直立性の前年生枝の直上で切り替えるとしています。古い枝の途中でぶつ切りにはしません。",
    },
  ],
  ngHeading: "トウカエデの手入れで避けたいこと",
  ngs: [
    {
      title: "何年も放置してから強く切ることは避けます",
      desc: "成長が早く徒長枝が出やすいため、熊本市はこまめな剪定が必要としています。埼玉県も剪定頻度を毎年としています。",
    },
    {
      title: "枝の途中でのぶつ切りは避けます",
      desc: "埼玉県のマニュアルは、樹冠を小さくするときも古枝部でブツ切りの切り詰めはしないとしています。",
    },
    {
      title: "紅葉の前に枝を大きく減らすことは避けます",
      desc: "熊本市は、紅葉の美しい樹木は紅葉が終わってから剪定するとしています。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      トウカエデは大きくなる木です。脚立が必要な高さまで伸びた場合や、幹の傾きを直したい場合は、剪定業者に相談してください。「紅葉のあとの冬に、芯を1本残して徒長枝を整理してほしい」と伝えると、仕上がりの考え方を共有しやすくなります。春から秋は、アブラムシや、アメリカシロヒトリ（幼虫が葉を食べるガ）の発生にも気をつけます。各資料は<a href={ASHIYA} className={A} target="_blank" rel="noopener noreferrer">芦屋市 街路樹等維持管理基本書（PDF）</a>、<a href={SAITAMA_2} className={A} target="_blank" rel="noopener noreferrer">埼玉県 街路樹剪定マニュアル 7 主要街路樹の管理・剪定方法等（PDF）</a>、<a href={SAITAMA_1} className={A} target="_blank" rel="noopener noreferrer">同 本編（PDF）</a>、<a href={FUKUOKA} className={A} target="_blank" rel="noopener noreferrer">福岡県「【花き花木】病害虫・雑草の発生生態と防除」（PDF）</a>によります（いずれも2026年11月29日確認）。
    </p>,
    <p key="2">
      カエデ・モミジ全般の手入れは<Link href="/momiji-kaede-teire/" className={A}>モミジ・カエデの手入れ</Link>、毛虫への注意は<Link href="/kemushi-chui/" className={A}>毛虫に触れたときの注意と予防</Link>、剪定の手法は<Link href="/sentei-towa/" className={A}>剪定とは</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "トウカエデの剪定を業者に相談する",
  ctaText: "大きくなったトウカエデの切り戻しや、高い位置の枝の整理は、業者に任せると安心です。",
  faqHeading: "トウカエデの育て方でよくある質問",
  faqs: [
    {
      q: "トウカエデの剪定はいつ行えばよいですか？",
      a: "熊本市は剪定時期を11〜2月としています。紅葉の美しい樹木は紅葉が終わってから剪定するとしているため、葉が落ちてから始めます。",
    },
    {
      q: "トウカエデはどのくらい早く大きくなりますか？",
      a: "芦屋市は成長が早い樹種としてトウカエデを挙げ、埼玉県の一覧でも成長速度は「早」、剪定頻度は「毎年」です。具体的な伸び方は環境で変わります。",
    },
    {
      q: "トウカエデにつきやすい虫はいますか？",
      a: "埼玉県の一覧の備考に「アブラムシがつく」とあります。福岡県の資料は、アメリカシロヒトリの加害樹種としてトウカエデを挙げています。",
    },
    {
      q: "幹が傾いてきました。",
      a: "芦屋市は、トウカエデは特に幹が曲がるので、冬期剪定で傾きの反対方向へ芯を立てて傾きを修正するとしています。",
    },
  ],
  related: [
    { href: "/negundo-kaede-sodatekata/", label: "ネグンドカエデの育て方", desc: "街路樹にも使われる北米原産のカエデ" },
    { href: "/kohauchiwakaede-sodatekata/", label: "コハウチワカエデの育て方", desc: "同じカエデの仲間" },
    { href: "/momiji-kaede-teire/", label: "モミジ・カエデの手入れ", desc: "強剪定を避ける理由" },
    { href: "/katsura-sentei/", label: "カツラの剪定", desc: "同じく紅葉・黄葉を楽しむ落葉高木" },
    { href: "/kemushi-chui/", label: "毛虫に触れたときの注意と予防", desc: "アメリカシロヒトリなどの毛虫" },
    { href: "/sentei-towa/", label: "剪定とは", desc: "枝抜き・切り詰め・切り返しの違い" },
  ],
};

export default function ToukaedeSodatekataPage() {
  return <KnowArticle data={data} />;
}
