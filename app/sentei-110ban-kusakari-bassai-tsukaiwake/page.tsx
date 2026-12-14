import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/sentei-110ban-kusakari-bassai-tsukaiwake/";
const A = "text-[#2D7F3E] underline";
const SENTEI = "https://www.sharing-tech.co.jp/sentei/";
const SENTEI_PRICE = "https://www.sharing-tech.co.jp/sentei/price/";
const KUSAKARI = "https://www.sharing-tech.co.jp/kusakari/";
const KUSAKARI_PRICE = "https://www.sharing-tech.co.jp/kusakari/price/";
const BASSAI = "https://www.sharing-tech.co.jp/baxtusai/";
const BASSAI_PRICE = "https://www.sharing-tech.co.jp/baxtusai/price/";

export const metadata: Metadata = {
  title: {
    absolute: "剪定110番・草刈り110番・伐採110番の使い分け｜作業別の料金の出し方と頼み分け｜お庭のミカタ",
  },
  description:
    "剪定110番・草刈り110番・伐採110番は、いずれもシェアリングテクノロジー株式会社が運営するサービスです。公式の料金ページに載っている単価（剪定 4,000円~(税込)／草刈り・草むしり・芝刈り 163円～/㎡(税込)／伐採 8,200円～/本(税込)）と料金の数え方の違い、どれに電話すればよいかを整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "剪定110番・草刈り110番・伐採110番の使い分け｜作業別の料金の出し方",
    description:
      "同じ会社が運営する3つの110番。料金は「1本あたり」「1㎡あたり」「1本あたり（高さ・太さで見積もり）」と数え方が違います。公式の料金ページをもとに頼み分けを整理しました。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const data: KnowArticleData = {
  slug: "sentei-110ban-kusakari-bassai-tsukaiwake",
  published: "2026-11-01",
  updatedLabel: "2026年11月1日",
  h1: "剪定110番・草刈り110番・伐採110番の使い分け｜作業別の料金の出し方と頼み分け",
  breadcrumbLabel: "剪定110番・草刈り110番・伐採110番の使い分け",
  tagChips: ["剪定110番", "草刈り110番", "伐採110番", "料金", "業者選び"],
  ldHeadline: "剪定110番・草刈り110番・伐採110番の使い分け｜作業別の料金の出し方",
  ldDescription:
    "シェアリングテクノロジー株式会社が運営する剪定110番・草刈り110番・伐採110番について、公式の料金ページに記載された単価と料金の数え方、共通する受付・見積もりの条件、作業内容に応じた頼み分けを整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        剪定110番・草刈り110番・伐採110番は、名前は別々ですが、<Hl>いずれもシェアリングテクノロジー株式会社が運営し、対応可能な提携業者（加盟店）を紹介する仕組み</Hl>のサービスです。3つの公式サイトにはそれぞれ「東証上場企業が運営しております。 (証券コード: 3989)」と記載されています（出典：
        <a href={SENTEI} className={A} target="_blank" rel="noopener noreferrer">剪定110番</a>・
        <a href={KUSAKARI} className={A} target="_blank" rel="noopener noreferrer">草刈り110番</a>・
        <a href={BASSAI} className={A} target="_blank" rel="noopener noreferrer">伐採110番</a>
        の各公式トップページ、2026年11月1日確認）。
      </p>
      <p className="mb-4">
        違いは<Hl>扱う作業と、料金の数え方</Hl>です。公式の料金ページに載っている単価は、剪定110番が「剪定 4,000円~(税込)」、草刈り110番が「草刈り・草むしり・ 芝刈り 163円～/㎡(税込)」、伐採110番が「伐採 8,200円～/本(税込)」です（出典：
        <a href={SENTEI_PRICE} className={A} target="_blank" rel="noopener noreferrer">剪定110番「料金のご案内」</a>・
        <a href={KUSAKARI_PRICE} className={A} target="_blank" rel="noopener noreferrer">草刈り110番「料金のご案内」</a>・
        <a href={BASSAI_PRICE} className={A} target="_blank" rel="noopener noreferrer">伐採110番「料金のご案内」</a>
        、いずれも2026年11月1日確認）。
      </p>
      <p>
        本記事では、この3つをどう頼み分ければよいかを、公式ページに書かれている範囲だけで整理します。各サービスの料金の詳しい見方は、それぞれの個別記事にまとめています。
      </p>
    </>
  ),
  conclusionTitle: "木の形を整えるなら剪定110番、地面の草なら草刈り110番、木そのものを切り倒す・根を抜くなら伐採110番が基本です。",
  conclusionBody: (
    <>
      <p className="mb-3">
        料金ページの単価は、剪定110番が<Hl>木1本あたり</Hl>（剪定1本あたりの料金を料金表を基に算出）、草刈り110番が<Hl>面積1㎡あたり</Hl>、伐採110番が<Hl>1本あたり</Hl>で、伐採は「木の地面から先端までの高さ」「木の幹の太さ」「作業難易度」を考慮して見積もるとされています。
      </p>
      <p>
        3つとも「対応エリア・加盟店により記載価格や条件では対応できない場合がございます」と注記されており、表示の金額は最低額の目安です。実際の金額は現地調査後の見積もりで決まります。
      </p>
    </>
  ),
  basicsHeading: "3つの110番の違い（公式ページの記載）",
  basicsIntro: (
    <>
      <p className="mb-4">各公式サイトの title と料金ページの記載を並べると、次のとおりです（2026年11月1日確認）。</p>
      <div className="overflow-x-auto mb-2">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-green-50">
              <th className="border border-gray-200 p-2 text-left">サービス</th>
              <th className="border border-gray-200 p-2 text-left">料金ページの単価</th>
              <th className="border border-gray-200 p-2 text-left">数え方・見積もりの考え方</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-gray-200 p-2">剪定110番</td>
              <td className="border border-gray-200 p-2">剪定 4,000円~(税込)</td>
              <td className="border border-gray-200 p-2">剪定1本あたりの料金を料金表を基に算出。重機・処分が必要な場合などは別途料金の場合あり</td>
            </tr>
            <tr>
              <td className="border border-gray-200 p-2">草刈り110番</td>
              <td className="border border-gray-200 p-2">草刈り・草むしり・ 芝刈り 163円～/㎡(税込)</td>
              <td className="border border-gray-200 p-2">全国一律、平米単位の料金設定（公式トップの記載）</td>
            </tr>
            <tr>
              <td className="border border-gray-200 p-2">伐採110番</td>
              <td className="border border-gray-200 p-2">伐採 8,200円～/本(税込)</td>
              <td className="border border-gray-200 p-2">高さ・幹の太さ・作業難易度を考慮して見積もり。重機・抜根などは基本料金に含まれない場合あり</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  ),
  basicsLabel: "違い",
  basics: [
    {
      title: "剪定110番：庭木の枝を切って形や大きさを整える",
      desc: "公式サイトの title は「剪定110番 | 剪定、伐採や癒合剤の塗布まで木1本から植木屋のプロが対応！日本全国、24時間365日受付対応！」です。料金ページには対応樹種の例として、常緑樹（サザンカ・カシ・ツバキ・マキ・コニファ・シマトネリコ・キンモクセイ・マツ）と落葉樹（ヤマボウシ・カエデ・モミジ・ハナミズキ）が挙がっています。よくある質問では、1本からでも対応し、剪定以外にもお庭全般のお世話に関わることなら手伝い可能と回答しています。",
    },
    {
      title: "草刈り110番：庭や空き地の草を刈る・抜く、芝を刈る",
      desc: "公式サイトの title は「草刈り110番 | 草刈り・芝刈り・草むしり（草取り）やお庭の雑草対策、除草剤散布、除草シート設置などに日本全国、24時間365日受付対応！」です。料金ページの単価は面積あたりで、個人・法人どちらにも対応し、定期的な草刈りにも対応するとしています。しつこい雑草には防草シート張りや除草剤など、土地に合わせた予防対策を提案するとも書かれています。",
    },
    {
      title: "伐採110番：木を根元から切り倒す、根を抜く",
      desc: "公式サイトの title は「伐採110番 | 庭木の伐採、剪定・間伐などお庭周りのお困りごとに日本全国、24時間365日受付対応！」です。1本からの伐採・抜根に対応し、立会いが難しい場合でも作業は可能（エリア・加盟店により保証に対応できない場合あり）としています。料金ページでは、重機が必要な場合や残った木の根の抜根が必要な場合などは、伐採の基本料金に含まれない場合として挙げられています。",
    },
    {
      title: "3つに共通する受付と見積もりの条件",
      desc: "3サービスとも24時間365日受付で、現地調査の後に無料で見積もりを出し、見積もり後のキャンセルも可能、見積もり確定後の追加料金は発生しないと料金ページに書かれています。ただし、対応エリア・加盟店・現場状況により、事前に確認したうえで調査・見積もりに費用がかかる場合があるとも注記されています。クレジットカードは利用できますが、一部加盟店・エリアでは使えない場合があります。",
    },
  ],
  stepsHeading: "どれに頼むかを決める手順（4つの手順）",
  stepsIntro: (
    <p>
      迷ったときは、木を残すか、草か木か、根まで抜くかの順に考えると決めやすくなります。剪定と伐採の違いは<Link href="/bassai-bakkon-chigai/" className={A}>伐採と抜根の違い</Link>でも整理しています。
    </p>
  ),
  steps: [
    {
      title: "その木を残すかどうかを決める",
      desc: "木を残したまま、伸びた枝を切って小さくしたり形を整えたりしたいなら剪定です。剪定110番に相談します。木そのものが不要、枯れて倒れそう、建物や配管に影響しているといった理由で木をなくしたいなら伐採で、伐採110番に相談します。",
    },
    {
      title: "地面の草が対象なら、面積を測っておく",
      desc: "庭の雑草、芝、空き地の草が対象なら草刈り110番です。料金が1㎡あたりで示されているので、おおよその面積（何坪か、縦横何メートルか）を把握してから問い合わせると見積もりの話が早く進みます。公式の料金ページには、都道府県とお庭の面積を選んで費用の目安を見るフォームもあります。",
    },
    {
      title: "切り株や根を残すかを決める",
      desc: "伐採した後の根を抜きたい場合、伐採110番の料金ページでは「残った木の根の抜根が必要な場合」が伐採の基本料金に含まれない場合として挙げられています。根を残すか抜くかを先に決めて伝えると、見積もりの比較がしやすくなります。切り株を残す場合の注意は切り株を放置するとどうなるかの記事にまとめています。",
    },
    {
      title: "処分・重機・駐車条件を伝えて見積もりを取る",
      desc: "剪定110番と伐採110番の料金ページには、重機が必要な場合や処分が必要な場合などは別途料金が発生する場合があると書かれています。剪定110番の料金ページには、作業地域によって別途出張費用がかかる場合があるとも記載されています。木の高さ・本数、草の面積、枝や草の処分の要否、車を停められる場所を伝え、見積もりで総額を確認してください。",
    },
  ],
  ngHeading: "使い分けで避けたいこと",
  ngs: [
    {
      title: "料金ページの単価だけで総額を判断しません",
      desc: "3サービスとも、単価は「〜」付きの目安で、対応エリア・加盟店により記載価格や条件では対応できない場合があると注記されています。処分費・重機・出張費などが加わる場合もあるため、現地調査後の見積もりで総額を確認してから決めてください。",
    },
    {
      title: "剪定と伐採を一緒に頼むときに、内訳を確認しないまま進めません",
      desc: "剪定110番の title には「剪定、伐採や癒合剤の塗布まで」、伐採110番の title には「剪定・間伐など」とあり、両方の作業に触れています。ただし料金ページに単価が載っているのは、剪定110番は剪定、伐採110番は伐採です。両方を頼む場合は、見積書で剪定分と伐採分の内訳を分けてもらうと比較しやすくなります。",
    },
    {
      title: "同じ会社のサービス同士を「相見積もり」と考えません",
      desc: "3つは同じ会社の運営で、実際の作業は紹介された加盟店が行います。金額を比べたいときは、別の会社のサービスや地元の造園業者からも見積もりを取ると比較になります。3サービスとも料金ページで相見積もり歓迎としています。",
    },
  ],
  proHeading: "各サービスの料金の詳しい見方",
  proParas: [
    <p key="1">
      それぞれの料金ページに書かれている条件（別途料金になる作業、見積もりの考え方）は、
      <Link href="/sentei-110ban-sentei-ryokin/" className={A}>剪定110番の剪定料金の見方</Link>、
      <Link href="/kusakari-110ban-kusakari-ryokin/" className={A}>草刈り110番の草刈り・草むしり・芝刈り料金の見方</Link>、
      <Link href="/bassai-110ban-bassai-bakkon/" className={A}>伐採110番の伐採・抜根料金の見方</Link>
      に分けてまとめています。
    </p>,
    <p key="2">
      3社以外も含めた比較は<Link href="/agents/" className={A}>庭業者の一覧・比較</Link>、口コミで選べるくらしのマーケットの料金の出し方は<Link href="/kurashi-no-market-sentei/" className={A}>くらしのマーケットで庭木の剪定を頼む</Link>をご覧ください。見積もりの取り方は<Link href="/aimitsumori-torikata/" className={A}>相見積もりの取り方</Link>にまとめています。
    </p>,
    <p key="3">
      サービスごとの依頼の流れ・支払い・キャンセルの条件は、
      <Link href="/agents/sentei-110ban/" className={A}>剪定110番</Link>・
      <Link href="/agents/kusakari-110ban/" className={A}>草刈り110番</Link>・
      <Link href="/agents/bassai-110ban/" className={A}>伐採110番</Link>
      の各ページにまとめています。
    </p>,
  ],
  ctaHeading: "作業内容が決まったら、面積・本数・高さを伝えて見積もりを取る",
  ctaText:
    "剪定は本数と高さ、草刈りは面積、伐採は高さと幹の太さと根の扱いで金額が変わります。この3点をそろえて問い合わせると、見積もりの比較がしやすくなります。",
  faqHeading: "剪定110番・草刈り110番・伐採110番のよくある質問",
  faqs: [
    {
      q: "剪定110番・草刈り110番・伐採110番は同じ会社ですか？",
      a: "3つの公式サイトとも、シェアリングテクノロジー株式会社の運営で、東証上場企業（証券コード: 3989）が運営していると記載されています（2026年11月1日確認）。いずれも対応可能な提携業者を紹介する仕組みです。",
    },
    {
      q: "料金はそれぞれいくらからですか？",
      a: "公式の料金ページでは、剪定110番が「剪定 4,000円~(税込)」、草刈り110番が「草刈り・草むしり・ 芝刈り 163円～/㎡(税込)」、伐採110番が「伐採 8,200円～/本(税込)」です（2026年11月1日確認）。いずれも対応エリア・加盟店により記載価格や条件では対応できない場合があると注記されています。",
    },
    {
      q: "木を切って根も抜きたい場合はどれに頼みますか？",
      a: "伐採110番です。公式トップでは1本からの伐採・抜根に対応するとしています。ただし料金ページでは「残った木の根の抜根が必要な場合」は伐採の基本料金に含まれない場合とされているため、根まで抜く前提で見積もりを依頼してください。",
    },
    {
      q: "芝刈りはどれに頼みますか？",
      a: "草刈り110番の料金ページには「草刈り・草むしり・ 芝刈り 163円～/㎡(税込)」と記載されており、芝刈りは草刈り110番の対象です（2026年11月1日確認）。",
    },
  ],
  related: [
    {
      href: "/sentei-110ban-sentei-ryokin/",
      label: "剪定110番の剪定料金の見方",
      desc: "4,000円~(税込)の範囲と別途料金になる作業",
    },
    {
      href: "/kusakari-110ban-kusakari-ryokin/",
      label: "草刈り110番の草刈り料金の見方",
      desc: "163円～/㎡(税込)と面積の伝え方",
    },
    {
      href: "/bassai-110ban-bassai-bakkon/",
      label: "伐採110番の伐採・抜根料金の見方",
      desc: "8,200円～/本(税込)と基本料金に含まれない場合",
    },
    {
      href: "/bassai-bakkon-chigai/",
      label: "伐採と抜根の違い",
      desc: "木を切る・根を抜くの判断基準",
    },
    {
      href: "/agents/oniwa-110ban/",
      label: "お庭110番の料金・対応",
      desc: "同じ運営会社の庭の作業全般の窓口（3社とは別サービス）",
    },
    {
      href: "/agents/",
      label: "庭業者の一覧・比較",
      desc: "掲載業者の特徴をまとめて比較",
    },
  ],
};

export default function SenteiKusakariBassaiTsukaiwakePage() {
  return <KnowArticle data={data} />;
}
