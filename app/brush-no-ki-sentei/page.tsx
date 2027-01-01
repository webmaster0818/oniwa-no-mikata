import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/brush-no-ki-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ブラシの木の剪定｜花が終わった後に切る。寒さで枯れた枝は春先に切り戻す｜お庭のミカタ" },
  description: "ブラシの木（ブラシノキ）の剪定時期と切り方を解説します。剪定は花が終わった後、寒さで枯れた枝の切り戻しは春先に行います。小さく保つ方法、古い株の切り戻し、葉が茶色くなったときの冬の備えを説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ブラシの木の剪定",
    description: "ブラシの木の剪定時期、小さく保つ切り方、寒さで傷んだ枝の扱いを、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "brush-no-ki-sentei",
  published: "2026-12-31",
  updatedLabel: "2026年12月31日",
  h1: "ブラシの木の剪定｜花後に切る枝と、葉が茶色くなった株の春先の切り戻し",
  breadcrumbLabel: "ブラシの木の剪定",
  tagChips: ["ブラシの木", "常緑樹", "花後の剪定", "春先の切り戻し", "寒風よけ"],
  ldHeadline: "ブラシの木の剪定｜花後に切る枝と、葉が茶色くなった株の春先の切り戻し",
  ldDescription: "ブラシの木の剪定時期、小さく保つ切り方、寒さで傷んだ枝の扱いを、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ブラシの木は、<Hl>花が終わった後</Hl>に剪定します。ノースカロライナ州立大学は、近い種類のシダレハナマキについて、花後の剪定で咲き終わった花の多くを取り除くと、形が整うと説明しています（出典：<a href="https://plants.ces.ncsu.edu/plants/melaleuca-viminalis/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Melaleuca viminalis」</a>、2026年12月31日確認）。</p>
    <p className="mb-4">冬の寒さで枯れた枝は、<Hl>春先</Hl>に切り戻します。葉が白や茶色になった株についての相談に、新潟県都市緑花センターが回答した方法です（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=566" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ブラシノキ」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "形を整える剪定は花後、枯れた枝の切り戻しは春先に行います。",
  conclusionBody: (<><p className="mt-4">目的ごとの時期と切り方は次のとおりです。</p>{table(["目的", "時期", "切り方"], [["形を整える", "花が終わった後", "咲き終わった花を取り除く"], ["寒さで枯れた枝を除く", "春先", "枯れた部分を切り戻す"], ["古い株を作り直す", "花後を目安に", "古い枝の部分まで深く切り戻す"], ["1本の幹に仕立てる", "数年かけて", "残す幹を決め、ほかの幹を少しずつ減らす"]])}<p className="text-xs mt-2 text-gray-600">出典：花後の剪定は<a href="https://plants.ces.ncsu.edu/plants/melaleuca-viminalis/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Melaleuca viminalis」</a>（シダレハナマキの資料）、枯れ枝は<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=566" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ブラシノキ」</a>、古い株と仕立て方は<a href="https://plants.ces.ncsu.edu/plants/melaleuca-citrina/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Melaleuca citrina」</a>（いずれも2026年12月31日確認）。古い株を切る時期は資料に示されていないため、花後の剪定に合わせた当サイトの目安です。</p></>),
  basicsHeading: "ブラシの木の性質",
  basicsIntro: <p>オーストラリア原産の常緑樹です。瓶を洗うブラシに似た赤い花が咲きます。カリステモンの名前で販売されることもあります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "花は枝の先に咲く", desc: "長さ10〜13cmほどの花の穂が、枝先に立ちます。枝先をすべて切ると、花の位置がなくなります。" },
    { title: "剪定に強い", desc: "ノースカロライナ州立大学は、剪定によく耐え、古い枝まで切り戻しても芽を出し直すとしています。" },
    { title: "低くも高くもできる", desc: "自生地では高さ3〜4.5mになります。庭では高さ0.9〜1.5m、幅60〜90cmほどの低木に仕立てることが多い木です。" },
    { title: "葉に香りがある", desc: "葉をもむとレモンに似た香りがします。長さは2.5〜7.5cmほどです。" },
  ],
  stepsHeading: "花後の剪定の手順",
  stepsIntro: <p>花の色があせた穂から順に見ていきます。</p>,
  steps: [
    { title: "残す高さと幅を決める", desc: "低木として保つか、幹を見せる木にするかを先に決めます。" },
    { title: "枯れた枝を取り除く", desc: "葉が茶色く、曲げると折れる枝を切ります。" },
    { title: "咲き終わった花を切る", desc: "花の穂の下で、葉のある位置を残して切ります。" },
    { title: "込み合った枝を間引く", desc: "内側に向かう枝を付け根から切り、株の中に日を入れます。" },
    { title: "離れて全体を見る", desc: "左右の高さをそろえ、切りすぎていないかを確かめます。" },
  ],
  ngHeading: "ブラシの木の剪定で避けたいこと",
  ngs: [
    { title: "冬の間に枯れたと決めて抜くこと", desc: "葉が茶色くなる原因には寒害があります。春先に枯れた枝を切り、新しい芽が出るかを見ます。" },
    { title: "花の前に枝先をそろえて刈ること", desc: "花は枝の先につくため、その年の花が減ります。" },
    { title: "アルカリ性や塩分の多い土に植えること", desc: "葉が黄色くなることがあります。酸性寄りで水はけのよい土が向きます。" },
    { title: "室内に入れた鉢の虫を見落とすこと", desc: "ハダニとカイガラムシに注意が必要です。葉の裏と枝を見ます。" },
  ],
  proHeading: "葉が茶色くなったときの見方と、寒さへの備え",
  proParas: [
    <p key="0">1月下旬に葉が白っぽく、茶色くなったという相談に、新潟県都市緑花センターは<Hl>寒害の可能性</Hl>を挙げ、寒冷紗などで風をよけるよう回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=566" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ブラシノキ」</a>）。日当たりがよくても、冬の風が直接当たる場所では傷むことがあります。</p>,
    <p key="1">耐えられる寒さの説明は、資料によって違います。新潟県都市緑花センターは<Hl>成木で−10℃くらいまで</Hl>、ノースカロライナ州立大学は<Hl>−7〜−4℃ほどまで</Hl>としています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=566" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ブラシノキ」</a>・<a href="https://plants.ces.ncsu.edu/plants/melaleuca-citrina/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Melaleuca citrina」</a>）。違いの理由は資料に書かれていません。冷え込む地域と若い木では、−4℃を下回る前に防寒します。</p>,
    <p key="2">鉢植えは、寒い時期に明るく涼しい室内や温室へ移して冬を越せます（出典：<a href="https://plants.ces.ncsu.edu/plants/melaleuca-citrina/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Melaleuca citrina」</a>）。同じように寒さと剪定の時期に注意する常緑樹には、<Link href="/mimosa-sodatekata/" className={A}>ミモザ</Link>や<Link href="/olive-niwaki-teire/" className={A}>オリーブ</Link>があります。冬に鉢を取り込む花木は<Link href="/hibiscus-sentei/" className={A}>ハイビスカスの剪定</Link>もご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月31日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=566" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ブラシノキ」</a>（1月下旬受付の回答）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/melaleuca-citrina/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Melaleuca citrina」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/melaleuca-viminalis/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Melaleuca viminalis」</a>（英語。近い種類のシダレハナマキの資料）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったブラシの木の剪定を業者に相談する",
  ctaText: "木の高さ、花の終わった時期、枯れた枝の有無を伝えます。残したい高さを決めて、切った枝の処分費を含む見積もりを比較してご検討ください。",
  faqHeading: "ブラシの木の剪定でよくある質問",
  faqs: [
    { q: "ブラシの木の剪定時期はいつですか？", a: "花が終わった後です。寒さで枯れた枝は、春先に切り戻します。" },
    { q: "ブラシの木は強く切っても大丈夫ですか？", a: "剪定によく耐える木です。古い株は、古い枝まで深く切り戻しても芽を出し直すとされています。" },
    { q: "冬に葉が茶色くなりました。枯れたのでしょうか？", a: "寒害の可能性があります。寒冷紗などで風をよけ、春先に枯れた枝を切り戻して芽の動きを見ます。" },
    { q: "ブラシの木はどのくらい大きくなりますか？", a: "自生地では高さ3〜4.5mになります。剪定で1m前後の低木に保つこともできます。" },
    { q: "鉢植えで育てられますか？", a: "育てられます。寒い地域では、冬に明るく涼しい室内へ移します。" },
  ],
  related: [
    { href: "/jaboticaba-sodatekata/", label: "ジャボチカバの育て方", desc: "鉢植えの冬越しと、実がなるまでの年数" },
    { href: "/mimosa-sodatekata/", label: "ミモザの育て方", desc: "花後の剪定と秋に切らない理由" },
    { href: "/olive-niwaki-teire/", label: "オリーブの手入れ", desc: "大きくなりすぎる前の剪定" },
    { href: "/hibiscus-sentei/", label: "ハイビスカスの剪定", desc: "室内に取り込むときの切り詰め" },
    { href: "/azalea-sodatekata/", label: "アザレアの育て方", desc: "花後すぐの切り戻し" },
    { href: "/niwaki-hikuku-suru/", label: "庭木を低くする方法", desc: "芯止めと切り下げの限界" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
