import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/momo-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "桃の剪定｜時期は12月上旬〜2月上旬、6月と9月は日当たりを良くする軽い剪定｜お庭のミカタ" },
  description: "桃の木の剪定時期と切り方を解説します。冬の剪定は12月上旬から2月上旬が目安です。勢いの強い木は間引き、弱い木は切り返しを中心にします。6月と9月の軽い剪定、実の残し方も県の栽培指針をもとに説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "桃の剪定",
    description: "庭の桃の剪定時期、木の勢いに合わせた切り方、夏と秋の軽い剪定、実の残し方を県の栽培指針と園芸相談の回答をもとに整理した記事です。",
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
  slug: "momo-sentei",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "桃の剪定｜冬に残す枝の選び方と、6月・9月の軽い剪定、実の残し方",
  breadcrumbLabel: "桃の剪定",
  tagChips: ["桃", "モモ", "果樹", "12〜2月", "夏の剪定"],
  ldHeadline: "桃の剪定｜冬に残す枝の選び方と、6月・9月の軽い剪定、実の残し方",
  ldDescription: "庭の桃の剪定時期、木の勢いに合わせた切り方、夏と秋の軽い剪定、実の残し方を県の栽培指針と園芸相談の回答をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">実を収穫する桃の剪定は、<Hl>12月上旬から2月上旬</Hl>に行います。山口県の栽培指針は、木全体に日光が当たるように切るとしています（出典：<a href="https://www.pref.yamaguchi.lg.jp/uploaded/attachment/207359.pdf" className={A} target="_blank" rel="noopener noreferrer">山口県 令和7年度果樹栽培指導指針「もも」（PDF）</a>、2026年12月29日確認）。</p>
    <p className="mb-4">桃の実は、<Hl>前の年に伸びた枝</Hl>につきます。毎年切って新しい枝を出させないと、実のつく位置が木の外側へ離れていきます。花を楽しむハナモモは時期が異なり、花後に切ります。詳しくは<Link href="/hanamomo-sentei/" className={A}>ハナモモの剪定</Link>をご覧ください。</p>
  </>),
  conclusionTitle: "冬に日の入る形を作り、6月と9月は余分な枝だけを減らします。",
  conclusionBody: (<><p className="mt-4">桃の剪定は、年に3回の時期があります。</p>{table(["時期", "目的", "切り方"], [["12月上旬〜2月上旬", "木全体に日光を当てる", "勢いの強い木は間引き、弱い木は切り返しを中心にする"], ["6月", "実の色づきと、下の枝の充実", "木の内側の日当たりを良くする程度に切る。強く切らない"], ["9月", "日当たりを良くし、木の勢いを落ち着かせる", "真上に強く伸びた不要な枝を抜く"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.pref.yamaguchi.lg.jp/uploaded/attachment/207359.pdf" className={A} target="_blank" rel="noopener noreferrer">山口県 令和7年度果樹栽培指導指針「もも」（PDF）</a>（2026年12月29日確認）。農家向けの指針から、庭の木にも当てはまる作業を当サイトで選びました。</p></>),
  basicsHeading: "剪定の前に確かめたい桃の性質",
  basicsIntro: <p>桃は、毎年の剪定が欠かせない果樹です。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "前の年に伸びた枝に実がつく", desc: "アイオワ州立大学は、桃は1年目の枝に実をつけるため、毎年新しい枝を出させる剪定が欠かせないと説明しています。" },
    { title: "多くの実を残せない", desc: "実の重みで枝が折れることがあります。剪定で枝を減らし、さらに実を間引きます。" },
    { title: "幹や枝が日焼けする", desc: "切りすぎて太い枝に直射日光が当たると傷みます。山口県の指針は、枝の配置で日陰を作るか、白い塗剤を塗る方法を挙げています。" },
    { title: "果樹園での寿命の目安は約15年", desc: "山口県の指針にある、農家が採算をとれる年数です。庭の木では、枯れ込みや実の減り方を見て植え替えを考えます。" },
  ],
  stepsHeading: "桃の木を冬に剪定する手順",
  stepsIntro: <p>葉が落ちて枝の形が見えるようになってから始めます。</p>,
  steps: [
    { title: "枯れた枝と傷んだ枝を切る", desc: "病気の跡がある枝も、早めに切り取ります。" },
    { title: "木の勢いを見る", desc: "長い枝が真上に多く出ている木は勢いが強く、短い枝ばかりの木は弱っています。" },
    { title: "勢いの強い木は、枝を付け根から間引く", desc: "山口県の指針は、勢いの強い木では間引きを中心にするとしています。込んだ枝を選んで抜きます。" },
    { title: "勢いの弱い木は、枝を途中で切り返す", desc: "新しい枝を出させて、木を若返らせます。" },
    { title: "木の下から見上げて、すき間を確かめる", desc: "内側と下の枝まで日が届く形になれば終わりです。" },
    { title: "切った枝と落ち葉を片付ける", desc: "山口県の指針は、落葉と切った枝を園の外に持ち出して処分するとしています。" },
  ],
  ngHeading: "桃の剪定で避けたいこと",
  ngs: [
    { title: "6月に強く切ること", desc: "日当たりを良くする程度にとどめます。勢いの弱い木では、切らずに枝を横へ誘引し、翌年の実をつける枝に使います。" },
    { title: "何年も切らずにおくこと", desc: "木の中に日光が入りにくくなり、実をつける新しい枝が減ります。" },
    { title: "幹を日にさらすこと", desc: "上の枝を一度に外すと、残った太い枝が日焼けします。大きく切る場合は何年かに分けます。" },
    { title: "切り口の病気を見落とすこと", desc: "細菌による枝の病斑は、見つけたら早めに切り取ります。病原菌の密度を下げるためです。" },
  ],
  proHeading: "実を残す数と、寒い地域での時期の違い",
  proParas: [
    <p key="0">剪定の後は、実の数を調整します。山口県の指針では、満開の15〜20日後頃に1回目の間引きを行い、短い枝は2〜3本に1個、中くらいの枝は1本に2〜3個、長い枝は1本に4〜5個を目安に残します。これは最終的な数の1.5倍ほどに当たります。満開の40〜45日後に2回目を行い、葉20〜30枚に1個まで減らします。木が弱っている場合は、さらに少なくします。</p>,
    <p key="1">冬の寒さが厳しい米国アイオワ州では、芽がふくらみ始める早春まで剪定を待つよう案内されています。切り口が早くふさがり、枝の病気が入りにくくなるためです（<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-peaches-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Peaches in Iowa」</a>）。山口県の指針とは気候が異なるため、寒さの厳しい地域では、地元の園芸相談の窓口で時期をご確認ください。</p>,
    <p key="2">主幹が枯れ、株元から芽が3本伸びたという相談に、新潟県都市緑花センターは、1本を残して先を軽く切り戻し、幹との角度が大きい枝を3本残して主な枝にするよう回答しています（<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=656" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「モモ」</a>）。株元にキノコが出て幹が傷んでいる木は、いずれ枯れるとも回答しています。倒れるおそれがあるため、業者にご相談ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.pref.yamaguchi.lg.jp/uploaded/attachment/207359.pdf" className={A} target="_blank" rel="noopener noreferrer">山口県 令和7年度果樹栽培指導指針「もも」（PDF）</a></li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=656" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「モモ」</a></li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/growing-peaches-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Peaches in Iowa」</a>（英語。米国アイオワ州の気候を前提とした解説）</li>
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（果樹・PDF）</a> 番号70〜72</li>
      </ul>
    </div>,
  ],
  ctaHeading: "桃の木の剪定を業者に相談する",
  ctaText: "木の高さ、植えてからの年数、実を収穫したいかどうかを伝えます。果樹の冬の剪定に対応しているかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "桃の剪定でよくある質問",
  faqs: [
    { q: "桃の剪定時期はいつですか？", a: "冬の剪定は12月上旬から2月上旬です。6月と9月に、日当たりを良くする軽い剪定を行います。" },
    { q: "ハナモモも同じ時期に切りますか？", a: "異なります。花を楽しむハナモモは、花が終わった後に切ります。" },
    { q: "桃の木は小さく保てますか？", a: "毎年の剪定で大きさを調整できます。一度に大きく切ると幹が日焼けすることがあるため、何年かに分けます。" },
    { q: "実は1本の枝にいくつ残しますか？", a: "1回目の間引きでは、長い枝で4〜5個、中くらいの枝で2〜3個、短い枝は2〜3本に1個が目安です。2回目で葉20〜30枚に1個まで減らします。" },
    { q: "桃の木の植え替えはいつですか？", a: "大和市の園芸相談は、秋に葉が落ちた後の休眠中が良いと回答しています。花が咲いている時期は避けます。" },
  ],
  related: [
    { href: "/anzu-sentei/", label: "杏（アンズ）の剪定", desc: "落葉期の切り方と7月の軽い整枝" },
    { href: "/prune-sentei/", label: "プルーンの剪定", desc: "短い枝の残し方と太い枝を切る位置" },
    { href: "/kuri-sentei/", label: "栗の剪定", desc: "12〜2月の切り方と高い木の下げ方" },
    { href: "/zakuro-sentei/", label: "ザクロの剪定", desc: "春先と花後の間引き方" },
    { href: "/hanamomo-sentei/", label: "ハナモモの剪定", desc: "花後に2〜3芽を残す切り方" },
    { href: "/plum-sodatekata/", label: "プラム（スモモ）の育て方", desc: "受粉の相手と剪定時期" },
    { href: "/ringo-sentei/", label: "りんごの剪定", desc: "切る枝の見分け方と若い木の仕立て方" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/ume-sentei/", label: "梅の剪定", desc: "11〜12月の落葉期が適期" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
