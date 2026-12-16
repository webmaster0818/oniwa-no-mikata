import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/ochanoki-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "お茶の木（チャノキ）の剪定｜新芽を摘んだ直後の5〜6月。浅刈り3〜5cm、低くするなら地上30〜50cm｜お庭のミカタ" },
  description: "お茶の木（チャノキ）の剪定時期と切る深さを、奈良県と三重県の茶栽培資料、世田谷区の樹種一覧をもとに整理しました。浅刈り・深刈り・中切り・台切りの違いを表で確認できます。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "お茶の木の剪定",
    description: "お茶の木は、春の新芽を摘んだ直後に剪定します。深く切るほど早い時期に済ませます。",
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
  slug: "ochanoki-sentei",
  published: "2026-12-17",
  updatedLabel: "2026年12月17日",
  h1: "お茶の木（チャノキ）の剪定｜新芽を摘んだ直後の5〜6月に、目的に合わせて深さを決める",
  breadcrumbLabel: "お茶の木の剪定",
  tagChips: ["お茶の木", "チャノキ", "剪定", "生垣", "ツバキ科"],
  ldHeadline: "お茶の木（チャノキ）の剪定｜新芽を摘んだ直後の5〜6月に、目的に合わせて深さを決める",
  ldDescription: "お茶の木は、春の新芽を摘んだ直後に剪定します。深く切るほど早い時期に済ませます。",
  lead: (<>
    <p className="mb-4">お茶の木の剪定は、<Hl>春の新芽（一番茶）を摘んだ直後</Hl>が適期です。世田谷区の樹種一覧も、チャノキの手入れ時期を5〜6月としています。毎年の形の維持なら表面から3〜5cm、樹高を下げるなら地上30〜50cmの太い枝で切ります（出典：<a href="https://www.pref.nara.lg.jp/documents/7643/2_7-9seienkannri-tekisai.pdf" className={A} target="_blank" rel="noopener noreferrer">奈良県 茶 成園の管理</a>・<a href="https://www.city.setagaya.lg.jp/documents/4728/29589_6.pdf" className={A} target="_blank" rel="noopener noreferrer">世田谷区 樹種一覧</a>、2026年12月17日確認）。</p>
    <p className="mb-4">刈り込みに耐える木ですが、生育は遅い部類です。<Hl>深く切るほど早めに行い、回復の期間を長く取ります。</Hl> 新芽を摘まない庭木では、新芽が出る前の春先も選べます。奈良県の資料は、樹勢の回復には一番茶の前が最もよいとしたうえで、収穫の損失を踏まえて一番茶の直後を勧めています。</p>
  </>),
  conclusionTitle: "新芽を摘んだらすぐに切ります。形を保つだけなら浅く、枝が細く混み合った株や高くなった株は、太い枝の位置まで下げます。",
  conclusionBody: (<><p className="mt-4">奈良県は、茶の木の切り方を深さで4つに分けています。</p><>{table(["呼び方", "切る位置", "庭での使い分け"], [["浅刈り", "刈り込み面から3〜5cm下", "毎年の形の維持"], ["深刈り", "刈り込み面から10〜20cm下", "表面の枝が細く混み合ってきた株"], ["中切り（中刈り）", "地上30〜50cmの太い枝", "高くなりすぎた株を低くする"], ["台切り（台刈り）", "地際〜地上10cmくらい", "株元から枝を作り直す"]])}<p className="text-xs mt-2 text-gray-600">名称と切る位置の出典：奈良県 茶 成園の管理（PDF、2026年12月17日確認）。庭での使い分けは、資料の目的をもとに当サイトで整理しました。</p></></>),
  basicsHeading: "お茶の木の性質と、剪定が必要になる状態",
  basicsIntro: (<><p>茶畑では、摘み取りを繰り返すと枝が細く密になり、葉が小さくなるため、深く切って枝を更新します。庭の株でも、次の性質を踏まえて切る深さを決めます。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "ツバキ科の常緑低木", desc: "花は10〜11月に咲く白い花です。花を見たい場合は、秋に枝先を広く刈り込まないようにします。" },
    { title: "刈り込みに耐えるが、伸びは遅い", desc: "深く切った後に元の形へ戻るまで時間がかかります。生垣では、一度に全体を低くせず、区間を分ける方法もあります。" },
    { title: "移植は難しい", desc: "世田谷区の一覧では、移植の難易は最も難しい「△」です。適期は3月中旬〜4月と9月下旬〜10月上旬とされています。大きさは移動ではなく剪定で調整します。" },
    { title: "更新の効果は永続しない", desc: "三重県は、中切りによる更新の効果を3〜5年程度と説明しています。奈良県が勧める中切りの間隔は、8〜10年に1度の目安です。" },
  ],
  stepsHeading: "お茶の木を低く切り戻す手順",
  stepsIntro: <p>樹高を下げる中切りを、庭の株で行う場合の進め方です。浅い刈り込みであれば、3番目の作業だけで済みます。</p>,
  steps: [
    { title: "新芽を摘み終えたら日程を決める", desc: "深い剪定ほど早く行います。夏に入ってからの中切りや台切りは、翌年の新芽が減るため避けます。" },
    { title: "枝をたどり、急に細くなる位置を探す", desc: "表面の細い枝が密に分かれている部分を確認します。必要な太さの枝が残る、分かれ目の下が切る位置の目安です。" },
    { title: "両肩を切ってから上を切る", desc: "三重県は、株の両側を順に切り、最後に頂部を切る方法を例に挙げています。切った枝を片付けながら、3段階程度に分けて下げます。" },
    { title: "枯れ枝と株元の落ち葉を取り除く", desc: "内側に残った枯れ枝を落とし、新しい芽に日が当たるようにします。" },
    { title: "伸びた芽は翌年まで育てる", desc: "切った年は枝数を増やす期間です。新芽を摘まずに残し、形を整える刈り込みは浅くします。" },
  ],
  ngHeading: "お茶の木の剪定で避けたいこと",
  ngs: [
    { title: "秋の早い時期に刈り込むことは避けます", desc: "奈良県の秋整枝は、平均気温が16〜18℃以下になる頃が目安です。早すぎると再び芽が出て、翌年の新芽が減ります。" },
    { title: "毎年続けて低く切ることは避けます", desc: "深い剪定は、枝の更新が必要になった株に行います。毎年の手入れは浅刈りで形を保ちます。" },
    { title: "チャドクガを確かめずに枝へ触れることは避けます", desc: "チャドクガの幼虫は、4〜9月に年2回発生します。抜け殻に触れても炎症を起こすため、葉裏を見てから作業します。" },
  ],
  proHeading: "チャドクガが出た株と、業者への相談",
  proParas: [
    <p key="0">チャドクガは、ツバキやサザンカと同じくチャノキの葉も食べます。発生の初めは葉の裏に固まっているため、その枝を切り取って処分します。枝を剪定しておくと駆除しやすく、予防にもなります（出典：<a href="https://www.city.setagaya.lg.jp/documents/4728/29589_5.pdf" className={A} target="_blank" rel="noopener noreferrer">世田谷区 病害虫の対処</a>、2026年12月17日確認）。手順は<Link href="/chadokuga-kujo/" className={A}>チャドクガの駆除</Link>をご覧ください。</p>,
    <p key="1">生垣が長い場合や、幼虫が木全体に広がっている場合は、業者への依頼を検討します。薬剤を使う場合は、葉をお茶として飲む予定があるかどうかを必ず伝えてください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月17日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href="https://www.pref.nara.lg.jp/documents/7643/2_7-9seienkannri-tekisai.pdf" className={A} target="_blank" rel="noopener noreferrer">奈良県 茶 成園の管理（PDF）</a></li>
<li><a href="https://www.pref.mie.lg.jp/fukyuc/hp/31613030314.htm" className={A} target="_blank" rel="noopener noreferrer">三重県 中切による茶園の更新</a></li>
<li><a href="https://www.city.setagaya.lg.jp/documents/4728/29589_6.pdf" className={A} target="_blank" rel="noopener noreferrer">世田谷区 樹種一覧（PDF）</a></li>
<li><a href="https://www.city.setagaya.lg.jp/documents/4728/29589_5.pdf" className={A} target="_blank" rel="noopener noreferrer">世田谷区 病害虫の対処（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "お茶の木の生垣の刈り込みを業者に相談する",
  ctaText: "作業の時期が新芽の後に限られるため、早めの日程調整が必要です。切る高さと枝の処分費を含めた見積もりを比較してご検討ください。",
  faqHeading: "お茶の木の剪定でよくある質問",
  faqs: [
    { q: "お茶の木の剪定時期はいつですか？", a: "春の新芽を摘んだ直後です。世田谷区の一覧では、チャノキの手入れ時期は5〜6月です。新芽を摘まない株は、新芽が出る前の春先に切る方法もあります。" },
    { q: "お茶の木はどこまで低く切れますか？", a: "茶畑では、地際から地上10cmくらいで切る台切りも行われます。庭で高さを下げる場合は、地上30〜50cmの太い枝で切る中切りが目安です。" },
    { q: "お茶の木は毎年剪定が必要ですか？", a: "形を保つには、刈り込み面から3〜5cmの浅い剪定で整えます。中切りのような深い剪定は、8〜10年に1度が目安です。" },
    { q: "お茶の木の花を咲かせたい場合はどうしますか？", a: "花は10〜11月に咲きます。剪定は5〜6月に済ませ、その後は枝先を残します。" },
  ],
  related: [
    { href: "/chadokuga-kujo/", label: "チャドクガの駆除", desc: "ツバキ科の木に出る毒のある毛虫" },
    { href: "/tsubaki-sazanka-teire/", label: "ツバキ・サザンカの手入れ", desc: "同じツバキ科の剪定時期" },
    { href: "/kantsubaki-ikegaki/", label: "寒椿の生垣", desc: "年1回の刈り込み" },
    { href: "/ikegaki-shurui/", label: "生垣の種類", desc: "樹種ごとの特徴" },
    { href: "/ikegaki-koshin-uekae/", label: "生垣の更新と植え替え", desc: "低く切り直す前の確認" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
