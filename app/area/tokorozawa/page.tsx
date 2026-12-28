import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

const SITE = "https://oniwa-no-mikata.com";
const PATH = "/area/tokorozawa/";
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

export const metadata: Metadata = {
  title: {
    absolute:
      "【2026年最新】所沢の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較｜お庭のミカタ",
  },
  description:
    "所沢で剪定・伐採・草刈りを依頼できる庭業者5社を比較。剪定110番（1本4,000円〜・税込）・草刈り110番（1平米163円〜・税込）などの料金と特徴、最低料金と出張費の考え方、本数・面積・時間による見積もりの違い、追加費用の条件を編集部が中立の立場でまとめました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title:
      "【2026年最新】所沢の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較",
    description:
      "所沢で剪定・伐採・草刈りを依頼できる庭業者5社を料金・特徴で比較します。小規模な依頼は最低料金と出張費で総額が決まること、見積もりの数え方（本数・面積・時間）の違い、費用が下がる下準備と下がらない下準備、追加費用の条件の確認方法も解説します。",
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
        から依頼者の近くのプロを手配する仕組みで、所沢市内の依頼でも近隣の加盟店が対応します。
        <Hl>剪定1本4,000円〜（税込）の明朗会計</Hl>
        で、現地調査・見積もりは無料。見積もり後の追加料金がない点と、
        <Hl>24時間365日の受付</Hl>
        で庭木1本から相談できる点が特徴です。本数で数えるため、依頼前に総額の目安をつかみやすいのが利点です。請負賠償保険にも加入しています。
      </>
    ),
    recommend: [
      "本数で数えて総額の目安をつかみたい方",
      "庭木1本から依頼したい方",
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
    slug: "kusakari-110ban",
    num: "1-2",
    catch: "1平米163円〜（税込）・防草対策まで対応",
    name: "草刈り110番",
    officialUrl: "https://www.sharing-tech.co.jp/kusakari/",
    image: "/images/kusakari-110ban-features-v2.png",
    intro: (
      <>
        草刈り110番は、草刈り・除草に特化したサービスです。
        <Hl>1平米163円〜（税込）の低価格</Hl>
        で、庭の雑草から空き地・駐車場の除草まで幅広く対応します。<Hl>面積で費用の見当がつく</Hl>
        ため、範囲を決めて依頼しやすいサービスです。面積で数えるため、範囲を測ればご自身でも概算を出せます。刈った後の
        <Hl>防草シート施工や除草剤散布</Hl>
        や、定期メンテナンスプランも用意されています。
      </>
    ),
    recommend: [
      "面積を測って自分でも概算を出したい方",
      "面積で費用の見当をつけたい方",
      "草刈り後の防草シート施工まで相談したい方",
      "定期契約で雑草管理の手間をなくしたい方",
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
    slug: "bassai-110ban",
    num: "1-3",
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
        のが特徴です。金額が現地の条件で決まる作業のため、見積もりの根拠を確認しやすいサービスです。24時間受付で、見積もりは無料です。
      </>
    ),
    recommend: [
      "見積もりの根拠を聞きながら金額を決めたい方",
      "大きくなりすぎた木を搬出方法から相談したい方",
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
        で剪定・消毒・施肥をセットで任せられます。回数と作業内容を契約にまとめることで、年間の支出を事前に把握できます。作業後には
        <Hl>写真付きの作業報告書</Hl>
        が受け取れます。見積もり・出張は無料です。
      </>
    ),
    recommend: [
      "年間の支出を事前に把握したい方",
      "一年を通して庭の手入れを定額で任せたい方",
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
      "年間管理プラン、見積もり・出張費無料、年間実績3万件・リピート率95%以上という実績値、料金表の目安単価は、2026年10月19日に公式サイトで確認しています。所沢市内の対応可否とプラン内容は見積もり時に確認してください。",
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
        され、予約前に業者とメッセージで相談できます。料金が予約前に提示されているため、依頼前に金額を確認できます。作業中の事故に備え、<Hl>店舗が加入する保険</Hl>を予約の前にご確認ください。
      </>
    ),
    recommend: [
      "予約する前に金額を確かめておきたい方",
      "料金を比較してから依頼したい方",
      "口コミを見て自分で地域の業者を選びたい方",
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

// 比較表は7社全部（お庭マスター・ダスキン含む）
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
    slug: "kusakari-110ban",
    name: "草刈り110番",
    type: "マッチング型",
    price: "草刈り1平米163円〜（税込）",
    point: "防草シート施工・定期メンテナンスプランあり",
  },
  {
    slug: "bassai-110ban",
    name: "伐採110番",
    type: "マッチング型",
    price: "木の高さ・本数で変動（見積もり無料）",
    point: "伐採・抜根専門・処分まで一括対応",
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
  {
    slug: "duskin",
    name: "ダスキン",
    type: "大手企業のサービス",
    price: "剪定 1回16,500円（税込）〜（公式の標準料金・2026年11月4日確認）",
    point: "庭木の剪定・草刈りなどに対応・未対応地域あり（2026年12月7日確認）",
  },
];

const steps = [
  {
    t: "① 対象と範囲を固定し、同じ条件で各社に依頼する",
    b: "「庭をきれいにしてほしい」という依頼の仕方では、業者ごとに想定する作業量が変わり、見積もりを比較できません。「この5本の剪定」「この範囲の草刈り」「出た枝葉の処分込み」というように、対象と範囲を固定して同じ条件で依頼してください。木の位置は、「玄関から見て左手の最も高い木」というように動かないものを起点にして伝えると、取り違えが減ります。写真を添えれば、現地調査の前に目安をつけてもらえます。",
  },
  {
    t: "② 最低料金・出張費・処分費を含めた総額で見る",
    b: "「1本◯◯円〜」「1平米◯◯円〜」という表示は最低価格で、実際は樹種・高さ・本数・面積・庭の状況で変わります。小さな依頼ほど、作業そのもの以外にかかる時間の割合が大きくなるため、最低料金と出張費が総額を左右します。剪定110番は地域により出張費が別途かかる場合があります。剪定枝や刈り草の処分費まで含めた総額を必ず作業前に確認してください。剪定110番・伐採110番・smileガーデンはいずれも見積もり無料、くらしのマーケットは出店者ごとに料金が事前明示されます。",
  },
  {
    t: "③ 金額が変わる条件と、支払いの区切りを書面で確認する",
    b: "抜根の途中で地面からコンクリートや配管が出てきた、切ってみたら幹が傷んでいた、作業中に蜂の巣が見つかったといった場合には、金額や作業内容が変わることがあります。どのような場合に変わるのか、変わる際はいったん作業を止めて相談してもらえるのかを確認し、回答を書面に残してもらってください。支払いのタイミングと方法、領収書の宛名も事前に確認しておくと、当日のやり取りを短く済ませられます。",
  },
  {
    t: "④ 急ぎでない場合は複数社を比較する",
    b: "同じ庭でも、業者によって得意分野や料金体系は異なります。作業を本数で数えるか、面積で数えるか、一日あたりの金額で数えるかは業者ごとに異なり、どれが正しいということはありません。数え方が異なる見積書が届いた場合は、その業者の数え方で自分の依頼がいくらになるかを確認し直せば比較できます。時間に余裕があれば2〜3社から見積もりを取り、総額・作業範囲・処分費の扱いを比較してください。金額や説明に納得できない場合は、その場で契約せずにお断りいただくこともできます。",
  },
];

const faqs = [
  {
    q: "所沢で庭木1本だけの剪定でも依頼できますか？総額はいくらになりますか？",
    a: "依頼できます。剪定110番は庭木1本からの依頼に対応しており、剪定1本4,000円〜（税込・出張費は地域により別途の場合あり）です。ただし1本だけの依頼は、作業そのもの以外にかかる時間の割合が大きいため、単価の面では割高になります。同じ日にもう1本、もう1か所を追加しても総額がそれほど増えないこともあるため、近いうちに必要になる作業があれば、まとめて見積もりを取ることをおすすめします。正確な金額は無料の現地調査・見積もりで確定します。",
  },
  {
    q: "2社の見積もりの形が違って比べられません。どうすればよいですか？",
    a: "多くの場合、作業を数える単位が異なることが原因です。剪定を本数で数える業者、草刈りを面積で数える業者、一日あたりの時間で数える業者があり、同じ庭でも見積書の形式が変わります。比較したい場合は、対象と範囲を固定して同じ条件で依頼し直してください。それでも形式の異なる見積書が届いた場合は、その業者の数え方で自分の依頼がいくらになるかを確認し直せば、比較できる形になります。",
  },
  {
    q: "自分で片付けておけば費用は下がりますか？",
    a: "金額に影響するのは、業者の作業時間が実際に減るものだけです。鉢やプランター、園芸用品、ホース、自転車など動かせるものを庭から出しておくこと、作業車を停める場所を空けておくことは効果があります。一方、ご自身で少しだけ枝を切っておく、少しだけ草を抜いておくといった準備は、機械で一度に進める作業ではほとんど金額に影響しません。中途半端に切った枝が残ると、切り直しの手間が増えることもあります。",
  },
  {
    q: "出た枝や草を自分で処分すれば安くなりますか？",
    a: "処分費が下がる可能性はありますが、対応できるかは業者によって異なるため、見積もりの際にご確認ください。ご自身で家庭ごみとして出す場合は、お住まいの市区町村のルール（長さ・束ね方・量の制限など）を事前に確認する必要があります。量が多いと一度では出しきれず、庭に積んだまま日数がかかることもあります。手間とルールを確認したうえで判断してください。",
  },
  {
    q: "作業の途中で追加料金が出ることはありますか？",
    a: "見積もりの時点で把握できていなかったものが見つかった場合に、金額や作業内容が変わることがあります。抜根の途中で地面からコンクリートや配管が出てきた、切ってみたら幹が傷んでいた、作業中に蜂の巣が見つかったといった場合です。見積もりの際に「どのような場合に金額が変わるのか」「変わる際はいったん作業を止めて相談してもらえるのか」を確認し、回答を書面に残してもらってください。剪定110番は見積もり後の追加料金がないことを掲げています。",
  },
  {
    q: "支払い方法や支払いのタイミングは選べますか？",
    a: "サービスや加盟店によって異なるため、見積もりの段階でご確認ください。作業後の一括払いか、着手時に一部を支払う形か、現金かそれ以外かを事前に決めておくと、当日のやり取りを短く済ませられます。領収書が必要な場合は宛名も事前に伝えておいてください。くらしのマーケットは料金が出店者ごとに事前明示されます。作業中の事故に備え、店舗が加入する保険も予約の前にご確認ください。",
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

export default function AreaTokorozawaPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "【2026年最新】所沢の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較",
    description:
      "所沢で剪定・伐採・草刈りを依頼できる庭業者5社を、料金・特徴で比較した記事です。",
    image: `${SITE}/images/kv-top.jpg`,
    datePublished: "2026-09-25T00:00:00+09:00",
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
      { "@type": "ListItem", position: 2, name: "所沢の庭業者おすすめ5選", item: `${SITE}${PATH}` },
    ],
  };

  const toc: { href: string; label: string; sub?: { href: string; label: string }[] }[] = [
    {
      href: "#tokorozawa5",
      label: "1｜所沢で依頼できるおすすめの庭業者5選",
      sub: [
        { href: "#hikaku", label: "所沢の庭業者の比較一覧" },
        ...companies.map((c) => ({ href: `#${c.slug}`, label: `${c.num}｜【${c.catch}】${c.name}` })),
      ],
    },
    { href: "#saitei", label: "2｜小規模な依頼の総額を決める最低料金と出張費" },
    { href: "#kazoekata", label: "3｜見積もりの数え方（本数・面積・時間）の違いと比較の方法" },
    { href: "#shitajunbi", label: "4｜費用が下がる下準備と下がらない下準備" },
    { href: "#shiharai", label: "5｜追加費用が発生する条件と支払いの区切りの確認" },
    { href: "#erabikata", label: "6｜庭業者の選び方（4つの手順）" },
    { href: "#faq", label: "7｜所沢の庭業者でよくある質問" },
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
              <li className="text-[#33402f]">所沢の庭業者おすすめ5選</li>
            </ol>
          </nav>

          {/* h1・更新日・タグchips */}
          <header className="grid gap-4">
            <h1 className="text-2xl md:text-[32px] font-bold leading-normal tracking-wide text-[#33402f]">
              【2026年最新】所沢の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較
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
              {["所沢", "剪定", "伐採", "草刈り", "業者比較"].map((t) => (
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
                alt="所沢の剪定・伐採・草刈り業者の比較"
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
              「1本4,000円（税込）と書いてあったのに、見積もりは一桁違った」「2社から見積もりを取ったが、書き方が違って比較できない」「自分で少し片付けておけば安くなるのか分からない」など、所沢で庭業者を探す際に戸惑いやすいのが、表示されている単価と実際に支払う金額との差です。
            </p>
            <p>
              本記事では、所沢市内から依頼できる主要な庭業者を、当サイト編集部が各社の紹介ページ作成時に調査した料金・サービス内容をもとに比較しています。あわせて、「1本だけの依頼は最低料金と出張費で総額が決まること」「本数・面積・時間という数え方の違い」「自分で準備して下がる費用と下がらない費用」「追加費用が発生する条件」など、所沢で特に確認しておくべき依頼の進め方もまとめています。業者選びの参考としてご活用ください。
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
          <H2 id="tokorozawa5" num="1">所沢で依頼できるおすすめの庭業者5選</H2>
          <p className="leading-loose mb-2 text-[#4a5443]">
            所沢市内から依頼できる主要な庭業者5社を紹介します。掲載している料金・サービス内容は、当サイト編集部が各社の紹介ページ作成時に公式サイト等を調査した掲載値です（2026年9月25日時点の掲載内容）。実際の総額は樹種・本数・庭の状況で変わるため、必ず作業前に見積もりで確認してください。なお、お庭マスター（現：お庭レスキュープロ）は、本ページではカード紹介に含めず、比較表のみに掲載しています。
          </p>

          <h3
            id="hikaku"
            className="scroll-mt-20 relative pb-3 mt-8 mb-5 border-b-4 border-[#EFF7EC] text-lg md:text-[22px] font-bold text-[#33402f]"
          >
            所沢の庭業者の比較一覧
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
            ※料金は当サイトの各社紹介ページ作成時に確認した掲載値（最低価格・相場の目安）です。2026年9月25日時点の掲載内容であり、樹種・本数・面積・庭の状況により総額は変動します。お庭マスターは加盟店方式のサービスのため、所沢での対応可否は公式サイト・見積もり時にご確認ください。最新の料金は各社公式サイト・見積もりでご確認ください。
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

          {/* 2 */}
          <H2 id="saitei" num="2">小規模な依頼の総額を決める最低料金と出張費</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            単価の表示を見て依頼したのに<Hl>見積もりが想定の何倍にもなる</Hl>のは、金額の構成を誤解していることが原因です。庭の作業は、職人が訪問し、道具を下ろし、養生をして、作業をして、片付けて、出たものを積んで帰るところまでが一回分です。<Hl>小さな依頼ほど、作業そのもの以外の時間の割合が大きくなります</Hl>。見積書の読み方は<Link href="/niwa-mitsumori-mikata/" className="text-[#2D7F3E] underline">庭の見積もりの見方の解説記事</Link>にまとめています。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            そのため、多くのサービスには<Hl>最低料金と出張費</Hl>が設定されています。剪定110番は地域により出張費が別途かかる場合があり、剪定は1本4,000円〜（税込）です。この二つが加わることを前提に総額を考えると、<Hl>「1本だけ」の依頼は単価の面では割高になります</Hl>。言い換えれば、<Hl>同じ日にもう1本、もう1か所を追加しても、総額はそれほど増えない</Hl>ということでもあります。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            そのため、依頼内容を決める際は<Hl>今すぐ必要な1本だけでなく、近いうちに必要になる作業もまとめて依頼する</Hl>ほうが、一回あたりの効率が上がります。庭を一周して、今年行う作業と来年でよい作業を分け、そのうえで一回にまとめられる範囲を決めてください。ただし、無理に作業量を増やせば総額は当然上がります。<Hl>まとめるのは、いずれ必要になる作業だけ</Hl>にとどめてください。依頼前の整理は<Link href="/sentei-irai-junbi/" className="text-[#2D7F3E] underline">剪定を依頼する前の準備の解説記事</Link>を参考にしてください。
          </p>

          {/* 3 */}
          <H2 id="kazoekata" num="3">見積もりの数え方（本数・面積・時間）の違いと比較の方法</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            見積もりを2社から取って比較した際に、<Hl>合計額だけが記載されていて内訳を比較できない</Hl>ことがあります。金額の差がどこから生じているのか分からないまま、安いほうを選ぶか、説明が丁寧だったほうを選ぶかという決め方になりがちです。相見積もりの取り方は<Link href="/aimitsumori-torikata/" className="text-[#2D7F3E] underline">相見積もりの取り方の解説記事</Link>にまとめています。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            比較できない理由の多くは、<Hl>作業を数える単位が異なる</Hl>ことにあります。剪定を<Hl>本数</Hl>で数える業者、草刈りを<Hl>面積</Hl>で数える業者、一日あたりの<Hl>時間（人工）</Hl>で数える業者があり、同じ庭でも見積書の形式が大きく変わります。本数で数えると木の大きさが金額に反映されにくく、面積で数えると草の状態が反映されにくく、時間で数えると作業の速さによって結果が変わります。<Hl>どれが正しいということはなく、適した作業が異なるだけ</Hl>です。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            比較したい場合は、<Hl>依頼する側で数え方をそろえて依頼する</Hl>ことをおすすめします。「この5本の剪定」「この範囲◯メートル×◯メートルの草刈り」「出た枝葉の処分込み」というように、対象と範囲を先に固定して同じ条件で依頼すれば、届いた見積書は比較できる形になります。数え方の異なる見積書が届いた場合は、<Hl>その業者の数え方で自分の依頼がいくらになるか</Hl>を確認し直せば十分です。草刈り110番は1平米163円〜（税込）という面積単価のため、範囲を測ればご自身でも概算を出せます。
          </p>

          {/* 4 */}
          <H2 id="shitajunbi" num="4">費用が下がる下準備と下がらない下準備</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            費用を抑えたい場合に、<Hl>事前にご自身で片付けておく</Hl>のはよく用いられる方法です。ただし、どのような準備でも費用が下がるわけではありません。<Hl>金額に影響するのは、業者の作業時間が実際に減るものだけです</Hl>。この点を誤解すると、体力を使ったのに見積もりが変わらないということになります。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            効果が出やすいのは、<Hl>動かせるものを庭から出しておくこと</Hl>です。鉢、プランター、園芸用品、ホース、自転車、物干し竿などが置いてあると、作業のたびに動かすことになります。<Hl>車を停める場所を空けておく</Hl>ことも効果があります。作業車を家の前に停められるかどうかは、荷物の運搬距離に直結します。ホースや水道の場所をすぐに案内できるようにしておくことも、当日の手間を減らします。鉢の整理は<Link href="/uekibachi-planter-shobun/" className="text-[#2D7F3E] underline">植木鉢・プランターの処分の解説記事</Link>、道具の整理は<Link href="/niwa-dogu-erabikata/" className="text-[#2D7F3E] underline">庭の道具選びの解説記事</Link>を参考にしてください。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            一方、<Hl>ご自身で少しだけ枝を切っておく、少しだけ草を抜いておく</Hl>といった準備は、金額にほとんど影響しません。機械で一度に進める作業は、作業量が少し減っても時間が変わらないためです。むしろ、中途半端に切った枝が残っていると、切り直しの手間が増えることもあります。<Hl>出た枝葉は自分で処分するため持ち帰らないでほしい</Hl>という依頼の仕方は処分費が下がる可能性がありますが、<Hl>ご自身で出す手間とごみのルールを確認したうえで</Hl>判断してください。処分のルールは<Link href="/senteieda-shobun/" className="text-[#2D7F3E] underline">剪定枝の処分の解説記事</Link>にまとめています。
          </p>

          {/* 5 */}
          <H2 id="shiharai" num="5">追加費用が発生する条件と支払いの区切りの確認</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            見積もりに納得して依頼したのに、<Hl>作業の途中で金額の話が出る</Hl>ことがあります。悪意があるとは限らず、<Hl>見積もりの時点では把握できなかったものが見つかった</Hl>という場合がほとんどです。どのような場合に金額が変わるのかを事前に知っておけば、その場で慌てずに済みます。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            よくあるケースは三つです。一つ目は<Hl>地面の下から出てくるもの</Hl>で、抜根の際にコンクリートの塊や配管が出てくると作業内容が変わります。二つ目は<Hl>木の内部の状態</Hl>で、切ってみたら幹が空洞だった、傷みが進んでいたという場合に、処置の内容が変わります。三つ目は<Hl>作業中に見つかる蜂の巣や害虫</Hl>で、安全に関わるため、いったん作業を止めて別の対応になることがあります。蜂の巣は<Link href="/niwaki-hachinosu/" className="text-[#2D7F3E] underline">庭木の蜂の巣の解説記事</Link>、木の状態の見方は<Link href="/niwaki-kareta/" className="text-[#2D7F3E] underline">庭木が枯れたかどうかの見分け方の解説記事</Link>を参考にしてください。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            そのため、見積もりの際に<Hl>「どのような場合に金額が変わるのか」「変わる際は作業を止めて相談してもらえるのか」</Hl>の二点を確認し、回答を書面に残してもらってください。あわせて、<Hl>支払いのタイミングと方法</Hl>も事前に確認します。作業後の一括払いか、着手時に一部を支払うか、現金かそれ以外かを決めておきます。領収書が必要な場合は、宛名もその際に伝えておくと確実です。剪定110番は見積もり後の追加料金がないことを掲げており、くらしのマーケットは料金が出店者ごとに事前明示されます。作業中の事故に備え、店舗が加入する保険も予約の前にご確認ください。
          </p>
          {/* 地域固有の公式情報（2026-11-01 確認） */}
          <section id="chiiki-koyu" className="scroll-mt-20 mt-14 mb-10 rounded-2xl border border-[#bfe0b8] bg-[#f1f9ee] p-5 md:p-6">
            <h2 className="text-lg md:text-xl font-bold text-[#33402f] mb-4 leading-snug">所沢市の剪定枝の出し方（市の公式情報）</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-[#4a5443] mb-4">
              <li className="leading-loose">剪定した枝は「燃やせるごみ」で、直径5センチメートル・長さ90センチメートルまで、一度に2～3束程度までです。</li>
              <li className="leading-loose">それより太い枝や幹はクリーンセンターへ持ち込めます。家庭で出た木くずは無料、事業で出た木くずは10キログラムにつき250円です。</li>
              <li className="leading-loose">自宅の樹木を業者が伐採・剪定した場合、ごみの排出者は業者となり事業で出た木くずの扱いになるため、処分は作業した業者に依頼するよう市は案内しています。</li>
            </ul>
            <p className="text-xs md:text-sm leading-relaxed text-[#6b7563] mb-3">
              出典：<a href="https://www.city.tokorozawa.saitama.jp/kurashi/gomi/gomidashikata/haitai_2008110420122838.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">所沢市「「燃やせるごみ」の出し方」</a>、<a href="https://www.city.tokorozawa.saitama.jp/kurashi/gomi/mochikomikyotenkaishuu/kikuzuhannyu.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">所沢市「木くずの搬入について」</a>（いずれも2026年11月1日確認）
            </p>
            <p className="text-sm md:text-base font-bold">
              <Link href="/area/tokorozawa/senteieda/" className="text-[#2D7F3E] underline">
                所沢市の剪定枝の出し方を詳しく見る
              </Link>
            </p>
          </section>


          {/* 地域固有の公式情報（2026-11-11 確認） */}
          <section id="chiiki-koyu-hozon" className="scroll-mt-20 mt-14 mb-10 rounded-2xl border border-[#bfe0b8] bg-[#f1f9ee] p-5 md:p-6">
            <h2 className="text-lg md:text-xl font-bold text-[#33402f] mb-4 leading-snug">所沢市の保存樹木・保存樹林・ふるさとの樹（市の公式情報）</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-[#4a5443] mb-4">
              <li className="leading-loose">大きな樹木を保存樹木・ふるさとの樹に、まとまった面積の樹林を保存樹林に指定しています（生け垣も対象）。指定された樹木の伐採を予定する場合は、事前にみどり自然課と協議します。</li>
              <li className="leading-loose">維持管理（せん定等）を事業者に依頼したときは経費の一部が補助され、保存樹木の樹木管理は対象経費の2分の1以内・限度額10万円です。</li>
            </ul>
            <p className="text-xs md:text-sm leading-relaxed text-[#6b7563] mb-3">
              出典：<a href="https://www.city.tokorozawa.saitama.jp/kurashi/seikatukankyo/midori/ryokuchi/kyojyu_kyobokushokai/index.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">所沢市ホームページ　保存樹木・保存樹林・ふるさとの樹</a>（2026年11月11日確認）
            </p>
            <p className="text-sm md:text-base font-bold">
              <Link href="/area/tokorozawa/hozon-jumoku/" className="text-[#2D7F3E] underline">
                所沢市の保存樹木・保存樹林を詳しく見る
              </Link>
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
          <H2 id="faq" num="7">所沢の庭業者でよくある質問</H2>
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
            所沢で剪定・伐採・草刈りを依頼できる主要な庭業者を比較しました。本数で数えて総額の目安をつかむ場合は剪定110番、面積を測ってご自身でも概算を出す場合は面積単価で依頼できる草刈り110番、見積もりの根拠を確認しながら金額を決める場合は伐採110番、年間の支出を事前に把握したい場合は定額制のsmileガーデン、予約前に金額を確認したい場合はくらしのマーケットが適しており、目的によって向いているサービスは異なります。大手企業のサービスを希望する方は、ダスキンも選択肢となります。
          </p>
          <p className="leading-loose mb-8 text-[#4a5443]">
            表示されている単価と実際に支払う金額の差は、金額の構成を理解することで縮められます。小さな依頼ほど最低料金と出張費が総額を左右すること、比較できない見積書は数え方が異なるだけのため、対象と範囲を固定して依頼し直すこと、下準備は業者の作業時間が実際に減るものだけが効果を持つこと、金額が変わる条件と支払いの区切りを作業前に書面で確認すること、そして急ぎでなければ複数社から見積もりを取ることが、業者選びにおける共通の注意点です。本記事の比較を参考に、庭の状況に合った業者をお選びください。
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
              {["所沢", "剪定", "伐採", "草刈り", "業者比較", "エリア別"].map((t) => (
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
                { href: "/area/naha/", label: "那覇の庭業者おすすめ5選" },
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
                { href: "/niwa-mitsumori-mikata/", label: "庭の見積もりの見方" },
                { href: "/sentei-irai-junbi/", label: "剪定を依頼する前の準備" },
                { href: "/teire-raku-niwaki/", label: "手入れが楽な庭木" },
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
