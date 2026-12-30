import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/tokiwamansaku-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "トキワマンサクの剪定｜時期は花が終わった後。生垣と自然樹形の切り分け方｜お庭のミカタ" },
  description: "トキワマンサクの剪定時期と切り方を解説します。剪定は春の花が終わってから行います。生垣・目隠し・小さな木に仕立てる場合の切り方、赤い葉の品種の大きさ、葉が黄色くなるときの土の見直し、挿し木苗の植え替え時期を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "トキワマンサクの剪定",
    description: "トキワマンサクの剪定時期、仕立て方ごとの切り方、土と日当たりの条件を、大学の資料と公的な園芸相談の回答をもとに整理した記事です。",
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
  slug: "tokiwamansaku-sentei",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "トキワマンサクの剪定｜花後に切る理由と、生垣・目隠し・小さな木への仕立て方",
  breadcrumbLabel: "トキワマンサクの剪定",
  tagChips: ["トキワマンサク", "ベニバナトキワマンサク", "花後の剪定", "生垣", "常緑樹"],
  ldHeadline: "トキワマンサクの剪定｜花後に切る理由と、生垣・目隠し・小さな木への仕立て方",
  ldDescription: "トキワマンサクの剪定時期、仕立て方ごとの切り方、土と日当たりの条件を、大学の資料と公的な園芸相談の回答をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">トキワマンサクの剪定は、<Hl>その年の花が終わってから</Hl>行います。ノースカロライナ州立大学は、剪定が必要なときは花の時期が過ぎるまで待つよう案内しています（出典：<a href="https://plants.ces.ncsu.edu/plants/loropetalum-chinense/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Loropetalum chinense」</a>、2026年12月30日確認）。</p>
    <p className="mb-4">剪定に耐える木で、大きさや形を保つために切ることができます。放任すると高さも幅も<Hl>1.8〜2.4mほど</Hl>に広がり、6mに達することもあります（出典：同上）。狭い場所では、花後の剪定を毎年の作業に入れます。</p>
  </>),
  conclusionTitle: "春の花が終わったら、伸びた枝を切って大きさを整えます。",
  conclusionBody: (<><p className="mt-4">仕立て方によって、残す枝が変わります。</p>{table(["仕立て方", "花後の切り方", "気をつけること"], [["生垣・目隠し", "決めた面から出た枝を切りそろえる", "下の枝にも日が当たる形にする"], ["自然な樹形", "長く飛び出した枝を、枝分かれの所で切る", "弓なりに垂れる枝先を残す"], ["小さな木", "下の枝を減らし、残す幹を選ぶ", "一度に枝を減らしすぎない"], ["壁に沿わせる", "前へ伸びる枝を切り、横の枝を残す", "風通しを確かめる"]])}<p className="text-xs mt-2 text-gray-600">出典：剪定の時期と、生垣・小さな木・壁沿いに仕立てられることは<a href="https://plants.ces.ncsu.edu/plants/loropetalum-chinense/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Loropetalum chinense」</a>（2026年12月30日確認）。枝の選び方は、樹形の説明をもとに当サイトがまとめたものです。</p></>),
  basicsHeading: "トキワマンサクの性質",
  basicsIntro: <p>マンサク科の常緑または半常緑の木で、中国・東南アジア・日本に分布します。白い花の種と、葉や花の赤い変種が庭に植えられています。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "花は3月下旬〜4月", desc: "米国の資料に示された時期です。細長い花びらの花が、2〜3週間ほど咲きます。日本では、庭の木の花が終わる時期に合わせます。" },
    { title: "枝が弓なりに広がる", desc: "根元から何本も幹が立ち、横へも広がります。上だけでなく、幅も見て切ります。" },
    { title: "赤い葉の変種がある", desc: "ベニバナトキワマンサクと呼ばれる変種は、桃色から紅色の花が咲きます。低く横に広がる品種もあり、選び方で剪定の手間が変わります。" },
    { title: "酸性の土を好む", desc: "水はけがよく、湿り気を保つ土が向きます。アルカリ性の土では葉が黄色くなることがあります。" },
  ],
  stepsHeading: "花後に剪定する手順",
  stepsIntro: <p>花びらがしおれ、咲き残りが少なくなった頃に始めます。</p>,
  steps: [
    { title: "花が終わったか確かめる", desc: "咲いている枝が多く残っていれば、もう少し待ちます。" },
    { title: "仕上がりの高さと幅を決める", desc: "生垣では、ひもを張ると切る面がそろいます。" },
    { title: "枯れた枝と細く弱い枝を取り除く", desc: "株の内側を先に片付けると、風が通ります。" },
    { title: "長く伸びた枝を切る", desc: "自然な樹形では枝分かれの所で、生垣では決めた面で切ります。" },
    { title: "根元を落ち葉などで覆う", desc: "夏は湿り気を保ち、冬は根を守る助けになります。" },
  ],
  ngHeading: "トキワマンサクで避けたいこと",
  ngs: [
    { title: "花の直前に刈り込むこと", desc: "その年に咲く花を切り落とします。形が気になっても、花が終わるまで待ちます。" },
    { title: "水がたまる場所に植えること", desc: "水はけの悪い土では、根が腐ることがあります。剪定で枝を減らしても、根の傷みは治りません。" },
    { title: "寒い地域で冬の風に当てること", desc: "ノースカロライナ州立大学は、寒い地域では冬の風を避けた場所に植えるよう勧めています。植え付けは春が向きます。" },
    { title: "葉が黄色い木を強く切ること", desc: "土が中性からアルカリ性のときに、葉が黄色くなることがあります。まず土を見直します。" },
  ],
  proHeading: "苗の植え替えと、病害虫の見分け",
  proParas: [
    <p key="0">挿し木で増やした苗は、急いで植え替えないようにします。大和市の園芸相談では、新芽が5〜6cm伸びた挿し木について、根が出た後の芽の伸びがよくないため、<Hl>翌年の6月頃に新芽の伸びを確かめてから移す</Hl>よう回答しています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号93）。挿し木の基本は<Link href="/sashiki-yarikata/" className={A}>挿し木のやり方</Link>をご覧ください。</p>,
    <p key="1">大きな病害虫は少ない木ですが、ハダニとアブラムシには注意します。うどんこ病や炭そ病が出ることもあります。米国では、細菌によるこぶの病気で枝が枯れ、株ごと枯れた例が報告されています（出典：<a href="https://plants.ces.ncsu.edu/plants/loropetalum-chinense-var-rubrum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Loropetalum chinense var. rubrum」</a>）。枝にこぶが見つかったら、剪定ばさみをほかの木に使い回さず、園芸相談の窓口に確認します。</p>,
    <p key="2">根付いた後は乾燥に耐えます。日なたを好み、午後に少し日陰になる場所で、花と葉の色が最もよくなるとされています（出典：<a href="https://plants.ces.ncsu.edu/plants/loropetalum-chinense-var-rubrum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Loropetalum chinense var. rubrum」</a>）。生垣に使う木を比べるときは<Link href="/ikegaki-shurui/" className={A}>生垣に向く木の種類</Link>、刈り込みの道具と手順は<Link href="/ikegaki-karikomi/" className={A}>生垣の刈り込み</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://plants.ces.ncsu.edu/plants/loropetalum-chinense/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Loropetalum chinense」</a>（英語。米国ノースカロライナ州の気候を前提とした解説）</li>
        <li><a href="https://plants.ces.ncsu.edu/plants/loropetalum-chinense-var-rubrum/" className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学エクステンション「Loropetalum chinense var. rubrum」</a>（英語。赤い葉・赤い花の変種）</li>
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（庭木・PDF）</a> 番号93</li>
      </ul>
    </div>,
  ],
  ctaHeading: "トキワマンサクの生垣の剪定を業者に相談する",
  ctaText: "生垣の長さと高さ、花が終わる時期、葉の色の変化を伝えます。花後に作業できる日程と、枝の処分費を含む見積もりを比較してご検討ください。",
  faqHeading: "トキワマンサクの剪定でよくある質問",
  faqs: [
    { q: "トキワマンサクの剪定時期はいつですか？", a: "春の花が終わった後です。花の時期が過ぎるまで待つよう、ノースカロライナ州立大学が案内しています。" },
    { q: "生垣にできますか？", a: "できます。目隠しや境界の植え込みに使える木で、大きさを保つ剪定にも耐えます。" },
    { q: "どのくらいの大きさになりますか？", a: "高さ・幅とも1.8〜2.4mほどで、6mに達することもあります。低く育つ品種もあります。" },
    { q: "葉が黄色くなるのはなぜですか？", a: "土が中性からアルカリ性のときに起こることがあります。酸性で水はけのよい土を好みます。" },
    { q: "挿し木の苗はいつ植え替えますか？", a: "大和市の回答では、翌年の6月頃に新芽の伸びを確かめてから移します。" },
  ],
  related: [
    { href: "/ikegaki-shurui/", label: "生垣に向く木の種類", desc: "4市の資料に共通する樹種" },
    { href: "/ikegaki-karikomi/", label: "生垣の刈り込み", desc: "時期・頻度と道具の使い方" },
    { href: "/sharinbai-sentei/", label: "シャリンバイの剪定", desc: "花後の6月の刈り込み" },
    { href: "/jinchouge-sentei/", label: "沈丁花の剪定", desc: "花の直後に少しずつ切る方法" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "用土と挿した後の管理" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
