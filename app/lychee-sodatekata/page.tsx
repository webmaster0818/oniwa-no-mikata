import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/lychee-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ライチの育て方｜冬は10℃以上の室内で管理し、剪定は収穫の直後に｜お庭のミカタ" },
  description: "ライチ（レイシ）の育て方を解説します。冬越しの温度、鉢の植え替えと水やり、種から育てたときの開花までの年数、剪定の時期、実がならない理由を、公的機関と大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ライチの育て方",
    description: "ライチの冬越し、植え替え、開花までの年数、剪定の時期を、新潟県都市緑花センターとフロリダ大学の資料をもとに整理した記事です。",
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
  slug: "lychee-sodatekata",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "ライチの育て方｜冬越しの温度、鉢の植え替え、実がなるまでの年数と剪定の時期",
  breadcrumbLabel: "ライチの育て方",
  tagChips: ["ライチ", "レイシ", "熱帯果樹", "鉢植え", "冬越し"],
  ldHeadline: "ライチの育て方｜冬越しの温度、鉢の植え替え、実がなるまでの年数と剪定の時期",
  ldDescription: "ライチの冬越し、植え替え、開花までの年数、剪定の時期を、新潟県都市緑花センターとフロリダ大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ライチは、<Hl>冬に10℃くらいを保てる室内</Hl>で管理する常緑の果樹です。新潟県都市緑花センターは、排水のよい土に植え、水は土が乾いてから与えるよう回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=683" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ライチ」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">剪定は<Hl>収穫の直後</Hl>が目安です。フロリダ大学は、冬までに新しい枝を伸ばす時間を残すため、収穫が終わったらすぐに切るよう説明しています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/edibles/fruits/lychee/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Lychee」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "鉢で育てて冬は室内へ移し、切るなら収穫の直後にします。",
  conclusionBody: (<><p className="mt-4">育て方の要点を項目ごとにまとめました。</p>{table(["項目", "目安"], [["冬の温度", "10℃くらいを保つ"], ["置き場所", "春から秋は日なた、冬は室内かハウス"], ["土", "水はけのよい酸性の土"], ["水やり", "土が乾いたら与える。低温期は控えめ"], ["植え替え", "発芽後1〜2年は5号鉢、その後は2〜3年おきに6〜7号鉢へ"], ["剪定", "収穫の直後"], ["実がなるまで", "種からは10年ほど"]])}<p className="text-xs mt-2 text-gray-600">出典：温度・水やり・植え替え・実がなるまでの年数は<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=683" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ライチ」</a>、日当たり・土の性質・剪定は<a href="https://gardeningsolutions.ifas.ufl.edu/plants/edibles/fruits/lychee/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Lychee」</a>（いずれも2027年1月1日確認）。</p></>),
  basicsHeading: "ライチの性質",
  basicsIntro: <p>日本とフロリダ州の資料から、育てる前に知っておきたい点をまとめました。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "中国南部が原産の常緑高木", desc: "日本では沖縄などで栽培されています。成木は高さ10mほどになります。" },
    { title: "種からは親と同じ性質にならない", desc: "フロリダ大学は、苗木を買うか、取り木で増やす方法を勧めています。" },
    { title: "1本でも実はなる", desc: "ただし、品種の違う木を一緒に植えると実が増える可能性があるとされています。" },
    { title: "枝葉が密に茂る", desc: "丸くまとまった樹形で、枝が地面近くまで広がります。" },
  ],
  stepsHeading: "ライチを鉢で育てる手順",
  stepsIntro: <p>日本の公的機関の回答をもとにした、種または小さな苗からの流れです。</p>,
  steps: [
    { title: "種は乾かさずにまく", desc: "果肉をきれいに洗い落とし、取り出したらすぐにまきます。" },
    { title: "最初の1〜2年は5号鉢で育てる", desc: "水はけのよい土を使い、10℃くらいを下回らないようにします。" },
    { title: "2〜3年おきに植え替える", desc: "6号、7号と少しずつ大きな鉢に移し、根詰まりを防ぎます。" },
    { title: "秋に室内へ移す", desc: "凍らせないよう、冷え込む前に室内かハウスに入れます。" },
    { title: "低温期は水と肥料を控える", desc: "冬の水や肥料の与えすぎは、枯れる原因になります。" },
  ],
  ngHeading: "ライチを育てるときに避けたいこと",
  ngs: [
    { title: "冬に屋外へ置いたままにすること", desc: "新潟県都市緑花センターは、凍らせなければ冬越しは可能と回答しています。霜の降りる場所には置きません。" },
    { title: "鉢を替えずに育て続けること", desc: "根詰まりは枯れる原因のひとつです。" },
    { title: "冬に肥料を与えること", desc: "新潟県都市緑花センターは、低温期の肥料の与えすぎを枯れる原因に挙げています。" },
    { title: "実がなる木に冬の終わりから窒素を与えること", desc: "フロリダ大学は、植えて3年以上の木では2〜3月の窒素肥料を避けるよう説明しています。実よりも枝葉が伸びるためです。" },
  ],
  proHeading: "実がならない理由と、剪定で残したい枝",
  proParas: [
    <p key="0">実がならない理由として、まず木の若さが考えられます。新潟県都市緑花センターは、高さ1.5mほどの木への相談に、<Hl>その大きさではまだ実がならない</Hl>と回答しています。種から育てた場合、地植えでは長い年月がかかりますが、鉢で育てると5〜6年ほどで開花させられるという情報も紹介しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=683" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ライチ」</a>）。</p>,
    <p key="1">フロリダ大学は、同州では3年ほどで収穫できるようになると説明しています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/edibles/fruits/lychee/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Lychee」</a>）。気候も苗も違うため、<Hl>日本の室内栽培に同じ年数は当てはまりません</Hl>。</p>,
    <p key="2">剪定では、下の枝を残します。フロリダ大学は、<Hl>上の枝を毎年数本抜いて高さを抑え、下の枝に日を当てる</Hl>方法を示しています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/edibles/fruits/lychee/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Lychee」</a>）。下の枝は実を採りやすく、株元の日陰にもなります。暖かい地域の果樹では、<Link href="/lemon-sodatekata/" className={A}>レモンの育て方</Link>と<Link href="/biwa-sodatekata/" className={A}>びわの育て方</Link>も参考にしてください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=683" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ライチ」</a>（冬越し、植え替え、開花までの年数）</li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/plants/edibles/fruits/lychee/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Lychee」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "果樹の剪定や植え替えを業者に相談する",
  ctaText: "木の高さ、鉢の大きさ、実を採りたいかどうかを伝えます。熱帯果樹を扱った経験があるかも確かめ、見積もりを比較してご検討ください。",
  faqHeading: "ライチの育て方でよくある質問",
  faqs: [
    { q: "ライチは日本で育てられますか？", a: "沖縄などでは栽培されています。寒い地域では、冬に10℃くらいを保てる室内やハウスがあれば冬越しできます。" },
    { q: "ライチは種から育てられますか？", a: "育てられますが、実がなるまで10年ほどかかります。種は乾かさず、洗ってすぐにまきます。" },
    { q: "ライチの剪定時期はいつですか？", a: "収穫の直後が目安です。冬までに新しい枝が伸びる時間を残します。" },
    { q: "ライチは1本で実がなりますか？", a: "1本でも実はなります。品種の違う木があると、実が増える可能性があるとされています。" },
    { q: "ライチが冬に弱るのはなぜですか？", a: "寒さのほか、根詰まりや、低温期の水と肥料の与えすぎが考えられます。置き場所の温度と鉢の中の根を確かめます。" },
  ],
  related: [
    { href: "/lemon-sodatekata/", label: "レモンの育て方", desc: "寒さに注意したい果樹" },
    { href: "/biwa-sodatekata/", label: "びわの育て方", desc: "常緑の果樹" },
    { href: "/olive-niwaki-teire/", label: "オリーブの手入れ", desc: "常緑の実のなる木" },
    { href: "/hachiue-uekae-jiki/", label: "鉢植えの植え替え時期", desc: "根詰まりの見分け方" },
    { href: "/zakuro-sentei/", label: "ザクロの剪定", desc: "実のなる庭木" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
