import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/ringo-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "りんごの剪定｜時期は葉のない休眠期、混んだ枝を付け根から抜いて日を入れる｜お庭のミカタ" },
  description: "庭のりんごの木の剪定時期と切り方を解説します。葉のない休眠期に、枯れた枝、交差した枝、上に伸びる徒長枝を付け根から切り、内側まで日を入れます。植え付けから数年の仕立て方と、花がつかない原因も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "りんごの剪定",
    description: "庭のりんごの木の剪定時期、切る枝と残す枝、若い木の仕立て方、花芽がつかない原因を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "ringo-sentei",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "りんごの剪定｜庭木で実をつける枝の残し方と、若い木の仕立て方",
  breadcrumbLabel: "りんごの剪定",
  tagChips: ["りんご", "バラ科の果樹", "休眠期", "間引き剪定", "仕立て方"],
  ldHeadline: "りんごの剪定｜庭木で実をつける枝の残し方と、若い木の仕立て方",
  ldDescription: "庭のりんごの木の剪定時期、切る枝と残す枝、若い木の仕立て方、花芽がつかない原因を公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">りんごの剪定は、<Hl>葉のない晩秋から早春の休眠期</Hl>に行います。新潟県都市緑花センターの回答による時期です（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=697" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「リンゴ」</a>、2026年12月29日確認）。寒い地域では、冬の初めを避けて冬の終わりから早春に切ると、寒さによる傷みを抑えられます。</p>
    <p className="mb-4">切り方の基本は、枝を途中で短くすることではなく、<Hl>込んだ枝を付け根から抜くこと</Hl>です。大和市の園芸相談は、花芽がつかない木について、短い枝を多く持つように枝を下へ引き、横に開いた形に剪定するよう回答しています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（果樹・PDF）</a> 番号81、同日確認）。</p>
  </>),
  conclusionTitle: "枯れた枝、交差した枝、真上に伸びる枝を付け根から切り、枝を横に開きます。",
  conclusionBody: (<><p className="mt-4">切る枝と残す枝の見分け方です。</p>{table(["枝の状態", "扱い", "理由"], [["枯れた枝、病気や傷のある枝", "付け根から切る", "傷みが広がるのを防ぐ"], ["交差してこすれる枝", "どちらかを付け根から切る", "傷と込み合いを減らす"], ["勢いよく真上に伸びる枝、株元の芽", "付け根から切る", "葉ばかり茂り、内側に影を作る"], ["内側の日が当たらない弱い枝", "付け根から切る", "花芽がつきにくい"], ["日当たりのよい充実した枝、短い枝", "残す", "花芽と実がつく"]])}<p className="text-xs mt-2 text-gray-600">出典：切る枝は<a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-apple-trees" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Apple Trees」</a>、残す枝は<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（果樹・PDF）</a> 番号81・82（いずれも2026年12月29日確認）。</p></>),
  basicsHeading: "りんごの木の性質と、枝の切り方の種類",
  basicsIntro: <p>庭のりんごは、木の内側まで日が当たるかどうかで、花芽のつき方と実の色が変わります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "付け根で切る（間引き）", desc: "枝を丸ごと取り除く切り方です。自然な伸び方を保て、強い枝が出直しにくいため、大きくなった木の基本になります。" },
    { title: "途中で切る（切り詰め）", desc: "枝分かれを増やす切り方です。多用すると枝ばかり伸び、実がつくのが遅れます。若い木の骨組みを作るときに使います。" },
    { title: "枝の角度は45度くらい", desc: "立ちすぎた枝は葉ばかりになり、寝すぎた枝からは真上に伸びる枝が多く出ます。" },
    { title: "1年に25〜38cm伸びれば適度", desc: "伸びが少ない木は剪定か肥料が不足し、伸びすぎる木は切りすぎか窒素の多すぎが考えられます。" },
  ],
  stepsHeading: "植え付けから数年の仕立て方",
  stepsIntro: <p>中心の幹を1本まっすぐ立て、段ごとに横枝を配置する形です。アイオワ州立大学は、家庭で最も管理しやすい仕立て方としています。</p>,
  steps: [
    { title: "植えたらすぐに切る", desc: "枝のない苗は、高さ約76cmの芽のすぐ上で切ります。夏までに、中心の幹と横枝が数本伸びます。" },
    { title: "翌年の早春に横枝を3〜4本選ぶ", desc: "幹との角度が広く、四方に散らばる枝を残します。残した横枝は4分の1ほど、中心の幹は最大で2分の1まで切り詰めます。" },
    { title: "2段目の横枝を作る", desc: "1段目の上から60〜76cmほど離した位置に、次の横枝を3〜4本選びます。1段目の真上に重ならないようにします。" },
    { title: "横枝を開く", desc: "2年ほど育てたら、幹と枝の間に木片を挟むなどして45度くらいに開きます。2〜3年続けると、形が固まります。" },
    { title: "上の枝を下の枝より短く保つ", desc: "下の枝に日が当たるように、木全体を円すい形に整えます。目標の高さになったら、中心の幹を外向きの弱い横枝の位置で切ります。" },
  ],
  ngHeading: "実のつきを悪くする切り方",
  ngs: [
    { title: "若い木を強く切ること", desc: "枝の勢いが増して、実がなり始める時期が遅れます。骨組みに必要な枝だけを軽く切ります。" },
    { title: "枝先を毎年そろえて刈り込むこと", desc: "葉ばかりの枝が増えます。大和市の園芸相談も、むやみに剪定するのはよくないと回答しています。" },
    { title: "大きくなった木を1年で低くすること", desc: "強く切ると、真上に伸びる枝が多く出ます。2〜3年かけて少しずつ高さを下げます。" },
    { title: "真上に伸びる枝を秋まで残すこと", desc: "夏の初めの柔らかいうちに取り除くと、再び伸びるのを抑えられます。" },
  ],
  proHeading: "花が咲かない・実がならないときの見直し",
  proParas: [
    <p key="0">高さ3mほどで花が咲かないという相談に、新潟県都市緑花センターは、日陰で土も恵まれていないことを挙げ、十分に日が当たる所に植えることが大切と回答しています。木が大きくなりすぎる場合は、低く育つ台木（矮性台）に接いだ苗を選ぶ方法もありますが、日当たりが悪ければ花芽はつきにくいままです。</p>,
    <p key="1">夏に毛虫などで葉を失うと、秋に花が咲いたり、翌年の花芽が十分にできなかったりします。枝の切り方だけでなく、葉を保てているかも確かめてください。大和市の園芸相談は、花芽がつかない木にはカリの多い肥料を施すよう案内しています。</p>,
    <p key="2"><a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-apple-trees" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Apple Trees」</a>と<a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-and-train-young-apple-trees" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune and Train Young Apple Trees」</a>は米国アイオワ州の資料で、剪定の時期を3月から4月初めとしています。日本では地域の寒さに合わせ、芽が動く前に終えてください。小さな実をつける種類は<Link href="/himeringo-sentei/" className={A}>姫リンゴの剪定</Link>、ほかの果樹は<Link href="/kaju-niwaki-teire/" className={A}>果樹の庭木の手入れ</Link>で説明しています。太い枝を高い位置で切る作業は危険を伴うため、業者への依頼もご検討ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=697" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「リンゴ」</a>（質問ごとに受付時期を記載）</li>
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（果樹・PDF）</a> 番号81・82</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/pruning-apple-trees" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Pruning Apple Trees」</a>（英語・2026年5月更新）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-prune-and-train-young-apple-trees" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prune and Train Young Apple Trees」</a>（英語・2023年1月更新）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "りんごの木の剪定を業者に相談する",
  ctaText: "木の高さ、植えてからの年数、前に剪定した時期、花や実がつくかどうかを伝えます。果樹の剪定に対応しているかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "りんごの剪定でよくある質問",
  faqs: [
    { q: "りんごの剪定時期はいつですか？", a: "葉のない晩秋から早春の休眠期です。寒い地域では、冬の終わりから早春に行います。" },
    { q: "夏に剪定してもよいですか？", a: "真上に伸びる枝を取り除く程度なら行えます。木全体の形を変える剪定は休眠期に行います。" },
    { q: "花芽がつかない木はどう切りますか？", a: "枝を下へ引いて横に開き、短い枝を多く残します。日当たりも確かめてください。" },
    { q: "大きくなりすぎた木を低くできますか？", a: "できます。2〜3年かけて、上の枝を横枝の位置まで切り戻します。" },
    { q: "鉢植えのりんごの実つきが悪くなりました。原因は何ですか？", a: "大和市の園芸相談は、根詰まりと剪定の仕方を挙げています。日当たりのよい充実した枝を残すようにします。" },
  ],
  related: [
    { href: "/kuri-sentei/", label: "栗の剪定", desc: "12〜2月の切り方と高い木の下げ方" },
    { href: "/momo-sentei/", label: "桃の剪定", desc: "冬の剪定と6月・9月の軽い剪定" },
    { href: "/himeringo-sentei/", label: "姫リンゴの剪定", desc: "実つきを保つ枝の残し方" },
    { href: "/kaju-niwaki-teire/", label: "果樹の庭木の手入れ", desc: "実のなる木に共通する管理" },
    { href: "/tochoushi-sentei/", label: "徒長枝の剪定", desc: "真上に伸びる枝の切り方" },
    { href: "/plum-sodatekata/", label: "プラムの育て方", desc: "受粉樹と剪定の時期" },
    { href: "/niwaki-hikuku-suru/", label: "庭木を低くする方法", desc: "数年に分けて高さを下げる手順" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
