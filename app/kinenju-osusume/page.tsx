import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kinenju-osusume/";
const A = "text-[#2D7F3E] underline";
const ASHI = "https://www.city.ashiya.lg.jp/gairoju/documents/gairojyu_kihonsyo.pdf";
const SETA = "https://www.city.setagaya.lg.jp/documents/4728/29589_7.pdf";
const KUMA = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const YAMA = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";
const FUJI = "https://nagakubokouen.jp/green/?sec=sapling";
const YOKO = "https://www.hama-midorinokyokai.or.jp/midori/kinenju.php";

export const metadata: Metadata = {
  title: {
    absolute: "記念樹のおすすめ10種｜庭で管理しやすい樹高10m以下から、記念日の季節に花や紅葉を迎える木を選ぶ｜お庭のミカタ",
  },
  description:
    "記念樹に向く庭木10種を、樹高・花や紅葉の時期・日当たり・剪定時期で比較しました。芦屋市・世田谷区・熊本市の資料をもとに、木の選び方、植え方、誕生や新築で苗木を受け取れる自治体の制度も整理しています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "記念樹のおすすめ10種",
    description:
      "ウメ、ハナミズキ、ヤマボウシなど10種の樹高・見頃・剪定時期を、3つの自治体の資料からそろえて比較しました。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["ウメ（落葉）", "花 2月", "3〜5m", "日なた", "11〜12月"],
  ["ヤブツバキ（常緑）", "花 3〜4月", "2〜10m", "日陰に耐える", "3〜4月"],
  ["ハナカイドウ（落葉）", "花 4月", "3〜8m", "日なた", "11〜2月"],
  ["ヒメリンゴ（落葉）", "花 4月・実 10月", "5〜10m", "日なた", "11〜3月"],
  ["ハナミズキ（落葉）", "花 4〜5月", "6〜7m", "日陰に耐える", "5〜6月"],
  ["ヤマボウシ（落葉）", "花 5〜6月・紅葉 11月", "5〜10m", "日なた〜中間", "11〜3月"],
  ["エゴノキ（落葉）", "花 5〜6月", "3〜5m", "中間", "花後と12月"],
  ["サルスベリ（落葉）", "花 6〜9月", "6〜10m", "日なた", "2〜3月"],
  ["キンモクセイ（常緑）", "花 10月", "10m", "中間", "3〜4月"],
  ["イロハモミジ（落葉）", "紅葉 11月", "5〜10m", "中間〜日陰", "11〜1月"],
];

const fact = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">木の種類</th>
          <th className="border px-2 py-2 text-left">見頃</th>
          <th className="border px-2 py-2 text-left">樹高</th>
          <th className="border px-2 py-2 text-left">日当たり</th>
          <th className="border px-2 py-2 text-left">剪定の時期</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">樹高と日当たりは芦屋市の一覧によります。見頃と剪定の時期は、ウメ・ハナミズキ・エゴノキ・サルスベリ・キンモクセイ（資料の表記はモクセイ）が熊本市、ほかの5種が世田谷区の資料です。イロハモミジの時期は世田谷区の「モミジ」の欄を用いました。地域により時期は前後します。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "kinenju-osusume",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "記念樹のおすすめ10種｜庭で管理しやすい樹高10m以下から、記念日の季節に花や紅葉を迎える木を選ぶ",
  breadcrumbLabel: "記念樹のおすすめ10種",
  tagChips: ["記念樹", "誕生", "新築", "庭木選び", "樹高"],
  ldHeadline: "記念樹のおすすめ10種｜庭で管理しやすい樹高10m以下から、記念日の季節に花や紅葉を迎える木を選ぶ",
  ldDescription: "記念樹に向く庭木10種の大きさ・見頃・手入れの時期を、自治体の資料をもとに比較した記事です。",
  lead: (
    <>
      <p className="mb-4">
        記念樹は、<Hl>記念日の季節に見頃を迎え、大きくなっても庭で管理できる木</Hl>から選びます。長く残す木のため、花の好みより先に、育ったときの高さと日当たりを確かめます。
      </p>
      <p>
        このページでは、芦屋市の樹木一覧で樹高が10m以下とされる木のうち、花・実・紅葉のいずれかが季節の目印になる10種を当サイトが選び、比較しました（出典：<a href={ASHI} className={A} target="_blank" rel="noopener noreferrer">芦屋市 街路樹等維持管理基本書（PDF）</a>、2026年12月16日確認）。見頃と剪定の時期は、世田谷区（出典：<a href={SETA} className={A} target="_blank" rel="noopener noreferrer">世田谷区「建築にともなう緑化のための植栽ガイドブック」掲載樹種特性表（PDF）</a>、2026年12月16日確認）と熊本市（出典：<a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a>、2026年12月16日確認）の資料によります。
      </p>
    </>
  ),
  conclusionTitle: "春の記念日にはハナカイドウやハナミズキ、初夏はヤマボウシやエゴノキ、夏はサルスベリ、秋はキンモクセイやイロハモミジが候補です。狭い庭では、樹高3〜5mのウメとエゴノキが管理しやすい大きさです。",
  conclusionBody: (
    <>
      <p className="mt-4">10種を見頃の早い順にまとめた比較表です。</p>
      {fact}
    </>
  ),
  basicsHeading: "記念樹を選ぶときの4つの基準",
  basicsIntro: <p>植えた後に困ることを減らすため、次の順に確かめます。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "記念日の月に見頃が重なるか",
      desc: "誕生日や入居日に花が咲く木は、毎年の節目が分かりやすくなります。冬の記念日には、2月に咲くウメが候補になります。",
    },
    {
      title: "育った高さが敷地に収まるか",
      desc: "芦屋市の一覧では、ケヤキは30〜50m、クスノキは20〜40m、イチョウは15〜30mです。公園や学校で見る記念樹と同じ木を、住宅の庭に植えることは控えます。",
    },
    {
      title: "虫の管理を続けられるか",
      desc: "同じ一覧は、ウメとヒメリンゴを害虫の発生率が高く、薬剤散布を基本的に必要とする木に区分しています。散布が難しい家庭では、ほかの木を優先します。",
    },
    {
      title: "実や葉に注意が必要か",
      desc: "熊本市の資料は、エゴノキの果皮を有毒としています。小さな子どもがいる庭では、実を拾って口に入れないよう見守りが必要です。",
    },
  ],
  stepsHeading: "記念樹を植える手順",
  stepsIntro: <p>苗を選ぶところから、記録を残すところまでの流れです。</p>,
  steps: [
    {
      title: "植える場所を先に決める",
      desc: "建物、隣地、電線から離れた場所を選び、表の樹高まで育った姿を想定します。建て替えや駐車場の増設で動かす可能性がある場所は避けます。",
    },
    {
      title: "木の種類と苗の大きさを選ぶ",
      desc: "日当たりに合う木を表から選びます。樹形が整った苗を選ぶと、その後の手入れが少なくて済みます。",
    },
    {
      title: "鉢の3倍以上の穴を掘って植える",
      desc: "大和市の園芸相談では、記念樹のハナミズキの植え付けについて、植え穴を鉢の3倍以上の大きさに掘り、堆肥と肥料を入れた上に土を6cmほど重ねてから植えると回答しています。",
    },
    {
      title: "支柱を立てて水を与える",
      desc: "同じ回答では、盛り土を少し高めにして支柱を立てるとしています。根付くまでは土の乾きを見て水を与えます。",
    },
    {
      title: "木の名前と日付を残す",
      desc: "種類、植えた日、記念の内容を札や写真で残します。後から剪定を業者に頼むとき、切ってはいけない木として伝えやすくなります。",
    },
  ],
  ngHeading: "記念樹で避けたいこと",
  ngs: [
    {
      title: "隣地との境界のすぐそばに植えることは避けます",
      desc: "枝や落ち葉が隣へ出ると、将来切らざるを得なくなります。大きくなる木ほど、敷地の内側に植えます。",
    },
    {
      title: "贈る相手に確かめずに苗木を渡すことは避けます",
      desc: "植える場所と手入れの時間は家庭により異なります。贈り物にする場合は、庭の広さと日当たりを確かめてから選びます。",
    },
    {
      title: "自治体の配布を前提に植え付け日を決めることは避けます",
      desc: "藤沢市の配布では樹種が季節によって変わります。希望の木が決まっている場合は、自分で苗を用意します。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      自治体の制度も確認してください。藤沢市は、<Hl>出生・結婚・パートナーシップ宣誓・新築の際に、市民へ苗木や鉢物から1本を配布</Hl>しています。引き換えの期間は、届け出などの日付から6か月以内です（出典：<a href={FUJI} className={A} target="_blank" rel="noopener noreferrer">藤沢市長久保公園 都市緑化植物園「記念樹事業」</a>、2026年12月16日確認）。横浜市緑の協会は、町内会や私立学校などの団体が記念樹を植える場合に、1件10万円を上限として助成しています（出典：<a href={YOKO} className={A} target="_blank" rel="noopener noreferrer">横浜市緑の協会「記念植樹事業」</a>、2026年12月16日確認）。個人の庭は対象に挙げられていません。
    </p>,
    <p key="2">
      高さのある苗を植える場合や、根鉢が重く一人で持ち上げられない場合は、植え付けまで業者に依頼する方法があります。植えた後の手入れは<Link href="/symboltree-teire/" className={A}>シンボルツリーの手入れ</Link>、引っ越しなどで移す場合は<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植</Link>をご覧ください。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={ASHI} className={A} target="_blank" rel="noopener noreferrer">芦屋市 街路樹等維持管理基本書（PDF）</a></li>
        <li><a href={SETA} className={A} target="_blank" rel="noopener noreferrer">世田谷区「建築にともなう緑化のための植栽ガイドブック」掲載樹種特性表（PDF）</a></li>
        <li><a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a></li>
        <li><a href={YAMA} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a></li>
        <li><a href={FUJI} className={A} target="_blank" rel="noopener noreferrer">藤沢市長久保公園 都市緑化植物園「記念樹事業」</a></li>
        <li><a href={YOKO} className={A} target="_blank" rel="noopener noreferrer">横浜市緑の協会「記念植樹事業」</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "記念樹の植え付けや剪定を業者に相談する",
  ctaText: "大切な木を長く残すために、植え付けと定期的な剪定に対応できる業者を比較して相談できます。",
  faqHeading: "記念樹でよくある質問",
  faqs: [
    {
      q: "出産の記念に植える木は何がよいですか？",
      a: "誕生月に見頃が来る木が選びやすく、4月ならハナカイドウ、5月ならハナミズキやヤマボウシ、10月ならキンモクセイが候補です。エゴノキは果皮が有毒とされるため、幼い子どもがいる間は植える場所に注意します。",
    },
    {
      q: "狭い庭に向く記念樹はありますか？",
      a: "比較した10種では、ウメとエゴノキの樹高が3〜5mで最も小さい範囲です。ウメは害虫の管理が必要とされているため、手入れのしやすさも合わせて選びます。",
    },
    {
      q: "一年中葉がある木を選びたい場合はどれですか？",
      a: "10種のうち常緑樹は、ヤブツバキとキンモクセイの2種です。落ち葉が一度に出る時期がないため、目隠しを兼ねる場所にも使えます。",
    },
    {
      q: "記念樹の苗木をもらえる自治体はありますか？",
      a: "藤沢市は、出生・結婚・パートナーシップ宣誓・新築の記念に苗木などを1本配布しています。実施の有無と条件は自治体ごとに異なるため、お住まいの市区町村の緑化担当に確認してください。",
    },
    {
      q: "記念樹が大きくなりすぎたらどうしますか？",
      a: "表の剪定時期に合わせて、毎年少しずつ枝を抜いて大きさを保ちます。一度に太い枝や幹を切ると弱ることがあるため、すでに大きい木は業者に相談してください。",
    },
  ],
  related: [
    { href: "/symboltree-teire/", label: "シンボルツリーの手入れ", desc: "定番の木の管理の手間" },
    { href: "/teire-raku-niwaki/", label: "手入れが楽な庭木の選び方", desc: "手間を減らす木の選び方" },
    { href: "/shinchiku-niwazukuri-junbi/", label: "新築の庭づくりの準備", desc: "業者に依頼する前の整理" },
    { href: "/niwaki-shichu/", label: "庭木の支柱", desc: "植え付け後に支える方法" },
    { href: "/hanamizuki-teire/", label: "ハナミズキの手入れ", desc: "花後の剪定と病気" },
    { href: "/yamaboushi-teire/", label: "ヤマボウシの手入れ", desc: "自然な樹形の保ち方" },
    { href: "/sanzashi-sodatekata/", label: "サンザシの育て方", desc: "鉢植えが咲かない原因と植え替え" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
