import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/yanagi-sentei/";
const A = "text-[#2D7F3E] underline";
const KUMA = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const HRO5 = "https://www.hro.or.jp/upload/3323/gairoju05.pdf";
const HRO2 = "https://www.hro.or.jp/upload/3320/gairoju02.pdf";
const SAIT = "https://www.pref.saitama.lg.jp/documents/4144/gairozyusenntei1.pdf";
const FUKU = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";
const HQZ = "https://www.hro.or.jp/forest/research/fri/database/qandaitiran/zousyoku.html";
const HQI = "https://www.hro.or.jp/forest/research/fri/database/qandaitiran/iji.html";

export const metadata: Metadata = {
  title: {
    absolute: "柳（シダレヤナギ）の剪定｜時期は12〜2月と6〜8月。枝垂れを残して枝を抜き、夏は透かして風を通す｜お庭のミカタ",
  },
  description:
    "シダレヤナギの剪定時期と切り方を、熊本市・北海道立総合研究機構・埼玉県・福岡県の資料をもとに整理しました。枝垂れの形を残す切り方、台風前の透かし剪定、ヤナギハムシやカミキリムシの対処、肥料の注意点もまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "柳の剪定",
    description:
      "熊本市のガイドラインは、シダレヤナギの剪定時期を6〜8月と12〜2月としています。夏は枝を透かして風の抵抗を減らします。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["12〜2月", "枯れ枝と不要な枝を抜き、骨格を整える", "熊本市：剪定時期。耐性の区分は「強」"],
  ["4〜5月", "葉の裏の卵と、群れている幼虫を枝ごと取る", "福岡県：ヤナギハムシは4月頃に葉裏へ産卵"],
  ["5月上旬〜7月上旬", "黄色い粉が付いた葉を見つけたら落ち葉も処分する", "福岡県：葉さび病が多い時期"],
  ["6〜8月", "混んだ枝を透かし、風の抵抗を減らす", "熊本市：剪定時期。道総研：夏の透かしが望ましい樹種"],
  ["9月下旬〜10月下旬", "葉さび病の再発を確認する", "福岡県：秋にも多い"],
];

const fact = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">時期</th>
          <th className="border px-2 py-2 text-left">作業</th>
          <th className="border px-2 py-2 text-left">根拠とした資料の内容</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">熊本市・福岡県・道総研の資料にある時期を、1年の順に当サイトで整理しました。害虫と病気の時期は福岡県の資料によるため、寒い地域では遅くなります。道総研は北海道立総合研究機構の略称です。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "yanagi-sentei",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "柳（シダレヤナギ）の剪定｜時期は12〜2月と6〜8月。枝垂れを残して枝を抜き、夏は透かして風を通す",
  breadcrumbLabel: "柳の剪定",
  tagChips: ["柳", "シダレヤナギ", "冬の剪定", "透かし剪定", "ヤナギハムシ"],
  ldHeadline: "柳（シダレヤナギ）の剪定｜時期は12〜2月と6〜8月。枝垂れを残して枝を抜き、夏は透かして風を通す",
  ldDescription: "シダレヤナギの剪定の時期と切り方、害虫と病気の対処を、公的な資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        柳の剪定は、葉が落ちている冬と、枝が混み合う夏の年2回が目安です。熊本市のガイドラインは、シダレヤナギの剪定時期を<Hl>6〜8月と12〜2月</Hl>としています（出典：<a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a>、2026年12月16日確認）。
      </p>
      <p>
        切り方で大切なのは、長く垂れる枝先を残すことです。北海道立総合研究機構の林業試験場は、<Hl>過度の剪定は本来の樹形を損ない、鑑賞価値がなくなる</Hl>としています（出典：<a href={HRO5} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場「北海道の街路樹」（PDF）</a>、2026年12月16日確認）。枝の途中で一律に切りそろえず、混んだ枝を付け根から抜きます。
      </p>
    </>
  ),
  conclusionTitle: "冬に骨格を整え、夏に混んだ枝を抜いて風を通します。垂れた枝は途中で切りそろえず、不要な枝を付け根から外します。伸びすぎる木のため、肥料は控えます。",
  conclusionBody: (
    <>
      <p className="mt-4">時期ごとの作業と、資料の内容をまとめました。</p>
      {fact}
    </>
  ),
  basicsHeading: "柳の剪定で確認しておきたい性質",
  basicsIntro: <p>ほかの庭木と異なる点を4つに分けて整理します。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "生長が早く、枝が伸びすぎやすい",
      desc: "熊本市の資料は、生長が早いため、肥料を与えると枝が伸びすぎて樹形を乱しやすいとしています。元気な木には肥料を与えず、剪定の手間を減らします。",
    },
    {
      title: "高さ8〜10mを見込む木",
      desc: "北海道の街路樹では、成長したときの目安の高さを8〜10mとしています。庭に植えたままにすると、脚立では届かない高さになります。",
    },
    {
      title: "枝の広がりは高さの7割が目安",
      desc: "埼玉県のマニュアルは、枝垂れ型のシダレヤナギの樹高に対する枝張りの比を0.7としています。高さ5mに保つ場合、枝の幅は3.5mほどが釣り合う計算です。",
    },
    {
      title: "強い風を受けやすい",
      desc: "熊本市の表では、風への強さは中程度です。北海道立総合研究機構は、夏に透かし剪定をしたほうがよい樹種の一つにヤナギ類を挙げています。",
    },
  ],
  stepsHeading: "柳を剪定する手順",
  stepsIntro: <p>冬の剪定を基本に、夏にも共通する順番で整理しました。</p>,
  steps: [
    {
      title: "離れた位置から形を見る",
      desc: "全体の輪郭と、垂れ方が偏っている場所を確かめます。残したい枝に目印を付けると、切りすぎを防げます。",
    },
    {
      title: "枯れ枝と折れた枝を外す",
      desc: "風で落ちやすい枝から先に切ります。虫が入った穴や木くずがある枝も、このときに確認します。",
    },
    {
      title: "上や内側へ向かう枝を付け根から抜く",
      desc: "枝垂れの流れに逆らう枝と、幹に向かう枝を選びます。途中で切ると、切り口の近くから細い枝が集まって出やすくなります。",
    },
    {
      title: "重なって垂れる枝を間引く",
      desc: "同じ方向へ垂れる枝が重なる場所は、古い枝か弱い枝を抜いて間隔を空けます。",
    },
    {
      title: "地面や通路に届く枝先だけを整える",
      desc: "歩く人の顔や車に当たる枝は、長さをそろえずに少しずつ変えて切ると、自然な姿が残ります。",
    },
    {
      title: "太い切り口を保護する",
      desc: "北海道立総合研究機構の林業試験場は、比較的太い枝を切った場合は、切り口に殺菌剤や癒合剤を塗るとしています。",
    },
  ],
  ngHeading: "柳の剪定で避けたいこと",
  ngs: [
    {
      title: "垂れた枝を横一線に切りそろえることは避けます",
      desc: "柳の特徴である枝先の流れが失われます。通路の上だけを短くし、ほかの枝は残します。",
    },
    {
      title: "夏に葉のほとんどを落とすことは避けます",
      desc: "夏の作業は、混んだ枝を抜く程度にとどめます。切り口から菌が入って腐朽が広がることがあるため、過度の剪定は避けるとされています。",
    },
    {
      title: "幹の穴と木くずをそのままにすることは避けます",
      desc: "福岡県の資料は、ヤナギを加害する虫としてゴマダラカミキリ、クワカミキリ、シロスジカミキリを挙げています。幼虫が材の中を食べ進むため、枝が折れる原因になります。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      高さが5mを超える柳や、道路・水路に枝が出ている柳は、業者への依頼を検討してください。幹に大きな穴がある場合は、剪定より先に倒れる危険の有無を見てもらいます。北海道立総合研究機構のマニュアルは、剪定の切り口から菌類が侵入することがあると注意しています（出典：<a href={HRO2} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構「みどり豊かな街路樹の造成マニュアル」（PDF）</a>、2026年12月16日確認）。枝張りの目安は埼玉県の資料によります（出典：<a href={SAIT} className={A} target="_blank" rel="noopener noreferrer">埼玉県 街路樹剪定マニュアル（PDF）</a>、2026年12月16日確認）。
    </p>,
    <p key="2">
      葉を食べる虫と病気は、福岡県の資料に時期と対処が記載されています（出典：<a href={FUKU} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a>、2026年12月16日確認）。切り口の薬剤については林業試験場のQ&amp;A（出典：<a href={HQI} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのQ&amp;A（緑化樹・維持管理）</a>、2026年12月16日確認）をご覧ください。台風前の備えは<Link href="/taifu-niwaki-taisaku/" className={A}>台風前の庭木対策</Link>、幹の木くずは<Link href="/niwaki-kikuzu-ana/" className={A}>庭木の幹の木くずと穴</Link>に整理しています。ヤナギ類の増やし方も同じ試験場のQ&amp;Aに記載があります（出典：<a href={HQZ} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのQ&amp;A（緑化樹・増殖）</a>、2026年12月16日確認）。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a></li>
        <li><a href={HRO5} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場「北海道の街路樹」（PDF）</a></li>
        <li><a href={HRO2} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構「みどり豊かな街路樹の造成マニュアル」（PDF）</a></li>
        <li><a href={SAIT} className={A} target="_blank" rel="noopener noreferrer">埼玉県 街路樹剪定マニュアル（PDF）</a></li>
        <li><a href={FUKU} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a></li>
        <li><a href={HQZ} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのQ&amp;A（緑化樹・増殖）</a></li>
        <li><a href={HQI} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのQ&amp;A（緑化樹・維持管理）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "高くなった柳の剪定を業者に相談する",
  ctaText: "枝垂れの形を残しながら高さを抑える剪定は、樹形の希望を伝えて複数の業者を比較すると依頼しやすくなります。",
  faqHeading: "柳の剪定でよくある質問",
  faqs: [
    {
      q: "柳の剪定は年に何回必要ですか？",
      a: "熊本市の資料では6〜8月と12〜2月の2つの時期が示されています。冬に形を整え、夏は混み具合を見て枝を透かします。",
    },
    {
      q: "柳を小さく保つことはできますか？",
      a: "剪定に耐える力は強い区分のため、毎年続ければ大きさを抑えられます。幹を途中で切って一度に低くすると枝垂れの形が崩れるため、数年かけて進めます。",
    },
    {
      q: "柳の葉が網目のように食べられています。",
      a: "ヤナギハムシの可能性があります。福岡県の資料では、幼虫は初めのうち集団で葉を網目状に食べるとされています。群れているうちに枝ごと取り除きます。",
    },
    {
      q: "柳の葉の裏に黄色い粉が付いています。",
      a: "葉さび病の症状に合います。病原菌は落ち葉の中で冬を越すため、枯れ枝と落ち葉を集めて処分します。",
    },
    {
      q: "切った柳の枝で増やせますか？",
      a: "北海道立総合研究機構は、河畔に生育するヤナギ類のほとんどは挿し木で増やせるとし、ネコヤナギなど9種を挙げています。ケショウヤナギ、オオバヤナギ、エゾノバッコヤナギは挿し木が難しいとしています。シダレヤナギはこの回答の一覧に含まれていません。",
    },
  ],
  related: [
    { href: "/hakuronishiki-sentei/", label: "ハクロニシキの剪定", desc: "冬の終わりの切り戻しと、春の葉色" },
    { href: "/sangomizuki-sodatekata/", label: "サンゴミズキの育て方", desc: "古い幹を毎年数本切って赤い枝を保つ" },
    { href: "/taifu-niwaki-taisaku/", label: "台風前の庭木対策", desc: "枝を透かして備える方法" },
    { href: "/niwaki-kikuzu-ana/", label: "庭木の幹の木くずと穴", desc: "カミキリムシなどの見分け方" },
    { href: "/takagi-sentei-kiken/", label: "高い木の剪定の危険", desc: "自分で切れる高さの目安" },
    { href: "/icho-sentei/", label: "イチョウの剪定", desc: "大きくなる落葉樹の管理" },
    { href: "/yurinoki-sentei/", label: "ユリノキの剪定", desc: "早く育つ高木の枝の抜き方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
