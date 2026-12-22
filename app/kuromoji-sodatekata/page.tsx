import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kuromoji-sodatekata/";
const A = "text-[#2D7F3E] underline";
const SHIMANE12 = "https://www.pref.shimane.lg.jp/admin/region/kikan/chusankan/syoseki/research/No12_kenkyuhoukoku.data/kenkyuhoukoku-no12-3.pdf";
const SHIMANE21 = "https://www.pref.shimane.lg.jp/admin/region/kikan/chusankan/syoseki/research/No21_kenkyuhoukoku.data/Vol21houkokusyo-33-38.pdf";

export const metadata: Metadata = {
  title: { absolute: "クロモジの育て方｜秋に植えて5年で約1.2m。半日陰でも育ち、切り戻しは地際で行う｜お庭のミカタ" },
  description: "クロモジの育て方を、島根県中山間地域研究センターの2つの試験報告をもとに解説します。植え付けの時期、年間の伸び、日なたと日陰の違い、地際での切り戻しと萌芽、種まきの方法を数値で示します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "クロモジの育て方",
    description: "クロモジは林の中でも育つ落葉低木です。島根県の試験では、高さ約50cmの苗が植え付けの5年後に平均118cmになりました。",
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
  slug: "kuromoji-sodatekata",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "クロモジの育て方｜植え付け・日当たり・切り戻しを島根県の試験結果で解説",
  breadcrumbLabel: "クロモジの育て方",
  tagChips: ["クロモジ", "クスノキ科", "落葉低木", "雌雄異株", "香りのある枝葉"],
  ldHeadline: "クロモジの育て方｜植え付け・日当たり・切り戻しを島根県の試験結果で解説",
  ldDescription: "クロモジは林の中でも育つ落葉低木です。島根県の試験では、高さ約50cmの苗が植え付けの5年後に平均118cmになりました。",
  lead: (<>
    <p className="mb-4">クロモジは、スギ林の中でも育つ、香りのある落葉低木です。島根県中山間地域研究センターの試験では、高さ約50cmの苗を<Hl>10月下旬〜11月上旬</Hl>に植え、5年後に平均<Hl>118cm</Hl>になりました（出典：<a href={SHIMANE12} className={A} target="_blank" rel="noopener noreferrer">島根中山間セ研報12号「クロモジの生長と結実の関係」</a>、2026年12月23日確認）。</p>
    <p className="mb-4">枝を更新するときは、<Hl>株の幹をすべて地際で切る</Hl>と新しい芽が出やすくなります。同センターの別の調査では、幹をすべて切った8株のすべてから萌芽が確認されました（出典：<a href={SHIMANE21} className={A} target="_blank" rel="noopener noreferrer">島根中山間セ研報21号「スギ人工林下のクロモジ自生量と萌芽成長の調査」</a>、2026年12月23日確認）。どちらも山林や畑での試験で、庭木としての手引きではないため、数値は目安としてご覧ください。</p>
  </>),
  conclusionTitle: "ゆっくり育つ木です。林の中と畑では、伸び方が2倍以上違いました。",
  conclusionBody: (<><p className="mt-4">島根県の試験地ごとの高さをまとめました。</p><>{table(["育てた場所", "始めた時点", "経過と平均の高さ", "1年の伸び"], [["スギ林の下（苗の植え付け）", "約50cmの自生苗", "2年後69cm、4年後101cm、5年後118cm", "9〜21cm"], ["露地の畑（種から）", "4月下旬に種まき", "1年目の秋24cm、翌年69cm、4年後223cm", "45〜56cm（2年目以降）"], ["スギ林の下（苗の植え付け）", "約1mの自生苗", "21年後の雌株で平均450cm", "記載なし"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={SHIMANE12} className={A} target="_blank" rel="noopener noreferrer">島根中山間セ研報12号</a> 表1〜4・本文（2026年12月23日確認）。伸びの欄は報告書の生長量です。</p></></>),
  basicsHeading: "クロモジが育つ環境と木の特徴",
  basicsIntro: (<><p>本州の広い範囲と、四国・九州の一部に分布します。材は和菓子用の楊枝、枝葉の精油は香料に使われてきました（研報12号）。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "日陰でも育つが、明るいほうがよく伸びる", desc: "研報21号が紹介する別の研究では、日なたの幹の長さは日陰の約1.4倍、地際の太さは約1.7倍で、萌芽も多くなりました。" },
    { title: "雄株と雌株がある", desc: "種から育てた株では、雄と雌がほぼ1対1でした。実がなるのは雌株です。" },
    { title: "実は7月中旬以降に色が変わる", desc: "緑色から赤褐色、黒色へ変わります。一斉には熟さず、同じ房に3色が混じることもあります。" },
    { title: "大きくなると結実が増える", desc: "雌株の実の数は、平均292cmの林で108粒、450cmの林で384粒と、高いほど多くなりました。" },
  ],
  stepsHeading: "クロモジを植えて育てる手順",
  stepsIntro: <p>島根県の試験で行われた作業を、庭の作業に当てはめたものです。</p>,
  steps: [
    { title: "明るい半日陰を選ぶ", desc: "林の中でも育ちますが、暗すぎると伸びが小さくなります。木もれ日の当たる場所が候補になります。" },
    { title: "落葉する時期に苗を植える", desc: "試験では10月下旬〜11月上旬に植えています。苗の高さは約50cmでした。" },
    { title: "周りの草を刈る", desc: "試験地では毎年7月、または6月と9月に下草を刈っています。苗が草に覆われない高さになるまで続けます。" },
    { title: "数年は切らずに育てる", desc: "林の中では5年で1.2mほどと、伸びはゆるやかです。目標の高さになるまでは、枯れた枝を取り除く程度にとどめます。" },
    { title: "古くなった株は地際で切る", desc: "太さに関係なく幹を地際で切り、株元に残る細い芽も整理すると、新しい芽に養分が回りやすくなると考察されています。" },
  ],
  ngHeading: "クロモジを育てるときに避けたいこと",
  ngs: [
    { title: "一部の幹だけを残して切り戻すこと", desc: "調査で萌芽が出なかった4株は、いずれも幹や以前からの芽を残した株でした。株を更新する目的なら、すべて切ります。" },
    { title: "切り戻した後、すぐ元の高さに戻ると見込むこと", desc: "スギ林の下では、萌芽の高さは翌年38cm、4年後でも67cmでした。目隠しに使う株を一度に切ると、数年は低いままになります。" },
    { title: "畑のような場所に密植すること", desc: "1㎡に9株の密度で育てた畑では、種まきの5年後以降に枝枯れと一部の株の枯死が見られました。" },
  ],
  proHeading: "クロモジを種から増やす方法と、庭での使い方",
  proParas: [
    <p key="0">研報12号の試験では、8月上旬に黒い実を採り、水に数日浸して果肉を洗い流しています。種は湿らせた紙で包んで冷蔵し、翌年4月下旬に畑へまきました。発芽率は39％で、種まきの2年後に最初の実がつきました。</p>,
    <p key="1">庭では、日陰に植える下草や低木と組み合わせられます。植物の選び方は<Link href="/hikage-niwa-shokusai/" className={A}>日陰の庭の植栽</Link>、植え穴の準備と水の与え方は<Link href="/niwaki-uetsuke/" className={A}>庭木の植え付け</Link>で解説しています。山に自生する株を所有者の許可なく掘り取ることはできません。苗は園芸店などで入手します。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={SHIMANE12} className={A} target="_blank" rel="noopener noreferrer">島根県中山間地域研究センター研究報告12号（2016年）冨川康之「クロモジの生長と結実の関係」（島根県ホームページ）</a></li>
        <li><a href={SHIMANE21} className={A} target="_blank" rel="noopener noreferrer">島根県中山間地域研究センター研究報告21号（2025年）口脇信人ほか「スギ人工林下のクロモジ自生量と萌芽成長の調査」（島根県ホームページ）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭の低木の植え付けや整理を業者に相談する",
  ctaText: "既存の木を整理してクロモジを植える場合は、日当たりがどの程度変わるかを現地で確認してもらい、植え付けと処分を含む見積もりを比較してご検討ください。",
  faqHeading: "クロモジの育て方でよくある質問",
  faqs: [
    { q: "クロモジの植え付け時期はいつですか？", a: "島根県の試験では、10月下旬〜11月上旬に苗を植えています。ほかの時期と比べた試験ではないため、秋の植え付けの一例としてご覧ください。" },
    { q: "クロモジは日陰でも育ちますか？", a: "育ちます。島根県の試験地はスギ林の下です。ただし、日なたのほうが幹が長く太くなり、萌芽も多かったという研究が紹介されています。" },
    { q: "クロモジはどのくらい大きくなりますか？", a: "島根県の試験では、約1mの苗を植えてから21年後の雌株が平均450cm、最も大きい雄株が600cmでした。" },
    { q: "クロモジを短く切っても芽は出ますか？", a: "島根県の調査では、幹をすべて地際で切った8株のすべてから芽が出ました。萌芽の高さは4年後で平均67cmでした。" },
  ],
  related: [
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "日当たりの少ない庭の植物選び" },
    { href: "/niwaki-uetsuke/", label: "庭木の植え付け", desc: "植え穴・水ぎめ・支柱の手順" },
    { href: "/koshiabura-sodatekata/", label: "コシアブラの育て方", desc: "半日陰に植える落葉樹" },
    { href: "/hikobae-dobukieda/", label: "ひこばえ・胴吹き枝の処理", desc: "株元から出る芽の扱い" },
    { href: "/gekkeiju-sentei/", label: "月桂樹の剪定", desc: "香りのある葉をもつ同じ科の木" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
