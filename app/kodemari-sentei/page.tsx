import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kodemari-sentei/";
const A = "text-[#2D7F3E] underline";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const SETAGAYA = "https://www.city.setagaya.lg.jp/documents/4728/29589_6.pdf";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=240";

export const metadata: Metadata = {
  title: { absolute: "コデマリの剪定｜時期は花後の5〜6月。花芽は9〜10月にできるため、秋以降は枝先を切らない｜お庭のミカタ" },
  description: "コデマリの剪定時期（花後の5〜6月）、花芽ができる時期、古い枝を根元から抜く切り方、地植えと移植の時期を、熊本市の公共施設樹木の維持管理ガイドライン・世田谷区の掲載樹種特性表・新潟県都市緑花センターの回答をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "コデマリの剪定",
    description: "コデマリの剪定は、花が終わった後の5〜6月に行います。花芽は9〜10月にできます。",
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
  slug: "kodemari-sentei",
  published: "2026-12-22",
  updatedLabel: "2026年12月22日",
  h1: "コデマリの剪定｜時期は花が終わった後の5〜6月、古い枝を根元から抜く",
  breadcrumbLabel: "コデマリの剪定",
  tagChips: ["コデマリ", "バラ科", "落葉低木", "花木", "株立ち"],
  ldHeadline: "コデマリの剪定｜時期は花が終わった後の5〜6月、古い枝を根元から抜く",
  ldDescription: "コデマリの剪定は、花が終わった後の5〜6月に行います。花芽は9〜10月にできます。",
  lead: (<>
    <p className="mb-4">コデマリの剪定は、<Hl>花が終わった後の5〜6月</Hl>に行います。熊本市のガイドラインでは、コデマリの開花は4〜5月、花芽ができる時期（花芽分化期）は<Hl>9〜10月</Hl>、花芽の位置は側芽とされています。花芽ができた後に枝先を切ると、翌年の花を落とすことになります（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（令和5年8月）</a>、2026年12月22日確認）。</p>
    <p className="mb-4">切り方は、枝先をそろえて刈るよりも、<Hl>緩やかな曲線を描かなくなった古い枝を元から抜き取る</Hl>方法が示されています。同じ回答では、葉のない時期のほうが株全体の枝の様子を見やすいとされています（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A コデマリ</a>、2026年12月22日確認）。</p>
  </>),
  conclusionTitle: "花後の5〜6月に枝を整え、秋以降は花芽のついた枝先を残します。",
  conclusionBody: (<><p className="mt-4">公的な資料に載っているコデマリの時期をまとめると、次のとおりです。</p><>{table(["項目", "時期・内容", "出典"], [["開花", "4〜5月", "熊本市ガイドライン・世田谷区 特性表"], ["剪定時期", "5〜6月", "熊本市ガイドライン"], ["花芽分化期", "9〜10月（花芽は側芽につく）", "熊本市ガイドライン"], ["手入時期", "5月下旬〜6月上旬、11〜3月", "世田谷区 特性表"], ["移植時期", "2月中旬〜3月、11月〜12月中旬", "世田谷区 特性表"], ["移植のしやすさ", "◎（移植がしやすく活着がよい）", "世田谷区 特性表"]])}<p className="text-xs mt-2 text-gray-600">出典：熊本市 公共施設樹木の維持管理ガイドライン「花芽分化と剪定の時期」「熊本平野部の主要樹種の特徴」、世田谷区 掲載樹種特性表（いずれも2026年12月22日確認）。世田谷区の特性表は、手入時期に11〜3月も挙げています。この時期に作業する場合は古い枝を元から抜く程度にとどめます。花芽は9〜10月にできるため、枝先を短く切りそろえると翌春の花を落とします。</p></></>),
  basicsHeading: "コデマリの性質と、剪定が少なくて済む理由",
  basicsIntro: (<><p>熊本市のガイドラインは、コデマリを「剪定に耐えるが、自然に樹形が整うので枝抜き程度でよい」樹種としています。強く切って形を作るよりも、株立ちの自然な形を保つ手入れが基本です。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "バラ科の落葉低木", desc: "世田谷区の特性表では、バラ科・落葉低木に分類されています。花は白です。" },
    { title: "株立ちになり、生育が速い", desc: "株元から何本も幹が立ちます。生育が速いため、古い幹を順に更新できます。" },
    { title: "日なたを好み、土を選ばない", desc: "特性表の日照は「◎（日照を好む）」、好む土壌は「選ばず」です。花つきを考えると、日の当たる場所が向きます。" },
    { title: "刈り込みに耐える", desc: "特性表の参考事項に「刈り込みに耐える」とあります。ただし、花を楽しむ場合は刈り込みより枝抜きが勧められています。" },
  ],
  stepsHeading: "花後にコデマリを剪定する手順",
  stepsIntro: <p>花が終わった5〜6月に、株全体を見ながら進めます。</p>,
  steps: [
    { title: "株から離れて全体の形を見る", desc: "枝が弓なりに垂れる自然な形を基準にし、形を崩している枝を探します。" },
    { title: "古い枝を根元から抜く", desc: "曲線が出なくなった古い枝や、枯れた枝を株元で切ります。" },
    { title: "混み合った細い枝を間引く", desc: "株の内側で重なり合う枝を減らし、風と日が通るようにします。" },
    { title: "枝先の切りそろえは控える", desc: "外形を一律に刈り込むと、弓なりの枝の形が失われます。高さを抑えたい場合も、長い枝を付け根から抜いて調整します。" },
    { title: "切った枝を片付ける", desc: "切り口が残った株元の枝や落ち葉を取り除きます。" },
  ],
  ngHeading: "コデマリの剪定で避けたいこと",
  ngs: [
    { title: "秋から冬に枝先を短く切ること", desc: "花芽は9〜10月にできます。この後に枝先を切ると、翌春の花が減ります。" },
    { title: "株全体を丸く刈り込むこと", desc: "熊本市のガイドラインでは、枝抜き程度でよいとされています。刈り込みを続けると、コデマリ特有の弓なりの枝が見られなくなります。" },
    { title: "根鉢をほぐさずに植えること", desc: "鉢植えを地植えにするとき、根が鉢の中でびっしり回っている場合は、軽くほぐしてから植えるよう回答されています。" },
  ],
  proHeading: "地植え・移植の時期と、手に負えない株の相談",
  proParas: [
    <p key="0">鉢植えのコデマリを地植えにする時期は、いつでもよいと回答されています。大切なのは、根鉢を軽くほぐし、根と根の間にしっかり土が入るように植えることです（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">植物Q&A コデマリ</a>、2026年12月22日確認）。庭に植えてある株を動かす場合は、世田谷区の特性表の移植時期（2月中旬〜3月、11月〜12月中旬）に合わせます。移植全般の注意点は<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植の基礎知識</Link>で確認できます。</p>,
    <p key="1">同じ春の花木でも、花芽ができる時期は樹種ごとに違います。似た姿のユキヤナギは<Link href="/yukiyanagi-sentei/" className={A}>ユキヤナギの剪定</Link>、花木全般の考え方は<Link href="/kaboku-kaika-teire/" className={A}>花木の開花を良くする手入れ</Link>で解説しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月22日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 都市建設局 みどり公園課「公共施設樹木の維持管理ガイドライン」（令和5年8月）</a></li>
<li><a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 掲載樹種特性表（樹木）</a></li>
<li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A コデマリ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなった株の整理を業者に相談する",
  ctaText: "株立ちの古い幹が増えて手入れが難しい場合は、株元の写真と全体の高さを伝え、処分費を含む見積もりを比較してご検討ください。",
  faqHeading: "コデマリの剪定でよくある質問",
  faqs: [
    { q: "コデマリの剪定時期はいつですか？", a: "花が終わった後の5〜6月です。熊本市のガイドラインでは、剪定時期を5〜6月、花芽分化期を9〜10月としています。" },
    { q: "冬にコデマリを剪定してもよいですか？", a: "古い枝や枯れた枝を根元から抜く作業はできます。葉のない時期は枝の様子が見やすいと回答されています。ただし、秋にできた花芽がついているため、枝先を短く切りそろえることは避けます。" },
    { q: "コデマリを小さくするにはどうすればよいですか？", a: "長く伸びた枝や古い枝を付け根から抜き、本数を減らして調整します。外形を一律に刈り込むと、弓なりの枝の形が失われます。" },
    { q: "コデマリの植え替え・移植はいつですか？", a: "世田谷区の特性表では、2月中旬〜3月と11月〜12月中旬です。移植のしやすさは「◎（移植がしやすく活着がよい）」とされています。" },
  ],
  related: [
    { href: "/temarishimotsuke-sentei/", label: "アメリカテマリシモツケの剪定", desc: "花後の剪定と、株の若返らせ方" },
    { href: "/hakoneutsugi-sentei/", label: "ハコネウツギの剪定", desc: "花の直後の軽い剪定と、古い枝の抜き方" },
    { href: "/viburnum-snowball-sentei/", label: "ビバーナム・スノーボールの剪定", desc: "花の直後に切り、古い幹を更新する" },
    { href: "/kinshibai-sentei/", label: "キンシバイの剪定", desc: "花後の7月に軽く整える花木" },
    { href: "/yukiyanagi-sentei/", label: "ユキヤナギの剪定", desc: "似た姿の春の花木" },
    { href: "/oodemari-sentei/", label: "オオデマリの剪定", desc: "名前の似たスイカズラ科の花木" },
    { href: "/yamabuki-sentei/", label: "ヤマブキの剪定", desc: "古い茎を根元から切る" },
    { href: "/kaboku-kaika-teire/", label: "花木の開花を良くする手入れ", desc: "花が咲かない原因と剪定" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種ごとの時期の考え方" },
    { href: "/niwaki-ishoku/", label: "庭木の植え替え・移植の基礎知識", desc: "できる条件と根回し" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
