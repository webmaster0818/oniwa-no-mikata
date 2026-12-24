import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/niwaki-uetsuke/";
const A = "text-[#2D7F3E] underline";
const UEKATA = "https://www.bgtym.org/fgbank/assets/file/techology/green_p1-p52.pdf";
const GOYOMI = "https://www.bgtym.org/fgbank/assets/file/techology/green_p173-p216.pdf";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";

export const metadata: Metadata = {
  title: { absolute: "庭木の植え付け｜時期は樹種で変わる。月別の適期表と、水ぎめ・土ぎめの植え方｜お庭のミカタ" },
  description: "庭木の植え付け時期を月別・樹種別の表で示し、植え穴の大きさ、表土と心土の分け方、水ぎめ法と土ぎめ法の使い分け、水鉢と支柱の手順を、花と緑の銀行「とやま緑づくり」と熊本市の資料をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "庭木の植え付け",
    description: "庭木の植え付け時期は、落葉樹が秋から春、常緑広葉樹が4〜5月と9月を中心とします。月別の樹種と植え方を整理しました。",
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
  slug: "niwaki-uetsuke",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "庭木の植え付け｜月別の適期表と、水ぎめ・土ぎめによる植え方の手順",
  breadcrumbLabel: "庭木の植え付け",
  tagChips: ["庭木", "植え付け", "植え穴", "水ぎめ", "支柱"],
  ldHeadline: "庭木の植え付け｜月別の適期表と、水ぎめ・土ぎめによる植え方の手順",
  ldDescription: "庭木の植え付け時期は、落葉樹が秋から春、常緑広葉樹が4〜5月と9月を中心とします。月別の樹種と植え方を整理しました。",
  lead: (<>
    <p className="mb-4">庭木の植え付け時期は、<Hl>落葉樹が秋から早春、常緑広葉樹が4〜5月と9月</Hl>を中心に考えます。富山県の財団法人 花と緑の銀行が発行した「とやま緑づくり」の手入暦では、6月に落葉樹の植え付けは行わず、11月に常緑樹の植え付けは行わないとしています（出典：<a href={GOYOMI} className={A} target="_blank" rel="noopener noreferrer">とやま緑づくり 207〜212ページ</a>、2026年12月23日確認）。</p>
    <p className="mb-4">植え穴は、<Hl>根鉢の約1.5倍の余裕</Hl>をもつ大きさに掘ります。同書は「深植えが一番悪い」とし、元の地面より少し高く植えるよう説明しています（出典：<a href={UEKATA} className={A} target="_blank" rel="noopener noreferrer">とやま緑づくり 27〜30ページ</a>、2026年12月23日確認）。</p>
  </>),
  conclusionTitle: "植える木が落葉樹か常緑樹かを確かめ、月別の表で時期を選びます。",
  conclusionBody: (<><p className="mt-4">「とやま緑づくり」の手入暦から、植え付け・移植の欄を抜き出しました。</p><>{table(["月", "植え付け・移植の記載がある主な樹種"], [["4月", "コウヤマキなどの針葉樹、シイ・ナンテン・イヌツゲ・モチノキ・モッコクなどの常緑樹、カキ・サルスベリ・アジサイ・サクラなどの落葉樹"], ["5月", "アオキ・カシ類・カナメモチ・ツツジ類・ツバキ・サザンカ・モチノキ・モッコク"], ["6月", "落葉樹は行わない。常緑樹も一般に適期ではないが、ヤシ類・サツキ・シイなどの一部は可能"], ["7月", "記載なし"], ["8月", "ツバキ・サザンカ・モチノキ・モッコク・カシ類の移植"], ["9月", "シイノキ・カシ類・ツバキなどの常緑樹、イヌマキなどの針葉樹、ボケ・ボタン・アメリカハナミズキ"], ["10月", "針葉樹全般、ウメモドキ・マユミ・ニシキギ・ボタン・シャクヤク"], ["11月", "針葉樹全般、ウメ・カエデ・コブシ・ムクゲ・フヨウなどの落葉樹。常緑樹は行わない"], ["12月", "スギ・ヒバ類・マツ、コブシ・ガクアジサイ・ニシキギ・イチョウ、アオキ"], ["1月", "雪がなければ、マツ類・カエデ類・サクラ類・ハナミズキ・バラなど"], ["2月", "マツ類などの針葉樹、落葉性の庭木"], ["3月", "落葉樹、針葉樹、タケ・ササ類"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={GOYOMI} className={A} target="_blank" rel="noopener noreferrer">とやま緑づくり 207〜212ページ 庭と庭木のおもな手入暦</a>（2026年12月23日確認）。富山県の暦のため、暖地・寒冷地では時期がずれることがあります。</p></></>),
  basicsHeading: "植え付けの前に準備すること",
  basicsIntro: (<><p>植え穴は、植える木と場所が決まっていれば5〜7日前に準備します（とやま緑づくり）。当日に掘り始めるより、土の状態を確かめる余裕ができます。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "根鉢より広い範囲を耕す", desc: "根鉢より深く掘り返し、2〜3倍の広さを耕して通気性と保水性を高めます。" },
    { title: "表土と心土を分けて置く", desc: "上の層の表土は肥料分が多く、深い心土は少なくなります。新しい根が伸びる周囲に表土を戻せるよう、分けておきます。" },
    { title: "水はけの悪い粘土質では浅く植える", desc: "小さく掘ると、雨の多いときに穴へ水がたまります。周囲を広く耕し、浅めに盛り土をして植えます。" },
    { title: "元肥を心土に混ぜる", desc: "堆肥・腐葉土・油粕・骨粉などを心土に混ぜて埋め戻します。高さ2m前後の苗木で、堆肥はバケツ2杯程度が目安です。" },
  ],
  stepsHeading: "水ぎめ法で庭木を植える手順",
  stepsIntro: <p>水を注ぎながら、根の周りに土をなじませる方法です。</p>,
  steps: [
    { title: "根を整える", desc: "枯れた根や傷んだ根先を切り戻します。根が乾いている苗は30分ほど水に浸し、鉢植えの苗は鉢まわりの細根をほぐします。" },
    { title: "穴の中央を高くして据える", desc: "底の中央に土を盛り、根鉢を置きます。土は後から沈むため、元の地面より少し高い位置に合わせます。" },
    { title: "土を半分ほど入れて水を注ぐ", desc: "穴の深さの1/2〜2/3まで土を入れて水を注ぎ、直径3cmほどの棒で根鉢の周りをよく突きます。" },
    { title: "土と水を繰り返して埋める", desc: "水が引いたら細かい土を足し、地表まで同じ作業を続けます。根鉢の上は避けて軽く踏みます。" },
    { title: "水鉢を作る", desc: "根鉢の外周に沿って円形に土を盛るか浅い溝を掘り、水がしみ込みやすくします。根づくまでの1年間は残します。" },
    { title: "支柱を立てる", desc: "風で揺れると新しい根が切れるため、支柱で固定します。幹と支柱の間には杉皮などを挟みます。" },
  ],
  ngHeading: "庭木の植え付けで避けたいこと",
  ngs: [
    { title: "深く植えること", desc: "植えた直後は浅く見えても、土が沈むと深植えになります。盛り土の状態で仕上げます。" },
    { title: "水を嫌う木に水ぎめ法を使うこと", desc: "ナンテン・マツ類・ジンチョウゲなどは、水を使わず土を2〜3回に分けて棒で突き込む「土ぎめ法」で植えます。" },
    { title: "支柱を付けたままにすること", desc: "熊本市のガイドラインは、結束のゆるみが2〜3年程度で生じることが多いため状態を確認し、根が十分に張った後は支柱が不要になるとしています。" },
  ],
  proHeading: "植えた後の水やりと、業者に任せる目安",
  proParas: [
    <p key="0">「とやま緑づくり」の手入暦は、7月の庭木への水やりは一般に必要ないものの、その年の春に植えた木には7〜8月に水を与えるとしています。水やりの考え方は<Link href="/niwaki-mizuyari/" className={A}>庭木の水やりの基本</Link>で解説しています。</p>,
    <p key="1">熊本市のガイドラインは、支柱が幹に食い込んで傷をつけていないかの確認も求めています（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン</a> 支柱の調査の項、2026年12月23日確認）。すでに庭にある木を掘り上げて動かす場合は、根回しなどの準備が必要です。<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植の基礎知識</Link>をご確認ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={UEKATA} className={A} target="_blank" rel="noopener noreferrer">財団法人 花と緑の銀行「とやま緑づくり」（平成3年3月）27〜30ページ 植え方</a></li>
        <li><a href={GOYOMI} className={A} target="_blank" rel="noopener noreferrer">同書 207〜212ページ 庭と庭木のおもな手入暦</a></li>
        <li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 都市建設局 みどり公園課「公共施設樹木の維持管理ガイドライン」（令和5年8月）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きな庭木の植え付けを業者に相談する",
  ctaText: "根鉢が重い木や、重機が入る場所の確認が必要な木は、樹種・樹高・植える位置を伝え、土の入れ替えと支柱を含む見積もりを比較してご検討ください。",
  faqHeading: "庭木の植え付けでよくある質問",
  faqs: [
    { q: "庭木の植え付けに適した時期はいつですか？", a: "樹種によって異なります。「とやま緑づくり」の手入暦では、落葉樹は10月から翌年4月、常緑広葉樹は4〜5月と9月の記載が中心です。" },
    { q: "植え穴はどのくらいの大きさに掘りますか？", a: "直径・深さとも、根鉢または根張りの約1.5倍の余裕をもつ大きさが目安です。周囲の土は、さらに2〜3倍の広さで耕します。" },
    { q: "水ぎめと土ぎめはどう使い分けますか？", a: "ナンテン・マツ類・ジンチョウゲなどは、水を使わない土ぎめ法で植えます。それ以外の木は、水を注ぎながら土をなじませる水ぎめ法が目安です。" },
    { q: "庭木を植えた後の水やりはいつまで必要ですか？", a: "「とやま緑づくり」は、水を集める水鉢を、根づくまでの1年間は残すとしています。植えた年の夏は、土の乾き方を見て水を与えます。" },
  ],
  related: [
    { href: "/nemawashi-yarikata/", label: "根回しのやり方", desc: "時期と環状はく皮の手順" },
    { href: "/bara-uekata/", label: "バラの植え方", desc: "庭に植える時期と土の準備" },
    { href: "/niwaki-ishoku/", label: "庭木の植え替え・移植の基礎知識", desc: "庭にある木を動かす場合" },
    { href: "/niwaki-mizuyari/", label: "庭木の水やりの基本", desc: "植えた後の水の与え方" },
    { href: "/shokusai-haichi-keikaku/", label: "植栽の配置計画の立て方", desc: "植える場所を決める順番" },
    { href: "/hachiue-jiue-uekae/", label: "鉢植えから地植えへの植え替え", desc: "庭に下ろす前の確認事項" },
    { href: "/kinenju-osusume/", label: "記念樹のおすすめ", desc: "庭で管理しやすい樹種" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
