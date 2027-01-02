import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/shibafu-ho/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "芝生に穂が出る原因と対処｜刈ってよい？種まき代わりになる？を大学の資料で解説｜お庭のミカタ" },
  description: "芝生に穂が出る原因と対処を解説します。穂が出やすい条件、伸びた芝と短い芝での刈り方の違い、穂を残すと芝が薄くなる理由、種まきの代わりにならない理由を、米国の2つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "芝生の穂",
    description: "芝生に穂が出る条件、穂の刈り方、穂を残した場合の影響を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "shibafu-ho",
  published: "2027-01-03",
  updatedLabel: "2027年1月3日",
  h1: "芝生に穂が出る原因と対処｜刈り方、穂を残すと起こること、種まきの代わりになるか",
  breadcrumbLabel: "芝生の穂",
  tagChips: ["芝生", "芝生の穂", "芝刈り", "肥料", "種まき"],
  ldHeadline: "芝生に穂が出る原因と対処｜刈り方、穂を残すと起こること、種まきの代わりになるか",
  ldDescription: "芝生に穂が出る条件、穂の刈り方、穂を残した場合の影響を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">芝生に穂が出ても、病気ではありません。芝が種を作ろうとする自然な変化です。ただし、<Hl>そのままにせず刈り取る</Hl>ほうが、芝は密に保たれます（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/seed-head-development-lawns" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Seed Head Development in Lawns」</a>、2027年1月3日確認）。</p>
    <p className="mb-4">アイオワ州立大学の解説は、ケンタッキーブルーグラスなど、涼しい気候に合う西洋芝が対象です。コウライシバなどの日本の芝では、穂の出る時期や刈る高さが変わります。<Hl>穂を残すと養分が種に回る</Hl>という説明は、芝の手入れを考えるうえで参考になります。</p>
  </>),
  conclusionTitle: "穂は早めに刈り、肥料と水の不足がないかを見直します。",
  conclusionBody: (<><p className="mt-4">芝の状態ごとの、穂の刈り方です。</p>{table(["芝の状態", "刈り方"], [["長く伸びて穂が出た", "できるだけ早く刈る。最初は刈る高さを最も高くし、次の回から少しずつ下げる"], ["短いのに穂が出る", "低く刈り込まず、芝刈りの回数を増やして穂を取る"], ["穂と一緒に葉も伸びた", "1回に刈る長さを草丈の3分の1までにする"], ["芝が薄くなり、手入れでも戻らない", "種まきや張り替えで作り直す"]])}<p className="text-xs mt-2 text-gray-600">出典：3行目は<a href="https://gardeningsolutions.ifas.ufl.edu/lawns/maintenance-and-care/mowing-your-florida-lawn/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Mowing Your Florida Lawn」</a>、そのほかは<a href="https://yardandgarden.extension.iastate.edu/how-to/seed-head-development-lawns" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Seed Head Development in Lawns」</a>（いずれも2027年1月3日確認）。</p></>),
  basicsHeading: "芝生に穂が出やすい条件",
  basicsIntro: <p>アイオワ州立大学が、涼しい気候に合う西洋芝について挙げている条件です（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/seed-head-development-lawns" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Seed Head Development in Lawns」</a>）。</p>,
  basicsLabel: "条件",
  basics: [
    { title: "日が長い時期", desc: "ケンタッキーブルーグラスでは、昼の長さが13時間以上になると穂を作ります。" },
    { title: "涼しめの気温", desc: "1日の平均気温が18〜24℃ほどの時期に出やすくなります。" },
    { title: "雨の少ない天気", desc: "乾燥すると、穂が目立ちやすくなります。" },
    { title: "窒素肥料の不足", desc: "肥料をほとんど与えていない芝生では、穂が多く出ます。" },
  ],
  stepsHeading: "芝生の穂を刈る手順",
  stepsIntro: <p>芝が乾いている日に作業します。</p>,
  steps: [
    { title: "石や枝を拾う", desc: "刃に当たって飛ぶと、けがや故障の原因になります。" },
    { title: "刃の切れ味を確かめる", desc: "切れない刃では、刈った後の見た目がそろいません。" },
    { title: "刈る高さを決める", desc: "長く伸びた芝では、最も高い設定から始めます。" },
    { title: "穂を刈り取る", desc: "1回で低くせず、3分の1までの長さを刈ります。" },
    { title: "数日おきに見直す", desc: "新しい穂が伸びていれば、低く刈らずにもう一度刈ります。" },
    { title: "肥料と水やりを見直す", desc: "与えていない時期が続いていれば、芝の種類に合う量を製品の表示で確かめます。" },
  ],
  ngHeading: "穂が出た芝生で避けたいこと",
  ngs: [
    { title: "穂が熟すまで残すこと", desc: "株元や地下茎にためた養分が種に使われ、夏の乾燥などから回復する力が落ちます。" },
    { title: "穂を取るために低く刈ること", desc: "一度に短くすると芝が弱り、虫、病気、乾燥の害を受けやすくなります。" },
    { title: "芝が薄いまま放置すること", desc: "土が見える場所では、雑草の種が芽を出しやすくなります。" },
    { title: "窒素肥料を一度に多く与えること", desc: "穂を減らす目的でも、表示の量を守ります。" },
  ],
  proHeading: "穂を残しても種まきの代わりにならない理由",
  proParas: [
    <p key="0">「種を落とせば芝生が厚くなる」と考えて穂を残しても、期待どおりにはなりません。アイオワ州立大学は、<Hl>最近の芝の多くは雑種で、できた種は芽を出さないことが多い</Hl>と説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/faq/can-i-overseed-my-lawn-naturally-letting-it-go-seed" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Can I overseed my lawn "naturally" by letting it go to seed?」</a>）。</p>,
    <p key="1">芝生が厚くなるのは、主にランナーや地下茎が横に広がるためです。穂を作る間は、その広がりに使う養分が減ります。背の高い穂の陰になった部分も薄くなります（出典：同じ）。薄い場所を直すなら、<Hl>新しい種を買ってまく</Hl>ほうが確実です。手順は<Link href="/shibafu-tanemaki/" className={A}>芝生の種まき</Link>にまとめています。</p>,
    <p key="2">草の種類によっては、葉より穂を刈るために芝刈りをする場合もあります。フロリダ大学は、手入れの少ないバヒアグラスやセンチピードグラスを例に挙げています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/lawns/maintenance-and-care/mowing-your-florida-lawn/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Mowing Your Florida Lawn」</a>）。なお、芝生から出た穂が芝のものとは限りません。<Hl>葉の幅や色がまわりと違う株</Hl>は、<Link href="/mehishiba-kujo/" className={A}>メヒシバ</Link>などの雑草かどうかを確かめてください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月3日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/seed-head-development-lawns" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Seed Head Development in Lawns」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/can-i-overseed-my-lawn-naturally-letting-it-go-seed" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Can I overseed my lawn "naturally" by letting it go to seed?」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/lawns/maintenance-and-care/mowing-your-florida-lawn/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Mowing Your Florida Lawn」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "芝刈りを業者に相談する",
  ctaText: "芝生の広さと種類、今の草丈、穂が出始めた時期を伝えます。刈った草の処分や、肥料と種まきも頼めるかを見積もりで確かめ、比較してご検討ください。",
  faqHeading: "芝生の穂でよくある質問",
  faqs: [
    { q: "芝生の穂は刈ったほうがよいですか？", a: "刈るほうがよいとされています。残すと養分が種に使われ、芝の密度が下がります。" },
    { q: "芝生に穂が出るのは肥料不足ですか？", a: "肥料不足も原因の一つです。日の長さ、気温、乾燥も関わるため、穂だけで肥料不足とは決められません。" },
    { q: "穂を放っておけば芝生は増えますか？", a: "増える効果は期待できません。芝の多くは雑種で、落ちた種が芽を出さないことが多いためです。" },
    { q: "短く刈っているのに穂が出るのはなぜですか？", a: "穂は低い位置でも出ます。さらに低く刈らず、芝刈りの回数を増やして取り除きます。" },
    { q: "芝生の穂と雑草の穂はどう見分けますか？", a: "穂の付いた株の葉を見ます。幅、色、広がり方がまわりの芝と違えば、雑草を疑います。" },
  ],
  related: [
    { href: "/shibakari-jiki/", label: "芝刈りの時期", desc: "刈る高さと回数" },
    { href: "/shibafu-hiryo/", label: "芝生の肥料", desc: "与える時期と量" },
    { href: "/shibafu-tanemaki/", label: "芝生の種まき", desc: "薄い場所の直し方" },
    { href: "/shibafu-runner/", label: "芝生のランナー", desc: "横に広がる仕組み" },
    { href: "/shibafu-zasso/", label: "芝生の雑草", desc: "種類ごとの取り方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
