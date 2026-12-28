import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

const SITE = "https://oniwa-no-mikata.com";
const PATH = "/area/takasaki/";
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
      "【2026年最新】高崎の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較｜お庭のミカタ",
  },
  description:
    "高崎で剪定・伐採・草刈りを依頼できる庭業者5社を比較。剪定110番（1本4,000円〜・税込）・草刈り110番（1平米163円〜・税込）などの料金と特徴、冬の乾いた強風への備え、風で葉が傷んだ木の見極め、立ち会えない日の作業後の確認方法、春と秋の点検日の決め方を解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title:
      "【2026年最新】高崎の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較",
    description:
      "高崎で剪定・伐採・草刈りを依頼できる庭業者5社を料金・特徴で比較します。冬の乾いた強風に「飛ぶ物・倒れる物・乾く株元」の三つで備える考え方、風で葉が傷んだ木を春まで経過観察する判断、平日に庭を確認できない家庭が作業後の確認項目を決めてから依頼する段取り、春と秋に点検日を決める方法も解説します。",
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
        から依頼者の近くのプロを手配する仕組みで、高崎市内の依頼でも近隣の加盟店が対応します。
        <Hl>剪定1本4,000円〜（税込）の明朗会計</Hl>
        で、現地調査・見積もりは無料。見積もり後の追加料金がない点と、
        <Hl>24時間365日の受付</Hl>
        で庭木1本から相談できる点が特徴です。帰宅の遅い平日の夜でも申し込みができ、風を受けやすい常緑樹の枝を透かす作業も1本から相談できます。請負賠償保険にも加入しています。
      </>
    ),
    recommend: [
      "風を受けやすい常緑樹の枝を透かしたい方",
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
        のが特徴です。強い風で傾いた木や、春になっても芽吹かず枯れが確定した木の整理もまとめて相談できます。24時間受付で、見積もりは無料です。
      </>
    ),
    recommend: [
      "強い風で傾いた木を早めに片付けたい方",
      "枯れが確定した木を根元から処分したい方",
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
        で、庭の雑草から空き地・駐車場の除草まで幅広く対応します。<Hl>面積で費用の見当がつく</Hl>
        ため、平日に庭を確認できない家庭でも、範囲を決めて定期的に依頼しやすいサービスです。刈った後の
        <Hl>防草シート施工や除草剤散布</Hl>
        や、定期メンテナンスプランも用意されています。
      </>
    ),
    recommend: [
      "平日に庭を確認できず、草が伸びやすい方",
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
        で剪定・消毒・施肥をまとめて任せられます。立ち会えない日の作業でも、作業後には
        <Hl>写真付きの作業報告書</Hl>
        を受け取れるため、帰宅後に仕上がりを確認する際の資料になります。見積もり・出張は無料です。
      </>
    ),
    recommend: [
      "立ち会えない作業の仕上がりを写真で確認したい方",
      "一年を通して庭の手入れを定額で任せたい方",
      "剪定・消毒・施肥をセットでまとめたい方",
      "依頼する時期を決めて、毎年同じ形で手入れを続けたい方",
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
      "年間管理プラン、見積もり・出張費無料、年間実績3万件・リピート率95%以上という実績値、料金表の目安単価は、2026年10月19日に公式サイトで確認しています。高崎市内の対応可否とプラン内容は見積もり時に確認してください。",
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
        され、予約前に業者とメッセージで相談できるため、立ち会えないことと作業後の連絡方法を事前に伝えたうえで予約することもできます。作業中の事故に備え、<Hl>店舗が加入する保険</Hl>を予約の前にご確認ください。
      </>
    ),
    recommend: [
      "口コミを見て自分で地域の業者を選びたい方",
      "料金を比較してから依頼したい方",
      "予約前にメッセージで立ち会いの有無と連絡方法を決めたい方",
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
    t: "① 風の当たり方と、立ち会えるかどうかを最初に伝える",
    b: "「剪定」「伐採」「草刈り」のどれを依頼したいのかに加えて、庭のどちら側から風が当たり、落ち葉や鉢がどこに寄るのかを写真で伝えてください。風上側のみ葉が傷んでいる木があれば、その様子も撮影しておくと相談がしやすくなります。平日に立ち会えない場合はその旨を事前に伝え、鍵や門の扱い、作業後の連絡方法まで見積もりの段階で決めておくと、当日の行き違いを防げます。",
  },
  {
    t: "② 処分費・出張費を含めた総額の見積もりを取る",
    b: "「1本◯◯円〜」「1平米◯◯円〜」という表示は最低価格で、実際は樹種・高さ・本数・面積・庭の状況で変わります。剪定枝や刈り草の処分費、出張費まで含めた総額を必ず作業前にご確認ください。剪定110番・伐採110番・smileガーデンはいずれも見積もり無料、くらしのマーケットは出店者ごとに料金が事前明示されるため、金額を見てから判断できます。",
  },
  {
    t: "③ 作業後に「何を・いつ・どうやって」確認するかを決めておく",
    b: "立ち会えない作業では、作業後に何を確認するかを決めておかないと、仕上がりへの不満や行き違いが残ります。見積書の本数と実際に手入れされた木を照合する、切り口や残した高さを確認する、枝葉や刈り草が残っていないかを確認する、隣地側や道路側に枝葉が落ちていないかを確認するといった確認項目と、気になった点をいつまでに誰へ連絡するかを事前に決めておいてください。なお、隣地との境界が明確でない場合は土地家屋調査士などの専門家、庭の照明や電源に関わる工事は電気工事士、塀や擁壁の補修は専門業者の範囲であり、庭業者に依頼できる作業とは分けて考える必要があります。",
  },
  {
    t: "④ 急ぎでない場合は複数社を比較する",
    b: "同じ庭でも、業者によって得意分野や料金体系は異なります。時間に余裕があれば2〜3社から見積もりを取り、総額・作業範囲・処分費の扱いを比較することをおすすめします。金額や説明に納得できない場合は、その場で契約せずにお断りいただくこともできます。",
  },
];

const faqs = [
  {
    q: "高崎で庭木1本のみの剪定でも依頼できますか？",
    a: "依頼できます。剪定110番は庭木1本からの依頼に対応しており、剪定1本4,000円〜（税込・出張費は地域により別途の場合あり）です。風を受けやすい常緑樹の枝を1本のみ透かしたいといった依頼もできます。樹種や高さによって手間が変わるため、最低価格ではなく出張費を含めた総額を見積もりでご確認ください。現地調査・見積もりは無料です。",
  },
  {
    q: "冬の強い風で鉢が倒れたり、落ち葉が吹きだまったりします。庭でできる備えはありますか？",
    a: "あります。備えは「飛ぶ物・倒れる物・乾く株元」の三つに分けて考えると整理しやすくなります。飛ぶ物については、軽い鉢やバケツ、空のプランターなどを風の当たらない場所にまとめるか、使わない物を処分します。倒れる物については、鉢を壁ぎわに寄せてまとめる、植えて間もない木には支柱を立てるといった対策が基本です。乾く株元については、地面を覆って乾燥を和らげます。落ち葉は風下の隅にたまるため、集まる場所を決めて掃除しやすくしておくと片付けの手間が減ります。",
  },
  {
    q: "冬の間に生垣の葉が茶色くなりました。枯れてしまったのでしょうか？",
    a: "乾いた寒風に当たると、常緑樹や生垣の葉が茶色くなったり縮れたりすることがありますが、葉が傷んでいても木が枯れているとは限りません。枝を少し曲げて弾力があるか、幹や枝の内側に生きた色が残っているかを確認し、春の芽吹きまで待ってから判断することをおすすめします。冬のうちに強く切ると、回復力を損なうことがあります。休眠との違いは、当サイトの庭木が枯れたかどうかの見分け方の記事にまとめています。",
  },
  {
    q: "平日は朝早く家を出て夜遅く帰るため、作業に立ち会えません。それでも依頼できますか？",
    a: "依頼できます。立ち会えない作業は珍しくなく、多くの業者が対応しています。大切なのは、鍵や門の扱いと作業後の連絡方法を見積もりの段階で決めておくことと、作業後の確認項目を事前に決めておくことです。本数・切り口・残した高さ・枝葉の残りや隣地側への落下などを確認し、気になる点は早めに連絡してください。smileガーデンは写真付きの作業報告書を提供しており、くらしのマーケットでは予約前のメッセージで連絡方法を決めてから依頼できます。",
  },
  {
    q: "週末しか庭を確認できず、気づくと木も草も伸びきっています。どのように依頼すればよいですか？",
    a: "春の芽吹き前後と秋の落葉前に「庭を点検する日」を決めておき、その日に確認した状態をもとに依頼内容を決めると、依頼の時期が安定します。点検日には、木の高さ、隣地や道路への張り出し、草の伸び、支柱の緩み、落ち葉の吹きだまりを確認します。草は草刈り110番の定期メンテナンスプラン、木はsmileガーデンの年間管理プランのように、回数と時期を決めて任せる方法もあります。当サイトの春と秋の庭仕事チェックリストの記事も参考にしてください。",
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

export default function AreaTakasakiPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "【2026年最新】高崎の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較",
    description:
      "高崎で剪定・伐採・草刈りを依頼できる庭業者5社を、料金・特徴で比較した記事です。",
    image: `${SITE}/images/kv-top.jpg`,
    datePublished: "2026-09-08T00:00:00+09:00",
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
      { "@type": "ListItem", position: 2, name: "高崎の庭業者おすすめ5選", item: `${SITE}${PATH}` },
    ],
  };

  const toc: { href: string; label: string; sub?: { href: string; label: string }[] }[] = [
    {
      href: "#takasaki5",
      label: "1｜高崎で依頼できるおすすめの庭業者5選",
      sub: [
        { href: "#hikaku", label: "高崎の庭業者の比較一覧" },
        ...companies.map((c) => ({ href: `#${c.slug}`, label: `${c.num}｜【${c.catch}】${c.name}` })),
      ],
    },
    { href: "#sec2", label: "2｜冬の乾いた強風には「飛ぶ物・倒れる物・乾く株元」の三つで備えます" },
    { href: "#sec3", label: "3｜風で葉が傷んだ木は、春の芽吹きまで経過を見てから判断します" },
    { href: "#sec4", label: "4｜平日に庭を確認できない家庭は「作業後の確認項目」を決めてから依頼します" },
    { href: "#sec5", label: "5｜春と秋に「庭を点検する日」を決めておくと、依頼の時期が安定します" },
    { href: "#erabikata", label: "6｜庭業者の選び方（4つの手順）" },
    { href: "#faq", label: "7｜高崎の庭業者でよくある質問" },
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
              <li className="text-[#33402f]">高崎の庭業者おすすめ5選</li>
            </ol>
          </nav>

          {/* h1・更新日・タグchips */}
          <header className="grid gap-4">
            <h1 className="text-2xl md:text-[32px] font-bold leading-normal tracking-wide text-[#33402f]">
              【2026年最新】高崎の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較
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
              {["高崎", "剪定", "伐採", "草刈り", "業者比較"].map((t) => (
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
                alt="高崎の剪定・伐採・草刈り業者の比較"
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
              高崎で庭業者を探すきっかけには、「冬になると落ち葉が庭に吹きだまる」「朝、プランターが倒れて土がこぼれていた」「通勤のため朝早く出て夜遅く帰るので、平日は庭を確認する余裕がない」など、山から吹き下ろす冬の乾いた強風や、鉄道や高速道路が集まる交通の要所としての生活様式が関わることがあります。
            </p>
            <p>
              本記事では、高崎市内から依頼できる主要な庭業者を、当サイト編集部が各社の紹介ページ作成時に調査した料金・サービス内容で比較しました。あわせて、冬の乾いた強風に飛ぶ物・倒れる物・乾く株元の三つで備える考え方、風で葉が傷んだ木を春まで経過観察する判断、平日に庭を確認できない家庭が作業後の確認項目を決めてから依頼する段取り、春と秋に点検日を決めて依頼の時期を安定させる方法など、高崎で依頼する際の確認事項もまとめています。業者選びの参考としてご活用ください。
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
          <H2 id="takasaki5" num="1">高崎で依頼できるおすすめの庭業者5選</H2>
          <p className="leading-loose mb-2 text-[#4a5443]">
            高崎市内から依頼できる主要な庭業者5社を紹介します。掲載している料金・サービス内容は、当サイト編集部が各社の紹介ページ作成時に公式サイト等を調査した掲載値です（2026年9月8日時点の掲載内容）。実際の総額は樹種・本数・庭の状況で変わるため、必ず作業前に見積もりで確認してください。なお、お庭マスター（現：お庭レスキュープロ）は、本ページではカード紹介に含めず、比較表のみに掲載しています。
          </p>

          <h3
            id="hikaku"
            className="scroll-mt-20 relative pb-3 mt-8 mb-5 border-b-4 border-[#EFF7EC] text-lg md:text-[22px] font-bold text-[#33402f]"
          >
            高崎の庭業者の比較一覧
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
            ※料金は当サイトの各社紹介ページ作成時に確認した掲載値（最低価格・相場の目安）です。2026年9月8日時点の掲載内容であり、樹種・本数・面積・庭の状況により総額は変動します。お庭マスターは加盟店方式のサービスのため、高崎での対応可否は公式サイト・見積もり時にご確認ください。最新の料金は各社公式サイト・見積もりでご確認ください。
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
          <H2 id="sec2" num="2">冬の乾いた強風には「飛ぶ物・倒れる物・乾く株元」の三つで備えます</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            高崎の冬は晴れて乾いた日が続き、山から吹き下ろす強い風がよく知られています。雪の心配は少ない地域ですが、<Hl>乾いた強風は、落ち葉やごみを吹きだまらせ、軽い鉢を倒し、株元の土を乾かします</Hl>。雪国の冬支度とは異なり、雪の重さではなく風と乾燥への備えが中心になる点が、この地域の庭の特徴です。備えは「飛ぶ物」「倒れる物」「乾く株元」の三つに分けて考えると、何から着手すればよいかが分かりやすくなります。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            飛ぶ物について最初に見直していただきたいのは、<Hl>庭に置いたままになっている軽い物</Hl>です。空のプランター、バケツ、ほうき、自転車のカバー、置き型のガーデンライトなどは、風で動いて隣地や道路へ出てしまうことがあります。使っていない鉢やプランターが増えている場合は、この機会に減らしておくと強風時の不安が一つ減ります。手放し方は<Link href="/uekibachi-planter-shobun/" className="text-[#2D7F3E] underline">植木鉢・プランターの処分の考え方</Link>を、置き型の照明の扱いは<Link href="/garden-light-chui/" className="text-[#2D7F3E] underline">ガーデンライトと配線の注意点</Link>を参考にしてください。落ち葉は風下の隅に吹きだまるため、<Hl>集まる場所を決めて、そこを掃除しやすくしておく</Hl>と片付けの手間が減ります。集め方と処分は<Link href="/ochiba-taisaku/" className="text-[#2D7F3E] underline">落ち葉対策と掃除の基本</Link>にまとめています。自転車置き場の周囲に落ち葉がたまりやすい家は<Link href="/jitensha-okiba-dosen/" className="text-[#2D7F3E] underline">自転車置き場と庭の動線</Link>も参考になります。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            倒れる物の代表は鉢植えと、植えて間もない木です。鉢は風の当たらない壁ぎわに寄せてまとめると倒れにくくなり、大きな鉢は地植えにする選択肢もあります。手順は<Link href="/hachiue-jiue-uekae/" className="text-[#2D7F3E] underline">鉢植えから地植えへの植え替え</Link>をご覧ください。植えて間もない木は根が張るまで風で揺すられやすく、<Hl>支柱を立てて根元を安定させる</Hl>のが基本です。立て方と外す時期は<Link href="/niwaki-shichu/" className="text-[#2D7F3E] underline">庭木の支柱の立て方の基本</Link>にまとめています。冬でも葉の多い常緑樹は風を受けやすいため、枝を透かして風を通す剪定が備えになります。剪定110番は庭木1本から依頼でき、剪定1本4,000円〜（税込・出張費は地域により別途の場合あり）の掲載料金で、現地調査・見積もりは無料です。乾く株元については、地面を覆って乾燥を和らげるのが基本です。年末に向けた庭の整え方は<Link href="/nenmatsu-niwa-shitaku/" className="text-[#2D7F3E] underline">正月前の庭の整え方</Link>を参考にしてください。
          </p>

          {/* 3 */}
          <H2 id="sec3" num="3">風で葉が傷んだ木は、春の芽吹きまで経過を見てから判断します</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            乾いた寒風に当たり続けると、常緑樹や生垣の葉が茶色くなったり、縮れたり、風上側だけ葉が落ちたりすることがあります。見た目には枯れたように見えますが、<Hl>葉が傷んでいることと、木が枯れていることは別</Hl>です。冬の間は木が休眠している時期でもあり、葉の傷みのみで判断して切ったり抜いたりすると、春に芽吹くはずだった木を失うことになります。休眠との違いや見分けの手順は<Link href="/niwaki-kareta/" className="text-[#2D7F3E] underline">庭木が枯れたかどうかの見分け方</Link>にまとめています。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            見分けの基本は、<Hl>枝を少し曲げて弾力があるか、枝の内側に生きた色が残っているか</Hl>を確認することです。傷んだ葉は春になると新しい葉に入れ替わることが多く、強い切り戻しは芽吹きを確認してからでも遅くありません。切る時期の考え方は<Link href="/sentei-jiki/" className="text-[#2D7F3E] underline">剪定時期の基礎知識</Link>をご覧ください。乾いた風が続く冬は、雨が少ない分土が乾きやすく、冬でも水やりが必要になる場面があります。季節ごとの考え方は<Link href="/niwaki-mizuyari/" className="text-[#2D7F3E] underline">庭木の水やりの基本</Link>にまとめています。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            生垣は風上側が傷みやすく、<Hl>片側のみ薄くなった生垣は、春の刈り込みで形を整え直す</Hl>ことで回復を待つのが基本です。手順と時期は<Link href="/ikegaki-karikomi/" className="text-[#2D7F3E] underline">生垣の刈り込みの基礎知識</Link>を参考にしてください。風よけの役割を持たせている生垣や目隠しの木の傷みが繰り返される場合は、風に強い木への植え替えや、フェンスとの組み合わせを検討することをおすすめします。判断の目安は<Link href="/ikegaki-fence-hikaku/" className="text-[#2D7F3E] underline">生垣とフェンスの違いと選び方</Link>と<Link href="/mekakushi-niwaki/" className="text-[#2D7F3E] underline">目隠しになる庭木の選び方</Link>にまとめています。春になっても芽吹かず枯れが確定した木や、風で傾いた木は、伐採110番のように伐採後の木材処分まで一括対応を掲げるサービスに、現地調査を受けたうえで相談することをおすすめします。
          </p>

          {/* 4 */}
          <H2 id="sec4" num="4">平日に庭を確認できない家庭は「作業後の確認項目」を決めてから依頼します</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            高崎は新幹線や在来線、高速道路が集まる交通の要所であり、市外へ通勤する方も多いまちです。朝早く家を出て夜遅く帰る平日には、庭業者の作業に立ち会えないことがよくあります。立ち会えないこと自体は珍しくなく、多くの業者が対応していますが、<Hl>作業後に何を確認するかを決めておかないと、仕上がりへの不満や行き違いがそのまま残ります</Hl>。依頼前に、作業後の確認項目と、気になった点をいつまでに誰へ伝えるかを決めておくことが重要です。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            作業後に確認していただきたい項目は、次のとおりです。<Hl>見積書に記載された本数と、実際に手入れされた木が合っているか。切り口や残した高さが、依頼したとおりか。枝葉や刈り草が庭に残っていないか。処分まで依頼した場合は、持ち帰られているか。隣地側や道路側に落ちた枝葉がないか。塀・壁・車に傷がついていないか。</Hl>これらは、依頼前に庭の写真を撮っておくと、帰宅後に見比べるだけで確認できます。依頼前の写真の撮り方と希望の伝え方は<Link href="/sentei-irai-junbi/" className="text-[#2D7F3E] underline">庭木の剪定を依頼する前の準備</Link>、見積書のどこを見るかは<Link href="/niwa-mitsumori-mikata/" className="text-[#2D7F3E] underline">剪定・伐採の見積もりの見方</Link>にまとめています。隣地側に落ちた枝葉の扱いは<Link href="/eda-ekkyo/" className="text-[#2D7F3E] underline">隣家への枝の越境と対処の基本</Link>も参考になります。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            確認して気になる点があった場合は、<Hl>速やかに写真を添えて連絡する</Hl>のが基本です。日がたつほど、作業によるものか後から生じたものかが分かりにくくなります。smileガーデンは写真付きの作業報告書を提供しており、帰宅後に報告書と庭を見比べて確認できます。くらしのマーケットでは、予約前のメッセージで立ち会えないことと作業後の連絡方法を決めてから依頼できます。剪定110番は見積もり後の追加料金がない仕組みで、24時間365日の受付のため、帰宅の遅い平日の夜でも申し込みや相談ができます。処分まで含めて依頼する場合の考え方は<Link href="/senteieda-shobun/" className="text-[#2D7F3E] underline">剪定枝・刈り草の処分方法</Link>を、複数社に同じ条件で見積もりを依頼する方法は<Link href="/aimitsumori-torikata/" className="text-[#2D7F3E] underline">庭工事の相見積もりの取り方</Link>をご覧ください。
          </p>

          {/* 5 */}
          <H2 id="sec5" num="5">春と秋に「庭を点検する日」を決めておくと、依頼の時期が安定します</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            週末しか庭を確認できない家庭では、気づいた時には木も草も伸びきっており、急いで依頼することになりがちです。急いで依頼すると業者の繁忙期と重なって日程が取りにくく、費用の比較もできません。おすすめするのは、<Hl>春の芽吹き前後と秋の落葉前に「庭を点検する日」を決めておき、その日に確認した状態をもとに依頼内容を決める</Hl>方法です。確認すべき項目は季節ごとにまとまっており、<Link href="/haru-niwa-checklist/" className="text-[#2D7F3E] underline">春の庭仕事チェックリスト</Link>と<Link href="/aki-niwa-checklist/" className="text-[#2D7F3E] underline">秋の庭仕事チェックリスト</Link>を手元に置いておくと、短い時間でも見落としが減ります。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            点検日に確認していただきたいのは、<Hl>木の高さ、隣地や道路への張り出し、草の伸び、支柱の緩み、落ち葉の吹きだまり</Hl>です。春は冬の風で傷んだ木や緩んだ支柱を確認し、伸びる前に整える剪定を依頼する時期を決めます。秋は落葉前に、風で飛ばされやすい落ち葉を減らす剪定や、冬の風に備えた鉢や支柱の見直しを依頼します。一年の作業の並べ方は<Link href="/niwa-soji-nenkan/" className="text-[#2D7F3E] underline">庭掃除・庭仕事の年間スケジュール</Link>、木ごとの切る時期は<Link href="/sentei-jiki/" className="text-[#2D7F3E] underline">剪定時期の基礎知識</Link>にまとめています。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            毎年同じ形で手入れを続ける場合は、<Hl>回数と時期を決めて任せる定期の仕組み</Hl>が適しています。草は草刈り110番のように1平米163円〜（税込）の掲載料金で範囲を決めて依頼でき、定期メンテナンスプランも用意されています。木はsmileガーデンの定額制の年間管理プランのように、剪定・消毒・施肥をまとめて時期を決めて任せる方法があり、立ち会えない日の作業でも写真付きの作業報告書で仕上がりを確認できます。毎年の落ち葉が負担なら、木を入れ替える機会に<Link href="/ochiba-sukunai-niwaki/" className="text-[#2D7F3E] underline">落ち葉が少ない庭木の選び方</Link>を、草取りの手間そのものを減らすなら<Link href="/groundcover-erabikata/" className="text-[#2D7F3E] underline">グランドカバープランツの選び方</Link>を参考にしてください。
          </p>

          {/* 地域固有の公式情報（2026-11-01 確認） */}
          <section id="chiiki-koyu" className="scroll-mt-20 mt-14 mb-10 rounded-2xl border border-[#bfe0b8] bg-[#f1f9ee] p-5 md:p-6">
            <h2 className="text-lg md:text-xl font-bold text-[#33402f] mb-4 leading-snug">高崎市の保存樹木・保存生垣（市の公式情報）</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-[#4a5443] mb-4">
              <li className="leading-loose">高崎市緑化条例により、幹周り1.5m以上・高さ15m以上の樹木、500平方メートル以上の樹林、延長30m以上の生け垣などが指定の対象です。</li>
              <li className="leading-loose">補助は保存樹木が1本（1株）につき年額3,000円、保存樹林が100平方メートルにつき年額700円、保存生垣が片側10平方メートルにつき年額500円です。</li>
              <li className="leading-loose">令和8年4月1日現在、樹木246本、樹林6箇所、生垣72箇所が指定されています。</li>
            </ul>
            <p className="text-xs md:text-sm leading-relaxed text-[#6b7563] mb-3">
              出典：<a href="https://www.city.takasaki.gunma.jp/page/6320.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">高崎市「保存樹木」</a>（2026年11月1日確認）
            </p>
            <p className="text-sm md:text-base font-bold">
              <Link href="/area/takasaki/hozon-jumoku/" className="text-[#2D7F3E] underline">
                高崎市の保存樹木・保存生垣を詳しく見る
              </Link>
            </p>
          </section>

          {/* 地域固有の公式情報（2026-11-06 確認） */}
          <section id="chiiki-koyu-senteieda" className="scroll-mt-20 mt-14 mb-10 rounded-2xl border border-[#bfe0b8] bg-[#f1f9ee] p-5 md:p-6">
            <h2 className="text-lg md:text-xl font-bold text-[#33402f] mb-4 leading-snug">高崎市の剪定枝の出し方（市の公式情報）</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-[#4a5443] mb-4">
              <li className="leading-loose">せん定枝は直径3センチメートル・長さ60センチメートルまでにそろえ、1束の直径30センチメートル程度にひもで束ねて燃やせるごみに出します。</li>
              <li className="leading-loose">小枝・落葉・草は土を払って乾燥させます。燃やせるごみは1回3袋までです。</li>
              <li className="leading-loose">量が多い場合は各クリーンセンターへ直接搬入します。剪定枝の野焼きは禁止です。</li>
            </ul>
            <p className="text-xs md:text-sm leading-relaxed text-[#6b7563] mb-3">
              出典：<a href="https://www.city.takasaki.gunma.jp/page/5818.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">燃やせるごみ（可燃ごみ）の出し方 - 高崎市公式ホームページ（一般廃棄物対策課）</a>、<a href="https://www.city.takasaki.gunma.jp/page/2114.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">屋外での燃焼行為（野焼き等）はやめましょう - 高崎市公式ホームページ（環境政策課）</a>（2026年11月6日確認）
            </p>
            <p className="text-sm md:text-base font-bold">
              <Link href="/area/takasaki/senteieda/" className="text-[#2D7F3E] underline">
                高崎市の剪定枝の出し方を詳しく見る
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
          <H2 id="faq" num="7">高崎の庭業者でよくある質問</H2>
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
            高崎で剪定・伐採・草刈りを依頼できる主要な庭業者を比較しました。風を受けやすい常緑樹の枝を1本単位で透かしたい場合は樹種別の目安がある剪定110番、風で傾いた木や枯れが確定した木を整理したい場合は処分まで一括対応の伐採110番、平日に確認できず伸びやすい草を範囲を決めて定期的に片付けたい場合は面積単価が分かりやすい草刈り110番、立ち会えない作業の仕上がりを写真付きの報告書で確認したい場合はsmileガーデン、立ち会いの有無と連絡方法を事前に決めて口コミと料金を比較したい場合はくらしのマーケットというように、目的によって適したサービスは異なります。大手企業のサービスを希望する方は、ダスキンも選択肢となります。
          </p>
          <p className="leading-loose mb-8 text-[#4a5443]">
            乾いた冬の風と、通勤で家を空ける時間の長さが特徴の高崎の庭では、飛ぶ物・倒れる物・乾く株元の三つで冬に備えること、風で葉が傷んだ木は春の芽吹きまで経過を見てから判断すること、立ち会えない作業は作業後の確認項目を決めてから依頼すること、春と秋に点検日を決めて依頼の時期を安定させること、境界や電気や塀に関わる作業は専門家に相談すること、そして処分費・出張費を含めた総額を作業前に確認することが、共通して押さえておくべき点です。本記事の比較を参考に、庭の状況に合った業者をお選びください。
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
              {["高崎", "剪定", "伐採", "草刈り", "業者比較", "エリア別"].map((t) => (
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
                { href: "/agents/smile-garden/", label: "smileガーデンの料金・対応" },
                { href: "/niwaki-kareta/", label: "庭木が枯れたかどうかの見分け方" },
                { href: "/sentei-irai-junbi/", label: "庭木の剪定を依頼する前の準備" },
                { href: "/haru-niwa-checklist/", label: "春の庭仕事チェックリスト" },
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
