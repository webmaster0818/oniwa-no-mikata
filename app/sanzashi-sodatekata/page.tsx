import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/sanzashi-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "サンザシの育て方｜鉢植えは3月頃、毎年〜1年おきに植え替える。花が咲かない主な原因は根詰まりと徒長枝｜お庭のミカタ" },
  description: "サンザシの鉢植えが咲かない原因と、植え替えの間隔・時期、徒長枝の扱いを、新潟県都市緑花センターの相談事例をもとに整理しました。年間の作業と、症状ごとの見直し方を表で確認できます。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "サンザシの育て方",
    description: "サンザシは、3月頃に根を整理しながら植え替え、花のつく短い枝を増やすことが開花の要点です。",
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
  slug: "sanzashi-sodatekata",
  published: "2026-12-17",
  updatedLabel: "2026年12月17日",
  h1: "サンザシの育て方｜鉢植えは3月頃、毎年〜1年おきに植え替えて花の咲く短い枝を増やす",
  breadcrumbLabel: "サンザシの育て方",
  tagChips: ["サンザシ", "鉢植え", "植え替え", "花が咲かない", "バラ科"],
  ldHeadline: "サンザシの育て方｜鉢植えは3月頃、毎年〜1年おきに植え替えて花の咲く短い枝を増やす",
  ldDescription: "サンザシは、3月頃に根を整理しながら植え替え、花のつく短い枝を増やすことが開花の要点です。",
  lead: (<>
    <p className="mb-4">サンザシの鉢植えは、<Hl>植え替えを毎年から1年おきに行い、伸びた強い根を整理する</Hl>と、花のつく短い枝が出やすくなります。時期は3月頃です。新潟県都市緑花センターは、4年ごとに植え替えていて咲かない鉢の相談に、このように回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=288" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A サンザシ</a>、2026年12月17日確認）。</p>
    <p className="mb-4">購入した翌年に咲かなくなった例もあります。花後に植え替え、秋に伸びた枝を切った鉢です。同センターは、<Hl>花芽ができる前の植え替えで、枝葉を伸ばす状態から花芽をつくる状態へ切り替わらなかった</Hl>可能性を挙げています。</p>
  </>),
  conclusionTitle: "植え替えは3月頃、根の整理と同時に行います。花後の植え替えは避け、勢いよく伸びる枝が増える前に根を整えます。",
  conclusionBody: (<><p className="mt-4">鉢植えの主な作業を、時期の順にまとめました。</p><>{table(["時期", "作業", "確認する点"], [["3月頃", "植え替え・根の整理", "強く長い根を適度に切る。間隔は毎年〜1年おき"], ["春", "開花", "花のついた枝が短い枝かどうかを見ておく"], ["花後〜夏", "花芽ができるのを待つ", "この時期に植え替えない"], ["秋〜早春", "枝の整理", "長く伸びた徒長枝と短い枝を見分けてから切る"]])}<p className="text-xs mt-2 text-gray-600">植え替えの時期と間隔は新潟県都市緑花センターの回答によります。枝の整理の時期は、北海道立総合研究機構 林業試験場が示す一般的な剪定時期（秋から春の成長休止期）を当てはめました。</p></></>),
  basicsHeading: "サンザシの花が咲かない原因",
  basicsIntro: (<><p>同センターに寄せられた2件の相談は、どちらも鉢植えの花が咲かないという内容です。手入れの履歴と照らし合わせて、当てはまる原因を確かめます。</p><>{table(["これまでの手入れ", "考えられる原因", "見直す点"], [["4年ほど植え替えていない", "強い根が残り、徒長枝ばかり伸びる", "3月頃に植え替え、以後は毎年〜1年おきにする"], ["花後に植え替えた", "花芽ができる前に根が動き、枝葉の成長が続いた", "次は3月頃まで待つ"], ["伸びた枝を切ることを繰り返している", "花をつける短い枝ができにくい", "枝だけでなく根も整理する"]])}<p className="text-xs mt-2 text-gray-600">出典：新潟県都市緑花センター 植物Q&A サンザシ（2026年12月17日確認）。相談と回答の内容を当サイトで表に整理しました。</p></></>),
  basicsLabel: "性質",
  basics: [
    { title: "バラ科の花木", desc: "春に花を咲かせ、秋に実をつけます。鉢植えや盆栽でも育てられます。" },
    { title: "花がつくのは細かく短い枝", desc: "花をつける枝を結花枝（着花枝）と呼びます。長く伸びた徒長枝ばかりの株では、花がつく場所が不足します。" },
    { title: "根と枝の伸び方は連動する", desc: "強く長い根が残ると徒長枝が伸びます。枝を切るだけでは同じ状態が続くため、根の整理が必要です。" },
    { title: "花付きの株でも翌年咲くとは限らない", desc: "購入時に咲いていても、その後の植え替え時期によって花芽ができないことがあります。購入した年は花後すぐに鉢を替えず、翌年の3月頃を待ちます。" },
  ],
  stepsHeading: "3月頃に行う植え替えの手順",
  stepsIntro: <p>芽が動き出す前に、次の順で進めます。</p>,
  steps: [
    { title: "前年の花と枝を確認する", desc: "どの枝に花がついたかを思い出し、短い枝が残っている部分を把握します。" },
    { title: "鉢から抜き、根の状態を見る", desc: "鉢の内側を回っている太く長い根を探します。土の表面だけを替えても、強い根は整理できません。" },
    { title: "強い根を適度に切る", desc: "長く伸びた根を切り、細い根を残します。一度に大半を落とさず、毎年から1年おきの作業で少しずつ整えます。" },
    { title: "新しい土で植え直す", desc: "根の間に隙間が残らないように土を入れ、鉢底から流れるまで水を与えます。" },
    { title: "伸びる枝の本数を見る", desc: "植え替え後に長い枝が何本も出る場合は、根の整理が足りなかった可能性があります。次の植え替えの参考に記録します。" },
  ],
  ngHeading: "サンザシの手入れで避けたいこと",
  ngs: [
    { title: "花後の植え替えは避けます", desc: "花芽ができる前の時期に当たります。購入直後に鉢を替えたい場合も、翌年の3月頃まで待ちます。" },
    { title: "何年も鉢に入れたままにしません", desc: "4年間隔では強い根の処置ができないと回答されています。" },
    { title: "伸びた枝を切るだけで済ませません", desc: "徒長枝を切る作業の繰り返しでは、花をつける枝が増えにくくなります。" },
  ],
  proHeading: "太い枝を切る場合と相談先",
  proParas: [
    <p key="0">庭木の剪定は、通常は秋から春の成長休止期に行います。比較的太い枝を切ったときは、切り口に癒合剤などを塗ります（出典：<a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/iji.html" className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのＱ＆Ａ</a>、2026年12月17日確認）。時期の考え方は<Link href="/sentei-jiki/" className={A}>庭木の剪定時期の基本</Link>でも確認できます。</p>,
    <p key="1">鉢植えの植え替えは家庭で行えます。庭に植えた株が大きくなり、掘り上げや太い枝の切除が必要な場合は、造園業者への相談を検討します。鉢から庭へ下ろす場合は、<Link href="/hachiue-jiue-uekae/" className={A}>鉢植えから地植えへの植え替え</Link>を先にご確認ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月17日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=288" className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A サンザシ</a></li>
<li><a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/iji.html" className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのＱ＆Ａ（緑化樹・維持管理）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭の花木の手入れを業者に相談する",
  ctaText: "大きくなった花木の剪定や掘り上げは、樹種と希望する時期を伝えて見積もりを取り、作業内容を比較してご検討ください。",
  faqHeading: "サンザシの育て方でよくある質問",
  faqs: [
    { q: "サンザシの植え替え時期はいつですか？", a: "3月頃です。植え替えと同時に根の整理も行います。" },
    { q: "サンザシの植え替えは何年ごとに必要ですか？", a: "鉢植えは毎年から1年おきが目安です。4年ごとでは、強い根の処置ができないとされています。" },
    { q: "買った翌年に花が咲かないのはなぜですか？", a: "花後に植え替えたことが原因の一つとして挙げられています。花芽ができる時期の前に根を動かすと、枝葉の成長が続きやすくなります。" },
    { q: "徒長枝は切ってもよいですか？", a: "切ること自体は可能ですが、切るだけでは花をつける短い枝が増えません。3月頃の根の整理と組み合わせます。" },
  ],
  related: [
    { href: "/pyracantha-sentei/", label: "ピラカンサの剪定", desc: "実を残す切り方とトゲ・鳥による広がり" },
    { href: "/himeringo-sentei/", label: "姫リンゴの剪定", desc: "実つきが落ちたときに残す枝" },
    { href: "/kaido-sentei/", label: "カイドウの剪定", desc: "同じバラ科の花木" },
    { href: "/kinenju-osusume/", label: "記念樹のおすすめ10種", desc: "庭で管理しやすい木の選び方" },
    { href: "/hachiue-jiue-uekae/", label: "鉢植えから地植えへの植え替え", desc: "庭に下ろす前の確認事項" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種による違い" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
