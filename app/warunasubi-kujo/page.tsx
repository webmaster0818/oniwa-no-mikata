import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/warunasubi-kujo/";
const A = "text-[#2D7F3E] underline";
const NARO = "https://www.naro.go.jp/PUBLICITY_REPORT/publication/files/nilgs_report_13_02.pdf";
const ENV = "https://www.env.go.jp/nature/intro/2outline/list/detail_sho.pdf";
const NCSU = "https://plants.ces.ncsu.edu/plants/solanum-carolinense/";
const MIE = "https://www.pref.mie.lg.jp/common/content/000399483.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "ワルナスビの駆除｜茎と葉のトゲ・全草の毒に注意。根を細かく切ると増えるため、耕さず根ごと掘り取る｜お庭のミカタ",
  },
  description:
    "ワルナスビの駆除の考え方と、トゲのある場所、毒のある部分と症状を、農研機構・環境省・三重県・原産地アメリカの大学の資料をもとに整理しました。1cmの根片からも芽が出るため、耕して細かくするのは逆効果です。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ワルナスビの駆除",
    description:
      "ワルナスビは1cmの根片からも芽を出す多年草です。耕して根を切ると広がるため、手袋をして根ごと掘り取り、数年続けて確認します。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { src: string; item: string; note: string }[] = [
  { src: "農研機構", item: "形態", note: "ナス科の多年生植物で草丈30cm〜1m。茎は5mmにも達する細いトゲで被われ、葉の中央脈に沿って表と裏に鋭い刺がある。花は直径3cmほどの白〜紫色" },
  { src: "農研機構", item: "生える場所", note: "路傍、空き地、道路の植え込みなど多くの場所で見られる" },
  { src: "農研機構", item: "根からの再生", note: "長さ1cmの根片からも萌芽が見られる。耕す回数を増やしても、萌芽しないほど根片を細かくすることは不可能" },
  { src: "農研機構", item: "種子", note: "海外の文献では、果実に40〜170個の種子が含まれ、1植物体は約5,000個の種子をつくる" },
  { src: "農研機構", item: "日陰", note: "強く遮光すると生育が大幅に抑制され、根茎の生長も抑制されることが知られている" },
  { src: "環境省", item: "地下茎・毒性", note: "地下茎が深さ2m、横6mにも及ぶとの報告があり、地下茎断片による繁殖力が強い。ソラニンなどのアルカロイドを含む有毒植物。開花期は6〜9月" },
  { src: "環境省", item: "種子の寿命", note: "土壌中の種子の寿命は112年にも及ぶとの報告がある。実1個あたり80.2個の種子をつくるとの報告もある" },
  { src: "環境省", item: "環境への適応", note: "土壌環境での適応性は大きく、耐旱性や耐陰性がある。畑地、樹園地、牧草地、荒地、路傍、河川敷、市街地などに生育する" },
  { src: "環境省", item: "防除の難しさ", note: "地上部の切除や地下部の切断だけによる防除は難しく、機械耕耘は逆に繁茂を助長する" },
  { src: "三重県", item: "防除の期間", note: "単年の処理では根絶させることができないため、継続的な処理と効果の確認が必要（飼料畑での薬剤試験の留意点）" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">資料</th>
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">記載の要点</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.src + r.item}>
            <td className="border px-2 py-2">{r.src}</td>
            <td className="border px-2 py-2">{r.item}</td>
            <td className="border px-2 py-2">{r.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月25日に、農研機構 畜産草地研究所「夏作飼料作物における帰化雑草の発生実態調査報告書」（付録「飼料用トウモロコシに発生する帰化雑草の特徴と防除法」）、環境省の要注意外来生物リストの詳細資料（ワルナスビに関する情報）、三重県の成果情報「クロロＩＰＣ乳剤の土壌混和処理によるワルナスビの抑制効果」を開き、ワルナスビに関する記載を当サイトで並べました。3つとも牧草地・飼料畑を主な対象にした資料で、家庭の庭での試験ではありません。環境省の要注意外来生物リストは平成27年3月26日に発展的に解消されています。環境省の資料は2027年1月2日に読み直し、種子の寿命・環境への適応・防除の難しさの3項目を加えました。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "warunasubi-kujo",
  published: "2026-11-25",
  updatedLabel: "2027年1月2日",
  h1: "ワルナスビの駆除｜根を細かく切ると増える多年草。耕さず、根ごと掘り取りを続ける",
  breadcrumbLabel: "ワルナスビの駆除",
  tagChips: ["ワルナスビ", "外来雑草", "多年草", "トゲ", "草取り"],
  ldHeadline: "ワルナスビの駆除｜根を細かく切ると増える多年草。耕さず、根ごと掘り取りを続ける",
  ldDescription:
    "トゲのある多年草ワルナスビの駆除の考え方を、農研機構・環境省・三重県の公的な資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        ワルナスビは、<Hl>地中の根が残っている限り何度でも芽を出す多年草</Hl>です。農研機構の報告書は「長さ1cmの根片からも萌芽が見られる」とし、耕す回数を増やしても萌芽しないほど根を細かくすることは不可能としています（出典：<a href={NARO} className={A} target="_blank" rel="noopener noreferrer">農研機構 畜産草地研究所「夏作飼料作物における帰化雑草の発生実態調査報告書」（PDF）</a>、2026年11月25日確認）。庭では、<Hl>スコップで耕したり草刈り機で根元を削ったりせず、手袋をして根ごと掘り取る作業を何年か続ける</Hl>のが基本です。
      </p>
      <p>
        環境省の資料は、ワルナスビの地下茎が深さ2m、横6mにも及ぶとの報告を紹介し、ソラニンなどのアルカロイドを含む有毒植物としています（出典：<a href={ENV} className={A} target="_blank" rel="noopener noreferrer">環境省 要注意外来生物リスト 詳細資料（PDF）</a>、同日確認）。
      </p>
    </>
  ),
  conclusionTitle: "ワルナスビは1回では消えません。根を切り刻まないように掘り取り、実をつけさせず、出てきた芽を数年かけて減らします。",
  conclusionBody: (
    <>
      <p>
        3つの資料の記載をまとめると、次のとおりです。牧草地・飼料畑での被害を主に扱った資料のため、庭での進め方は当サイトで置き換えています。
      </p>
      {table}
      <p className="mt-4">
        農研機構と環境省は耕すと逆に広がること、三重県は1回の処理では根絶できないことを示しています。庭の草取りに置き換えると、<Hl>根を残さない掘り取り・花や実を残さない・何年か続けて見回る</Hl>の3つになります（当サイトの整理）。
      </p>
    </>
  ),
  basicsHeading: "ワルナスビを駆除する前に知っておきたい4つの性質",
  basicsIntro: <p>以下は、農研機構・環境省の資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "性質",
  basics: [
    {
      title: "茎にも葉にも鋭いトゲがある",
      desc: "農研機構は、茎が5mmにも達する細いトゲで被われ、葉の中央脈に沿って表と裏に鋭い刺があるとしています。素手で抜くのは避けます。",
    },
    {
      title: "根の切れ端から芽が出る",
      desc: "農研機構は、長さ1cmの根片からも萌芽が見られるとしています。耕すと根片が広がり、発生面積が急速に広がると書かれています。",
    },
    {
      title: "実の中に多くの種子がある",
      desc: "農研機構が紹介する海外の文献では、果実1個に40〜170個、1株で約5,000個の種子がつくられます。環境省は開花期を6〜9月としています。",
    },
    {
      title: "有毒植物で、日陰でも育つ",
      desc: "環境省はソラニンなどのアルカロイドを含む有毒植物とし、耐陰性もあるとしています。一方で農研機構は、強く遮光すると生育と根茎の生長が大幅に抑制されるとしています。",
    },
  ],
  extraSections: [
    {
      heading: "ワルナスビのトゲと毒｜トゲのある場所、毒のある部分、口にしたときの症状",
      body: (
        <>
          <p>
            トゲは茎と葉、花の付く軸にあり、毒は草全体に含まれます。<Hl>熟した実の毒が最も強い</Hl>とされています。
          </p>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#f3f7f1]">
                  <th className="border px-2 py-2 text-left">項目</th>
                  <th className="border px-2 py-2 text-left">資料の記載</th>
                  <th className="border px-2 py-2 text-left">資料</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-2 py-2">トゲのある場所</td>
                  <td className="border px-2 py-2">茎、葉脈の上、花序（花の付く軸）</td>
                  <td className="border px-2 py-2">環境省</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">触れるときの備え</td>
                  <td className="border px-2 py-2">茎と葉にトゲがあるため、作業のときは防護できる服と手袋を着ける</td>
                  <td className="border px-2 py-2">ノースカロライナ州立大学</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">毒のある部分</td>
                  <td className="border px-2 py-2">草全体。人にも家畜にも有毒。毒の成分はソラニンで、秋に最も多くなる</td>
                  <td className="border px-2 py-2">ノースカロライナ州立大学</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">実の見分け方</td>
                  <td className="border px-2 py-2">なめらかな緑色の実で、小さなトマトに似る。熟すと黄色くなり、しわが寄る</td>
                  <td className="border px-2 py-2">ノースカロライナ州立大学</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">口にしたときの症状</td>
                  <td className="border px-2 py-2">吐き気、嘔吐、よだれ、眠気、腹痛、下痢、脱力、呼吸の抑制、昏睡。死に至ることもある</td>
                  <td className="border px-2 py-2">ノースカロライナ州立大学</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4">
            同大学の資料は、子ども・犬・猫・馬にも注意が必要な植物に挙げています。実は秋に熟し、冬の間も残ることがあるため、<Hl>枯れた株に黄色い実が残っていないか</Hl>も確かめて取り除きます。
          </p>
          <p className="text-xs mt-3 text-gray-600">
            <a href={ENV} className={A} target="_blank" rel="noopener noreferrer">環境省 要注意外来生物リスト 詳細資料（PDF）</a>と、<a href={NCSU} className={A} target="_blank" rel="noopener noreferrer">ノースカロライナ州立大学 普及部「Solanum carolinense」</a>（英語）を2027年1月2日に確認し、当サイトで要約しました。同大学の資料は、ワルナスビの原産地であるアメリカでの記載です。実の熟す時期などは、日本の気候では異なる場合があります。
          </p>
        </>
      ),
    },
  ],
  stepsHeading: "庭のワルナスビを減らす4つの手順",
  stepsIntro: <p>資料の記載をもとに、家庭の庭で行う流れに当サイトで置き換えたものです。</p>,
  steps: [
    {
      title: "厚手の手袋と長袖で作業する",
      desc: "茎と葉にトゲがあるため、革や厚手のゴム引きの手袋を使います。抜いた株は有毒植物なので、子どもやペットが触れない袋に入れて、お住まいの自治体の分別どおりに出します。",
    },
    {
      title: "株のまわりを深めに掘り、根を引き出す",
      desc: "茎を引きちぎると根が地中に残ります。スコップで株の周囲を掘り、横に伸びた根をたどって、なるべく切らずに取り出します。掘った土を耕して混ぜ返すことはしません。",
    },
    {
      title: "花や実を残さない",
      desc: "掘り取りが間に合わない株も、花が咲いたら摘み、実をつけさせないようにします。実を地面に落とさないよう、袋で受けて回収します。",
    },
    {
      title: "翌年以降も芽を見回る",
      desc: "三重県の資料は、単年の処理では根絶できないため継続的な処理と効果の確認が必要としています。春から秋に新しい芽を見つけたら、小さいうちに同じ方法で掘り取ります。",
    },
  ],
  ngHeading: "ワルナスビの駆除で避けたいこと",
  ngs: [
    {
      title: "生えている場所を耕すことは避けます",
      desc: "農研機構は、耕すと切断された根片が広がり、地上茎の数が経年的に増えるとしています。家庭菜園の区画に生えた場合も、耕す前に掘り取ります。",
    },
    {
      title: "地際で刈るだけで終わらせることは避けます",
      desc: "環境省は、地上部の切除だけによる防除は難しいとしています。刈っても、深さ2mに及ぶとされる地下茎は残ります。刈るのは実をつけさせないための応急処置と考えます。",
    },
    {
      title: "実を食べたり、ナスの仲間と思って育てたりすることは避けます",
      desc: "実は小さなトマトに似ていますが、ノースカロライナ州立大学の資料は、草全体が人にも家畜にも有毒で、熟した実の毒が最も強いとしています。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      <Hl>広い範囲に群生している、空き地や駐車場の砂利の下から何度も出てくる、毎年の見回りが難しい</Hl>ときは、草刈り・除草を扱う業者に相談してください。「ワルナスビなので根を残さないで」「刈った草を敷地に残さないで」と伝えると、作業の進め方を確かめやすくなります。
    </p>,
    <p key="2">
      除草剤を使う場合は、製品ラベルに書かれた使い方の範囲で使います。考え方は<Link href="/josozai-anzen/" className={A}>庭で除草剤を安全に使うには</Link>、しつこい多年草全般は<Link href="/dokudami-sugina-taisaku/" className={A}>ドクダミ・スギナなどしつこい雑草の対策</Link>、空き地の管理は<Link href="/akichi-zasso-taisaku/" className={A}>空き地の雑草対策</Link>、業者ごとの料金の出し方は<Link href="/agents/" className={A}>庭業者の一覧・比較</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "ワルナスビの除草を業者に相談する",
  ctaText: "群生したワルナスビの掘り取りや、毎年の草刈り・除草は、業者に任せると安心です。",
  faqHeading: "ワルナスビの駆除でよくある質問",
  faqs: [
    {
      q: "ワルナスビは抜いても抜いても生えてきます。",
      a: "農研機構の報告書は、長さ1cmの根片からも萌芽が見られるとしています。茎だけを抜くと根が残るため、株のまわりを掘って根ごと取り出し、翌年以降も芽を見つけたら掘り取りを続けます。",
    },
    {
      q: "ワルナスビは毒がありますか？",
      a: "あります。環境省の資料は、ソラニンなどのアルカロイドを含む有毒植物としています。ノースカロライナ州立大学の資料では、草全体が有毒で、熟した実の毒が最も強いとされています。茎や葉にはトゲもあるため、手袋をして扱います。",
    },
    {
      q: "ワルナスビの種は、土の中でどのくらい生き残りますか？",
      a: "環境省の資料は、土壌中の種子の寿命が112年にも及ぶとの報告を紹介しています。実が地面に落ちる前に、花や実のうちに取り除きます。",
    },
    {
      q: "ワルナスビはどこから来たのですか？",
      a: "環境省の資料では北アメリカ原産で、明治時代に千葉県三里塚の牧場に牧草に混入して侵入し、1943年に報告されたとされています。現在では全国でみられるとしています。",
    },
    {
      q: "防草シートで覆えば枯れますか？",
      a: "農研機構は、強く遮光すると生育と根茎の生長が大幅に抑制されるとしています。ただし、資料の試験は背の高い牧草で日陰を作った畑のもので、シートの効果を確かめたものではありません。シートを使う場合も、端や継ぎ目から出た芽は掘り取ります。",
    },
  ],
  related: [
    { href: "/dokudami-sugina-taisaku/", label: "ドクダミ・スギナなどしつこい雑草の対策", desc: "地下茎で増える雑草" },
    { href: "/nagamihinageshi-kujo/", label: "ナガミヒナゲシの駆除", desc: "外来の雑草" },
    { href: "/josozai-anzen/", label: "庭で除草剤を安全に使うには", desc: "ラベルの見方" },
    { href: "/bousou-sheet/", label: "防草シートの基礎知識", desc: "光をさえぎる対策" },
    { href: "/americasendangusa-kujo/", label: "アメリカセンダングサの駆除", desc: "実が服に付く外来の一年草" },
  ],
};

export default function WarunasubiKujoPage() {
  return <KnowArticle data={data} />;
}
