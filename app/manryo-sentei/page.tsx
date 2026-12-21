import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/manryo-sentei/";
const A = "text-[#2D7F3E] underline";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const SETAGAYA = "https://www.city.setagaya.lg.jp/documents/4728/29589_7.pdf";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=623";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";

export const metadata: Metadata = {
  title: { absolute: "万両（マンリョウ）の剪定｜時期は4〜5月。伸びて姿が乱れた株は葉のない部分で切り戻す｜お庭のミカタ" },
  description: "万両（マンリョウ）の剪定時期（4〜5月）、伸びすぎた株の切り戻しと取り木、移植を嫌う性質、実の黒ずみの原因を、熊本市・世田谷区・大和市の資料と新潟県都市緑花センターの回答をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "万両（マンリョウ）の剪定",
    description: "万両の剪定は4〜5月が目安です。伸びすぎた株は、葉のない部分で切り戻して丈を低くします。",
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
  slug: "manryo-sentei",
  published: "2026-12-22",
  updatedLabel: "2026年12月22日",
  h1: "万両（マンリョウ）の剪定｜時期は4〜5月、伸びすぎた株は切り戻しか取り木で低くする",
  breadcrumbLabel: "万両（マンリョウ）の剪定",
  tagChips: ["マンリョウ", "万両", "常緑低木", "赤い実", "日陰"],
  ldHeadline: "万両（マンリョウ）の剪定｜時期は4〜5月、伸びすぎた株は切り戻しか取り木で低くする",
  ldDescription: "万両の剪定は4〜5月が目安です。伸びすぎた株は、葉のない部分で切り戻して丈を低くします。",
  lead: (<>
    <p className="mb-4">万両（マンリョウ）の剪定時期は、熊本市のガイドラインで<Hl>4〜5月</Hl>とされています。同じ表の備考には、乾燥や照り返しの強い場所では生育が悪いとあります（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（令和5年8月）</a>、2026年12月22日確認）。</p>
    <p className="mb-4">枝が伸びて葉が先端にしか残らず姿が悪くなった株は、<Hl>葉のついていない部分で切り戻して丈を低くする</Hl>よう回答されています。切り戻す位置は特に選ばないとされています（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A マンリョウ</a>、2026年12月22日確認）。</p>
  </>),
  conclusionTitle: "丈を低くする剪定は春の4〜5月に行い、実がついている時期は切らずに残します。",
  conclusionBody: (<><p className="mt-4">公的な資料に載っている万両の時期と性質は、次のとおりです。</p><>{table(["項目", "時期・内容", "出典"], [["剪定時期", "4〜5月", "熊本市ガイドライン"], ["手入時期", "3月下旬〜4月", "世田谷区 地被類の特性表"], ["実の鑑賞時期", "11〜12月", "世田谷区 地被類の特性表"], ["実の成熟", "11月以降", "大和市 園芸相談の事例"], ["移植", "本来移植が難しい。1〜2年生なら可能で、3月頃を勧める", "大和市 園芸相談の事例"], ["日照", "△（日影を好む）", "世田谷区 地被類の特性表"]])}<p className="text-xs mt-2 text-gray-600">出典：熊本市 公共施設樹木の維持管理ガイドライン「熊本平野部の主要樹種の特徴」、世田谷区 地被類の特性表、大和市 園芸相談の事例《庭木》（いずれも2026年12月22日確認）。日照の記号の意味は、世田谷区の特性表の見方（◎→日照を好む、○→中間（半日影）、△→日影を好む）によります。</p></></>),
  basicsHeading: "万両の性質と、剪定より先に確かめたいこと",
  basicsIntro: (<><p>万両は、剪定で形を作るよりも、植える場所と移植の扱いで状態が決まりやすい低木です。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "ヤブコウジ科の常緑低木", desc: "世田谷区の特性表では、地被類の表に常緑低木として載っています。実は11〜12月に見頃です。" },
    { title: "日陰を好む", desc: "特性表の日照は「△（日影を好む）」です。熊本市のガイドラインも、乾燥や照り返しの強い場所では生育が悪いとしています。" },
    { title: "移植を嫌う", desc: "直根で細根が少ないため移植を嫌い、大きくなると移植は難しいと回答されています。" },
    { title: "種から花まで年数がかかる", desc: "種から育てると、花が咲くまで3年以上（大和市）、実がつくまで4〜5年（新潟県都市緑花センター）かかるとされています。" },
  ],
  stepsHeading: "伸びすぎた万両を低くする手順",
  stepsIntro: <p>春の4〜5月に、株の姿を見ながら進めます。</p>,
  steps: [
    { title: "葉が先端だけに残った茎を選ぶ", desc: "下のほうの葉が落ち、上だけに葉が残った茎が切り戻しの対象です。" },
    { title: "葉のない部分で切り戻す", desc: "丈を低くしたい位置で切ります。切る位置は特に選ばないと回答されています。" },
    { title: "茎を残して株を更新したい場合は取り木を検討する", desc: "草丈が伸びすぎた株は、取り木をかけ、発根後に親株から分ける方法も示されています。親株は下部から新しい芽が出て、枝分かれした株になります。" },
    { title: "切った後は乾燥させない", desc: "乾燥や照り返しに弱いため、切った後も株元が乾きすぎないよう管理します。" },
  ],
  ngHeading: "万両の手入れで避けたいこと",
  ngs: [
    { title: "大きくなった株を夏に移植すること", desc: "7月上旬に50cmほどの木を移植して枯れた例への回答で、大きくなると移植は難しいとされています。動かすなら1〜2年生の小さな株を、3月頃に移します。" },
    { title: "実の黒ずみを放置すること", desc: "実が黒ずむのは、カイガラムシやアブラムシの分泌物にすす病が発生した例が多いと回答されています。黒い部分がこすって取れるなら、カイガラムシの駆除を行います。" },
    { title: "日当たりと照り返しの強い場所に植えること", desc: "生育が悪くなります。半日陰から日陰の場所を選びます。" },
  ],
  proHeading: "実の採り方と増やし方、関連する手入れ",
  proParas: [
    <p key="0">実が残っている株は、7月上旬の相談に対し、さっそく採るよう回答されています。増やす場合は果肉を洗い流してから鉢にまき、土を乾かさないようにします（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">植物Q&A マンリョウ</a>、<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》</a>、2026年12月22日確認）。苗は根鉢を崩さないよう鉢で育ててから植えると、移植の失敗を減らせます。</p>,
    <p key="1">同じく赤い実を楽しむ低木は<Link href="/senryo-sentei/" className={A}>千両の剪定</Link>と<Link href="/nanten-sentei/" className={A}>南天の剪定</Link>、植える場所は<Link href="/hikage-niwa-shokusai/" className={A}>日陰の庭の植栽</Link>、黒いすすの対策は<Link href="/susubyo/" className={A}>すす病の対策</Link>で解説しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月22日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 都市建設局 みどり公園課「公共施設樹木の維持管理ガイドライン」（令和5年8月）</a></li>
<li><a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 地被類の特性表</a></li>
<li><a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a></li>
<li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A マンリョウ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭木の手入れをまとめて業者に相談する",
  ctaText: "万両のような低木は、ほかの庭木の剪定と合わせて依頼すると作業の段取りを組みやすくなります。対象の木の写真を用意し、処分費を含む見積もりを比較してご検討ください。",
  faqHeading: "万両（マンリョウ）の剪定でよくある質問",
  faqs: [
    { q: "万両の剪定時期はいつですか？", a: "熊本市のガイドラインでは4〜5月です。世田谷区の特性表では、手入時期を3月下旬〜4月としています。" },
    { q: "万両が伸びて姿が悪くなりました。", a: "葉のついていない部分で切り戻して丈を低くするよう回答されています。切り戻す位置は特に選ばないとされています。" },
    { q: "万両の実が黒ずんでいます。", a: "カイガラムシやアブラムシの分泌物に、すす病が発生した例が多いとされています。黒い部分がこすって取れるなら、カイガラムシの駆除を行います。" },
    { q: "万両は移植できますか？", a: "本来移植が難しい植物で、移植できるのは1〜2年生ぐらいまでとされています。3月頃の移植が勧められています。" },
  ],
  related: [
    { href: "/senryo-sentei/", label: "千両の剪定", desc: "同じく赤い実を楽しむ低木" },
    { href: "/nanten-sentei/", label: "南天の剪定", desc: "赤い実を楽しむ低木" },
    { href: "/hikage-niwa-shokusai/", label: "日陰の庭の植栽", desc: "半日陰に向く植物" },
    { href: "/susubyo/", label: "すす病の対策", desc: "葉や実が黒くなる原因" },
    { href: "/kaigaramushi-aburamushi/", label: "カイガラムシ・アブラムシの対策", desc: "すす病の原因になる害虫" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
