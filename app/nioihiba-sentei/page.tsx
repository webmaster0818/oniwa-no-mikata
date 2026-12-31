import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/nioihiba-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ニオイヒバの剪定｜春の芽吹き前から始め、葉のある位置で切る｜お庭のミカタ" },
  description: "ニオイヒバの剪定時期と切り方を解説します。生垣の刈り込みを始める時期と回数、葉のない枝まで切らない理由、大きくなりすぎた木の扱い、下枝が枯れる原因を大学と公的機関の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ニオイヒバの剪定",
    description: "ニオイヒバの剪定時期、葉を残す切り方、枯れ込みを防ぐ植え場所を、米国の大学と新潟県都市緑花センターの資料をもとに整理した記事です。",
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
  slug: "nioihiba-sentei",
  published: "2027-01-01",
  updatedLabel: "2027年1月1日",
  h1: "ニオイヒバの剪定｜刈り込みを始める時期、葉を残す切り方、大きくなりすぎた木の扱い",
  breadcrumbLabel: "ニオイヒバの剪定",
  tagChips: ["ニオイヒバ", "コニファー", "生垣", "刈り込み", "目隠し"],
  ldHeadline: "ニオイヒバの剪定｜刈り込みを始める時期、葉を残す切り方、大きくなりすぎた木の扱い",
  ldDescription: "ニオイヒバの剪定時期、葉を残す切り方、枯れ込みを防ぐ植え場所を、米国の大学と新潟県都市緑花センターの資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ニオイヒバの剪定は、<Hl>葉のある緑の部分で切る</Hl>のが基本です。新潟県都市緑花センターは、コニファーには葉のない部位で切ると芽を吹かないものが多いとして注意を促し、柔らかい芽を指先で摘む方法を勧めています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=242" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「コニファー」</a>、2027年1月1日確認）。</p>
    <p className="mb-4">生垣にしている場合、刈り込みを始める時期は<Hl>早春</Hl>が目安です。アイオワ州立大学は、常緑の生垣は4月頃に始め、形を保つには成長する間に2〜4回ほど刈ると説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-formal-hedges" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Formal Hedges」</a>、同日確認）。同州は冬の寒さが厳しいため、日本の暖かい地域では芽の動きを見て時期を早めます。</p>
  </>),
  conclusionTitle: "早春から夏の半ばまでに、葉を残して少しずつ切ります。",
  conclusionBody: (<><p className="mt-4">目的ごとに時期と切り方をまとめました。</p>{table(["目的", "時期", "切り方"], [["生垣の形を保つ", "早春に始め、夏の半ばまで", "葉のある位置で浅く刈る"], ["1本立ちの姿を整える", "新芽が柔らかい時期", "飛び出した芽を指先で摘む"], ["混んだ枝を減らす", "早春、新芽が動く前", "枝を間引いて透かす"], ["避けたい作業", "秋", "寒さで傷みやすくなるため切らない"]])}<p className="text-xs mt-2 text-gray-600">出典：生垣の開始時期は<a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-formal-hedges" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Formal Hedges」</a>、芽を摘む方法と枝の間引きは<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=242" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「コニファー」</a>、新芽が動く前の剪定と秋を避けることは<a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>の常緑低木の説明（いずれも2027年1月1日確認）。</p></>),
  basicsHeading: "ニオイヒバの性質",
  basicsIntro: <p>ノースカロライナ州立大学が、ニオイヒバの原種（Thuja occidentalis）について説明している性質です。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "原種は高さ12〜18mになる", desc: "幅も3〜4.5mになります。庭では、背の低い品種や細い品種を選ぶと手入れが楽です。" },
    { title: "成長はゆっくり", desc: "枝葉が密に茂り、円すい形にまとまります。" },
    { title: "乾いた風に弱い", desc: "風の強い乾いた場所では、冬に葉が黄褐色に傷むことがあります。" },
    { title: "濃い日陰では葉が減る", desc: "日なたから半日陰で育ち、日陰が強いと葉がまばらになります。" },
  ],
  stepsHeading: "ニオイヒバを剪定する手順",
  stepsIntro: <p>生垣と目隠しに共通する流れです。</p>,
  steps: [
    { title: "内側の葉の位置を確かめる", desc: "枝をかき分け、緑の葉がどこまで残っているかを見ます。" },
    { title: "枯れた枝を先に除く", desc: "茶色くなった枝を付け根から取り除きます。" },
    { title: "飛び出した枝を浅く切る", desc: "葉が残る位置で止め、茶色い内側までは切りません。" },
    { title: "混んだ部分を間引く", desc: "枝が重なる場所を少し抜き、光と風を通します。" },
    { title: "上を狭く仕上げる", desc: "生垣は下より上の幅を狭くし、下の葉にも日を当てます。" },
  ],
  ngHeading: "ニオイヒバの剪定で避けたいこと",
  ngs: [
    { title: "葉のない枝だけを残すこと", desc: "新しい芽が出ない、または出ても回復に長くかかることがあります。" },
    { title: "一度に大きく幅を詰めること", desc: "内側の茶色い部分が見え、すき間が残ります。" },
    { title: "秋に刈り込むこと", desc: "秋に切った常緑低木は、冬の傷みを受けやすいとされています。" },
    { title: "壁や隣の株に寄せて植えること", desc: "日が当たらない側の葉は枯れやすくなります。" },
  ],
  proHeading: "大きくなりすぎた木と、片側だけ枯れる木の考え方",
  proParas: [
    <p key="0">ニオイヒバの仲間は、葉のない枝からも芽を出すことがあります。ただしアイオワ州立大学は、強く切った株は<Hl>5年以上見苦しい姿が続くことがあり、すき間が埋まらない場合もある</Hl>として、植え替えのほうがよいことも多いと説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-large-overgrown-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Large, Overgrown Shrubs」</a>）。芽が出ることを見込んで深く切るのは避けます。</p>,
    <p key="1">建物側だけが枯れる場合は、日当たりの不足が考えられます。新潟県都市緑花センターは、建物側から枯れるコニファーの相談に、成長につれて建物側の日当たりが足りなくなるとし、<Hl>50cmほどの間隔では狭い</Hl>と回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=242" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「コニファー」</a>）。真夏の照り返しで弱ることもあるため、株元を覆う方法も案内しています。</p>,
    <p key="2">ニオイヒバと名前の似た<Link href="/hiba-sentei/" className={A}>ヒバ（アスナロ）</Link>は別の木です。近い姿の木では<Link href="/konotegashiwa-sentei/" className={A}>コノテガシワの剪定</Link>、コニファー全般の管理は<Link href="/conifer-teire/" className={A}>コニファーの手入れ</Link>で説明しています。剪定の前に名札で種類を確かめてください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月1日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=242" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「コニファー」</a>（コニファー全般への回答）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-formal-hedges" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune Formal Hedges」</a>（英語。生垣の時期と形。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/proper-time-prune-trees-and-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Proper Time to Prune Trees and Shrubs」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-large-overgrown-shrubs" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Large, Overgrown Shrubs」</a>（英語。大きくなりすぎた常緑低木の扱い）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/thuja-occidentalis/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Thuja occidentalis」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "高く伸びたニオイヒバの剪定を業者に相談する",
  ctaText: "木の高さと本数、葉のない部分がどこまであるかを写真と一緒に伝えます。切った後の姿と、植え替えたほうがよいかも聞き、見積もりを比較してご検討ください。",
  faqHeading: "ニオイヒバの剪定でよくある質問",
  faqs: [
    { q: "ニオイヒバの剪定時期はいつですか？", a: "新芽が動く前の早春から始め、夏の半ばまでに終えるのが目安です。秋の剪定は避けます。" },
    { q: "ニオイヒバを丸坊主にしても芽は出ますか？", a: "葉のない枝から芽が出ることもありますが、回復に長くかかり、すき間が残る場合もあります。葉のある位置で切ります。" },
    { q: "ニオイヒバの内側が茶色いのは病気ですか？", a: "枝葉が密な木では、日の当たらない内側に葉のない部分ができます。外側の葉まで急に枯れるときは、病気や害虫、乾燥も疑います。" },
    { q: "ニオイヒバはどのくらい大きくなりますか？", a: "原種は高さ12〜18mになります。園芸品種は大きさが異なるため、名札の樹高を確かめます。" },
    { q: "ニオイヒバの生垣は年に何回刈りますか？", a: "きちんと形を保つ生垣では、成長する間に2〜4回が目安です。" },
  ],
  related: [
    { href: "/conifer-teire/", label: "コニファーの手入れ", desc: "種類ごとの管理" },
    { href: "/konotegashiwa-sentei/", label: "コノテガシワの剪定", desc: "姿の似た針葉樹" },
    { href: "/hiba-sentei/", label: "ヒバの剪定", desc: "名前の似たアスナロ" },
    { href: "/goldcrest-sentei/", label: "ゴールドクレストの剪定", desc: "芽を摘んで整える" },
    { href: "/ikegaki-shitaeda-kare/", label: "生垣の下枝が枯れる原因", desc: "日当たりと刈り方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
