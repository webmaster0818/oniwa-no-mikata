import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/elderflower-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "エルダーフラワーの育て方｜日なたと湿り気のある土を選び、落葉期に古い幹を地際で切る｜お庭のミカタ" },
  description: "エルダーフラワー（セイヨウニワトコ）の育て方を解説します。日なたと、適度に湿って水はけのよい土が向きます。高さ3mを超えて広がるため、落葉期に古い幹を地際で切り、ひこばえを取り除きます。葉・茎・根・種の毒性も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "エルダーフラワーの育て方",
    description: "エルダーフラワー（セイヨウニワトコ）の植える場所、水やり、落葉期の剪定、ひこばえの扱い、葉や茎の毒性を大学の公的な資料をもとに整理した記事です。",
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
  slug: "elderflower-sodatekata",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "エルダーフラワーの育て方｜植える場所・剪定・ひこばえ・葉や茎の毒性",
  breadcrumbLabel: "エルダーフラワーの育て方",
  tagChips: ["エルダーフラワー", "セイヨウニワトコ", "落葉低木", "剪定", "ひこばえ"],
  ldHeadline: "エルダーフラワーの育て方｜植える場所・剪定・ひこばえ・葉や茎の毒性",
  ldDescription: "エルダーフラワー（セイヨウニワトコ）の植える場所、水やり、落葉期の剪定、ひこばえの扱い、葉や茎の毒性を大学の公的な資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">エルダーフラワーは、セイヨウニワトコ（学名 Sambucus nigra）という落葉樹の花です。<Hl>日なたと、適度に湿って水はけのよい土</Hl>を選べば、粘土質の土でも育ちます（出典：<a href="https://plants.ces.ncsu.edu/plants/sambucus-nigra/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学「Sambucus nigra」</a>、2026年12月29日確認）。</p>
    <p className="mb-4">育てるうえで難しいのは、大きさの管理です。根元から芽を出して速く広がり、高さと幅が3〜6mほどになります。<Hl>落葉期に古い幹を地際で切り、不要なひこばえをすぐ取り除く</Hl>ことで、庭に収まる大きさを保ちます。</p>
    <p className="mb-4">このページの出典は、いずれも米国の大学の資料です。時期や暑さ寒さの目安は米国の気候を前提としているため、日本では芽や葉の様子に合わせて調整してください。</p>
  </>),
  conclusionTitle: "広い日なたに植え、毎年の落葉期に幹を入れ替えます。",
  conclusionBody: (<><p className="mt-4">栽培の条件を一覧にまとめました。</p>{table(["項目", "目安", "出典"], [["日当たり", "日なた〜半日陰。花と実は日なたで最も多い", "ノースカロライナ州立大学"], ["土", "有機物が多く、湿り気があり水はけのよい土。酸度はpH5.5〜6.5", "ノースカロライナ州立大学／ケンタッキー大学"], ["大きさ", "高さ約3〜6m、幅約2.4〜6m", "ノースカロライナ州立大学"], ["植え付け", "1年生の苗を早春に", "ケンタッキー大学"], ["剪定", "落葉期。枯れた幹・傷んだ幹・実の付かない幹を地際で切る", "ケンタッキー大学"], ["実を付けるには", "2品種以上を近くに植える", "アイオワ州立大学"], ["毒性", "葉・茎・根・種にある。食べると吐き気・嘔吐・下痢", "ノースカロライナ州立大学"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://plants.ces.ncsu.edu/plants/sambucus-nigra/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学「Sambucus nigra」</a>、<a href="https://ccd.uky.edu/sites/default/files/2024-11/ccd-cpa-cp-6_commercial-production-of-elderberry.pdf" className={A} target="_blank" rel="noopener noreferrer">ケンタッキー大学「Commercial Production of Elderberry」（PDF）</a>、<a href="https://yardandgarden.extension.iastate.edu/how-to/pollination-requirements-tree-and-small-fruits" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pollination Requirements for Tree and Small Fruits」</a>（いずれも2026年12月29日確認）。pH・植え付け・剪定は、近縁のアメリカニワトコを中心とした農園向けの資料によるものです。フィートはメートルに換算しました。</p></>),
  basicsHeading: "植える前に確かめたいエルダーフラワーの性質",
  basicsIntro: <p>庭に植えてから困りやすいのは、広がり方と乾燥への弱さです。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "根が浅く、乾燥に弱い", desc: "細い根が浅い所に広がるため、乾きやすい砂の多い土は向きません（ケンタッキー大学）。" },
    { title: "根元からの芽とこぼれ種で広がる", desc: "放っておくと群れになって茂ります。隣地との境から離して植えます。" },
    { title: "枝が折れやすい", desc: "強い風や雪の重みで折れやすいとされています。人が通る場所の真上に枝を伸ばさないようにします。" },
    { title: "葉をもむと不快なにおいがする", desc: "花には麝香のような香りがありますが、葉のにおいは好まれません。窓や玄関のすぐ横は避けると安心です。" },
  ],
  stepsHeading: "エルダーフラワーの植え付けと剪定の手順",
  stepsIntro: <p>植え付けの後は、落葉期の剪定を毎年の作業として続けます。</p>,
  steps: [
    { title: "日なたで、周りに余裕のある場所を選ぶ", desc: "幅が数メートルに広がることを見込みます。背景の植え込みや、刈り込まない生け垣に向いています。" },
    { title: "早春に苗を植える", desc: "堆肥などの有機物を混ぜて植え、水をたっぷり与えます。" },
    { title: "株元を覆って乾燥と草を防ぐ", desc: "根が浅いため、株元を深く耕すと根を傷めます。草は抜くか、敷きわらなどで覆って抑えます。" },
    { title: "ひこばえを早めに切る", desc: "残したい幹以外の芽は、見つけたらすぐに切ります。" },
    { title: "落葉期に幹の年数をそろえる", desc: "古い幹を地際で切り、1年目・2年目・3年目の幹が同じくらいの本数になるように残します。枝先を刈るだけでは、古い幹が増えていきます。" },
  ],
  ngHeading: "エルダーフラワーを育てるときに避けたいこと",
  ngs: [
    { title: "葉・茎・根・種や、未熟な実を口にすること", desc: "体内で青酸を生じる成分が含まれています。食べると吐き気、嘔吐、下痢を起こすことがあります。子どもやペットのいる庭では、植える場所にご注意ください。" },
    { title: "実を生のまま多く食べること", desc: "ケンタッキー大学は、加熱するとこの成分が減ると説明しています。生の実で気分が悪くなる人もいるとしています。" },
    { title: "水のたまる場所に植えること", desc: "湿り気は好みますが、生育期に何度も水につかると育ちが落ちます。" },
    { title: "狭い花壇に植えること", desc: "ひこばえが隣の草花の間に広がります。鉢や狭い場所では、毎年の切り戻しの負担が大きくなります。" },
  ],
  proHeading: "花や実を利用するときの注意と、業者に任せる目安",
  proParas: [
    <p key="0">花は飲み物やワイン、実はジャムやシロップの材料に使われています（ノースカロライナ州立大学）。ただし、日本の山野には別種のニワトコが生えており、見た目の似た木もあります。種類を確かめられない木の花や実は、口にしないでください。</p>,
    <p key="1">実がなりにくいときは、品種の数を確かめます。アイオワ州立大学は、1品種だけではほとんど実が付かないとして、2品種以上を植えるよう案内しています。花を楽しむだけなら1株でも育てられます。根元から出る芽の切り方は<Link href="/hikobae-dobukieda/" className={A}>ひこばえと胴吹き枝</Link>で説明しています。</p>,
    <p key="2">何年も切らずに茂った株は、幹の本数が増えて根元の作業がしにくくなります。すべての幹を地際で切って更新する方法もありますが、その年は花と実が減ります。太い幹が多い場合や、撤去を考えている場合は、業者への依頼をご検討ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/sambucus-nigra/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学「Sambucus nigra」</a>（英語）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/sambucus-canadensis/" className={A} target="_blank" rel="noopener noreferrer">同「Sambucus canadensis」</a>（英語）</li>
        <li><a href="https://ccd.uky.edu/sites/default/files/2024-11/ccd-cpa-cp-6_commercial-production-of-elderberry.pdf" className={A} target="_blank" rel="noopener noreferrer">ケンタッキー大学「Commercial Production of Elderberry」（PDF）</a>（英語・農園向け資料）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/pollination-requirements-tree-and-small-fruits" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pollination Requirements for Tree and Small Fruits」</a>（英語）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "茂りすぎたエルダーフラワーの剪定を業者に相談する",
  ctaText: "木の高さ、株元の幹の本数、隣家との距離を伝えます。幹を入れ替える剪定か、根までの撤去かを決めてから、見積もりを比較してご検討ください。",
  faqHeading: "エルダーフラワーの育て方でよくある質問",
  faqs: [
    { q: "エルダーフラワーはどのくらい大きくなりますか？", a: "高さ約3〜6m、幅約2.4〜6mになります。根元から芽を出して広がるため、毎年の剪定で大きさを保ちます。" },
    { q: "エルダーフラワーの剪定時期はいつですか？", a: "葉のない落葉期です。枯れた幹や古い幹を地際で切り、若い幹を残します。" },
    { q: "エルダーフラワーに毒はありますか？", a: "葉・茎・根・種に、体内で青酸を生じる成分が含まれます。食べると吐き気、嘔吐、下痢を起こすことがあります。" },
    { q: "エルダーフラワーは日陰でも育ちますか？", a: "半日陰でも育ちますが、花と実は日なたで最も多くなります。" },
    { q: "実がならないのはなぜですか？", a: "1品種だけでは実が付きにくい木です。別の品種を近くに植えると付きやすくなります。" },
  ],
  related: [
    { href: "/hikobae-dobukieda/", label: "ひこばえと胴吹き枝", desc: "株元や幹から出る芽の扱い" },
    { href: "/juneberry-sentei/", label: "ジューンベリーの剪定", desc: "株立ちを小さく保つ幹の入れ替え" },
    { href: "/raspberry-sodatekata/", label: "ラズベリーの育て方", desc: "実のなる落葉低木の管理" },
    { href: "/kaju-niwaki-teire/", label: "果樹の庭木の手入れ", desc: "実のなる木に共通する管理" },
    { href: "/niwaki-uetsuke/", label: "庭木の植え付け", desc: "樹種別の時期と植え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
