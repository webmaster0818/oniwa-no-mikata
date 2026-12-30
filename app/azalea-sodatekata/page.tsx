import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/azalea-sodatekata/";
const A = "text-[#2D7F3E] underline";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=16";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "アザレアの育て方｜花後すぐに枝を1/3〜1/2切り戻し、鹿沼土で植え替える。つぼみの虫は7〜9月に防ぐ｜お庭のミカタ",
  },
  description:
    "アザレアの鉢植えを翌年も咲かせる手入れを、新潟県都市緑花センターの相談事例と大和市の園芸相談をもとに整理しました。花後の切り戻しと植え替え、用土、肥料の開始時期、冬の置き場所、花つきが悪い原因を表で確認できます。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "アザレアの育て方",
    description: "花後の切り戻しと植え替えを毎年行い、新しい枝を育てることが、翌年も花を咲かせる要点です。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const YEAR: string[][] = [
  ["1〜3月", "花を楽しむ・花後の作業", "保温できる室内では1月下旬頃から植え替えと切り戻しができる"],
  ["4月頃", "植え替え・切り戻し", "暖房のない環境での目安。霜の心配がなくなったら戸外へ"],
  ["植え替えの約1か月後〜秋", "肥料", "油かすなどを月1回程度"],
  ["7〜9月", "つぼみの虫の防除", "花芽ができる時期。枝先は切らない"],
  ["霜が降りる頃", "室内へ移す", "戸外で冬を越せる品種もある"],
];

const CAUSE: string[][] = [
  ["花つきが年々悪くなる", "植え替えをせず、根が詰まっている", "花後に根鉢の1/3ほどを崩して植え替える"],
  ["葉は茂るが花が少ない", "切り戻しが遅く、花芽を落とした", "翌年は花後すぐに切る"],
  ["つぼみが傷んで咲かない", "ツボミムシの被害", "7〜9月に殺虫剤で防除する"],
  ["葉が黒褐色に傷む", "寒さによる害", "花後に植え替えと刈り込みを行う"],
  ["葉の縁が巻き、形が崩れる", "ダニの被害", "殺ダニ剤を使う。同じ薬剤を続けて使わない"],
  ["葉が白くなる", "乾き、またはグンバイムシ", "水切れと葉裏を確かめる"],
];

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
  slug: "azalea-sodatekata",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "アザレアの育て方｜花後すぐに枝を1/3〜1/2切り戻し、鹿沼土で植え替える",
  breadcrumbLabel: "アザレアの育て方",
  tagChips: ["アザレア", "鉢植え", "植え替え", "切り戻し", "ツツジ"],
  ldHeadline: "アザレアの育て方｜花後すぐに枝を1/3〜1/2切り戻し、鹿沼土で植え替える",
  ldDescription: "アザレアを翌年も咲かせるための切り戻し・植え替え・肥料・冬越しを、緑花センターと自治体の相談事例をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        アザレアを翌年も咲かせる要点は、花後の作業です。新潟県都市緑花センターは、<Hl>植え替えと切り戻しを毎年行い、新しい枝をしっかり育てることが花を多くつけるポイント</Hl>と回答しています。枝は1/3〜1/2を切り詰め、根鉢も1/3ほどを取り除きます（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A アザレア</a>、2026年12月16日確認）。
      </p>
      <p>
        花芽は、花後に伸びた新しい枝の先に夏の間にできます。<Hl>秋に形を整えると、できた花芽を切り落とします</Hl>。作業が遅れた年は、深く切らずに翌年の花後を待ちます。
      </p>
    </>
  ),
  conclusionTitle: "花がほぼ終わったら、切り戻しと植え替えを同じ時期に済ませます。約1か月後から秋まで月1回の肥料を続け、夏以降は枝先を切らずに育てます。",
  conclusionBody: (
    <>
      <p className="mt-4">鉢植えの1年の作業は次のとおりです。</p>
      {table(["時期", "作業", "内容"], YEAR)}
      <p className="text-xs mt-2 text-gray-600">新潟県都市緑花センターの複数の回答をもとに、当サイトで時期の順に並べました（2026年12月16日確認）。開花と作業の時期は、室温と地域で変わります。</p>
    </>
  ),
  basicsHeading: "アザレアの性質と、花が咲かない原因",
  basicsIntro: (
    <>
      <p>花つきや葉に異常がある場合は、次の表で原因を確かめます。</p>
      {table(["症状", "考えられる原因", "対応"], CAUSE)}
      <p className="text-xs mt-2 text-gray-600">
        出典：新潟県都市緑花センター 植物Q&A アザレア、<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>（いずれも2026年12月16日確認）
      </p>
    </>
  ),
  basicsLabel: "性質",
  basics: [
    {
      title: "温室用に改良されたツツジの仲間",
      desc: "ツツジの仲間のうち、ベルギーなどで温室用に育種されたグループがアザレアと呼ばれてきました。似た形のものが多く、見た目だけで庭のツツジと区別するのは難しいとされています。",
    },
    {
      title: "寒さへの強さは品種で異なる",
      desc: "霜が降りる頃に室内へ移すのが基本ですが、戸外で冬を越せる品種もあります。購入時のラベルで品種名を確かめ、分からない場合は室内で冬を越します。",
    },
    {
      title: "ほかのツツジ類と同じ用土で育つ",
      desc: "植え替えの用土は、鹿沼土だけでも育ちます。ピートモスを少し混ぜる方法や、鹿沼土と赤玉土の中〜小粒を混ぜる方法も回答に挙げられています。",
    },
    {
      title: "花はほぼ終わるまで楽しめる",
      desc: "購入した鉢は、ほとんどの花が終わりに近づく頃まで咲かせておいて構いません。その後、株全体を2/3ほどの大きさに切り詰めます。",
    },
  ],
  stepsHeading: "花後の切り戻しと植え替えの手順",
  stepsIntro: <p>切り戻しと植え替えは、同じ日に続けて行えます。根を減らす分だけ枝も減らし、葉から失われる水を抑えます。</p>,
  steps: [
    {
      title: "株全体を2/3から半分の大きさに切る",
      desc: "枝ごとに長さを変えず、丸い形を保つように切り詰めます。枯れた枝と、内側で絡んだ細い枝は元から取り除きます。",
    },
    {
      title: "鉢から抜き、根鉢を1/3ほど崩す",
      desc: "鉢の形に固まった根を、底と周りからほぐします。長く植え替えていない鉢は、細い根が密に詰まっています。",
    },
    {
      title: "新しい鹿沼土を隅まで入れる",
      desc: "根と鉢の間に空洞が残ると、水が行き渡りません。割り箸などで軽く差し込みながら、土を足します。",
    },
    {
      title: "霜の心配がなくなったら戸外へ出す",
      desc: "室内で作業した鉢は、急に強い日差しへ当てず、明るい日陰から慣らします。",
    },
    {
      title: "約1か月後から肥料を始める",
      desc: "油かすを月1回ほど、秋まで続けます。白いカビが生えるのは油かすが分解するときの現象で、株に害はありません。気になる場合は、ゆっくり効く化成肥料に替えます。",
    },
  ],
  ngHeading: "アザレアの手入れで避けたいこと",
  ngs: [
    {
      title: "夏以降に枝先を刈り込むことは避けます",
      desc: "新しい枝の先に花芽ができる時期です。伸びた枝が気になっても、翌年の花後まで残します。",
    },
    {
      title: "何年も同じ土で育てることは避けます",
      desc: "同センターは、最低でも2年に1回は植え替えが必要としています。購入から3年たって花つきが悪くなった鉢では、根詰まりが原因と回答しています。",
    },
    {
      title: "同じ薬剤を続けて使うことは避けます",
      desc: "ダニは薬剤に抵抗性をもつことがあります。種類の異なる薬剤を順に使い、製品ラベルの対象植物と回数を守ります。",
    },
  ],
  proHeading: "庭に植えたツツジの仲間との見分けと相談先",
  proParas: [
    <p key="1">
      庭に植えられた株で名前が分からない場合は、アザレアに限定せず、<Link href="/tsutsuji-satsuki-teire/" className={A}>ツツジ・サツキの剪定</Link>と同じ考え方で花後に刈り込みます。大和市の園芸相談も、アザレアの刈り込みは花が終わってから行い、大きさと形を整えるよう回答しています。葉が白くかすれている場合は、<Link href="/tsutsuji-gunbai/" className={A}>ツツジグンバイ</Link>の防除時期も確認してください。
    </p>,
    <p key="2">
      鉢植えの手入れは家庭で行えます。庭植えの株が何本もあり、花後の短い期間に刈り込みが終わらない場合は、業者への依頼を検討します。作業日は、開花が終わる時期を伝えて早めに決めておきます。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A アザレア</a></li>
        <li><a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭のツツジ類の刈り込みを業者に相談する",
  ctaText: "ツツジの仲間は、花後の限られた時期に刈り込みが集中します。時期を指定して依頼できる庭の業者を比較してご検討ください。",
  faqHeading: "アザレアの育て方でよくある質問",
  faqs: [
    {
      q: "アザレアは花が終わったらどうしますか？",
      a: "枝を1/3〜1/2切り詰め、鹿沼土で植え替えます。暖房のない環境では4月頃が目安です。",
    },
    {
      q: "アザレアの植え替えは毎年必要ですか？",
      a: "毎年行うと花つきがよくなります。間隔をあける場合でも、2年に1回は植え替えます。",
    },
    {
      q: "肥料はいつから与えますか？",
      a: "植え替えから約1か月後が目安です。新潟県都市緑花センターには、1週間〜10日たっていれば与えるとした回答もあり、新芽の動きを見て始めます。",
    },
    {
      q: "アザレアは外で冬を越せますか？",
      a: "品種によります。霜が降りる頃に室内へ移すのが安全です。葉が黒褐色に傷んだ場合は、寒さによる害が考えられます。",
    },
    {
      q: "秋に剪定してしまった場合はどうなりますか？",
      a: "枝先の花芽を落としているため、翌春の花は少なくなります。残った枝を育て、次の花後に切り戻しと植え替えを行います。",
    },
  ],
  related: [
    { href: "/brush-no-ki-sentei/", label: "ブラシの木の剪定", desc: "花後の切り方と、寒さで傷んだ枝の扱い" },
    { href: "/kalmia-sodatekata/", label: "カルミアの育て方", desc: "酸性の土と花後の手入れ、毒性" },
    { href: "/shakunage-sodatekata/", label: "シャクナゲの育て方", desc: "植え替えの時期・用土・花が咲かない原因" },
    { href: "/calluna-sodatekata/", label: "カルーナの育て方", desc: "酸性土を好むツツジ科の低木" },
    { href: "/tsutsuji-satsuki-teire/", label: "ツツジ・サツキの剪定", desc: "花が終わった直後に切る理由" },
    { href: "/tsutsuji-gaichu/", label: "ツツジ・サツキの害虫", desc: "つぼみや葉を食べる虫の見分け方" },
    { href: "/tsutsuji-satsuki-chigai/", label: "ツツジとサツキの違い", desc: "咲く時期と剪定の期限" },
    { href: "/shakunage-sentei/", label: "シャクナゲの剪定", desc: "同じツツジ科の花木" },
    { href: "/hachiue-jiue-uekae/", label: "鉢植えから地植えへの植え替え", desc: "庭に下ろす前の確認事項" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
