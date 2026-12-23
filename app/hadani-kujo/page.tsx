import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/hadani-kujo/";
const A = "text-[#2D7F3E] underline";
const FUKUOKA = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";
const HRO = "https://www.hro.or.jp/forest/research/fri/database/qandaitiran/cyugai.html";
const TOKYO = "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo/150_200_000_ueki_r8-pdf";

export const metadata: Metadata = {
  title: {
    absolute: "庭木・バラのハダニの駆除｜高温で乾く時期に葉裏を確かめ、水を吹きかけて早めに減らす｜お庭のミカタ",
  },
  description:
    "庭木やバラに付くハダニの駆除を、福岡県の病害虫資料、大和市の園芸相談、北海道立総合研究機構の回答をもとに整理しました。ツツジ・キンモクセイ・ツゲなど木ごとのハダニの種類、葉の症状、散水と薬剤の使い方をまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ハダニの駆除（庭木・バラ）",
    description:
      "福岡県は、高温乾燥時は卵から成虫まで6〜10日ほどで増えるとしています。大和市は、風通しをよくし、葉裏に水を吹き飛ばすようにかけるよう回答しています。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["バラ", "ナミハダニ、ニセナミハダニ、カンザワハダニ", "葉裏に付き、褐変や小斑点が出る。激しいと落葉・枯死する（ナミハダニ）"],
  ["キンモクセイなどモクセイ類", "ミカンハダニ", "葉緑素が抜けて白い小斑点が出る。激しいと落葉する"],
  ["サンゴジュ", "ミカンハダニ", "同上。休眠せず、気温9℃以上で活動する"],
  ["イヌツゲ", "ミカンハダニ", "同上"],
  ["ツゲ", "チビコブハダニ", "主に葉裏に付き、葉全体が赤みを帯びて株が褐変して見える"],
  ["ツツジ", "チビコブハダニ、チャノヒメハダニ", "葉が赤みを帯びる（チビコブハダニ）。古い葉の裏に多い（チャノヒメハダニ）"],
  ["マツなどの針葉樹", "トドマツノハダニ", "汁を吸って葉が黄化する。卵で冬を越す"],
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">庭の植物</th>
          <th className="border px-2 py-2 text-left">付くダニ</th>
          <th className="border px-2 py-2 text-left">症状や特徴</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.join("|")}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年12月13日に、福岡県「【花き花木】病害虫・雑草の発生生態と防除」（PDF）のダニ類の表1（種ごとの特徴）と表2（植物ごとの種類）を開き、庭に植えられる木について当サイトで組み合わせました。イヌツゲとサンゴジュは表1の寄主植物の欄によります。チャノヒメハダニはヒメハダニ科です。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "hadani-kujo",
  published: "2026-12-13",
  updatedLabel: "2026年12月13日",
  h1: "庭木・バラのハダニの駆除｜高温で乾く時期に葉裏を確かめ、水を吹きかけて早めに減らす",
  breadcrumbLabel: "ハダニの駆除（庭木・バラ）",
  tagChips: ["ハダニ", "庭木の害虫", "バラ", "ツツジ", "葉が白い"],
  ldHeadline: "庭木・バラのハダニの駆除｜高温で乾く時期に葉裏を確かめ、水を吹きかけて早めに減らす",
  ldDescription:
    "庭木とバラに付くハダニの種類・症状・駆除の手順を、自治体と研究機関の資料をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        庭木やバラの葉に白や黄色の細かい点が増え、全体がかすれて見えるときは、葉裏のハダニを疑います。大和市の園芸相談は、バラのダニについて<Hl>夏の乾燥期に多発するため、風通しを良くし、葉の裏に水を吹き飛ばすようにかける</Hl>と回答しています（出典：<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>、2026年12月13日確認）。
      </p>
      <p>
        福岡県の資料は、高温で乾くときは<Hl>卵から成虫まで6〜10日くらい</Hl>で、短期間に著しい被害が出るとしています（出典：<a href={FUKUOKA} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a>、同日確認）。数が少ないうちに見つけることが、駆除の手間を左右します。
      </p>
    </>
  ),
  conclusionTitle: "梅雨明けから秋は週に1度、葉裏を見ます。白い点が出始めたら葉裏に水をかけ、ひどい葉は取り除き、増え続ける場合だけ殺ダニ剤を種類を替えながら使います。",
  conclusionBody: (
    <>
      <p>庭でよく見る木ごとに、付くダニの種類と症状を整理すると次のとおりです。</p>
      {table}
      <p className="mt-4">
        葉が<Hl>白くなる木（キンモクセイ・サンゴジュなど）と、赤茶色に見える木（ツゲ・ツツジ）</Hl>があります。葉が赤みを帯びただけでは寒さや乾燥と見分けにくいため、葉裏を確かめて判断します。
      </p>
    </>
  ),
  basicsHeading: "ハダニが増える仕組みと見つけ方",
  basicsIntro: <p>福岡県と北海道立総合研究機構の資料にある内容を整理しました。</p>,
  basicsLabel: "特徴",
  basics: [
    {
      title: "1年に10回以上、世代を繰り返す",
      desc: "福岡県は、種によって差はあるものの年間10数世代を繰り返し、雌1匹あたりの産卵数は平均100卵以上に及ぶとしています。",
    },
    {
      title: "大きさは0.3〜0.6mm",
      desc: "肉眼では点にしか見えません。葉裏を白い紙の上で軽くたたき、動く点があるかを見ると確かめやすくなります。虫めがねがあると確実です。",
    },
    {
      title: "針葉樹は春の乾燥でも増える",
      desc: "北海道立総合研究機構は、針葉に微小な黄色や白い斑点が多数見られる場合にハダニの被害と思われるとし、春に乾燥するとよく多発するとしています。",
    },
    {
      title: "暖かい冬は活動を続ける種類がいる",
      desc: "ミカンハダニは休眠せず、気温が9℃以上なら活動します。キンモクセイやサンゴジュでは、冬でも葉の色抜けが進むことがあります。",
    },
    {
      title: "周りの雑草が越冬と増殖の場所になる",
      desc: "福岡県は、周辺の雑草で越冬・増殖するため、除草を徹底して侵入を減らすとしています。",
    },
  ],
  stepsHeading: "ハダニを減らす手順",
  stepsIntro: <p>薬剤に頼る前にできることから順に並べました。</p>,
  steps: [
    {
      title: "葉裏を見て、出ている範囲を確かめる",
      desc: "色の抜けた葉の裏と、その周りの緑の葉の裏を見ます。1本の枝だけか、木全体かで次の作業が変わります。",
    },
    {
      title: "葉裏に勢いよく水をかける",
      desc: "ホースの先を下から上に向け、葉裏に当てます。葉が乾く時間を残せる午前中が作業しやすい時間帯です。数日おきに繰り返します。",
    },
    {
      title: "混んだ枝と株元の草を減らす",
      desc: "込み合った枝を抜いて風を通し、株元の雑草を取ります。刈り込む木では、次の剪定時期に合わせて内側の枝も減らします。",
    },
    {
      title: "増え続ける場合は、種類の違う殺ダニ剤を順に使う",
      desc: "福岡県は、ハダニは薬剤抵抗性がつきやすいため、同じ系統の薬剤を続けて使わないとしています。東京都の一覧では、樹種別にマツ・ヤナギなどのハダニ類の登録農薬が載っています。薬剤を使う場合は、農薬のラベルで対象の樹木と害虫を確認してください。",
    },
  ],
  ngHeading: "ハダニの駆除で避けたいこと",
  ngs: [
    {
      title: "同じ薬剤を続けて散布することは避けます",
      desc: "効きにくいハダニが残り、次の世代で増えます。成分の系統が違うものに替えます。",
    },
    {
      title: "葉の表だけに水や薬剤をかけることは避けます",
      desc: "ナミハダニやカンザワハダニは主に葉裏に付きます。表からの散布では届きにくくなります。",
    },
    {
      title: "夏の強い剪定で一度に葉を減らすことは避けます",
      desc: "弱った木に高温と乾燥が重なります。被害の強い枝葉を取り除く程度にとどめ、本格的な剪定は木ごとの適期に行います。",
    },
  ],
  proHeading: "業者に頼む目安",
  proParas: [
    <p key="1">
      背の高い生垣や高木では、葉裏に水や薬剤を届かせるのが難しくなります。木全体の葉の色が抜けている場合や、毎年同じ木で繰り返す場合は、消毒と剪定の両方に対応する業者に相談してください。住宅地で薬剤を散布するときは、近隣への事前の声かけも確認します。登録農薬の一覧は<a href={TOKYO} className={A} target="_blank" rel="noopener noreferrer">東京都 樹種別の病害虫と主な登録農薬（PDF）</a>、針葉樹の回答は<a href={HRO} className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 森とみどりのＱ＆Ａ 虫害</a>によります（いずれも2026年12月13日確認）。
    </p>,
    <p key="2">
      葉が白い原因がハダニか病気か分からないときは<Link href="/niwaki-ha-shiroi/" className={A}>庭木の葉が白くなる原因</Link>、キンモクセイの場合は<Link href="/kinmokusei-gaichu/" className={A}>キンモクセイの害虫</Link>を先に確認してください。
    </p>,
  ],
  ctaHeading: "庭木の害虫対策を業者に相談する",
  ctaText: "高木や生垣の薬剤散布と、風通しをよくする剪定をあわせて相談できます。",
  faqHeading: "ハダニの駆除でよくある質問",
  faqs: [
    {
      q: "ハダニは水だけで駆除できますか？",
      a: "大和市は、葉の裏に水を吹き飛ばすようにかける方法を挙げ、あわせて殺ダニ剤の散布を案内しています。発生の初期は散水で数を減らし、増え続ける場合は薬剤の使用を検討します。",
    },
    {
      q: "いつ発生しますか？",
      a: "高温で乾燥する時期に増えます。バラでは夏の乾燥期、針葉樹では春の乾燥時にも多発します。",
    },
    {
      q: "どの庭木に付きやすいですか？",
      a: "福岡県の表では、バラ、ツゲ、ツツジ、モクセイ、サンゴジュに付くハダニ類が挙げられています。",
    },
    {
      q: "雨が続くと減りますか？",
      a: "福岡県と大和市の資料は、いずれも乾燥した条件で多発するとしています。雨の当たらない軒下の鉢や生垣の内側は乾きやすいため、雨の多い時期でも葉裏を確認してください。",
    },
  ],
  related: [
    { href: "/minibara-sodatekata/", label: "ミニバラの育て方", desc: "置き場所・水やり・花後の切り戻し" },
    { href: "/niwaki-ha-shiroi/", label: "庭木の葉が白くなる原因", desc: "うどんこ病とハダニの見分け方" },
    { href: "/kinmokusei-gaichu/", label: "キンモクセイの害虫", desc: "キンモクセイに付く5種類の虫の被害" },
    { href: "/kaigaramushi-aburamushi/", label: "カイガラムシ・アブラムシ等の見分け方", desc: "庭木の汁を吸うほかの虫" },
    { href: "/bara-teire-kihon/", label: "庭のバラの手入れの基本", desc: "剪定と病害虫の年間作業" },
    { href: "/conifer-teire/", label: "コニファーの剪定・手入れ", desc: "針葉樹が茶色くなる原因" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
