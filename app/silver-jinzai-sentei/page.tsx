import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/silver-jinzai-sentei/";
const A = "text-[#2D7F3E] underline";
const CHIBA = "https://www.city.chiba.jp/hokenfukushi/koreishogai/korei/sileverjinnzai.html";
const ITABASHI = "https://webc.sjc.ne.jp/itabashi/job2_2";
const ICHIHARA = "https://www.ichihara-sjc.jp/jobprice/";
const YOKOSUKA = "http://www.yokosuka-sc.or.jp/service.html";
const HITACHIOTA = "http://hitachiota-sjc.com/job/";

export const metadata: Metadata = {
  title: {
    absolute: "シルバー人材センターに剪定を頼む｜5センターの料金の目安と、高さ・伐採・枝の処分の扱い｜お庭のミカタ",
  },
  description:
    "シルバー人材センターに植木の剪定を頼むときの料金の目安を、千葉市・板橋区・市原市・横須賀市・常陸太田市の公式ページの記載で比べました。受けられる高さ、伐採の可否、切った枝の処分はセンターごとに異なります。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "シルバー人材センターに剪定を頼む",
    description:
      "5つのシルバー人材センターの公式ページで、植木の剪定の料金の目安、受けられる高さ、伐採と枝の処分の扱いを確認して並べました。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { src: string; href: string; price: string; limit: string; note: string }[] = [
  {
    src: "千葉市（市のページ）",
    href: CHIBA,
    price: "1人 9,000円（4時間）〜。最低4時間分から、以後1時間ごと",
    limit: "高さ3.5mの植木まで。樹木の伐採や根の掘り出しは行っていない",
    note: "時期によっては待つ場合がある",
  },
  {
    src: "板橋区シルバー人材センター",
    href: ITABASHI,
    price: "1人1日（7時間計算）15,750円〜。材料費等は別途",
    limit: "最大2階の窓程度まで。伐採は太さなど諸条件を加味して判断",
    note: "枝の処分は原則行わない（束ねる・袋詰めのため、ごみ袋の用意が必要）。時季により予約が集中",
  },
  {
    src: "市原市シルバー人材センター",
    href: ICHIHARA,
    price: "日額 16,000円〜。植木の剪定作業は4時間以上",
    limit: "大木の伐採などの危険な作業は受けていない",
    note: "令和8年10月1日から料金改定。消費税・事務費を含む。依頼時に見積り",
  },
  {
    src: "横須賀市シルバー人材センター",
    href: YOKOSUKA,
    price: "13,680円〜お見積り（植木・剪定、1日1名）",
    limit: "記載なし",
    note: "令和8年10月1日受注分からの目安。別途ごみ処分費用がかかる",
  },
  {
    src: "常陸太田市シルバー人材センター",
    href: HITACHIOTA,
    price: "手作業 約8,100円／高所 約10,400円／チェーンソー使用 約13,000円（いずれも1人1日7時間）",
    limit: "記載なし",
    note: "別途1回510円の機材運搬代。バリカン・チェーンソーは機械代、剪定残材の処分は別途費用",
  },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">センター</th>
          <th className="border px-2 py-2 text-left">植木の剪定の料金の目安</th>
          <th className="border px-2 py-2 text-left">高さ・伐採</th>
          <th className="border px-2 py-2 text-left">処分・そのほか</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.src}>
            <td className="border px-2 py-2">
              <a href={r.href} className={A} target="_blank" rel="noopener noreferrer">{r.src}</a>
            </td>
            <td className="border px-2 py-2">{r.price}</td>
            <td className="border px-2 py-2">{r.limit}</td>
            <td className="border px-2 py-2">{r.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月29日に、各センター（千葉市は市のページ）の公式ページを開き、植木の剪定の欄を当サイトで並べました。いずれも「〜」付きの目安で、実際の料金は木の本数・高さ・作業日数で変わります。料金はセンターごとに改定されるため、依頼の前に必ず各センターに確かめてください。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "silver-jinzai-sentei",
  published: "2026-11-29",
  updatedLabel: "2026年11月29日",
  h1: "シルバー人材センターに剪定を頼む｜5センターの料金の目安と、高さ・伐採・枝の処分の扱い",
  breadcrumbLabel: "シルバー人材センターに剪定を頼む",
  tagChips: ["シルバー人材センター", "剪定", "料金の目安", "依頼先", "枝の処分"],
  ldHeadline: "シルバー人材センターに剪定を頼む｜5センターの料金の目安と、高さ・伐採・枝の処分の扱い",
  ldDescription:
    "シルバー人材センターに植木の剪定を頼むときの料金の目安と条件を、5つのセンターの公式ページで比べた記事です。",
  lead: (
    <>
      <p className="mb-4">
        シルバー人材センターは、地域の高齢の会員が庭木の剪定などの仕事を請け負う団体です。千葉市は、シルバー人材センターを<Hl>高年齢者等の雇用の安定等に関する法律に基づく公的な団体</Hl>で、市の助成を受けて運営しているとしています（出典：<a href={CHIBA} className={A} target="_blank" rel="noopener noreferrer">千葉市 シルバー人材センターへのご入会とご利用</a>、2026年11月29日確認）。
      </p>
      <p>
        ただし、料金の出し方や、受けられる木の高さ、伐採や切った枝の処分の扱いはセンターごとに違います。本記事では、5つのセンターの公式ページの記載を並べ、頼む前に確かめたい点を整理します。
      </p>
    </>
  ),
  conclusionTitle: "シルバー人材センターの剪定は「1人あたりの時間・日数」で料金が決まり、5センターの目安は4時間9,000円〜、1日8,100円〜16,000円でした。高い木・伐採・枝の処分は受けない、または別料金のことが多いので、先に確かめます。",
  conclusionBody: (
    <>
      <p>5つのセンターの公式ページの記載を並べると、次のとおりです。</p>
      {table}
      <p className="mt-4">
        料金は<Hl>木1本いくらではなく、会員1人が何時間（何日）働くか</Hl>で決まる形がほとんどです。板橋区は「15,750円×2人×2日＝63,000円」という計算例を載せています。また、<Hl>千葉市は高さ3.5mまで、板橋区は2階の窓程度まで</Hl>としており、高木や伐採は受けないセンターもあります。切った枝の処分も、板橋区は原則行わず、横須賀市・常陸太田市は別料金です（当サイトの整理）。
      </p>
    </>
  ),
  basicsHeading: "シルバー人材センターに剪定を頼む前に知っておきたい4つの点",
  basicsIntro: <p>以下は、5つのセンターの公式ページに書かれている内容を整理したものです。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "料金は人数×時間（日数）",
      desc: "千葉市は1人4時間から以後1時間ごと、板橋区・常陸太田市は1人1日（7時間）単位、市原市は日額で剪定作業は4時間以上です。",
    },
    {
      title: "受けられる高さに上限がある",
      desc: "千葉市は高さ3.5mの植木まで、板橋区は最大2階の窓程度までとしています。板橋区は足場の悪い場所も受けられない場合があるとしています。",
    },
    {
      title: "伐採は受けない・条件付きのところがある",
      desc: "千葉市は樹木の伐採や根の掘り出しを行っていません。市原市は大木の伐採などの危険な作業を受けていません。板橋区は太さなどの条件で判断します。",
    },
    {
      title: "枝の処分は別扱いが多い",
      desc: "板橋区は原則処分せず束ねる・袋詰めまで、横須賀市はごみ処分費用が別途、常陸太田市は剪定残材の処分が別途費用です。",
    },
  ],
  stepsHeading: "シルバー人材センターに剪定を頼む4つの手順",
  stepsIntro: <p>各センターの公式ページの案内にもとづく流れです。申し込みの方法はセンターごとに違います。</p>,
  steps: [
    {
      title: "住んでいる市区町村のセンターを探す",
      desc: "シルバー人材センターは市区町村ごとにあります。横須賀市は仕事を横須賀市内に限っているなど、対応地域が決まっています。",
    },
    {
      title: "木の本数・高さ・枝の処分の希望をまとめる",
      desc: "受けられる高さや処分の扱いがセンターで違うため、問い合わせの前に、木の種類と本数、いちばん高い木のおおよその高さ、切った枝をどうしたいかを書き出しておきます。",
    },
    {
      title: "電話・FAXなどで問い合わせ、見積りをもらう",
      desc: "市原市は依頼時に見積りをするとしています。横須賀市は発注お問合せ票をFAXで送る方法を案内しています。",
    },
    {
      title: "時期に余裕をもって申し込む",
      desc: "千葉市は時期によっては待つ場合がある、板橋区は時季により予約が集中してかなりの時間がかかる場合があるとしています。",
    },
  ],
  ngHeading: "シルバー人材センターに剪定を頼むときに避けたいこと",
  ngs: [
    {
      title: "高い木や伐採を前提に申し込むことは避けます",
      desc: "千葉市は高さ3.5mまで、板橋区は2階の窓程度までで、伐採を行わないセンターもあります。高木や伐採は、受けられるかを最初に確かめます。",
    },
    {
      title: "枝の処分が料金に含まれると思い込まないようにします",
      desc: "板橋区は処分を原則行わず、横須賀市・常陸太田市は別途費用です。処分を自分でするか、別に頼むかを決めておきます。",
    },
    {
      title: "古い料金表で予算を決めないようにします",
      desc: "市原市・横須賀市は令和8年10月から料金を改定しています。料金は依頼時の見積りで確かめます。",
    },
  ],
  proHeading: "造園業者・剪定業者に頼む目安",
  proParas: [
    <p key="1">
      シルバー人材センターが受けない高さの木、伐採や抜根、枝の処分までまとめて頼みたい場合は、造園業者や剪定業者に相談してください。剪定業者の多くは木の高さや本数で料金を出すため、センターの「人数×時間」の目安とは単純に比べられません。業者側の金額を複数並べて見たいときは、<Link href="/agents/senbatsu/" className="text-[#2D7F3E] underline">SENBATSU（センバツ）</Link>で低木・中木・高木の本数を入力すると、最大3社から見積もりが届きます（依頼は無料）。各センターの記載は<a href={CHIBA} className={A} target="_blank" rel="noopener noreferrer">千葉市</a>・<a href={ITABASHI} className={A} target="_blank" rel="noopener noreferrer">板橋区</a>・<a href={ICHIHARA} className={A} target="_blank" rel="noopener noreferrer">市原市</a>・<a href={YOKOSUKA} className={A} target="_blank" rel="noopener noreferrer">横須賀市</a>・<a href={HITACHIOTA} className={A} target="_blank" rel="noopener noreferrer">常陸太田市</a>の各ページによります（いずれも2026年11月29日確認）。
    </p>,
    <p key="2">
      草刈りを頼む場合は<Link href="/kusakari-silver-jinzai/" className={A}>草刈りをシルバー人材センターに頼む</Link>、見積りの比べ方は<Link href="/aimitsumori-torikata/" className={A}>庭工事の相見積もりの取り方</Link>、業者ごとの料金の出し方は<Link href="/agents/" className={A}>庭業者の一覧・比較</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "高い木や伐採を含む剪定を業者に相談する",
  ctaText: "シルバー人材センターで受けられない高木の剪定や伐採、枝の処分までまとめて頼みたい場合は、業者に見積りを依頼すると比べやすくなります。",
  faqHeading: "シルバー人材センターの剪定でよくある質問",
  faqs: [
    {
      q: "シルバー人材センターの剪定はいくらですか？",
      a: "5センターの公式ページの目安は、千葉市が1人9,000円（4時間）〜、板橋区が1人1日15,750円〜、市原市が日額16,000円〜、横須賀市が13,680円〜（1日1名）、常陸太田市が手作業で約8,100円（1人1日）でした（2026年11月29日確認）。",
    },
    {
      q: "高い木も切ってもらえますか？",
      a: "千葉市は高さ3.5mの植木まで、板橋区は最大2階の窓程度までとしています。それより高い木は受けられない場合があります。",
    },
    {
      q: "伐採も頼めますか？",
      a: "千葉市は樹木の伐採や根の掘り出しを行っていません。市原市は大木の伐採を受けていません。板橋区は太さなどの条件で判断するとしています。",
    },
    {
      q: "切った枝は持って帰ってもらえますか？",
      a: "板橋区は原則処分せず、束ねたり袋詰めしたりするのでごみ袋を用意してほしいとしています。横須賀市と常陸太田市は処分が別途費用です。",
    },
  ],
  related: [
    { href: "/kusakari-silver-jinzai/", label: "草刈りをシルバー人材センターに頼む", desc: "同じ5センターの除草・草刈りの料金" },
    { href: "/sentei-irai-junbi/", label: "庭木の剪定を依頼する前の準備", desc: "伝えておきたいこと" },
    { href: "/senteieda-shobun/", label: "剪定枝・刈り草の処分方法", desc: "自分で出すときの方法" },
    { href: "/aimitsumori-torikata/", label: "庭工事の相見積もりの取り方", desc: "業者と比べるとき" },
  ],
};

export default function SilverJinzaiSenteiPage() {
  return <KnowArticle data={data} />;
}
