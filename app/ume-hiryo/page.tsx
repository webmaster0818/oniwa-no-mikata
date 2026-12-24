import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/ume-hiryo/";
const A = "text-[#2D7F3E] underline";
const UME = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=74";
const FUKUI = "https://www.maff.go.jp/j/seisan/kankyo/hozen_type/h_sehi_kizyun/attach/pdf/fuk01-10.pdf";

export const metadata: Metadata = {
  title: { absolute: "梅の肥料の時期｜収穫後の7月上旬のお礼肥と3月が基本。樹齢別の割合と庭木・鉢植えの与え方｜お庭のミカタ" },
  description: "梅の肥料を与える時期を、収穫後のお礼肥、3月、5月に分けて解説します。梅産地の福井県の施肥基準から計算した樹齢別の配分、庭の梅の量の目安、鉢植えの与え方、石灰の注意点もまとめました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "梅の肥料",
    description: "梅の肥料の時期と割合を、福井県の施肥基準と新潟県都市緑花センターの回答をもとに解説した記事です。",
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
  slug: "ume-hiryo",
  published: "2026-12-24",
  updatedLabel: "2026年12月24日",
  h1: "梅の肥料｜お礼肥と春の肥料の時期、樹齢別の割合",
  breadcrumbLabel: "梅の肥料",
  tagChips: ["梅", "肥料", "お礼肥", "施肥時期", "庭の果樹"],
  ldHeadline: "梅の肥料｜お礼肥と春の肥料の時期、樹齢別の割合",
  ldDescription: "梅の肥料の時期と割合を、福井県の施肥基準と新潟県都市緑花センターの回答をもとに解説した記事です。",
  lead: (<>
    <p className="mb-4">実をとる梅の肥料は、<Hl>収穫後の7月上旬に与えるお礼肥</Hl>と、3月の肥料が基本です。梅の産地である福井県の施肥基準は、5年生以上の梅について、7月上旬に最も多くの窒素を配分しています（出典：<a href={FUKUI} className={A} target="_blank" rel="noopener noreferrer">福井県の施肥基準「果樹の土づくりと施肥対策」（農林水産省サイト掲載）</a>、2026年12月24日確認）。</p>
    <p className="mb-4">家庭の庭の梅でも、時期の考え方はほぼ共通しています。新潟県都市緑花センターは、梅の施肥の時期を「寒肥とお礼肥」とし、実をならせる管理として、収穫後の礼肥と3月の元肥を挙げています（出典：<a href={UME} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ウメ」</a>、2026年12月24日確認）。</p>
  </>),
  conclusionTitle: "収穫後のお礼肥で木を回復させ、3月の肥料で新しい枝の伸びを支えます。",
  conclusionBody: (<><p className="mt-4">福井県の施肥基準のうち、「紅サシ」以外の品種の窒素量です。かっこ内は、年間の合計に占める割合を当サイトで計算しました。</p>{table(["樹齢", "年間の合計", "7月上旬（お礼肥）", "3月上旬", "5月上旬"], [["2〜4年", "3.6", "なし", "2.4（66.7%）", "1.2（33.3%）"], ["5〜7年", "11.4", "4.8（42.1%）", "3.6（31.6%）", "3.0（26.3%）"], ["8〜10年", "15.6", "7.8（50.0%）", "4.2（26.9%）", "3.6（23.1%）"], ["11〜20年", "19.2", "9.0（46.9%）", "5.4（28.1%）", "4.8（25.0%）"], ["21年以上", "24.0", "12.0（50.0%）", "6.6（27.5%）", "5.4（22.5%）"]])}<p className="text-xs mt-2 text-gray-600">単位は10a（1,000㎡）当たりの窒素成分kg。<a href={FUKUI} className={A} target="_blank" rel="noopener noreferrer">福井県の施肥基準</a>183ページの表をもとに当サイトが作成しました（2026年12月24日確認）。梅園向けの基準のため、庭木1本に与える肥料の重さではありません。割合は四捨五入のため、合計が100%にならない場合があります。</p></>),
  basicsHeading: "梅の肥料の時期ごとの役割",
  basicsIntro: <p>梅は、開花も収穫も他の果樹より早い木です。そのため、前の年に枝や根へ蓄えた養分が、翌春の生長を左右します。</p>,
  basicsLabel: "時期",
  basics: [
    { title: "7月上旬：お礼肥", desc: "収穫で疲れた木を回復させる肥料です。福井県の基準は、8月下旬から9月の栄養状態をよくして花芽を作らせ、養分を蓄えさせるために、収穫後の量を多くすると説明しています。" },
    { title: "3月：春の肥料", desc: "福井県の基準では3月上旬の追肥、新潟県都市緑花センターの回答では3月の元肥にあたります。呼び方は異なりますが、時期は一致しています。" },
    { title: "5月上旬：実を太らせる肥料", desc: "福井県の基準では、紅サシ以外の品種に配分されています。紅サシは実が急に太ると果肉の障害が出やすいため、原則として与えません。" },
    { title: "冬：寒肥", desc: "新潟県都市緑花センターは、寒肥とお礼肥を普通の時期としています。福井県の基準には冬の配分がないため、3月に与える場合は寒肥と重ねて量を増やさないように調整します。" },
  ],
  stepsHeading: "庭の梅に肥料を与える手順",
  stepsIntro: <p>新潟県都市緑花センターが、5年生の梅の相談に答えた量を目安として紹介します。</p>,
  steps: [
    { title: "木の状態を確かめる", desc: "枝の伸び、葉の色、実の付き方を見ます。枝が勢いよく伸びすぎている木は、量を控えめにします。" },
    { title: "収穫後に化成肥料を株の周りにまく", desc: "5年生の木で、2〜3つかみが目安とされています。幹の根元に集中させず、枝の広がりの下に散らします。" },
    { title: "3月に同じ肥料をもう少し多く施す", desc: "同じ回答では、3月の元肥を礼肥より少し多めにするとしています。福井県の基準は7月のほうが多く、資料によって配分が異なります。" },
    { title: "堆肥で土を整える", desc: "福井県の基準は、毎年の堆肥の施用を改善目標に挙げています。深く掘って混ぜる作業は、根を切る影響が少ない秋から冬に行います。" },
  ],
  ngHeading: "梅の肥料で避けたいこと",
  ngs: [
    { title: "未熟な堆肥を大量に入れること", desc: "福井県の基準は、未熟な有機物を多く入れると、一時的に窒素が不足するほか、紋羽病が発生するおそれがあると説明しています。よく熟した堆肥を選びます。" },
    { title: "土を調べずに石灰を毎年まくこと", desc: "梅はカルシウムを多く必要とする木ですが、pHが高すぎる園では施用しないとされています。改良の目標はpH6.0〜6.5です。市販の測定キットなどで確認してから与えます。" },
    { title: "水はけの悪いまま肥料だけを増やすこと", desc: "福井県の資料は、排水の悪い園では有機物を部分的に入れても梅の根がほとんど伸びないため、先に地下水位などを確かめるよう注意しています。肥料の前に水はけを確認します。" },
  ],
  proHeading: "鉢植えの肥料と、業者に相談する目安",
  proParas: [
    <p key="0">鉢植えの梅は与え方が異なります。花後に植え替え、約1か月たってから、油粕の玉肥を月1回のペースで夏まで続けます。手順は<Link href="/ume-hachiue/" className={A}>梅の鉢植えの育て方</Link>で解説しています。</p>,
    <p key="1">肥料を与えても実が付かない場合は、受粉の相手がいないことも考えられます。<Link href="/ume-mi-naranai/" className={A}>梅の実がならない原因</Link>をご確認ください。庭木全般の肥料の種類と与え方は<Link href="/niwaki-hiryo/" className={A}>庭木の肥料</Link>にまとめています。葉の異常や枝枯れを伴う場合は、肥料を足す前に業者や樹木医に状態を見てもらう方法もあります。</p>,

    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月24日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={FUKUI} className={A} target="_blank" rel="noopener noreferrer">福井県の施肥基準「Ⅶ 果樹の土づくりと施肥対策」（PDF・農林水産省サイト掲載）180〜183ページ、193ページ</a></li>
        <li><a href={UME} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ウメ」</a></li>

      </ul>
    </div>,
  ],
  ctaHeading: "梅の剪定や施肥を業者に相談する",
  ctaText: "梅の樹齢、昨年の実の付き方、これまでに与えた肥料を伝え、剪定と施肥をまとめた見積もりを比較してご検討ください。",
  faqHeading: "梅の肥料でよくある質問",
  faqs: [
    { q: "梅の肥料は年に何回必要ですか？", a: "庭の梅では、収穫後のお礼肥と、寒肥または3月の肥料の年2回が目安です。福井県の梅園向けの基準では、品種により7月・3月・5月の3回に分けています。" },
    { q: "梅のお礼肥はいつ与えますか？", a: "収穫が終わった後です。福井県の基準では7月上旬とされています。収穫の時期は地域と品種で異なるため、実をとり終えた時期に合わせます。" },
    { q: "植えたばかりの若い梅にもお礼肥は必要ですか？", a: "福井県の基準では、2〜4年生の梅に7月の配分がなく、3月と5月（紅サシは3月のみ）に少量を与えます。実がなり始めてから、お礼肥を加えます。" },
    { q: "花だけを楽しむ梅にも肥料は必要ですか？", a: "今回確認した基準は、実をとる梅が対象です。鉢植えの花梅については、新潟県都市緑花センターが、花後の植え替えの約1か月後から夏まで油粕の玉肥を与えるよう回答しています。" },
  ],
  related: [
    { href: "/ume-hachiue/", label: "梅の鉢植えと植え替え", desc: "花後の剪定と用土" },
    { href: "/ume-mi-naranai/", label: "梅の実がならない原因", desc: "受粉と開花期の天気" },
    { href: "/ume-sentei/", label: "梅（ウメ）の剪定", desc: "時期と徒長枝の切り方" },
    { href: "/niwaki-hiryo/", label: "庭木の肥料", desc: "種類と時期の基本" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
