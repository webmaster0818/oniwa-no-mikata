import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/bara-hachiue/";
const A = "text-[#2D7F3E] underline";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515";
const GREEN = "https://www.maff.go.jp/j/seisan/kaki/flower/attach/pdf/f_japanflower-47.pdf";

export const metadata: Metadata = {
  title: { absolute: "バラの鉢植え・植え替え｜時期は11月上旬頃か芽が動く前の3月中。1年おきに土を替え、鉢は一回りずつ大きく｜お庭のミカタ" },
  description: "鉢植えのバラの植え替え時期、鉢の大きさの選び方、根詰まりのサイン、植え替えの手順、大きな鉢の部分的な土の交換、鉢から庭へ下ろす時期を、新潟県都市緑花センターの回答などをもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "バラの鉢植えと植え替え",
    description: "鉢植えのバラの植え替え時期・頻度・鉢の大きさ・手順と、庭へ下ろす時期を、新潟県都市緑花センターの回答などをもとに整理した記事です。",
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
  slug: "bara-hachiue",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "バラの鉢植え・植え替え｜時期と頻度、鉢の大きさ、根詰まりの対処",
  breadcrumbLabel: "バラの鉢植えと植え替え",
  tagChips: ["バラ", "鉢植え", "植え替え", "根詰まり", "水やり"],
  ldHeadline: "バラの鉢植え・植え替え｜時期と頻度、鉢の大きさ、根詰まりの対処",
  ldDescription: "鉢植えのバラの植え替え時期・頻度・鉢の大きさ・手順と、庭へ下ろす時期を、新潟県都市緑花センターの回答などをもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">鉢植えのバラは、<Hl>1年おきくらいに鉢から抜き、新しい土に替えて根を少し切り詰めます</Hl>。時期は、<Hl>11月上旬頃</Hl>、または<Hl>芽が動き出す前の3月中</Hl>が目安です（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A「バラ」</a>、2026年12月23日確認。3月はミニバラについての回答）。</p>
    <p className="mb-4">鉢は大きいほどよいわけではありません。根は鉢の壁に当たると壁に沿って回るため、植え替えのたびに<Hl>一回りずつ大きく</Hl>します。買ったばかりの株が根詰まりしている場合は、6月でも植え替えは可能とされています。</p>
  </>),
  conclusionTitle: "植え替えるか、土だけを替えるかは、鉢の大きさと根の詰まり方で決めます。",
  conclusionBody: (<><p className="mt-4">新潟県都市緑花センターの回答から、時期と作業を状況ごとに整理しました。</p><>{table(["状況", "時期", "作業"], [["ふだんの植え替え", "11月上旬頃", "鉢から抜いて土を替え、根を少し切り詰める（1年おきくらい）"], ["買った苗の根詰まりがひどい", "6月でも可能", "一回り大きな鉢に移す"], ["ミニバラ", "芽が動く前の3月中", "根をあまり崩さずに移す"], ["小さな鉢", "毎年の植え替え時", "緩効性の粒状肥料を土に混ぜる"], ["動かしにくい大きな鉢", "土の交換時", "鉢土を数か所取り除き、肥料を混ぜた新しい土を入れる"], ["鉢から庭へ下ろす", "11月中旬以降。最適は12月", "鉢の土をすべて落とし、枯れた細い根や病気の根を切る"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A「バラ」</a>（2026年12月23日確認）。複数の相談への回答を、当サイトで状況別にまとめました。新潟県での回答のため、時期は地域の気候に合わせて調整してください。</p></></>),
  basicsHeading: "植え替えが必要なサインと、鉢・土の選び方",
  basicsIntro: (<><p>植え替えのサインと鉢の使い方は、鉢植え植物全般を扱う<a href={GREEN} className={A} target="_blank" rel="noopener noreferrer">「屋内緑化マニュアル」</a>（農林水産省ウェブサイト掲載、2026年12月23日確認）を参考にしました。</p></>),
  basicsLabel: "基本",
  basics: [
    { title: "水はけが悪くなった", desc: "大きな鉢で、水を与えてから鉢底に出てくるまで2分を超える場合は、排水が悪いと判断できます。" },
    { title: "鉢底から根が出ている", desc: "生育が悪くなった、土が大きく減った、鉢が割れてきた、といった変化も植え替えの目安です。" },
    { title: "根が回りにくい鉢を選ぶ", desc: "新潟県都市緑花センターは、一回りずつ大きくする方法のほかに、側面に切れ目のあるスリット鉢で根鉢が固くなるのを防ぐ方法を挙げています。" },
    { title: "土はバラ専用か、普通の園芸用土", desc: "専用の用土が手に入ればそのほうがよく、普通の園芸用土でも十分に育てられると回答しています。" },
  ],
  stepsHeading: "鉢植えのバラを植え替える手順",
  stepsIntro: <p>一回り大きな鉢に移す場合の手順です。</p>,
  steps: [
    { title: "鉢から抜き、根を整理する", desc: "土を軽くほぐし、枯れた根や古い根、鉢の形に巻いた根を切ります。根を切った分だけ、枝葉も減らします。" },
    { title: "鉢底に水はけの層を作る", desc: "鉢底ネットを敷き、軽石などの排水材を2cm以上入れます。" },
    { title: "高さを決めて土を入れる", desc: "鉢の縁から2〜3cm下に土の表面がくるように、株の高さを合わせます。深植えにはしません。" },
    { title: "すき間なく土を入れる", desc: "鉢を軽く揺らすか、割りばしでつついて、根の間に土を行き渡らせます。" },
    { title: "鉢底から流れるまで水を与える", desc: "土が沈んだら足し、もう一度水を注ぎます。しばらくは直射日光を避けた明るい場所で管理します。" },
  ],
  ngHeading: "鉢植えのバラで失敗しやすいこと",
  ngs: [
    { title: "いきなり大きな鉢に植えること", desc: "屋内緑化マニュアルは、いきなり大きな鉢に替えず、少しずつ大きくするよう案内しています。バラ類は湿りすぎに特に弱い区分の植物です（同マニュアルの植物一覧）。" },
    { title: "受け皿に水をためておくこと", desc: "鉢の中がいつも湿り、根腐れにつながります。ベランダでは、できるだけ受け皿を使いません。" },
    { title: "真夏と植え替え直後に肥料を与えること", desc: "屋内緑化マニュアルは、固形の追肥を春と秋とし、真夏、真冬、植え替え直後、株の状態が悪いときは与えないとしています。" },
  ],
  proHeading: "植え替えできない大鉢と、秋に咲かせる鉢の管理",
  proParas: [
    <p key="0">重くて動かせない鉢では、<Hl>鉢の縁に沿って土を三角の柱状に切り取り、粗めで通気性のよい土を詰める方法</Hl>があります。鉢底まで切り込むと、壁に張り付いた根も切れ、新しい根が出て回復につながるとされています（出典：<a href={GREEN} className={A} target="_blank" rel="noopener noreferrer">屋内緑化マニュアル</a>、2026年12月23日確認）。</p>,
    <p key="1">四季咲きのハイブリッドティー系を鉢で育てている場合、新潟県都市緑花センターは、秋の見頃の10月10日頃に合わせて咲かせるには<Hl>8月20日前後に剪定する</Hl>と回答しています。</p>,
    <p key="2">庭へ下ろす作業の共通の注意点は<Link href="/hachiue-jiue-uekae/" className={A}>鉢植えから地植えへの植え替え</Link>、根が黒く傷んでいたときの対処は<Link href="/negusare/" className={A}>根腐れの原因と対処</Link>で解説しています。冬の置き場所は<Link href="/bara-fuyugoshi/" className={A}>バラの冬越し</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A 「バラ」（質問ごとに受付時期を記載）</a></li>
        <li><a href={GREEN} className={A} target="_blank" rel="noopener noreferrer">全国鉢物類振興プロジェクト協議会「屋内緑化マニュアル 光に配慮した新しい屋内緑化のすすめ」（2／2）（農林水産省ウェブサイト掲載・PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きな鉢の植え替えや庭への植え付けを業者に相談する",
  ctaText: "一人で動かせない大鉢は、無理に持ち上げず業者に相談してください。鉢の直径と株の高さ、庭に下ろす場所の有無を伝えると、見積もりを比較しやすくなります。",
  faqHeading: "バラの鉢植え・植え替えでよくある質問",
  faqs: [
    { q: "鉢植えのバラは何年ごとに植え替えますか？", a: "1年おきくらいが目安です。小さな鉢では、毎年の植え替えを前提とした回答もあります。" },
    { q: "バラの植え替えに適した時期はいつですか？", a: "新潟県都市緑花センターは、買った鉢植えの植え替え適期を11月上旬頃としています。ミニバラでは、芽が動き出す前の3月中がよいと回答しています。" },
    { q: "大きな鉢に植えれば植え替えを減らせますか？", a: "鉢は大きいほどよいとはいえないとされています。植え替えのたびに一回りずつ大きくし、根が固く回るのを防ぎます。" },
    { q: "鉢植えのバラの水やりはどうしますか？", a: "鉢土の表面が乾いてから、鉢底から流れ出るまで与えます。ベランダは日ごとの環境の変化が大きいため、日数で決めずに土を見て判断します。" },
    { q: "鉢植えのバラを庭に植えるのはいつですか？", a: "11月中旬以降で、最適は12月と回答されています。鉢の土を落とし、傷んだ根を切ってから植えます。" },
  ],
  related: [
    { href: "/bara-uekata/", label: "バラの植え方", desc: "庭に植える時期と土の準備" },
    { href: "/hachiue-uekae-jiki/", label: "鉢植えの植え替え時期", desc: "庭木14種類の早見表と根詰まりのサイン" },
    { href: "/minibara-sodatekata/", label: "ミニバラの育て方", desc: "小さな鉢の水やりと切り戻し" },
    { href: "/bara-fuyugoshi/", label: "バラの冬越し", desc: "鉢の置き場所と雪への備え" },
    { href: "/hachiue-jiue-uekae/", label: "鉢植えから地植えへの植え替え", desc: "庭に下ろす前の確認事項" },
    { href: "/negusare/", label: "根腐れの原因と対処", desc: "水のやりすぎと水はけ" },
    { href: "/bara-hiryo/", label: "バラの肥料と土", desc: "時期・種類・与えすぎの症状" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
