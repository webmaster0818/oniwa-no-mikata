import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kakarigi/";
const A = "text-[#2D7F3E] underline";
const MHLW = "https://www.mhlw.go.jp/content/11201250/000614984.pdf";
const GUIDE = "https://www.mhlw.go.jp/content/11300000/000599580.pdf";
const PARK = "https://www.mlit.go.jp/common/001203394.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "かかり木・かかり枝とは｜引っかかった木と、折れて落ちない枝の違い。してはいけない外し方｜お庭のミカタ",
  },
  description:
    "かかり木は、伐採した木がほかの木に引っかかって倒れきらない状態、かかり枝は、折れた枝が落ちずに木にぶら下がった状態です。どちらも、いつ落ちるか分からない危険があります。浴びせ倒しなど禁止されている外し方と、見つけたときの対応を国の資料をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "かかり木・かかり枝とは｜引っかかった木と、折れて落ちない枝の違い。してはいけない外し方",
    description:
      "かかり木とかかり枝の違い、かかり木の処理で禁止されている5つの方法、見つけたときの対応を国の資料から整理しました。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { act: string; desc: string; basis: string }[] = [
  {
    act: "かかられている木の伐倒",
    desc: "寄りかかられている側の木を切り倒して、かかり木全体を倒す",
    basis: "労働安全衛生規則 第478条第2項で禁止",
  },
  {
    act: "浴びせ倒し",
    desc: "ほかの立木を伐倒し、かかり木に激突させて外す",
    basis: "労働安全衛生規則 第478条第2項で禁止",
  },
  {
    act: "かかっている木の元玉切り",
    desc: "かかった状態のまま根元側を切り、地面に落として外す",
    basis: "ガイドラインで実施しないよう指導",
  },
  {
    act: "かかっている木の肩担ぎ",
    desc: "かかっている木を肩に担いで動かし、外す",
    basis: "ガイドラインで実施しないよう指導",
  },
  {
    act: "かかり木の枝切り",
    desc: "かかられている木に登り、枝を切り落として外す",
    basis: "ガイドラインで実施しないよう指導",
  },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">してはならない方法</th>
          <th className="border px-2 py-2 text-left">内容</th>
          <th className="border px-2 py-2 text-left">根拠</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.act}>
            <td className="border px-2 py-2">{r.act}</td>
            <td className="border px-2 py-2">{r.desc}</td>
            <td className="border px-2 py-2">{r.basis}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年12月28日に厚生労働省「伐木作業等の安全対策に係る改正労働安全衛生規則（平成31年2月公布）に基づくガイドラインの改正について」と、「チェーンソーによる伐木等作業の安全に関するガイドライン」（令和2年1月31日改正）の別添2を開き、禁止事項と根拠を当サイトで一覧にしました。これらは事業者と労働者を対象とした規則・ガイドラインですが、危険の性質は家庭の伐採でも同じです。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "kakarigi",
  published: "2026-11-24",
  updatedLabel: "2026年12月28日",
  h1: "かかり木とは｜倒した木がほかの木に引っかかった状態。かかられている木の伐倒・浴びせ倒しは法令で禁止",
  breadcrumbLabel: "かかり木とは",
  tagChips: ["かかり木", "伐倒", "伐採", "チェーンソー", "安全"],
  ldHeadline: "かかり木とは｜倒した木がほかの木に引っかかった状態。かかられている木の伐倒・浴びせ倒しは法令で禁止",
  ldDescription:
    "かかり木とは何か、処理で禁止されている方法と安全な外し方を、厚生労働省の資料とガイドラインをもとに解説した記事です。",
  lead: (
    <>
      <p className="mb-4">
        かかり枝とは、<Hl>折れた枝が落ちきらず、木に引っかかってぶら下がっている状態の枝</Hl>です。国土交通省の資料は、わずかな風でも落ちるおそれがあるため、見つけて速やかに取り除くとしています（出典：<a href={PARK} className={A} target="_blank" rel="noopener noreferrer">国土交通省「都市公園の樹木の点検・診断に関する指針（案） 参考資料」（PDF）</a>、2026年12月28日確認）。
      </p>
      <p className="mb-4">
        かかり木（掛かり木）とは、<Hl>伐倒した木がほかの立木に引っかかり、倒れきらずに寄りかかっている状態の木</Hl>のことです。厚生労働省は、かかり木の処理で<Hl>「かかられている木の伐倒」と「浴びせ倒し」は労働安全衛生規則第478条第2項で禁止</Hl>されているとしています（出典：<a href={MHLW} className={A} target="_blank" rel="noopener noreferrer">厚生労働省「伐木作業等の安全対策に係る改正労働安全衛生規則に基づくガイドラインの改正について」（PDF）</a>、2026年12月28日確認）。
      </p>
      <p>
        同じ資料は、元玉切り・肩担ぎ・枝切りの3つも、安全に行うものとは言い難いとして実施しないよう指導するとしています。本記事では、かかり木が起きたときにしてはならないことと、安全に外す考え方を厚生労働省の資料から整理します。
      </p>
    </>
  ),
  conclusionTitle: "かかり木が起きたら、まず退避場所を決め、近づかないようにします。寄りかかられている木を切る・別の木をぶつけるといった外し方はしません。",
  conclusionBody: (
    <>
      <p>
        厚生労働省の「チェーンソーによる伐木等作業の安全に関するガイドライン」は、かかり木の発生後速やかに安全に退避できる場所を選び、外れ始めたときは速やかに退避すること、やむを得ず一時的に放置する場合は、作業をする人以外の立ち入りを禁止し、縄張りや標識で示すことを求めています（出典：<a href={GUIDE} className={A} target="_blank" rel="noopener noreferrer">厚生労働省「チェーンソーによる伐木等作業の安全に関するガイドライン」（令和2年1月31日改正）（PDF）</a>、2026年12月28日確認）。してはならない方法をまとめると、次のとおりです。
      </p>
      {table}
    </>
  ),
  basicsHeading: "かかり木に関する4つの基本",
  basicsIntro: <p>以下は、各資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "基本",
  basics: [
    {
      title: "かかり木は速やかに処理する",
      desc: "平成31年の労働安全衛生規則の改正で、事業者にかかり木の速やかな処理が義務付けられました（施行は2019年8月1日）。放置すると、いつ外れて倒れるか分からない状態が続きます。",
    },
    {
      title: "胸高直径20cm未満で外れやすい場合は手で回す道具",
      desc: "ガイドラインは、かかっている木の胸高直径が20cm未満で容易に外れると予想される場合、木回し、フェリングレバー、ターニングストラップ、ロープ等を使い、安全な方向に外れるよう回転させるとしています。",
    },
    {
      title: "胸高直径20cm以上や外れにくい場合はけん引具",
      desc: "ガイドラインは、胸高直径20cm以上または容易に外れない場合はけん引具等を使い、ガイドブロック等を用いて安全な方向に引き倒すとしています。林業機械を使える場合はそれを使います。",
    },
    {
      title: "台風などで寄りかかった木は別の扱い",
      desc: "ガイドラインのかかり木の項目は、伐木作業の結果生じたかかり木が対象で、台風等による被害木や枯損木がほかの立木に寄りかかったものは除かれています。倒木・傾いた木は別の判断が要ります。",
    },
  ],
  extraSections: [
    {
      heading: "かかり木とかかり枝の違い",
      body: (
        <>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#f3f7f1]">
                  <th className="border px-2 py-2 text-left">項目</th>
                  <th className="border px-2 py-2 text-left">かかり木</th>
                  <th className="border px-2 py-2 text-left">かかり枝（ぶら下がり枝）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-2 py-2">引っかかっているもの</td>
                  <td className="border px-2 py-2">伐倒した木</td>
                  <td className="border px-2 py-2">折れた枝</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">起きる場面</td>
                  <td className="border px-2 py-2">伐採の途中</td>
                  <td className="border px-2 py-2">枝が折れたあと、落ちずに残ったとき</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">主な危険</td>
                  <td className="border px-2 py-2">木が外れて倒れる、転がる、滑る</td>
                  <td className="border px-2 py-2">わずかな風でも枝が落ちる</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">国の資料の扱い</td>
                  <td className="border px-2 py-2">速やかに処理する。すぐに処理できないときは立入禁止にする</td>
                  <td className="border px-2 py-2">日常の点検で見つけ、速やかに取り除く</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            庭でかかり枝を見つけたら、<Hl>真下に入らず、揺らしたり引っ張ったりしない</Hl>でください。手の届かない高さの枝や太い枝は、下を通れないようにしてから業者に相談します。国土交通省の資料は、枝が落ちた木にはほかにも枯れ枝や腐った枝がある可能性があるとしているため、同じ木のほかの枝もあわせて見てもらうと確実です。
          </p>
        </>
      ),
    },
  ],
  stepsHeading: "かかり木が起きたときの4つの手順",
  stepsIntro: <p>ガイドライン別添2の「安全な作業の徹底」の記載にもとづく流れです。</p>,
  steps: [
    {
      title: "すぐに退避場所を決め、木から離れる",
      desc: "かかり木の発生後速やかに、その場所から安全に退避できる退避場所を選びます。処理を始める前でも危険があれば退避します。",
    },
    {
      title: "木の太さ・かかり方・周りの地形を見て方法を決める",
      desc: "かかっている木の径級、かかり方、作業場所の状況、周囲の地形を踏まえて、安全な作業方法を決めます。ガイドラインは、2人以上で作業するなど、急ぐことより安全を優先するとしています。",
    },
    {
      title: "道具を使い、安全な方向に外す",
      desc: "太さに応じて木回し・フェリングレバー・ロープ・けん引具などを使い、かかっている木を安全な方向に回転させるか引き倒します。外れ始めたら退避場所へ移ります。",
    },
    {
      title: "すぐに処理できないときは立入禁止にする",
      desc: "やむを得ず一時的に放置する場合は、縄張りや標識で立入禁止を示し、誤って人が近づかないようにします。",
    },
  ],
  ngHeading: "かかり木で避けたいこと",
  ngs: [
    {
      title: "寄りかかられている木を切り倒すことはしません",
      desc: "かかられている木の伐倒は、労働安全衛生規則第478条第2項で禁止されています。",
    },
    {
      title: "別の木を倒してぶつけることはしません",
      desc: "かかり木に激突させるためにほかの立木を伐倒する「浴びせ倒し」も、同じ規則で禁止されています。",
    },
    {
      title: "かかっている木の根元を切る、担ぐ、登って枝を切ることはしません",
      desc: "元玉切り・肩担ぎ・枝切りは、厚生労働省が安全に行うものとは言い難いとして、実施しないよう指導するとしている方法です。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      庭木の伐採でかかり木が起きた場合は、<Hl>無理に外そうとせず木から離れ、人が近づかないようにしてから伐採業者に相談</Hl>してください。ガイドラインが挙げるけん引具やガイドブロックは、一般の家庭にはない道具です。依頼するときは、倒した木の太さ・長さ、どの木に寄りかかっているか、近くの建物・電線・道路の位置を伝えます。
    </p>,
    <p key="2">
      木を倒す作業の基本は<Link href="/battou/" className={A}>伐倒とは</Link>、倒した木を切り分ける作業は<Link href="/tamagiri/" className={A}>玉切りとは</Link>、チェーンソーの安全な使い方は<Link href="/chainsaw-tsukaikata/" className={A}>チェーンソーの使い方と安全の基本</Link>、仕事で伐木を行う場合の特別教育は<Link href="/chainsaw-shikaku/" className={A}>チェーンソーの資格</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "かかり木はその場を離れて業者に相談する",
  ctaText:
    "かかり木は、いつ外れて倒れるか分からない危険な状態です。自分で外そうとせず、人が近づかないようにしてから伐採業者に相談すると安心です。",
  faqHeading: "かかり木のよくある質問",
  faqs: [
    {
      q: "かかり枝とは何ですか？",
      a: "折れた枝が落ちきらず、木に引っかかってぶら下がっているものです。国土交通省の資料は「ぶら下がり枝（かかり枝）」と呼び、わずかな風でも落ちるおそれがあるため、速やかに取り除くとしています。",
    },
    {
      q: "かかり木とは何ですか？",
      a: "伐倒した木がほかの立木に引っかかり、倒れきらずに寄りかかっている状態の木です。厚生労働省の資料では、寄りかかっている側を「かかっている木」、寄りかかられている側を「かかられている木」と呼んでいます。",
    },
    {
      q: "かかられている木を切れば一緒に倒れませんか？",
      a: "かかられている木の伐倒は、労働安全衛生規則第478条第2項で禁止されている方法です。",
    },
    {
      q: "かかり木を外す道具には何がありますか？",
      a: "ガイドラインは、胸高直径20cm未満で外れやすい場合は木回し・フェリングレバー・ターニングストラップ・ロープ等、20cm以上や外れにくい場合はけん引具等を使うとしています。",
    },
    {
      q: "すぐに外せないときはどうしますか？",
      a: "ガイドラインは、やむを得ず一時的に放置する場合は、作業をする人以外の立ち入りを禁止し、縄張りや標識で示すとしています。",
    },
  ],
  related: [
    {
      href: "/toboku-shori/",
      label: "倒木の処理",
      desc: "倒れた先ごとの連絡先",
    },
    {
      href: "/bassai-kusabi/",
      label: "伐採のくさびの使い方",
      desc: "薄いくさび→厚いくさび",
    },
    {
      href: "/battou/",
      label: "伐倒とは",
      desc: "受け口・追い口・つるの基本",
    },
    {
      href: "/tamagiri/",
      label: "玉切りとは",
      desc: "倒した木を切り分ける作業",
    },
    {
      href: "/chainsaw-tsukaikata/",
      label: "チェーンソーの使い方と安全の基本",
      desc: "固定・立ち位置・防護衣",
    },
    {
      href: "/chainsaw-shikaku/",
      label: "チェーンソーの資格",
      desc: "伐木の特別教育",
    },
  ],
};

export default function KakarigiPage() {
  return <KnowArticle data={data} />;
}
