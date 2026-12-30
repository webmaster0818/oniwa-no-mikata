import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/himeringo-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "姫リンゴの剪定｜時期は11〜3月。短い枝を残し、むやみに切らない。実が減る原因は根詰まりと受粉｜お庭のミカタ" },
  description: "姫リンゴの剪定時期と残す枝を、世田谷区の樹種一覧と大和市の園芸相談をもとに解説します。実つきが悪くなった鉢植えの原因（根詰まり・切り方・受粉樹）を表で確認できます。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "姫リンゴの剪定",
    description: "姫リンゴの剪定は11〜3月です。日の当たる充実した枝を残し、枝を横に開かせます。",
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
  slug: "himeringo-sentei",
  published: "2026-12-17",
  updatedLabel: "2026年12月17日",
  h1: "姫リンゴの剪定｜落葉期の11〜3月に、日の当たる充実した短い枝を残して切る",
  breadcrumbLabel: "姫リンゴの剪定",
  tagChips: ["姫リンゴ", "ヒメリンゴ", "剪定", "鉢植え", "実つき"],
  ldHeadline: "姫リンゴの剪定｜落葉期の11〜3月に、日の当たる充実した短い枝を残して切る",
  ldDescription: "姫リンゴの剪定は11〜3月です。日の当たる充実した枝を残し、枝を横に開かせます。",
  lead: (<>
    <p className="mb-4">姫リンゴの剪定は、<Hl>葉が落ちた11月から3月</Hl>に行います。世田谷区の樹種一覧が、ヒメリンゴの手入れ時期として示している期間です（出典：<a href="https://www.city.setagaya.lg.jp/documents/4728/29589_7.pdf" className={A} target="_blank" rel="noopener noreferrer">世田谷区 樹種一覧</a>、2026年12月17日確認）。花は4月、実は10月のため、実を見終えてから切ることになります。</p>
    <p className="mb-4">切る量は少なめにします。大和市の園芸相談は、年々実つきが悪くなる鉢植えについて、<Hl>日当たりのよい充実した枝を残し、むやみに剪定しない</Hl>よう回答しています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《果樹》</a>、2026年12月17日確認）。</p>
  </>),
  conclusionTitle: "落葉期に、枯れた枝・混み合った枝・日の当たらない枝を選んで切ります。花と実のつく短い枝は残し、枝を横に開かせます。",
  conclusionBody: (<><p className="mt-4">姫リンゴの1年と、手入れに向く時期は次のとおりです。</p><>{table(["時期", "木の状態", "手入れ"], [["11〜3月", "落葉して休んでいる", "剪定。枝の混み具合を確認しやすい"], ["2月中旬〜3月、11〜12月上旬", "落葉期", "植え替え・移植"], ["4月", "開花", "別の品種のリンゴの花を近くに置く"], ["10月", "結実", "実つきのよい枝を記録する"]])}<p className="text-xs mt-2 text-gray-600">剪定・移植・開花・結実の時期の出典：世田谷区 樹種一覧（2026年12月17日確認）。</p></></>),
  basicsHeading: "姫リンゴの実つきが悪くなる原因",
  basicsIntro: (<><p>剪定だけで実つきが戻るとは限りません。切る前に、鉢の中の根と、受粉の相手の有無も確かめます。</p><>{table(["状態", "考えられる原因", "対応"], [["花は咲くが実が少ない", "受粉する相手の木がない", "異なる品種のリンゴを鉢植えにし、開花期に近くへ置く"], ["年々、実が減っている鉢植え", "根詰まり、切り方", "植え替える。充実した枝を残す"], ["花芽がつかない", "短い枝が少ない", "枝を下へ引いて横に開かせる。カリの多い肥料を施す"]])}<p className="text-xs mt-2 text-gray-600">出典：大和市 園芸相談の事例《果樹》のヒメリンゴ・リンゴの項（2026年12月17日確認）。花芽の項目は、リンゴの相談への回答です。</p></></>),
  basicsLabel: "性質",
  basics: [
    { title: "1本でも実がなることはある", desc: "新潟県都市緑花センターは、自家受粉しにくいものの、実がならないことはないと回答しています。何もしないと、花の多さに比べて実は少なくなります。" },
    { title: "実は短い枝につく", desc: "花や実をつける短い枝を短果枝と呼びます。真上に勢いよく伸びる枝を減らし、短果枝を残すことが剪定の目的です。" },
    { title: "植え替えは行いやすい木", desc: "世田谷区の一覧では、移植の難易が「◎（移植がしやすく活着がよい）」です。根詰まりが疑われる鉢は、落葉期に植え替えます。" },
    { title: "日当たりのよい場所を好む", desc: "日陰になった枝は充実しにくくなります。剪定では、内側まで光が入る枝の間隔をつくります。" },
  ],
  stepsHeading: "姫リンゴの剪定手順",
  stepsIntro: <p>小さな鉢植えでは、切る枝が数本で済むこともあります。1本切るごとに離れて全体を見ます。</p>,
  steps: [
    { title: "実がついた枝に目印を付ける", desc: "10月の実の時期に、よく実った枝へひもなどを付けておくと、落葉後も見分けられます。" },
    { title: "枯れ枝と重なった枝を元から切る", desc: "付け根で切り、途中で短く切り残さないようにします。" },
    { title: "真上に伸びた長い枝を減らす", desc: "全部を切らず、日当たりを妨げる枝を選びます。残す枝は横向きのものを優先します。" },
    { title: "残した若い枝を横へ誘引する", desc: "ひもで下向きに軽く引き、枝を開かせます。折れないよう、しなる範囲で固定します。" },
    { title: "短い枝の数を確認して終える", desc: "充実した短い枝が残っていれば、そこで作業を止めます。形をそろえる目的で枝先を一律に切ることはしません。" },
  ],
  ngHeading: "姫リンゴの手入れで避けたいこと",
  ngs: [
    { title: "枝先をそろえて刈り込むことは避けます", desc: "生垣のように表面を刈ると、花のつく短い枝も落とします。" },
    { title: "カイヅカイブキなどの近くに置くことは避けます", desc: "リンゴの赤星病の菌は、カイヅカイブキなどビャクシン属の木にも寄生します。近くにある庭では、置き場所を離します。" },
    { title: "未熟な堆肥を株元に使うことは避けます", desc: "庭木が次々に枯れ、根元に白い菌糸があった相談では、白絹病か白紋羽病が疑われました。堆肥は完熟したものを使い、落ち葉や枯れ枝を取り除きます。" },
  ],
  proHeading: "病気が疑われる株と、業者への相談",
  proParas: [
    <p key="0">赤星病の中間宿主がビャクシン属に限られることは、北海道立総合研究機構 林業試験場が説明しています（出典：<a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/byogai.html" className={A} target="_blank" rel="noopener noreferrer">森とみどりのＱ＆Ａ（病害）</a>、2026年12月17日確認）。ヒノキ科でも、ビャクシン属以外の木への感染は記録されていないとされています。</p>,
    <p key="1">株が急に枯れて根元に白い菌糸がある場合は、表土を10cmほど取り除いて入れ替える方法が挙げられています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=540" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A ヒメリンゴ</a>、2026年12月17日確認）。周囲の木にも広がっているときは、植え直す前に造園業者や園芸相談の窓口へご相談ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月17日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href="https://www.city.setagaya.lg.jp/documents/4728/29589_7.pdf" className={A} target="_blank" rel="noopener noreferrer">世田谷区 樹種一覧（PDF）</a></li>
<li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《果樹》（PDF）</a></li>
<li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=540" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A ヒメリンゴ</a></li>
<li><a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/byogai.html" className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのＱ＆Ａ（病虫獣害・病害）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭の果樹の剪定を業者に相談する",
  ctaText: "庭に植えて大きくなった姫リンゴは、実をつける枝の残し方を相談できる業者を選びます。作業の範囲と費用を比較してご検討ください。",
  faqHeading: "姫リンゴの剪定でよくある質問",
  faqs: [
    { q: "姫リンゴの剪定時期はいつですか？", a: "11月から3月です。葉が落ちて枝の重なりが見やすい時期に行います。" },
    { q: "姫リンゴは1本でも実がなりますか？", a: "実がなることはありますが、自家受粉しにくい木です。開花期に別の品種のリンゴを近くに置くと、実つきの改善が見込めます。" },
    { q: "姫リンゴの実が年々減るのはなぜですか？", a: "鉢植えでは根詰まり、切りすぎ、受粉樹がないことが原因として挙げられています。植え替えと枝の残し方を見直します。" },
    { q: "剪定ではどの枝を残しますか？", a: "日当たりのよい場所にある、充実した短い枝です。真上に伸びる枝は減らし、横に開く枝を残します。" },
  ],
  related: [
    { href: "/aronia-sodatekata/", label: "アロニアの育て方", desc: "1本でも実がなる低木の植え場所と枝の更新" },
    { href: "/karin-sentei/", label: "カリンの剪定", desc: "花の咲く古い枝の残し方と鉢植えの切り詰め" },
    { href: "/ringo-sentei/", label: "りんごの剪定", desc: "切る枝の見分け方と若い木の仕立て方" },
    { href: "/kaido-sentei/", label: "カイドウの剪定", desc: "同じバラ科の花木" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/sanzashi-sodatekata/", label: "サンザシの育て方", desc: "花が咲かない鉢の植え替え" },
    { href: "/kinenju-osusume/", label: "記念樹のおすすめ10種", desc: "花と実を楽しむ木" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種による違い" },
    { href: "/plum-sodatekata/", label: "プラム（スモモ）の育て方", desc: "受粉の相手と剪定時期" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
