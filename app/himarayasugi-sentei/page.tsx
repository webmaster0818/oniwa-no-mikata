import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/himarayasugi-sentei/";
const A = "text-[#2D7F3E] underline";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const SETAGAYA = "https://www.city.setagaya.lg.jp/documents/4728/29589_7.pdf";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=534";

export const metadata: Metadata = {
  title: { absolute: "ヒマラヤスギの剪定｜生長が速く刈り込みに耐える。根が浅く風に弱いので枝を詰めすぎず高さを管理する｜お庭のミカタ" },
  description: "ヒマラヤスギの剪定時期（熊本市のガイドラインは11〜3月、世田谷区の特性表の手入時期は4〜9月）、円錐形の樹形の保ち方、根が浅く風に弱い点、マツカレハの注意を、熊本市・世田谷区・新潟県都市緑花センターの資料をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ヒマラヤスギの剪定",
    description: "ヒマラヤスギは生長が速く、刈り込みに耐えるマツ科の常緑高木です。根が浅く風に弱いとされています。",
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
  slug: "himarayasugi-sentei",
  published: "2026-12-22",
  updatedLabel: "2026年12月22日",
  h1: "ヒマラヤスギの剪定｜生長が速い木なので早めに枝を整え、根が浅く風に弱い点に注意する",
  breadcrumbLabel: "ヒマラヤスギの剪定",
  tagChips: ["ヒマラヤスギ", "マツ科", "常緑高木", "針葉樹", "円錐形"],
  ldHeadline: "ヒマラヤスギの剪定｜生長が速い木なので早めに枝を整え、根が浅く風に弱い点に注意する",
  ldDescription: "ヒマラヤスギは生長が速く刈り込みに耐えますが、根が浅く風に弱いとされています。",
  lead: (<>
    <p className="mb-4">ヒマラヤスギは<Hl>生長が速く、刈り込みに耐える</Hl>マツ科の常緑高木です。世田谷区の掲載樹種特性表は、参考事項に「生長速い。樹形は円錐形、刈り込みに耐える」と書き、手入時期を<Hl>4〜9月</Hl>としています（出典：<a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 掲載樹種特性表（樹木）</a>、2026年12月22日確認）。</p>
    <p className="mb-4">一方、熊本市のガイドラインは剪定時期を<Hl>11〜3月</Hl>とし、備考に<Hl>「根が浅いので風に弱い」</Hl>と書いています。大きく育つ前から枝を整え、高さと枝の広がりを抑えておくことが、庭で育てるうえでの基本です（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（令和5年8月）</a>、2026年12月22日確認）。</p>
  </>),
  conclusionTitle: "生長が速い分、毎年少しずつ枝を整え、大きくしすぎないことが大切です。",
  conclusionBody: (<><p className="mt-4">公的な資料に載っているヒマラヤスギの手入れの時期と性質は、次のとおりです。二つの資料で示す時期が違うため、並べて載せています。</p><>{table(["項目", "内容", "出典"], [["剪定時期", "11〜3月", "熊本市ガイドライン"], ["手入時期", "4〜9月", "世田谷区 特性表"], ["移植時期", "3〜4月（移植難易は◎）", "世田谷区 特性表"], ["樹形", "円錐形", "熊本市ガイドライン・世田谷区 特性表"], ["生長", "速い・刈り込みに耐える", "世田谷区 特性表"], ["根・風", "根が浅いので風に弱い", "熊本市ガイドライン"], ["日照", "◎（日照を好む）", "世田谷区 特性表"]])}<p className="text-xs mt-2 text-gray-600">出典：熊本市 公共施設樹木の維持管理ガイドライン「熊本平野部の主要樹種の特徴」、世田谷区 掲載樹種特性表（いずれも2026年12月22日確認）。世田谷区の表の記号は、同じ資料の「掲載樹種特性表の見方」によります（移植難易◎＝移植がしやすく活着がよい）。</p></></>),
  basicsHeading: "ヒマラヤスギの性質と、早めに大きさを管理する理由",
  basicsIntro: (<><p>ヒマラヤスギは、円錐形に枝を広げながら速く大きくなる針葉樹です。刈り込みに耐える一方で、根が浅く風に弱いとされているため、高く広く育ってから慌てて切るよりも、早いうちから大きさを抑える手入れが向いています。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "マツ科の常緑高木", desc: "世田谷区の特性表と新潟県都市緑花センターは、いずれもマツ科としています。世田谷区の表では常緑・高木です。" },
    { title: "生長が速く、刈り込みに耐える", desc: "世田谷区の特性表の参考事項です。枝が伸びるのが速いため、手入れの間隔をあけすぎないようにします。" },
    { title: "根が浅く、風に弱い", desc: "熊本市のガイドラインの備考です。強い風を受ける場所では、大きさの管理が特に大切になります。" },
    { title: "秋に開花し、1年かけて球果が育つ", desc: "新潟県都市緑花センターの回答では、10〜11月に開花し、1年をかけて球果が成長するとされています。球果は8〜12cm程度です。" },
  ],
  stepsHeading: "ヒマラヤスギの枝を整える手順",
  stepsIntro: <p>円錐形の輪郭を保ちながら、伸びすぎた枝と不要な枝を減らします。</p>,
  steps: [
    { title: "円錐形の輪郭を決める", desc: "幹を中心にした三角形のシルエットを基準にし、そこから飛び出した枝を確かめます。" },
    { title: "枯れ枝・下がった枝を付け根から切る", desc: "枯れた枝や、下に垂れて通路や屋根に当たる枝を、幹や太い枝との分かれ目で切ります。" },
    { title: "伸びすぎた枝を分かれ目まで戻す", desc: "輪郭からはみ出した枝は、内側に向かう枝の分かれ目で切り、切り口が目立たないようにします。" },
    { title: "混み合った枝を間引く", desc: "重なった枝を減らすと、樹冠の内側に風が通りやすくなります。" },
    { title: "残した枝の量を確かめる", desc: "片側だけ枝が多い・少ない状態になっていないかを見て、偏りを整えます。" },
  ],
  ngHeading: "ヒマラヤスギの手入れで避けたいこと",
  ngs: [
    { title: "大きくなるまで放置すること", desc: "生長が速いため、数年放置すると庭木として扱える大きさを超えやすくなります。根が浅く風に弱い点も考えると、早めの管理が安全です。" },
    { title: "高い位置の作業を一人で行うこと", desc: "高木になると脚立やはしごでの作業になります。落下の危険があるため、届かない高さは業者に任せます。" },
    { title: "葉の食害を見過ごすこと", desc: "熊本市のガイドラインは、マツカレハが発生しやすい樹木にマツ類とヒマラヤスギを挙げ、6〜7月頃に発生し、発生量が多いと木が丸坊主になり枯死することが多いとしています。" },
  ],
  proHeading: "移植・伐採を考えるときと、業者への相談",
  proParas: [
    <p key="0">まだ小さい木を植え替える場合、世田谷区の特性表の移植時期は3〜4月で、移植難易は「◎（移植がしやすく活着がよい）」です。移植の注意点は<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植の基礎知識</Link>で確認できます。</p>,
    <p key="1">すでに建物より高くなった木や、風で傾いてきた木は、剪定だけで対応できないこともあります。高木伐採や特殊伐採を扱う<Link href="/agents/bassai-takumi/" className="text-[#2D7F3E] underline">伐採の匠</Link>のような業者に頼むときは、北海道・沖縄・四国が対象外である点と、実際に作業する事業者の名前を先に確かめてください。高所の作業の危険は<Link href="/takagi-sentei-kiken/" className={A}>高木の剪定の危険</Link>、伐採の手続きは<Link href="/niwaki-bassai-kyoka/" className={A}>庭木の伐採の許可・届出</Link>で解説しています。同じ円錐形の針葉樹の手入れは<Link href="/conifer-teire/" className={A}>コニファーの手入れ</Link>も参考になります。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月22日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 都市建設局 みどり公園課「公共施設樹木の維持管理ガイドライン」（令和5年8月）</a></li>
<li><a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 掲載樹種特性表（樹木）</a></li>
<li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A ヒマラヤスギ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったヒマラヤスギを業者に相談する",
  ctaText: "高さが2階を超える木や、風で揺れが気になる木は、木の高さと周りの建物・電線との距離を伝え、処分費を含む見積もりを比較してご検討ください。",
  faqHeading: "ヒマラヤスギの剪定でよくある質問",
  faqs: [
    { q: "ヒマラヤスギの剪定時期はいつですか？", a: "熊本市のガイドラインでは11〜3月です。世田谷区の特性表は、手入時期を4〜9月としています。" },
    { q: "ヒマラヤスギは刈り込みできますか？", a: "世田谷区の特性表では「刈り込みに耐える」とされています。円錐形の輪郭を基準に、伸びすぎた枝を整えます。" },
    { q: "ヒマラヤスギは倒れやすいですか？", a: "熊本市のガイドラインは「根が浅いので風に弱い」としています。大きくしすぎないことと、傾きや根元の異常に早く気づくことが大切です。" },
    { q: "ヒマラヤスギにつく害虫はありますか？", a: "熊本市のガイドラインは、マツカレハが発生しやすい樹木としてマツ類とヒマラヤスギを挙げています。発生時期は6〜7月頃です。" },
  ],
  related: [
    { href: "/mominoki-sentei/", label: "もみの木の剪定", desc: "枯れ枝を取る程度にとどめる理由と、必要な広さ" },
    { href: "/conifer-teire/", label: "コニファーの手入れ", desc: "円錐形の針葉樹の剪定" },
    { href: "/kouyamaki-sentei/", label: "コウヤマキの剪定", desc: "生育が遅い円錐形の常緑高木" },
    { href: "/metasequoia-sentei/", label: "メタセコイアの剪定", desc: "円錐形の自然樹形を生かす" },
    { href: "/takagi-sentei-kiken/", label: "高木の剪定の危険", desc: "高所作業の注意点" },
    { href: "/niwaki-bassai-kyoka/", label: "庭木の伐採の許可・届出", desc: "伐る前に確かめること" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種ごとの時期の考え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
