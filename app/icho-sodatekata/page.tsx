import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/icho-sodatekata/";
const A = "text-[#2D7F3E] underline";
const KUMA = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const ICHO = "https://www.rinya.maff.go.jp/tohoku/sidou/jumoku/shubetu/ichou.html";
const NICHO = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=56";

export const metadata: Metadata = {
  title: { absolute: "イチョウの育て方｜日なたと水はけのよい場所に植える。種まき・挿し木の時期と大きくしない管理｜お庭のミカタ" },
  description: "イチョウの育て方を、植える場所、種まき、挿し木、剪定、虫の注意点に分けて解説します。種を乾かさずにまく理由、挿し木は3月中旬〜下旬、寒さや強風に強い一方で潮風に弱い性質も、公的資料をもとにまとめました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "イチョウの育て方",
    description: "イチョウの植える場所、種まき、挿し木、剪定、虫の注意点を公的資料をもとに解説した記事です。",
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
  slug: "icho-sodatekata",
  published: "2026-12-25",
  updatedLabel: "2026年12月25日",
  h1: "イチョウの育て方｜植える場所、種まきと挿し木、大きくしない手入れ",
  breadcrumbLabel: "イチョウの育て方",
  tagChips: ["イチョウ", "育て方", "種まき", "挿し木", "ギンナン"],
  ldHeadline: "イチョウの育て方｜植える場所、種まきと挿し木、大きくしない手入れ",
  ldDescription: "イチョウの植える場所、種まき、挿し木、剪定、虫の注意点を公的資料をもとに解説した記事です。",
  lead: (<>
    <p className="mb-4">イチョウは、<Hl>日当たりがよく、乾きぎみの場所に植えれば育てやすい木</Hl>です。熊本市の樹種表では、寒さと風に強く、生長が早い木とされています（出典：<a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」（PDF）</a>、2026年12月25日確認）。</p>
    <p className="mb-4">その一方で、庭では大きさが問題になります。東北森林管理局は、イチョウを落葉高木とし、社寺や街路樹、公園などに植えられ巨木が多いと紹介しています（出典：<a href={ICHO} className={A} target="_blank" rel="noopener noreferrer">東北森林管理局 管内の樹木図鑑「イチョウ」</a>、2026年12月25日確認）。植える前に、広い場所を確保できるかを確認します。</p>
  </>),
  conclusionTitle: "日なたの広い場所に植え、若いうちから幹を1本に決めて、落葉後と春先に枝を整理します。",
  conclusionBody: (<><p className="mt-4">熊本市の樹種表から、イチョウの性質を抜き出しました。</p>{table(["項目", "イチョウの評価", "庭での見方"], [["日当たり", "陽", "日陰を避け、よく日の当たる場所を選ぶ"], ["土の乾湿", "乾", "水がたまる場所を避ける"], ["寒さへの強さ", "強", "寒い地域でも植えられる"], ["潮風への強さ", "弱", "海沿いの庭には向かない"], ["排気などの煙への強さ", "強", "道路沿いにも植えられる"], ["風への強さ", "強", "風の当たる場所でも育つ"], ["生長の速さ", "早", "毎年の枝の整理が必要になる"], ["移植", "易", "ほかの樹種に比べて移しやすい"], ["剪定", "強（11月、3〜4月）", "枝を切る手入れに耐える"]])}<p className="text-xs mt-2 text-gray-600"><a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」</a>（令和5年8月）巻末「熊本平野部の主要樹種の特徴」の評価です。「庭での見方」は当サイトの説明です（2026年12月25日確認）。</p></>),
  basicsHeading: "イチョウを育てる前に知っておきたいこと",
  basicsIntro: <p>植えてから困りやすいのは、大きさとギンナンです。</p>,
  basicsLabel: "確認",
  basics: [
    { title: "雄の木と雌の木がある", desc: "東北森林管理局は、イチョウを雌雄異株としています。種子は「銀杏（ギンナン）」として食用にされます。実をつけるのは雌の木です。" },
    { title: "生長が早く、円錐形に大きくなる", desc: "熊本市の樹種表では、樹形は円錐、生長は「早」です。狭い庭に植えると、将来の剪定や伐採の負担が大きくなります。" },
    { title: "中国原産といわれる", desc: "東北森林管理局は、中国原産といわれているが自生地は不明と紹介しています。東北地方でも、植えられた木を各地で見ることができます。" },
    { title: "葉を食べ尽くす虫が付くことがある", desc: "熊本市は、クスサンが発生しやすい木の一つにイチョウを挙げています。発生は9〜10月で、量が多いと数日で木が丸坊主になるため、早い対応が重要とされています。" },
  ],
  stepsHeading: "イチョウを種・挿し木から育てる手順",
  stepsIntro: <p>新潟県都市緑花センターの回答をもとに、増やす時期と注意点をまとめました。</p>,
  steps: [
    { title: "秋に落ちた実から種を取り出す", desc: "果肉を取り除きます。作業には手袋を使うと安心です。" },
    { title: "乾かないうちに土へまく", desc: "乾いた種は芽が出にくくなります。新潟県都市緑花センターは、芽が出ない原因の一つとして、種を乾かしたことを挙げています。" },
    { title: "冬を越して春の発芽を待つ", desc: "芽が出ないときは掘り出して確かめます。種が生きていれば、翌年の春まで待つ方法もあります。" },
    { title: "挿し木は3月中旬〜下旬に行う", desc: "一般的な時期として回答されています。挿し木の手順は、当サイトの「挿し木のやり方」をご覧ください。" },
    { title: "苗は日当たりと水はけのよい場所に植える", desc: "将来の高さと枝の広がりを考え、建物や電線、隣の敷地から離れた位置を選びます。" },
  ],
  ngHeading: "イチョウを育てるときに避けたいこと",
  ngs: [
    { title: "建物や境界のすぐ近くに植えること", desc: "生長が早く高木になるため、後から枝や落ち葉が隣の敷地へかかりやすくなります。" },
    { title: "種を乾かして保管すること", desc: "秋に取り出した種は、乾く前にまきます。12月にまいた種が翌年の9月になっても芽を出さなかったという相談もあります。" },
    { title: "大きくなってから一度に小さくすること", desc: "円錐形の樹形が崩れます。若いうちから、芯になる幹を1本に保ち、混み合った枝を整理します。" },
  ],
  proHeading: "大きくなったイチョウの手入れと、業者に相談する目安",
  proParas: [
    <p key="0">熊本市のガイドラインは、枝をおおむね45度に立ち上げ、全体を円錐形に仕立てる方針を示しています。枝を抜く剪定では、幹と枝のバランスを保つことに留意します。切る位置と手順は<Link href="/icho-sentei/" className={A}>イチョウの剪定</Link>で解説しています。</p>,
    <p key="1">近所の人が実を拾いに来て困るという相談に対し、新潟県都市緑花センターは、自分の庭の木ではないため、切ればよいというものではないと回答しています（出典：<a href={NICHO} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「イチョウ」</a>、2026年12月25日確認）。隣の木の実や枝で困る場合は、<Link href="/niwaki-rakka-shimatsu/" className={A}>隣の家の木の実が落ちて汚れるとき</Link>をご覧ください。脚立で届かない高さの木は、業者に剪定を依頼します。</p>,

    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月25日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」（PDF）32ページの害虫の表・51〜52ページ・巻末の樹種表</a></li>
        <li><a href={ICHO} className={A} target="_blank" rel="noopener noreferrer">林野庁 東北森林管理局 管内の樹木図鑑「イチョウ」</a></li>
        <li><a href={NICHO} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「イチョウ」</a></li>

      </ul>
    </div>,
  ],
  ctaHeading: "イチョウの剪定や伐採を業者に相談する",
  ctaText: "木の高さ、建物や電線との距離、ギンナンが落ちるかどうかを伝え、剪定と伐採の見積もりを比較してご検討ください。",
  faqHeading: "イチョウの育て方でよくある質問",
  faqs: [
    { q: "イチョウは庭に植えても大丈夫ですか？", a: "植えられますが、高木になるため広い場所が必要です。日当たりがよく、建物や電線から離れた位置を選びます。海沿いの庭は、潮風に弱い性質から注意が必要です。" },
    { q: "ギンナンを植えれば芽が出ますか？", a: "秋に落ちた実から果肉を取り、乾かないうちに植えると、冬を越して春に発芽するのが基本です。乾燥した種は、芽が出にくくなるとされています。" },
    { q: "イチョウの挿し木はいつですか？", a: "新潟県都市緑花センターは、一般的には3月中旬〜下旬と回答しています。" },
    { q: "イチョウは移植できますか？", a: "熊本市の樹種表では、移植は「易」です。ただし、大きく育った木は根鉢が重く、作業に機械が必要になることがあるため、業者に相談してください。" },
  ],
  related: [
    { href: "/icho-sentei/", label: "イチョウの剪定", desc: "芯の立て方と枝の配置" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "時期と土、穂の作り方" },
    { href: "/niwaki-uetsuke/", label: "庭木の植え付け", desc: "月別の適期表と植え方の手順" },
    { href: "/keyaki-sentei/", label: "ケヤキの剪定", desc: "大きくなる落葉高木" },
    { href: "/ochiba-taisaku/", label: "落ち葉対策", desc: "落葉樹の落ち葉の片付け" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
