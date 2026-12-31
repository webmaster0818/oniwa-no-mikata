import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/tsuwabuki-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "ツワブキの育て方｜植え付けは4〜5月か9〜10月。花が咲かないときは日当たりと肥料を見直す｜お庭のミカタ" },
  description: "ツワブキの植え付け時期・1㎡当たりの株数と、花が咲かない・株が消えていく原因を解説します。新潟県都市緑花センターに寄せられた相談7件を、症状ごとに表で比べられます。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ツワブキの育て方",
    description: "ツワブキは日陰でも葉が育ちますが、花が咲かない株は日当たりと肥料を見直します。",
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
  slug: "tsuwabuki-sodatekata",
  published: "2026-12-17",
  updatedLabel: "2026年12月17日",
  h1: "ツワブキの育て方｜半日陰から日陰で育つが、花を咲かせるなら日の当たる時間を確保する",
  breadcrumbLabel: "ツワブキの育て方",
  tagChips: ["ツワブキ", "日陰", "下草", "花が咲かない", "常緑多年草"],
  ldHeadline: "ツワブキの育て方｜半日陰から日陰で育つが、花を咲かせるなら日の当たる時間を確保する",
  ldDescription: "ツワブキは日陰でも葉が育ちますが、花が咲かない株は日当たりと肥料を見直します。",
  lead: (<>
    <p className="mb-4">ツワブキは、<Hl>4〜5月か9〜10月に、水はけのよい半日陰へ植える</Hl>と育てやすい常緑の多年草です。世田谷区の樹種一覧では、日照の欄が半日陰から日陰、黄色い花の時期が10〜12月と示されています（出典：<a href="https://www.city.setagaya.lg.jp/documents/4728/29589_7.pdf" className={A} target="_blank" rel="noopener noreferrer">世田谷区 樹種一覧</a>、2026年12月17日確認）。</p>
    <p className="mb-4">日陰に耐える草ですが、花つきは別の問題です。何年も咲かない株の相談に、新潟県都市緑花センターは<Hl>日当たり不足が第一の原因</Hl>と考えられると回答した例があります。葉が大きく茂っている株では、肥料を控えて乾かし気味に育てる方法も挙げています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=418" className={A} target="_blank" rel="noopener noreferrer">植物Q&A ツワブキ</a>、2026年12月17日確認）。</p>
  </>),
  conclusionTitle: "葉を楽しむなら半日陰から日陰、花も見たい場合は日の当たる時間がある場所を選びます。どちらの場合も、水がたまる場所は避けます。",
  conclusionBody: (<><p className="mt-4">植える前に確認したい条件を、世田谷区の一覧から抜き出しました。</p><>{table(["項目", "ツワブキ", "作業での使い方"], [["植え付け・移植", "4〜5月、9〜10月", "花の前後の寒い時期を避ける"], ["手入れ", "12〜3月", "咲き終わった茎や傷んだ葉を取り除く"], ["日照", "半日陰〜日陰", "花を優先する株は明るい側へ植える"], ["1㎡当たりの株数", "20〜30株", "株の間隔は約18〜22cm"], ["移植のしやすさ", "時期や方法に注意が必要", "根を乾かさず、掘った日のうちに植える"]])}<p className="text-xs mt-2 text-gray-600">出典：世田谷区 樹種一覧（2026年12月17日確認）。株の間隔は、均等に並べた場合の当サイトの計算です。「作業での使い方」は当サイトの補足です。</p></></>),
  basicsHeading: "花が咲かない・株が弱る原因",
  basicsIntro: (<><p>新潟県都市緑花センターに記録されている7件の相談のうち、4件は花が咲かないという内容、2件は株が衰えるという内容です。葉の様子から、見直す順番を決めます。</p><>{table(["株の様子", "考えられる原因", "挙げられている対応"], [["よそで咲いていた株も、植えると咲かなくなる", "日当たり不足", "日当たりのよい所へ移す。鉢植えで日に当てる"], ["葉が旺盛に茂るが、何年も咲かない", "葉の成長が優先されている", "肥料を控え、乾燥気味に育てる"], ["日当たりのよい南側で、葉ばかり育つ", "葉の成長が続いている", "一度プランターなどに上げる"], ["日陰の湿った所で、年々小さくなる", "植えた場所が合わない", "半日以上日が当たり、水はけのよい所へ植え替える"], ["3年目で消えそうになっている", "水はけの悪い場所への水やりと施肥", "水はけを改善する"]])}<p className="text-xs mt-2 text-gray-600">出典：新潟県都市緑花センター 植物Q&A ツワブキ（2026年12月17日確認）。相談と回答を当サイトで要約しました。原因が特定できなかった相談も1件あり、その回答では一部を株分けして日当たりのよい場所で様子を見る方法が示されています。</p></></>),
  basicsLabel: "性質",
  basics: [
    { title: "一年を通して葉が残る", desc: "キク科の常緑の多年草です。冬も地面を覆うため、落葉樹の下の彩りに使えます。" },
    { title: "秋の終わりに黄色い花が咲く", desc: "花の時期は10〜12月です。ほかの花が少ない季節の庭で目立ちます。" },
    { title: "乾き気味から湿り気のある土まで育つ", desc: "乾湿の幅は広いものの、水が抜けない場所では衰えた例があります。湿り気と水はけの悪さは分けて考えます。" },
    { title: "斑入りの株は葉が茂りすぎにくい場合がある", desc: "同じ庭の相談で、斑入りの株は葉の育ちがほどほどで、花が咲いていたと記録されています。" },
  ],
  stepsHeading: "ツワブキを植える手順",
  stepsIntro: <p>春の植え付けを例に、作業の順番を示します。</p>,
  steps: [
    { title: "雨の後に場所を確認する", desc: "翌日まで水たまりが残る所は候補から外すか、土を盛って周囲より高くします。" },
    { title: "日の当たる時間を見る", desc: "花を咲かせたい株は、午前か午後のどちらかに日が差す位置へ置きます。" },
    { title: "株数を決めて並べる", desc: "一面を覆う場合は1㎡に20〜30株です。大きな葉を見せたい場合は数を減らし、間を空けます。" },
    { title: "根鉢と同じ深さに植える", desc: "葉の付け根が土に埋まらないように高さを合わせ、根の周りに土を詰めます。" },
    { title: "根付くまで水を切らさない", desc: "根が広がった後は、地面が湿っている日の水やりを控えます。" },
  ],
  ngHeading: "ツワブキの手入れで避けたいこと",
  ngs: [
    { title: "花が咲かない株に肥料を足すことは避けます", desc: "葉が茂っている株では、葉の成長がさらに優先されます。まず肥料を止めて様子を見ます。" },
    { title: "水はけの悪い場所へ水と肥料を続けることは避けます", desc: "土と日当たりが合っていても、排水が悪い場所で衰えた相談があります。" },
    { title: "寒さに向かう時期の移植は急がないようにします", desc: "10月中旬の相談では、花の時期で寒くなることを理由に、春まで待つ案が示されています。寒い地域では春を選びます。" },
  ],
  proHeading: "日陰の庭での組み合わせ方",
  proParas: [
    <p key="0">ツワブキは葉が大きいため、細い葉の下草と並べると違いが出ます。世田谷区の一覧で、同じく半日陰から日陰に区分されている下草には、ヤブラン、フッキソウ、キチジョウソウがあります。植える本数の目安は、ヤブランが1㎡に20〜40株、フッキソウが30〜40株です。</p>,
    <p key="1">建物の北側で花つきまで求めると、場所の条件が合わないことがあります。葉の観賞を目的にするか、明るい場所の鉢で咲かせるかを先に決めます。日陰全体の計画は<Link href="/hikage-niwa-shokusai/" className={A}>日陰の庭の植栽</Link>、地面を覆う植物の比較は<Link href="/groundcover-erabikata/" className={A}>グランドカバーの選び方</Link>で確認できます。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月17日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=418" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A ツワブキ</a></li>
<li><a href="https://www.city.setagaya.lg.jp/documents/4728/29589_7.pdf" className={A} target="_blank" rel="noopener noreferrer">世田谷区 樹種一覧（PDF）</a></li>
<li><a href="https://www.city.setagaya.lg.jp/documents/4728/29589_6.pdf" className={A} target="_blank" rel="noopener noreferrer">世田谷区 樹種一覧の項目の見方（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "日陰の庭の植え込みを業者に相談する",
  ctaText: "水はけの改善や下草の植え替えをまとめて行う場合は、日の当たる時間と水がたまる場所を伝え、工事の範囲が分かる見積もりを比較してご検討ください。",
  faqHeading: "ツワブキの育て方でよくある質問",
  faqs: [
    { q: "ツワブキの花が咲かないのはなぜですか？", a: "日当たり不足か、葉の成長が優先されていることが考えられます。葉が大きく茂る株は肥料を控え、日陰の株は明るい場所へ移します。" },
    { q: "ツワブキは日陰でも育ちますか？", a: "育ちます。世田谷区の一覧では半日陰から日陰に区分されています。花つきを重視する場合は、日の差す時間がある場所が向きます。" },
    { q: "ツワブキの植え替え時期はいつですか？", a: "4〜5月か9〜10月です。寒くなるのが早い地域では、秋の遅い時期を避けて春に行います。" },
    { q: "ツワブキは何株植えればよいですか？", a: "地面を覆う場合は、1㎡に20〜30株が目安です。" },
  ],
  related: [
    { href: "/yaburan-sodatekata/", label: "ヤブランの育て方", desc: "2月の葉刈りと、植えた年の水やり" },
    { href: "/fukkiso-sodatekata/", label: "フッキソウの育て方", desc: "日陰に15〜30cm間隔で植える下草" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽の考え方", desc: "日当たりが少ない場所の植物" },
    { href: "/groundcover-erabikata/", label: "グランドカバープランツの選び方", desc: "地面を覆う植物の比較" },
    { href: "/tamaryu-uekata/", label: "タマリュウの植え方", desc: "日陰にも使える細葉の下草" },
    { href: "/kaboku-kaika-teire/", label: "花木の開花を良くする手入れ", desc: "花が咲かない原因" },
    { href: "/niwa-mizuhake/", label: "庭の水はけ", desc: "水たまりが残る場所の改善" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
