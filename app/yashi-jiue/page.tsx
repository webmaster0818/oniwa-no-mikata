import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/yashi-jiue/";
const A = "text-[#2D7F3E] underline";
const CANARY = "https://www.ktr.mlit.go.jp/yokohama/06data/plan/mabori/03.htm";
const WASHINGTON = "https://www.ktr.mlit.go.jp/yokohama/06data/plan/mabori/03_2.htm";
const GREEN = "https://www.maff.go.jp/j/seisan/kaki/flower/attach/pdf/f_japanflower-47.pdf";
const NI_YASHI = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=659";
const NI_PHOENIX = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=554";
const NI_SHURO = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=332";
const ENV = "https://www.env.go.jp/nature/intro/2outline/list/list_plants.xlsx";

export const metadata: Metadata = {
  title: { absolute: "ヤシの木の地植え｜種類ごとの寒さの目安を比較。ワシントンヤシは氷点下5度、ココヤシは10℃｜お庭のミカタ" },
  description: "ヤシの木を庭に地植えできるかを、種類ごとの寒さの目安と最大の高さの表で比較します。植える時期、鉢から庭へ移すときの注意、シュロを植える前に確認したい環境省の外来種リストの記載も解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ヤシの木の地植え",
    description: "ヤシの木は種類によって耐えられる寒さが大きく異なります。種類別の温度の目安と高さを表で比較しました。",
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
  slug: "yashi-jiue",
  published: "2026-12-24",
  updatedLabel: "2026年12月24日",
  h1: "ヤシの木の地植え｜種類ごとの寒さの目安と、植える前に確認すること",
  breadcrumbLabel: "ヤシの木の地植え",
  tagChips: ["ヤシの木", "地植え", "耐寒性", "ワシントンヤシ", "フェニックス"],
  ldHeadline: "ヤシの木の地植え｜種類ごとの寒さの目安と、植える前に確認すること",
  ldDescription: "ヤシの木は種類によって耐えられる寒さが大きく異なります。種類別の温度の目安と高さを表で比較しました。",
  lead: (<>
    <p className="mb-4">ヤシの木は、暖かい地域であれば庭に地植えできる種類があります。国土交通省 関東地方整備局の資料は、<Hl>ワシントンヤシは氷点下5度まで耐えられるといわれている</Hl>とし、関東地方南部から沖縄地方の暖地で広く植えられていると説明しています（出典：<a href={WASHINGTON} className={A} target="_blank" rel="noopener noreferrer">国土交通省関東地方整備局ホームページ「ワシントンヤシとは」</a>、2026年12月24日確認）。</p>
    <p className="mb-4">カナリーヤシ（フェニックス）も比較的寒さに強く、<Hl>関東以西の温暖な地域で街路樹や庭木</Hl>に使われています（出典：<a href={CANARY} className={A} target="_blank" rel="noopener noreferrer">同「カナリーヤシとは」</a>、2026年12月24日確認）。一方、観葉植物として室内で育てるヤシには寒さに弱い種類が多く、同じ「ヤシ」でも地植えの可否は種類で変わります。</p>
  </>),
  conclusionTitle: "庭の冬の最低気温と、種類ごとの温度の目安を比べて決めます。",
  conclusionBody: (<><p className="mt-4">国土交通省関東地方整備局の資料と「屋内緑化マニュアル」に記載のあるヤシの仲間を、寒さの目安の順に並べました。</p><>{table(["種類", "寒さの目安", "最大の高さの目安", "資料"], [["チャメロプス（チャボトウジュロ）", "最低生育温度 −7℃", "5m", "屋内緑化マニュアル"], ["ワシントンヤシ", "氷点下5度まで耐えられるといわれている", "5〜10m（熱帯地方では20m以上）", "関東地方整備局"], ["カナリーヤシ（フェニックス）", "比較的寒さに強い（温度の記載なし）。関東以西の温暖地域で利用", "日本では8〜10m（熱帯地方では20〜30m）", "関東地方整備局"], ["フェニックス・ロベレニー", "最低生育温度 0℃", "10m", "屋内緑化マニュアル"], ["シュロチク・カンノンチク", "最低生育温度 0℃", "シュロチク5m・カンノンチク3m", "屋内緑化マニュアル"], ["アレカヤシ", "最低生育温度 2℃", "10m", "屋内緑化マニュアル"], ["ケンチャヤシ・テーブルヤシ", "最低生育温度 5℃", "ケンチャヤシ10m・テーブルヤシ5m", "屋内緑化マニュアル"], ["ココヤシ", "最低生育温度 10℃", "10m", "屋内緑化マニュアル"]])}<p className="text-xs mt-2 text-gray-600"><a href={GREEN} className={A} target="_blank" rel="noopener noreferrer">「屋内緑化マニュアル」（全国鉢物類振興プロジェクト協議会・農林水産省サイト掲載）の植物の特性一覧</a>と、国土交通省関東地方整備局ホームページの上記2ページをもとに、当サイトが加工して作成しました（2026年12月24日確認）。最低生育温度は、同マニュアルで「以下の温度では生育できない」と定義された値です。枯れる温度そのものではなく、室内での利用を前提とした一覧のため、屋外での越冬を保証する数値ではありません。ワシントンヤシの温度は「耐えられる」とされる値で、最低生育温度とは意味が異なります。並び順のうち、温度の記載がないカナリーヤシの位置は当サイトの整理です。</p></></>),
  basicsHeading: "地植えにするヤシを選ぶときの確認事項",
  basicsIntro: (<><p>寒さのほかに、成長後の大きさと、周囲の自然への影響を確認します。</p></>),
  basicsLabel: "確認",
  basics: [
    { title: "冬の最低気温を調べる", desc: "お住まいの地域の過去の最低気温を気象庁のデータなどで調べ、表の温度と比べます。平年の値だけでなく、特に冷え込んだ年の値も確認すると判断しやすくなります。" },
    { title: "成長後の高さを見込む", desc: "カナリーヤシは日本でも8〜10m、ワシントンヤシは5〜10mになります。苗の大きさではなく、成長後の高さで建物や電線との距離を考えます。" },
    { title: "葉の広がりを見込む", desc: "カナリーヤシは、幹の上部から四方へ200枚ほどの葉を茂らせます。通路や隣地との境の近くは避け、葉が広がる余地を確保します。" },
    { title: "海に近い庭では潮への強さを見る", desc: "関東地方整備局の資料は、カナリーヤシを潮に強い木としても紹介しています。横須賀市の馬堀海岸では、国道の街路樹として植えられています。" },
  ],
  stepsHeading: "ヤシの木を地植えにする手順",
  stepsIntro: <p>新潟県都市緑花センターの相談への回答は、鉢植えのヤシを中心とした内容です。地植えの適期を直接示した資料は確認できなかったため、回答にある植え替えと屋外管理の時期をもとに、当サイトで手順を整理しました。</p>,
  steps: [
    { title: "種類の名前を確かめる", desc: "「フェニックス」の名では、カナリーヤシとロベレニーの両方が呼ばれます。寒さの目安が異なるため、購入時に札の名前を確認します。" },
    { title: "十分に暖かくなるまで待つ", desc: "同センターは、フェニックスを4月上旬に植え替えた相談に対し、もう少し暖かくなってからのほうがよかったと回答しています。" },
    { title: "屋外の環境に慣らす", desc: "ほとんどの種類は、5月中旬から9月まで屋外に置けます。室内で冬を越した株を急に直射日光へ当てると葉が日焼けするため、段階的に日なたへ移します。" },
    { title: "幹を傷つけずに運ぶ", desc: "ヤシの幹は衝撃に強い反面、一度傷がつくと株が弱ると説明されています。掘り上げや運搬では、幹を布などで保護します。" },
    { title: "傷んだ根を整理して植える", desc: "鉢の中で根が詰まっていた株は、古く傷んだ根をていねいに取り除いてから植えます。" },
  ],
  ngHeading: "ヤシの地植えで避けたいこと",
  ngs: [
    { title: "観葉植物のヤシを寒い地域で庭に下ろすこと", desc: "アレカヤシは2℃、テーブルヤシは5℃が最低生育温度です。冬に氷点下になる地域では鉢植えのまま育て、寒い時期は室内に置きます。" },
    { title: "高くなったら幹を切ればよいと考えること", desc: "新潟県都市緑花センターは、植物Q&Aの「シュロ」の欄で、伸びた丈を切り詰めたいという相談に、切っても枝分かれしないためやめたほうがよいと回答しています。高さを抑えられない前提で場所を選びます。" },
    { title: "森林の近くにシュロを植えること", desc: "環境省の外来種リスト第2版は、九州北部以北の森林内などのシュロ類を「防除検討外来種」に挙げています。特に温暖な地域では、可能な限り利用を控えるか、種が外へ広がらないようにする配慮が必要としています。" },
  ],
  proHeading: "シュロの扱いと、移植を業者に任せる目安",
  proParas: [
    <p key="0">シュロは南九州と中国に自然分布する木で、市街地でも野生化したものが見られます。環境省のリストは、雑木林にも自然の林にも入り込むことを理由に挙げています（出典：<a href={ENV} className={A} target="_blank" rel="noopener noreferrer">環境省ホームページ 外来種リスト第2版＜植物＞（Excel）</a>、2026年12月24日確認）。同じリストには、小笠原・南西諸島で特に注意が必要なヤシとしてシマケンチャヤシも載っています。ワシントンヤシとカナリーヤシの名は、このリストでは見つかりませんでした。</p>,
    <p key="1">大きく育ったフェニックスの移植について、新潟県都市緑花センターは業者への依頼を勧めています（出典：<a href={NI_PHOENIX} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「フェニックス」</a>、2026年12月24日確認）。庭木全般の準備は<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植の基礎知識</Link>、寒さよけの方法は<Link href="/fuyugakoi-yukigakoi/" className={A}>庭木の冬囲い・雪囲い</Link>で解説しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月24日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={CANARY} className={A} target="_blank" rel="noopener noreferrer">国土交通省関東地方整備局ホームページ 馬堀海岸の街路樹「カナリーヤシとは」</a></li>
        <li><a href={WASHINGTON} className={A} target="_blank" rel="noopener noreferrer">同「ワシントンヤシとは」</a></li>
        <li><a href={GREEN} className={A} target="_blank" rel="noopener noreferrer">全国鉢物類振興プロジェクト協議会「屋内緑化マニュアル」（農林水産省サイト掲載）植物の特性一覧</a></li>
        <li><a href={NI_YASHI} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ヤシ」</a></li>
        <li><a href={NI_PHOENIX} className={A} target="_blank" rel="noopener noreferrer">同「フェニックス」</a></li>
        <li><a href={NI_SHURO} className={A} target="_blank" rel="noopener noreferrer">同「シュロ」</a></li>
        <li><a href={ENV} className={A} target="_blank" rel="noopener noreferrer">環境省ホームページ「我が国の生態系等に被害を及ぼすおそれのある外来種リスト（第2版）＜植物＞」（2026年9月11日。当サイトで該当の行を要約）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "ヤシの木の植え付けや移植を業者に相談する",
  ctaText: "ヤシの種類、現在の高さ、植える場所までの搬入経路を伝え、運搬と植え付けを含む見積もりを比較してご検討ください。",
  faqHeading: "ヤシの木の地植えでよくある質問",
  faqs: [
    { q: "ヤシの木は関東でも地植えできますか？", a: "種類を選べば可能です。国土交通省関東地方整備局の資料では、ワシントンヤシは関東地方南部から沖縄地方の暖地で、カナリーヤシは関東以西の温暖地域で利用されています。同じ関東でも、内陸など冬の冷え込みが強い場所では、最低気温を確認してからご判断ください。" },
    { q: "ココヤシは庭に植えられますか？", a: "屋内緑化マニュアルでは、ココヤシの最低生育温度は10℃です。冬に10℃を下回る地域では、屋外での地植えは難しいと考えられます。" },
    { q: "ヤシの木を植える時期はいつですか？", a: "地植えの適期を直接示した資料は確認できていません。新潟県都市緑花センターは、ほとんどの種類が5月中旬から9月まで屋外でよいとしているため、当サイトでは、寒さが戻らなくなる5月中旬以降を目安と考えます。" },
    { q: "ヤシの木に実はなりますか？", a: "新潟県都市緑花センターは、フェニックスの相談への回答で、雄の株と雌の株がそろわないと実がならないと説明しています。種から育てる場合は、25〜30℃の発芽温度が必要です。" },
  ],
  related: [
    { href: "/sotetsu-sodatekata/", label: "ソテツの育て方", desc: "葉の残し方と子株の植え付け" },
    { href: "/fuyugakoi-yukigakoi/", label: "庭木の冬囲い・雪囲い", desc: "寒さと雪から庭木を守る方法" },
    { href: "/niwaki-ishoku/", label: "庭木の植え替え・移植の基礎知識", desc: "大きな木を動かす前の準備" },
    { href: "/niwaki-uetsuke/", label: "庭木の植え付け", desc: "植え穴・水ぎめ・支柱の手順" },
    { href: "/yofu-garden-kanri/", label: "洋風ガーデンの管理の基本", desc: "花壇中心の庭を維持する手順" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
