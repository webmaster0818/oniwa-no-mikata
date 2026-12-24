import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/tsubaki-hana-sakanai/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "椿の花が咲かない原因｜6月下旬〜7月上旬の花芽を切っていないか、枝葉ばかり茂っていないかを確認｜お庭のミカタ" },
  description: "椿の花が咲かない原因を、花芽ができる時期と剪定、肥料と水で枝葉ばかり茂る状態、木の若さ、つぼみが落ちる場合に分けて解説します。新潟県都市緑花センターの回答と熊本市の花芽の表をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "椿の花が咲かない原因",
    description: "椿の花が咲かない原因を、花芽の時期と剪定、枝葉の茂りすぎ、木の若さ、つぼみ落ちに分けて公的資料をもとに解説した記事です。",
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
  slug: "tsubaki-hana-sakanai",
  published: "2026-12-25",
  updatedLabel: "2026年12月25日",
  h1: "椿の花が咲かない原因｜剪定時期・枝葉の茂りすぎ・木の若さ・つぼみ落ちの見分け方",
  breadcrumbLabel: "椿の花が咲かない原因",
  tagChips: ["椿", "ツバキ", "花が咲かない", "花芽", "つぼみ"],
  ldHeadline: "椿の花が咲かない原因｜剪定時期・枝葉の茂りすぎ・木の若さ・つぼみ落ちの見分け方",
  ldDescription: "椿の花が咲かない原因を、花芽の時期と剪定、枝葉の茂りすぎ、木の若さ、つぼみ落ちに分けて公的資料をもとに解説した記事です。",
  lead: (<>
    <p className="mb-4">椿の花が咲かないときは、<Hl>花芽ができた後に枝先を切っていないか</Hl>を最初に確かめます。熊本市の資料では、椿の花芽は6月下旬から7月上旬に枝の先端（頂芽）ででき、剪定時期は4月とされています（出典：<a href="https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf" className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」（PDF）</a>15ページ、2026年12月25日確認）。夏以降に枝先を刈りそろえると、翌シーズンの花芽を切り落とすことになります。</p>
    <p className="mb-4">剪定をしていないのに咲かない木では、枝葉の成長が優先されていることがあります。新潟県都市緑花センターは、植えてから数年間、芽は伸びるのに花が付かないという相談に、生育が落ち着くと着蕾するようになると回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ツバキ」</a>、2026年12月25日確認）。</p>
  </>),
  conclusionTitle: "つぼみが付かないのか、付いたつぼみが落ちるのかを、先に分けて考えます。",
  conclusionBody: (<><p className="mt-4">木の様子から、考えられる原因と最初の対処を整理しました。</p>{table(["木の様子", "考えられる原因", "最初の対処"], [["夏から冬に枝先を刈りそろえている", "花芽を切り落とした", "翌年から、剪定を花後の4月頃に終える"], ["枝も葉もつやがあり、よく伸びている", "枝葉の成長が優先されている", "肥料と水やりを止め、株元から離れた位置で根を切る"], ["種から育てた木で、まだ咲いたことがない", "開花までの年数がかかっている", "待つか、株のまわりの根を切って開花を早める"], ["葉が黄色くなり、花もほとんどない", "根や土の状態が悪い", "幹のまわりに溝か穴を掘り、ピートと肥料を混ぜる"], ["つぼみは付くが、開く前に落ちる", "水はけの悪さ、鉢の根詰まり、病気", "水はけのよい場所へ移す、鉢は植え替える"]])}<p className="text-xs mt-2 text-gray-600"><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ツバキ」</a>の複数の回答と<a href="https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf" className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」（PDF）</a>の花芽の表をもとに、当サイトで木の様子ごとに整理しました（2026年12月25日確認）。</p></>),
  basicsHeading: "椿の花が付くために必要な条件",
  basicsIntro: <p>花芽ができる時期、日当たり、枝葉の伸び方の3つが花の数に関わります。</p>,
  basicsLabel: "条件",
  basics: [
    { title: "花芽は6月下旬〜7月上旬に枝の先端にできる", desc: "熊本市の表では、椿の開花時期は11月中旬から4月下旬です。花が終わってから花芽ができるまでの間が、枝を切れる期間になります。サザンカの花芽は6〜7月、剪定時期は3〜4月とされ、椿より少し早めです。" },
    { title: "日当たりのよい場所のほうが向く", desc: "新潟県都市緑花センターは、椿は暖かい地域の樹種で日当たりを好むと説明しています。半日陰でも花がまったく付かないわけではなく、数が少なくなるとされています（室内で育てるベトナム産のツバキについての回答）。" },
    { title: "木が若いうちは枝葉の成長が優先される", desc: "同センターは、条件のよい場所に植えた苗では枝葉の成長が盛んな状態が続き、それが落ち着くと花が付くと回答しています。山で採った苗を8年育てても咲かないという相談もありました。" },
    { title: "種から育てた木は開花まで時間がかかる", desc: "同センターは、一般に実生は開花まで時間がかかるとし、株のまわりの根を切るか、鉢に上げると少し早まると回答しています。" },
  ],
  stepsHeading: "よく茂っているのに咲かない椿の手入れ",
  stepsIntro: <p>新潟県都市緑花センターの回答をもとにした手順です。葉の色がよく、枝が勢いよく伸びている木が対象です。弱っている木には行いません。</p>,
  steps: [
    { title: "肥料と水やりを止める", desc: "庭植えの木では、肥料も水やりも一切行わず、枝葉の伸びを抑えます。ただし、葉がしおれるほど土が乾いたときは水を与えてください（当サイトの補足）。" },
    { title: "根元から30cmほど離れた円を決める", desc: "山で採って8年たった苗への回答で示された距離です。幹が太くなった木では、幹の直径の5〜6倍くらいの範囲にスコップを差し込むと、枝の伸びが抑えられるとされています。" },
    { title: "円に沿ってシャベルを差し込む", desc: "土を掘り上げず、まっすぐ差し込んで根を切ります。" },
    { title: "枝の剪定は花後の4月頃に行う", desc: "高さを抑えたいときは、目標の高さになる少し前に芯を止めます。混み合った枝と重なった枝は、幹の付け根から切ります。" },
    { title: "6月下旬以降は枝先を切らない", desc: "花芽ができる時期に入ります。飛び出した枝の整理も、花が終わるまで待つと花を減らさずに済みます。" },
  ],
  ngHeading: "椿の花を増やそうとして避けたいこと",
  ngs: [
    { title: "咲かないからと肥料を足すこと", desc: "枝葉がよく茂っている木では、逆に肥料を止めるよう回答されています。葉が黄色い木とは対処が反対になるため、葉の色を先に見ます。" },
    { title: "秋に生垣の面を刈りそろえること", desc: "花芽は枝の先端にできています。形を整える作業は、花が終わった後に回します。" },
    { title: "鉢植えを毎年強く切ること", desc: "育てて3年ほどの鉢植えに花が付かない相談では、品種や栄養状態が関係するとされ、剪定はせずにもう少し待つよう回答されています。" },
  ],
  proHeading: "つぼみが落ちる場合と、業者に相談する目安",
  proParas: [
    <p key="0">つぼみが付いても咲かずに落ちるときは、水はけや根詰まりを確かめます。日当たりの悪い場所に植えた高さ60cmほどの木では、排水不良の可能性があるとして、9月に場所を替えて植え直すよう回答されています。鉢植えでは根詰まりが原因に挙げられ、植え替えを勧めています。落ちた花が褐色に傷んでいる場合の病気の見方は<Link href="/kaboku-tsubomi-ochiru/" className={A}>花木のつぼみが落ちる原因</Link>、鉢の植え替え時期は<Link href="/tsubaki-hachiue/" className={A}>椿の鉢植えと植え替え</Link>で解説しています。</p>,
    <p key="1">植えてから20年ほどたった高さ6mのヤブツバキで、花が一輪ほどに減り、葉全体が黄色くなったという相談では、幹に対して放射状の溝を掘り、ピートと肥料を混ぜる方法が示されています。大きな木の根元を掘る作業や、高い位置の剪定は業者への相談を検討してください。剪定中はチャドクガにも注意が必要です。<Link href="/tsubaki-sazanka-teire/" className={A}>ツバキ・サザンカの手入れ</Link>もあわせてご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月25日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ツバキ」</a>（質問ごとに受付時期を記載）</li>
        <li><a href="https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf" className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」（PDF）</a> 15ページ「花芽分化と剪定の時期」</li>
      </ul>
    </div>,
  ],
  ctaHeading: "椿の剪定や土の改良を業者に相談する",
  ctaText: "最後に花が咲いた年、前回の剪定の時期、葉の色を伝えると、剪定の時期を変えるのか、土を改良するのかを相談しやすくなります。作業範囲と見積もりを比較してご検討ください。",
  faqHeading: "椿の花が咲かないときによくある質問",
  faqs: [
    { q: "椿の剪定はいつまでに終えればよいですか？", a: "花芽ができる6月下旬より前に終えます。熊本市の資料では、椿の剪定時期は4月とされています。" },
    { q: "植えて数年の椿が咲きません。植え替えたほうがよいですか？", a: "芽がよく伸びている木なら、植え替えずに待つ方法があります。新潟県都市緑花センターは、もう少したつと生育が落ち着き、つぼみが付くようになると回答しています。" },
    { q: "日陰に植えた椿でも花は咲きますか？", a: "半日陰でも花は付きますが、数は少なくなります。日当たりのよい場所のほうが向いています。" },
    { q: "椿は種から何年で咲きますか？", a: "今回確認した資料に年数の記載はありません。新潟県都市緑花センターは、開花まで時間がかかると説明し、株のまわりの根を切ると少し早まるとしています。" },
  ],
  related: [
    { href: "/tsubaki-sazanka-teire/", label: "ツバキ・サザンカの手入れ", desc: "剪定の進め方とチャドクガへの注意" },
    { href: "/tsubaki-hachiue/", label: "椿の鉢植えと植え替え", desc: "時期・用土・庭への下ろし方" },
    { href: "/kaboku-tsubomi-ochiru/", label: "花木のつぼみが落ちる原因", desc: "咲く前に落ちるときの見分け方" },
    { href: "/kaboku-kaika-teire/", label: "花木の開花後の手入れ", desc: "花後に行う作業" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
