import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kouyamaki-sentei/";
const A = "text-[#2D7F3E] underline";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const SETAGAYA = "https://www.city.setagaya.lg.jp/documents/4728/29589_6.pdf";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=233";

export const metadata: Metadata = {
  title: { absolute: "コウヤマキの剪定｜時期は3〜4月が目安。生育が遅く自然に円錐形に整うため、枯れ枝と不要枝の整理が中心｜お庭のミカタ" },
  description: "コウヤマキの剪定時期（熊本市のガイドラインでは3〜4月、世田谷区の特性表の手入時期は5月下旬〜6月と11月）、自然樹形を生かす手入れ、移植の時期、冬囲いの考え方を、熊本市・世田谷区・新潟県都市緑花センターの資料をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "コウヤマキの剪定",
    description: "コウヤマキは生育が遅く、自然に円錐形の樹形に整う常緑高木です。剪定時期の目安は3〜4月です。",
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
  slug: "kouyamaki-sentei",
  published: "2026-12-22",
  updatedLabel: "2026年12月22日",
  h1: "コウヤマキの剪定｜時期は3〜4月が目安、自然な円錐形を生かして枝を整理する",
  breadcrumbLabel: "コウヤマキの剪定",
  tagChips: ["コウヤマキ", "常緑高木", "針葉樹", "円錐形", "生育が遅い"],
  ldHeadline: "コウヤマキの剪定｜時期は3〜4月が目安、自然な円錐形を生かして枝を整理する",
  ldDescription: "コウヤマキの剪定時期の目安は3〜4月です。生育が遅く、自然に円錐形の樹形に整います。",
  lead: (<>
    <p className="mb-4">コウヤマキの剪定は、<Hl>3〜4月</Hl>が目安です。熊本市のガイドラインの「熊本平野部の主要樹種の特徴」では、コウヤマキの樹形を円錐、剪定時期を3〜4月とし、備考に<Hl>「自然樹形が美しく整う」</Hl>と書かれています（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（令和5年8月）</a>、2026年12月22日確認）。</p>
    <p className="mb-4">世田谷区の掲載樹種特性表でも、コウヤマキは<Hl>「生育遅い。幹は直立で、円錐形の樹形となる」</Hl>とされています。放っておいても形がまとまりやすい木なので、形を作り込む剪定より、枯れ枝やはみ出した枝を減らす手入れが中心になります（出典：<a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 掲載樹種特性表（樹木）</a>、2026年12月22日確認）。</p>
  </>),
  conclusionTitle: "剪定は3〜4月を目安に、円錐形の輪郭を崩す枝と枯れ枝だけを切ります。",
  conclusionBody: (<><p className="mt-4">公的な資料に載っているコウヤマキの手入れの時期と性質は、次のとおりです。資料によって示している時期が違うため、両方を並べています。</p><>{table(["項目", "内容", "出典"], [["剪定時期", "3〜4月", "熊本市ガイドライン"], ["手入時期", "5月下旬〜6月、11月", "世田谷区 特性表"], ["移植時期", "2月下旬〜3月", "世田谷区 特性表"], ["樹形", "円錐形（幹は直立）", "熊本市ガイドライン・世田谷区 特性表"], ["生育の速さ", "遅い", "世田谷区 特性表"], ["日照", "△〜○（日影を好む〜半日影）", "世田谷区 特性表"], ["好む土壌", "砂壌土", "世田谷区 特性表"]])}<p className="text-xs mt-2 text-gray-600">出典：熊本市 公共施設樹木の維持管理ガイドライン「熊本平野部の主要樹種の特徴」、世田谷区 掲載樹種特性表（いずれも2026年12月22日確認）。世田谷区の表の記号は、同じ資料の「掲載樹種特性表の見方」によります。世田谷区の表は「マキ」科、新潟県都市緑花センターは「コウヤマキ科」と分類しています。</p></></>),
  basicsHeading: "コウヤマキが強い剪定をあまり必要としない理由",
  basicsIntro: (<><p>コウヤマキは、幹がまっすぐ立ち、枝が自然に円錐形にまとまる常緑の高木です。生育が遅いため、毎年大きく切り戻して大きさを抑える必要は少なく、樹形を乱す枝を見つけて整理する手入れが向いています。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "常緑の高木で、幹が直立する", desc: "世田谷区の特性表では、常緑・高木に分類され、幹は直立とされています。" },
    { title: "生育が遅い", desc: "特性表の参考事項に「生育遅い」とあります。切った枝が元に戻るまでに時間がかかるため、一度に多く切らないことが大切です。" },
    { title: "日陰〜半日陰でも育つ", desc: "特性表の日照は「△〜○」で、日影を好む〜半日影の中間とされています。" },
    { title: "自然樹形が整いやすい", desc: "熊本市のガイドラインの備考は「自然樹形が美しく整う」です。円錐形の輪郭を基準に手入れします。" },
  ],
  stepsHeading: "3〜4月にコウヤマキを手入れする手順",
  stepsIntro: <p>熊本市のガイドラインが「剪定すべき枝」として挙げる枯れ枝・病気の枝・樹形を乱す枝などを基準に、少しずつ進めます。</p>,
  steps: [
    { title: "離れた位置から円錐形の輪郭を確かめる", desc: "幹を中心にした三角形のシルエットを思い描き、そこから大きく飛び出している枝を探します。" },
    { title: "枯れ枝・病気の枝を付け根から切る", desc: "茶色くなった枝や、病気が出ている枝を先に取り除きます。" },
    { title: "飛び出した枝を分かれ目で切る", desc: "輪郭からはみ出す枝は、途中で切りそろえず、内側の枝の分かれ目まで戻して切ります。" },
    { title: "混み合った内側の枝を少し減らす", desc: "重なり合う枝や、幹から出た細い枝を間引き、内側に日と風が入るようにします。" },
    { title: "切り終えたら全体をもう一度見る", desc: "片側だけ薄くなっていないかを確かめ、足りない分は翌年に回します。" },
  ],
  ngHeading: "コウヤマキの手入れで避けたいこと",
  ngs: [
    { title: "一度に多くの枝を切ること", desc: "生育が遅い木のため、切りすぎると形が戻るまで長くかかります。" },
    { title: "枯れ枝や病気の枝を残しておくこと", desc: "熊本市のガイドラインは、剪定すべき枝として枯れ枝・病気の枝・枯れた場合に危険をきたすおそれのある枝などを挙げています。形を整える前に、まずこれらを取り除きます。" },
    { title: "秋に強く切り込むこと", desc: "熊本市のガイドラインは常緑樹について、剪定後に寒風を受けると残した葉が枯れることがあるため、秋の強剪定は避けた方が良いとしています。" },
  ],
  proHeading: "移植・冬囲いと、高くなった木の相談",
  proParas: [
    <p key="0">庭のコウヤマキを植え替える場合、世田谷区の特性表の移植時期は2月下旬〜3月です。移植全般の注意点は<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植の基礎知識</Link>で確認できます。</p>,
    <p key="1">雪の多い地域では冬囲いを迷うこともあります。新潟県都市緑花センターは、2mほどのコウヤマキの冬囲いについて「雪や風対策として冬囲いをするものなので、しなくても枯れるものではない」とし、予算と相談してできれば冬囲いをするのがよいと回答しています（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A コウヤマキ</a>、2026年12月22日確認）。冬囲いのやり方は<Link href="/fuyugakoi-yukigakoi/" className={A}>冬囲い・雪囲い</Link>で解説しています。</p>,
    <p key="2">同じ円錐形の針葉樹の手入れは<Link href="/conifer-teire/" className={A}>コニファーの手入れ</Link>や<Link href="/metasequoia-sentei/" className={A}>メタセコイアの剪定</Link>も参考になります。脚立が必要な高さになった木は、<Link href="/takagi-sentei-kiken/" className={A}>高木の剪定の危険</Link>も確認してください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月22日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 都市建設局 みどり公園課「公共施設樹木の維持管理ガイドライン」（令和5年8月）</a></li>
<li><a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 掲載樹種特性表（樹木）</a></li>
<li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A コウヤマキ</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "高くなったコウヤマキの手入れを業者に相談する",
  ctaText: "脚立で届かない高さになった場合は、木の高さと周りの建物・電線との距離を伝え、処分費を含む見積もりを比較してご検討ください。",
  faqHeading: "コウヤマキの剪定でよくある質問",
  faqs: [
    { q: "コウヤマキの剪定時期はいつですか？", a: "熊本市のガイドラインでは3〜4月です。世田谷区の特性表は、手入時期を5月下旬〜6月と11月としています。" },
    { q: "コウヤマキは毎年剪定が必要ですか？", a: "公的資料では、生育が遅く、自然に円錐形の樹形に整う木とされています。毎年大きく切る必要は少なく、枯れ枝やはみ出した枝の整理が中心です。" },
    { q: "コウヤマキに冬囲いは必要ですか？", a: "新潟県都市緑花センターは、冬囲いは雪や風への対策で、しなくても枯れるものではないと回答しています。予算と相談し、できればするのがよいとしています。" },
    { q: "コウヤマキの植え替え・移植はいつですか？", a: "世田谷区の特性表では、移植時期は2月下旬〜3月です。" },
  ],
  related: [
    { href: "/conifer-teire/", label: "コニファーの手入れ", desc: "円錐形の針葉樹の剪定" },
    { href: "/metasequoia-sentei/", label: "メタセコイアの剪定", desc: "円錐形の自然樹形を生かす" },
    { href: "/himarayasugi-sentei/", label: "ヒマラヤスギの剪定", desc: "同じ円錐形の常緑高木" },
    { href: "/fuyugakoi-yukigakoi/", label: "冬囲い・雪囲い", desc: "雪や風から庭木を守る" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種ごとの時期の考え方" },
    { href: "/niwaki-ishoku/", label: "庭木の植え替え・移植の基礎知識", desc: "できる条件と根回し" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
