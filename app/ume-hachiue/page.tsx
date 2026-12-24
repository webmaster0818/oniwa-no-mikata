import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/ume-hachiue/";
const A = "text-[#2D7F3E] underline";
const UME = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=74";
const KUMA = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";

export const metadata: Metadata = {
  title: { absolute: "梅の鉢植えの育て方｜植え替えは花後の2月末〜3月中旬、根鉢の3分の1を整理して剪定も同時に｜お庭のミカタ" },
  description: "梅の鉢植え（盆梅・寒梅）の植え替え時期と手順、用土、剪定、肥料を解説します。花が終わった後の置き場所、しだれ梅の切り方、翌年の花芽ができる時期も公的資料をもとに整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "梅の鉢植えと植え替え",
    description: "梅の鉢植えの植え替え時期・用土・剪定・肥料と、花後から夏までの管理を公的資料をもとに解説した記事です。",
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
  slug: "ume-hachiue",
  published: "2026-12-24",
  updatedLabel: "2026年12月24日",
  h1: "梅の鉢植えの育て方｜花後の植え替えと剪定、翌年も咲かせる手入れ",
  breadcrumbLabel: "梅の鉢植えと植え替え",
  tagChips: ["梅", "鉢植え", "植え替え", "盆梅", "しだれ梅"],
  ldHeadline: "梅の鉢植えの育て方｜花後の植え替えと剪定、翌年も咲かせる手入れ",
  ldDescription: "梅の鉢植えの植え替え時期・用土・剪定・肥料と、花後から夏までの管理を公的資料をもとに解説した記事です。",
  lead: (<>
    <p className="mb-4">梅の鉢植えは、<Hl>花が終わった後の2月末〜3月中旬</Hl>に、剪定と植え替えを続けて行います。新潟県都市緑花センターは、鉢の中の根を3分の1ほど取り除き、赤玉土だけか、腐葉土を1〜2割混ぜた新しい土で植え替えるよう回答しています（出典：<a href={UME} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ウメ」</a>、2026年12月24日確認）。</p>
    <p className="mb-4">お正月に飾った梅も、花後の手入れをすれば翌年の花を期待できます。大切なのは、植え替えの後から夏までの肥料です。花芽ができる時期は、熊本市のガイドラインで8月中旬とされています（出典：<a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」（PDF）</a>、2026年12月24日確認）。</p>
  </>),
  conclusionTitle: "花後に剪定と植え替えを済ませ、1か月後から夏まで月1回の肥料で育てます。",
  conclusionBody: (<><p className="mt-4">鉢植えの梅の、花後から翌年の開花までの手入れです。</p>{table(["時期", "手入れ", "内容"], [["花が終わってから2月下旬〜3月まで", "戸外に置く", "すぐに植え替えない場合も、室内に置いたままにしない"], ["2月末〜3月中旬", "剪定をしてから植え替える", "根鉢の3分の1ほどを整理し、新しい用土に替える"], ["植え替えの約1か月後", "肥料を始める", "油粕の玉肥を与える"], ["その後、夏まで", "月1回のペースで肥料を続ける", "枝を充実させ、花芽につなげる"], ["8月", "花芽ができる", "8月初め（新潟県都市緑花センター）、8月中旬（熊本市）"]])}<p className="text-xs mt-2 text-gray-600"><a href={UME} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ウメ」</a>の寒梅・花梅への回答と、<a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」</a>15ページの表をもとに、当サイトで整理しました（2026年12月24日確認）。</p></>),
  basicsHeading: "梅の鉢植えを始める前に知っておく性質",
  basicsIntro: <p>熊本市の樹種表では、梅は日当たりのよい場所を好み、寒さに強く、生長が早く、移植しやすい木とされています。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "日当たりのよい戸外で育てる", desc: "寒さに強いため、花を楽しむ間を除いて戸外で管理します。日当たりは「陽」に分類されています。" },
    { title: "生長が早く、毎年の手入れが必要", desc: "枝がよく伸びるため、鉢植えでは毎年の剪定と植え替えで大きさを保ちます。しだれ梅の相談でも、植え替えは毎年行うとよいとされています。" },
    { title: "強い剪定に耐える", desc: "樹種表の剪定の欄は「強」です。葉芽の見えない位置で切っても、植え替えと肥料が十分なら、隠れていた芽が伸び出します。" },
    { title: "花を見る梅と実をとる梅がある", desc: "同センターは、花梅と実梅では実の付き方が異なると説明しています。鉢植えで流通する寒梅や盆梅は、花を楽しむ仕立てが中心です。" },
  ],
  stepsHeading: "梅の鉢植えを植え替える手順",
  stepsIntro: <p>新潟県都市緑花センターの回答では、植え替えの前に剪定を済ませます。</p>,
  steps: [
    { title: "花の付いた枝を切り詰める", desc: "花が咲いた枝を短く残して切ります。株元に近い葉芽を残せれば理想的ですが、見当たらなければ好みの長さで切ってもかまいません。" },
    { title: "根鉢の外側を3分の1ほど取り除く", desc: "鉢から抜き、外側の土と根を3分の1ほど切り詰めてから、残った根をさばきます。" },
    { title: "新しい用土で植える", desc: "赤玉土の小粒〜中粒を使います。腐葉土を混ぜる場合は1〜2割までにします。" },
    { title: "菜箸で土を入れ込む", desc: "根のすき間に菜箸などを差して揺すり、土を十分に行き渡らせます。" },
    { title: "約1か月後から油粕の玉肥を与える", desc: "根が動き始めてから、月に1回の割合で夏まで続けます。" },
  ],
  ngHeading: "梅の鉢植えで避けたいこと",
  ngs: [
    { title: "枝先の芽だけを残して長く伸ばすこと", desc: "葉芽は枝の付け根近くに付きにくいため、「葉芽を残す」ことにこだわると枝が長くなります。切り詰めた後は、肥料で新しい芽を出させます。" },
    { title: "しだれ梅を外向きの芽の上で切ること", desc: "新潟県都市緑花センターは、枝垂れ性の梅は外芽で切らないようにすると回答しています。枝の基部の葉芽を残して切ります。" },
    { title: "春から夏の肥料を忘れること", desc: "植え替えの後の栄養が足りないと、短く切った枝から新しい芽が出にくくなり、花芽も充実しません。" },
  ],
  proHeading: "庭に下ろす場合と、業者に相談する目安",
  proParas: [
    <p key="0">鉢植えの梅が大きくなったら、庭に植える方法もあります。根鉢の外側をほぐして庭の土となじませ、しっかりした支柱で固定します。移植した梅の葉が茶色くなったという7月上旬の相談では、この時期の移植が負担になったと推定されています。庭に下ろす場合も、暑い時期は避けてください。手順は<Link href="/hachiue-jiue-uekae/" className={A}>鉢植えから地植えへの植え替え</Link>で解説しています。</p>,
    <p key="1">庭植えの梅の枝の切り方は<Link href="/ume-sentei/" className={A}>梅の剪定</Link>、肥料の時期と量は<Link href="/ume-hiryo/" className={A}>梅の肥料</Link>をご覧ください。大きな梅の移植や、仕立て直しを伴う強い剪定は、業者への相談も検討します。</p>,

    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月24日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={UME} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ウメ」</a></li>
        <li><a href={KUMA} className={A} target="_blank" rel="noopener noreferrer">熊本市「公共施設樹木の維持管理ガイドライン」（PDF）15ページの花芽の表・巻末の樹種表</a></li>

      </ul>
    </div>,
  ],
  ctaHeading: "梅の移植や仕立て直しを業者に相談する",
  ctaText: "梅の高さと幹の太さ、花を楽しむか実を収穫するかを伝え、作業の時期と費用を比較してご検討ください。",
  faqHeading: "梅の鉢植えでよくある質問",
  faqs: [
    { q: "お正月の寒梅は、花が終わったらどうすればよいですか？", a: "戸外に出し、2月末〜3月中旬に剪定と植え替えを行います。1か月ほどたったら、油粕の玉肥を月1回のペースで夏まで与えます。" },
    { q: "梅の植え替えは毎年必要ですか？", a: "新潟県都市緑花センターは、しだれ梅の植え替えについて、毎年行うとよいと回答しています。小さく仕立てる場合も、毎年の植え替えと肥料を組み合わせます。" },
    { q: "植え替えの土は何を使いますか？", a: "赤玉土だけか、赤玉土に腐葉土を1〜2割混ぜた土です。粒の大きさは小粒から中粒が挙げられています。" },
    { q: "梅の枝はどこで切ればよいですか？", a: "花が咲いた枝を短く残して切ります。鉢植えでは、葉芽の位置に厳密にこだわらなくても、植え替えと肥料が十分なら新しい芽が出ると説明されています。" },
  ],
  related: [
    { href: "/hachiue-uekae-jiki/", label: "鉢植えの植え替え時期", desc: "庭木14種類の早見表と根詰まりのサイン" },
    { href: "/ume-hiryo/", label: "梅の肥料", desc: "時期と回数・樹齢別の割合" },
    { href: "/ume-sentei/", label: "梅（ウメ）の剪定", desc: "時期と徒長枝の切り方" },
    { href: "/ume-byoki/", label: "梅の病気", desc: "黒星病・灰星病などの症状" },
    { href: "/tsubaki-hachiue/", label: "椿の鉢植えと植え替え", desc: "時期・用土・庭への下ろし方" },
    { href: "/hachiue-jiue-uekae/", label: "鉢植えから地植えへの植え替え", desc: "庭に下ろす前の確認事項" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
