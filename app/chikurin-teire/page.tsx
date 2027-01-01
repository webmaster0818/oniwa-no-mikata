import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/chikurin-teire/";
const A = "text-[#2D7F3E] underline";
const KAGAWA = "https://www.pref.kagawa.lg.jp/documents/11133/siryou1.pdf";
const ENV = "https://www.env.go.jp/nature/satoyama/satonavi/method/pdf/2513.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "竹林の手入れ｜伐る時期は10〜12月。古い竹から伐り、立てておく本数を保つ｜お庭のミカタ",
  },
  description:
    "竹林の手入れを、香川県「竹林の整備指針」と環境省の里地里山の技術資料をもとに整理しました。伐竹の時期、伐る竹の年齢、立てておく本数の目安、放置竹林を整える整理伐の手順をまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "竹林の手入れ",
    description:
      "香川県の竹林の整備指針では、伐竹は夏を避け、10月〜12月ごろが適期。太竹種は3〜4年生の竹を毎年伐るのが望ましいとしています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { kind: string; value: string; per1000: string; src: string }[] = [
  { kind: "マダケ林（上等地）", value: "700〜900本／1,000㎡（平均目通り周囲24〜27cm）", per1000: "700〜900本", src: "香川県（伐竹前の立竹本数）" },
  { kind: "マダケ林（中等地）", value: "800〜1,100本／1,000㎡（同18〜21cm）", per1000: "800〜1,100本", src: "香川県" },
  { kind: "マダケ林（下等地）", value: "1,000〜1,500本／1,000㎡（同9〜12cm）", per1000: "1,000〜1,500本", src: "香川県" },
  { kind: "竹材林 モウソウチク中径林", value: "6,000〜7,000本／ha（切り残しの適正本数）", per1000: "600〜700本", src: "環境省" },
  { kind: "竹材林 マダケ中径竹林", value: "8,000〜10,000本／ha（同）", per1000: "800〜1,000本", src: "環境省" },
  { kind: "タケノコ生産林 モウソウチク", value: "10アール当り150〜300本（新親竹は毎年40〜80本）", per1000: "150〜300本", src: "香川県" },
  { kind: "タケノコ栽培林", value: "成長期の立竹本数2,100〜3,450本／ha（一坪に1本前後）", per1000: "210〜345本", src: "環境省" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">竹林の種類</th>
          <th className="border px-2 py-2 text-left">資料の記載</th>
          <th className="border px-2 py-2 text-left">1,000㎡あたり（当サイト換算）</th>
          <th className="border px-2 py-2 text-left">出典</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.kind}>
            <td className="border px-2 py-2">{r.kind}</td>
            <td className="border px-2 py-2">{r.value}</td>
            <td className="border px-2 py-2">{r.per1000}</td>
            <td className="border px-2 py-2">{r.src}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月27日に、香川県「竹林の整備指針」（竹林整備・利用推進の方針のページに掲載のPDF）と、環境省「竹林整備における整理伐と目的にそった栽培技術の導入」（里地里山の保全・活用の取組における課題と技術的方策等）を開き、立竹本数の記載を当サイトで1つの表にまとめました。1,000㎡あたりの本数は、1ha＝10,000㎡、10アール＝1,000㎡として当サイトで換算した値です。香川県は、適正な立竹本数は竹種・土地条件・求める竹質によって異なり、一律には決められないとしています。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "chikurin-teire",
  published: "2026-11-27",
  updatedLabel: "2027年1月1日",
  h1: "竹林の手入れ｜伐る時期は10〜12月。古い竹から伐り、立てておく本数を保つ",
  breadcrumbLabel: "竹林の手入れ",
  tagChips: ["竹林", "竹", "伐竹", "放置竹林", "整理伐"],
  ldHeadline: "竹林の手入れ｜伐る時期は10〜12月。古い竹から伐り、立てておく本数を保つ",
  ldDescription:
    "竹林の手入れの時期・伐る竹の年齢・立てておく本数の目安と、放置竹林の整理伐の手順を、香川県と環境省の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        竹林の手入れは、<Hl>10月〜12月ごろに、古い竹から伐る</Hl>のが基本です。香川県の「竹林の整備指針」は、夏は竹が盛んに同化作用を行い地下茎も伸びている時期で、伐竹後に雑草も茂りやすいため夏の伐竹は避けたいとし、10月上旬〜12月上旬に伐竹するのが望ましいとしています。マダケやモウソウチクのような太竹種では、<Hl>3〜4年生の竹を毎年伐る</Hl>のが望ましいとしています（出典：<a href={KAGAWA} className={A} target="_blank" rel="noopener noreferrer">香川県「竹林の整備指針」（PDF）</a>、2026年11月27日確認）。
      </p>
      <p>
        環境省の資料も、竹林の管理では<Hl>立竹密度をどう管理するかが重要</Hl>だとしています（出典：<a href={ENV} className={A} target="_blank" rel="noopener noreferrer">環境省「竹林整備における整理伐と目的にそった栽培技術の導入」（PDF）</a>、同日確認）。林野庁の資料も、親竹の伐採は、<Hl>たけのこが育つ春から初夏を避けた時期に行うことが望ましい</Hl>としています（出典：<a href="https://www.rinya.maff.go.jp/j/tokuyou/take-riyou/attach/pdf/index-3.pdf" className={A} target="_blank" rel="noopener noreferrer">林野庁「竹の利活用推進に向けて」（平成30年10月・PDF）</a>、2027年1月1日確認）。
      </p>
    </>
  ),
  conclusionTitle: "竹林は、秋から初冬に古い竹を毎年伐り、立てておく竹の本数を目的に合わせて保つと整います。",
  conclusionBody: (
    <>
      <p>2つの資料にある立竹本数の目安を、当サイトで1つの表にまとめると次のとおりです。</p>
      {table}
      <p className="mt-4">
        竹材をとる竹林は本数を多めに、タケノコをとる竹林は本数を少なめに保つ考え方です。香川県は、同じマダケ林でも<Hl>土地がよいほど本数を少なくし、太い竹を立てる</Hl>目安を示しています。庭や敷地の一角にある竹林では、この表の数字を目安にしながら、竹の太さや込み具合を見て本数を決めます。
      </p>
    </>
  ),
  basicsHeading: "竹林の手入れの4つの基本",
  basicsIntro: <p>以下は、香川県・環境省の資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "基本",
  basics: [
    {
      title: "伐る時期は10〜12月",
      desc: "香川県は、夏の伐竹を避け、10月〜12月ごろを伐竹の適期としています。この時期は竹の水分が減り、虫害の面からも、地下茎の養分を残す面からも適しているとしています。",
    },
    {
      title: "3〜4年生の竹を伐る",
      desc: "香川県は、マダケやモウソウチクのような太竹種では3〜4年生を最適な伐竹の年齢とし、毎年伐竹するのが望ましいとしています。",
    },
    {
      title: "古い竹ほど役に立たない",
      desc: "香川県は、発生後5〜6年以上たった地下茎はほとんど活力を失っており、老竹を立てておいても新しい竹を出す効果は低いとしています。",
    },
    {
      title: "等間隔にこだわらない",
      desc: "香川県は、地下茎は縦横に走っているため等間隔にそろえるのは容易でなく、伐って広い間隔ができる場合は多少古い竹でも残す方がよいとしています。",
    },
  ],
  extraSections: [
    {
      heading: "放置した竹林は、伐った後も数年は竹が生えてくる",
      body: (
        <>
        <p className="mt-4">
          林野庁の資料では、管理されていない竹林には枯れた竹も含めて1haあたり1万本以上が生えていることがあり、<Hl>伐採した後に再生してくる竹は、それより多くなることもある</Hl>としています。竹は地下茎に養分を蓄えているためです。毎年伐り続けても数年間は生え、伐採後6年目でも相当な数の新しい竹が生える場合があるため、数年間は伐採を続けるなどの対応が必要だとしています（出典：<a href="https://www.rinya.maff.go.jp/j/tokuyou/take-riyou/attach/pdf/index-3.pdf" className={A} target="_blank" rel="noopener noreferrer">林野庁「竹の利活用推進に向けて」（平成30年10月・PDF）</a>、2027年1月1日確認）。
        </p>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[#f3f7f1]">
                <th className="border px-2 py-2 text-left">項目</th>
                <th className="border px-2 py-2 text-left">林野庁の資料の記載</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-2 py-2">伐る竹の年齢と季節</td>
                <td className="border px-2 py-2">竹材をとるマダケ林では、4〜5年生を秋に伐る。古い竹や枯れた竹も一緒に片付ける</td>
              </tr>
              <tr>
                <td className="border px-2 py-2">管理された竹林の本数</td>
                <td className="border px-2 py-2">太い竹材をとるマダケ林は6,000本／ha程度。モウソウチク林は、たけのこと竹材の両方なら4,000〜5,000本／ha程度、たけのこ中心なら2,000〜3,000本／ha</td>
              </tr>
              <tr>
                <td className="border px-2 py-2">放置された竹林の本数</td>
                <td className="border px-2 py-2">枯れた竹も含め、マダケ林で10,000〜20,000本／ha、モウソウチク林で10,000〜12,000本／ha程度</td>
              </tr>
              <tr>
                <td className="border px-2 py-2">地下茎の伸び</td>
                <td className="border px-2 py-2">1年間で2〜3m程度。最大で7〜8mに達するという報告がある</td>
              </tr>
              <tr>
                <td className="border px-2 py-2">地下茎の寿命</td>
                <td className="border px-2 py-2">10年程度。たけのこを出す力は3〜4年目が高く、5年目を過ぎると落ちる</td>
              </tr>
            </tbody>
          </table>
          <p className="text-xs mt-2 text-gray-600">
            林野庁の資料を加工して作成しました。1haは10,000㎡です。伐る竹の年齢は、香川県の指針では3〜4年生、林野庁の資料では4〜5年生としており、資料によって差があります。
          </p>
        </div>
        <p className="mt-4">
          竹林をやめて別の木を植える場合も、再び竹林に戻らないように、継続した見回りと管理が欠かせないとしています。
        </p>
        </>
      ),
    },
  ],
  stepsHeading: "放置した竹林を整える6つの手順（整理伐）",
  stepsIntro: (
    <p>
      環境省の資料は、放置竹林などを管理された竹林へ移す作業をまとめて「整理伐」と呼び、次の6つの工程を挙げています。
    </p>
  ),
  steps: [
    {
      title: "竹林の状況を見て、整備の手順を決める",
      desc: "環境省の資料の工程①です。香川県は、良い竹林かどうかは竹の太さで判断し、目通り周囲がマダケで30cm以上、モウソウチクで45cm以上の竹がある竹林を優良とみなすとしています。",
    },
    {
      title: "伐る竹に印をつける",
      desc: "工程②です。香川県は、老竹や病気で枯れた竹を伐り、細い竹を伐って若い太い竹を残すとしています。",
    },
    {
      title: "印をつけた竹を伐る",
      desc: "工程③です。時期は香川県の適期（10月〜12月ごろ）に合わせます。",
    },
    {
      title: "伐った竹の枝を払う",
      desc: "工程④です。",
    },
    {
      title: "一定の長さに切りそろえる（玉切り）",
      desc: "工程⑤です。",
    },
    {
      title: "林内の置き場まで運んで積み上げる（棚積み）",
      desc: "工程⑥です。",
    },
  ],
  ngHeading: "竹林の手入れで避けたいこと",
  ngs: [
    {
      title: "夏に伐竹することは避けます",
      desc: "香川県は、夏は竹が盛んに同化作用を行い地下茎も伸びる時期で、伐竹後に雑草も茂りやすいため、夏の伐竹は避けたいとしています。",
    },
    {
      title: "長いあいだ伐らずに放置することは避けます",
      desc: "香川県は、長期間伐っていない竹林では枯れ竹が倒れて光が入らず、新しい竹の発生が極めて少なくなる報告例を挙げています。",
    },
    {
      title: "残したい竹林を一度に皆伐することは避けます",
      desc: "香川県は、皆伐した竹林では新しい竹の本数は大きく増えたものの太さは著しく細くなり、2年目から発生が大きく減った報告例を挙げています。",
    },
  ],
  proHeading: "業者に頼む目安と、竹林を減らしたいとき",
  proParas: [
    <p key="1">
      竹を伐る作業には、倒す方向の見極めと、伐った竹の枝払い・玉切り・運搬が伴います。<Hl>本数が多いとき、斜面や家・道路の近くで倒す方向に余裕がないとき</Hl>は、伐採業者に相談してください。「10〜12月に、古い竹から間引きたい」と伝えると、作業の内容を共有しやすくなります。
    </p>,
    <p key="2">
      竹林そのものを減らしたい場合、香川県は、竹を利用するなら晩秋から冬に、利用しないなら夏に全伐し、残す竹林との境の地下茎を切っておくとしています。地下茎で広がる仕組みと止め方は<Link href="/take-taisaku/" className={A}>竹・笹の対策の基礎知識</Link>、竹の伸び方は<Link href="/take-seicho-sokudo/" className={A}>竹の成長速度</Link>、根まで処理するかどうかは<Link href="/bassai-bakkon-chigai/" className={A}>伐採と抜根の違い</Link>、業者ごとの料金の出し方は<Link href="/agents/" className={A}>庭業者の一覧・比較</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "竹林の伐採・間引きを業者に相談する",
  ctaText: "本数の多い竹林の間引きや、伐った竹の片付けは、業者に任せると安心です。",
  faqHeading: "竹林の手入れでよくある質問",
  faqs: [
    {
      q: "竹を伐るのはいつがよいですか？",
      a: "香川県の竹林の整備指針は、夏の伐竹を避け、10月上旬〜12月上旬に伐竹するのが望ましいとしています。10月〜12月ごろが伐竹の適期としています。",
    },
    {
      q: "どの竹を伐ればよいですか？",
      a: "香川県は、マダケやモウソウチクのような太竹種では3〜4年生の竹を伐るのが最も望ましいとしています。不良な竹林では、老竹や病気で枯れた竹、細い竹を伐り、若い太い竹を残すとしています。",
    },
    {
      q: "竹は何本くらい残せばよいですか？",
      a: "目的と竹の種類で異なります。環境省の資料では、竹材林のモウソウチク中径林で6,000〜7,000本/ha、マダケ中径竹林で8,000〜10,000本/ha、タケノコ栽培林は成長期に2,100〜3,450本/ha（一坪に1本前後）が目安です。",
    },
    {
      q: "竹を全部伐れば、もう生えてきませんか？",
      a: "林野庁の資料では、竹は地下茎に養分を蓄えているため、地上の部分を伐った後も新しい竹が生えるとしています。毎年伐り続けても数年間は生え、6年目でも相当な数が生える場合があるため、数年間は伐採を続けるなどの対応が必要です。",
    },
    {
      q: "竹林を毎年手入れできない場合はどうすればよいですか？",
      a: "香川県は、隔年で伐る場合は、伐り残す本数や伐竹の割合を毎年伐る場合より1割ほど増やす程度とし、古い竹を残さないよう注意するとしています。",
    },
  ],
  related: [
    { href: "/take-taisaku/", label: "竹・笹の対策の基礎知識", desc: "地下茎で広がる仕組みと止め方" },
    { href: "/take-seicho-sokudo/", label: "竹の成長速度", desc: "1日の伸びと地下茎が伸びる時期" },
    { href: "/bassai-bakkon-chigai/", label: "伐採と抜根の違い", desc: "根まで処理するかどうか" },
    { href: "/agents/chikurin-rescue/", label: "竹林レスキュー隊の料金・対応", desc: "竹林の整備を業者に依頼する場合" },
    { href: "/chainsaw-tsukaikata/", label: "チェーンソーの使い方と安全", desc: "伐る作業の注意" },
  ],
};

export default function ChikurinTeirePage() {
  return <KnowArticle data={data} />;
}
