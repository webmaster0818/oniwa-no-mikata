import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/hiiragi-nanten-sentei/";
const A = "text-[#2D7F3E] underline";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const SETAGAYA = "https://www.city.setagaya.lg.jp/documents/4728/29589_7.pdf";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=524";

export const metadata: Metadata = {
  title: { absolute: "ヒイラギナンテンの剪定｜時期は3〜4月。古い幹を地際から切って新しい幹に更新する｜お庭のミカタ" },
  description: "ヒイラギナンテンの剪定時期（3〜4月）、古い幹を地際から切って新しい幹を残す更新のしかた、仲間のマホニア・チャリティーの切り戻し、移植の時期を、熊本市・世田谷区・新潟県都市緑花センターの資料をもとに解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "ヒイラギナンテンの剪定",
    description: "ヒイラギナンテンの剪定は3〜4月。大きさを保つには、古い幹を地際から切り、新しい幹を残します。",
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
  slug: "hiiragi-nanten-sentei",
  published: "2026-12-22",
  updatedLabel: "2026年12月22日",
  h1: "ヒイラギナンテンの剪定｜時期は3〜4月、古い幹を地際から切って新しい幹を残す",
  breadcrumbLabel: "ヒイラギナンテンの剪定",
  tagChips: ["ヒイラギナンテン", "メギ科", "常緑低木", "株立ち", "マホニア"],
  ldHeadline: "ヒイラギナンテンの剪定｜時期は3〜4月、古い幹を地際から切って新しい幹を残す",
  ldDescription: "ヒイラギナンテンの剪定は3〜4月。大きさを保つには、古い幹を地際から切り、新しい幹を残します。",
  lead: (<>
    <p className="mb-4">ヒイラギナンテンの剪定は<Hl>3〜4月</Hl>に行います。熊本市のガイドラインでは、剪定時期を3〜4月とし、<Hl>「一定の大きさを維持するには古幹を地際から切除し、新幹を残す」</Hl>と書かれています。枝先を刈りそろえるよりも、株元から幹ごと入れ替えていく手入れです（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（令和5年8月）</a>、2026年12月22日確認）。</p>
    <p className="mb-4">世田谷区の掲載樹種特性表でも、手入時期は<Hl>3〜4月</Hl>です。ヒイラギナンテンは<Hl>メギ科</Hl>の常緑低木で、名前が似ているヒイラギ（モクセイ科）とは別の植物です（出典：<a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 掲載樹種特性表（樹木）</a>、2026年12月22日確認）。</p>
  </>),
  conclusionTitle: "3〜4月に、古くなった幹を株元で切り、若い幹に入れ替えます。",
  conclusionBody: (<><p className="mt-4">公的な資料に載っているヒイラギナンテンの手入れの時期と性質は、次のとおりです。</p><>{table(["項目", "内容", "出典"], [["剪定時期", "3〜4月", "熊本市ガイドライン"], ["手入時期", "3〜4月", "世田谷区 特性表"], ["大きさを保つ方法", "古幹を地際から切除し、新幹を残す", "熊本市ガイドライン"], ["樹形", "株立ち", "熊本市ガイドライン・世田谷区 特性表"], ["移植時期", "4〜6月、10月", "世田谷区 特性表"], ["日照", "○〜△（半日影〜日影を好む）", "世田谷区 特性表"], ["花・実", "花は黄色、実は紫黒色", "世田谷区 特性表"]])}<p className="text-xs mt-2 text-gray-600">出典：熊本市 公共施設樹木の維持管理ガイドライン「熊本平野部の主要樹種の特徴」、世田谷区 掲載樹種特性表（いずれも2026年12月22日確認）。世田谷区の表の記号は、同じ資料の「掲載樹種特性表の見方」によります。</p></></>),
  basicsHeading: "ヒイラギナンテンの性質と、幹を入れ替える理由",
  basicsIntro: (<><p>ヒイラギナンテンは、株元から何本も幹が立つ株立ちの低木です。熊本市のガイドラインは、一定の大きさを維持する方法として、枝先を切り詰めるのではなく、古い幹を地際から切って新しい幹を残すことを挙げています。幹を順に入れ替えていく手入れです。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "メギ科の常緑低木", desc: "世田谷区の特性表と新潟県都市緑花センターは、いずれもメギ科としています。モクセイ科のヒイラギとは別の植物です。" },
    { title: "株立ちになり、生育がよい", desc: "世田谷区の特性表の参考事項に「生育よい。株立ちとなる」とあります。" },
    { title: "半日陰〜日陰でも育つ", desc: "特性表の日照は「○〜△」で、半日影〜日影を好む側の木です。" },
    { title: "黄色い花と紫黒色の実", desc: "特性表には「花は黄色 実は紫黒色」とあります。" },
  ],
  stepsHeading: "3〜4月にヒイラギナンテンを更新する手順",
  stepsIntro: <p>株全体を見て、どの幹を残すかを決めてから切り始めます。</p>,
  steps: [
    { title: "株元を見て、古い幹と新しい幹を見分ける", desc: "株元から立つ幹のうち、太く古いものと、新しく出てきた細い幹を確かめます。" },
    { title: "古い幹を地際で切る", desc: "選んだ古い幹を、株元の地面に近い位置で切り取ります。" },
    { title: "新しい幹を残す", desc: "株元から出ている若い幹は残し、これからの主役として育てます。" },
    { title: "一度に切る本数を抑える", desc: "全部の幹を同時に切らず、年ごとに古いものから順に入れ替えます。" },
    { title: "切った幹と葉を片付ける", desc: "株元に残った枝葉を取り除き、自治体の分別に沿って処分します。" },
  ],
  ngHeading: "ヒイラギナンテンの剪定で避けたいこと",
  ngs: [
    { title: "外側だけを刈りそろえること", desc: "熊本市のガイドラインが示すのは、古い幹を地際から切って新しい幹を残す方法です。外形を刈るだけでは、古い幹が伸び続けます。" },
    { title: "毎年大きく切り戻すこと", desc: "新潟県都市緑花センターは、仲間のマホニア・チャリティーについて、毎年のように切り戻すのは樹勢が弱るので避けると回答しています。" },
    { title: "秋に強く切ること", desc: "熊本市のガイドラインは常緑樹について、剪定後に寒風を受けると残した葉が枯れることがあるため、秋の強剪定は避けた方が良いとしています。" },
  ],
  proHeading: "仲間のマホニア・チャリティーと、移植の時期",
  proParas: [
    <p key="0">新潟県都市緑花センターは、ヒイラギナンテンの仲間のマホニア・チャリティーの切り戻し方について、「好みの位置で切り戻せばよい」とし、毎年のように切り戻すのは樹勢が弱るので避けると回答しています（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A ヒイラギナンテン</a>、2026年12月22日確認）。</p>,
    <p key="1">株を植え替える場合、世田谷区の特性表の移植時期は4〜6月と10月です。移植全般の注意点は<Link href="/niwaki-ishoku/" className={A}>庭木の植え替え・移植の基礎知識</Link>で確認できます。名前の似たヒイラギは<Link href="/hiiragi-sentei/" className={A}>ヒイラギの剪定</Link>、同じく株元で幹を切って更新する南天は<Link href="/nanten-sentei/" className={A}>南天（ナンテン）の剪定</Link>で解説しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月22日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 都市建設局 みどり公園課「公共施設樹木の維持管理ガイドライン」（令和5年8月）</a></li>
<li><a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 掲載樹種特性表（樹木）</a></li>
<li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A ヒイラギナンテン</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "株が大きくなりすぎたときは業者に相談する",
  ctaText: "幹が増えて株元に手が入らない場合は、株の幅と高さの写真を添えて、処分費を含む見積もりを比較してご検討ください。",
  faqHeading: "ヒイラギナンテンの剪定でよくある質問",
  faqs: [
    { q: "ヒイラギナンテンの剪定時期はいつですか？", a: "3〜4月です。熊本市のガイドラインの剪定時期、世田谷区の特性表の手入時期とも3〜4月です。" },
    { q: "ヒイラギナンテンを小さくするにはどうすればよいですか？", a: "熊本市のガイドラインでは、一定の大きさを維持するには古い幹を地際から切り、新しい幹を残すとされています。" },
    { q: "ヒイラギナンテンとヒイラギは同じ仲間ですか？", a: "違います。世田谷区の特性表では、ヒイラギナンテンはメギ科、ヒイラギはモクセイ科です。" },
    { q: "ヒイラギナンテンの植え替えはいつですか？", a: "世田谷区の特性表では、移植時期は4〜6月と10月です。" },
  ],
  related: [
    { href: "/hiiragi-sentei/", label: "ヒイラギの剪定", desc: "名前の似たモクセイ科の木" },
    { href: "/nanten-sentei/", label: "南天（ナンテン）の剪定", desc: "幹を地際で切って更新する" },
    { href: "/manryo-sentei/", label: "万両（マンリョウ）の剪定", desc: "半日陰に向く常緑低木" },
    { href: "/kyou-sentei/", label: "強剪定とは", desc: "木への負担と切った後の管理" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種ごとの時期の考え方" },
    { href: "/niwaki-ishoku/", label: "庭木の植え替え・移植の基礎知識", desc: "できる条件と根回し" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
