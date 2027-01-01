import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/hachiue-uekae-jiki/";
const A = "text-[#2D7F3E] underline";
const SHAKU = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=319";
const SEIYO = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=369";
const TSUBAKI = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413";
const UME = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=74";
const NAE = "https://www.rinya.maff.go.jp/kinki/kyoto/information/kotomatu/pdf/200310uekaetejun.pdf";
const ANZU = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=46";
const KARIN = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=147";
const BOKE = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=593";
const BOTAN = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=596";
const BARA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515";
const SATSU = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=270";
const YAMA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=663";
const KUCHI = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=197";
const SHURO = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=332";
const BIWA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=547";
const TSUTSU = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=411";

export const metadata: Metadata = {
  title: { absolute: "鉢植えの植え替え時期｜梅・バラ・椿・サツキなど庭木14種類の早見表と、根詰まりの見分け方｜お庭のミカタ" },
  description: "鉢植えの植え替え時期を、梅・バラ・椿・サツキ・シャクナゲ・ボタン・松など14種類の早見表にまとめました。芽が動く前、花後、暖かくなってからの3つの考え方と、根詰まりのサイン、適期を過ぎたときの対処も解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "鉢植えの植え替え時期",
    description: "鉢植えの庭木14種類の植え替え時期を一覧にし、根詰まりのサインと手順を公的資料をもとに解説した記事です。",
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
  slug: "hachiue-uekae-jiki",
  published: "2026-12-25",
  updatedLabel: "2026年12月25日",
  h1: "鉢植えの植え替え時期｜庭木14種類の早見表と根詰まりのサイン",
  breadcrumbLabel: "鉢植えの植え替え時期",
  tagChips: ["鉢植え", "植え替え", "時期", "根詰まり", "庭木"],
  ldHeadline: "鉢植えの植え替え時期｜庭木14種類の早見表と根詰まりのサイン",
  ldDescription: "鉢植えの庭木14種類の植え替え時期を一覧にし、根詰まりのサインと手順を公的資料をもとに解説した記事です。",
  lead: (<>
    <p className="mb-4">鉢植えの庭木の植え替えは、<Hl>芽が動き出す前の早春</Hl>が一つの目安です。ただし、サツキは花後すぐ、ボタンは秋、クチナシは暖かくなった5月頃というように、適期は木によって異なります。</p>
    <p className="mb-4">時期を選ぶ理由は、根を傷める影響を小さくするためです。新潟県都市緑花センターは、梅やアンズの植え替えは新芽が伸び出す寸前が適期で、芽が伸びている季節には行ってはいけないと回答しています（出典：<a href={ANZU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「アンズ」</a>、2026年12月25日確認）。</p>
  </>),
  conclusionTitle: "芽が伸びている最中と、つぼみや花芽を育てている時期を避けて植え替えます。",
  conclusionBody: (<><p className="mt-4">庭木14種類の植え替え時期です。</p>{table(["植物", "植え替えの時期", "頻度・注意する点"], [["梅", "花後の2月末〜3月中旬", "根鉢の3分の1ほどを除く。毎年行うとよい（しだれ梅）"], ["アンズ", "早春、新芽が伸び出す寸前", "芽が伸びている季節は行わない"], ["カリン", "初冬〜早春", "剪定も同時に行い、一回り大きい鉢へ"], ["松（苗）", "3月中", "早いほうが後の成長がよい。翌年は行わない"], ["ミニバラ", "3月中、芽が動き出す前", "根をあまり崩さずに植える"], ["ヤマアジサイ", "春の早め", "赤玉土3・腐葉土1くらいの用土"], ["サツキ", "花後すぐ", "根鉢の3分の1ほどを切り、鹿沼土で植える"], ["シャクナゲ", "花後すぐ、または10月頃", "2年に一度くらい。7月は花芽を作る時期のため避ける"], ["クチナシ", "5月頃", "寒さに向かう秋は避ける"], ["シュロチク", "5月〜6月", "4月末の植え替えで葉先が傷んだ例がある"], ["椿", "9月（5月下旬の相談への回答）", "新芽が伸びている時期は避ける"], ["ボタン", "9月末〜10月", "毎年または1年おき。春は避ける"], ["ボケ", "10月〜11月", "太い根を整理し、土とのすき間をなくす"], ["バラ", "11月上旬頃", "根詰まりがひどければ6月でも可能"]])}<p className="text-xs mt-2 text-gray-600">新潟県都市緑花センターの<a href={UME} className={A} target="_blank" rel="noopener noreferrer">ウメ</a>・<a href={ANZU} className={A} target="_blank" rel="noopener noreferrer">アンズ</a>・<a href={KARIN} className={A} target="_blank" rel="noopener noreferrer">カリン</a>・<a href={BARA} className={A} target="_blank" rel="noopener noreferrer">バラ</a>・<a href={YAMA} className={A} target="_blank" rel="noopener noreferrer">ヤマアジサイ</a>・<a href={SATSU} className={A} target="_blank" rel="noopener noreferrer">サツキ</a>・<a href={SHAKU} className={A} target="_blank" rel="noopener noreferrer">シャクナゲ</a>・<a href={SEIYO} className={A} target="_blank" rel="noopener noreferrer">セイヨウシャクナゲ</a>・<a href={KUCHI} className={A} target="_blank" rel="noopener noreferrer">クチナシ</a>・<a href={SHURO} className={A} target="_blank" rel="noopener noreferrer">シュロ</a>・<a href={TSUBAKI} className={A} target="_blank" rel="noopener noreferrer">ツバキ</a>・<a href={BOTAN} className={A} target="_blank" rel="noopener noreferrer">ボタン</a>・<a href={BOKE} className={A} target="_blank" rel="noopener noreferrer">ボケ</a>の各回答と、<a href={NAE} className={A} target="_blank" rel="noopener noreferrer">林野庁 近畿中国森林管理局の手順書</a>（松）をもとに、当サイトで一覧にしました（2026年12月25日確認）。新潟県の気候を前提にした回答のため、暖かい地域では春の適期が早まることがあります。</p></>),
  basicsHeading: "植え替え時期の3つの考え方と例外",
  basicsIntro: <p>早見表にない木は、次の考え方のどれに近いかを確かめます。</p>,
  basicsLabel: "考え方",
  basics: [
    { title: "芽が動く前：梅・アンズ・カリン・ミニバラ・松", desc: "葉や芽の伸びが止まっている間に根を整理し、春の成長に間に合わせます。芽が伸びてから植え替えると、葉や実が落ちることがあります。" },
    { title: "花が終わってすぐ：サツキ・シャクナゲ", desc: "花後に伸びる新芽の先に、翌年の花芽を作る木です。花芽ができる夏に根を傷めないよう、花の直後に済ませます。" },
    { title: "暖かくなってから：クチナシ・シュロチク", desc: "寒さに向かう時期を避け、気温が十分に上がってから行います。シュロチクは、時期が早すぎると根の活動が止まり、葉先が茶色くなることがあります。" },
    { title: "秋に行う木：ボタン・ボケ・バラなど", desc: "ボタンは秋が適期で、春の植え替えは「厳禁」と回答されています。春に苗を買った場合は、秋まで待ちます。" },
  ],
  stepsHeading: "鉢植えの庭木を植え替える手順",
  stepsIntro: <p>梅・カリン・サツキ・ボケの回答に共通する作業を、当サイトで順に並べました。</p>,
  steps: [
    { title: "根詰まりのサインを確かめる", desc: "水を与えてもしみ込みにくくなったら、根が鉢いっぱいになっています。鉢から抜いて確かめなくても、植え替えが必要と判断できます。" },
    { title: "必要に応じて枝を切る", desc: "梅、カリン、サツキでは、植え替えと剪定を同時に行います。根が減る分、枝も整理します。" },
    { title: "根鉢の外側をほぐして整理する", desc: "梅とサツキは根鉢の3分の1ほどを切り除きます。カリンは外側をほぐして太い根を切り詰めます。ミニバラは、根をあまり崩しません。" },
    { title: "一回り大きい鉢に植える", desc: "根の間に土を入れ、すき間をなくします。梅では、菜箸などを差し込んで土を行き渡らせる方法が紹介されています。" },
    { title: "風を避けて置き、肥料は約1か月後から", desc: "根の働きが戻るまで、強い風の当たらない場所に置きます。梅とサツキでは、約1か月後から肥料を与えます。" },
  ],
  ngHeading: "鉢植えの植え替えで避けたいこと",
  ngs: [
    { title: "必要以上に大きい鉢を使うこと", desc: "シュロチクを10号鉢に植えた例では、大きすぎる鉢による過湿に注意するよう回答されています。鉢は一回りずつ大きくします。" },
    { title: "つぼみが膨らんでいる時期に根を傷めること", desc: "花が開くときは多くの水が必要です。サツキは、開花前の5月中旬の相談に対し、花後のほうがよいと回答されています。" },
    { title: "植え替えを短い間に繰り返すこと", desc: "1年に2回移植したツツジが元気をなくした相談では、まだ根付いていないことが原因とされています。根が張るまで待ちます。" },
  ],
  proHeading: "適期を過ぎた場合と、大きな鉢の扱い",
  proParas: [
    <p key="0">適期を過ぎて根詰まりが見つかった場合は、根鉢を崩さず、一回り大きい鉢へ移して次の適期を待つ方法があります。ミニバラの新芽が伸び始めた4月下旬の相談では、本来は3月中がよいとしたうえで、丁寧に鉢をゆるめる作業であれば適期を過ぎていても対応できないことはないと回答されています（出典：<a href={BARA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a>、2026年12月25日確認）。</p>,
    <p key="1">植物ごとの手順は、<Link href="/ume-hachiue/" className={A}>梅の鉢植え</Link>、<Link href="/bara-hachiue/" className={A}>バラの鉢植え</Link>、<Link href="/tsubaki-hachiue/" className={A}>椿の鉢植え</Link>、<Link href="/matsu-uekae/" className={A}>松の植え替え</Link>で解説しています。鉢で管理しきれない大きさになった木は、<Link href="/hachiue-jiue-uekae/" className={A}>庭に植え替える方法</Link>もあります。一人で持ち上げられない鉢は、無理に動かさず、業者への依頼を検討してください。</p>,

    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月25日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={UME} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ウメ」</a></li>
        <li><a href={ANZU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「アンズ」</a></li>
        <li><a href={KARIN} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「カリン」</a></li>
        <li><a href={BARA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「バラ」</a></li>
        <li><a href={YAMA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ヤマアジサイ」</a></li>
        <li><a href={SATSU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「サツキ」</a></li>
        <li><a href={SHAKU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「シャクナゲ」</a></li>
        <li><a href={SEIYO} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「セイヨウシャクナゲ」</a></li>
        <li><a href={TSUTSU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ツツジ」</a></li>
        <li><a href={KUCHI} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「クチナシ」</a></li>
        <li><a href={SHURO} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「シュロ」</a></li>
        <li><a href={TSUBAKI} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ツバキ」</a></li>
        <li><a href={BOTAN} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ボタン」</a></li>
        <li><a href={BOKE} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ボケ」</a></li>
        <li><a href={BIWA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ビワ」</a></li>
        <li><a href={NAE} className={A} target="_blank" rel="noopener noreferrer">林野庁 近畿中国森林管理局「抵抗性マツの苗の植え替え手順」（PDF）</a></li>

      </ul>
    </div>,
  ],
  ctaHeading: "大きな鉢植えの植え替えを業者に相談する",
  ctaText: "木の種類と高さ、鉢の大きさ、最後に植え替えた時期を伝え、作業の範囲と費用を比較してご検討ください。",
  faqHeading: "鉢植えの植え替えでよくある質問",
  faqs: [
    { q: "鉢植えの植え替えは何年に一度必要ですか？", a: "木によって異なります。新潟県都市緑花センターの回答では、ビワは2年に1回くらい、シャクナゲは2年に一度くらい、ボタンは毎年または1年おきです。年数が短くても、水がしみ込みにくくなったら植え替えを検討します。" },
    { q: "冬に植え替えてもよいですか？", a: "木によります。カリンは初冬から早春、梅は花後の2月末からが適期です。寒さに弱いクチナシは、暖かくなる5月頃まで待ちます。" },
    { q: "夏に植え替えてもよいですか？", a: "早見表の木では、真夏を適期とするものはありません。セイヨウシャクナゲの7月中旬の植え替えは、花芽を作る時期にあたるため「一番悪い」と回答されています。" },
    { q: "植え替えた後の肥料はいつからですか？", a: "梅やサツキでは、約1か月後からです。椿のように、植えるときの用土にゆっくり効く肥料を混ぜる例もあります。" },
  ],
  related: [
    { href: "/jaboticaba-sodatekata/", label: "ジャボチカバの育て方", desc: "鉢植えの冬越しと、実がなるまでの年数" },
    { href: "/lychee-sodatekata/", label: "ライチの育て方", desc: "冬越しの温度と、実がなるまでの年数" },
    { href: "/karin-sentei/", label: "カリンの剪定", desc: "花の咲く古い枝の残し方と鉢植えの切り詰め" },
    { href: "/shakuyaku-hachiue/", label: "芍薬の鉢植え", desc: "鉢の大きさ・植える深さ・肥料" },
    { href: "/ume-hachiue/", label: "梅の鉢植えと植え替え", desc: "花後の剪定・用土・肥料" },
    { href: "/bara-hachiue/", label: "バラの鉢植え・植え替え", desc: "時期と鉢の大きさ" },
    { href: "/matsu-uekae/", label: "松の植え替え", desc: "時期・用土・根回し" },
    { href: "/hachiue-jiue-uekae/", label: "鉢植えから地植えへの植え替え", desc: "庭に下ろす前の確認事項" },
    { href: "/negusare/", label: "根腐れの原因と対処", desc: "水はけと植え替えの手順" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
