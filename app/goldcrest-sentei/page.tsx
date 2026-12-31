import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/goldcrest-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ゴールドクレストの剪定｜時期は春。緑の葉が残る位置で切り、枯れた枝は芽吹かない｜お庭のミカタ" },
  description: "ゴールドクレストの剪定時期と切り方を解説します。大きさを抑える剪定は春に行い、緑の葉が残る位置で切ります。茶色く枯れた枝からは芽が出にくいため、深く切りすぎない手順と、切った後の水やり、鉢植えの管理も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ゴールドクレストの剪定",
    description: "ゴールドクレストの剪定時期、緑の葉を残して切る手順、剪定後の置き場所と水やりを、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "goldcrest-sentei",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "ゴールドクレストの剪定｜春に切る理由と切る位置、大きくしすぎない手入れ",
  breadcrumbLabel: "ゴールドクレストの剪定",
  tagChips: ["ゴールドクレスト", "針葉樹", "春の剪定", "鉢植え", "コニファー"],
  ldHeadline: "ゴールドクレストの剪定｜春に切る理由と切る位置、大きくしすぎない手入れ",
  ldDescription: "ゴールドクレストの剪定時期、緑の葉を残して切る手順、剪定後の置き場所と水やりを、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">ゴールドクレストの剪定は、<Hl>春</Hl>に行います。ノースカロライナ州立大学は、鉢植えでは水やりを欠かさず、伸びを抑えるために春に剪定するよう案内しています（出典：<a href="https://plants.ces.ncsu.edu/plants/hesperocyparis-macrocarpa-goldcrest/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hesperocyparis macrocarpa 'Goldcrest'」</a>、2026年12月30日確認）。</p>
    <p className="mb-4">切る位置は、<Hl>緑の葉が残っている部分</Hl>までにします。大和市の園芸相談では、枯れた枝を一度切っても、再び芽が出るのは難しいと回答しています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号32、同日確認）。</p>
  </>),
  conclusionTitle: "春に、緑の葉が残る位置で少しずつ切ります。",
  conclusionBody: (<><p className="mt-4">目的ごとに、切る位置をまとめました。</p>{table(["目的", "切る位置", "注意"], [["大きさを抑える", "外側の伸びた枝先。切った後も緑の葉が残る所まで", "春に行う"], ["高さを止める", "先端の芯。すぐ下に緑の枝がある所", "葉のない所まで下げない"], ["枯れた枝を片付ける", "枯れた枝の付け根", "切っても、そこから芽が出ることは期待しない"]])}<p className="text-xs mt-2 text-gray-600">出典：春の剪定は<a href="https://plants.ces.ncsu.edu/plants/hesperocyparis-macrocarpa-goldcrest/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hesperocyparis macrocarpa 'Goldcrest'」</a>、枯れた枝の扱いは<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号32（いずれも2026年12月30日確認）。緑の葉が残る位置の目安は、枯れ枝の回答をもとに当サイトがまとめたものです。</p></>),
  basicsHeading: "剪定の前に知っておきたい性質",
  basicsIntro: <p>ゴールドクレストは、カリフォルニア原産のモントレーイトスギから選ばれた、葉の黄色い園芸品種です。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "10年で約2.3mになる", desc: "ノースカロライナ州立大学の資料の数値です。その後も伸び、高さは1.8〜12mと幅があります。鉢で小さく保つなら、毎年の剪定が必要です。" },
    { title: "幅は狭く、縦に伸びる", desc: "円柱のような形で、幅は30cm〜1.2mほどです。横よりも高さを先に決めます。" },
    { title: "枯れた部分は戻りにくい", desc: "大和市は、枯れた枝を切っても再び芽が出るのは難しいとしています。先の方に緑が残っていれば、その上を伸ばします。" },
    { title: "暑い地域では午後の日差しを避ける", desc: "暑い地域では、一日で最も暑い時間に日陰になる場所が勧められています。" },
  ],
  stepsHeading: "春に剪定する手順",
  stepsIntro: <p>形を一度に決めようとせず、離れて全体を見ながら進めます。</p>,
  steps: [
    { title: "止めたい高さと幅を決める", desc: "鉢の大きさや、隣の壁・通路との間隔から決めます。" },
    { title: "枯れた枝を付け根から取り除く", desc: "先に茶色い枝を片付けると、緑の残っている範囲がわかります。" },
    { title: "外側の伸びた枝先を切る", desc: "飛び出した枝を選び、緑の葉が残る位置で切ります。" },
    { title: "上を細く、下を広く整える", desc: "上が張り出すと下の枝が陰になります。下の枝にも日が当たる形にします。" },
    { title: "切った枝を片付け、土の乾き具合を見る", desc: "木の中に落ちた枝葉も取り除きます。鉢の土が乾いていれば、底から流れ出るまで水を与えます。" },
  ],
  ngHeading: "枯れ込みにつながる手入れ",
  ngs: [
    { title: "茶色い枝だけになるまで切り戻すこと", desc: "葉のない部分は芽が出にくく、穴があいたような形のまま残ります。" },
    { title: "植え替えと強い剪定を同時に行うこと", desc: "新潟県都市緑花センターには、植え替えの後に葉の色が悪くなった相談が2件あります。回答では、根を傷めたことや、土の中のすき間が原因に挙げられています。根の負担と重ねないようにします。" },
    { title: "少量の水を何度も与えること", desc: "コップ1杯ずつ2日に1回与えていた鉢が茶色くなった相談があります。土が乾いてから、底から流れ出る量を与えます。" },
    { title: "受け皿に水をためること", desc: "水はけのよい土を好む木です。受け皿の水は捨てます。" },
  ],
  proHeading: "剪定した枝の挿し木と、葉が茶色くなったとき",
  proParas: [
    <p key="0">剪定で切った枝のうち、緑の部分は挿し木に使えます。大和市は、5〜6号鉢に赤玉土の中粒から小粒を入れて挿し、ビニール袋をかぶせる方法を回答しています。根が出るまでは約1か月です（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号32）。大きくなりすぎた株は、挿し木で小さく仕立て直す方法もあります。</p>,
    <p key="1">葉が茶色くなってきたときは、剪定の前に水やりと置き場所を見直します。新潟県都市緑花センターは、日中に日の当たる場所で様子を見ることや、植え替えた後は風の当たらない所に置くことを挙げています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=235" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ゴールドクレスト」</a>）。原因の見分け方は<Link href="/goldcrest-kareru/" className={A}>ゴールドクレストが枯れる原因</Link>にまとめています。</p>,
    <p key="2">病害虫では、アブラムシの仲間、根を腐らせる病気、枝が枯れる病気が知られています（出典：<a href="https://plants.ces.ncsu.edu/plants/hesperocyparis-macrocarpa-goldcrest/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hesperocyparis macrocarpa 'Goldcrest'」</a>）。ほかの針葉樹も含めた時期の目安は<Link href="/conifer-teire/" className={A}>コニファーの剪定・手入れ</Link>、高い木を下げるときの考え方は<Link href="/niwaki-hikuku-suru/" className={A}>庭木を低くする方法</Link>をご覧ください。原種のモントレーイトスギは、高さ12〜21mになる木です（出典：<a href="https://plants.ces.ncsu.edu/plants/hesperocyparis-macrocarpa/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hesperocyparis macrocarpa」</a>）。地植えにするときは、広がった後の姿も考えて場所を選びます。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/hesperocyparis-macrocarpa-goldcrest/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hesperocyparis macrocarpa 'Goldcrest'」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/hesperocyparis-macrocarpa/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Hesperocyparis macrocarpa」</a>（英語）</li>
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号32</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=235" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ゴールドクレスト」</a>（1月中旬・5月中旬受付の回答）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったゴールドクレストの剪定を業者に相談する",
  ctaText: "今の高さと止めたい高さ、茶色くなっている範囲、鉢植えか地植えかを伝えます。緑を残して切れる高さの下限を確かめて、見積もりを比較してご検討ください。",
  faqHeading: "ゴールドクレストの剪定でよくある質問",
  faqs: [
    { q: "ゴールドクレストの剪定時期はいつですか？", a: "春です。伸びを抑える剪定は春に行うよう、ノースカロライナ州立大学が案内しています。" },
    { q: "強く切って小さくできますか？", a: "緑の葉が残る範囲までです。枯れた枝や葉のない部分は、切っても芽が出にくいとされています。" },
    { q: "茶色くなった枝は切ったほうがよいですか？", a: "枯れた枝は付け根から取り除きます。そこから芽が出ることは期待せず、緑の残る部分を伸ばします。" },
    { q: "切った枝で増やせますか？", a: "緑の部分を赤玉土に挿し、ビニール袋をかぶせる方法があります。約1か月で根が出ると回答されています。" },
    { q: "剪定の後の水やりはどうしますか？", a: "土が乾いたときに、鉢の底から流れ出るまで与えます。受け皿の水は捨てます。" },
  ],
  related: [
    { href: "/nioihiba-sentei/", label: "ニオイヒバの剪定", desc: "葉のある位置で切る、生垣の刈り方" },
    { href: "/mominoki-sentei/", label: "もみの木の剪定", desc: "枯れ枝を取る程度にとどめる理由と、必要な広さ" },
    { href: "/goldcrest-kareru/", label: "ゴールドクレストが枯れる原因", desc: "水のやり過ぎ・乾燥・根の浅さ" },
    { href: "/conifer-teire/", label: "コニファーの剪定・手入れ", desc: "針葉樹に共通する時期と切り方" },
    { href: "/niwaki-hikuku-suru/", label: "庭木を低くする方法", desc: "芯止めと切り下げの限界" },
    { href: "/hachiue-jiue-uekae/", label: "鉢植えと地植えの植え替え", desc: "植え替えの時期と手順" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "用土と挿した後の管理" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
