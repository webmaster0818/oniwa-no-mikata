import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/matsu-hiryo/";
const A = "text-[#2D7F3E] underline";
const NAE = "https://www.rinya.maff.go.jp/kinki/kyoto/information/kotomatu/pdf/200310uekaetejun.pdf";
const NAKA = "https://www.rinya.maff.go.jp/kinki/kyoto/information/kotomatsu/190608/index.html";
const SYU = "https://www.rinya.maff.go.jp/j/kanbatu/syubyou/attach/pdf/syubyou-59.pdf";
const NMATSU = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=612";

export const metadata: Metadata = {
  title: { absolute: "松の肥料は原則いらない｜与えるのは土がやせて葉ふるい病が出るときなど。葉の色で見る不足のサイン｜お庭のミカタ" },
  description: "松に肥料が必要かどうかを、庭の松・鉢の苗・病気が出た松に分けて解説します。やせた土を好む性質、完熟堆肥を施す場合、窒素の与えすぎによる害、アカマツの苗の葉色に出る養分不足のサインを公的資料から整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "松の肥料",
    description: "松に肥料が原則不要とされる理由と、堆肥を施す場合、葉色に出る養分不足のサインを公的資料をもとに解説した記事です。",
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
  slug: "matsu-hiryo",
  published: "2026-12-25",
  updatedLabel: "2026年12月25日",
  h1: "松の肥料｜原則不要とされる理由と、与えてよい場合の見分け方",
  breadcrumbLabel: "松の肥料",
  tagChips: ["松", "肥料", "堆肥", "黒松", "葉ふるい病"],
  ldHeadline: "松の肥料｜原則不要とされる理由と、与えてよい場合の見分け方",
  ldDescription: "松に肥料が原則不要とされる理由と、堆肥を施す場合、葉色に出る養分不足のサインを公的資料をもとに解説した記事です。",
  lead: (<>
    <p className="mb-4">松は、<Hl>肥料を定期的に与えなくても育つ木</Hl>です。林野庁の近畿中国森林管理局は、鉢に植え替えた松の苗について、やせた土地を好むため肥料は原則として不要とし、与えすぎに注意するよう案内しています（出典：<a href={NAE} className={A} target="_blank" rel="noopener noreferrer">林野庁 近畿中国森林管理局「抵抗性マツの苗の植え替え手順」</a>、2026年12月25日確認）。</p>
    <p className="mb-4">例外は、土の有機物が足りず、病気が出ている場合です。新潟県都市緑花センターは、春に葉が枯れて落ちる「葉ふるい病」はやせ地で多いとして、完熟堆肥を施して木の勢いを取り戻すよう回答しています（出典：<a href={NMATSU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「マツ」</a>、2026年12月25日確認）。</p>
  </>),
  conclusionTitle: "元気な松には与えません。葉色が悪いときは、肥料の前に病気・根・日当たりを確認します。",
  conclusionBody: (<><p className="mt-4">松の状態ごとに、肥料の考え方を整理しました。</p>{table(["松の状態", "肥料", "理由と対応"], [["葉の色がよく、枝も伸びている", "与えない", "やせた土でも育つ。伸びすぎると手入れが増える"], ["植え替えた直後の苗", "与えない", "水のやりすぎ、日光不足とともに、肥料の与えすぎに注意"], ["春に前年の葉が茶色くなって落ちる", "完熟堆肥", "葉ふるい病は有機質の少ないやせ地に多い。落ち葉も片付ける"], ["葉に斑点や虫がある", "先に病害虫の対処", "肥料では治らない。症状を確かめる"], ["全体が急に茶色くなった", "与えない", "松くい虫の被害が疑われる。業者に相談する"]])}<p className="text-xs mt-2 text-gray-600"><a href={NAE} className={A} target="_blank" rel="noopener noreferrer">近畿中国森林管理局の手順書</a>と<a href={NMATSU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センターの回答</a>をもとに、当サイトで状態ごとに整理しました（2026年12月25日確認）。「手入れが増える」「肥料では治らない」は当サイトの説明です。</p></>),
  basicsHeading: "松の肥料で知っておきたい性質",
  basicsIntro: <p>松は、ほかの花木や果樹と同じ感覚で肥料を与えると、かえって弱い枝葉になることがあります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "やせた土と乾燥に耐える", desc: "林野庁サイト掲載の資料は、クロマツを、乾燥や潮風に耐え、やせた土壌にも生育する木としています。海岸の防風林や防潮林に使われるのも、この性質によるものです。" },
    { title: "窒素が多いと弱い苗になる", desc: "同じ資料は、苗木が窒素を吸いすぎると、葉は濃い緑で大きく育つものの、軟弱になり、寒さや乾燥の害、病害虫を受けやすくなると説明しています。" },
    { title: "苗木の生産者も発芽後の松に施肥していない", desc: "苗木業者の中西至誠園は、近畿中国森林管理局の質問に対し、発芽がそろった松の苗について、水やりや施肥は基本的に行わないと答えています。" },
    { title: "弱い酸性の土に合う", desc: "アカマツの苗に合う土のpHは4.8〜5.6とされています。石灰をまいて中性に近づけると、鉄やマンガンを吸えなくなり、新しい葉が黄色くなることがあります。" },
  ],
  stepsHeading: "松に堆肥や肥料を与えるか判断する手順",
  stepsIntro: <p>「葉の色が悪いから肥料」と決める前に、次の順で確認します。</p>,
  steps: [
    { title: "葉の変色の始まり方を見る", desc: "斑点があるか、下の葉からか、新しい葉からかを確認します。斑点や虫のふんがあれば、病害虫への対処が先です。" },
    { title: "根元の水はけを確認する", desc: "マグネシウム不足に似た症状は、根腐れを起こした苗木にも現れます。土がいつも湿っている場合は、水はけの改善を優先します。" },
    { title: "完熟した堆肥を選ぶ", desc: "未熟な堆肥は、熟す過程で周りの窒素を使い、一時的な窒素不足を招きます。袋の表示で、完熟と確認できるものを使います。" },
    { title: "根元から離して施す", desc: "化学肥料を使う場合は、木から少し離し、葉にかからないようにします。葉が朝露で濡れているときは避けます。量は製品の表示に従います。" },
  ],
  ngHeading: "松の肥料で避けたいこと",
  ngs: [
    { title: "8月以降に窒素の多い肥料を与えること", desc: "苗木を育てる畑の基準では、8月上旬以降の窒素肥料は、軟弱に徒長した苗になるおそれがあるため施用しないとされています。庭の松でも、夏の後半の追肥は避けます。" },
    { title: "急に枯れ始めた松へ肥料を足すこと", desc: "夏から秋に全体が急に褐色になる場合、松くい虫の被害が疑われます。肥料では回復しないため、伐採を含めた相談を急ぎます。" },
    { title: "石灰を庭全体にまくこと", desc: "芝生や菜園のために石灰をまくときは、松の根元まで広げないようにします。" },
  ],
  proHeading: "葉の色に出る養分不足のサイン",
  proParas: [
    <div key="t"><p>次の表は、アカマツの苗木に現れる養分不足の症状です。庭の大きな松にそのまま当てはまるとは限りませんが、変色の始まる場所を見る手がかりになります。</p>{table(["不足する養分", "葉に出る症状（アカマツの苗木など）"], [["窒素", "苗全体が小さく、葉が淡い黄緑色になる。古い葉から始まる"], ["リン酸", "下の葉の先から暗い紫色になり、8〜9月に赤褐色や赤紫色になる"], ["カリウム", "下の葉の先が赤褐色になり、やがて黄褐色になる"], ["マグネシウム", "8〜9月に葉の先が黄色くなる。根腐れでも似た症状が出る"], ["鉄・マンガン", "新しい葉から黄色や黄白色になる。土が中性〜アルカリ性のときに起こりやすい"]])}<p className="text-xs mt-2 text-gray-600"><a href={SYU} className={A} target="_blank" rel="noopener noreferrer">林野庁サイト掲載「第3部 林業種苗の生産技術」</a>230〜232ページをもとに当サイトが作成しました（2026年12月25日確認）。窒素と鉄・マンガンの行は、苗木全般の説明です。</p></div>,
    <p key="1">斑点や枝先だけの枯れがある場合は、養分不足より病害虫を先に疑います。症状の見分け方は<Link href="/matsu-ha-chairo/" className={A}>松の葉が茶色くなる原因</Link>で解説しています。庭木全般の肥料の時期と置き方は<Link href="/niwaki-hiryo/" className={A}>庭木の肥料・施肥の基礎</Link>をご覧ください。仕立てた大きな松の勢いが落ちている場合は、肥料を足す前に、業者や樹木医に根と土の状態を見てもらう方法もあります。</p>,

    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月25日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NAE} className={A} target="_blank" rel="noopener noreferrer">林野庁 近畿中国森林管理局「抵抗性マツの苗の植え替え手順」（PDF）</a></li>
        <li><a href={NAKA} className={A} target="_blank" rel="noopener noreferrer">林野庁 近畿中国森林管理局「松の育て方についてプロの苗木屋さんの中西様から聞きました！」</a></li>
        <li><a href={SYU} className={A} target="_blank" rel="noopener noreferrer">林野庁サイト掲載「第3部 林業種苗の生産技術」（PDF）153・169〜170・178・230〜232ページ</a></li>
        <li><a href={NMATSU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「マツ」</a></li>

      </ul>
    </div>,
  ],
  ctaHeading: "松の手入れや土の改良を業者に相談する",
  ctaText: "葉の色が変わった時期、これまでに与えた肥料、根元の水はけを伝え、手入れの内容と費用を比較してご検討ください。",
  faqHeading: "松の肥料でよくある質問",
  faqs: [
    { q: "松の肥料はいつ与えますか？", a: "元気な松には、時期を決めて与える必要はありません。苗木を育てる畑の基準では、窒素の追肥は6月から8月上旬までとし、それ以降は施用しません。" },
    { q: "松に油かすを与えてもよいですか？", a: "今回確認した公的資料には、松に油かすを使う方法の記載がありませんでした。有機質の少ない土で葉ふるい病が出ている場合は、完熟堆肥を施す方法が挙げられています。" },
    { q: "鉢植えの松にも肥料はいりませんか？", a: "近畿中国森林管理局は、鉢に植え替えた苗についても、肥料は原則として不要としています。盆栽として仕立てた松の施肥は、今回確認した資料には記載がありませんでした。" },
    { q: "松の葉が黄色いのは肥料不足ですか？", a: "肥料不足とは限りません。病気、虫、根腐れでも変色します。新しい葉から黄色くなる場合は、土が中性やアルカリ性に傾いていることも考えられます。" },
  ],
  related: [
    { href: "/matsu-ha-chairo/", label: "松の葉が茶色くなる原因", desc: "症状の表と対処" },
    { href: "/matsu-uekae/", label: "松の植え替え", desc: "時期・用土・根回し" },
    { href: "/matsu-teire/", label: "松の手入れの基礎知識", desc: "みどり摘み・もみあげ" },
    { href: "/niwaki-hiryo/", label: "庭木の肥料・施肥の基礎", desc: "寒肥とお礼肥の考え方" },
    { href: "/matsukuimushi-yobo/", label: "庭の松の松くい虫対策", desc: "樹幹注入と伐採の時期" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
