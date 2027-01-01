import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/jasmine-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ジャスミンの剪定｜花が終わったらすぐ切る。前の年までの枝に咲く種類が多い｜お庭のミカタ" },
  description: "ジャスミンの剪定時期と切り方を解説します。花は古い枝につくため、花が終わった後に切ると、次の年の花芽を残せます。鉢植えの大きさの抑え方、ハゴロモジャスミンの伸びが悪いときの手入れ、植え替えの土も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ジャスミンの剪定",
    description: "ジャスミンの剪定時期、切る量、鉢植えの管理を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "jasmine-sentei",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "ジャスミンの剪定｜花後に切る理由、鉢植えの大きさの抑え方、伸びが悪いときの手入れ",
  breadcrumbLabel: "ジャスミンの剪定",
  tagChips: ["ジャスミン", "ハゴロモジャスミン", "つる性", "花後の剪定", "鉢植え"],
  ldHeadline: "ジャスミンの剪定｜花後に切る理由、鉢植えの大きさの抑え方、伸びが悪いときの手入れ",
  ldDescription: "ジャスミンの剪定時期、切る量、鉢植えの管理を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ジャスミンの剪定は、<Hl>花が終わった後</Hl>に行います。ノースカロライナ州立大学は、ジャスミンの仲間は花が古い枝につくため、花後に切ると次の季節の花芽が十分につくと説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/jasminum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Jasminum」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">ハゴロモジャスミンについて、大和市の園芸相談は、<Hl>特に細かい手入れは要らない</Hl>と回答しています。伸びが悪いときは、剪定より先に土の水はけを見直します（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>、同日確認）。</p>
  </>),
  conclusionTitle: "花後に切り、伸びが悪いときは土と肥料を見直します。",
  conclusionBody: (<><p className="mt-4">剪定と管理の目安をまとめました。</p>{table(["項目", "目安", "注意"], [["剪定の時期", "花が終わった後", "花の前に切ると花が減る"], ["鉢植えの大きさ", "1.2〜1.5mほど", "剪定で大きさを整えやすい"], ["日当たり", "日なた。少なくとも明るい場所", "日照が足りないと健全に育ちにくい"], ["土", "湿り気があり、水はけがよい", "乾いた土に耐える種類もある"], ["肥料", "与えすぎない", "ハゴロモジャスミンの回答"]])}<p className="text-xs mt-2 text-gray-600">出典：肥料は<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>、そのほかは<a href="https://plants.ces.ncsu.edu/plants/jasminum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Jasminum」</a>（いずれも2026年12月31日確認）。</p></>),
  basicsHeading: "ジャスミンの性質",
  basicsIntro: <p>モクセイ科のつる性または低木で、200を超える種類があります。種類によって寒さへの強さが違います。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "花は古い枝につく", desc: "その年に伸びた枝ではなく、前から残っている枝に花がつきます。" },
    { title: "種類によっては6mほどに伸びる", desc: "鉢植えでは1.2〜1.5mほどに収まるのが普通です。" },
    { title: "つるを支えるものが要る", desc: "つる性の種類は、棚やトレリスに絡ませて育てます。" },
    { title: "寒さに弱い種類がある", desc: "寒さに強い種類は庭に、弱い種類は室内や温室で育てられています。" },
  ],
  stepsHeading: "ジャスミンを剪定する手順",
  stepsIntro: <p>花が終わってからの手順です。</p>,
  steps: [
    { title: "花が終わるのを待つ", desc: "つぼみが残っているうちは切らずに待ちます。" },
    { title: "混み合ったつるを間引く", desc: "重なったつるを選び、付け根から切ります。" },
    { title: "伸びすぎたつるを短くする", desc: "支柱や棚からはみ出したつるを切り、大きさを整えます。" },
    { title: "残したつるを絡ませ直す", desc: "トレリスや棚に沿わせます。" },
    { title: "虫を確かめる", desc: "アブラムシ、カイガラムシ、ハダニがついていないかを見ます。" },
  ],
  ngHeading: "ジャスミンの剪定で避けたいこと",
  ngs: [
    { title: "花が咲く前に短く切ること", desc: "花のつく古い枝を落とすため、その年の花が減ります。" },
    { title: "肥料で伸ばそうとすること", desc: "ハゴロモジャスミンでは、肥料の与えすぎに注意するよう回答されています。" },
    { title: "根詰まりのまま育てること", desc: "根が詰まった鉢は、新しい土に植え替えます。" },
    { title: "種類を確かめずに強く切ること", desc: "花後の強い剪定によく耐えると資料で確かめられたのは、コモンジャスミン（Jasminum officinale）です。" },
  ],
  proHeading: "種類による違いと、植え替えの土",
  proParas: [
    <p key="0">コモンジャスミン（Jasminum officinale）は伸びる力が強く、最大で高さ約12m、幅約4.5mになります。ノースカロライナ州立大学は、<Hl>花後の強い剪定によく反応する</Hl>と説明しています。室内で育てる場合も、強めの剪定とつるの支えが必要です（出典：<a href="https://plants.ces.ncsu.edu/plants/jasminum-officinale/common-name/poets-jasmine/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Jasminum officinale」</a>）。ほかの種類で同じように切ってよいかは、この資料では確かめられません。</p>,
    <p key="1">ハゴロモジャスミンの伸びが悪いという相談に、大和市は、<Hl>腐葉土を入れて土をやわらかくし、排水をよくする</Hl>よう回答しています（番号102）。根詰まりしたジャスミンは、赤玉土に腐葉土を20％ほど混ぜた土で植え替えます（番号58。出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>）。</p>,
    <p key="2">冬に室内へ取り込んだ株は、屋外の株より病害虫が出やすくなります（出典：<a href="https://plants.ces.ncsu.edu/plants/jasminum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Jasminum」</a>）。取り込む前に葉の裏と茎を見ておきます。つる性の花木を比べたいときは、<Link href="/mokkoubara-sentei/" className={A}>モッコウバラの剪定</Link>や<Link href="/mandevilla-sodatekata/" className={A}>マンデビラの育て方</Link>もご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>（番号58 ジャスミン、番号102 ハゴロモジャスミン）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/jasminum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Jasminum」</a>（英語。ジャスミンの仲間全体の解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/jasminum-officinale/common-name/poets-jasmine/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Jasminum officinale」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "つるが広がったジャスミンの剪定を業者に相談する",
  ctaText: "種類が分かる名札や花の写真、つるが絡んでいる場所を伝えます。切る時期と量を聞いたうえで、見積もりを比較してご検討ください。",
  faqHeading: "ジャスミンの剪定でよくある質問",
  faqs: [
    { q: "ジャスミンの剪定はいつですか？", a: "花が終わった後です。花は古い枝につくため、花の前に切ると花が減ります。" },
    { q: "ジャスミンは強く切っても大丈夫ですか？", a: "コモンジャスミンは花後の強い剪定によく耐えるとされています。ほかの種類は確かめられていないため、軽めに切って様子を見ます。" },
    { q: "ハゴロモジャスミンの伸びが悪いのはなぜですか？", a: "土が硬いか、水はけが悪いことが考えられます。腐葉土を入れて土をやわらかくします。肥料の与えすぎにも注意します。" },
    { q: "ジャスミンの植え替えの土は何がよいですか？", a: "大和市の園芸相談は、赤玉土に腐葉土を20％ほど混ぜた土を挙げています。" },
    { q: "鉢植えのジャスミンはどのくらいの大きさになりますか？", a: "1.2〜1.5mほどに収まるのが普通で、剪定で整えられます。" },
  ],
  related: [
    { href: "/carolina-jasmine-sodatekata/", label: "カロライナジャスミンの育て方", desc: "花後の剪定と毒性の注意" },
    { href: "/mokkoubara-sentei/", label: "モッコウバラの剪定", desc: "花後に切る枝の選び方" },
    { href: "/mandevilla-sodatekata/", label: "マンデビラの育て方", desc: "つるの誘引と冬越し" },
    { href: "/nouzenkazura-sentei/", label: "ノウゼンカズラの剪定", desc: "春に切るつる性の花木" },
    { href: "/fuji-sentei/", label: "フジの剪定", desc: "夏と冬の年2回" },
    { href: "/tsuru-shokubutsu-kanri/", label: "つる植物の管理", desc: "広がりを抑える手入れ" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
