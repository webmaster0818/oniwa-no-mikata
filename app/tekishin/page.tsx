import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/tekishin/";
const A = "text-[#2D7F3E] underline";
const TOKYO = "https://www.soumu.metro.tokyo.lg.jp/documents/d/soumu/5802_lemon_manual";
const WAKAYAMA = "https://www.pref.wakayama.lg.jp/prefg/070100/070109/gaiyou/002/seikahappyou_d/fil/R6-2.pdf";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";
const NAGOYA = "https://hananowa.city.nagoya.jp/wp-content/uploads/2025/05/%E8%8A%B1%E5%A3%87%E3%81%A5%E3%81%8F%E3%82%8A%E3%81%AE%E3%83%92%E3%83%B3%E3%83%88%EF%BC%91%EF%BC%92%E3%81%8B%E6%9C%88_6%E6%9C%88_%E5%88%87%E3%82%8A%E6%88%BB%E3%81%97%E3%81%A8%E6%8C%BF%E3%81%97%E8%8A%BD.pdf";
const CHIBA = "https://www.pref.chiba.lg.jp/annou/shokubo/documents/r8shishin010520.pdf";
const FUKUOKA = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "摘心とは｜伸びている枝の先を摘み、長さを止めて枝を充実させる作業。庭木・果樹3種の時期と残す長さ｜お庭のミカタ",
  },
  description:
    "摘心の目的と、切り戻し・芽かきとの違い、レモン・サンショウ・フジでの時期と残す長さを、東京都小笠原亜熱帯農業センター・和歌山県果樹試験場・大和市などの資料をもとに整理しました。摘心した枝の片付けと刃物の注意点もまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "摘心とは",
    description:
      "和歌山県果樹試験場の試験では、サンショウの枝を夏に伸長量の1/3程度摘心した区で、翌年の房の重量が15%重くなる傾向がみられました。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const TREE_ROWS: string[][] = [
  ["レモン（小笠原の菊池レモン）", "春枝は3月上旬〜下旬、夏枝は5月下旬〜6月下旬", "12〜15枚ほど葉が開いた時点で、10〜12枚を残して摘む", "東京都小笠原亜熱帯農業センター"],
  ["サンショウ（ブドウサンショウ）", "7月下旬", "伸びた長さの1/3程度を摘む", "和歌山県果樹試験場"],
  ["フジ（鉢から地植えにして花が咲かない場合）", "8〜9月", "枝先を摘む。伸びるだけ伸ばして冬に切る", "大和市"],
];

const tree = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">木</th>
          <th className="border px-2 py-2 text-left">時期</th>
          <th className="border px-2 py-2 text-left">摘む長さ・残す長さ</th>
          <th className="border px-2 py-2 text-left">資料</th>
        </tr>
      </thead>
      <tbody>
        {TREE_ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">2026年12月15日に3つの資料（いずれもPDF）を開き、当サイトで木ごとに並べました。レモンの時期は小笠原での栽培のもので、本州では枝の伸びる時期が遅くなります。</p>
  </div>
);

const DIFF_ROWS: string[][] = [
  ["摘心", "伸びている枝の先を摘み、枝の伸びを止める。枝葉の充実を促し、次の枝の発生を促す", "東京都小笠原亜熱帯農業センター"],
  ["芽かき", "1つの芽から複数出た新しい枝を、1本に整理する", "東京都小笠原亜熱帯農業センター"],
  ["切り戻し", "伸びた枝や茎の1/2〜1/3程度を切る。株の大きさと形を整え、風通しをよくする", "なごや花の環ネット"],
];

const diff = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">作業</th>
          <th className="border px-2 py-2 text-left">内容</th>
          <th className="border px-2 py-2 text-left">資料</th>
        </tr>
      </thead>
      <tbody>
        {DIFF_ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">2026年12月15日に2つの資料（いずれもPDF）を開き、当サイトで作業ごとに要約しました。切り戻しは草花についての説明です。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "tekishin",
  published: "2026-12-15",
  updatedLabel: "2026年12月15日",
  h1: "摘心とは｜伸びている枝の先を摘み、長さを止めて枝を充実させる作業。庭木・果樹3種の時期と残す長さ",
  breadcrumbLabel: "摘心とは",
  tagChips: ["摘心", "摘芯", "芽かき", "切り戻し", "果樹"],
  ldHeadline: "摘心とは｜伸びている枝の先を摘み、長さを止めて枝を充実させる作業。庭木・果樹3種の時期と残す長さ",
  ldDescription: "摘心の目的、切り戻し・芽かきとの違い、庭木・果樹での時期と残す長さを、公的な資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        摘心（摘芯）は、伸びている枝や茎の先を摘み、長く伸びるのを止める作業です。東京都小笠原亜熱帯農業センターの資料は、レモンの春枝を摘心すると<Hl>枝葉が充実し、その後の優良な夏枝の発生を促すことができる</Hl>としています（出典：<a href={TOKYO} className={A} target="_blank" rel="noopener noreferrer">東京都小笠原亜熱帯農業センター 小笠原レモン 栽培管理マニュアル（PDF）</a>、2026年12月15日確認）。
      </p>
      <p>
        庭木では、どの枝もまとめて摘むのではなく、木ごとに時期と残す長さを変えます。本記事では、公的な資料で時期と長さを確認できたレモン・サンショウ・フジの3種を例に、切り戻しや芽かきとの違いも含めて整理します。
      </p>
    </>
  ),
  conclusionTitle: "摘心は、伸びている途中の枝の先を摘んで長さを止め、枝を充実させる作業です。レモンは葉を10〜12枚残し、サンショウは7月下旬に伸びた長さの1/3程度、フジは8〜9月に枝先を摘みます。",
  conclusionBody: (
    <>
      <p className="mt-4">木ごとの時期と長さは次のとおりです。</p>
      {tree}
      <p className="mt-4">似た作業との違いは次のとおりです。</p>
      {diff}
    </>
  ),
  basicsHeading: "摘心について確認しておきたい4つの点",
  basicsIntro: <p>摘心の効果と注意点を、資料から整理しました。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "枝が長く伸びすぎるのを防ぐ",
      desc: "東京都の資料は、摘心しないと春枝が1本のまま先端だけ伸びて長大になり、樹形を乱すとしています。",
    },
    {
      title: "次の枝が複数出る",
      desc: "東京都の資料は、摘心により春枝が充実し、優良な夏枝が複数発生するとしています。枝数を増やして低い位置で茂らせたい木に向きます。",
    },
    {
      title: "翌年の実に影響する",
      desc: "和歌山県果樹試験場の試験では、サンショウの房あたりの重量が、摘心した区で6.9g、しない区で6.0gとなり、15%重くなる傾向がみられました。",
    },
    {
      title: "葉が早く硬くなる",
      desc: "東京都の資料は、勢いの強い枝が伸び続けると新葉の硬化が遅れ、ミカンハモグリガの防除期間が長くなるとしています。摘心はレモンの虫の対策にもつながります。",
    },
  ],
  stepsHeading: "庭木の摘心の手順",
  stepsIntro: <p>枝の見分けから片付けまでの流れに沿って整理しました。</p>,
  steps: [
    {
      title: "伸び続けている枝を見つける",
      desc: "先端が柔らかく、ほかの枝より長く伸びている新しい枝を選びます。東京都の資料によると、小笠原のレモンの春枝は3月中旬に自然に伸びを止め、止まらない勢いの強い枝が摘心の対象になります。",
    },
    {
      title: "同じ場所から出た枝を先に整理する",
      desc: "1つの芽から複数の枝が出ている場合は、芽かきで1本にします。東京都の資料は、弱い枝や発生角度の悪い枝を優先して取り、遅れると硬くなるため早めに行うとしています。",
    },
    {
      title: "木に合わせて残す長さを決める",
      desc: "レモンは葉を10〜12枚残し、サンショウは伸びた長さの1/3程度を摘みます。資料のない木では、一度に短くせず、先端だけを摘んで様子を見ます。",
    },
    {
      title: "清潔なはさみで枝先を切る",
      desc: "柔らかい先端は指でも摘めます。はさみを使う場合は、病気の疑いがある株を最後にし、刃を清潔に保ちます。",
    },
    {
      title: "摘んだ枝先を片付ける",
      desc: "千葉県の病害虫防除指針は、オオタバコガの対策として、新芽や花蕾には卵や若い幼虫がいることが多いため、摘心した側枝や蕾は外に持ち出して処分するとしています。",
    },
  ],
  ngHeading: "摘心で避けたいこと",
  ngs: [
    {
      title: "花芽のできる時期に一律に摘むことは避けます",
      desc: "枝先に花芽を付ける木では、摘む時期によって翌年の花が減ります。木ごとの剪定時期を確かめてから作業します。",
    },
    {
      title: "フジのつるを伸びる度に切ることは避けます",
      desc: "大和市の事例は、花が咲かないフジについて、つるは伸びる度に切ってはいけないとし、8〜9月に枝先を摘心し、冬に切ると回答しています。",
    },
    {
      title: "病気の株と同じ刃物を続けて使うことは避けます",
      desc: "福岡県の資料は、キクのわい化病について、摘心や芽つみなどの作業での接触や刃物を介して、汁液で伝染するとしています。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      高い位置の枝先を摘む必要がある木や、伸びすぎて樹形が乱れた木は、摘心では整えられないため、剪定を業者に相談してください。長く伸びた枝の扱いは<Link href="/tochoushi-sentei/" className={A}>徒長枝の剪定</Link>に整理しています。
    </p>,
    <p key="2">
      木ごとの詳しい手入れは、<Link href="/sansho-sentei/" className={A}>山椒（サンショウ）の剪定</Link>・<Link href="/fuji-sentei/" className={A}>フジの剪定</Link>・<Link href="/lemon-sodatekata/" className={A}>レモンの木の育て方</Link>をご覧ください。サンショウの試験は和歌山県（<a href={WAKAYAMA} className={A} target="_blank" rel="noopener noreferrer">和歌山県果樹試験場 サンショウにおける摘心の影響（PDF）</a>）、フジの回答は大和市（<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>）、刃物による伝染は福岡県（<a href={FUKUOKA} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a>）の資料によります（いずれも2026年12月15日確認）。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月15日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={TOKYO} className={A} target="_blank" rel="noopener noreferrer">東京都小笠原亜熱帯農業センター 小笠原レモン 栽培管理マニュアル（PDF）</a></li>
        <li><a href={WAKAYAMA} className={A} target="_blank" rel="noopener noreferrer">和歌山県果樹試験場 サンショウにおける摘心の影響（PDF）</a></li>
        <li><a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a></li>
        <li><a href={NAGOYA} className={A} target="_blank" rel="noopener noreferrer">なごや花の環ネット 花壇づくりのヒント12か月 6月 切り戻しと挿し芽（PDF）</a></li>
        <li><a href={CHIBA} className={A} target="_blank" rel="noopener noreferrer">千葉県 病害虫防除指針 花植木（PDF）</a></li>
        <li><a href={FUKUOKA} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "伸びすぎた庭木の剪定を業者に相談する",
  ctaText: "枝先を摘むだけでは整えられない木の剪定は、対応できる業者を比較して相談できます。",
  faqHeading: "摘心とはでよくある質問",
  faqs: [
    {
      q: "摘心と剪定はどう違いますか？",
      a: "剪定は枝を切って木の形や大きさを整える作業全体を指し、摘心はそのうち、伸びている途中の枝の先を摘んで長さを止める作業です。",
    },
    {
      q: "摘心と切り戻しはどう違いますか？",
      a: "摘心は枝先だけを摘みます。切り戻しについて、なごや花の環ネットの資料は、伸びた枝や茎の1/2〜1/3程度を切る作業とし、草花の適期を梅雨前または夏の終わり頃としています。",
    },
    {
      q: "摘心するとどのような効果がありますか？",
      a: "東京都の資料は、レモンの枝葉の充実と優良な夏枝の発生を、和歌山県の試験は、サンショウの翌年の房の粒数と重量が増える傾向を挙げています。",
    },
    {
      q: "サンショウの摘心はいつ行いますか？",
      a: "和歌山県果樹試験場の試験では、乾燥サンショウの収穫時にあたる7月下旬に、枝の伸長量の1/3程度を摘心しています。",
    },
    {
      q: "摘んだ枝先は株元に置いてもよいですか？",
      a: "千葉県の病害虫防除指針は、新芽や花蕾には害虫の卵や幼虫がいることが多いとして、外に持ち出して処分するとしています。庭でも集めて処分してください。",
    },
  ],
  related: [
    { href: "/sansho-sentei/", label: "山椒（サンショウ）の剪定", desc: "冬の軽い剪定と夏の摘心" },
    { href: "/fuji-sentei/", label: "フジの剪定", desc: "花が咲かないときのつるの扱い" },
    { href: "/lemon-sodatekata/", label: "レモンの木の育て方", desc: "植え付け・寒さ対策・剪定" },
    { href: "/kyou-sentei/", label: "強剪定とは", desc: "太い枝まで切る剪定" },
    { href: "/sentei-towa/", label: "剪定とは", desc: "目的と時期の基本" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
