import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/mimosa-sodatekata/";
const A = "text-[#2D7F3E] underline";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=634";
const FWJ = "https://flowerworksjapan.or.jp/column/how-to-grow-mimosa/";
const SEKI = "https://www.city.seki.lg.jp/0000006784.html";

export const metadata: Metadata = {
  title: {
    absolute: "ミモザの育て方｜剪定は春の花後に行い、9月以降は枝を切り詰めない。植え替えは根を傷めず古い土を除く｜お庭のミカタ",
  },
  description:
    "ミモザ（ギンヨウアカシア）の植える場所、水やり、肥料、剪定の時期、鉢の植え替え方を、新潟県都市緑花センターの相談事例などをもとに整理しました。花が咲かない原因になる切り方と、強風で倒れやすい性質への備えも説明しています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ミモザの育て方",
    description: "新枝に花がつくため、9月以降は枝先を切らずに残します。切り詰めるのは春の花後です。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const YEAR: string[][] = [
  ["2〜3月", "開花", "ギンヨウアカシアの花が咲く時期。関市は花期を3月としています"],
  ["花後の春", "剪定", "伸び過ぎた枝を切り詰め、株を小さくまとめます"],
  ["梅雨", "雨よけ（鉢植え）", "鉢は軒下に移し、土の湿り過ぎを防ぎます"],
  ["夏", "切らずに伸ばす", "この時期に伸びた新しい枝に、次の花がつきます"],
  ["9月以降", "枝先を残す", "花芽ができているため、混み合った所を透かす程度にします"],
];

const PLACE: string[][] = [
  ["場所・容器", "移植を嫌うため、初めから広い場所を選ぶ", "排水性のよい素焼き鉢か、スリットのある鉢"],
  ["水やり", "ほぼ必要ない", "土の表面が乾いてから与える"],
  ["肥料", "ほぼ必要ない", "与え過ぎに注意する"],
  ["注意する点", "根の張りが浅く、強風で倒れることがある", "鉢底の穴から下の土へ根が伸びる"],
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
  slug: "mimosa-sodatekata",
  published: "2026-12-16",
  updatedLabel: "2026年12月16日",
  h1: "ミモザの育て方｜剪定は春の花後に行い、9月以降は枝を切り詰めない",
  breadcrumbLabel: "ミモザの育て方",
  tagChips: ["ミモザ", "ギンヨウアカシア", "剪定", "植え替え", "鉢植え"],
  ldHeadline: "ミモザの育て方｜剪定は春の花後に行い、9月以降は枝を切り詰めない",
  ldDescription: "ミモザ（ギンヨウアカシア）の植え場所・水やり・剪定・植え替えを、緑花センターの相談事例などをもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        ミモザは、その年に伸びた新しい枝に花がつきます。新潟県都市緑花センターの相談事例では、<Hl>切り詰めるなら春の花後、9月上旬にはすでに花芽ができているはずなので枝を折ったり切ったりしない</Hl>と回答しています（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A ミモザ</a>、2026年12月16日確認）。
      </p>
      <p>
        日本でミモザとして広く出回っているのは、銀色を帯びた葉のギンヨウアカシアです。岐阜県関市は、オーストラリア原産のマメ科の木で、3月頃に黄色の花をつけ、生育が旺盛と紹介しています（出典：<a href={SEKI} className={A} target="_blank" rel="noopener noreferrer">関市 ギンヨウアカシア</a>、2026年12月16日確認）。
      </p>
    </>
  ),
  conclusionTitle: "水はけのよい広い場所に植え、切り詰めるのは花が終わった春だけにします。夏から冬は枝先を残すと、翌春の花を減らさずに済みます。",
  conclusionBody: (
    <>
      <p className="mt-4">1年の手入れは次の順に進めます。</p>
      {table(["時期", "作業", "内容"], YEAR)}
      <p className="text-xs mt-2 text-gray-600">新潟県都市緑花センター、関市、Flower Works Japanの公開情報をもとに当サイトで並べました（2026年12月16日確認）。開花の時期は地域で前後します。</p>
    </>
  ),
  basicsHeading: "地植えと鉢植えの違いと、ミモザの性質",
  basicsIntro: (
    <>
      <p>一般社団法人Flower Works Japanの解説をもとに、地植えと鉢植えを比べました。</p>
      {table(["項目", "地植え", "鉢植え"], PLACE)}
      <p className="text-xs mt-2 text-gray-600">出典：<a href={FWJ} className={A} target="_blank" rel="noopener noreferrer">一般社団法人Flower Works Japan ミモザの種類と育て方</a>（2026年12月16日確認）</p>
    </>
  ),
  basicsLabel: "性質",
  basics: [
    {
      title: "2〜3年目から急に大きくなる",
      desc: "Flower Works Japanは、成長が速く、2〜3年目で急激に大きくなると説明しています。ギンヨウアカシアは5〜6mに育つため、建物や隣地との間隔は、苗の大きさではなく育った姿で決めます。",
    },
    {
      title: "根が浅く、風で倒れやすい",
      desc: "枝葉が茂る割に根の張りが浅い木です。風の通り道に植えた木は支柱で支え、花後に枝を減らして風を受ける面を小さくします。",
    },
    {
      title: "フサアカシアはさらに大きくなる",
      desc: "同じくミモザと呼ばれるフサアカシアは、葉も花もギンヨウアカシアより大きく、30mほどの大木になるものもあります。庭に植える前に、苗のラベルで種類を確かめてください。",
    },
    {
      title: "挿し木は難しい種類が多い",
      desc: "新潟県都市緑花センターは、種類によって種まき・挿し木・取り木などで増やすものの、挿し木は概して難しい種類が多いと回答しています。増やす目的であれば、苗の購入が確実です。",
    },
  ],
  stepsHeading: "鉢植えのミモザを植え替える手順",
  stepsIntro: (
    <p>
      根が傷みやすいため、土を落とすことよりも根を残すことを優先します。新潟県都市緑花センターが、根元の直径2〜3cmの木を10号鉢に植えている人へ回答した方法をもとに、手順に分けました。
    </p>
  ),
  steps: [
    {
      title: "花の時期を確かめて日を決める",
      desc: "相談の受付は3月上旬で、センターは植え替え自体を止めてはいません。花を楽しみたい場合は、咲き終わりを待って作業します。",
    },
    {
      title: "鉢から抜き、太い根の位置を見る",
      desc: "根鉢を手で割らずに、そのまま横に寝かせます。太い根がどこを通っているかを先に確かめておくと、誤って切る失敗を避けられます。",
    },
    {
      title: "菜箸などで古い土を少しずつ除く",
      desc: "根の間に菜箸を差し入れ、土だけをほぐして落とします。指で強くもむと、細い根がまとめて切れます。",
    },
    {
      title: "古い根だけを枝分かれの所で切る",
      desc: "切るのは古くなった根に限ります。大根（太い根）は残し、切る量を必要最小限に抑えます。",
    },
    {
      title: "新しい土を隅まで入れる",
      desc: "鉢に軽く振動を与えながら土を足し、根の間にすき間を残さないようにします。棒で強く突くと根が傷むため、振動で落ち着かせます。",
    },
    {
      title: "鉢をレンガなどの上に置く",
      desc: "地面に直接置くと、鉢底の穴から庭の土へ根が伸びます。次に動かすときに根を切ることになるため、下に土のない場所で管理します。",
    },
  ],
  ngHeading: "ミモザの手入れで避けたいこと",
  ngs: [
    {
      title: "秋に形を整える剪定は避けます",
      desc: "花芽のついた枝先を落とすと、翌春の花が減ります。枝が混み合って気になる場合は、全体を刈り込まず、重なった枝を元から抜きます。",
    },
    {
      title: "葉のない位置まで切り戻すことは避けます",
      desc: "Flower Works Japanは、葉がある所で剪定しないと枯れることがあるとしています。高さを下げるときも、切り口の下に葉の付いた枝を残します。",
    },
    {
      title: "カイガラムシとミノムシを放置しないようにします",
      desc: "大量に発生すると、大きな木でも枯れることがあります。カイガラムシは小さい時期に掻き落とし、ミノムシは見つけ次第取り除きます。",
    },
  ],
  proHeading: "大きくなり過ぎたミモザを業者に相談する目安",
  proParas: [
    <p key="1">
      2階の窓に届く高さになった木、幹が傾いた木、道路や隣家の側に枝が張り出した木は、はしごの上での作業になり、落下の危険があります。倒れかけている場合の見分け方は、<Link href="/niwaki-katamuki/" className={A}>庭木が傾いてきたときの対処</Link>で説明しています。
    </p>,
    <p key="2">
      業者に依頼する場合は、「花後に切りたい」「葉のある枝を残してほしい」の2点を先に伝えます。秋や冬に強く切る計画になっている場合は、翌春の花が減ることを確認したうえで時期を決めてください。
    </p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月16日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A ミモザ</a></li>
        <li><a href={FWJ} className={A} target="_blank" rel="noopener noreferrer">一般社団法人Flower Works Japan ミモザの種類と育て方</a></li>
        <li><a href={SEKI} className={A} target="_blank" rel="noopener noreferrer">関市 ギンヨウアカシア</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "高くなったミモザの剪定を業者に相談する",
  ctaText: "花後の剪定は作業できる期間が限られます。高所の枝や倒れそうな木は、庭木の手入れに対応する業者を比較して依頼できます。",
  faqHeading: "ミモザの育て方でよくある質問",
  faqs: [
    {
      q: "ミモザの剪定はいつ行いますか？",
      a: "花が終わった春です。新潟県都市緑花センターは、時期が遅くなって切るのは避けると回答しています。9月以降は花芽のある枝先を残します。",
    },
    {
      q: "ミモザを大きくしたい場合も剪定は必要ですか？",
      a: "特別な剪定は不要です。伸び過ぎて冬に傷むおそれがある場合は、花後に切り詰めて小さくまとめます。",
    },
    {
      q: "ミモザは植え替えできますか？",
      a: "鉢植えは、太い根を切らずに古い土を丁寧に除けば植え替えられます。地植えは移植を嫌うため、最初に植える場所を慎重に選びます。",
    },
    {
      q: "地植えのミモザに肥料は必要ですか？",
      a: "ほぼ必要ありません。Flower Works Japanは、マメ科の植物は自分で窒素を作ることができるためと説明しています。",
    },
    {
      q: "ミモザとギンヨウアカシアは違う木ですか？",
      a: "日本でミモザとして出回っている木の多くがギンヨウアカシアです。本来のミモザは、オジギソウの別名とされています。",
    },
  ],
  related: [
    { href: "/jacaranda-sodatekata/", label: "ジャカランダの育て方", desc: "若木の剪定と、花が咲くまでの年数" },
    { href: "/brush-no-ki-sentei/", label: "ブラシの木の剪定", desc: "花後の切り方と、寒さで傷んだ枝の扱い" },
    { href: "/niwaki-shichu/", label: "庭木の支柱の立て方", desc: "風で揺れる木の支え方と外す時期" },
    { href: "/symboltree-teire/", label: "シンボルツリーの手入れ", desc: "定番の樹種と管理の手間" },
    { href: "/kaboku-kaika-teire/", label: "花木の開花を良くする手入れ", desc: "花が咲かない原因の切り分け方" },
    { href: "/taifu-niwaki-taisaku/", label: "台風前後の庭木対策", desc: "倒木と枝折れの予防" },
    { href: "/nemunoki-sodatekata/", label: "ねむの木の育て方", desc: "同じマメ科の落葉樹" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
