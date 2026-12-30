import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/haskap-sodatekata/";
const A = "text-[#2D7F3E] underline";
const H1 = "https://www.hro.or.jp/upload/19495/0805.pdf";
const H2 = "https://www.hro.or.jp/forest/research/fri/database/qandaitiran/iji.html";
const H3 = "https://www.hro.or.jp/upload/3874/kiho86-5.pdf";
const S1 = "https://www.pref.saitama.lg.jp/documents/21113/381386.pdf";
const T1 = "https://www.city.tomakomai.hokkaido.jp/files/00002600/00002693/20230830113645.pdf";

export const metadata: Metadata = {
  title: { absolute: "ハスカップの育て方｜1株だけでは実がつきにくい。2〜3系統を混ぜて日当たりのよい肥沃な土へ｜お庭のミカタ" },
  description: "ハスカップの育て方を、道総研（北海道立総合研究機構）と埼玉県の資料で解説します。自分の花粉で実がつく割合、植える間隔、増やし方、暖地で育てる品種の例を数字で示します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ハスカップの育て方",
    description: "ハスカップは自分の花粉だけでは実がつきにくく、道総研は2〜3系統を混ぜて植えるとしています。",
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
  slug: "haskap-sodatekata",
  published: "2026-12-17",
  updatedLabel: "2026年12月17日",
  h1: "ハスカップの育て方｜自分の花粉では実がつきにくいため、2〜3系統を混ぜて日当たりのよい場所へ",
  breadcrumbLabel: "ハスカップの育て方",
  tagChips: ["ハスカップ", "クロミノウグイスカグラ", "家庭果樹", "受粉", "挿し木"],
  ldHeadline: "ハスカップの育て方｜自分の花粉では実がつきにくいため、2〜3系統を混ぜて日当たりのよい場所へ",
  ldDescription: "ハスカップは自分の花粉だけでは実がつきにくく、道総研は2〜3系統を混ぜて植えるとしています。",
  lead: (<>
    <p className="mb-4">ハスカップ（和名クロミノウグイスカグラ）は、<Hl>1株だけでは実がつきにくい</Hl>果樹です。道総研 中央農業試験場の調査では、自分の花粉で実がついた割合は在来の系統で10.9〜12.8%、多収の「HC1」でも28.0%でした。試験場は、<Hl>受粉の相性がよい2〜3系統を混ぜて植える</Hl>としています（出典：<a href={H1} className={A} target="_blank" rel="noopener noreferrer">道総研 中央農業試験場 ハスカップ優良品種候補「HC1」</a>、2026年12月17日確認）。</p>
    <p className="mb-4">植える場所は、<Hl>日当たりがよく肥沃な土</Hl>です。道総研 林業試験場は、ハスカップは寒さに大変強く、こうした土に植えると実のつき方がよくなると回答しています（出典：<a href={H2} className={A} target="_blank" rel="noopener noreferrer">森とみどりのＱ＆Ａ（緑化樹・維持管理）Q9</a>、2026年12月17日確認）。</p>
  </>),
  conclusionTitle: "系統の異なる苗を2〜3株そろえ、日当たりのよい肥沃な場所に間隔をあけて植えます。HC1の収量は、挿し木の苗で3〜4年生以降に大きく増えました。",
  conclusionBody: (<><p className="mt-4">道総研 中央農業試験場が、成株（昭和63年に定植後21年生）で調べた系統ごとの違いです。</p><>{table(["系統", "自分の花粉で実がついた割合", "1株の収量", "1果の重さ"], [["HC1", "28.0%", "1,710g", "1.1g"], ["在来1号", "12.8%", "980g", "1.1g"], ["在来3号", "10.9%", "1,088g", "0.8g"], ["在来4号", "11.8%", "869g", "0.7g"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={H1} className={A} target="_blank" rel="noopener noreferrer">道総研 中央農業試験場 ハスカップ優良品種候補「HC1」（PDF）</a>（2026年12月17日確認）。収量は昭和56〜63年の平均です。試験場の栽培記録であり、庭の条件で収量は変わります。</p></></>),
  basicsHeading: "ハスカップの性質",
  basicsIntro: (<p>北海道立林業試験場の資料と、道総研 中央農業試験場の調査から整理しました。</p>),
  basicsLabel: "性質",
  basics: [
    { title: "高さ1〜2mの低木", desc: "北海道のほぼ全域に自生します。花は5〜6月で淡い黄色、実は6〜7月に黒紫色に熟し、直径12〜15mmです。" },
    { title: "寒さに大変強い", desc: "道総研 林業試験場は、北海道の各地、全国の各地で栽培できると回答しています。" },
    { title: "株が横に広がる", desc: "HC1は枝が開いて広がる樹姿です。試験場は、株の間隔をやや広めに取るとしています。" },
    { title: "実は日持ちしにくい", desc: "HC1は収量が多い一方、実の日持ちはよくないとされています。ジャムなどの加工に向くと評価されています。" },
  ],
  stepsHeading: "植え付けから収穫までの手順",
  stepsIntro: <p>道総研の資料と埼玉県の資料をもとに、作業の順に並べました。</p>,
  steps: [
    { title: "系統の異なる苗を2〜3株用意する", desc: "同じ株から挿し木で増やした苗だけでは、受粉の相手になりません。販売時の品種名や系統名を確かめます。" },
    { title: "株の間隔を1.2〜1.5m取る", desc: "道総研 中央農業試験場は、列の間2.5m×株の間1.2〜1.5m程度で植えるとしています。庭でも株の広がりを見込んで間隔を取ります。" },
    { title: "植える前に堆肥を入れる", desc: "北海道立林業試験場の小果樹見本園では、植え付け前に1㎡当たり5kg程度の完熟堆肥を土にすき込んでいます。" },
    { title: "株の周りの雑草を抜く", desc: "同じ見本園では、5月下旬以降に年4回程度の除草が必要としています。根元から出る芽の整理も含みます。" },
    { title: "落葉後に伸びすぎた枝を切り詰める", desc: "同じ見本園では、落葉後に翌年実をつける新しい枝を数本ずつ残し、伸びすぎた枝を1〜1.2m位に切り詰めています。" },
  ],
  ngHeading: "ハスカップの栽培で避けたいこと",
  ngs: [
    { title: "1株だけ植えて収穫を待つことは避けます", desc: "自分の花粉で実がつく割合は、最も高いHC1でも28.0%でした。" },
    { title: "日陰ややせた土に植えることは避けます", desc: "道総研 林業試験場は、日当たりがよく肥沃な土で実のつき方がよくなるとしています。" },
    { title: "古い株をそのまま残し続けることは避けます", desc: "苫小牧市のハスカップバンクは、40〜50年前に植えられた株の多くが大きくなり過ぎ、傷んでいたため、更新と挿し木での増殖を始めました。" },
  ],
  proHeading: "挿し木での増やし方と、暖かい地域で育てる場合",
  proParas: [
    <p key="0">埼玉県の資料では、ハスカップの増やし方は<Hl>緑枝挿し</Hl>が最も効果的で、5月下旬に挿すと2か月後に90%以上の木で根が出ました（発根を促す薬剤は使っていません）。耐暑性の高い品種「スイベル」は秩父地域でも順調に育って実をつけ、4月上旬から花が咲き、5月下旬に収穫できたとしています（出典：<a href={S1} className={A} target="_blank" rel="noopener noreferrer">埼玉県 埼玉県の中山間地域でも栽培可能なハスカップ「スイベル」の増殖法</a>、2026年12月17日確認）。</p>,
    <p key="1">一方、苫小牧市のハスカップバンクは、寒冷で雪の少ない気候では、一般に広く使われている増殖方法をそのまま行うとうまくいかない場合が多いとして、道総研 林業試験場の助言で地域の気候に合った方法を確立しています（出典：<a href={T1} className={A} target="_blank" rel="noopener noreferrer">苫小牧市 ハスカップバンクの取組</a>、2026年12月17日確認）。住んでいる地域の気候に合う品種と時期を、購入先や地域の公的な園芸相談で確かめてください。挿し木の基本は<Link href="/sashiki-yarikata/" className={A}>挿し木のやり方</Link>で解説しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月17日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href={H1} className={A} target="_blank" rel="noopener noreferrer">道総研 中央農業試験場 ハスカップ優良品種候補「HC1」（PDF）</a></li>
<li><a href={H2} className={A} target="_blank" rel="noopener noreferrer">道総研 林業試験場 森とみどりのＱ＆Ａ（緑化樹・維持管理）</a></li>
<li><a href={H3} className={A} target="_blank" rel="noopener noreferrer">北海道立林業試験場 光珠内季報「道内に自生する小果樹類の栽培と管理」（PDF）</a></li>
<li><a href={S1} className={A} target="_blank" rel="noopener noreferrer">埼玉県 埼玉県の中山間地域でも栽培可能なハスカップ「スイベル」の増殖法（PDF）</a></li>
<li><a href={T1} className={A} target="_blank" rel="noopener noreferrer">苫小牧市 ハスカップバンクの取組（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭の果樹の植え替えや剪定を業者に相談する",
  ctaText: "株が大きくなり過ぎた場合や植え替えが必要な場合は、株の大きさと周囲の写真を用意し、作業内容ごとの見積もりを比較してご検討ください。",
  faqHeading: "ハスカップの育て方でよくある質問",
  faqs: [
    { q: "ハスカップは1本でも実がなりますか？", a: "なりますが、少なくなります。道総研の調査では、自分の花粉で実がついた割合は10.9〜28.0%でした。2〜3系統を混ぜて植えるとされています。" },
    { q: "ハスカップは暖かい地域でも育てられますか？", a: "埼玉県の資料では、耐暑性の高い品種「スイベル」が秩父地域で順調に育って実をつけています。品種を選んで育てます。" },
    { q: "ハスカップの挿し木はいつ行いますか？", a: "埼玉県の資料では、5月下旬の緑枝挿しで、2か月後に90%以上の木で根が出ています。" },
    { q: "ハスカップの実はいつ熟しますか？", a: "北海道立林業試験場の資料では6〜7月です。HC1の収穫は6月末〜7月上旬に始まります。埼玉県のスイベルは5月下旬に収穫できています。" },
  ],
  related: [
    { href: "/aronia-sodatekata/", label: "アロニアの育て方", desc: "1本でも実がなる低木の植え場所と枝の更新" },
    { href: "/cranberry-sodatekata/", label: "クランベリーの育て方", desc: "酸性の湿った土と、夏の暑さ・根の傷みへの備え" },
    { href: "/elderflower-sodatekata/", label: "エルダーフラワーの育て方", desc: "植える場所・剪定・毒性の注意" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/raspberry-sodatekata/", label: "ラズベリーの育て方", desc: "収穫期で変わる冬の切り方" },
    { href: "/sarunashi-sodatekata/", label: "サルナシ（コクワ）の育て方", desc: "実がつくまでの年数" },
    { href: "/hamanasu-sodatekata/", label: "ハマナスの育て方", desc: "北海道に自生する低木" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "時期と用土" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
