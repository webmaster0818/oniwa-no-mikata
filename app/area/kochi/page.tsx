import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

const SITE = "https://oniwa-no-mikata.com";
const PATH = "/area/kochi/";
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
      "【2026年最新】高知の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較｜お庭のミカタ",
  },
  description:
    "高知で剪定・伐採・草刈りを依頼できる庭業者を比較します。剪定110番・伐採110番・草刈り110番・smileガーデン・くらしのマーケットの料金と特徴、台風や大雨のあとの庭の点検順序、危険な木を優先する手配の考え方を編集部が中立の立場で解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title:
      "【2026年最新】高知の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較",
    description:
      "高知で剪定・伐採・草刈りを依頼できる庭業者5社を料金・特徴で比較します。大雨・強風のあとの庭の点検順序、倒れかけた木や引っかかった枝に触れてはならない理由、水に浸かった庭の土と根の確認方法、依頼が集中する時期の依頼方法と記録の残し方についても解説します。",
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
        から依頼者の近くのプロを手配する仕組みで、高知市内の依頼でも近隣の加盟店が対応します。
        <Hl>剪定1本4,000円〜（税込）の明朗会計</Hl>
        で、現地調査・見積もりは無料。<Hl>24時間365日の受付</Hl>
        のため、荒天のあとに気になる枝を見つけた時点ですぐに相談できる点も、備えとして役立ちます。請負賠償保険にも加入しています。
      </>
    ),
    recommend: [
      "折れ残った枝など、気になる1本だけを依頼したい方",
      "荒天のあと、時間帯を問わずまず相談しておきたい方",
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
      "当サイトの各社紹介ページ作成時の調査で、剪定1本4,000円〜（税込）・出張費は地域により別途の場合あり・24時間365日受付・請負賠償保険加入を確認しています。24時間受付は「受付の時間帯」であり、作業日程がすぐに取れることを保証するものではありません。加盟店紹介型のため、対応品質は実際に作業する加盟店により差が出ることがあります。正確な金額は無料の現地調査・見積もりで確定します。",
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
        のが特徴です。強風で傾いた木や、根元がぐらついたまま残っている木のように、ご自身では対処できない状態の木の整理を相談できます。24時間受付で、見積もりは無料です。
      </>
    ),
    recommend: [
      "傾いた木・根元がぐらつく木の処理を任せたい方",
      "倒れかけて隣地や道路側に迫っている木がある方",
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
      "伐採・抜根・特殊伐採・木材処分に対応し、見積もり無料・24時間受付であることを当サイトの各社紹介ページ作成時に確認しています。料金は木の高さ・幹の太さ・作業の難しさをもとに見積もりで決まると公式サイトにあるため（2026年11月4日確認）、作業前に必ず総額の見積もりを確認してください。倒木が電線・道路・隣地に関わる場合は、まず該当する管理者や自治体への連絡が先になることがあります。",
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
        もあわせて依頼でき、雨の多い時期に一気に伸びた草を、
        <Hl>定期メンテナンスプラン</Hl>
        で伸びきる前に抑える使い方にも適しています。
      </>
    ),
    recommend: [
      "雨のあとに一気に伸びた草をまとめて片付けたい方",
      "庭や空き地の雑草を低価格で処理したい方",
      "草刈りとあわせて防草シートの相談をしたい方",
      "定期契約で草刈りの手間をなくしたい方",
    ],
    table: [
      { k: "草刈り", v: "1平米あたり163円〜（税込）", note: "面積・草の状態で変動" },
      { k: "防草シート施工・除草剤散布", v: "別途対応", note: "草刈り後の防草対策" },
      { k: "定期メンテナンスプラン", v: "あり", note: "プランにより設定" },
      { k: "受付時間", v: "公式サイトでは確認できず", note: "依頼時にご確認ください" },
    ],
    memo:
      "1平米163円〜（税込）の料金と防草シート施工・除草剤散布・定期メンテナンスプランの提供を当サイトの各社紹介ページ作成時に確認しています。泥をかぶった草地は刈り取りの手間が変わることがあるため、状況を伝えたうえで見積もりを取ってください。",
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
        で剪定・消毒・施肥をセットで任せられます。荒天のたびに急いで手配するのではなく、庭を定期的に点検してもらえる状態を整えておきたい場合に適しています。作業後には
        <Hl>写真付きの作業報告書</Hl>
        が受け取れるため、庭の状態の変化を記録として残せます。見積もり・出張は無料です。
      </>
    ),
    recommend: [
      "庭を定期的に専門家に点検してもらいたい方",
      "一年を通して庭の手入れを定額で任せたい方",
      "剪定・消毒・施肥をセットでまとめたい方",
      "作業ごとの記録を報告書で残しておきたい方",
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
      "年間管理プラン、見積もり・出張費無料、年間実績3万件・リピート率95%以上という実績値、料金表の目安単価は、2026年10月19日に公式サイトで確認しています。高知市内の対応可否とプラン内容は見積もり時に確認してください。",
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
        され、予約前に業者とメッセージで相談できるため、荒れた庭の状況を写真で送って、対応できる内容か、いつ頃訪問できるかを確認してから予約できます。作業中の事故に備え、<Hl>店舗が加入する保険</Hl>を予約の前にご確認ください。
      </>
    ),
    recommend: [
      "庭の状況を写真で送って対応可否を確認したい方",
      "口コミを見て自分で地域の業者を選びたい方",
      "予約前に日程の目安をメッセージで確認したい方",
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
    t: "① 危険の度合いで順番を付けてから相談する",
    b: "荒天のあとの庭は、直したい場所がいくつも同時に出てきます。すべてを一度に依頼しようとすると見積もりも日程も膨らむため、「人や車が通る場所に迫っているもの」「建物や塀に触れているもの」「見た目が気になるだけのもの」の三段階に分けて、上から順に相談してください。業者にも順番を伝えておくと、限られた日程の中で危険な作業を先に組んでもらいやすくなります。",
  },
  {
    t: "② 処分費・出張費を含めた総額の見積もりを取る",
    b: "「1本◯◯円〜」という表示は最低価格で、実際は樹種・高さ・本数・庭の状況で変わります。荒天後は折れた枝や倒れた木の量が読みにくく、処分の費用が総額を左右しやすいため、処分費・出張費・運び出しの扱いまで含めた総額を必ず作業前に確認してください。剪定110番・伐採110番・smileガーデンはいずれも見積もり無料、くらしのマーケットは出店者ごとに料金が事前明示されます。",
  },
  {
    t: "③ 被害の状況は「手を付ける前」に写真で残す",
    b: "片付けを始める前に、庭の状態を複数の角度から撮影してください。折れた枝がどこにどう掛かっていたか、木がどちら向きに傾いたかが分かる写真は、業者への説明を円滑にするだけでなく、保険の相談や隣地との話し合いが必要になったときの材料にもなります。日付の分かる形で保存し、作業後の写真もあわせて残しておくと、状態の変化を後から説明しやすくなります。",
  },
  {
    t: "④ 急ぎでない場合は複数社を比較する",
    b: "同じ庭でも、業者によって得意分野や料金体系は異なります。時間に余裕があれば2〜3社から見積もりを取り、総額・作業範囲・処分費の扱いを比較することをおすすめします。ただし、倒れかけた木のように放置が危険な作業は比較よりも早さを優先すべき場面もあります。金額や説明に納得できない場合は、その場で契約せずにお断りいただくこともできます。",
  },
];

const faqs = [
  {
    q: "台風や大雨のあと、庭はどこから点検すればよいですか？",
    a: "まず、人や車の通る場所に迫っているものから見てください。道路や隣地の側に傾いた木、電線や屋根に触れている枝、いつ落ちてもおかしくない折れ枝が最優先です。次に、建物・塀・カーポートに当たっているものを確認し、最後に景観として気になる部分を見ます。地面がぬかるんでいる間は足元が不安定なため、木の下へは入らず、離れた場所から確認してください。",
  },
  {
    q: "折れた枝が木に引っかかったままです。自分で下ろしてもよいですか？",
    a: "引っかかったままの枝は、いつどの向きに落ちるか予測できないため、ご自身で下ろすことは避けてください。特に、はしごや脚立の上での作業は危険です。伐採110番は大木・高木・危険木の特殊伐採に対応しており、見積もりは無料のため、まず状況を伝えて相談してください。業者が来るまでは、枝の下に人が立ち入らないようにしておくことが当面の対処になります。",
  },
  {
    q: "庭が水に浸かりました。木や植栽はすぐに手入れした方がよいですか？",
    a: "水が引いた直後は土が緩んでおり、根も傷んでいる可能性があるため、踏み固めたり強く切り込んだりすることは避けてください。まず幹の傾き、根元の浮き上がり、幹や枝の裂けといった構造上の異常を確認し、葉の変色などはしばらく様子を見ることをおすすめします。庭の水はけ自体に問題があると同じことを繰り返すため、落ち着いたら排水の見直しも検討してください。考え方は当サイトの庭の水はけの解説記事でまとめています。",
  },
  {
    q: "荒天のあとは業者に依頼しにくいと聞きます。どのように依頼すればよいですか？",
    a: "被害の直後は依頼が集中し、日程が先になることがあります。連絡の際は、危険な状態かどうかを最初に伝えてください。また、複数の作業を1回の訪問にまとめると、出張の回数が減り費用も抑えやすくなります。剪定110番は24時間受付のため、時間帯を問わず相談できます。",
  },
  {
    q: "倒れた木や折れた枝が大量に出ました。処分まで依頼できますか？",
    a: "処分まで対応する業者が一般的で、伐採110番は伐採後の木材処分まで一括対応を掲げています。ただし量が多いと処分費が総額に大きく影響するため、見積もりの段階で処分費が含まれているかを必ずご確認ください。自分で家庭ごみとして出す場合は、お住まいの市区町村のルール（長さ・束ね方・量の制限など）の確認が必要で、被害が広範囲に及んだ際は自治体が特別な受け入れ方法を案内することもあります。",
  },
  {
    q: "同じ被害を繰り返さないために、庭でできる備えはありますか？",
    a: "風で枝が折れやすい木は、枝を透かして風の抜ける樹形にしておくと負担が減ります。また、高くなりすぎた木ほど倒れたときの被害が大きくなるため、手の届く高さに保つ管理へ切り替えることが有効です。支柱の緩みや根元のぐらつきは平時のうちに点検し、必要に応じて業者に確認を依頼してください。備えの具体的な内容は当サイトの台風と庭木の対策の解説記事、支柱の考え方は庭木の支柱の解説記事でまとめています。",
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

export default function AreaKochiPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "【2026年最新】高知の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較",
    description:
      "高知で剪定・伐採・草刈りを依頼できる庭業者5社を、料金・特徴で比較した記事です。",
    image: `${SITE}/images/kv-top.jpg`,
    datePublished: "2026-08-19T00:00:00+09:00",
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
      { "@type": "ListItem", position: 2, name: "高知の庭業者おすすめ5選", item: `${SITE}${PATH}` },
    ],
  };

  const toc: { href: string; label: string; sub?: { href: string; label: string }[] }[] = [
    {
      href: "#kochi5",
      label: "1｜高知で依頼できるおすすめの庭業者5選",
      sub: [
        { href: "#hikaku", label: "高知の庭業者の比較一覧" },
        ...companies.map((c) => ({ href: `#${c.slug}`, label: `${c.num}｜【${c.catch}】${c.name}` })),
      ],
    },
    { href: "#tenken-junban", label: "2｜大雨・強風のあとは「危険なもの」から順に片付けます" },
    { href: "#sawaranai", label: "3｜倒れかけた木・引っかかった枝にはご自身で触れないでください" },
    { href: "#tsuchi-ne", label: "4｜水に浸かった庭は「土と根」の状態を確認してから手を入れます" },
    { href: "#kiroku", label: "5｜依頼が集中する時期の依頼方法と記録の残し方" },
    { href: "#erabikata", label: "6｜庭業者の選び方（4つの手順）" },
    { href: "#faq", label: "7｜高知の庭業者に関するよくある質問" },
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
              <li className="text-[#33402f]">高知の庭業者おすすめ5選</li>
            </ol>
          </nav>

          {/* h1・更新日・タグchips */}
          <header className="grid gap-4">
            <h1 className="text-2xl md:text-[32px] font-bold leading-normal tracking-wide text-[#33402f]">
              【2026年最新】高知の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較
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
              {["高知", "剪定", "伐採", "草刈り", "業者比較"].map((t) => (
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
                alt="高知の剪定・伐採・草刈り業者の比較"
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
              高知で庭業者を探す際のご相談には、荒天のあとの庭をどう立て直すかという悩みが多く見られます。たとえば「風が過ぎたあとの庭を見たら、どこから手を付ければいいのか分からない」「折れた枝が木に引っかかったままで、下を通るのが怖い」といったご相談です。事前の備えについては情報に触れる機会がある一方で、被害が出たあとの対応についてまとまった情報は少なく、急いで作業をして危険な目にあう方も少なくありません。
            </p>
            <p>
              本記事では、高知市内から依頼できる主要な庭業者を、当サイト編集部が各社紹介ページの作成時に調査した料金・サービス内容で比較しました。あわせて、「危険なものから順に片付ける点検の順序」「ご自身で触れてはならない木と枝の見分け方」「水に浸かった庭の土と根の確認方法」「依頼が集中する時期の依頼方法と記録の残し方」など、被害が出たあとの対応を中心にまとめています。業者選びの参考としてご活用ください。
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
          <H2 id="kochi5" num="1">高知で依頼できるおすすめの庭業者5選</H2>
          <p className="leading-loose mb-2 text-[#4a5443]">
            高知市内から依頼できる主要な庭業者5社を紹介します。掲載している料金・サービス内容は、当サイト編集部が各社の紹介ページ作成時に公式サイト等を調査した掲載値です（2026年8月19日時点の掲載内容）。実際の総額は樹種・本数・庭の状況で変わるため、必ず作業前に見積もりで確認してください。なお、お庭マスター（現：お庭レスキュープロ）は、本ページではカード紹介に含めず、比較表のみに掲載しています。
          </p>

          <h3
            id="hikaku"
            className="scroll-mt-20 relative pb-3 mt-8 mb-5 border-b-4 border-[#EFF7EC] text-lg md:text-[22px] font-bold text-[#33402f]"
          >
            高知の庭業者の比較一覧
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
            ※料金は当サイトの各社紹介ページ作成時に確認した掲載値（最低価格・相場の目安）です。2026年8月19日時点の掲載内容であり、樹種・本数・面積・庭の状況により総額は変動します。お庭マスターは加盟店方式のサービスのため、高知での対応可否は公式サイト・見積もり時にご確認ください。最新の料金は各社公式サイト・見積もりでご確認ください。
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

          {/* 2｜点検の順番 */}
          <H2 id="tenken-junban" num="2">大雨・強風のあとは「危険なもの」から順に片付けます</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            荒天が過ぎたあとの庭は、散らかった葉、折れた枝、倒れた鉢、傾いた木と、直したい場所が一度に目に入ります。このとき重要なのは、目についた順ではなく<Hl>危険の度合いで順番を付ける</Hl>ことです。最も優先すべきは、人や車が通る場所に迫っているものです。次に、建物・塀・カーポートなど、放置すると被害が広がるものを対処します。落ち葉の掃除や見た目の乱れは、最後で構いません。順番を先に決めておくと、限られた時間と予算を危険の大きいところに集中させられます。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            点検の際も安全を最優先してください。地面がぬかるんでいる間は足元が滑りやすく、見上げながら歩くとバランスを崩しやすくなります。<Hl>木の真下に入らず、離れた位置から全体を確認する</Hl>ようにしてください。幹の傾き、根元の土の浮き上がり、幹や太い枝の裂けは、その場で対処せず写真に記録して業者に伝える対象です。木が弱っているのか一時的な傷みなのかの見極めは
            <Link href="/niwaki-kareta/" className="text-[#2D7F3E] underline">枯れたように見える庭木の解説記事</Link>
            が参考になります。
          </p>

          {/* 3｜触らない */}
          <H2 id="sawaranai" num="3">倒れかけた木・引っかかった枝にはご自身で触れないでください</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            荒天後の庭仕事で最も事故が起きやすいのは、<Hl>宙に浮いたまま止まっている枝と、傾いたまま倒れきっていない木</Hl>です。どちらも力の掛かり方が不安定で、少し触れただけで一気に落ちたり倒れたりします。特に、はしごや脚立に登った状態では落下してくるものを避けられません。「あと少しで下ろせそう」に見える枝ほど危険と考え、近づかずに業者に任せてください。高い場所の作業がなぜ危険なのかは
            <Link href="/takagi-sentei-kiken/" className="text-[#2D7F3E] underline">高木剪定の危険性の解説記事</Link>
            でまとめています。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            業者が来るまでの間は、<Hl>その下に人が入らないようにする</Hl>ことが最善の対処です。自転車や物を置かない、洗濯物を干さない、子どもやペットを近づけないといった対応を家族で共有しておいてください。木が隣地や道路の側へ倒れかけている場合は、状況によって隣家や道路の管理者への連絡が先になることもあります。伐採110番は大木・高木・危険木の特殊伐採に対応し、見積もりは無料のため、まず状況を伝えて相談することをおすすめします。倒れた木を片付けたあとの切り株の扱いは
            <Link href="/kirikabu-hochi/" className="text-[#2D7F3E] underline">切り株の放置リスクの解説記事</Link>
            を参考にしてください。
          </p>

          {/* 4｜土と根 */}
          <H2 id="tsuchi-ne" num="4">水に浸かった庭は「土と根」の状態を確認してから手を入れます</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            庭が水に浸かったあとは、見えている葉や花より先に<Hl>足元の土と根の状態</Hl>を気にかけてください。水を含んだ土は緩んでおり、そこを何度も踏むと固く締まって根が呼吸しづらい状態になります。水が引いた直後は必要以上に歩き回らず、片付けも通り道を決めて行うことが基本です。木が傾いていたり根元の土が盛り上がっていたりする場合は、根が持ち上がっている可能性があるため、ご自身で押し戻そうとせず、業者に確認を依頼してください。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            この時期は<Hl>強い剪定を避けることをおすすめします</Hl>。根が傷んでいるところに大きく枝を落とすと、木の回復にさらに負担がかかります。折れた枝や裂けた部分の手当てなど必要な処置に絞り、樹形を整える作業は木が回復してから行ってください。同じ場所が繰り返し水に浸かる場合は、庭の排水そのものの見直しを検討してください（
            <Link href="/niwa-mizuhake/" className="text-[#2D7F3E] underline">庭の水はけの解説記事</Link>
            へ）。湿った時期に増える病害虫のサインは
            <Link href="/niwaki-byogaichu/" className="text-[#2D7F3E] underline">庭木の病害虫の解説記事</Link>
            でまとめています。
          </p>

          {/* 5｜記録と頼み方 */}
          <H2 id="kiroku" num="5">依頼が集中する時期の依頼方法と記録の残し方</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            広い範囲で被害が出たあとは、どの業者にも依頼が集まり、日程がすぐには取れないことがあります。このとき有効なのが、<Hl>連絡の最初に「危険な状態かどうか」を伝える</Hl>ことです。「枝が散らかっている」と「傾いた木が道路側に迫っている」では、業者が組む順番はまったく変わります。あわせて、庭の中の作業をできるだけ<Hl>1回の訪問にまとめる</Hl>と、出張の回数が減って費用も抑えやすくなります。剪定110番は24時間365日受付のため、気づいた時間帯にかかわらず相談できます。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            もう一つ重要なのが記録です。<Hl>片付けに手を付ける前に、被害の状態を複数の角度から撮影しておく</Hl>と、業者への説明が円滑になるだけでなく、保険の相談や隣地との話し合いが必要になったときの材料にもなります。作業後の写真もあわせて残しておいてください。写真付きの作業報告書が受け取れるサービスを定期で使っていれば、平時から庭の状態が記録として積み上がっていきます。日ごろの点検を習慣にする考え方は
            <Link href="/aki-niwa-checklist/" className="text-[#2D7F3E] underline">秋の庭のチェックリストの解説記事</Link>
            、見積もりの読み方は
            <Link href="/niwa-mitsumori-mikata/" className="text-[#2D7F3E] underline">庭の見積もりの見方の解説記事</Link>
            が参考になります。
          </p>

          {/* 地域固有の公式情報（2026-12-10 確認） */}
          <section id="chiiki-sentei" className="scroll-mt-20 mt-14 mb-10 rounded-2xl border border-[#bfe0b8] bg-[#f1f9ee] p-5 md:p-6">
            <h2 className="text-lg md:text-xl font-bold text-[#33402f] mb-4 leading-snug">高知市で庭木の枝や草を出すとき（市の公式情報）</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-[#4a5443] mb-4">
              <li className="leading-loose">高知市では、庭のごみは可燃ごみとして可燃ごみステーションに出します（収集は地域により月・木曜または火・金曜）。</li>
              <li className="leading-loose">市の家庭ごみ辞典では、少量の庭木や枝は80cm程度に切って束にするか袋に詰めて可燃ごみ、草は土をのけて袋に入れるか束にして可燃ごみ、落ち葉も可燃ごみとされています。</li>
              <li className="leading-loose">袋に入らない大きさや量の剪定ごみ、大きい木・丸太（直径10cm以下にして80cm程度に切る）は可燃粗大ごみで、資源物・不燃ごみステーションへ出す区分です。多量の場合は何回かに分けて出すよう案内されています。</li>
              <li className="leading-loose">自分で持ち込む場合、可燃ごみ・可燃粗大ごみは高知市清掃工場（高知市長浜6459）が月曜〜金曜（祝日を除く）の8時〜11時30分・13時〜15時30分に受け付けています（処分手数料は10kgあたり130円）。事業活動を伴うごみはごみステーションに出せないため、業者に剪定を頼む場合は出た枝の扱いを見積もりの段階で確かめておくと迷いません。</li>
            </ul>
            <p className="text-xs md:text-sm leading-relaxed text-[#6b7563]">
              出典：<a href="https://www.city.kochi.kochi.jp/soshiki/64/gomitop1.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">高知市「家庭ごみ 分別について」</a>、<a href="https://www.city.kochi.kochi.jp/soshiki/64/gomijiten.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">高知市「家庭ごみの50音順分別一覧（高知市家庭ごみ辞典）」</a>、<a href="https://www.city.kochi.kochi.jp/soshiki/64/gomi1-motikomi01.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">高知市「家庭ごみを自分で各施設に持ち込む場合」</a>（いずれも2026年12月10日確認）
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
          <H2 id="faq" num="7">高知の庭業者に関するよくある質問</H2>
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
            高知で剪定・伐採・草刈りを依頼できる主要な庭業者を比較しました。折れ残った枝を1本だけ整える場合は剪定110番、傾いた木や倒れかけた木の処理には特殊伐採と処分まで一括で対応する伐採110番、雨のあとに一気に伸びた草には面積単価の草刈り110番、庭を定期的に点検してもらいたい場合は定額制のsmileガーデン、庭の状況を写真で送って対応可否と日程の目安を確認したい場合はくらしのマーケットが適しています。目的によって適したサービスは異なります。大手企業のサービスを希望する方は、ダスキンも選択肢となります。
          </p>
          <p className="leading-loose mb-8 text-[#4a5443]">
            荒天のあとの庭は、急いで作業するほど危険が増します。危険の度合いで順番を付けること、宙に浮いた枝と傾いた木には触らないこと、水に浸かった庭は土と根が落ち着くのを待つこと、依頼が集中する時期は状況を的確に伝えて訪問を1回にまとめること、片付ける前に写真で記録を残すこと、そして処分費・出張費を含めた総額を作業前に確認することが、業者選びで共通して押さえておくべき点です。本記事の比較を参考に、庭の状況に合った業者をお選びください。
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
              {["高知", "剪定", "伐採", "草刈り", "業者比較", "エリア別"].map((t) => (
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
                { href: "/agents/bassai-110ban/", label: "伐採110番の料金・対応" },
                { href: "/agents/sentei-110ban/", label: "剪定110番の料金・対応" },
                { href: "/taifu-niwaki-taisaku/", label: "台風に備える庭木の対策" },
                { href: "/niwaki-shichu/", label: "庭木の支柱の立て方" },
                { href: "/niwa-mizuhake/", label: "庭の水はけの改善" },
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
