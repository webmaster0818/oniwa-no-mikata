import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/lemon-sodatekata/";
const A = "text-[#2D7F3E] underline";
const CHIBA = "https://www.pref.chiba.lg.jp/ninaite/seikafukyu/documents/h25-5-lemmon.pdf";
const KAGAWA = "https://www.pref.kagawa.lg.jp/documents/12360/remonmap.pdf";
const TOKYO = "https://www.soumu.metro.tokyo.lg.jp/documents/d/soumu/5802_lemon_manual";
const HINSHU = "https://www.pref.chiba.lg.jp/ninaite/shikenkenkyuu/documents/h30_25.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "レモンの木の育て方｜春に植えて−3℃を下回らない風の弱い場所で育てる。剪定は3〜4月、肥料は年4回程度｜お庭のミカタ",
  },
  description:
    "レモンの木を庭で育てるときの植え付け時期、寒さの目安、剪定、肥料、かいよう病の対策を、千葉県の栽培資料・香川県の適地マップ・東京都小笠原亜熱帯農業センターの資料をもとに整理しました。品種の違いと月ごとの作業も表にまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "レモンの木の育て方",
    description:
      "千葉県の資料は、レモンは気温が−3℃を下回ると樹が弱り枯死することがあるとし、植え付けは春、せん定は3〜4月としています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const WORK_ROWS: string[][] = [
  ["植え付け", "春植え"],
  ["剪定", "3〜4月。立ち枝の誘引と間引きを主体に、横枝を確保する"],
  ["伸びすぎた夏秋の枝", "秋枝が発生しなくなる10月以降に切り取る"],
  ["肥料", "年4回程度（施肥基準の時期は3月中旬・6月上旬・8月下旬・11月中旬）"],
  ["摘果", "7月中旬から。病害虫の被害果・傷のある果実・横径25mm以下の小さな果実などを取る"],
  ["収穫", "春に咲いた花の果実で10〜12月（ユーレカ・リスボン・ビラフランカ・マイヤーレモン）"],
];

const work = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">作業</th>
          <th className="border px-2 py-2 text-left">時期・方法</th>
        </tr>
      </thead>
      <tbody>
        {WORK_ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">千葉県「レモンの栽培技術」（平成26年3月・PDF）の記載を、2026年12月15日に当サイトで作業ごとに並べました。生産者向けの資料のため、庭木では時期の目安として参照してください。</p>
  </div>
);

const COLD_ROWS: string[][] = [
  ["適地", "−3℃以下になる年が2回以内", "凍害のリスクが低い。ただし−2℃が5時間以上続くと凍害の危険"],
  ["準適地", "−4℃以下になる年が2回以内", "寒波の前の収穫を推奨。果実の苦味、軽度の落葉の危険"],
  ["準危険地", "−5℃以下になる年が2回以内", "年内の収穫を推奨。中度の落葉、枝枯れ、果実の凍結の危険"],
  ["危険地", "−5℃以下になる年が3回以上", "凍害のリスクが高い。重度の落葉、樹体の枯死の危険"],
];

const cold = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">区分</th>
          <th className="border px-2 py-2 text-left">過去20年間の最低気温の条件</th>
          <th className="border px-2 py-2 text-left">栽培上の留意事項</th>
        </tr>
      </thead>
      <tbody>
        {COLD_ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">香川県農業試験場府中果樹研究所「香川県産レモン適地マップ（県域版）」（令和7年3月・PDF）の区分を、2026年12月15日に当サイトで要約しました。品種「璃の香」は対象から除かれています。</p>
  </div>
);

const KIND_ROWS: string[][] = [
  ["ユーレカ", "弱い・開張性", "中", "弱"],
  ["リスボン", "強い・直立性", "多", "強"],
  ["ビラフランカ", "強い・直立性", "少", "中"],
  ["マイヤーレモン", "中・開張性", "少", "強"],
];

const kind = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">品種</th>
          <th className="border px-2 py-2 text-left">樹勢・樹姿</th>
          <th className="border px-2 py-2 text-left">とげ</th>
          <th className="border px-2 py-2 text-left">耐寒性</th>
        </tr>
      </thead>
      <tbody>
        {KIND_ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">千葉県「レモンの栽培技術」表1（主な品種特性）から、2026年12月15日に当サイトで4項目を抜き出しました。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "lemon-sodatekata",
  published: "2026-12-15",
  updatedLabel: "2026年12月15日",
  h1: "レモンの木の育て方｜春に植えて−3℃を下回らない風の弱い場所で育てる。剪定は3〜4月、肥料は年4回程度",
  breadcrumbLabel: "レモンの木の育て方",
  tagChips: ["レモン", "果樹", "植え付け", "寒さ対策", "かいよう病"],
  ldHeadline: "レモンの木の育て方｜春に植えて−3℃を下回らない風の弱い場所で育てる。剪定は3〜4月、肥料は年4回程度",
  ldDescription: "レモンの木の植え付け・寒さ対策・剪定・肥料・病気の対策を、県と都の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        レモンを庭で育てるときは、最初に冬の最低気温を確かめます。千葉県の資料は、レモンは寒さに弱く、<Hl>気温が−3℃を下回ると樹が弱り枯死することがある</Hl>としています（出典：<a href={CHIBA} className={A} target="_blank" rel="noopener noreferrer">千葉県 レモンの栽培技術（PDF）</a>、2026年12月15日確認）。
      </p>
      <p>
        植え付けは春、剪定は3〜4月、肥料は年4回程度です。風で葉や実に傷が付くとかいよう病が発生しやすくなるため、風の当たらない場所を選びます。本記事では、場所選びから収穫までを順に整理します。
      </p>
    </>
  ),
  conclusionTitle: "冬の最低気温が−3℃を下回らず、風の弱い日なたに、春に植えます。剪定は3〜4月に混み合った枝を間引き、肥料は年4回程度に分けて与えます。",
  conclusionBody: (
    <>
      <p className="mt-4">千葉県の資料にある主な作業の時期は次のとおりです。</p>
      {work}
    </>
  ),
  basicsHeading: "レモンを植える前に確認しておきたい4つの点",
  basicsIntro: <p>場所と品種の選び方に関わる性質を、資料から整理しました。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "寒さに弱い",
      desc: "千葉県の資料は、冬の最低極温が−3〜−4℃以下に下がらないことを適地の重要な条件とし、冷気の溜まりやすい場所や通り道となる場所は避けるとしています。",
    },
    {
      title: "風に弱い",
      desc: "千葉県の資料は、風当たりの強いところでは落葉したり病気の発生を助長したりし、冷風の当たるところではより枯死しやすくなるとしています。",
    },
    {
      title: "かいよう病にかかりやすい",
      desc: "千葉県の資料は、かんきつ類の中ではかいよう病にかかりやすく、雨が多いほど発生が多く、葉や実が風で傷付くとさらに発生が助長されるとしています。",
    },
    {
      title: "1本でも実がなる",
      desc: "千葉県の資料は、レモンは自家受粉するため受粉樹は不要としています。樹高は5mほどになり、枝には大きなとげが出ます。",
    },
  ],
  stepsHeading: "レモンの木の育て方の手順",
  stepsIntro: <p>千葉県と東京都の資料にある管理を、植え付けからの順に並べました。</p>,
  steps: [
    {
      title: "耐寒性を確かめて品種を選ぶ",
      desc: "千葉県の資料は、リスボンとマイヤーレモンの耐寒性を強、ユーレカを弱としています。同県の品種比較でも、露地栽培には樹の生育の良いリスボンが適するとしています。",
    },
    {
      title: "春に、風の当たらない日なたへ植える",
      desc: "植え付け時期は春植えです。土の種類はあまり選びませんが、土層が深く、有機物の多い土が適するとしています。",
    },
    {
      title: "植えてから1〜2年は水を切らさない",
      desc: "千葉県の資料は、かん水を充分に行って活着を促し、植え付け後1〜2年は夏だけでなく冬も土の水分に注意を払うとしています。",
    },
    {
      title: "2〜3年目までは枝を育てる",
      desc: "主枝3本の形を目安に枝を広げます。定植後2〜3年目までは、主枝や亜主枝の先端のつぼみと果実をすべて取り、実を付ける場合は内側と下の枝だけにするとしています。",
    },
    {
      title: "3〜4月に混み合った枝を間引く",
      desc: "レモンは立ち枝が多いため、誘引と間引きを主体に横枝を確保します。樹の内側に付く実のほうが品質が優れるため、内側に短い枝を多く出させます。",
    },
    {
      title: "肥料を年4回程度に分けて与える",
      desc: "千葉県の資料は、肥料が十分に効かないと古い葉が黄色くなって落ちやすく、実の肥大が鈍るとして、年間を通じて肥料切れが起きないように施すとしています。",
    },
  ],
  ngHeading: "レモンの木で避けたいこと",
  ngs: [
    {
      title: "冷たい風が当たる場所に植えることは避けます",
      desc: "冷風の当たるところでは枯死しやすくなるとされています。風を避けられない場合は、防風ネットなどの対策を検討します。",
    },
    {
      title: "病気の葉を残したままにすることは避けます",
      desc: "千葉県の資料は、かいよう病の発病箇所の切除は常に行い、発病した葉があれば確実に取り除くとしています。夏から秋に伸びた枝は冬越しする伝染源になります。",
    },
    {
      title: "葉を食害する虫を見逃すことは避けます",
      desc: "ミカンハモグリガの食害痕からかいよう病菌が侵入しやすいとされています。新しい葉の裏を確かめ、薬剤はかんきつへの登録と使用方法をラベルで確認します。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      高さが5m近くまで伸びた木や、とげの多い枝が通路や隣地に張り出している木は、脚立作業と枝の処分を含めて業者に相談してください。かんきつの剪定の考え方は<Link href="/yuzu-sentei/" className={A}>柚子（ユズ）の剪定</Link>と<Link href="/kinkan-sentei/" className={A}>キンカンの剪定</Link>にも整理しています。
    </p>,
    <p key="2">
      植える地域の寒さの目安は、香川県の適地マップの区分が参考になります（出典：<a href={KAGAWA} className={A} target="_blank" rel="noopener noreferrer">香川県 香川県産レモン適地マップ（PDF）</a>、2026年12月15日確認）。香川県内を対象とした区分のため、ほかの地域では最寄りの観測所の最低気温と照らし合わせてください。
    </p>,
    <div key="3">{cold}</div>,
    <p key="4">
      品種ごとの樹勢・とげ・耐寒性は次のとおりです。
    </p>,
    <div key="5">{kind}</div>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月15日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={CHIBA} className={A} target="_blank" rel="noopener noreferrer">千葉県 レモンの栽培技術（PDF）</a></li>
        <li><a href={KAGAWA} className={A} target="_blank" rel="noopener noreferrer">香川県 香川県産レモン適地マップ（PDF）</a></li>
        <li><a href={TOKYO} className={A} target="_blank" rel="noopener noreferrer">東京都小笠原亜熱帯農業センター 小笠原レモン 栽培管理マニュアル（PDF）</a></li>
        <li><a href={HINSHU} className={A} target="_blank" rel="noopener noreferrer">千葉県 南房総地域に適するレモンの品種の選定（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "レモンなど庭の果樹の剪定を業者に相談する",
  ctaText: "高く伸びた果樹や、とげのある枝の剪定は、対応できる業者を比較して相談できます。",
  faqHeading: "レモンの木の育て方でよくある質問",
  faqs: [
    {
      q: "レモンの木は何度まで耐えられますか？",
      a: "千葉県の資料は、気温が−3℃を下回ると樹が弱り枯死することがあるとしています。香川県の適地マップは、適地でも−2℃が5時間以上続くと凍害の危険があるとしています。",
    },
    {
      q: "レモンの木の剪定はいつ行いますか？",
      a: "千葉県の資料は3〜4月としています。夏から秋に長く伸びた枝は、秋枝が発生しなくなる10月以降に切り取るとしています。",
    },
    {
      q: "レモンは1本だけ植えても実がなりますか？",
      a: "千葉県の資料は、レモンは自家受粉するため受粉樹は不要としています。",
    },
    {
      q: "レモンの葉に穴や筋が付くのはなぜですか？",
      a: "葉の裏に筋のような食害痕がある場合は、ミカンハモグリガの幼虫が考えられます。東京都小笠原亜熱帯農業センターの資料は、若く柔らかい葉を食害し、多発すると葉が巻いて奇形になるとしています。",
    },
    {
      q: "寒い地域に向く品種はどれですか？",
      a: "千葉県の資料は、リスボンの耐寒性をレモンの中で最も強いとし、マイヤーレモンも強としています。マイヤーレモンはオレンジまたはミカン類との交雑種で、酸味は弱いとしています。",
    },
  ],
  related: [
    { href: "/guava-sodatekata/", label: "グァバの育て方", desc: "冬の温度と、低く保つ剪定" },
    { href: "/lychee-sodatekata/", label: "ライチの育て方", desc: "冬越しの温度と、実がなるまでの年数" },
    { href: "/biwa-sodatekata/", label: "びわの育て方", desc: "植える場所と年間の作業" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/yuzu-sentei/", label: "柚子（ユズ）の剪定", desc: "3月の間引きと高さの下げ方" },
    { href: "/kinkan-sentei/", label: "キンカンの剪定", desc: "庭で育てるかんきつの手入れ" },
    { href: "/tekishin/", label: "摘心とは", desc: "枝先を止めて枝を充実させる作業" },
    { href: "/fuyu-niwa-checklist/", label: "冬の庭のチェックリスト", desc: "寒さに備える作業" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
