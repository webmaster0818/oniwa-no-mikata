import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/shakunage-sodatekata/";
const A = "text-[#2D7F3E] underline";
const SHAKU = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=319";
const SEIYO = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=369";
const KUMA = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const KINKI = "https://kinki.env.go.jp/blog/page_00162.html";
const MHLW = "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000082085.html";

export const metadata: Metadata = {
  title: { absolute: "シャクナゲの育て方｜植え替えは花後すぐか10月。用土・肥料・花が咲かない原因と葉の毒性｜お庭のミカタ" },
  description: "シャクナゲの育て方を、置き場所・用土・植え替え・肥料・花後の手入れに分けて解説します。植え替えの時期、鹿沼土を使う理由、つぼみが開かずに落ちる原因、葉に含まれる有毒成分も公的資料をもとにまとめました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "シャクナゲの育て方",
    description: "シャクナゲの植え替え時期・用土・肥料・花後の手入れと、花が咲かない原因、葉の毒性を公的資料をもとに解説した記事です。",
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
  slug: "shakunage-sodatekata",
  published: "2026-12-24",
  updatedLabel: "2026年12月24日",
  h1: "シャクナゲの育て方｜植え替えの時期と用土、花が咲かないときの確認点",
  breadcrumbLabel: "シャクナゲの育て方",
  tagChips: ["シャクナゲ", "育て方", "植え替え", "用土", "花が咲かない"],
  ldHeadline: "シャクナゲの育て方｜植え替えの時期と用土、花が咲かないときの確認点",
  ldDescription: "シャクナゲの植え替え時期・用土・肥料・花後の手入れと、花が咲かない原因、葉の毒性を公的資料をもとに解説した記事です。",
  lead: (<>
    <p className="mb-4">シャクナゲは、水はけのよい酸性の土に植え、西日と夏の乾燥を避けて育てます。新潟県都市緑花センターは、植え替えの時期を<Hl>花が終わった直後か、成長が止まる秋（10月頃）</Hl>とし、花芽を作っている7月は最も悪い時期だと回答しています（出典：<a href={SEIYO} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「セイヨウシャクナゲ」</a>、2026年12月24日確認）。</p>
    <p className="mb-4">翌年も咲かせるために重要なのは、花後の肥料です。花が咲かないという相談に対し、同センターは肥料不足や鉢の根詰まりを原因に挙げています（出典：<a href={SHAKU} className={A} target="_blank" rel="noopener noreferrer">同「シャクナゲ」</a>、2026年12月24日確認）。シャクナゲは有毒植物のため、小さな子どもやペットのいるご家庭では置き場所にも配慮してください。</p>
  </>),
  conclusionTitle: "花後に花がらを摘んで肥料を与え、植え替えは花後すぐか10月頃に行います。",
  conclusionBody: (<><p className="mt-4">シャクナゲの1年の手入れを、時期ごとに整理しました。</p>{table(["時期", "手入れ", "注意する点"], [["早春（芽が動く前）", "庭植えの株を鉢に上げる場合の適期の一つ", "もう一つの適期は秋"], ["5月〜6月（花の時期と花後）", "花がらを房の付け根から摘む。肥料を与える。植え替えは急いで済ませる", "植え替えた株への肥料は約1か月後から"], ["6月〜7月（花芽ができる時期）", "新芽を切らずに育てる", "根を傷める植え替えは避ける"], ["夏", "西日と地面の高温を避け、乾燥を防ぐ", "真夏の高温期は肥料を休む"], ["10月頃", "花後に植え替えられなかった株を植え替える", "色づいてきた季節外れのつぼみは摘み取る"]])}<p className="text-xs mt-2 text-gray-600">手入れの内容は新潟県都市緑花センターの回答、開花（5月上旬〜6月中旬）と花芽ができる時期（6月上旬〜6月中旬）は<a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」</a>15ページの表をもとに、当サイトで整理しました（2026年12月24日確認）。花芽の時期は、同センターの回答では「夏の間」とされています。開花は種類と地域で前後します。</p></>),
  basicsHeading: "シャクナゲを育てる環境と土",
  basicsIntro: <p>山に自生するシャクナゲの環境を知ると、庭で避けたい条件が分かります。</p>,
  basicsLabel: "環境",
  basics: [
    { title: "水がたまらない土に植える", desc: "環境省近畿環境局は、大台ヶ原のツクシシャクナゲが、表土が薄く水分や栄養分の少ない尾根筋で、霧がかかりやすい場所に見られると紹介しています。庭では、いつも湿っている粘土質の場所を避けます。" },
    { title: "鹿沼土を中心にした酸性の用土を使う", desc: "新潟県都市緑花センターは、シャクナゲの用土として鹿沼土が最も一般的だと回答しています。赤玉土4・鹿沼土2・ピートモス3・バーミキュライト1の配合例もあります。日本のシャクナゲでは、ピートモスは1〜2割で十分としています。" },
    { title: "西日と強い風を避ける", desc: "庭植えの条件として、西日や風が強くなく、排水のよい場所が挙げられています。砂地の庭で育ちが悪いという相談では、夏の乾燥と潮風が原因として挙げられました。" },
    { title: "日陰にしすぎない", desc: "花が咲かない相談では、日よけが強すぎたことや、周囲の木による日照不足も原因に挙がっています。日よけは葉が日焼けしない程度の薄さにします。" },
  ],
  stepsHeading: "鉢植えのシャクナゲを植え替える手順",
  stepsIntro: <p>2年に一度を目安に、花後すぐか10月頃に行います。水やりのときに水がしみ込みにくくなったら、根が鉢いっぱいになったサインです。</p>,
  steps: [
    { title: "花がらを付け根から摘む", desc: "花房を付け根から折り取ります。1輪ずつ摘む必要はありません。すぐ下にある新芽を傷めないように注意します。" },
    { title: "一回り大きい鉢を用意する", desc: "今までと似た用土を使います。鹿沼土だけで植える場合は乾きやすくなるため、夏は朝夕2回の水やりが必要になることがあります。" },
    { title: "根鉢の外側をほぐす", desc: "根鉢の外周の3分の1から4分の1ほどをていねいにほぐします。根鉢を崩さずに植えたため、3年たっても根があまり伸びていなかったとみられる例があります。" },
    { title: "土をなじませて植える", desc: "ほぐした根の間に新しい土が入るように植え、株が動かないようにします。" },
    { title: "風を避けて養生する", desc: "植え替えた直後は風の当たらない場所に置きます。肥料は1か月ほどたって根が落ち着いてから与えます。" },
  ],
  ngHeading: "シャクナゲの手入れで避けたいこと",
  ngs: [
    { title: "伸びた新芽を途中で切ること", desc: "花芽は、花後に伸びた新芽の先端にできます。丈を抑えようとして新芽を切ると、翌年の花がなくなります。" },
    { title: "葉のない古い枝まで切り戻すこと", desc: "シャクナゲは、木質化した古い枝から新しい芽がほとんど出ません。小さく仕立てたい場合は、もともと伸びにくい品種を選びます。" },
    { title: "葉を煎じて飲むこと", desc: "厚生労働省は、ハクサンシャクナゲの葉を煎じて飲んだ人が血圧低下などで入院した例を紹介しています。園芸種のセイヨウシャクナゲも有毒です。" },
  ],
  proHeading: "花が咲かないときの原因と、業者に相談する目安",
  proParas: [
    <p key="0">つぼみができたのに茶色くなって落ちる場合、新潟県都市緑花センターはベニモンアオリンガの幼虫による食害を疑い、つぼみを切って中を確かめるよう勧めています。つぼみが開くときに根からの水が足りず、落ちることもあります。どちらにも当てはまらない場合は、花後の肥料と日当たりを見直します。つぼみの症状の見分け方は<Link href="/kaboku-tsubomi-ochiru/" className={A}>花木のつぼみが落ちる原因</Link>で解説しています。</p>,
    <p key="1">枝の整理は<Link href="/shakunage-sentei/" className={A}>シャクナゲの剪定</Link>をご覧ください。大きな株の移植や、周囲の木を切って日当たりを確保する作業は、業者への相談も検討します。葉の毒性については厚生労働省の資料で確認できます（出典：<a href={MHLW} className={A} target="_blank" rel="noopener noreferrer">厚生労働省「自然毒のリスクプロファイル：高等植物：シャクナゲ類」</a>、2026年12月24日確認）。</p>,

    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月24日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={SHAKU} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「シャクナゲ」</a></li>
        <li><a href={SEIYO} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「セイヨウシャクナゲ」</a></li>
        <li><a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」（PDF）15ページ</a></li>
        <li><a href={KINKI} className={A} target="_blank" rel="noopener noreferrer">環境省近畿環境局 アクティブ・レンジャー日記「鬼が笑う」（2024年12月19日）</a></li>
        <li><a href={MHLW} className={A} target="_blank" rel="noopener noreferrer">厚生労働省「自然毒のリスクプロファイル：高等植物：シャクナゲ類」</a></li>

      </ul>
    </div>,
  ],
  ctaHeading: "シャクナゲの移植や庭の日当たりの改善を相談する",
  ctaText: "株の高さ、植えてからの年数、土の種類、日当たりを伝え、移植や周囲の木の剪定を含む見積もりを比較してご検討ください。",
  faqHeading: "シャクナゲの育て方でよくある質問",
  faqs: [
    { q: "シャクナゲの植え替えはいつがよいですか？", a: "花が終わった直後か、成長が止まる10月頃です。新潟県都市緑花センターは、新芽の先に花芽を作る7月は根を傷めてはいけない時期とし、植え替えを避けるよう回答しています。" },
    { q: "シャクナゲの肥料はいつ与えますか？", a: "花後が最も大切な時期です。油粕の玉肥なら約1か月で効き目がなくなるため、次の新しい肥料に替えます。真夏の高温期は休みます。" },
    { q: "鉢植えのシャクナゲが2年目から咲きません。", a: "花後の肥料不足がまず疑われます。花がらを摘んだら必ず肥料を与え、2年に一度は植え替えて元気な根を育てるよう、新潟県都市緑花センターが回答しています。" },
    { q: "秋につぼみが色づいてきました。咲かせてもよいですか？", a: "同センターは、種ができると木が弱るおそれがあるため、色づいてきたつぼみは切り取るほうがよいとしています。まだ色づいていないつぼみは、そのまま残します。" },
  ],
  related: [
    { href: "/kalmia-sodatekata/", label: "カルミアの育て方", desc: "酸性の土と花後の手入れ、毒性" },
    { href: "/shakunage-sentei/", label: "シャクナゲの剪定", desc: "花がら摘みと花後の手入れ" },
    { href: "/kaboku-tsubomi-ochiru/", label: "花木のつぼみが落ちる原因", desc: "虫・病気・水切れの見分け方" },
    { href: "/azalea-sodatekata/", label: "アザレアの育て方", desc: "鉢植えの植え替えと用土" },
    { href: "/tsubaki-hachiue/", label: "椿の鉢植えと植え替え", desc: "時期・用土・庭への下ろし方" },
    { href: "/kaboku-kaika-teire/", label: "花木の開花を良くする手入れ", desc: "花が咲かない原因と剪定・施肥" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
