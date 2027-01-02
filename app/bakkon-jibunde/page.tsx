import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/bakkon-jibunde/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "抜根を自分でする方法｜直径30cmまでが目安。掘り方・腐らせ方と業者の判断｜お庭のミカタ" },
  description: "抜根を自分でする方法を解説します。掘って抜ける切り株の太さの目安、溝を掘って根を切る手順、穴を開けて腐らせる方法と年数、切り株を焼いてはいけない理由を、米国の2つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "自分でする抜根",
    description: "自分で抜ける切り株の太さ、掘り取りの手順、腐らせる方法と年数、業者に頼む目安を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "bakkon-jibunde",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "抜根を自分でする方法｜掘って抜ける太さの目安、根を切る手順、腐らせる方法",
  breadcrumbLabel: "自分でする抜根",
  tagChips: ["抜根", "切り株", "自分で", "掘り取り", "腐らせる"],
  ldHeadline: "抜根を自分でする方法｜掘って抜ける太さの目安、根を切る手順、腐らせる方法",
  ldDescription: "自分で抜ける切り株の太さ、掘り取りの手順、腐らせる方法と年数、業者に頼む目安を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">自分で掘って抜けるのは、<Hl>直径30cmほどまでの切り株</Hl>が目安です。アイオワ州立大学は、それより大きな木の切り株を掘ったり引き抜いたりするのは現実的でないとしています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-remove-tree-stumps" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Remove Tree Stumps」</a>、2027年1月2日確認）。細い株ほど、作業は楽になります。</p>
    <p className="mb-4">急がない場合は、<Hl>穴を開けて腐らせる</Hl>方法もあります。掘るより力は要りませんが、崩せるようになるまで1〜3年ほどかかります（出典：同じ）。どちらも難しい太さや場所では、業者への依頼を検討してください。</p>
  </>),
  conclusionTitle: "直径30cmまでは掘り取り、急がない株は腐らせ、太い株は業者に頼みます。",
  conclusionBody: (<><p className="mt-4">切り株をなくす方法を比べました。</p>{table(["方法", "かかる時間と向く場合"], [["掘り取る", "早く終わるが、重労働。直径30cmほどまで"], ["穴を開けて腐らせる", "1〜3年ほど。急がない場所"], ["そのまま腐るのを待つ", "10年以上かかることがある。使う予定のない場所"], ["業者が機械で削る", "数時間。太い株や、早く使いたい場所。費用がかかる"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-remove-tree-stumps" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Remove Tree Stumps」</a>（2027年1月2日確認）。年数は、木の種類や土の湿り方で変わります。</p></>),
  basicsHeading: "掘り始める前に確かめること",
  basicsIntro: <p>作業の前に、切り株とまわりの様子を調べます。</p>,
  basicsLabel: "確認すること",
  basics: [
    { title: "切り株の直径", desc: "最も太い部分を測ります。30cmを超えるときは、掘り取りを避けます。" },
    { title: "埋まっている管", desc: "水道、排水、ガス、電気の管や線が近くにないかを、家の図面などで確かめます。" },
    { title: "建物や塀との距離", desc: "すぐ近くにある株は、自分で掘らずに業者へ相談します。" },
    { title: "幹を残せるか", desc: "これから伐採する場合は、幹を1.2〜1.8mほど残すと、てことして使えます。" },
  ],
  stepsHeading: "切り株を掘り取る手順",
  stepsIntro: <p>幹が細く、まわりに空きがある場合の進め方です。</p>,
  steps: [
    { title: "株のまわりに溝を掘る", desc: "深さ30〜60cmの溝を、ぐるりと掘ります。" },
    { title: "出てきた根を切る", desc: "横に伸びる根を、のこぎりで全部切ります。" },
    { title: "長いバールで株を傾ける", desc: "片側に傾け、下に伸びた根を見えるようにします。" },
    { title: "下の根を切って取り出す", desc: "根がつながったまま、無理に持ち上げないようにします。" },
    { title: "穴を土で埋める", desc: "新しい土を入れ、沈んだ分を後で足します。" },
  ],
  ngHeading: "自分で抜根するときに避けたいこと",
  ngs: [
    { title: "チェーンやロープで引き抜くこと", desc: "外れたり切れたりすると、人や物に当たる大きな事故になります。車で引くことも避けてください。" },
    { title: "切り株を焼くこと", desc: "燃え続けて消しにくく、火災の危険があります。灯油などの油は土にもしみ込みます。" },
    { title: "古い切り株に除草剤を注ぐこと", desc: "腐るのを早める効果はなく、土にしみて近くの植物を傷めるおそれがあります。" },
    { title: "太い株を一人で掘ること", desc: "何時間もかかる力仕事です。途中でやめると、穴と株が残ります。" },
  ],
  proHeading: "腐らせる方法の手順と、業者に頼むときの確認",
  proParas: [
    <p key="0">腐らせる場合は、まず切り株をできるだけ低く切ります。次に、<Hl>直径2.5cmほどの穴を、深さ25cm以上、30cm以内の間隔</Hl>で開けます。穴にゆっくり効く肥料を入れ、土を詰めて、切り株全体を土で覆います（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-remove-tree-stumps" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Remove Tree Stumps」</a>）。フロリダ大学は、切り株に定期的に水をかけると腐るのが早まるとしています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/removing-trees/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Removing Trees」</a>）。</p>,
    <p key="1">市販の切り株用の薬剤は、多くが肥料と同じ成分だと説明されています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-remove-tree-stumps" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Remove Tree Stumps」</a>）。米国の製品についての記載なので、日本で買う場合は成分と使い方を表示で確かめてください。</p>,
    <p key="2">業者が使う機械は、切り株を<Hl>深さ20〜30cmほどまで</Hl>削ります。アイオワ州立大学は、最も早く安全な方法としています。削った木くずの片付けと穴埋めは、別料金になることがあります（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-remove-tree-stumps" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Remove Tree Stumps」</a>）。木くずが土に多く残ると芝や草花が育ちにくいため、跡地に植える予定があれば、取り除くところまで頼んでください。</p>,
    <p key="3">切り株から芽が出てくる場合は<Link href="/hikobae-dobukieda/" className={A}>ひこばえの処理</Link>、残した場合の影響は<Link href="/kirikabu-hochi/" className={A}>切り株の放置</Link>、料金の見方は<Link href="/bassai-110ban-bassai-bakkon/" className={A}>伐採110番の伐採・抜根料金</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-remove-tree-stumps" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Remove Tree Stumps」</a>（英語。切り株をなくす方法の解説）</li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/plants/trees-and-shrubs/trees/removing-trees/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Removing Trees」</a>（英語。米国フロリダ州の解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "抜根を業者に相談する",
  ctaText: "切り株の直径と本数、建物や塀との距離、重機が入る通路の幅を伝えます。木くずの処分と穴埋めを含むかを見積もりで確かめ、比較してご検討ください。",
  faqHeading: "自分でする抜根でよくある質問",
  faqs: [
    { q: "抜根は自分でできますか？", a: "直径30cmほどまでの切り株なら、溝を掘って根を切る方法があります。それより太い株は、業者への依頼を検討してください。" },
    { q: "切り株を早く腐らせる方法はありますか？", a: "低く切って穴を開け、肥料と土を詰めて覆います。1〜3年ほどで崩せるようになるとされています。" },
    { q: "切り株は放っておくとなくなりますか？", a: "いずれは腐りますが、10年以上かかることがあります。つまずきやすい場所では早めに取り除いてください。" },
    { q: "車で切り株を引き抜いてもよいですか？", a: "避けてください。チェーンやロープが外れたり切れたりすると、大きな事故につながります。" },
    { q: "切り株に除草剤を入れると腐りますか？", a: "除草剤に、腐るのを早める効果はないとされています。切った直後の切り口に、芽が出るのを防ぐ目的で使うものです。" },
  ],
  related: [
    { href: "/kirikabu-hochi/", label: "切り株の放置", desc: "残した場合の影響" },
    { href: "/bassai-bakkon-chigai/", label: "伐採と抜根の違い", desc: "どちらを頼むかの判断" },
    { href: "/bassai-110ban-bassai-bakkon/", label: "伐採110番の料金", desc: "抜根が別料金になる場合" },
    { href: "/hikobae-dobukieda/", label: "ひこばえの処理", desc: "切り株から出る芽" },
    { href: "/battou/", label: "伐倒とは", desc: "木を倒す作業の流れ" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
