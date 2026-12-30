import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kiwi-sentei/";
const A = "text-[#2D7F3E] underline";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=157";
const SAGA = "https://www.pref.saga.lg.jp/kiji00323150/3_23150_14_saganokaju201112_rakuyoukajunosentei.pdf";
const GIFU = "https://www.pref.gifu.lg.jp/uploaded/attachment/396389.pdf";

export const metadata: Metadata = {
  title: { absolute: "キウイの剪定｜時期は落葉後〜1月。実がなった部分の先に2〜3芽を残して切る｜お庭のミカタ" },
  description: "キウイフルーツの剪定時期（落葉後〜1月、遅くても2月初旬）と、実がなった枝・ならなかった枝・徒長枝の切り方、実がならなくなる切り方を、新潟県都市緑花センター・佐賀県・岐阜県の資料をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "キウイの剪定",
    description: "キウイの剪定は落葉後から1月が目安です。実がなった部分には翌年の芽がないため、その先に2〜3芽を残して切ります。",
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
  slug: "kiwi-sentei",
  published: "2026-12-22",
  updatedLabel: "2026年12月22日",
  h1: "キウイの剪定｜時期は落葉後から1月、実がなった部分の先に芽を残して切る",
  breadcrumbLabel: "キウイの剪定",
  tagChips: ["キウイ", "マタタビ科", "つる性", "落葉果樹", "冬の剪定"],
  ldHeadline: "キウイの剪定｜時期は落葉後から1月、実がなった部分の先に芽を残して切る",
  ldDescription: "キウイの剪定は落葉後から1月が目安です。実がなった部分には翌年の芽がないため、その先に2〜3芽を残して切ります。",
  lead: (<>
    <p className="mb-4">キウイの剪定は、葉が落ちた後の冬に行い、<Hl>1月中</Hl>に終えるのが目安です。佐賀県果樹試験場は、樹液が早く動き始めるため1月にはすべて終了するよう案内しています（出典：<a href={SAGA} className={A} target="_blank" rel="noopener noreferrer">佐賀県果樹試験場 落葉果樹のせん定・管理</a>、2026年12月22日確認）。</p>
    <p className="mb-4">今年<Hl>実がなった部分には、翌年の芽がありません</Hl>。新潟県都市緑花センターは、その先の部分に2〜3芽を残して切るよう回答しています。実がなった部分だけを残して短く切ると、翌年の実がなくなります（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A キウイ</a>、2026年12月22日確認）。</p>
  </>),
  conclusionTitle: "実がなった位置を確かめ、その先に2〜3芽を残して切ります。",
  conclusionBody: (<><p className="mt-4">枝の種類ごとの切り方は次のとおりです。</p><>{table(["枝の種類", "切り方", "出典"], [["今年、実がなった枝", "実がなった部分の先に2〜3芽を残して切る", "新潟県都市緑花センター"], ["今年、実がならなかった枝", "7〜8節を残して切る", "新潟県都市緑花センター"], ["2〜3年使った枝", "付け根を少し残して切り、新しい枝に更新する", "新潟県都市緑花センター"], ["先端が巻いている枝", "巻いている部分まですべて切り戻す", "佐賀県果樹試験場"], ["2.5m以上の長い徒長枝", "更新に使う枝を除いて切る", "佐賀県果樹試験場"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A</a>、<a href={SAGA} className={A} target="_blank" rel="noopener noreferrer">佐賀県果樹試験場の資料</a>（2026年12月22日確認）。佐賀県の資料は生産者向けで、品種「ヘイワード」の説明です。</p></></>),
  basicsHeading: "キウイの剪定時期の比較と、実がなる枝の仕組み",
  basicsIntro: (<><p>前の年に伸びた枝の芽から新しい枝が伸び、そこに実がなります。このもとになる枝を結果母枝と呼びます。冬の剪定は、翌年の結果母枝を選んで残す作業です。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "新潟県都市緑花センターの時期", desc: "基本の剪定は1〜2月で、遅くならないこととしています。" },
    { title: "佐賀県果樹試験場の時期", desc: "1月にはすべて終了するよう案内しています。" },
    { title: "岐阜県掲載のマニュアルの時期", desc: "落葉後2週間ほど経ってから始め、2月初旬までに終えるとしています。" },
    { title: "残す枝の目安", desc: "佐賀県の資料は、80〜120cmの充実した枝を棚に偏りなく配置するとしています。節の間が詰まった枝が向いています。" },
  ],
  stepsHeading: "キウイの冬剪定の手順",
  stepsIntro: <p>落葉後、棚の上の枝がすべて見える状態になってから始めます。</p>,
  steps: [
    { title: "絡んだ枝と巻いた枝先を外す", desc: "先に大まかな剪定をします。先端が巻いている枝は、巻いている部分まで切り戻します。" },
    { title: "実がなった跡を探す", desc: "今年実がなった部分を枝ごとに確かめ、その先に芽があるかを見ます。" },
    { title: "先に2〜3芽を残して切る", desc: "実がなった部分より先の芽を数えて切ります。実がならなかった枝は7〜8節を残します。" },
    { title: "古い枝を更新する", desc: "2〜3年使った枝は、付け根を少し残して切ります。そこから出る芽を次の枝に育てます。" },
    { title: "残した枝を棚に配置する", desc: "枝が重ならないように間隔を空けて固定し、棚の一部に偏らないようにします。" },
  ],
  ngHeading: "キウイの実がならなくなる切り方",
  ngs: [
    { title: "冬の前に枝先をまとめて切ること", desc: "新潟県都市緑花センターは、数年後に実がならなくなった相談に対し、枝先と一緒に結果母枝を切っていたことを原因に挙げています。" },
    { title: "実がなった部分だけを残して切ること", desc: "その部分には翌年の芽がありません。必ず先の芽を残します。" },
    { title: "絡んだ徒長枝をそのままにすること", desc: "互いに絡み合った徒長枝には実がつきません（新潟県都市緑花センター）。" },
    { title: "春が近づくまで先送りすること", desc: "佐賀県果樹試験場は、樹液の流動が早いことを理由に1月中の終了を案内しています。岐阜県掲載のマニュアルでも、期限は2月初旬です。" },
  ],
  proHeading: "夏に伸びた枝の扱いと、剪定以外で実がならない原因",
  proParas: [
    <p key="0">生育期の5〜6月には、不要な脇芽を取り除きます。実をならせる枝が伸びすぎるときは、7月ごろに10節ほどで先を止めます（新潟県都市緑花センター）。<a href={GIFU} className={A} target="_blank" rel="noopener noreferrer">岐阜県が掲載している栽培マニュアル</a>は、8月以降に出た枝は翌年の結果母枝に適さないため、早めに芽をかくよう案内しています。</p>,
    <p key="1">剪定が合っていても、雄株と雌株の開花時期がずれると実がつきません。新潟県都市緑花センターは、花粉を採って冷蔵庫で保存し、授粉に使う方法を紹介しています。植えた翌年で株が十分に育っていない場合も、花がつかないことがあります。</p>,
    <p key="2">近い種類の<Link href="/sarunashi-sodatekata/" className={A}>サルナシの育て方</Link>、ほかの果樹の手入れは<Link href="/kaju-niwaki-teire/" className={A}>庭の果樹の手入れ</Link>で解説しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月22日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A キウイ</a></li>
        <li><a href={SAGA} className={A} target="_blank" rel="noopener noreferrer">佐賀県果樹試験場「落葉果樹のせん定・管理」（平成23年産の状況にもとづく生産者向け資料）</a></li>
        <li><a href={GIFU} className={A} target="_blank" rel="noopener noreferrer">岐阜県掲載「ほらどキウイフルーツ グリーンな栽培マニュアル」（令和6年1月、生産者向け資料）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "棚の上で絡んだキウイの剪定を業者に相談する",
  ctaText: "頭上の棚での作業になります。枝が絡んで自分で整理できない場合は、果樹の剪定に対応しているか、翌年の実を残す切り方ができるかを確認し、見積もりを比較してご検討ください。",
  faqHeading: "キウイの剪定でよくある質問",
  faqs: [
    { q: "キウイの剪定時期はいつですか？", a: "葉が落ちた後から1月が目安です。佐賀県果樹試験場は1月中の終了、岐阜県掲載のマニュアルは2月初旬までの終了を案内しています。" },
    { q: "キウイの枝はどこで切ればよいですか？", a: "実がなった枝は、実がなった部分の先に2〜3芽を残して切ります。実がならなかった枝は7〜8節を残します。" },
    { q: "キウイの実が急にならなくなったのはなぜですか？", a: "冬の前に枝先を切り、翌年に実をつける枝まで落とした可能性があります。徒長枝が絡み合っている場合や、雄株と雌株の開花がずれた場合も実がつきません。" },
    { q: "夏に伸びすぎたつるは切ってもよいですか？", a: "不要なつるはかき取って構いません。残すつるは重ならないように誘引します。実をならせる枝は7月ごろに10節ほどで先を止めます。" },
  ],
  related: [
    { href: "/akebi-saibai/", label: "アケビの栽培", desc: "別の系統を近くに植える理由と、花後の剪定" },
    { href: "/popo-sodatekata/", label: "ポポーの育て方", desc: "違う品種を2本植える理由と人工授粉" },
    { href: "/budou-sentei/", label: "ぶどうの剪定", desc: "冬に2〜3芽残す切り方" },
    { href: "/sarunashi-sodatekata/", label: "サルナシの育て方", desc: "キウイと同じマタタビ科のつる性果樹" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れ", desc: "実がならない原因と年間の管理" },
    { href: "/tochoushi-sentei/", label: "徒長枝の剪定", desc: "勢いよく伸びる枝の切り方" },
    { href: "/ichijiku-saibai/", label: "イチジクの栽培", desc: "冬に剪定する落葉果樹" },
    { href: "/fuji-sentei/", label: "フジの剪定", desc: "棚で育てるつる性の花木" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
