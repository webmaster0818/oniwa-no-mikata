import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/sakura-fuyashikata/";
const A = "text-[#2D7F3E] underline";
const HRO = "https://www.hro.or.jp/forest/research/fri/database/qandaitiran/zousyoku.html";
const HANA = "https://www.hananokai.or.jp/wp/wp-content/themes/hananokai/images/sakura/sakura-plant/uekaka_sodatekata.pdf";
const FAQ = "https://www.hananokai.or.jp/sakura/sakuramihonen-faq/";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "桜の増やし方｜ソメイヨシノや八重桜は接ぎ木、エゾヤマザクラはタネ。先に種類を確かめる｜お庭のミカタ",
  },
  description:
    "桜の増やし方を、北海道立総合研究機構 林業試験場の「森とみどりのQ&A」、日本花の会の植え方・育て方マニュアル、大和市の園芸相談の事例をもとに整理しました。種類ごとの方法、タネをまく時期、芽接ぎの時期を表にまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "桜の増やし方",
    description:
      "道総研 林業試験場は、エゾヤマザクラとチシマザクラは通常タネで、ソメイヨシノ・サトザクラ類・シダレザクラなどは接ぎ木で増やすとしています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const HOW_ROWS: string[][] = [
  ["エゾヤマザクラ、チシマザクラ", "タネ", "通常の方法。エゾヤマザクラなどでは一部で組織培養も行われている"],
  ["ソメイヨシノ", "接ぎ木", "交配品種のため、タネで増やすことはできない"],
  ["サトザクラ類（通称ヤエザクラ）", "接ぎ木", "交配品種のため、タネで増やすことはできない"],
  ["シダレザクラ", "接ぎ木", "接ぎ木では元の木と同じ性質の苗ができる"],
];

const how = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">桜の種類</th>
          <th className="border px-2 py-2 text-left">増やし方</th>
          <th className="border px-2 py-2 text-left">備考</th>
        </tr>
      </thead>
      <tbody>
        {HOW_ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">北海道立総合研究機構 林業試験場「森とみどりのQ&A（緑化樹・増殖）」のQ1・Q28の回答を、2026年12月15日に当サイトで種類ごとに並べました。</p>
  </div>
);

const WHEN_ROWS: string[][] = [
  ["エゾヤマザクラの実を採る", "黒くなって枝に付いているときに採る", "道総研 林業試験場"],
  ["タネをまく", "採取してすぐ、またはその年の9〜10月ごろ（エゾヤマザクラは9月下旬〜10月上旬）", "道総研 林業試験場"],
  ["芽接ぎ", "普通は6〜7月と回答した事例と、8〜9月と回答した事例がある", "大和市"],
  ["株分け", "根を見て、ある程度新根があれば4月末頃から", "大和市"],
];

const when = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">作業</th>
          <th className="border px-2 py-2 text-left">時期</th>
          <th className="border px-2 py-2 text-left">資料</th>
        </tr>
      </thead>
      <tbody>
        {WHEN_ROWS.map((r) => (
          <tr key={r[0]}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">道総研 林業試験場のQ&Aと、大和市「園芸相談の事例《庭木》」（PDF）の回答を、2026年12月15日に当サイトで作業ごとに並べました。</p>
  </div>
);

const data: KnowArticleData = {
  slug: "sakura-fuyashikata",
  published: "2026-12-15",
  updatedLabel: "2026年12月15日",
  h1: "桜の増やし方｜ソメイヨシノや八重桜は接ぎ木、エゾヤマザクラはタネ。先に種類を確かめる",
  breadcrumbLabel: "桜の増やし方",
  tagChips: ["桜", "サクラ", "接ぎ木", "タネまき", "増やし方"],
  ldHeadline: "桜の増やし方｜ソメイヨシノや八重桜は接ぎ木、エゾヤマザクラはタネ。先に種類を確かめる",
  ldDescription: "桜の増やし方を、種類ごとの方法・タネまき・芽接ぎの時期に分けて、公的機関と公益財団法人の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        桜の増やし方は種類によって異なります。道総研 林業試験場は、<Hl>エゾヤマザクラとチシマザクラは通常タネで、ソメイヨシノ・サトザクラ類（通称ヤエザクラ）・シダレザクラなどは接ぎ木で増やす</Hl>としています（出典：<a href={HRO} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのQ&A（緑化樹・増殖）</a>、2026年12月15日確認）。
      </p>
      <p>
        同じQ&Aは、挿し木や接ぎ木などタネまき以外の方法は技術的に難しく、一般向きではないとしています。庭の桜を増やしたい場合は、最初に種類を確かめ、ソメイヨシノなどは接ぎ木の苗木を購入する方法も検討します。
      </p>
    </>
  ),
  conclusionTitle: "ソメイヨシノ・八重桜・シダレザクラは接ぎ木、エゾヤマザクラ・チシマザクラはタネで増やします。タネまき以外は技術が必要なため、種類を確かめてから方法を選びます。",
  conclusionBody: (
    <>
      <p className="mt-4">種類ごとの増やし方は次のとおりです。</p>
      {how}
      <p className="mt-4">作業の時期は次のとおりです。</p>
      {when}
    </>
  ),
  basicsHeading: "桜を増やす前に確認しておきたい4つの点",
  basicsIntro: <p>種類・方法・苗木のつくりについて、資料にある内容を整理しました。</p>,
  basicsLabel: "ポイント",
  basics: [
    {
      title: "ソメイヨシノはタネで増やせない",
      desc: "道総研 林業試験場は、ソメイヨシノや八重桜などの交配品種はタネで増やすことはできないとしています。",
    },
    {
      title: "接ぎ木の苗は元の木と同じ性質を持つ",
      desc: "道総研 林業試験場は、接ぎ木や組織培養では元の木と同じ性質を持ったクローン苗が作れるとしています。日本花の会も、種子による増殖では形質の維持ができないとしています。",
    },
    {
      title: "苗木は一般に接ぎ木で作られる",
      desc: "日本花の会のマニュアルは、接ぎ木を、台木（根となる部分）に増やしたい桜の芽や枝を接いで増殖する方法と説明しています。台木には、種から育てた実生台と、挿し木で育てた挿し台があります。",
    },
    {
      title: "タネの発芽に2〜3年かかることがある",
      desc: "道総研 林業試験場は、秋までにまくと通常は翌春に発芽しますが、タネの状態によっては2年、時には3年かかることもあるとしています。",
    },
  ],
  stepsHeading: "タネと芽接ぎで桜を増やす手順",
  stepsIntro: <p>タネで増やせる種類の手順に続けて、芽接ぎの方法を並べました。</p>,
  steps: [
    {
      title: "桜の種類を確かめる",
      desc: "花の時期や咲き方、葉の出方から種類を確かめます。日本花の会は、ソメイヨシノは葉が出る前に花が咲き、ヤマザクラは花と赤紫色を帯びた褐色の葉が同時に開くとしています。",
    },
    {
      title: "黒く熟した実を枝から採る",
      desc: "エゾヤマザクラの場合です。地面に落ちた実は、充実していないものや乾燥して発芽力を失ったものが混ざるため、拾わないとしています。",
    },
    {
      title: "果肉を取り除いて保存する",
      desc: "タネの精選は採取後すぐに行います。保存する場合は、軽く一晩乾燥させた後、密閉して冷蔵庫に入れます。",
    },
    {
      title: "9〜10月ごろにまく",
      desc: "採取してすぐ、またはその年の9〜10月ごろにまきます。翌春に芽が出ない場合も、次の春まで様子を見ます。",
    },
    {
      title: "ソメイヨシノなどは芽接ぎをする",
      desc: "大和市の事例は、充実した枝の芽を取り、台木をT字形に削いで、その中に芽を差し込んで縛ると回答しています。台木と増やしたい桜の両方が必要な作業です。",
    },
    {
      title: "苗木を植えるときは台木を見分ける",
      desc: "日本花の会のマニュアルは、実生台の苗は接いだ部分を土の中に入れず、挿し台の苗は接いだ部分を土の中に入れるとしています。",
    },
  ],
  ngHeading: "桜を増やすときに避けたいこと",
  ngs: [
    {
      title: "種類を確かめずにタネをまくことは避けます",
      desc: "交配品種はタネで増やすことができないとされています。実が付いていても、育つ木は元の桜と同じにはなりません。",
    },
    {
      title: "落ちている実を集めてまくことは避けます",
      desc: "早く落ちて充実していない実や、乾いて発芽力を失った実が混ざるとされています。枝に付いた黒い実を採ります。",
    },
    {
      title: "てんぐ巣病の木から増やすことは避けます",
      desc: "日本花の会は、ソメイヨシノはてんぐ巣病にかかりやすいため、苗木の配布と販売を中止し、かかりにくい神代曙を推奨しています。病気の枝がある木は、増やす前に枝の状態を確かめます。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      思い出のある古い桜の後継ぎを残したい場合は、接ぎ木の技術を持つ造園業者や樹木医、苗木の生産者に相談してください。日本花の会は、歴史のある桜の後継樹を接ぎ木で育てた事例を紹介しています。
    </p>,
    <p key="2">
      弱った桜の状態は<Link href="/sakura-byoki/" className={A}>桜の病気</Link>に、枝の切り方は<Link href="/sakura-sentei/" className={A}>桜の剪定</Link>に、桜以外の庭木の挿し木は<Link href="/sashiki-yarikata/" className={A}>挿し木のやり方</Link>に整理しています。苗木の台木の説明は日本花の会の資料によります（出典：<a href={HANA} className={A} target="_blank" rel="noopener noreferrer">日本花の会 桜の植え方・育て方マニュアル（PDF）</a>・<a href={FAQ} className={A} target="_blank" rel="noopener noreferrer">日本花の会 FAQ・桜の豆知識</a>、2026年12月15日確認）。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月15日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={HRO} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのQ&A（緑化樹・増殖）</a></li>
        <li><a href={HANA} className={A} target="_blank" rel="noopener noreferrer">日本花の会 桜の植え方・育て方マニュアル（PDF）</a></li>
        <li><a href={FAQ} className={A} target="_blank" rel="noopener noreferrer">日本花の会 FAQ・桜の豆知識</a></li>
        <li><a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "桜の手入れや植え替えを業者に相談する",
  ctaText: "大きくなった桜の剪定や、弱った木の伐採と植え替えは、対応できる業者を比較して相談できます。",
  faqHeading: "桜の増やし方でよくある質問",
  faqs: [
    {
      q: "ソメイヨシノは挿し木で増やせますか？",
      a: "道総研 林業試験場は、ソメイヨシノは接ぎ木で増やすとしています。挿し木という方法もありますが、タネまき以外の方法は技術的に難しく、一般向きではないとしています。",
    },
    {
      q: "桜のタネはいつまきますか？",
      a: "道総研 林業試験場は、採取してすぐにまくか、採取した年の9〜10月ごろにまくと良いとしています。",
    },
    {
      q: "桜のタネをまいても芽が出ません。なぜですか？",
      a: "道総研 林業試験場は、タネが休眠し、発芽に2年、時には3年かかることがあるとしています。翌年の春まで様子を見るとしています。",
    },
    {
      q: "桜の芽接ぎの時期はいつですか？",
      a: "大和市の園芸相談の事例には、普通は6〜7月とする回答と、8〜9月に充実した枝の芽を取るとする回答があります。枝の芽が充実しているかを見て時期を決めてください。",
    },
    {
      q: "新しく植えるならソメイヨシノがよいですか？",
      a: "日本花の会は、てんぐ巣病の拡大につながるとして、ソメイヨシノの代わりに神代曙を推奨しています。神代曙の樹形はソメイヨシノと同じ傘状で、大きさは7割程としています。",
    },
  ],
  related: [
    { href: "/bara-sashiki/", label: "バラの挿し木", desc: "枝の選び方と発根後の育て方" },
    { href: "/sakura-sentei/", label: "桜（サクラ）の剪定", desc: "落葉期の枝抜きと切り口の保護" },
    { href: "/sakura-byoki/", label: "桜（サクラ）の病気", desc: "てんぐ巣病など7つの病気" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "樹種ごとの挿し木のしやすさ" },
    { href: "/monkuro-shachihoko/", label: "モンクロシャチホコ", desc: "サクラの葉を食べる毛虫" },
    { href: "/niwaki-ishoku/", label: "庭木の植え替え・移植の基礎知識", desc: "適期と根回し" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
