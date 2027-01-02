import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/tokusa-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "トクサの育て方｜増えすぎを防ぐ鉢植えと、水やり・日当たり・株分け｜お庭のミカタ" },
  description: "トクサの育て方を解説します。地下茎で増えすぎるのを防ぐ鉢植え、日当たりと水やり、株分け、ヒメトクサとの違い、地植えで困ったときの減らし方を、米国の2つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "トクサの育て方",
    description: "トクサの性質、鉢植えでの育て方、地植えの注意、ヒメトクサとの違いを、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "tokusa-sodatekata",
  published: "2027-01-03",
  updatedLabel: "2027年1月3日",
  h1: "トクサの育て方｜増えすぎを防ぐ鉢植えと、日当たり・水やり・株分け",
  breadcrumbLabel: "トクサの育て方",
  tagChips: ["トクサ", "ヒメトクサ", "鉢植え", "水やり", "地下茎"],
  ldHeadline: "トクサの育て方｜増えすぎを防ぐ鉢植えと、日当たり・水やり・株分け",
  ldDescription: "トクサの性質、鉢植えでの育て方、地植えの注意、ヒメトクサとの違いを、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">トクサは、湿った土を好む常緑の多年草です。丈夫ですが、条件が合うと速く広がるため、<Hl>庭でも鉢に入れて育てる</Hl>のが扱いやすい方法です。フロリダ大学も、トクサは家庭の庭では鉢に単独で植えることが多いとしています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/horsetail/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Horsetail」</a>、2027年1月3日確認）。</p>
    <p className="mb-4">この記事では、トクサ（学名 Equisetum hyemale）の解説に加え、<Hl>よく似た近縁種</Hl>（学名 Equisetum praealtum）の資料も使います。ノースカロライナ州立大学は、2種はとても似ていて、草丈や茎の太さなどの違いで分けられることがあると説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/equisetum-praealtum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Equisetum praealtum」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "鉢に植え、日なたか半日陰で、土を乾かしすぎないように育てます。",
  conclusionBody: (<><p className="mt-4">トクサを育てるときの目安です。</p>{table(["項目", "目安"], [["草丈", "90cmほどまで"], ["日当たり", "日なたから半日陰"], ["水", "湿った土を好む。水辺でも育つ"], ["植え方", "鉢植え。池でも鉢のまま沈める"], ["増やし方", "株分け"], ["花", "咲かない。茎の先の胞子の穂で増える"]])}<p className="text-xs mt-2 text-gray-600">出典：草丈と植え方は<a href="https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/horsetail/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Horsetail」</a>、そのほかは近縁種についての<a href="https://plants.ces.ncsu.edu/plants/equisetum-praealtum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Equisetum praealtum」</a>（いずれも2027年1月3日確認）。</p></>),
  basicsHeading: "トクサの性質",
  basicsIntro: <p>庭で育てる前に知っておきたい点です。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "茎に節がある", desc: "中が空洞の細い茎に、縦の筋と節があります。葉は節のまわりの小さなうろこ状です。" },
    { title: "茎がざらざらする", desc: "近縁種では、茎の筋にケイ酸という硬い成分が含まれます。昔は鍋を磨くのに使われました。" },
    { title: "地下茎で広がる", desc: "近縁種では、地下茎が土の深い所まで網の目のように伸びます。" },
    { title: "寒さに強い", desc: "近縁種の耐寒区分は4〜9です。区分4は、冬の最低気温が氷点下30℃前後になる地域に当たります。" },
  ],
  stepsHeading: "トクサを鉢で育てる手順",
  stepsIntro: <p>鉢の大きさや作業の順番は、当サイトで一般的な鉢植えの手順に沿ってまとめました。</p>,
  steps: [
    { title: "根が外に出にくい鉢を選ぶ", desc: "地面に直接置くと、底の穴から地下茎が伸びることがあります。受け皿や台を使います。" },
    { title: "水を保つ土に植える", desc: "近縁種は、砂、壌土、粘土のどの土でも育つとされています。乾きやすい土は避けます。" },
    { title: "日なたか半日陰に置く", desc: "1日に2時間以上、日が当たる場所を選びます。" },
    { title: "土の表面が乾く前に水をやる", desc: "夏は乾きが早いため、回数を増やします。" },
    { title: "枯れた茎を根元から切る", desc: "茶色くなった茎を取ると、緑の茎が目立ちます。" },
    { title: "混み合ったら株分けする", desc: "鉢から抜いて地下茎ごと切り分け、新しい土に植えます。" },
  ],
  ngHeading: "トクサを育てるときに避けたいこと",
  ngs: [
    { title: "仕切りなしで地面に植えること", desc: "ノースカロライナ州立大学は、近縁種について、広がりを防ぐには鉢植えが最も適しているとしています。" },
    { title: "池の縁に直接植えること", desc: "水辺は好む環境のため、広がりすぎることがあります。鉢に入れたまま置きます。" },
    { title: "土をからからに乾かすこと", desc: "湿った場所に生える植物です。夏の水切れに注意します。" },
    { title: "抜いた地下茎を庭に放置すること", desc: "湿った土の上では、再び根付くおそれがあります。" },
  ],
  proHeading: "地植えで増えすぎたときの減らし方と、ヒメトクサとの違い",
  proParas: [
    <p key="0">地面に植えたトクサが増えすぎたら、<Hl>地上の茎を切るだけでなく、地下茎を掘り取ります</Hl>。一度では取り切れないことがあるため、新しい茎が出るたびに掘る作業を繰り返します。同じように地下茎で増える草の減らし方は<Link href="/dokudami-sugina-taisaku/" className={A}>ドクダミ・スギナの対策</Link>で説明しています。スギナは、トクサと同じ仲間の植物です。</p>,
    <p key="1">小さく育てたい場合は、<Hl>ヒメトクサ</Hl>（ヒメドクサ。学名 Equisetum scirpoides）という別の種類があります。高さは15〜30cmほどで、茎が曲がりくねるのが特徴です。日なたから日陰まで育ち、湿った場所を好みます。こちらも地下茎で広がります（出典：<a href="https://plants.ces.ncsu.edu/plants/equisetum-scirpoides/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Equisetum scirpoides」</a>）。</p>,
    <p key="2">和風の庭では、つくばいや飛び石のそばにトクサを植えることがあります。見た目をそろえるなら、<Hl>鉢ごと土に埋め、縁を地面より少し高く出す</Hl>方法があります（この段落は当サイトの補足です）。数か月に一度は、鉢の外に茎が出ていないかを見ます。庭全体の手入れは<Link href="/wafu-niwa-teire/" className={A}>和風の庭の手入れ</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月3日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/horsetail/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Horsetail」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/equisetum-praealtum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Equisetum praealtum」</a>（英語。トクサによく似た近縁種の解説。米国ノースカロライナ州の気候が前提）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/equisetum-scirpoides/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Equisetum scirpoides」</a>（英語。ヒメトクサの解説。米国ノースカロライナ州の気候が前提）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "増えたトクサの処分を業者に相談する",
  ctaText: "トクサが生えている広さ、近くに残したい植物や石があるかを伝えます。地下茎の掘り取りと処分、後日の見直しを含むかを確かめ、比較してご検討ください。",
  faqHeading: "トクサの育て方でよくある質問",
  faqs: [
    { q: "トクサは地植えにしてもよいですか？", a: "育ちますが、地下茎で広がります。植えるなら、鉢ごと埋めるなどして広がりを抑えます。" },
    { q: "トクサは日陰でも育ちますか？", a: "近縁種の資料では、日なたから半日陰が適しています。日の当たらない場所では、日陰にも耐えるヒメトクサを検討します。" },
    { q: "トクサの水やりの頻度はどのくらいですか？", a: "回数で決めず、土の表面が乾く前に与えます。湿った土を好むため、夏の鉢植えは毎日確かめます。" },
    { q: "トクサが茶色くなったらどうしますか？", a: "茶色い茎は根元から切ります。まわりの茎も変色していれば、水切れを疑い、土の湿り方を確かめます。" },
    { q: "トクサに花は咲きますか？", a: "咲きません。茎の先にできる穂から胞子を出して増えます。地下茎でも広がります。" },
  ],
  related: [
    { href: "/wafu-niwa-teire/", label: "和風の庭の手入れ", desc: "植物と石の手入れ" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "日当たりに合う植物" },
    { href: "/tamaryu-uekata/", label: "タマリュウの植え方", desc: "和風の庭に合う下草" },
    { href: "/yaburan-sodatekata/", label: "ヤブランの育て方", desc: "日陰で育つ常緑の下草" },
    { href: "/dokudami-sugina-taisaku/", label: "ドクダミ・スギナの対策", desc: "地下茎で増える草" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
