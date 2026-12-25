import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

const SITE = "https://oniwa-no-mikata.com";
const PATH = "/area/naha/";
const UPDATED = "2026年12月25日";
const UPDATED_ISO = "2026-12-25";

// 後日ASP広告コードに差し替えるためのリンク枠。nullの間は公式サイトへ。
const AFF: Record<string, string | null> = {
  "sentei-110ban": null,
  "bassai-110ban": null,
  "kusakari-110ban": null,
  "smile-garden": null,
  "kurashi-no-market": null,
};

// もしも p_id=5039 庭匠（原稿のまま。href・計測画像の先頭に https: を付け、<a> の中身だけブランド名に）
const NIWASHO_AFF =
  '<a href="https://af.moshimo.com/af/c/click?a_id=5939258&p_id=5039&pc_id=13573&pl_id=66282" rel="nofollow" referrerpolicy="no-referrer-when-downgrade" attributionsrc>庭匠（ニワショウ）の公式サイトを見る</a><img src="https://i.moshimo.com/af/i/impression?a_id=5939258&p_id=5039&pc_id=13573&pl_id=66282" width="1" height="1" style="border:none;" loading="lazy">';

export const metadata: Metadata = {
  title: {
    absolute:
      "【2026年最新】那覇の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較｜お庭のミカタ",
  },
  description:
    "那覇で剪定・伐採・草刈りを依頼できる庭業者を比較。剪定110番・伐採110番・草刈り110番・smileガーデン・くらしのマーケットの料金と特徴、台風シーズン前の枝抜き・支柱・飛散対策、潮風を受ける環境での庭木の管理について編集部が中立の立場でまとめました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title:
      "【2026年最新】那覇の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較",
    description:
      "那覇で剪定・伐採・草刈りを依頼できる庭業者5社を料金・特徴で比較します。台風への備えとして毎年行う枝抜き・支柱・飛散物対策の考え方、潮風を受ける庭の木の選び方と手入れ、防風を兼ねた生垣の管理、一年中伸びる雑草・つる植物の抑え方も解説します。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

// ---- 掲載データ（data/companies.json・各社レビュー記事の掲載値のみ） ----

interface AreaCompany {
  slug: string;
  num: string;
  catch: string;
  name: string;
  officialUrl: string;
  image: string | null;
  intro: React.ReactNode;
  recommend: string[];
  table: { k: string; v: string; note?: string }[];
  memo: string;
}

const companies: AreaCompany[] = [
  {
    slug: "sentei-110ban",
    num: "1-1",
    catch: "1本4,000円〜（税込）・24時間365日受付",
    name: "剪定110番",
    officialUrl: "https://www.sharing-tech.co.jp/sentei/",
    image: "/images/sentei-110ban-features-v2.png",
    intro: (
      <>
        剪定110番は、シェアリングテクノロジー株式会社が運営する剪定専門のマッチングサービスです。
        <Hl>全国の加盟店ネットワーク</Hl>
        から依頼者の近くのプロを手配する仕組みで、那覇市内の依頼でも近隣の加盟店が対応します。
        <Hl>剪定1本4,000円〜（税込）の明朗会計</Hl>
        で、現地調査・見積もりは無料。見積もり後の追加料金がない点と、
        <Hl>24時間365日の受付</Hl>
        で庭木1本から相談できる点が特徴です。請負賠償保険にも加入しています。
      </>
    ),
    recommend: [
      "庭木1本から依頼したい方",
      "台風シーズン前に風を受けにくい枝抜きを依頼したい方",
      "見積もり後の追加料金なしの明朗会計を重視する方",
      "剪定と合わせて伐採・草刈り・消毒も相談したい方",
    ],
    table: [
      { k: "剪定（1本あたり）", v: "4,000円〜（税込）", note: "樹種・高さで変動" },
      { k: "出張費", v: "地域により別途の場合あり", note: "公式に金額の記載なし" },
      { k: "受付時間", v: "24時間365日" },
      { k: "見積もり", v: "現地調査・見積もり無料・追加料金なし" },
      { k: "運営会社", v: "シェアリングテクノロジー株式会社" },
    ],
    memo:
      "当サイトの各社紹介ページ作成時の調査で、剪定1本4,000円〜（税込）・出張費は地域により別途の場合あり・24時間365日受付・請負賠償保険加入を確認しています。加盟店紹介型のため、対応品質は実際に作業する加盟店により差が出ることがあります。正確な金額は無料の現地調査・見積もりで確定します。",
  },
  {
    slug: "bassai-110ban",
    num: "1-2",
    catch: "伐採・抜根専門・処分まで一括",
    name: "伐採110番",
    officialUrl: "https://www.sharing-tech.co.jp/baxtusai/",
    image: "/images/bassai-110ban-features-v2.png",
    intro: (
      <>
        伐採110番は、伐採・抜根に特化した専門サービスです。庭木の伐採から
        <Hl>大木・高木・危険木の特殊伐採</Hl>
        、重機を使った大規模作業まで対応し、
        <Hl>伐採後の木材処分まで一括で任せられる</Hl>
        のが特徴です。強風を受けて傾いたままの木や、建物に覆いかぶさるほど茂った木の整理も、伐採から抜根・処分まで一度に相談できます。24時間受付で、見積もりは無料です。
      </>
    ),
    recommend: [
      "大きくなりすぎた庭木を根元から処分したい方",
      "傾いたまま放置している木を早めに整理したい方",
      "伐採した木材の処分まで一括で依頼したい方",
      "抜根して庭を作り替えたい方",
    ],
    table: [
      { k: "伐採費用", v: "木の高さ・本数で変動", note: "現地調査で確定" },
      { k: "伐採後の処分", v: "一括対応可能" },
      { k: "受付時間", v: "24時間受付" },
      { k: "見積もり", v: "無料" },
      { k: "運営会社", v: "シェアリングテクノロジー株式会社" },
    ],
    memo:
      "伐採・抜根・特殊伐採・木材処分に対応し、見積もり無料・24時間受付であることを当サイトの各社紹介ページ作成時に確認しています。料金は木の高さ・幹の太さ・作業の難しさをもとに見積もりで決まると公式サイトにあるため（2026年11月4日確認）、作業前に必ず総額の見積もりを確認してください。",
  },
  {
    slug: "kusakari-110ban",
    num: "1-3",
    catch: "1平米163円〜（税込）・防草対策まで対応",
    name: "草刈り110番",
    officialUrl: "https://www.sharing-tech.co.jp/kusakari/",
    image: "/images/kusakari-110ban-features-v2.png",
    intro: (
      <>
        草刈り110番は、草刈り・除草に特化したサービスです。
        <Hl>1平米163円〜（税込）の低価格</Hl>
        で、庭の雑草から空き地・駐車場の除草まで幅広く対応します。刈った後の
        <Hl>防草シート施工や除草剤散布</Hl>
        もあわせて依頼できます。冬もほとんど生育が止まらず一年中伸び続ける雑草は、
        <Hl>定期メンテナンスプラン</Hl>
        で年間の管理としてまとめて任せる使い方が適しています。
      </>
    ),
    recommend: [
      "庭や空き地の雑草を低価格で片付けたい方",
      "一年中伸び続ける雑草を定期契約で管理したい方",
      "草刈りとあわせて防草シートの相談をしたい方",
      "遠方の実家・空き家の敷地を管理したい方",
    ],
    table: [
      { k: "草刈り", v: "1平米あたり163円〜（税込）", note: "面積・草の状態で変動" },
      { k: "防草シート施工・除草剤散布", v: "別途対応", note: "草刈り後の防草対策" },
      { k: "定期メンテナンスプラン", v: "あり", note: "プランにより設定" },
      { k: "受付時間", v: "公式サイトでは確認できず", note: "依頼時にご確認ください" },
    ],
    memo:
      "1平米163円〜（税込）の料金と防草シート施工・除草剤散布・定期メンテナンスプランの提供を当サイトの各社紹介ページ作成時に確認しています。面積と草の状態で総額が変わるため、見積もりでご確認ください。",
  },
  {
    slug: "smile-garden",
    num: "1-4",
    catch: "定額制の年間管理・写真付き報告書",
    name: "smileガーデン",
    officialUrl: "https://www.smile-garden1128.com/",
    image: "/images/smile-garden-features-v2.png",
    intro: (
      <>
        smileガーデンは、お庭メンテナンスサービスです。公式掲載の実績値として
        <Hl>年間実績3万件・リピート率95%以上</Hl>
        を掲げ、<Hl>定額制の年間管理プラン</Hl>
        で剪定・消毒・施肥をセットで任せられます。台風シーズンの前に枝を整え、シーズン後に傷んだ枝を手当てするといった、季節の節目に手入れを行う年間サイクルを作る使い方にも適しています。作業後には
        <Hl>写真付きの作業報告書</Hl>
        が受け取れます。見積もり・出張は無料です。
      </>
    ),
    recommend: [
      "一年を通して庭の手入れを定額で任せたい方",
      "台風シーズンの前後に合わせて庭木を整えたい方",
      "剪定・消毒・施肥をセットでまとめたい方",
      "留守中の作業でも報告書で仕上がりを確認したい方",
    ],
    table: [
      { k: "草刈り（草丈50cm未満）", v: "1m²あたり税込220円〜550円", note: "公式料金表の目安単価" },
      { k: "庭木剪定（高さ1〜3m未満）", v: "1本あたり税込1,650円〜6,600円", note: "公式料金表の目安単価" },
      { k: "伐採（高さ1〜3m未満・幹直径15cm未満）", v: "1本あたり税込3,300円〜11,000円", note: "公式料金表の目安単価" },
      { k: "最低受注金額", v: "税込8,800円〜13,200円", note: "地域により異なる" },
      { k: "年間管理プラン", v: "定額制プランあり" },
      { k: "見積もり・出張費", v: "無料", note: "写真付き作業報告書" },
      { k: "対応エリア", v: "全国対応", note: "お住まいの地域の対応可否は要確認" },
    ],
    memo:
      "年間管理プラン、見積もり・出張費無料、年間実績3万件・リピート率95%以上という実績値、料金表の目安単価は、2026年10月19日に公式サイトで確認しています。那覇市内の対応可否とプラン内容は見積もり時に確認してください。",
  },
  {
    slug: "kurashi-no-market",
    num: "1-5",
    catch: "口コミで比較・料金事前明示",
    name: "くらしのマーケット",
    officialUrl: "https://curama.jp/",
    image: "/images/kurashi-no-market-features-v2.png",
    intro: (
      <>
        くらしのマーケットは、みんなのマーケット株式会社が運営する暮らしのサービス比較プラットフォームです。剪定・草刈り・伐採・造園などの庭のお手入れについて、
        <Hl>地域の業者を口コミ・評価・料金で比較して直接予約</Hl>
        できます。<Hl>料金は出店者ごとに事前に明示</Hl>
        され、予約前に業者とメッセージで相談できるため、台風前の庭まわりの片付けや潮風で汚れた外まわりの洗浄など、庭木の手入れ以外の困りごとを扱う出店者を探す使い方もしやすい仕組みです。作業中の事故に備え、<Hl>店舗が加入する保険</Hl>を予約の前にご確認ください。
      </>
    ),
    recommend: [
      "口コミを見て自分で地域の業者を選びたい方",
      "料金を比較してから依頼したい方",
      "予約前にメッセージで庭の状況を相談したい方",
    ],
    table: [
      { k: "料金の特徴", v: "出店者ごとに事前明示", note: "口コミ・実績と合わせて比較" },
      { k: "予約", v: "オンラインで完結", note: "業者と直接メッセージ可" },
      { k: "補償", v: "損害賠償補償制度は2026年12月31日午後4時まで" },
      { k: "運営会社", v: "みんなのマーケット株式会社" },
    ],
    memo:
      "口コミ・評価で業者を比較できること、料金が出店者ごとに事前明示されることを当サイトの各社紹介ページ作成時に確認しています。損害賠償補償制度は、公式のお知らせで2026年12月31日午後4時までとされています（2026年12月25日確認）。出店者ごとにサービス品質は異なるため、口コミ・実績をよく確認し、予約前にメッセージで作業内容を相談することをおすすめします。",
  },
];

// 比較表は6社。ダスキンは公式の未対応地域に沖縄が含まれるため外す（2026-12-07 確認）
const compareRows: {
  slug: string;
  name: string;
  type: string;
  price: string;
  point: string;
}[] = [
  {
    slug: "sentei-110ban",
    name: "剪定110番",
    type: "マッチング型",
    price: "剪定1本4,000円〜（税込・出張費は地域により別途の場合あり）",
    point: "24時間365日受付・見積もり後の追加料金なし",
  },
  {
    slug: "bassai-110ban",
    name: "伐採110番",
    type: "マッチング型",
    price: "木の高さ・本数で変動（見積もり無料）",
    point: "伐採・抜根専門・処分まで一括対応",
  },
  {
    slug: "kusakari-110ban",
    name: "草刈り110番",
    type: "マッチング型",
    price: "草刈り1平米163円〜（税込）",
    point: "防草シート施工・定期メンテナンスプランあり",
  },
  {
    slug: "smile-garden",
    name: "smileガーデン",
    type: "—",
    price: "剪定1本税込1,650円〜・草刈り1m²税込220円〜（公式の目安単価）",
    point: "定額制の年間管理プラン・写真付き作業報告書",
  },
  {
    slug: "kurashi-no-market",
    name: "くらしのマーケット",
    type: "プラットフォーム型",
    price: "出店者ごとに事前明示",
    point: "口コミ・評価で比較・予約前にメッセージで相談",
  },
  {
    slug: "oniwa-master",
    name: "お庭マスター",
    type: "マッチング型",
    price: "剪定1本550円〜・伐採1本3,300円〜",
    point: "経験10年以上の職人・施工後の保証あり",
  },
];

const steps = [
  {
    t: "① 強風を受けた場合の影響まで含めて状況を伝える",
    b: "「剪定」「伐採」「草刈り」のどれを依頼したいのかに加えて、台風への備えを兼ねた依頼の場合は、庭木の周囲に何があるか（建物・駐車場・隣家・道路など）も重要な情報になります。枝が折れたり木が倒れたりしたときに何に当たる位置なのかを写真とあわせて伝えると、枝抜きの程度や支柱の要否など、風を意識した提案を受けやすくなります。",
  },
  {
    t: "② 処分費・出張費を含めた総額の見積もりを取る",
    b: "「1本◯◯円〜」という表示は最低価格で、実際は樹種・高さ・本数・庭の状況で変わります。剪定枝や刈り草の処分費、出張費まで含めた総額を必ず作業前にご確認ください。剪定110番・伐採110番・smileガーデンはいずれも見積もり無料、くらしのマーケットは出店者ごとに料金が事前明示されるため、金額を確認してから判断できます。",
  },
  {
    t: "③ 台風の接近が報じられてからでは間に合わないことを前提に準備する",
    b: "台風の進路情報が出ると、庭木の枝下ろしや飛ばされやすい物の片付けの依頼が集中し、直前の予約は取りにくくなります。接近してからの高所作業は業者にとっても危険なため、断られることもあります。備えの剪定や危険木の点検は、天候が安定した落ち着いた時期に計画的に済ませておくことが、この地域での基本の段取りです。",
  },
  {
    t: "④ 急ぎでない場合は複数社を比較する",
    b: "同じ庭でも、業者によって得意分野や料金体系は異なります。時間に余裕があれば2〜3社から見積もりを取り、総額・作業範囲・処分費の扱いを比較することをおすすめします。金額や説明に納得できない場合は、その場で契約せずにお断りいただくこともできます。",
  },
];

const faqs = [
  {
    q: "那覇で庭木1本だけの剪定でも頼めますか？",
    a: "依頼できます。剪定110番は庭木1本からの依頼に対応しており、剪定1本4,000円〜（税込・出張費は地域により別途の場合あり）です。玄関先のシンボルツリーを1本だけ整えたいといった依頼にも対応しています。最低価格は樹種・高さにより変わるため、出張費を含めた総額を見積もりでご確認ください。",
  },
  {
    q: "台風が近づいてから枝下ろしを頼んでも間に合いますか？",
    a: "直前の依頼は予約が集中して受け付けてもらえないことが多く、強風下・雨天の高所作業は危険なため断られる場合もあります。枝抜きや危険木の点検は、落ち着いた時期に計画的に済ませておくことが基本です。接近直前の対応は、鉢植えや庭の小物の屋内への取り込みなど、地上で安全にできる範囲にとどめてください。",
  },
  {
    q: "潮風の当たる庭では、どんな木を選べばよいですか？",
    a: "一般に、海からの風を受けやすい場所では潮風への耐性がある樹種を選ぶことが基本とされ、沿岸の緑化に使われてきた木が候補になります。建物の陰と風が抜ける場所では条件が異なるため、植える場所ごとに検討してください。新しく植える場合や植え替える場合は、地域で施工実績のある業者や園芸店に、場所の条件を伝えて相談することをおすすめします。",
  },
  {
    q: "潮風で庭木の葉が茶色くなってしまいました。枯れたのでしょうか？",
    a: "一般に、強い潮風を受けた後に葉が茶色く傷むことはよくあり、葉が傷んでいても幹や枝が生きていれば回復する場合があります。すぐに伐採を決めず、しばらく状態を観察することが基本です。枝先を軽く折ってみて内部が緑色であれば、生きている可能性があります。判断に迷う場合は、写真を撮って業者や園芸店にご相談ください。",
  },
  {
    q: "台風の後、折れた枝や倒れた木の片付けも頼めますか？",
    a: "依頼できます。伐採110番は倒れた木や傾いた木の伐採・処分まで一括で相談でき、24時間受付です。ただし台風後は同様の依頼が集中し、順番待ちになることがあります。電線に触れている木や建物に倒れかかった木は、自分で動かそうとせず、危険のない場所から写真を撮って状況を伝え、専門の対応をお待ちください。",
  },
  {
    q: "切った枝や刈った草の処分もお願いできますか？",
    a: "伐採110番は伐採後の木材処分まで一括対応を掲げています。その他の業者でも処分まで含めて対応してもらえることが一般的ですが、処分費が料金に含まれるかどうかはサービス・加盟店により異なるため、見積もり時に必ずご確認ください。自分で家庭ごみとして出す場合は、お住まいの市区町村のルール（長さ・束ね方・量の制限など）の確認が必要です。",
  },
];

// 強調ハイライト（オレンジの下線マーカー）
function Hl({ children }: { children: React.ReactNode }) {
  return (
    <strong className="font-bold bg-[linear-gradient(transparent_65%,rgba(255,140,0,0.28)_65%)]">
      {children}
    </strong>
  );
}

// h2（オレンジの左ボーダー：既存ページの見出しスタイルを踏襲）
function H2({ id, num, children }: { id: string; num: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="scroll-mt-20 mt-14 mb-6 text-2xl md:text-3xl font-bold border-l-4 border-[#FF8C00] pl-4 leading-snug text-[#33402f]"
    >
      {num}｜{children}
    </h2>
  );
}

// h4（左に緑の縦バー）
function H4({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="relative pl-4 mt-8 mb-3 text-base md:text-lg font-bold text-[#33402f]">
      <span
        className="absolute left-0 top-0 bottom-0 w-[4px] rounded-[2px]"
        style={{ background: "linear-gradient(180deg, #2D7F3E 0%, #4A9E5C 100%)" }}
      />
      {children}
    </h4>
  );
}

export default function AreaNahaPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "【2026年最新】那覇の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較",
    description:
      "那覇で剪定・伐採・草刈りを依頼できる庭業者5社を、料金・特徴で比較した記事です。",
    image: `${SITE}/images/kv-top.jpg`,
    datePublished: "2026-08-16T00:00:00+09:00",
    dateModified: `${UPDATED_ISO}T00:00:00+09:00`,
    author: { "@type": "Organization", name: "お庭のミカタ編集部", url: SITE },
    publisher: { "@type": "Organization", name: "お庭のミカタ", url: SITE },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}${PATH}` },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "お庭のミカタ", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "那覇の庭業者おすすめ5選", item: `${SITE}${PATH}` },
    ],
  };

  const toc: { href: string; label: string; sub?: { href: string; label: string }[] }[] = [
    {
      href: "#naha5",
      label: "1｜那覇で依頼できるおすすめの庭業者5選",
      sub: [
        { href: "#hikaku", label: "那覇の庭業者の比較一覧" },
        ...companies.map((c) => ({ href: `#${c.slug}`, label: `${c.num}｜【${c.catch}】${c.name}` })),
        { href: "#niwasho", label: "沖縄全域が対象の紹介サイト：庭匠（ニワショウ）" },
      ],
    },
    { href: "#taifu-sonae", label: "2｜台風への備えとして、枝抜き・支柱・飛散対策の3点を毎年決まった時期に行う" },
    { href: "#shiokaze", label: "3｜潮風を受ける庭では、木の選び方と傷んだ後の見極めを重視する" },
    { href: "#ikegaki", label: "4｜生垣・目隠しの木は、風よけの役割も含めて手入れを考える" },
    { href: "#zasso", label: "5｜一年中伸びる雑草・つる植物は、刈る対策と覆う対策で早めに抑える" },
    { href: "#erabikata", label: "6｜庭業者の選び方（4つの手順）" },
    { href: "#faq", label: "7｜那覇の庭業者でよくある質問" },
    { href: "#matome", label: "8｜まとめ" },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <article className="bg-white text-[#33402f]">
        <div className="mx-auto max-w-4xl px-4 pt-4 pb-12 md:pb-16">
          {/* パンくず */}
          <nav aria-label="パンくず" className="text-xs text-[#6b7563] mb-4">
            <ol className="flex flex-wrap gap-1">
              <li>
                <Link href="/" className="hover:underline">お庭のミカタ</Link>
              </li>
              <li>/</li>
              <li className="text-[#33402f]">那覇の庭業者おすすめ5選</li>
            </ol>
          </nav>

          {/* h1・更新日・タグchips */}
          <header className="grid gap-4">
            <h1 className="text-2xl md:text-[32px] font-bold leading-normal tracking-wide text-[#33402f]">
              【2026年最新】那覇の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較
            </h1>
            <div>
              <span className="inline-block rounded-full bg-[#2D7F3E] px-3 py-1 text-xs font-bold tracking-wide text-white">
                エリア別 庭業者まとめ
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold tracking-wide text-[#6b7563]">
              <span>
                更新日：<time dateTime={UPDATED_ISO}>{UPDATED}</time>
              </span>
              <span>
                ※本記事にはアフィリエイト広告（PR）を含む場合があります。詳しくは
                <Link href="/content-policy/" className="underline hover:text-[#2D7F3E]">
                  コンテンツ制作ポリシー
                </Link>
                をご覧ください。
              </span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {["那覇", "剪定", "伐採", "草刈り", "業者比較"].map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-[#d6e4d0] bg-white px-3 py-1.5 text-xs md:text-sm font-bold tracking-wide text-[#33402f] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.08)]"
                >
                  {t}
                </li>
              ))}
            </ul>
            <figure className="overflow-hidden rounded-2xl">
              <Image
                src="/images/kv-top.jpg"
                alt="那覇の剪定・伐採・草刈り業者の比較"
                width={1024}
                height={1024}
                className="w-full h-52 md:h-72 object-cover"
                priority
              />
            </figure>
          </header>

          {/* 導入文 */}
          <div className="mt-6 leading-loose text-[#4a5443]">
            <p className="mb-4">
              那覇で庭業者を探す相談には、「台風のたびに、庭木の枝が折れないか心配になる」「潮風のせいか、植えた木がなかなか元気に育たない」といった、風への備えと潮風を受ける環境での木の育て方に関する悩みがよく関わります。台風の接近が珍しくない土地では、庭木の手入れは見た目を整えるだけの作業ではなく、枝や木そのものを飛ばさない・倒さないための備えという意味を持ちます。海に近い市街地では、潮風と付き合いながら木を育てる工夫も必要です。
            </p>
            <p>
              本記事では、那覇市内から依頼できる主要な庭業者を、当サイト編集部が各社紹介ページの作成時に調査した料金・サービス内容で比較しました。あわせて、枝抜き・支柱・飛散対策という台風への3つの備え、潮風を受ける庭の木の選び方と傷んだ後の見極め、防風を兼ねた生垣の手入れ、一年中伸びる雑草・つる植物の抑え方など、この地域の庭に特有の依頼の考え方もまとめています。業者選びの参考としてご活用ください。
            </p>
          </div>

          {/* Contents 目次ボックス */}
          <nav
            aria-label="目次"
            className="mt-10 grid gap-4 rounded-2xl border border-[#d6e4d0] bg-[#f4f9f1] px-5 py-8 md:gap-6 md:px-12 md:py-10"
          >
            <div className="text-2xl md:text-[30px] font-bold">
              <span className="bg-gradient-to-r from-[#2D7F3E] to-[#4A9E5C] bg-clip-text text-transparent">
                Contents
              </span>
            </div>
            <ol className="grid gap-2">
              {toc.map((item) => (
                <li key={item.href} className="grid gap-2">
                  <a
                    href={item.href}
                    className="w-fit text-sm md:text-base font-bold tracking-wide leading-relaxed text-[#2D7F3E] hover:underline"
                  >
                    {item.label}
                  </a>
                  {item.sub && (
                    <ol className="grid gap-2 pl-4 md:pl-8">
                      {item.sub.map((s) => (
                        <li key={s.href}>
                          <a
                            href={s.href}
                            className="w-fit text-xs md:text-sm tracking-wide leading-relaxed text-[#4a5443] hover:underline"
                          >
                            {s.label}
                          </a>
                        </li>
                      ))}
                    </ol>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* 1｜5選 */}
          <H2 id="naha5" num="1">那覇で依頼できるおすすめの庭業者5選</H2>
          <p className="leading-loose mb-2 text-[#4a5443]">
            那覇市内から依頼できる主要な庭業者5社を紹介します。掲載している料金・サービス内容は、当サイト編集部が各社紹介ページの作成時に公式サイト等を調査した掲載値です（2026年8月16日時点の掲載内容）。実際の総額は樹種・本数・庭の状況で変わるため、必ず作業前に見積もりで確認してください。なお、お庭マスター（現：お庭レスキュープロ）は、本ページではカード紹介に含めず、比較表のみに掲載しています。
          </p>

          <h3
            id="hikaku"
            className="scroll-mt-20 relative pb-3 mt-8 mb-5 border-b-4 border-[#EFF7EC] text-lg md:text-[22px] font-bold text-[#33402f]"
          >
            那覇の庭業者の比較一覧
            <span className="absolute bottom-[-4px] left-0 h-[4px] w-24 bg-gradient-to-r from-[#2D7F3E] to-[#4A9E5C]" />
          </h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#2D7F3E] text-white">
                  <th className="border border-[#d6e4d0] px-3 py-2 whitespace-nowrap text-left">業者名</th>
                  <th className="border border-[#d6e4d0] px-3 py-2 whitespace-nowrap text-left">タイプ</th>
                  <th className="border border-[#d6e4d0] px-3 py-2 whitespace-nowrap text-left">料金の目安</th>
                  <th className="border border-[#d6e4d0] px-3 py-2 whitespace-nowrap text-left">特徴</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r, i) => (
                  <tr key={r.slug} className={i % 2 === 1 ? "bg-[#f4f9f1]" : "bg-white"}>
                    <td className="border border-[#d6e4d0] px-3 py-2 font-bold whitespace-nowrap">
                      <Link href={`/agents/${r.slug}/`} className="text-[#2D7F3E] underline">
                        {r.name}
                      </Link>
                    </td>
                    <td className="border border-[#d6e4d0] px-3 py-2 whitespace-nowrap">{r.type}</td>
                    <td className="border border-[#d6e4d0] px-3 py-2">{r.price}</td>
                    <td className="border border-[#d6e4d0] px-3 py-2">{r.point}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#6b7563] mb-10">
            ※料金は当サイトの各社紹介ページ作成時に確認した掲載値（最低価格・相場の目安）です。2026年8月16日時点の掲載内容であり、樹種・本数・面積・庭の状況により総額は変動します。お庭マスターは加盟店方式のサービスのため、那覇での対応可否は公式サイト・見積もり時にご確認ください。最新の料金は各社公式サイト・見積もりでご確認ください。
          </p>

          {/* 各社カード */}
          {companies.map((c) => (
            <section key={c.slug} id={c.slug} className="scroll-mt-20 mb-16">
              <h3 className="relative pb-3 mb-5 border-b-4 border-[#EFF7EC] text-lg md:text-[22px] font-bold leading-snug text-[#33402f]">
                {c.num}｜【{c.catch}】{c.name}
                <span className="absolute bottom-[-4px] left-0 h-[4px] w-24 bg-gradient-to-r from-[#2D7F3E] to-[#4A9E5C]" />
              </h3>

              {c.image ? (
                <a
                  href={AFF[c.slug] ?? (c.officialUrl || undefined)}
                  rel="sponsored nofollow noopener"
                  target="_blank"
                  className="block mb-5 overflow-hidden rounded-2xl border border-[#d6e4d0] transition-opacity hover:opacity-90"
                >
                  <Image
                    src={c.image}
                    alt={`${c.name}の特徴`}
                    width={1200}
                    height={500}
                    className="w-full h-auto"
                  />
                </a>
              ) : (
                (AFF[c.slug] ?? c.officialUrl) ? (<p className="mb-5">
                  <a
                    href={AFF[c.slug] ?? (c.officialUrl || undefined)}
                    rel="sponsored nofollow noopener"
                    target="_blank"
                    className="text-[#2D7F3E] underline font-bold"
                  >
                    {c.name} 公式サイト
                  </a>
                </p>) : null
              )}

              <p className="leading-loose text-[#4a5443]">{c.intro}</p>

              <H4>このような方におすすめです</H4>
              <div className="rounded-2xl bg-[#f1f9ee] border border-[#bfe0b8] px-5 py-4 md:px-6">
                <ul className="text-sm leading-[1.9] tracking-wide text-[#4a5443]">
                  {c.recommend.map((r) => (
                    <li key={r}>・{r}</li>
                  ))}
                </ul>
              </div>

              <H4>料金／サービス内容</H4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <tbody>
                    {c.table.map((row, i) => (
                      <tr key={row.k} className={i % 2 === 1 ? "bg-[#f4f9f1]" : "bg-white"}>
                        <th className="border border-[#d6e4d0] px-3 py-2 whitespace-nowrap bg-[#EFF7EC] text-left font-bold w-36 md:w-44">
                          {row.k}
                        </th>
                        <td className="border border-[#d6e4d0] px-3 py-2">
                          <span className="font-bold">{row.v}</span>
                          {row.note && (
                            <span className="block text-xs text-[#6b7563] mt-1">{row.note}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <H4>編集部の確認メモ</H4>
              <div className="rounded-2xl border border-[#d6e4d0] bg-white px-5 py-4 md:px-6">
                <p className="text-sm leading-relaxed text-[#4a5443]">{c.memo}</p>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {(AFF[c.slug] ?? c.officialUrl) ? (<a
                  href={AFF[c.slug] ?? (c.officialUrl || undefined)}
                  rel="sponsored nofollow noopener"
                  target="_blank"
                  className="block rounded-full bg-[#FF8C00] hover:bg-[#E07A00] transition-colors px-4 py-4 text-center text-[15px] font-bold text-white shadow-[0_4px_14px_rgba(255,140,0,0.3)]"
                >
                  {c.name}の公式サイトを見る
                </a>) : null}
                <Link
                  href={`/agents/${c.slug}/`}
                  className="block rounded-full bg-[#2D7F3E] hover:bg-[#1E5C2B] transition-colors px-4 py-4 text-center text-[15px] font-bold text-white"
                >
                  {c.name}の詳細ページを見る
                </Link>
              </div>
            </section>
          ))}

          {/* 2026-12-14 もしも p_id=5039 庭匠（沖縄全域の草刈り・伐採の紹介サイト）。公式で確かめた事実のみ（niwa-niwasho.com・2026-12-14 確認） */}
          <section id="niwasho" className="scroll-mt-20 mb-16 rounded-2xl border-2 border-[#FFB347] bg-[#fff8ee] p-5 md:p-6">
            <p className="text-xs font-bold text-[#6b7563] mb-2">【PR】</p>
            <h3 className="text-lg md:text-xl font-bold text-[#33402f] mb-3 leading-snug">沖縄全域が対象の紹介サイト：庭匠（ニワショウ）</h3>
            <p className="leading-loose mb-3 text-[#4a5443]">
              庭匠（ニワショウ）は、沖縄全域を対象に、草刈り・木の伐採・剪定・草木処分を行う登録店を紹介する情報サイトです。公式サイトには「実際の作業、見積り、契約、料金のお支払い等は、エリアごとの登録店が直接対応」と書かれており、会社概要では設立が2020年5月10日、加盟店数は3社です。北部・離島は別途交通費がかかる可能性があると注記されています。
            </p>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-sm border border-[#d6e4d0] bg-white"><tbody>
                <tr className="border-b border-[#d6e4d0]"><th className="bg-[#f6faf3] text-left whitespace-nowrap px-4 py-2">料金（税込）</th><td className="px-4 py-2 text-[#4a5443]">基本料金3,850円＋草刈り187円〜/㎡・木の伐採550円〜/本・剪定220円〜/㎡。草木処分は軽トラ1台6,600円〜</td></tr>
                <tr className="border-b border-[#d6e4d0]"><th className="bg-[#f6faf3] text-left whitespace-nowrap px-4 py-2">見積もり</th><td className="px-4 py-2 text-[#4a5443]">現地見積もり0円・キャンセル料0円と記載。見積もり時と違う作業が出た場合は再見積もりの可能性あり</td></tr>
                <tr className="border-b border-[#d6e4d0]"><th className="bg-[#f6faf3] text-left whitespace-nowrap px-4 py-2">受付</th><td className="px-4 py-2 text-[#4a5443]">電話 0120-547-252（9〜18時・定休日 年末年始）。Web・LINEは24時間受付</td></tr>
                <tr className="border-b border-[#d6e4d0]"><th className="bg-[#f6faf3] text-left whitespace-nowrap px-4 py-2">総額の例（税込）</th><td className="px-4 py-2 text-[#4a5443]">公式の活用事例：草刈り200㎡（草丈約1m）と処分で64,650円／草刈りのみ130㎡（草丈約1.7m）で46,750円／高さ10m以上・太さ80cm以上の木1本の伐採と処分（高所作業車を使用）で232,850円</td></tr>
                <tr className="border-b border-[#d6e4d0]"><th className="bg-[#f6faf3] text-left whitespace-nowrap px-4 py-2">日程</th><td className="px-4 py-2 text-[#4a5443]">見積もりは最短で翌日、作業は問い合わせから最短で翌々日と記載。見積もりの日は立ち会いなしでも可</td></tr>
                <tr className="border-b border-[#d6e4d0]"><th className="bg-[#f6faf3] text-left whitespace-nowrap px-4 py-2">年間管理</th><td className="px-4 py-2 text-[#4a5443]">対応ありと記載。内容と料金は問い合わせで確認</td></tr>
                <tr><th className="bg-[#f6faf3] text-left whitespace-nowrap px-4 py-2">支払い</th><td className="px-4 py-2 text-[#4a5443]">手渡しまたは振込・基本は後払い。10万円を超える場合は着手前に半額の場合あり</td></tr>
              </tbody></table>
            </div>
            <p className="text-sm text-[#6b7563] mb-3">運営者の会社名・所在地は公式サイトに記載がありません。作業する登録店の名前と、総額（基本料金を含む）を見積もりで確認してください。</p>
            <p className="text-sm text-[#6b7563] mb-3">口コミ・評判を調べるときは、対象の業者を確かめてください。「庭匠」という名前の別の事業者が沖縄県の外にもあり、口コミサイトで見つかる「庭匠」がこの紹介サイトとは限りません。当サイトでは、沖縄の庭匠について、件数と出典を示した第三者のまとまった評価を確認できていません。実際に作業するのは登録店のため、登録店の名前でも口コミを確かめてください。</p>
            <p className="text-sm text-[#6b7563] mb-4">出典：<a href="https://niwa-niwasho.com/fee/" target="_blank" rel="noopener nofollow" className="underline">庭匠 料金</a>・<a href="https://niwa-niwasho.com/company/" target="_blank" rel="noopener nofollow" className="underline">会社概要</a>・<a href="https://niwa-niwasho.com/flow/" target="_blank" rel="noopener nofollow" className="underline">ご利用の流れ</a>・<a href="https://niwa-niwasho.com/faq/" target="_blank" rel="noopener nofollow" className="underline">よくある質問</a>（2026年12月25日確認）</p>
            <p className="text-sm font-bold">【PR】<span className="aff-text underline" dangerouslySetInnerHTML={{ __html: NIWASHO_AFF }} /></p>
          </section>

          {/* 2｜台風への備え */}
          <H2 id="taifu-sonae" num="2">台風への備えとして、枝抜き・支柱・飛散対策の3点を毎年決まった時期に行う</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            台風の接近が珍しくない土地の庭では、備えをその都度行うのではなく、<Hl>毎年決まった時期に行う恒例の作業にする</Hl>ことが、負担を減らす最も確実な方法です。備えの柱は3つあります。1つめは、枝が混み合った木の<Hl>枝抜き剪定</Hl>で、風の通り道を作って木が帆のように風を受けるのを防ぎます。2つめは、植えて間もない木や根の張りが浅い木の<Hl>支柱の点検・立て直し</Hl>です。支柱は結び目がゆるんだり資材が傷んだりするため、立てたまま放置しないでください（詳しくは
            <Link href="/niwaki-shichu/" className="text-[#2D7F3E] underline">庭木の支柱の解説記事</Link>
            へ）。3つめは、鉢植え・すだれ・園芸資材など<Hl>飛ばされやすい物の片付け場所をあらかじめ決めておく</Hl>ことです。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            このうち枝抜きと支柱は、高さや木の状態によっては自分で行うのが難しい作業です。剪定110番は現地調査・見積もり無料で、「風を受けにくくしたい」という目的から相談できます。すでに傾いている木や幹の傷んだ木は、強風時に倒れて建物や隣家に被害を及ぼすおそれがあるため、伐採110番のような伐採・処分まで一括で依頼できるサービスに早めにご相談ください。事前・事後に行うべきことの全体像は
            <Link href="/taifu-niwaki-taisaku/" className="text-[#2D7F3E] underline">台風前後の庭木対策の解説記事</Link>
            で詳しくまとめています。
          </p>

          {/* 3｜潮風 */}
          <H2 id="shiokaze" num="3">潮風を受ける庭では、木の選び方と傷んだ後の見極めを重視する</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            海に近い庭では、潮風の影響への対処が木を育てるうえでの前提になります。一般的な考え方の1つめは、<Hl>植える段階で潮風への耐性がある樹種を選ぶ</Hl>ことです。沿岸の緑化に古くから使われてきた木は、それだけ潮に耐えてきた実績があります。同じ敷地でも、風が抜ける場所と建物や塀の陰になる場所では条件が大きく異なるため、植える場所もあわせて検討してください。2つめは、強い潮風を受けた後に<Hl>葉に付いた潮を水で洗い流せる範囲は流しておく</Hl>ことです。葉に潮が付いたまま晴天が続くと、葉が傷む一因になると一般に言われています。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            そして大切なのが、傷んだ後の見極めです。潮風で葉が茶色くなると枯れたように見えますが、<Hl>葉が傷んでいても幹や枝が生きていれば回復することがある</Hl>ため、すぐに切り倒すのは早計です。しばらく様子を見て、新芽が出るかどうかをご確認ください。枯れたかどうかの見分け方は
            <Link href="/niwaki-kareta/" className="text-[#2D7F3E] underline">庭木が枯れたときの解説記事</Link>
            でまとめています。判断に迷う場合や、新しく植える木の相談は、地域の条件に詳しい業者・園芸店に写真を添えて相談することをおすすめします。
          </p>

          {/* 4｜生垣 */}
          <H2 id="ikegaki" num="4">生垣・目隠しの木は、風よけの役割も含めて手入れを考える</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            風の強い土地では、生垣や目隠しの木は視線を遮るだけでなく、<Hl>庭や建物に当たる風をやわらげる「風よけ」の役割</Hl>も担ってきました。そのため手入れでは、どこまで枝を透かすかの加減が大切です。密に茂りすぎた生垣は風を正面から受けて傷みやすく、反対に強く刈り込みすぎると風よけとしての機能が低下します。刈り込みの時期と方法の基本は
            <Link href="/ikegaki-karikomi/" className="text-[#2D7F3E] underline">生垣の刈り込みの解説記事</Link>
            を参考にしてください。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            生垣の作り替えや、目隠しを兼ねた木の植え替えを検討する際は、<Hl>「風・潮・視線」の3つをどう受け持たせるか</Hl>を業者に伝えると提案が的確になります。目隠しに向く木の選び方は
            <Link href="/mekakushi-niwaki/" className="text-[#2D7F3E] underline">目隠しの庭木の解説記事</Link>
            で、生垣とフェンスの使い分けは
            <Link href="/ikegaki-fence-hikaku/" className="text-[#2D7F3E] underline">生垣とフェンスの比較記事</Link>
            でまとめています。手入れの続けやすさまで含めて、くらしのマーケットで造園系の出店者に相談したり、smileガーデンの年間管理で刈り込みを定期化したりする方法もあります。
          </p>

          {/* 5｜雑草・つる */}
          <H2 id="zasso" num="5">一年中伸びる雑草・つる植物は、刈る対策と覆う対策で早めに抑える</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            冬らしい冬が少ない温暖な土地では、雑草の生育が止まる期間が短く、<Hl>涼しくなれば雑草の勢いが落ち着くという本土の感覚が当てはまりにくい</Hl>のが実情です。気づいたときに刈るだけの管理では負担が続くため、刈った直後の地面を防草シートや砂利で覆い、雑草の生える面積そのものを減らしていく方法が理にかなっています。方法ごとの違いは
            <Link href="/zasso-taisaku/" className="text-[#2D7F3E] underline">雑草対策の比較記事</Link>
            と
            <Link href="/bousou-sheet/" className="text-[#2D7F3E] underline">防草シートの解説記事</Link>
            でまとめています。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            見落としやすいのが、フェンスや庭木に絡みつく<Hl>つる植物の管理</Hl>です。勢いのあるつるは放置すると木を覆って弱らせたり、隣家側へ越境したりするため、小さいうちに根元から断つのが基本です（詳しくは
            <Link href="/tsuru-shokubutsu-kanri/" className="text-[#2D7F3E] underline">つる植物の管理の解説記事</Link>
            へ）。草刈り110番は1平米163円〜（税込）の草刈りに加えて防草シート施工にも対応しており、<Hl>定期メンテナンスプラン</Hl>で年間の管理として任せる方法もあります。暑い時期の草刈りは体への負担も大きいため、無理をせず業者への依頼もご検討ください。
          </p>

          {/* 地域固有の公式情報（2026-12-12 確認） */}
          <section id="chiiki-sentei" className="scroll-mt-20 mt-14 mb-10 rounded-2xl border border-[#bfe0b8] bg-[#f1f9ee] p-5 md:p-6">
            <h2 className="text-lg md:text-xl font-bold text-[#33402f] mb-4 leading-snug">那覇市で剪定した枝や草を出すとき（市の公式情報）</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-[#4a5443] mb-4">
              <li className="leading-loose">那覇市では、草や木は燃やすごみではなく資源化物（草・木）に分けて出します。ペンキや防腐剤が塗られていることがある木材（ベニヤ板・角材など）は草・木に含めず、もやすごみかそ大ごみです。</li>
              <li className="leading-loose">草は袋に入れて袋の口を必ずしばり、木（枝など）は1m以下に切ってひもでしばって出します。直径40cmを超える幹はそ大ごみです。</li>
              <li className="leading-loose">草木が多量に出た場合はごみ処理施設へ直接持ち込めますが、事前の申し込みが必要です（申し込み先は市のクリーン推進課）。使った袋やひもは持ち帰るよう案内されています。業者に剪定を頼む場合は、出た枝を業者が持ち帰るのかを見積もりの段階で確かめておくと迷いません。</li>
            </ul>
            <p className="text-xs md:text-sm leading-relaxed text-[#6b7563]">
              出典：<a href="https://www.city.naha.okinawa.jp/kurasitetuduki/gomi-recycling/1001934/1007525/1001940.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">那覇市「資源化物（缶・びん・ペットボトル、草・木、紙・布）」</a>（いずれも2026年12月12日確認）
            </p>
          </section>

          {/* 6｜選び方 */}
          <H2 id="erabikata" num="6">庭業者の選び方（4つの手順）</H2>
          <p className="leading-loose mb-6 text-[#4a5443]">
            庭業者を選ぶ際は、次の4つの手順で確認することをおすすめします。最初の1社に即決する前に数分の確認を行うことで、多くのトラブルを防ぐことができます。
          </p>
          {steps.map((s) => (
            <section key={s.t} className="mb-8">
              <h3 className="relative pb-3 mb-4 border-b-4 border-[#EFF7EC] text-lg md:text-[22px] font-bold text-[#33402f]">
                {s.t}
                <span className="absolute bottom-[-4px] left-0 h-[4px] w-24 bg-gradient-to-r from-[#2D7F3E] to-[#4A9E5C]" />
              </h3>
              <p className="leading-loose text-sm md:text-base text-[#4a5443]">{s.b}</p>
            </section>
          ))}

          {/* 7｜FAQ */}
          <H2 id="faq" num="7">那覇の庭業者でよくある質問</H2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-[#d6e4d0] overflow-hidden">
                <p className="flex gap-3 px-5 py-4 font-bold text-[#33402f] bg-[#f1f9ee]">
                  <span className="text-[#2D7F3E] shrink-0">Q.</span>
                  {f.q}
                </p>
                <p className="flex gap-3 px-5 py-4 text-sm leading-relaxed text-[#4a5443]">
                  <span className="text-[#FF8C00] font-bold shrink-0">A.</span>
                  <span>{f.a}</span>
                </p>
              </div>
            ))}
          </div>

          {/* 8｜まとめ */}
          <H2 id="matome" num="8">まとめ</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            本記事では、那覇で剪定・伐採・草刈りを依頼できる主要な庭業者を比較しました。台風への備えを兼ねた枝抜きや庭木1本の手入れには剪定110番、傾いた木・危険木の整理には処分まで一括で依頼できる伐採110番、一年中伸びる雑草の管理には防草シートまで相談できる草刈り110番、季節の節目に手入れを行う年間サイクルを作る場合はsmileガーデン、庭まわりの片付けや洗浄など幅広い困りごとを口コミで選んだ出店者に依頼する場合はくらしのマーケットというように、目的によって適したサービスは異なります。なお、ダスキンの庭木の剪定・草刈りのサービスは、公式サイトの未対応地域に沖縄が含まれているため（2026年12月7日確認）、この比較の対象から外しています。
          </p>
          <p className="leading-loose mb-8 text-[#4a5443]">
            風の強い土地の庭は、傷んでから直すより傷まないように整えておくほうが、費用も心配ごとも抑えられます。枝抜き・支柱・飛散対策の3点を落ち着いた時期に済ませること、潮風で傷んだ木は慌てて切らず見極めること、雑草は刈るだけでなく覆って面積を減らすこと、処分費・出張費を含めた総額を作業前に確認することが、トラブルを防ぐための共通の注意点です。本記事の比較を参考に、庭の状況に合った業者をお選びください。
          </p>
          <div className="rounded-2xl bg-[#2D7F3E] text-white p-6 text-center">
            <p className="font-bold text-lg mb-2">お庭のお手入れでお困りの方へ</p>
            <p className="text-green-50 text-sm mb-4">
              各社の詳細ページで料金・対応を比較し、条件に合う業者をお選びください。
            </p>
            <Link
              href="/agents/"
              className="inline-block rounded-lg bg-[#FF8C00] hover:bg-[#e67e00] px-8 py-3 font-bold text-white"
            >
              庭業者の一覧・比較を見る
            </Link>
          </div>

          {/* タグ */}
          <div className="mt-12">
            <p className="text-sm font-bold text-[#6b7563] mb-3">タグ</p>
            <ul className="flex flex-wrap gap-2">
              {["那覇", "剪定", "伐採", "草刈り", "業者比較", "エリア別"].map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-[#d6e4d0] bg-white px-3 py-1.5 text-xs md:text-sm font-bold tracking-wide text-[#33402f] shadow-[0px_2px_2px_0px_rgba(0,0,0,0.08)]"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* 他エリア */}
          <div className="mt-10">
            <p className="text-sm font-bold text-[#6b7563] mb-3">他エリアの庭業者まとめ</p>
            <ul className="grid gap-3 md:grid-cols-2">
              {[
                { href: "/area/tokyo/", label: "東京の庭業者おすすめ5選" },
                { href: "/area/osaka/", label: "大阪の庭業者おすすめ5選" },
                { href: "/area/nagoya/", label: "名古屋の庭業者おすすめ5選" },
                { href: "/area/yokohama/", label: "横浜の庭業者おすすめ5選" },
                { href: "/area/fukuoka/", label: "福岡の庭業者おすすめ5選" },
                { href: "/area/sapporo/", label: "札幌の庭業者おすすめ5選" },
                { href: "/area/sendai/", label: "仙台の庭業者おすすめ5選" },
                { href: "/area/kyoto/", label: "京都の庭業者おすすめ5選" },
                { href: "/area/kobe/", label: "神戸の庭業者おすすめ5選" },
                { href: "/area/saitama/", label: "さいたまの庭業者おすすめ5選" },
                { href: "/area/chiba/", label: "千葉の庭業者おすすめ5選" },
                { href: "/area/hiroshima/", label: "広島の庭業者おすすめ5選" },
                { href: "/area/kitakyushu/", label: "北九州の庭業者おすすめ5選" },
                { href: "/area/shizuoka/", label: "静岡の庭業者おすすめ5選" },
                { href: "/area/okayama/", label: "岡山の庭業者おすすめ5選" },
                { href: "/area/kumamoto/", label: "熊本の庭業者おすすめ5選" },
                { href: "/area/niigata/", label: "新潟の庭業者おすすめ5選" },
                { href: "/area/utsunomiya/", label: "宇都宮の庭業者おすすめ5選" },
                { href: "/area/kagoshima/", label: "鹿児島の庭業者おすすめ5選" },
                { href: "/area/matsuyama/", label: "松山の庭業者おすすめ5選" },
                { href: "/area/takamatsu/", label: "高松の庭業者おすすめ5選" },
                { href: "/area/nagano/", label: "長野の庭業者おすすめ5選" },
                { href: "/area/gifu/", label: "岐阜の庭業者おすすめ5選" },
                { href: "/area/mito/", label: "水戸の庭業者おすすめ5選" },
                { href: "/area/maebashi/", label: "前橋の庭業者おすすめ5選" },
                { href: "/area/toyama/", label: "富山の庭業者おすすめ5選" },
                { href: "/area/nagasaki/", label: "長崎の庭業者おすすめ5選" },
                { href: "/area/wakayama/", label: "和歌山の庭業者おすすめ5選" },
                { href: "/area/kochi/", label: "高知の庭業者おすすめ5選" },
                { href: "/area/saga/", label: "佐賀の庭業者おすすめ5選" },
                { href: "/area/aomori/", label: "青森の庭業者おすすめ5選" },
                { href: "/area/akita/", label: "秋田の庭業者おすすめ5選" },
                { href: "/area/yamagata/", label: "山形の庭業者おすすめ5選" },
                { href: "/area/fukushima/", label: "福島の庭業者おすすめ5選" },
                { href: "/area/tokushima/", label: "徳島の庭業者おすすめ5選" },
                { href: "/area/kanazawa/", label: "金沢の庭業者おすすめ5選" },
                { href: "/area/morioka/", label: "盛岡の庭業者おすすめ5選" },
                { href: "/area/nara/", label: "奈良の庭業者おすすめ5選" },
                { href: "/area/tottori/", label: "鳥取の庭業者おすすめ5選" },
                { href: "/area/miyazaki/", label: "宮崎の庭業者おすすめ5選" },
                { href: "/area/oita/", label: "大分の庭業者おすすめ5選" },
                { href: "/area/kofu/", label: "甲府の庭業者おすすめ5選" },
                { href: "/area/fukui/", label: "福井の庭業者おすすめ5選" },
                { href: "/area/otsu/", label: "大津の庭業者おすすめ5選" },
                { href: "/area/tsu/", label: "津の庭業者おすすめ5選" },
                { href: "/area/kawasaki/", label: "川崎の庭業者おすすめ5選" },
                { href: "/area/matsue/", label: "松江の庭業者おすすめ5選" },
                { href: "/area/yamaguchi/", label: "山口の庭業者おすすめ5選" },
                { href: "/area/sagamihara/", label: "相模原の庭業者おすすめ5選" },
                { href: "/area/sakai/", label: "堺の庭業者おすすめ5選" },
                { href: "/area/hamamatsu/", label: "浜松の庭業者おすすめ5選" },
                { href: "/area/himeji/", label: "姫路の庭業者おすすめ5選" },
                { href: "/area/kurashiki/", label: "倉敷の庭業者おすすめ5選" },
                { href: "/area/takasaki/", label: "高崎の庭業者おすすめ5選" },
                { href: "/area/higashiosaka/", label: "東大阪の庭業者おすすめ5選" },
                { href: "/area/hachioji/", label: "八王子の庭業者おすすめ5選" },
                { href: "/area/kawaguchi/", label: "川口の庭業者おすすめ5選" },
                { href: "/area/funabashi/", label: "船橋の庭業者おすすめ5選" },
                { href: "/area/amagasaki/", label: "尼崎の庭業者おすすめ5選" },
                { href: "/area/fujisawa/", label: "藤沢の庭業者おすすめ5選" },
                { href: "/area/matsudo/", label: "松戸の庭業者おすすめ5選" },
                { href: "/area/koriyama/", label: "郡山の庭業者おすすめ5選" },
                { href: "/area/okazaki/", label: "岡崎の庭業者おすすめ5選" },
                { href: "/area/nagaoka/", label: "長岡の庭業者おすすめ5選" },
                { href: "/area/ichikawa/", label: "市川の庭業者おすすめ5選" },
                { href: "/area/toyohashi/", label: "豊橋の庭業者おすすめ5選" },
                { href: "/area/nishinomiya/", label: "西宮の庭業者おすすめ5選" },
                { href: "/area/machida/", label: "町田の庭業者おすすめ5選" },
                { href: "/area/toyonaka/", label: "豊中の庭業者おすすめ5選" },
                { href: "/area/kawagoe/", label: "川越の庭業者おすすめ5選" },
                { href: "/area/ichinomiya/", label: "一宮の庭業者おすすめ5選" },
                { href: "/area/atsugi/", label: "厚木の庭業者おすすめ5選" },
                { href: "/area/fukuyama/", label: "福山の庭業者おすすめ5選" },
                { href: "/area/hirakata/", label: "枚方の庭業者おすすめ5選" },
                { href: "/area/kashiwa/", label: "柏の庭業者おすすめ5選" },
                { href: "/area/toyota/", label: "豊田の庭業者おすすめ5選" },
                { href: "/area/yokkaichi/", label: "四日市の庭業者おすすめ5選" },
                { href: "/area/akashi/", label: "明石の庭業者おすすめ5選" },
                { href: "/area/takatsuki/", label: "高槻の庭業者おすすめ5選" },
                { href: "/area/tokorozawa/", label: "所沢の庭業者おすすめ5選" },
                { href: "/area/koshigaya/", label: "越谷の庭業者おすすめ5選" },
                { href: "/area/kasugai/", label: "春日井の庭業者おすすめ5選" },
                { href: "/area/kurume/", label: "久留米の庭業者おすすめ5選" },
                { href: "/area/tsukuba/", label: "つくばの庭業者おすすめ5選" },
                { href: "/area/hiratsuka/", label: "平塚の庭業者おすすめ5選" },
                { href: "/area/yao/", label: "八尾の庭業者おすすめ5選" },
                { href: "/area/yokosuka/", label: "横須賀の庭業者おすすめ5選" },
                { href: "/area/suita/", label: "吹田の庭業者おすすめ5選" },
                { href: "/area/iwaki/", label: "いわきの庭業者おすすめ5選" },
                { href: "/area/kakogawa/", label: "加古川の庭業者おすすめ5選" },
                { href: "/area/ichihara/", label: "市原の庭業者おすすめ5選" },
                { href: "/area/fuchu/", label: "府中の庭業者おすすめ5選" },
                { href: "/area/shimonoseki/", label: "下関の庭業者おすすめ5選" },
                { href: "/area/soka/", label: "草加の庭業者おすすめ5選" },
                { href: "/area/sasebo/", label: "佐世保の庭業者おすすめ5選" },
                { href: "/area/matsumoto/", label: "松本の庭業者おすすめ5選" },
                { href: "/area/asahikawa/", label: "旭川の庭業者おすすめ5選" },
                { href: "/area/hakodate/", label: "函館の庭業者おすすめ5選" },
                { href: "/area/hachinohe/", label: "八戸の庭業者おすすめ5選" },
                { href: "/area/kasukabe/", label: "春日部の庭業者おすすめ5選" },
                { href: "/area/tachikawa/", label: "立川の庭業者おすすめ5選" },
                { href: "/area/chigasaki/", label: "茅ヶ崎の庭業者おすすめ5選" },
                { href: "/area/numazu/", label: "沼津の庭業者おすすめ5選" },
                { href: "/area/suzuka/", label: "鈴鹿の庭業者おすすめ5選" },
                { href: "/area/neyagawa/", label: "寝屋川の庭業者おすすめ5選" },
                { href: "/area/takarazuka/", label: "宝塚の庭業者おすすめ5選" },
                { href: "/area/kure/", label: "呉の庭業者おすすめ5選" },
                { href: "/area/beppu/", label: "別府の庭業者おすすめ5選" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block rounded-xl border border-[#d6e4d0] bg-white px-4 py-3 text-sm font-bold text-[#2D7F3E] hover:bg-[#f4f9f1] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 関連記事 */}
          <div className="mt-10">
            <p className="text-sm font-bold text-[#6b7563] mb-3">関連記事</p>
            <ul className="grid gap-3 md:grid-cols-2">
              {[
                { href: "/agents/", label: "庭・剪定業者の一覧・比較" },
                { href: "/agents/sentei-110ban/", label: "剪定110番の料金・対応" },
                { href: "/agents/bassai-110ban/", label: "伐採110番の料金・対応" },
                { href: "/taifu-niwaki-taisaku/", label: "台風前後の庭木対策" },
                { href: "/niwaki-shichu/", label: "庭木の支柱の立て方と点検" },
                { href: "/tsuru-shokubutsu-kanri/", label: "つる植物の管理方法" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block rounded-xl border border-[#d6e4d0] bg-white px-4 py-3 text-sm font-bold text-[#2D7F3E] hover:bg-[#f4f9f1] transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </>
  );
}
