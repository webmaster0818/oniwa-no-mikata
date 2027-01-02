import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/shibafu-5gatsu-teire/";
const A = "text-[#2D7F3E] underline";
const SAITAMA5 = "https://www.pref.saitama.lg.jp/documents/4745/shibamanual20206.pdf";
const TOKYO_KEIKAKU = "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/manual07";
const YOKOHAMA_KISETSU = "https://www.city.yokohama.lg.jp/kurashi/machizukuri-kankyo/midori-koen/midori_up/3ryokuka/hoikuentouryokuka.files/0017_20240206.pdf";
const SHIZUOKA = "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/016/967/turfmaintenancemanual.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "芝生の5月の手入れ｜芝刈りの回数を増やし、雨が続かなければ水やり。メヒシバは小さいうちに抜く｜お庭のミカタ",
  },
  description:
    "夏芝の5月の手入れを、埼玉県・東京都教育委員会・横浜市・静岡県の芝生管理マニュアルをもとに整理しました。芝刈りの回数、水やり、肥料の量、5月の雑草、補修用のポット苗づくりをまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "芝生の5月の手入れ",
    description:
      "5月は芝の伸びが早くなり、気温が上がって雨の少ない日も出てきます。芝刈りの回数を増やし、土が乾いたら水やりをします。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { src: string; item: string; note: string }[] = [
  { src: "東京都教育委員会", item: "年間計画例（夏芝のみ）", note: "芝刈り回数は4月1回、5月2回、6月3回。肥料散布回数は5月が農業用2回・芝生用1回" },
  { src: "埼玉県", item: "4〜5月の作業", note: "芝刈りは芝の生長をみながら月に4〜5回。雨が少なく乾燥が続く場合は、地面に水分が十分浸み込むくらい多めに散水。施肥は月1回、除草はこまめに" },
  { src: "横浜市", item: "春（3〜5月）の目安", note: "芝刈りは10〜14日に1回以上、刈りかすが増えたら間隔を短く。肥料は月1回。5月は気温が高くなり降雨のない日が続くことがあるので、芝生の下の土が濡れて色が変わるぐらい散水" },
  { src: "静岡県", item: "肥料の割りふりの例", note: "年間の窒素量60g/㎡の例で、5月の散布量は11g/㎡。1回の散布は窒素量5g/㎡を目安に分けて間隔をあける（バミューダグラス）" },
  { src: "静岡県", item: "ポット苗", note: "5月上旬から中旬がポット苗作成の時期として最適。2年目以降の補修は、5月にポット苗を準備し6月に植え付ける" },
  { src: "埼玉県", item: "5月の雑草", note: "メヒシバ（4〜5月）。根は大部分が土の表層にあるため、茎と共に根から除去する" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">資料</th>
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">記載の要点</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.src + r.item}>
            <td className="border px-2 py-2">{r.src}</td>
            <td className="border px-2 py-2">{r.item}</td>
            <td className="border px-2 py-2">{r.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月29日に、埼玉県 芝生化マニュアル 第5章 維持管理をしよう、東京都教育委員会「年間の維持管理活動の計画例」、横浜市環境創造局「校庭・園庭芝生管理マニュアル」（季節ごとの管理）、静岡県「誰にでもできるバミューダグラスによる園庭・校庭の芝生管理マニュアル」を開き、5月の手入れに関する記載を当サイトで並べました。いずれも夏芝の園庭・校庭向けの資料で、芝の種類・地域・使い方によって回数や量は変わります。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "shibafu-5gatsu-teire",
  published: "2026-11-29",
  updatedLabel: "2026年11月29日",
  h1: "芝生の5月の手入れ｜芝刈りの回数を増やし、雨が続かなければ水やり。メヒシバは小さいうちに抜く",
  breadcrumbLabel: "芝生の5月の手入れ",
  tagChips: ["芝生", "5月", "春の手入れ", "芝刈り", "水やり"],
  ldHeadline: "芝生の5月の手入れ｜芝刈りの回数を増やし、雨が続かなければ水やり。メヒシバは小さいうちに抜く",
  ldDescription:
    "夏芝の5月の手入れを、埼玉県・東京都教育委員会・横浜市・静岡県の芝生管理マニュアルをもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        5月は、4月に緑に戻った夏芝の伸びが早くなる時期です。東京都教育委員会の年間計画例（夏芝のみ）は、芝刈りの回数を<Hl>4月1回に対して5月2回</Hl>としています（出典：<a href={TOKYO_KEIKAKU} className={A} target="_blank" rel="noopener noreferrer">東京都教育委員会「年間の維持管理活動の計画例」（PDF）</a>、2026年11月29日確認）。
      </p>
      <p>
        水やりも5月から必要になることがあります。横浜市のマニュアルは、3〜4月は散水の必要がない場合が多い一方、<Hl>5月には気温が高くなり、降雨がない日が続くことがある</Hl>ため、芝生の下の土が濡れて色が変わるぐらい散水するとしています（出典：<a href={YOKOHAMA_KISETSU} className={A} target="_blank" rel="noopener noreferrer">横浜市環境創造局「校庭・園庭芝生管理マニュアル」季節ごとの管理（PDF）</a>、同日確認）。
      </p>
    </>
  ),
  conclusionTitle: "5月は、芝の伸びに合わせて芝刈りの回数を4月より増やし、雨が続かない日は土の色が変わるまで水をまきます。肥料は月1回を目安に分けて与え、メヒシバなどの雑草は小さいうちに根から抜きます。薄くなった所の補修用に、ポット苗を作るのもこの時期です。",
  conclusionBody: (
    <>
      <p>4つの資料の、5月の手入れに関する記載を並べると次のとおりです。</p>
      {table}
      <p className="mt-4">
        芝刈りの回数は、東京都の計画例が月2回、埼玉県が月4〜5回、横浜市が10〜14日に1回以上と、資料によって幅があります。校庭のようによく使う芝生ほど回数が多くなるため、家庭の庭では<Hl>伸びた分の3分の1程度を刈る間隔</Hl>で回数を決めると無理がありません（当サイトの整理。刈る高さは<Link href="/shibakari-jiki/" className={A}>芝刈りの時期</Link>を参照）。
      </p>
    </>
  ),
  basicsHeading: "5月の芝生について知っておきたい4つのこと",
  basicsIntro: <p>以下は、各資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "芝刈りの回数が増える",
      desc: "東京都の計画例（夏芝のみ）の芝刈り回数は4月1回、5月2回、6月3回です。",
    },
    {
      title: "5月から水やりが要ることがある",
      desc: "横浜市は、5月は気温が高くなり、雨のない日が続くことがあるとしています。埼玉県も、乾燥が続く場合は多めに散水するとしています。",
    },
    {
      title: "肥料は分けて与える",
      desc: "静岡県の例では5月の散布量は窒素11g/㎡で、1回は窒素5g/㎡を目安に分けて間隔をあけます。",
    },
    {
      title: "メヒシバが出てくる",
      desc: "埼玉県はメヒシバの発生時期を4〜5月とし、根は大部分が土の表層にあるため茎と共に根から除去するとしています。",
    },
  ],
  stepsHeading: "芝生の5月の手入れ4つの手順",
  stepsIntro: <p>各資料の5月の記載にもとづく流れです。</p>,
  steps: [
    {
      title: "伸びを見て芝刈りの間隔を縮める",
      desc: "横浜市は10〜14日に1回以上とし、刈りかすが増えてきたら刈る間隔を短くするとしています。",
    },
    {
      title: "雨が続かないときは土の色が変わるまで水をまく",
      desc: "横浜市は、芝生の下の土が濡れて色が変わるぐらいの散水を目安としています。",
    },
    {
      title: "肥料を与える",
      desc: "埼玉県・横浜市は月1回です。静岡県は1回の量を窒素5g/㎡までに分けるとしています。量の考え方は芝生の肥料のページにまとめています。",
    },
    {
      title: "雑草は小さいうちに根から抜き、補修用のポット苗を作る",
      desc: "メヒシバは茎と共に根から抜きます（埼玉県）。静岡県は5月上旬から中旬をポット苗作成の時期とし、補修は6月に植え付けるとしています。",
    },
  ],
  ngHeading: "5月の芝生の手入れで避けたいこと",
  ngs: [
    {
      title: "4月と同じ間隔で刈り続けることは避けます",
      desc: "東京都の計画例は5月の芝刈り回数を4月の2倍にしています。伸びすぎてから一度に深く刈ると、芝を傷めます（当サイトの整理）。",
    },
    {
      title: "乾いているのに少しだけ水をまくことは避けます",
      desc: "埼玉県は地面に水分が十分浸み込むくらい多めに、横浜市は芝生の下の土の色が変わるぐらいとしています。",
    },
    {
      title: "肥料を一度にまとめて与えることは避けます",
      desc: "静岡県は1回の散布を窒素5g/㎡を目安に分割するとしています。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      芝生が広くて芝刈りの回数を増やすのが難しい場合や、薄くなった部分の補修をまとめて任せたい場合は、芝刈りを受ける業者に相談してください。芝の種類、面積、使い方（子どもが遊ぶ・ほとんど踏まない）を伝えると、回数や作業内容の提案を受けやすくなります。マニュアル本体は<a href={SAITAMA5} className={A} target="_blank" rel="noopener noreferrer">埼玉県 芝生化マニュアル 第5章（PDF）</a>、<a href={SHIZUOKA} className={A} target="_blank" rel="noopener noreferrer">静岡県 バミューダグラス芝生管理マニュアル（PDF）</a>で読めます（いずれも2026年11月29日確認）。
    </p>,
    <p key="2">
      前の月の作業は<Link href="/shibafu-4gatsu-teire/" className={A}>芝生の4月の手入れ</Link>、5月に増える雑草は<Link href="/5gatsu-zasso/" className={A}>5月の雑草</Link>、補修に使う苗は<Link href="/shibafu-pot-nae/" className={A}>芝生のポット苗</Link>、業者ごとの料金の出し方は<Link href="/agents/" className={A}>庭業者の一覧・比較</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "芝生の手入れを業者に相談する",
  ctaText: "回数が増える5月からの芝刈りや、薄くなった部分の補修は、業者に任せると安心です。",
  faqHeading: "芝生の5月の手入れでよくある質問",
  faqs: [
    {
      q: "5月は芝刈りを何回すればよいですか？",
      a: "東京都の計画例（夏芝のみ）は5月2回、埼玉県は4〜5月に月4〜5回、横浜市は10〜14日に1回以上としています。伸び方と使い方に合わせて決めます。",
    },
    {
      q: "5月に水やりは必要ですか？",
      a: "横浜市は、5月は降雨がない日が続くことがあるため、芝生の下の土が濡れて色が変わるぐらい散水するとしています。",
    },
    {
      q: "5月の肥料はどのくらい与えますか？",
      a: "埼玉県・横浜市は月1回としています。静岡県の例（年間窒素60g/㎡）では5月の量は11g/㎡で、1回5g/㎡を目安に分けて与えます。",
    },
    {
      q: "芝生の薄い所を直すにはいつ準備しますか？",
      a: "静岡県は、5月上旬から中旬をポット苗作成の時期とし、2年目以降の補修は5月にポット苗を準備して6月に植え付けるとしています。",
    },
  ],
  related: [
    { href: "/shibafu-mushi/", label: "芝生の虫", desc: "枯れ方での見分け方と確かめ方" },
    { href: "/hamasuge-kujo/", label: "ハマスゲの駆除", desc: "塊茎ごと掘り取る手順" },
    { href: "/shibafu-4gatsu-teire/", label: "芝生の4月の手入れ", desc: "芝刈り・肥料を始める時期" },
    { href: "/shibakari-jiki/", label: "芝刈りの時期", desc: "月ごとの回数と刈る高さ" },
    { href: "/shibafu-hiryo/", label: "芝生の肥料", desc: "量と時期の目安" },
    { href: "/5gatsu-zasso/", label: "5月の雑草", desc: "5月に目立つ雑草と草取り" },
    { href: "/shibafu-pot-nae/", label: "芝生のポット苗", desc: "補修に使う苗の作り方と植え方" },
  ],
};

export default function Shibafu5gatsuTeirePage() {
  return <KnowArticle data={data} />;
}
