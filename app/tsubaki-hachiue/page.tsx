import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/tsubaki-hachiue/";
const A = "text-[#2D7F3E] underline";
const TSUBAKI = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413";
const KUMA = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";

export const metadata: Metadata = {
  title: { absolute: "椿の鉢植えの育て方と植え替え｜時期は芽が動く前の3〜4月か9月。用土と庭への下ろし方｜お庭のミカタ" },
  description: "椿（ツバキ）の鉢植えの植え替え時期、用土、庭に下ろす手順、鉢に上げ直す時期を解説します。つぼみが落ちる、花が付かない、冬に枯れるといった鉢植えの悩みも、公的機関の相談回答をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "椿の鉢植えと植え替え",
    description: "椿の鉢植えの植え替え時期・用土・庭への下ろし方と、つぼみが落ちる原因や冬の置き場所を公的資料をもとに解説した記事です。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const table = (head: string[], rows: string[][]) => (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          {head.map((h) => (
            <th key={h} className="border px-2 py-2 text-left">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const data: KnowArticleData = {
  slug: "tsubaki-hachiue",
  published: "2026-12-24",
  updatedLabel: "2026年12月24日",
  h1: "椿の鉢植えの育て方と植え替え｜時期・用土・庭に下ろす手順",
  breadcrumbLabel: "椿の鉢植えと植え替え",
  tagChips: ["椿", "ツバキ", "鉢植え", "植え替え", "用土"],
  ldHeadline: "椿の鉢植えの育て方と植え替え｜時期・用土・庭に下ろす手順",
  ldDescription: "椿の鉢植えの植え替え時期・用土・庭への下ろし方と、つぼみが落ちる原因や冬の置き場所を公的資料をもとに解説した記事です。",
  lead: (<>
    <p className="mb-4">椿の鉢植えを植え替えたり庭に下ろしたりする時期は、<Hl>芽が動き出す前の早春（3〜4月）か、9月頃</Hl>が目安です。新潟県都市緑花センターは、花後に新芽が伸びている5月は根も茎も動いているため、適期ではないと回答しています（出典：<a href={TSUBAKI} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ツバキ」</a>、2026年12月24日確認）。</p>
    <p className="mb-4">鉢植えでつぼみが落ちるときは、根詰まりが原因の一つです。花が開くときには多くの水が必要で、根が鉢いっぱいになっていると吸収が間に合いません。このページでは、鉢と庭の間で椿を動かすときの時期と手順を整理します。</p>
  </>),
  conclusionTitle: "新芽が伸びている時期を避け、早春か9月に植え替えます。",
  conclusionBody: (<><p className="mt-4">新潟県都市緑花センターの回答を、作業の種類ごとに並べました。同じ椿でも、作業によって目安の時期が少しずつ異なります。</p>{table(["作業", "時期の目安", "用土と注意点"], [["鉢から庭へ下ろす", "芽が動く前で雪が解けた早春（3〜4月）。雪への対策ができれば晩秋も可", "粘土質の土は植え穴を大きくして改良し、腐葉土も混ぜる"], ["庭から鉢へ上げる（幹が親指ほどの太さ）", "新芽が固まった頃か9月", "赤玉土と腐葉土を混ぜた土"], ["鉢から鉢へ植え替える", "新芽が伸びている5月下旬なら、9月まで待つ", "今の用土に近い土を使い、元肥を混ぜる"], ["庭の中で移す", "春か秋の9月頃", "高さ1.5〜2mの木なら、ていねいに行えば7月でも可能"]])}<p className="text-xs mt-2 text-gray-600"><a href={TSUBAKI} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ツバキ」</a>の複数の回答を、当サイトで作業別に整理しました（2026年12月24日確認）。新潟県の相談窓口の回答のため、ほかの地域では芽の動きを見て時期を調整してください。</p></>),
  basicsHeading: "椿の鉢植えの置き場所と日常の管理",
  basicsIntro: <p>熊本市の樹種表では、椿は日当たりが「中」、土の湿り気が「中」から「湿」の木とされています。極端な日なたや乾燥を避けるのが管理の基本です。</p>,
  basicsLabel: "管理",
  basics: [
    { title: "夏の強い西日を避ける", desc: "椿は日当たりを好む木ですが、夏の強い日差しは苦手です。葉が焼けやすい品種もあるため、夏は西日の当たらない場所に鉢を移します。" },
    { title: "冬は暖房の効いた部屋に入れない", desc: "室内で冬越しさせた小さな苗が枯れた相談では、暖房による乾きすぎが原因とされました。特別な品種でなければ、雪に押されない囲いの中のほうが安全です。" },
    { title: "用土は水はけのよい崩れにくいものを選ぶ", desc: "つぼみが落ちる鉢の植え替えには、崩れにくい用土が勧められています。庭の土を使う場合は、腐葉土などを混ぜて土にすき間を作ります。" },
    { title: "肥料は新芽が伸びる前か9月頃", desc: "葉の色がさえないときの追肥の時期です。ただし、特にこの時期でなければならないというわけではないとされています。" },
  ],
  stepsHeading: "鉢植えの椿を庭に下ろす手順",
  stepsIntro: <p>高さ1mほどの株を、風の当たる砂地に植えたいという相談への回答をもとにした手順です。</p>,
  steps: [
    { title: "植える場所の土を整える", desc: "砂地では、赤玉土か鹿沼土を入れて水持ちをよくします。反対に、水がたまる粘土質の場所では水はけを改良します。" },
    { title: "根鉢をほぐす", desc: "根が密に回っている場合はほぐし、新しい土となじみやすくします。" },
    { title: "棒を使って根の間に土を入れる", desc: "棒を差して揺するように動かし、根のすき間まで土を行き渡らせます。" },
    { title: "株元を軽く踏み、水を与える", desc: "土を落ち着かせてから、たっぷり水を与えます。" },
    { title: "支柱と風よけを付ける", desc: "支柱で固定し、株元を落ち葉やわらなどで覆います。風の強い場所では風よけも設けます。" },
  ],
  ngHeading: "椿の鉢植えで避けたいこと",
  ngs: [
    { title: "新芽が伸びている時期に根を崩すこと", desc: "どうしても5月頃に庭へ下ろす場合は、根鉢を崩さず、鉢から抜いたままの状態で植えて水やりに注意します。" },
    { title: "ピートモス主体の土をからからに乾かすこと", desc: "一度乾き切ると水を吸いにくくなり、枯れる原因になります。" },
    { title: "花が付かないからと強く剪定すること", desc: "植えて3年ほどの鉢植えに花が付かないという相談には、品種や栄養状態が関係しているため、剪定せずにもう少し待つよう回答されています。" },
  ],
  proHeading: "つぼみが落ちるときの見方と、業者に相談する目安",
  proParas: [
    <p key="0">植え替えてもつぼみや花が落ちる場合は、病気も考えられます。新潟県都市緑花センターは、花びらが褐色になって早く落ち、春に株の周りから小さな茶色いキノコが出る場合、菌核病の可能性があるとしています。落ちた花は集めて処分します。ほかの原因との違いは<Link href="/kaboku-tsubomi-ochiru/" className={A}>花木のつぼみが落ちる原因</Link>で確認できます。</p>,
    <p key="1">熊本市の表では、椿の生長は「遅」、移植のしやすさは「中」です（出典：<a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」（PDF）</a>、2026年12月24日確認）。大きく育った庭植えの株を動かす前には、<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植の基礎知識</Link>をご確認ください。剪定の時期とチャドクガへの注意は<Link href="/tsubaki-sazanka-teire/" className={A}>ツバキ・サザンカの手入れ</Link>で解説しています。</p>,

    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月24日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={TSUBAKI} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ツバキ」</a></li>
        <li><a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」（PDF）15ページの花芽の表・巻末の樹種表</a></li>

      </ul>
    </div>,
  ],
  ctaHeading: "大きな椿の移植を業者に相談する",
  ctaText: "椿の高さと幹の太さ、植え替え先の土の状態、搬出の経路を伝え、作業時期を含めた見積もりを比較してご検討ください。",
  faqHeading: "椿の鉢植えと植え替えでよくある質問",
  faqs: [
    { q: "椿の植え替えは花が終わってからでもよいですか？", a: "花後に新芽が伸び始めていれば、適期ではありません。新潟県都市緑花センターは、芽が動く前の早春（3〜4月）か、9月まで待つことを勧めています。" },
    { q: "椿の鉢植えのつぼみが落ちるのはなぜですか？", a: "根詰まりで水の吸収が間に合わないことが原因の一つです。ベトナム産のツバキを11月に室内へ取り込み、空気の乾燥でつぼみが落ちたとみられる例もあります。" },
    { q: "挿し木で育てた椿はいつ庭に植えられますか？", a: "挿し木から3年たった鉢植えの相談では、早春の3〜4月が適期と回答されています。水はけの悪い粘土質の土では、植え穴を大きくして土を改良します。" },
    { q: "椿の花芽はいつできますか？", a: "熊本市のガイドラインでは、花芽ができるのは6月下旬〜7月上旬、位置は枝の先端です。夏以降に枝先を切ると、翌シーズンの花が減ります。" },
  ],
  related: [
    { href: "/tsubaki-hana-sakanai/", label: "椿の花が咲かない原因", desc: "花芽の時期と枝葉の茂りすぎ" },
    { href: "/hachiue-uekae-jiki/", label: "鉢植えの植え替え時期", desc: "庭木14種類の早見表と根詰まりのサイン" },
    { href: "/tsubaki-sazanka-teire/", label: "ツバキ・サザンカの手入れ", desc: "剪定時期とチャドクガへの注意" },
    { href: "/kaboku-tsubomi-ochiru/", label: "花木のつぼみが落ちる原因", desc: "虫・病気・水切れの見分け方" },
    { href: "/hachiue-jiue-uekae/", label: "鉢植えから地植えへの植え替え", desc: "庭に下ろす前の確認事項" },
    { href: "/ume-hachiue/", label: "梅の鉢植えと植え替え", desc: "花後の剪定と用土" },
    { href: "/shakunage-sodatekata/", label: "シャクナゲの育て方", desc: "植え替えの時期と用土" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
