import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/hamanasu-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ハマナスの育て方｜植え付けは葉が開く前の春。肥料は根に触れさせず、株元を覆う｜お庭のミカタ" },
  description: "ハマナスの植え付け・移植の時期、肥料とマルチングの方法、挿し木、葉の裏に出るさび病の見分け方を、道総研 林業試験場と新潟県都市緑花センターの回答をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ハマナスの育て方",
    description: "ハマナスは、葉が開く前の春に植え付けます。海辺では地元産の苗が向きます。",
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
  slug: "hamanasu-sodatekata",
  published: "2026-12-17",
  updatedLabel: "2026年12月17日",
  h1: "ハマナスの育て方｜植え付けと移植は春の芽出し前、剪定は2月下旬から",
  breadcrumbLabel: "ハマナスの育て方",
  tagChips: ["ハマナス", "バラ科", "海岸の植栽", "さび病", "落葉低木"],
  ldHeadline: "ハマナスの育て方｜植え付けと移植は春の芽出し前、剪定は2月下旬から",
  ldDescription: "ハマナスは、葉が開く前の春に植え付けます。海辺では地元産の苗が向きます。",
  lead: (<>
    <p className="mb-4">ハマナスの植え付けは、<Hl>葉が開く前の春</Hl>に行います。葉が出てから植えると、根が水を吸えないうちに葉から水分が失われ、乾燥の害を受けやすくなるためです（出典：<a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/iji.html" className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのＱ＆Ａ</a>、2026年12月17日確認）。</p>
    <p className="mb-4">花が咲くまでの手入れは多くありません。ただし、地下茎が長く伸び、離れた場所から新しい幹が出ます。<Hl>広がってもよい範囲を決めてから植える</Hl>と、後の管理が楽になります。伸びすぎた株は、2月下旬に切り詰められます（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=514" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A ハマナス</a>、2026年12月17日確認）。</p>
  </>),
  conclusionTitle: "植え付け・移植・植え替えは、どれも春の早い時期にそろえます。暑くなる時期に根を動かすことは避けます。",
  conclusionBody: (<><p className="mt-4">作業ごとの時期と注意点は次のとおりです。</p><>{table(["作業", "時期", "注意点"], [["植え付け", "春、葉が開く前", "植え穴を大きく掘り、肥料と根の間に土を入れる"], ["移植", "春、芽が出る前", "葉が少し開いた頃でも可能。大きな株は幹を途中で切ってから動かす"], ["挿し木苗の植え替え", "雪解け後", "暑くなる時期は、苗が弱りやすい"], ["剪定", "2月下旬", "株全体を切り詰められる"], ["種の採取", "9月上旬以降", "熟した実から取る"]])}<p className="text-xs mt-2 text-gray-600">出典：道総研 林業試験場 森とみどりのＱ＆Ａ（維持管理・増殖）、新潟県都市緑花センター 植物Q&A（2026年12月17日確認）。時期は北海道と新潟県の機関の回答です。暖かい地域では芽の動きに合わせて早めます。</p></></>),
  basicsHeading: "葉や株に異常が出たときの見分け方",
  basicsIntro: (<><p>ハマナスには、葉にオレンジ色の粉が出る病気が2つあります。枯れる心配が小さいものと、株ごと抜き取るものに分かれるため、葉の裏だけでなく枝の伸び方も見ます。</p><>{table(["症状", "疑われる原因", "対応"], [["葉の裏にオレンジ色の粉。秋にチョコレート色の粉へ変わる", "さび病", "枝や株が枯れることはない。落ち葉を集めて処分し、翌年の発生を減らす"], ["開いたばかりの葉に橙黄色の斑点と青臭いにおい。枝が密になり、葉の色が薄い", "ハマナスてんぐ巣病", "回復は見込めない。見つけ次第、株を抜き取る"], ["枝葉が黒くすすけている", "すす病", "アブラムシやカイガラムシを防除する"], ["新しい葉が小さく縁から黒くなり、幹が数年かけて枯れる", "ウイルス病または薬害の可能性", "農薬の使用歴を調べる。株全体に出ていれば掘り取る"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/byogai.html" className={A} target="_blank" rel="noopener noreferrer">森とみどりのＱ＆Ａ（病害）</a>（2026年12月17日確認）。最後の行は、港の緑地で見られた1例への回答です。</p></></>),
  basicsLabel: "性質",
  basics: [
    { title: "海辺に自生するバラの仲間", desc: "海岸の緑化にも使われるバラ科の低木です。庭では、広がる性質を前提に場所を決めます。" },
    { title: "苗の産地で塩風への強さが違う", desc: "塩風の当たる場所では、地元産の苗が勧められています。園芸品種は塩風に弱く、枯れた例があります。" },
    { title: "地下茎で広がる", desc: "地下茎の先に新しい幹が出ます。通路や隣地の近くでは、伸びてきた幹を早めに確認します。" },
    { title: "植えた直後は草に負けやすい", desc: "根付いた後は草に負けにくくなりますが、勢いのつかない苗は周りの草に覆われます。" },
  ],
  stepsHeading: "ハマナスを植える手順",
  stepsIntro: <p>ポット苗を春に植える場合の流れです。</p>,
  steps: [
    { title: "根の張った苗を選ぶ", desc: "ポットを外し、根が中でしっかり張っているかを確かめます。園芸店では、外してよいか店員に確認します。" },
    { title: "根鉢より大きな穴を掘る", desc: "肥料を入れる深さを見込み、広めに掘ります。" },
    { title: "肥料の上に土を戻す", desc: "肥料を穴の底に入れ、周りの土をかぶせます。苗の根が肥料に直接触れないようにします。" },
    { title: "苗を置いて土を入れ、水を与える", desc: "根の周りに隙間を残さないようにします。" },
    { title: "株元をわらなどで覆う", desc: "草と乾燥を抑えます。風の強い海岸では、土が飛ぶことを防ぐ役割もあります。" },
  ],
  ngHeading: "ハマナスの手入れで避けたいこと",
  ngs: [
    { title: "周りの草に除草剤を使うことは避けます", desc: "ハマナスだけを残して草を枯らす除草剤はないと回答されています。地下茎が伸びているため、少し離れた場所でも使用を控え、草は手で抜きます。" },
    { title: "夏の植え替えは避けます", desc: "葉から水分が失われ、苗が弱ります。翌年の春まで待ちます。" },
    { title: "病気の落ち葉を株元に残すことは避けます", desc: "さび病は、チョコレート色の粉がついた葉から翌年に広がります。秋のうちに集めます。" },
  ],
  proHeading: "挿し木と、処分したいときの考え方",
  proParas: [
    <p key="0">挿し木には、古過ぎない部分の枝を使い、鹿沼土に挿して水を切らさないようにします。長めに切った枝をいくつかに分け、位置の違う枝を試す方法が示されています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=514" className={A} target="_blank" rel="noopener noreferrer">植物Q&A ハマナス</a>、2026年12月17日確認）。用土と水の管理は<Link href="/sashiki-yarikata/" className={A}>挿し木のやり方</Link>で確認できます。</p>,
    <p key="1">手入れが難しくなった株は、幹を切っただけでは地下茎から芽が出る可能性があります。広がった範囲を確かめ、根と地下茎を掘り取るか、業者に依頼します。除草剤で枯らす場合は、ラベルの適用場所と使用方法を守り、周りの植物にかからないようにします。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月17日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/iji.html" className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのＱ＆Ａ（緑化樹・維持管理）</a></li>
<li><a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/zousyoku.html" className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのＱ＆Ａ（緑化樹・増殖）</a></li>
<li><a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/byogai.html" className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのＱ＆Ａ（病虫獣害・病害）</a></li>
<li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=514" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A ハマナス</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "広がった低木の掘り取りを業者に相談する",
  ctaText: "とげのある株の掘り取りは、地下茎の範囲で作業量が変わります。広がりの分かる写真を用意し、処分費を含む見積もりを比較してご検討ください。",
  faqHeading: "ハマナスの育て方でよくある質問",
  faqs: [
    { q: "ハマナスの植え付け時期はいつですか？", a: "春、葉が開く前です。葉が出た後は、乾燥の害を受けやすくなります。" },
    { q: "ハマナスの剪定はいつ行いますか？", a: "2月下旬の相談に対し、その季節に切り詰めてよいと回答されています。芽が動く前に終えます。" },
    { q: "ハマナスの葉の裏にオレンジ色の粉があります。", a: "さび病が疑われます。枝や株を枯らすことはないとされていますが、毎年激しく出ると株が弱るおそれがあります。落ち葉を集めて翌年の発生を減らします。" },
    { q: "ハマナスは庭で広がりますか？", a: "広がります。地下茎が伸び、その先から新しい幹を出します。増やさない場所に出た幹は、早めに掘り取ります。" },
  ],
  related: [
    { href: "/bara-teire-kihon/", label: "庭のバラの手入れの基本", desc: "剪定と病害虫" },
    { href: "/sabibyo-taisaku/", label: "さび病の対策", desc: "病気の葉と枝の処分" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "時期と用土" },
    { href: "/niwaki-ishoku/", label: "庭木の植え替え・移植の基礎知識", desc: "できる条件と根回し" },
    { href: "/tsuwabuki-sodatekata/", label: "ツワブキの育て方", desc: "花が咲かない原因" },
    { href: "/haskap-sodatekata/", label: "ハスカップの育て方", desc: "北海道に自生する果樹" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
