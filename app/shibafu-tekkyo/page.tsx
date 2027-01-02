import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/shibafu-tekkyo/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "芝生をやめたいときの撤去方法｜はがす・覆う・耕すの比較と、やめた後の庭｜お庭のミカタ" },
  description: "芝生をやめたい人に、撤去の方法を解説します。スコップではがす、段ボールやシートで覆う、耕す、除草剤を使う方法の期間と手間の違い、自分ではがす手順、撤去後の植物を、米国の2つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "芝生の撤去",
    description: "芝生を撤去する方法ごとの期間と手間、自分ではがす手順、撤去した後の選び方を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "shibafu-tekkyo",
  published: "2027-01-03",
  updatedLabel: "2027年1月3日",
  h1: "芝生をやめたいときの撤去方法｜はがす・覆う・耕す・除草剤の違いと、やめた後の庭",
  breadcrumbLabel: "芝生の撤去",
  tagChips: ["芝生", "芝生の撤去", "芝生をやめたい", "段ボール", "グランドカバー"],
  ldHeadline: "芝生をやめたいときの撤去方法｜はがす・覆う・耕す・除草剤の違いと、やめた後の庭",
  ldDescription: "芝生を撤去する方法ごとの期間と手間、自分ではがす手順、撤去した後の選び方を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">芝生をやめる方法は、大きく分けて、<Hl>はがす、覆って枯らす、耕す、除草剤で枯らす</Hl>の4つです。早く終えたいならはがす方法、体の負担を減らしたいなら覆う方法が向いています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-kill-grass-create-new-garden-bed" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Kill Grass to Create a New Garden Bed」</a>、2027年1月3日確認）。</p>
    <p className="mb-4">撤去した後に土をそのままにすると、雑草が生えます。<Hl>何にするかを先に決め、終わったらすぐ覆う</Hl>のがこつです。期間の目安は米国アイオワ州のもので、気温や芝の種類によって変わります。</p>
  </>),
  conclusionTitle: "次に何をするかを決めてから、期間と体力に合う撤去方法を選びます。",
  conclusionBody: (<><p className="mt-4">芝生を撤去する方法の比較です。</p>{table(["方法", "期間と手間", "注意点"], [["はがす", "すぐ終わるが、力仕事", "土も一緒に減るため、後で足す"], ["段ボール・新聞紙で覆う", "手間は少ない。完全に枯れるまで数か月", "厚く重ねすぎない"], ["光を通さないシートで覆う", "6〜8週間ほど", "植える前にシートを外す"], ["木のチップを厚く敷く", "数週間", "沈んだ後も15〜20cmの厚さが必要"], ["耕す", "すぐ終わる。大型の機械が必要なことが多い", "切れた根から再び生える"], ["除草剤", "手間は少ない。2〜7日で変化が出る", "まわりの植物に害が出ることがある"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-kill-grass-create-new-garden-bed" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Kill Grass to Create a New Garden Bed」</a>（2027年1月3日確認）。</p></>),
  basicsHeading: "芝生をやめる前に考えること",
  basicsIntro: <p>全部をなくさず、面積を減らすだけで済む場合もあります。</p>,
  basicsLabel: "事情",
  basics: [
    { title: "手入れが大変", desc: "人がよく通る場所だけ芝生を残すと、芝刈りの面積を減らせます。" },
    { title: "日陰で育たない", desc: "日陰に強い植物に替える方法があります。" },
    { title: "子どもやペットが使う", desc: "替わりの植物には、踏まれると傷むものが多くあります。歩く場所には通路を作ります。" },
    { title: "雑草が多い", desc: "芝生をなくしても雑草は生えます。覆うものまで決めておきます。" },
  ],
  stepsHeading: "自分で芝生をはがす手順",
  stepsIntro: <p>スコップを使う方法です。狭い範囲から試し、体の負担を確かめます。</p>,
  steps: [
    { title: "作業の2〜3日前に水をまく", desc: "土が軟らかくなり、切りやすくなります。ぬかるんでいる日は避けます。" },
    { title: "運べる大きさに切れ目を入れる", desc: "はがした芝は重いため、小さめに区切ります。" },
    { title: "根の下に刃を差し込む", desc: "よく切れるスコップを深さ2.5cmほどに入れ、横へ滑らせます。根が深い芝では、深さを足します。" },
    { title: "土を落としながらはがす", desc: "根に付いた土を振り落とすと、庭の土が減りにくくなります。" },
    { title: "残った根やランナーを拾う", desc: "土に残ると、また芽が出ることがあります。" },
    { title: "土を足して平らにする", desc: "腐葉土などを混ぜて高さを戻します。" },
    { title: "すぐに覆う", desc: "木のチップ、植物、砂利などで、土が見えないようにします。" },
  ],
  ngHeading: "芝生の撤去で避けたいこと",
  ngs: [
    { title: "ぬれた土で作業すること", desc: "芝が重くなり、土も踏み固められます。" },
    { title: "段ボールを何枚も重ねること", desc: "水と空気が土に届きにくくなります。段ボールは1〜2枚、新聞紙は6〜8枚が目安です。" },
    { title: "つやのある紙やテープ付きの箱を使うこと", desc: "ろう引きの段ボールと光沢紙は避け、テープと留め金は外します。" },
    { title: "風のある日に除草剤をまくこと", desc: "薬が流れ、残したい植物や隣の庭に害が出ることがあります。" },
  ],
  proHeading: "撤去した後の庭の選び方",
  proParas: [
    <p key="0">低い植物で覆うと、芝刈りの回数を減らせます。フロリダ大学は、芝生の代わりになる植物の一つに<Hl>テイカカズラの仲間</Hl>（学名 Trachelospermum asiaticum）を挙げ、半日陰から日なたまで育ち、刈り込みは年1回でよいとしています。一方で、<Hl>踏まれることには耐えられない</Hl>とも説明しています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/lawns/turf-types/alternatives-to-turfgrass/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Alternatives to Turfgrass」</a>）。</p>,
    <p key="1">植物で覆う場合も、根付くまでは草取りと水やりが必要です。種類ごとの違いは<Link href="/groundcover-erabikata/" className={A}>グランドカバープランツの選び方</Link>、芝の見た目を残したい場合は<Link href="/jinkoshiba-tennenshiba/" className={A}>人工芝と天然芝の比較</Link>をご覧ください。砂利にする場合は、<Link href="/bousou-sheet/" className={A}>防草シート</Link>を下に敷く方法があります。</p>,
    <p key="2">コウライシバやティフトン芝は、ランナーや地下茎で広がります。一度で取り切れないことがあるため、<Hl>撤去した後も数週間は新しい芽を見つけて抜きます</Hl>（この段落の芽の確認は、当サイトの補足です）。はがした芝と土の捨て方は自治体によって違います。土はごみとして収集しない自治体もあるため、作業の前に確かめてください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月3日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-kill-grass-create-new-garden-bed" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Kill Grass to Create a New Garden Bed」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/lawns/turf-types/alternatives-to-turfgrass/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Alternatives to Turfgrass」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "芝生の撤去を業者に相談する",
  ctaText: "芝生の広さ、機械が入る通路の幅、撤去した後に何にするかを伝えます。はがした芝と土の処分、土の補充、仕上げの工事が含まれるかを見積もりで確かめ、比較してご検討ください。",
  faqHeading: "芝生の撤去でよくある質問",
  faqs: [
    { q: "芝生は自分で撤去できますか？", a: "狭い範囲なら、スコップで根の下を切ってはがせます。はがした芝は重いため、広い場合は機械や業者の利用を検討します。" },
    { q: "芝生を枯らすにはどのくらいかかりますか？", a: "光を通さないシートで覆う方法は6〜8週間ほど、段ボールや新聞紙では数か月が目安です。" },
    { q: "芝生の上にそのまま土を入れてもよいですか？", a: "芝が下から伸びてくることがあります。先にはがすか、覆って枯らしてから土を入れます。" },
    { q: "芝生をやめた後に雑草を防ぐにはどうしますか？", a: "はがした後すぐに、木のチップ、植物、防草シートと砂利などで土を覆います。" },
    { q: "芝生の撤去に除草剤を使っても大丈夫ですか？", a: "使えますが、まわりの植物に害が出ることがあります。芝に効くことと、次に植えられるまでの期間を表示で確かめます。" },
  ],
  related: [
    { href: "/groundcover-erabikata/", label: "グランドカバーの選び方", desc: "芝以外で地面を覆う植物" },
    { href: "/jinkoshiba-tennenshiba/", label: "人工芝と天然芝の比較", desc: "手入れと費用の違い" },
    { href: "/shibafu-harikae/", label: "芝生の張り替え", desc: "芝生を続ける場合" },
    { href: "/bousou-sheet/", label: "防草シート", desc: "選び方と敷き方" },
    { href: "/niwajimai/", label: "庭じまい", desc: "庭の手入れを減らす進め方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
