import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/anzu-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "杏（アンズ）の剪定｜時期は落葉期、7月に軽く整枝。短い枝を残して実をつける｜お庭のミカタ" },
  description: "杏（アンズ）の剪定時期と切り方を解説します。剪定は落葉期に行い、7月は軽く形を整えます。若い木を切りすぎない理由、徒長枝を根元から切る方法、短い枝の残し方、実がつかないときの受粉と霜、種子を食べないための注意を説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "杏（アンズ）の剪定",
    description: "杏の剪定時期、若い木と育った木の切り方、徒長枝の扱い、実がつかない原因を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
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
  slug: "anzu-sentei",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "杏（アンズ）の剪定｜若い木と育った木の切り方、徒長枝と短い枝の見分け方",
  breadcrumbLabel: "杏（アンズ）の剪定",
  tagChips: ["杏", "アンズ", "落葉期の剪定", "徒長枝", "家庭果樹"],
  ldHeadline: "杏（アンズ）の剪定｜若い木と育った木の切り方、徒長枝と短い枝の見分け方",
  ldDescription: "杏の剪定時期、若い木と育った木の切り方、徒長枝の扱い、実がつかない原因を、公的な園芸相談の回答と大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">杏の剪定は、<Hl>葉の落ちた時期</Hl>に行い、7月は軽く枝を整える程度にします。大和市の園芸相談の回答で、木が若いうちはあまり切らず、形を作ることを優先するよう案内しています（出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（果樹・PDF）</a> 番号3、2026年12月30日確認）。</p>
    <p className="mb-4">勢いよく長く伸びた徒長枝は<Hl>根元から切り</Hl>、途中では切りません。<Hl>短い枝は残します</Hl>。伸ばしたい枝は、先を3分の1ほど切ります（出典：同 番号5）。</p>
  </>),
  conclusionTitle: "落葉期に徒長枝を根元から切り、短い枝を残します。",
  conclusionBody: (<><p className="mt-4">枝の種類ごとに、切り方をまとめました。</p>{table(["枝の種類", "切り方", "理由・補足"], [["徒長枝（不調和に長く伸びた枝）", "根元から切る", "骨格ができた木の場合。途中では切らない"], ["短い枝", "残す", "切り落とさないよう先に確かめる"], ["残して伸ばしたい枝", "枝先を3分の1ほど切る", "骨格を作る枝に使う"], ["若い木の枝", "あまり切らない", "形を作ることを優先する"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（果樹・PDF）</a> 番号3・5（2026年12月30日確認）。</p></>),
  basicsHeading: "剪定に関わる杏の性質",
  basicsIntro: <p>杏はバラ科の落葉果樹で、早春に花が咲きます。花の時期が早いため、実のつき方は剪定だけでなく天候にも左右されます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "花が遅霜に弱い", desc: "アイオワ州立大学は、春の遅い霜で花が傷み、実がほとんどならない年があるとしています。寒さの厳しい同州では、よくなるのは3〜4年に1回ほどです。" },
    { title: "品種で受粉の条件が違う", desc: "「ムーアパーク」は1本でも実がなります。「ムーンゴールド」と「サンゴールド」は、両方を植えて受粉させます。" },
    { title: "寿命は長くない", desc: "アイオワ州では10〜15年ほどとされています。日本の庭での寿命を示すものではありません。" },
    { title: "種から育てると親と同じにならない", desc: "大和市は、種から育てた木は通常、親と同じ実にならないため、接ぎ木をするとよいと回答しています。" },
  ],
  stepsHeading: "落葉期に剪定する手順",
  stepsIntro: <p>葉が落ち、枝の長さの違いが見えるようになったら始めます。</p>,
  steps: [
    { title: "木の年数と骨格を確かめる", desc: "若い木は切る量を抑えます。太い枝の配置ができている木は、次の手順に進みます。" },
    { title: "枯れた枝を取り除く", desc: "残す枝と切る枝を分けやすくなります。" },
    { title: "徒長枝を根元から切る", desc: "長く真っすぐ伸びた枝を選びます。途中に切り残しを作らないようにします。" },
    { title: "短い枝が残っているか見る", desc: "まとめて落としていないか、離れて確かめます。" },
    { title: "伸ばしたい枝の先を切る", desc: "枝先を3分の1ほど切り、骨格になる枝を育てます。" },
  ],
  ngHeading: "杏の実が減る手入れ",
  ngs: [
    { title: "徒長枝を途中で切ること", desc: "大和市の回答は、途中で切ってはいけないとしています。付け根で切り取ります。" },
    { title: "7月に強く切ること", desc: "7月の整枝は軽く行います。形を大きく変える剪定は、落葉期に回します。" },
    { title: "芽が伸びている時期に植え替えること", desc: "新潟県都市緑花センターは、葉や実が落ちる原因になると回答しています。植え替えは、新芽が伸び出す直前の早春が適期です。" },
    { title: "短い枝まで切りそろえること", desc: "残すように案内されている枝です。刈り込みばさみで表面をそろえる切り方は向きません。" },
  ],
  proHeading: "切り口の病気を避ける時期と、種子の扱い",
  proParas: [
    <p key="0">過去に、幹や枝の病気（胴枯れなど）が出た木では、剪定を遅らせる考え方もあります。アイオワ州立大学は、桃やサクランボ、スモモ、杏について、切り口からの感染を減らすため、<Hl>芽がふくらむ頃から花びらが落ちるまで</Hl>の剪定を勧めています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/growing-peaches-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Peaches in Iowa」</a>）。米国アイオワ州の気候での案内です。病気の出ていない木は、大和市の回答に沿って落葉期に切ります。</p>,
    <p key="1">夏に伸びた勢いの強い枝は、6〜7月に取り除けます（出典：<a href="https://yardandgarden.extension.iastate.edu/faq/when-should-i-prune-my-fruit-trees" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「When should I prune my fruit trees?」</a>）。大和市の「7月に軽く整枝」とも重なる時期です。長い枝の見分け方は<Link href="/tochoushi-sentei/" className={A}>徒長枝の剪定</Link>で説明しています。</p>,
    <p key="2">剪定や収穫のときに出る<Hl>種子と、熟していない実は食べません</Hl>。農林水産省は、杏などバラ科の植物の種子や未熟な果実に、青酸を含む天然の有害物質が多く含まれるとしています。海外では、生の杏の種子を大量に食べたことによる死亡例もあります。熟した果肉に含まれる量は、ごくわずかです（出典：<a href="https://www.maff.go.jp/j/syouan/seisaku/foodpoisoning/naturaltoxin/loquat_kernels.html" className={A} target="_blank" rel="noopener noreferrer">農林水産省「ビワの種子の粉末は食べないようにしましょう」</a>）。近い仲間の手入れは<Link href="/ume-sentei/" className={A}>梅の剪定</Link>と<Link href="/plum-sodatekata/" className={A}>プラムの育て方</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（果樹・PDF）</a> 番号3〜5</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=46" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「アンズ」</a>（5月下旬・9月中旬受付の回答）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/which-apricot-varieties-can-be-successfully-grown-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Which apricot varieties can be successfully grown in Iowa?」</a>（英語。米国アイオワ州の気候を前提とした解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/when-should-i-prune-my-fruit-trees" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「When should I prune my fruit trees?」</a>（英語）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/growing-peaches-iowa" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Growing Peaches in Iowa」</a>（英語。剪定時期の説明に杏を含む）</li>
        <li><a href="https://www.maff.go.jp/j/syouan/seisaku/foodpoisoning/naturaltoxin/loquat_kernels.html" className={A} target="_blank" rel="noopener noreferrer">農林水産省「ビワの種子の粉末は食べないようにしましょう」</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "杏など果樹の剪定を業者に相談する",
  ctaText: "木の年数と高さ、去年の実のつき方、枝や幹に傷みがあるかを伝えます。果樹の剪定経験を確かめて、見積もりを比較してご検討ください。",
  faqHeading: "杏（アンズ）の剪定でよくある質問",
  faqs: [
    { q: "杏の剪定時期はいつですか？", a: "葉の落ちた時期です。7月は、軽く形を整える程度にします。" },
    { q: "徒長枝はどこで切りますか？", a: "骨格ができた木では、根元から切ります。途中で切らないよう、大和市が回答しています。" },
    { q: "若い木も毎年切ったほうがよいですか？", a: "若いうちはあまり切らず、形を作ることを優先します。" },
    { q: "花は咲くのに実がなりません。", a: "遅霜で花が傷んだことや、受粉の相手がないことが考えられます。品種名を確かめ、1本で実がなる品種かどうかを調べます。" },
    { q: "植え替えはいつ行いますか？", a: "新芽が伸び出す直前の早春です。芽が伸びている時期は避けます。" },
  ],
  related: [
    { href: "/ume-sentei/", label: "梅の剪定", desc: "11〜12月の落葉期の切り方" },
    { href: "/plum-sodatekata/", label: "プラムの育て方", desc: "受粉の相手と落葉期の剪定" },
    { href: "/momo-sentei/", label: "桃の剪定", desc: "冬に残す枝の選び方" },
    { href: "/tochoushi-sentei/", label: "徒長枝の剪定", desc: "付け根から切る理由" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れ", desc: "実がならないときの見方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
