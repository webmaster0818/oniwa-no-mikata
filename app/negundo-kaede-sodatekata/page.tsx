import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/negundo-kaede-sodatekata/";
const A = "text-[#2D7F3E] underline";
const HRO = "https://www.hro.or.jp/upload/3323/gairoju05.pdf";
const OBIHIRO = "https://www.city.obihiro.hokkaido.jp/_res/projects/default_project/_page_/001/002/950/gairoju_setumei.pdf";
const SETAGAYA_5 = "https://www.city.setagaya.lg.jp/documents/4728/29589_5.pdf";
const ENV_LIST2 = "https://www.env.go.jp/nature/intro/2outline/list/list2_plants.pdf";
const ENV_TOKUTEI = "https://www.env.go.jp/nature/intro/2outline/list.html";

export const metadata: Metadata = {
  title: {
    absolute: "ネグンドカエデの育て方｜北アメリカ原産の落葉高木。街路樹では8〜10m、剪定には耐える。切るなら葉が落ちた冬｜お庭のミカタ",
  },
  description:
    "ネグンドカエデ（トネリコバノカエデ）の育て方を、北海道立総合研究機構 林業試験場「北海道の街路樹」、帯広市の街路樹の説明、世田谷区の植栽ガイドブックをもとに整理しました。樹高、剪定の時期、外来種リストでの扱いを並べています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ネグンドカエデの育て方",
    description:
      "道総研 林業試験場の資料は、ネグンドカエデを北アメリカ原産の落葉広葉樹とし、街路樹としての樹高を8〜10m、「剪定も耐えられる」としています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { item: string; value: string; src: string }[] = [
  { item: "原産・樹の種類", value: "北アメリカ原産の落葉広葉樹。鳥の羽状の葉をしているが、カエデの一種", src: "道総研 林業試験場" },
  { item: "別名", value: "トネリコバノカエデ（モクセイ科のトネリコに似た葉をもつカエデの意味）", src: "帯広市" },
  { item: "大きさ", value: "街路樹としての樹高 8〜10m／高さ10〜15mになる", src: "道総研 林業試験場／帯広市" },
  { item: "見どころ", value: "樹形、葉の形、若枝、（黄葉）。翼のある果実をつける", src: "道総研 林業試験場／帯広市" },
  { item: "剪定", value: "剪定も耐えられる", src: "道総研 林業試験場" },
  { item: "品種", value: "葉に白や黄色の斑入り品種もある。新植は少なくなり、苗木の生産量は少ない", src: "道総研 林業試験場" },
  { item: "外来種の扱い", value: "外来種リスト（第２版）＜植物＞と特定外来生物等一覧に、ネグンドカエデ（Acer negundo）の掲載は見当たらない", src: "環境省（当サイトで検索）" },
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
      2026年11月29日に、北海道立総合研究機構 林業試験場「北海道の街路樹 －街路樹の種類と事例集－」（PDF）のネグンドカエデの項、帯広市「帯広市内の主な街路樹」（PDF）、環境省「我が国の生態系等に被害を及ぼすおそれのある外来種リスト（第２版）＜植物＞」（2026.9.11 の表記があるPDF）と「特定外来生物等一覧」を開き、当サイトで1つの表にまとめました。外来種の扱いは、本日時点の両資料を当サイトで検索した結果です。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "negundo-kaede-sodatekata",
  published: "2026-11-29",
  updatedLabel: "2026年11月29日",
  h1: "ネグンドカエデの育て方｜北アメリカ原産の落葉高木。街路樹では8〜10m、剪定には耐える。切るなら葉が落ちた冬",
  breadcrumbLabel: "ネグンドカエデの育て方",
  tagChips: ["ネグンドカエデ", "トネリコバノカエデ", "斑入り", "落葉高木", "剪定時期"],
  ldHeadline: "ネグンドカエデの育て方｜北アメリカ原産の落葉高木。街路樹では8〜10m、剪定には耐える。切るなら葉が落ちた冬",
  ldDescription:
    "ネグンドカエデ（トネリコバノカエデ）の樹高、剪定の時期、外来種リストでの扱いを、北海道の公的資料と世田谷区・環境省の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        ネグンドカエデは、葉がカエデらしくない羽状の形をした落葉樹です。北海道立総合研究機構 林業試験場の資料は、<Hl>北アメリカ原産の落葉広葉樹</Hl>で、街路樹としての樹高を<Hl>8〜10m</Hl>とし、植栽上の留意点に「<Hl>剪定も耐えられる</Hl>」と書いています（出典：<a href={HRO} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場「北海道の街路樹」（PDF）</a>、2026年11月29日確認）。
      </p>
      <p>
        帯広市の街路樹の説明は、別名をトネリコバノカエデとし、高さ10〜15mになる、翼のある果実をつけると説明しています（出典：<a href={OBIHIRO} className={A} target="_blank" rel="noopener noreferrer">帯広市「帯広市内の主な街路樹」（PDF）</a>、同日確認）。家庭の庭では、この大きさを前提に植える場所と剪定を考えることになります。
      </p>
    </>
  ),
  conclusionTitle: "ネグンドカエデは、街路樹でも8〜10mになる落葉高木です。剪定には耐える木とされているため、大きさを抑えたい場合は、葉が落ちて枝の付き方が分かる冬に、伸びすぎた枝を付け根から抜いて調整します。植える前に、成長したときの高さと枝の広がりが収まる場所かを確かめてください。",
  conclusionBody: (
    <>
      <p>本日開いた資料の記載を並べると、次のとおりです。</p>
      {table}
      <p className="mt-4">
        剪定の時期について、ネグンドカエデ個別の時期を示した公的資料は本日見つかりませんでした。世田谷区の植栽ガイドブックは、一般的な落葉樹の剪定を「<Hl>葉が落ちて枝のつき方が良く分かる冬</Hl>に行うとやりやすく」、冬は休眠しているので切り口も傷みにくいとしています（出典：<a href={SETAGAYA_5} className={A} target="_blank" rel="noopener noreferrer">世田谷区「建築にともなう緑化のための植栽ガイドブック」維持・管理（PDF）</a>、同日確認）。本記事では、この一般的な落葉樹の目安に沿って整理しています。
      </p>
    </>
  ),
  basicsHeading: "ネグンドカエデを植える前に確認したい4つの点",
  basicsIntro: <p>以下は、各資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "確認点",
  basics: [
    {
      title: "大きくなる落葉高木です",
      desc: "道総研 林業試験場は街路樹としての樹高を8〜10m、帯広市は高さ10〜15mになるとしています。",
    },
    {
      title: "葉の形がカエデらしくありません",
      desc: "道総研 林業試験場は「鳥の羽状をしているが、カエデの一種」、帯広市は別名トネリコバノカエデの由来をトネリコに似た葉としています。",
    },
    {
      title: "斑入りの品種があります",
      desc: "道総研 林業試験場は、葉に白や黄色の斑入り品種もあるとしています。一方で、新植は少なくなり、現在は苗木の生産量は少ないとも書いています。",
    },
    {
      title: "外来種リストに名前は見当たりません",
      desc: "本日開いた環境省の外来種リスト（第２版）＜植物＞と特定外来生物等一覧を当サイトで検索した範囲では、ネグンドカエデ（Acer negundo）の掲載は見当たりませんでした。",
    },
  ],
  stepsHeading: "ネグンドカエデの手入れ4つの手順",
  stepsIntro: <p>道総研 林業試験場の留意点と、世田谷区の一般的な剪定の考え方にもとづく流れです。</p>,
  steps: [
    {
      title: "成長後の大きさで植える場所を決める",
      desc: "街路樹で8〜10m、帯広市の説明では10〜15mになる木です。建物・電線・隣地との距離に余裕がある場所を選びます（当サイトの整理）。",
    },
    {
      title: "冬に枯れ枝・折れ枝から取り除く",
      desc: "世田谷区の植栽ガイドブックは、最初に除去する枝を枯れ枝、折れ枝、病気の枝としています。",
    },
    {
      title: "伸びすぎた枝を付け根から抜く",
      desc: "世田谷区は、高く伸びすぎた枝や道路・隣地に支障となっている枝を確認し、樹形が偏らないように剪定するとしています。",
    },
    {
      title: "斑入り品種は葉の色を見て整える",
      desc: "斑入り品種の場合、斑の入らない緑の枝が出ることがあります。気になる枝は付け根から切ります（当サイトの整理）。",
    },
  ],
  ngHeading: "ネグンドカエデの手入れで避けたいこと",
  ngs: [
    {
      title: "狭い場所に植えることは避けます",
      desc: "街路樹でも8〜10mになる木です（道総研 林業試験場）。後から大きく切り詰める必要が出やすくなります（当サイトの整理）。",
    },
    {
      title: "葉が茂っている時期の大がかりな剪定は避けます",
      desc: "世田谷区は、一般的な落葉樹の剪定を、葉が落ちて枝の付き方が分かる冬に行うとやりやすいとしています。",
    },
    {
      title: "高所の枝を無理に自分で切ることは避けます",
      desc: "世田谷区は、高木の枯れ枝はいつ折れて落ちてくるか分からず危険なので、早めに取り除くよう書いています。高い位置の作業は業者に任せます（当サイトの整理）。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      高さが脚立で届かなくなった場合や、建物・電線・隣地に枝がかかっている場合は、剪定業者・植木屋に相談してください。「落葉期の冬に、伸びすぎた枝を付け根から抜いて小さくしたい」と伝えると、作業内容をすり合わせやすくなります。見積もりでは、枝の処分費が含まれるかを確認してください。
    </p>,
    <p key="2">
      カエデ類の剪定の考え方は<Link href="/momiji-kaede-teire/" className={A}>モミジ・カエデの手入れ</Link>、同じく大きくなるカエデは<Link href="/toukaede-sodatekata/" className={A}>トウカエデの育て方</Link>、業者ごとの料金の出し方は<Link href="/agents/" className={A}>庭業者の一覧・比較</Link>にまとめています。外来種の扱いは<a href={ENV_LIST2} className={A} target="_blank" rel="noopener noreferrer">環境省 外来種リスト（第２版）＜植物＞（PDF）</a>と<a href={ENV_TOKUTEI} className={A} target="_blank" rel="noopener noreferrer">環境省 特定外来生物等一覧</a>によります（いずれも2026年11月29日確認）。
    </p>,
  ],
  ctaHeading: "ネグンドカエデの剪定を業者に相談する",
  ctaText: "高くなったネグンドカエデの枝の整理や、大きさの調整は、業者に任せると安心です。",
  faqHeading: "ネグンドカエデの育て方でよくある質問",
  faqs: [
    {
      q: "ネグンドカエデはどのくらいの高さになりますか？",
      a: "道総研 林業試験場の資料は、街路樹としての樹高を8〜10mとしています。帯広市の説明は、高さ10〜15mになるとしています。",
    },
    {
      q: "剪定はいつ行えばよいですか？",
      a: "ネグンドカエデ個別の剪定時期を示した公的資料は本日見つかりませんでした。世田谷区の植栽ガイドブックは、一般的な落葉樹の剪定を、葉が落ちて枝の付き方が分かる冬に行うとやりやすいとしています。",
    },
    {
      q: "強く剪定しても大丈夫ですか？",
      a: "道総研 林業試験場の資料は「剪定も耐えられる」としています。ただし、一度に大きく切り詰めると樹形が乱れやすいため、伸びすぎた枝を付け根から抜く方法で調整します（当サイトの整理）。",
    },
    {
      q: "ネグンドカエデは外来種として規制されていますか？",
      a: "北アメリカ原産の木です。本日開いた環境省の特定外来生物等一覧と外来種リスト（第２版）＜植物＞を当サイトで検索した範囲では、ネグンドカエデ（Acer negundo）の掲載は見当たりませんでした。",
    },
  ],
  related: [
    { href: "/momiji-kaede-teire/", label: "モミジ・カエデの手入れ", desc: "強剪定を避ける理由" },
    { href: "/toukaede-sodatekata/", label: "トウカエデの育て方", desc: "同じく大きくなるカエデ" },
    { href: "/kohauchiwakaede-sodatekata/", label: "コハウチワカエデの育て方", desc: "同じカエデの仲間" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種によって適期が違う理由" },
  ],
};

export default function NegundoKaedeSodatekataPage() {
  return <KnowArticle data={data} />;
}
