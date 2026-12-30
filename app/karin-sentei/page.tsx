import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/karin-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "カリンの剪定｜花は古い枝に咲く。初冬〜早春に枝を選んで切り、切りすぎない｜お庭のミカタ" },
  description: "カリンの剪定時期と切り方を解説します。鉢植えは初冬から早春に植え替えと合わせて切り詰めます。花は前の年までに伸びた古い枝に咲くため、枝を一度に減らさない手順、花がつかないときの見直し方、木の大きさの目安を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "カリンの剪定",
    description: "カリンの剪定時期、花の咲く枝を残す切り方、鉢植えの植え替えと切り詰めを、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "karin-sentei",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "カリンの剪定｜時期と切る枝の選び方、花がつかない鉢植えの切り詰め方",
  breadcrumbLabel: "カリンの剪定",
  tagChips: ["カリン", "落葉樹", "初冬〜早春", "鉢植え", "実のなる木"],
  ldHeadline: "カリンの剪定｜時期と切る枝の選び方、花がつかない鉢植えの切り詰め方",
  ldDescription: "カリンの剪定時期、花の咲く枝を残す切り方、鉢植えの植え替えと切り詰めを、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">カリンの鉢植えは、<Hl>初冬から早春</Hl>に剪定します。花がつかないという相談に、新潟県都市緑花センターは、この時期に植え替えと剪定を行うよう回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=147" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「カリン」</a>、2026年12月30日確認）。</p>
    <p className="mb-4">花は、新しく伸びた枝ではなく<Hl>古い枝</Hl>に咲きます。ノースカロライナ州立大学は、カリンを剪定に耐える木としたうえで、花が古い枝につくことに注意を促しています（出典：<a href="https://plants.ces.ncsu.edu/plants/pseudocydonia-sinensis/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pseudocydonia sinensis」</a>、同日確認）。枝を一度に減らすと、花と実も減ります。</p>
  </>),
  conclusionTitle: "葉のない初冬から早春に、花の咲く古い枝を残しながら切ります。",
  conclusionBody: (<><p className="mt-4">木の状態ごとに、切り方の目安をまとめました。</p>{table(["木の状態", "切り方", "合わせて行うこと"], [["枝が込み合っている", "重なった枝を付け根から間引く", "どの枝にも日が当たるか確かめる"], ["鉢植えでひょろひょろと伸びた", "幹を半分くらいに切り詰める", "一回り大きい鉢に植え替える"], ["花や実を楽しみたい", "古い枝を残し、切る量を抑える", "切る枝を数年に分ける"], ["庭植えで大きくなった", "高さと幅を決め、伸びた枝を間引く", "大きな枝は業者に相談する"]])}<p className="text-xs mt-2 text-gray-600">出典：鉢植えの切り詰めと植え替えは<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=147" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「カリン」</a>、花のつく枝は<a href="https://plants.ces.ncsu.edu/plants/pseudocydonia-sinensis/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pseudocydonia sinensis」</a>（いずれも2026年12月30日確認）。鉢植えの回答をもとに、庭植えの目安は当サイトがまとめたものです。</p></>),
  basicsHeading: "切る前に知っておきたいカリンの性質",
  basicsIntro: <p>カリンは中国原産の落葉樹で、バラ科に分類されます。春に淡い桃色の花が咲き、秋に黄色い実が熟します。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "高さは3〜6mほど", desc: "幅は1.5〜4.5mほどです。ノースカロライナ州立大学の資料の数値をメートルに直しています。" },
    { title: "育ち方はゆっくり", desc: "成長は遅く、寿命の長い木とされています。急いで形を作らず、数年かけて整えられます。" },
    { title: "実が大きい", desc: "実は長さ10〜15cmほどになります。細い枝先に実を残すと、枝に重さがかかります。" },
    { title: "幹の模様も見どころ", desc: "樹皮がはがれ、灰色・緑・橙・茶のまだら模様になります。下の枝を間引くと、幹が見えやすくなります。" },
  ],
  stepsHeading: "カリンを剪定する手順",
  stepsIntro: <p>葉が落ちて枝の重なりが見えるようになってから始めます。</p>,
  steps: [
    { title: "残す高さと幅を決める", desc: "隣の木や建物との間隔を見て、今年切る範囲を決めます。" },
    { title: "枯れた枝と折れた枝を切る", desc: "先に取り除くと、残す枝を選びやすくなります。" },
    { title: "重なった枝を付け根から間引く", desc: "内側へ向かう枝や、日を遮っている枝を選びます。" },
    { title: "古い枝が残っているか確かめる", desc: "春に咲く花は古い枝につきます。離れて見て、切りすぎていれば止めます。" },
    { title: "鉢植えは植え替える", desc: "根鉢の外側をほぐし、太い根を切り詰めて、一回り大きい鉢に植えます。" },
  ],
  ngHeading: "花や実が減る切り方",
  ngs: [
    { title: "古い枝をまとめて切ること", desc: "翌春の花がつく枝がなくなります。大きく作り直すときは、数年に分けます。" },
    { title: "鉢を何年も植え替えないこと", desc: "新潟県都市緑花センターは、花がつかない鉢について、根が鉢の中に回りきっていると見ています。剪定だけでは解決しないことがあります。" },
    { title: "切った後に出た芽をすべて残すこと", desc: "芽が込み合い、日の当たらない枝が増えます。よい位置にある芽を選んで育てます。" },
    { title: "日陰に置いたまま剪定で補おうとすること", desc: "カリンは日なたを好みます。6時間以上、直接日が当たる場所が目安です。" },
  ],
  proHeading: "花がつかないときの見直しと、実の扱い",
  proParas: [
    <p key="0">花がつかない鉢植えは、枝の切り方と根の状態の両方を見ます。新潟県都市緑花センターの回答は、数年間植え替えていない鉢について、<Hl>植え替えのときに幹を半分くらいに切り詰め、その後に出る芽から適当な位置のものを育てる</Hl>というものです。肥料には、油かすの玉肥を挙げています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=147" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「カリン」</a>）。切り詰めた年は花の咲く枝が減るため、翌春の花は期待しないでおきます。</p>,
    <p key="1">庭植えでは、水はけがよく、適度に湿り気のある土が向きます。やせた土や、ある程度の乾燥にも耐えます（出典：<a href="https://plants.ces.ncsu.edu/plants/pseudocydonia-sinensis/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pseudocydonia sinensis」</a>）。冬の風が強く当たる場所を避けて植えると、育てやすくなります。鉢の植え替え時期は、<Link href="/hachiue-uekae-jiki/" className={A}>鉢植えの植え替え時期</Link>でほかの庭木と比べられます。</p>,
    <p key="2">病気では、火傷病が問題になることがあると、ノースカロライナ州立大学が挙げています。米国の資料のため、日本での発生状況を示すものではありません。枝先が急に枯れるなどの変化があれば、写真を撮って園芸相談の窓口に確認します。同じバラ科の花木は<Link href="/boke-sodatekata/" className={A}>ボケの育て方</Link>、実のなる木全般は<Link href="/kaju-niwaki-teire/" className={A}>庭の果樹の手入れ</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=147" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「カリン」</a>（4月上旬受付の回答。鉢植えの相談）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/pseudocydonia-sinensis/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Pseudocydonia sinensis」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "カリンの剪定を業者に相談する",
  ctaText: "木の高さ、鉢植えか庭植えか、去年の花と実の様子を伝えます。残したい枝を先に伝えて、切る量と処分費を見積もりで比較してご検討ください。",
  faqHeading: "カリンの剪定でよくある質問",
  faqs: [
    { q: "カリンの剪定時期はいつですか？", a: "葉のない初冬から早春です。鉢植えは、植え替えと同じ時期に行います。" },
    { q: "剪定すると花が咲かなくなりますか？", a: "花は古い枝につくため、古い枝を多く切ると減ります。間引く量を抑え、数年に分けて整えます。" },
    { q: "鉢植えのカリンに花がつきません。", a: "根が鉢の中に回りきっていることが考えられます。初冬から早春に一回り大きい鉢へ植え替え、伸びすぎた幹を切り詰めます。" },
    { q: "カリンはどのくらい大きくなりますか？", a: "高さ3〜6m、幅1.5〜4.5mほどが目安です。成長はゆっくりです。" },
    { q: "肥料は何を使いますか？", a: "新潟県都市緑花センターは、鉢植えには油かすの玉肥が手軽と回答しています。" },
  ],
  related: [
    { href: "/boke-sodatekata/", label: "ボケの育て方", desc: "花後の剪定と赤星病の予防" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れ", desc: "実がならないときの見方" },
    { href: "/himeringo-sentei/", label: "姫リンゴの剪定", desc: "短い枝を残す切り方" },
    { href: "/hachiue-uekae-jiki/", label: "鉢植えの植え替え時期", desc: "庭木14種類の早見表" },
    { href: "/niwaki-hikuku-suru/", label: "庭木を低くする方法", desc: "芯止めと切り下げの限界" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
