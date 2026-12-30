import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/susubyo/";
const A = "text-[#2D7F3E] underline";
const CHIBA_MATSU = "https://www.pref.chiba.lg.jp/annou/shokubo/documents/r8shishin010542.pdf";
const CHIBA_TSUBAKI = "https://www.pref.chiba.lg.jp/annou/shokubo/documents/r8shishin010537.pdf";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf";
const NIIGATA_TSUBAKI = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413";
const NIIGATA_YUZU = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=674";
const YAMATO_NIWAKI = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";
const TOYAMA = "https://www.bgtym.org/fgbank/_wp/wp-content/uploads/2019/03/niwaki14.pdf";
const SAITAMA = "https://www.pref.saitama.lg.jp/documents/289005/info_20261016.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "すす病の治し方と落とし方｜葉や枝が黒くなる原因は虫の排泄物、虫を防除して黒い汚れは水で洗い流す｜お庭のミカタ",
  },
  description:
    "庭木の葉や枝がすすをかぶったように黒くなる「すす病」は、カイガラムシやアブラムシの排泄物に生えたカビです。原因の虫の防除を先に行い、付いた黒い汚れは水の勢いで洗い流します。虫の見つけ方、薬剤を使う時期、木ごとの対処を公的資料をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "すす病とは？葉や枝が黒くなる原因と対処",
    description:
      "すす病は虫の排泄物に生えるカビ。原因の虫を先に防除し、風通しを良くする考え方を公的資料をもとに整理しました。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const data: KnowArticleData = {
  slug: "susubyo",
  published: "2026-11-19",
  updatedLabel: "2026年12月30日",
  h1: "すす病とは？葉や枝が黒くなる原因は虫の排泄物｜先に虫を防除し、風通しを良くする",
  breadcrumbLabel: "すす病",
  tagChips: ["すす病", "カイガラムシ", "アブラムシ", "病害虫", "庭木の病気"],
  ldHeadline: "すす病とは？葉や枝が黒くなる原因は虫の排泄物｜先に虫を防除し、風通しを良くする",
  ldDescription:
    "庭木の葉や枝が黒くすすけるすす病について、千葉県の病害虫防除指針、大和市の園芸相談の回答、埼玉県病害虫防除所の防除情報などをもとに、原因・見つけ方・対処の順番をまとめた記事です。",
  lead: (
    <>
      <p className="mb-4">
        葉や枝、実の表面が<Hl>すすをかぶったように黒く汚れる</Hl>症状は、すす病と呼ばれます。千葉県の病害虫防除指針（花植木・まつ類）では、すす病について「病原菌はカイガラムシの分泌排泄物に繁殖し、黒いカビをつける」と書き、対策は<Hl>カイガラムシ類の防除にもとづいて行う</Hl>としています（出典：<a href={CHIBA_MATSU} className={A} target="_blank" rel="noopener noreferrer">千葉県 病害虫防除指針 花植木（まつ類）（PDF）</a>、2026年11月19日確認）。
      </p>
      <p className="mb-4">
        つまり、黒いカビそのものより先に、<Hl>汁を吸って排泄物を出している虫</Hl>を探すことが対処の出発点になります。大和市が公開している園芸相談の事例でも、葉にススがたくさんついたハッサクについて「すす病。まずカイガラムシを防除する」と回答しています（出典：<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《果樹》（PDF）</a>、2026年11月19日確認）。
      </p>
      <p>
        本記事では、公的機関の資料をもとに、すす病が出る仕組み、原因の虫の見つけ方、対処の順番を整理します。
      </p>
    </>
  ),
  conclusionTitle: "すす病は、虫の排泄物に黒いカビが生えた状態です。黒い汚れを拭く前に、原因の虫を探して防除し、枝を透かして風通しを良くします。",
  conclusionBody: (
    <p>
      千葉県の指針は、すす病の予防をカイガラムシ類の防除にもとづいて行うこと、<Hl>通気の悪い多湿地に出やすいため、そのような場所での栽培を避ける</Hl>ことを挙げています。大和市の回答も、カイガラムシの幼虫期に防除することと、整枝で日当たり・風通しを良くすることを組み合わせています。カイガラムシのほか、埼玉県病害虫防除所の防除情報では、外来種のチュウゴクアミガサハゴロモの吸汁加害でも<Hl>排泄物の上にしばしばすす病が発生する</Hl>としています。原因の虫は木によって異なるため、まず枝や葉の裏をよく見ることから始めます。
    </p>
  ),
  basicsHeading: "すす病について押さえておきたい4つの点",
  basicsIntro: (
    <p>
      以下は、千葉県・埼玉県・大和市の資料と、富山県の公益財団法人花と緑の銀行の会報に掲載された樹木医の記事に書かれている内容を整理したものです。
    </p>
  ),
  basicsLabel: "基本",
  basics: [
    {
      title: "黒い汚れの正体は、虫の排泄物に生えたカビ",
      desc: "千葉県の病害虫防除指針（まつ類）では、すす病の病原菌はカイガラムシの分泌排泄物に繁殖し、黒いカビをつけるとしています。黒い汚れだけを拭き取っても、虫が残っていれば再び汚れが広がります。",
    },
    {
      title: "風通しの悪い、湿った場所に出やすい",
      desc: "千葉県の病害虫防除指針（つばき類・まつ類）では、すす病は通気不良な多湿地に出やすいので、このような場所での栽培を避けるとしています。枝葉が混み合った木や、建物の陰で風が抜けない場所は注意が必要です。",
    },
    {
      title: "原因はカイガラムシだけとは限らない",
      desc: "埼玉県病害虫防除所の防除情報（令和8年10月16日）では、チュウゴクアミガサハゴロモが果樹類・花木類・植木類など数十種以上の植物で確認されており、幼虫と成虫の吸汁加害によって排泄物の上にしばしばすす病が発生するとしています。写真の例にはシャリンバイが挙げられています。",
    },
    {
      title: "すす病は、虫を見つける手がかりになる",
      desc: "花と緑の銀行の会報に掲載された樹木医の記事では、葉にすす病が出て黒くなったり、アリが木に上がり始めたり、樹勢が何となく衰えたりしたら要注意で、枝や葉をよく観察するよう勧めています。小さな虫は10倍程度のルーペで確かめるとしています。",
    },
  ],
  extraSections: [
    {
      heading: "葉に付いた黒い汚れの落とし方",
      body: (
        <>
          <p className="mb-4">
            すでに付いた黒い汚れは、<Hl>水の勢いで洗い流します</Hl>。新潟県都市緑花センターは、葉や幹が黒くなったツバキの相談に、カイガラムシやアブラムシなどの害虫を防いだうえで、付いたすすは水圧で洗い流すと答えています。葉がすすで覆われると<Hl>光合成がしにくくなり、木の元気がないように見える</Hl>とも説明しています（出典：<a href={NIIGATA_TSUBAKI} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A「ツバキ」</a>、2026年12月30日確認）。
          </p>
          <p>
            <Hl>葉の裏だけにカビのようなものが付いている</Hl>場合は、別の病気の可能性があります。同センターは、すす病であれば葉の表に黒いすす状のカビが出ると答えています。
          </p>
        </>
      ),
    },
    {
      heading: "木の種類別に見る、すす病の原因と対処の時期",
      body: (
        <>
          <p>公的な相談窓口の回答から、木ごとの原因と対処を整理すると次のとおりです。</p>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#f3f7f1]">
                  <th className="border px-2 py-2 text-left">木</th>
                  <th className="border px-2 py-2 text-left">原因とされた虫</th>
                  <th className="border px-2 py-2 text-left">回答にある対処</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-2 py-2">ユズ</td>
                  <td className="border px-2 py-2">カイガラムシ、アブラムシ</td>
                  <td className="border px-2 py-2">5月下旬〜6月上旬にカイガラムシを防除し、剪定で日当たりを良くする（大和市）。虫の駆除が基本（新潟県都市緑花センター）</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">サルスベリ</td>
                  <td className="border px-2 py-2">カイガラムシ</td>
                  <td className="border px-2 py-2">冬にマシン油乳剤を散布する（大和市）</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">モチノキ</td>
                  <td className="border px-2 py-2">ルビーロウカイガラムシ</td>
                  <td className="border px-2 py-2">年1回の発生で、幼虫がふ化した時期の薬剤が効く。成長した後は効く薬が限られる（大和市）</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">ツバキ</td>
                  <td className="border px-2 py-2">カイガラムシ、アブラムシなど</td>
                  <td className="border px-2 py-2">害虫を防ぎ、付いたすすは水圧で洗い流す（新潟県都市緑花センター）</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs mt-2 text-gray-600">
              出典：<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《果樹》（PDF）</a>、<a href={YAMATO_NIWAKI} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>、新潟県都市緑花センター 植物Q&A「ツバキ」・<a href={NIIGATA_YUZU} className={A} target="_blank" rel="noopener noreferrer">「ユズ」</a>（いずれも2026年12月30日確認）。薬剤は、その木に登録のある製品をラベルで確認して使います。
            </p>
          </div>
          <p className="mt-4">
            長年放置した場合は手当てが難しくなります。大和市は、カイガラムシの駆除を長く行わず<Hl>木全体が黒くなったモチノキ</Hl>について、防除は難しい状態で、伐採して新しい苗を植えた方がよいと答えています。黒い汚れが一部の枝にとどまるうちに、虫を探して取り除きます。
          </p>
        </>
      ),
    },
  ],
  stepsHeading: "すす病に気づいたときの4つの手順",
  stepsIntro: (
    <p>
      黒い汚れを見つけたら、次の順番で進めます。薬剤を使うかどうかは、虫の種類を確かめてから判断します。
    </p>
  ),
  steps: [
    {
      title: "黒くなった周りの枝・葉の裏を観察する",
      desc: "汚れた葉の上側にある枝や、葉の裏、枝の分かれ目を見ます。殻をかぶった小さな虫、白い綿のようなもの、群がる小さな虫がいないかを確かめます。アリが行き来している場所は、虫がいる手がかりになります。",
    },
    {
      title: "少ないうちは、こすり落として取り除く",
      desc: "花と緑の銀行の会報の樹木医の記事では、薬剤以外の方法として、タワシや歯ブラシなどでカイガラムシ類をこすり落とす方法を紹介しています。虫が集中している細い枝は、切り取って処分する方法もあります。",
    },
    {
      title: "薬剤は幼虫の時期に、ラベルを確かめて使う",
      desc: "大和市の園芸相談の回答では、カイガラムシの幼虫期に殺虫剤を散布して防ぐとしています。ユズの事例では、年1回、5月下旬〜6月上旬のカイガラムシが産卵・ふ化した時期に防除するとしています。薬剤は、対象の木と虫が登録されている製品を選び、ラベルの使用方法を守ります。",
    },
    {
      title: "混んだ枝を透かし、風通しと日当たりを確保する",
      desc: "大和市の回答では、整枝や適切な剪定で日当たり・風通しを良くすることを挙げています。千葉県の指針（つばき類）でも、カイガラムシ類の予防として、適宜剪定を行い、成虫の寄生した枝は除去するとしています。",
    },
  ],
  ngHeading: "すす病の対処で避けたいこと",
  ngs: [
    {
      title: "黒い汚れだけを拭いて終わりにすることは避けます",
      desc: "千葉県の指針のとおり、すす病のカビは虫の排泄物に繁殖します。原因の虫が残っていれば、汚れは再び広がります。拭き取る場合も、あわせて虫の有無を確認します。",
    },
    {
      title: "虫の種類を確かめずに薬剤を散布することは避けます",
      desc: "原因になる虫はカイガラムシ類のほか、アブラムシ類やハゴロモ類などさまざまです。埼玉県の防除情報では、チュウゴクアミガサハゴロモについて、産卵された枝の切除・処分や冬季のせん定を基本の防除方法としています。虫を確かめてから方法を選びます。",
    },
    {
      title: "混み合ったまま放置することは避けます",
      desc: "千葉県の指針では、通気不良な多湿地にすす病が出やすいとしています。枝が重なり合ったままでは、虫も見つけにくく、薬剤もかかりにくくなります。",
    },
  ],
  proHeading: "業者に相談する目安",
  proParas: [
    <p key="1">
      <Hl>木が高くて上の枝まで確認できない、生垣など本数が多い、毎年同じ木にすす病が出る</Hl>といった場合は、剪定とあわせて業者に相談すると作業がまとまります。依頼するときは、黒くなっている場所と、見つけた虫の様子（写真があれば写真）を伝えると話が早く進みます。
    </p>,
    <p key="2">
      原因になりやすい虫の見分け方は<Link href="/kaigaramushi-aburamushi/" className={A}>カイガラムシ・アブラムシ等の見分け方</Link>、病害虫全般の見つけ方は<Link href="/niwaki-byogaichu/" className={A}>庭木の病害虫対策の基本</Link>、薬剤散布を業者に任せるかの判断は<Link href="/niwaki-shodoku-gyosha-handan/" className={A}>庭木の消毒を業者に依頼する判断</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "虫の防除と剪定をまとめて相談する",
  ctaText:
    "すす病は、原因の虫の防除と、風通しを良くする剪定を組み合わせて対処します。高い木や本数の多い生垣は、剪定とあわせて業者に相談すると作業がまとまります。",
  faqHeading: "すす病のよくある質問",
  faqs: [
    {
      q: "すす病の原因は何ですか？",
      a: "千葉県の病害虫防除指針では、病原菌はカイガラムシの分泌排泄物に繁殖し、黒いカビをつけるとしています。埼玉県病害虫防除所の防除情報では、チュウゴクアミガサハゴロモの吸汁加害でも、排泄物の上にしばしばすす病が発生するとしています。",
    },
    {
      q: "黒い汚れを拭き取れば治りますか？",
      a: "原因の虫が残っていれば、汚れは再び広がります。千葉県の指針は、すす病の予防をカイガラムシ類の防除にもとづいて行うとしています。大和市の園芸相談の回答でも「まずカイガラムシを防除する」としています。虫を防除したうえで、付いたすすは水圧で洗い流すと新潟県都市緑花センターは答えています。",
    },
    {
      q: "どんな場所で出やすいですか？",
      a: "千葉県の指針では、通気不良な多湿地に出やすいとしています。枝葉が混み合った木や、風が抜けにくい場所は注意が必要です。",
    },
    {
      q: "薬剤はいつ使えばよいですか？",
      a: "大和市の回答では、カイガラムシの幼虫期に殺虫剤を散布するとしています。ユズの事例では、5月下旬〜6月上旬の産卵・ふ化の時期に防除するとしています。薬剤は対象の木と虫が登録されている製品を選び、ラベルの使用方法を守ってください。",
    },
  ],
  related: [
    { href: "/ruby-rou-kaigaramushi/", label: "ルビーロウカイガラムシ", desc: "すす病を併発するカイガラムシ" },
    {
      href: "/kuroganemochi-sentei/",
      label: "クロガネモチの剪定",
      desc: "枝透かしで風通しを確保",
    },
    {
      href: "/kaigaramushi-aburamushi/",
      label: "カイガラムシ・アブラムシ等の見分け方",
      desc: "庭木につく虫のサインと対処",
    },
    {
      href: "/niwaki-byogaichu/",
      label: "庭木の病害虫対策の基本",
      desc: "異変のサインの見つけ方",
    },
    {
      href: "/niwa-ari-taisaku/",
      label: "庭のアリ対策",
      desc: "アリが集まる原因と対処",
    },
    {
      href: "/sentei-towa/",
      label: "剪定とは？",
      desc: "透かし・切り詰めの違い",
    },
  ],
};

export default function SusubyoPage() {
  return <KnowArticle data={data} />;
}
