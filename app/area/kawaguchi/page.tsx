import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

const SITE = "https://oniwa-no-mikata.com";
const PATH = "/area/kawaguchi/";
const UPDATED = "2027年1月2日";
const UPDATED_ISO = "2027-01-02";

// 後日ASP広告コードに差し替えるためのリンク枠。nullの間は公式サイトへ。
const AFF: Record<string, string | null> = {
  "sentei-110ban": null,
  "bassai-110ban": null,
  "kusakari-110ban": null,
  "smile-garden": null,
  "oniwa-master": null,
};

export const metadata: Metadata = {
  title: {
    absolute:
      "【2026年最新】川口の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較｜お庭のミカタ",
  },
  description:
    "川口で剪定・伐採・草刈りを依頼できる庭業者5社を比較。剪定110番（1本4,000円〜・税込）・草刈り110番（1平米163円〜・税込）・お庭マスター（剪定1本550円〜）などの料金と特徴、工場跡地の土、隣の集合住宅への配慮、植木の入れ替え、隣地建て替えへの備えを編集部が中立の立場でまとめました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title:
      "【2026年最新】川口の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較",
    description:
      "川口で剪定・伐採・草刈りを依頼できる庭業者5社を料金・特徴で比較します。工場跡地の入れ替えられた土を前提とした根と水の確認、隣の集合住宅の共用部へ落ちる枝葉と管理会社への連絡、植木の入れ替えを含む相談、隣地の建て替え工事中に庭木を守る段取りも解説します。",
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
        から依頼者の近くのプロを手配する仕組みで、川口市内の依頼でも近隣の加盟店が対応します。
        <Hl>剪定1本4,000円〜（税込）の明朗会計</Hl>
        で、現地調査・見積もりは無料。見積もり後の追加料金がない点と、
        <Hl>24時間365日の受付</Hl>
        で庭木1本から相談できる点が特徴です。隣のアパートの共用通路に枝が届きそうな木を1本だけ小さく整えたいという依頼にも適しています。請負賠償保険にも加入しています。
      </>
    ),
    recommend: [
      "隣の集合住宅に届きそうな木を1本単位で小さく整えたい方",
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
        ため、工場跡地に造成された宅地の外周や建物の裏手など、範囲を決めて依頼しやすいサービスです。刈った後の
        <Hl>防草シート施工や除草剤散布</Hl>
        や、定期メンテナンスプランも用意されています。
      </>
    ),
    recommend: [
      "宅地の外周や建物の裏手の草を範囲を決めて片付けたい方",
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
        のが特徴です。隣地の建て替え工事に合わせて境界ぎわの木を整理する場合や、木を植え替える前の抜根も、切り分けて搬出する方法を含めて相談できます。24時間受付で、見積もりは無料です。
      </>
    ),
    recommend: [
      "隣地の工事に合わせて境界ぎわの木を整理したい方",
      "植え替える前の抜根を搬出方法から相談したい方",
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
        で剪定・消毒・施肥をセットで任せられます。隣が集合住宅で枝葉の落ち先に配慮する必要がある庭では、回数と時期を決めて任せる形が適しています。作業後には
        <Hl>写真付きの作業報告書</Hl>
        が受け取れます。見積もり・出張は無料です。
      </>
    ),
    recommend: [
      "隣の集合住宅に枝葉を落とさないよう庭を一定の状態に保ちたい方",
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
      "年間管理プラン、見積もり・出張費無料、年間実績3万件・リピート率95%以上という実績値、料金表の目安単価は、2026年10月19日に公式サイトで確認しています。川口市内の対応可否とプラン内容は見積もり時に確認してください。",
  },
  {
    slug: "oniwa-master",
    num: "1-5",
    catch: "剪定1本550円〜",
    name: "お庭マスター",
    officialUrl: "https://oniwa-master.info/",
    image: "/images/oniwa-master-features-v2.png",
    intro: (
      <>
        お庭マスターは、職人品質のマッチング型サービスです。
        <Hl>経験豊富な職人が対応</Hl>
        し、料金は
        <Hl>剪定1本550円〜・伐採1本3,300円〜</Hl>
        です。公式サイトは価格を抑えられる理由として、加盟拠点を多く置いて現場までの移動コストを減らしていることを挙げています。見積もり・出張は無料で、
        <Hl>施工後の保証</Hl>
        がある点も安心材料です。庭木の植え替えや消毒、年間管理の相談にも対応します。
      </>
    ),
    recommend: [
      "経験豊富な職人に手頃な価格で依頼したい方",
      "施工後の保証があるサービスを選びたい方",
      "剪定とあわせて消毒や庭掃除、年間管理も相談したい方",
    ],
    table: [
      { k: "剪定（1本あたり）", v: "550円〜", note: "樹種・高さで変動" },
      { k: "伐採（1本あたり）", v: "3,300円〜", note: "木の大きさで変動" },
      { k: "見積もり・出張費", v: "無料", note: "作業費のみ" },
      { k: "保証", v: "施工後の保証あり" },
    ],
    memo:
      "剪定1本550円〜・伐採1本3,300円〜・見積もり出張無料・施工後保証ありであることを当サイトの各社紹介ページ作成時に確認しています。最低価格は小さな低木などの場合の金額のため、樹種・高さによる総額を見積もりでご確認ください。",
  },
];

// 比較表は7社全部（くらしのマーケット・ダスキン含む）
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
    slug: "oniwa-master",
    name: "お庭マスター",
    type: "マッチング型",
    price: "剪定1本550円〜・伐採1本3,300円〜",
    point: "経験豊富な職人・施工後の保証あり",
  },
  {
    slug: "kurashi-no-market",
    name: "くらしのマーケット",
    type: "プラットフォーム型",
    price: "出店者ごとに事前明示",
    point: "口コミ・評価で比較・予約前にメッセージで相談",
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
    t: "① 庭の写真に「隣の建物」と「土の様子」を写して伝える",
    b: "「剪定」「伐採」「草刈り」のどれを依頼したいのかに加えて、庭がどのような環境にあるかを写真で伝えてください。隣がアパートや集合住宅の場合は、共用通路や駐輪場との位置関係と、ご自身の木がどこまで張り出しているかが写っていると、作業の方法と片付けの範囲が伝わりやすくなります。工場や倉庫の跡地に建った家の場合は、水がたまる場所や育ちの悪い一角の写真も添えておくと、土に関する相談が円滑に進みます。隣地で工事が始まっている場合は、境界ぎわの木と仮囲いの位置も撮影しておいてください。",
  },
  {
    t: "② 処分費・出張費を含めた総額の見積もりを取る",
    b: "「1本◯◯円〜」「1平米◯◯円〜」という表示は最低価格で、実際は樹種・高さ・本数・面積・庭の状況で変わります。木を替える場合は、抜根と処分と植え直しの費用を分けて確認してください。狭い道で作業車を近くに停められず、切ったものを離れた場所まで運ぶ場合は、その手間が金額に含まれるかどうかが確認事項になります。剪定枝や刈り草の処分費、出張費まで含めた総額を必ず作業前に確認してください。剪定110番・お庭マスター・smileガーデン・伐採110番はいずれも見積もり無料のため、金額を確認してから判断できます。",
  },
  {
    t: "③ 「自分の判断で手を入れてよい範囲」を先に確かめる",
    b: "隣がアパートや集合住宅の場合、共用部に落ちた枝葉の片付けや、越境した枝の相談先は、住民ではなく建物の管理会社やオーナーになります。境界を越えた枝の扱いには法律上の決まりがあるため、無断で切らず、先に確認することが基本です。隣地の工事で境界ぎわの木に影響が出そうな場合は、施工会社と隣地の所有者に事前に伝えておき、境界の位置がはっきりしない場合は土地家屋調査士などの専門家に相談する範囲です。工場跡地の土地の履歴は、購入時の重要事項説明や売主・建築会社に確認する範囲で、庭業者に依頼できるのは目に見える土の状態の改善までです。庭業者に依頼する前に、手を入れてよい範囲と相談先を整理しておくと、後のトラブルを避けられます。",
  },
  {
    t: "④ 急ぎでない場合は複数社を比較する",
    b: "同じ庭でも、業者によって得意分野や料金体系は異なります。狭い道や車を停められない敷地での作業に慣れているか、木の入れ替えから植え直しまで一括で依頼できるか、隣の建物に配慮した養生と片付けまで対応してもらえるかは、業者ごとに差が出やすい点です。時間に余裕があれば2〜3社から見積もりを取り、総額・作業範囲・処分費の扱いを比較することをおすすめします。金額や説明に納得できない場合は、その場で契約せずにお断りいただくこともできます。",
  },
];

const faqs = [
  {
    q: "川口で庭木1本だけの剪定でも依頼できますか？",
    a: "依頼できます。剪定110番は庭木1本からの依頼に対応しており、剪定1本4,000円〜（税込・出張費は地域により別途の場合あり）です。お庭マスターも剪定1本550円〜と1本単位の料金体系です。隣のアパートの共用通路に届きそうな木を1本だけ小さくしたいという依頼でも相談できます。最低価格は樹種・高さにより変わるため、出張費を含めた総額を見積もりでご確認ください。",
  },
  {
    q: "工場跡地に建った家で、庭の一角だけ木が育たず、雨のあと水も引きません。",
    a: "工場や倉庫の跡地を宅地にした土地では、造成の際に土を入れ替えたり砕石で埋め戻したりしているため、場所によって土の性質が均一でないことがあります。地面の下に古い基礎やコンクリートが残っていて、根が伸びにくい場所もあります。まず水がたまる場所を見つけて一角を掘り、土の色や固さ、どのくらいの深さで固いものに当たるかをご確認ください。土地の履歴そのものは売主や建築会社に確認する範囲で、庭業者に依頼できるのは目に見える土の状態の改善までです。当サイトの庭の水はけ改善の考え方の記事が参考になります。",
  },
  {
    q: "隣のアパートの駐輪場に落ち葉が落ちて苦情が来ました。誰に連絡すればよいですか？",
    a: "住民ではなく、そのアパートを管理している管理会社やオーナーに連絡するのが基本です。共用部に落ちた枝葉の片付けの範囲と、こちらの木をどこまで整えるかを事前に話し合っておくと、その後の関係を保ちやすくなります。ご自身の木の枝が敷地の外に張り出している場合、越境した枝の扱いには法律上の決まりがあるため、先に確認したうえで、共用部側に張り出した枝を優先して整える手入れに切り替えてください。当サイトの隣家への枝の越境と対処の基本の記事に考え方をまとめています。",
  },
  {
    q: "植木の産地が近いと聞きました。木を替えるところから庭業者に依頼できますか？",
    a: "依頼できます。伐採110番は抜根と処分まで一括で相談でき、お庭マスターは庭木の植え替えの相談にも対応しています。植える木の選定は植木の生産者や造園業者の範囲で、庭業者に依頼できるのは植える作業と、その後の手入れです。木を替える場合は、伐採と抜根、処分、植え直しが一続きの作業になるため、費用を分けて見積もりでご確認ください。植えた直後の木は根が張るまで支柱と水やりが必要なため、当サイトの庭木の支柱の立て方の基本と庭木の水やりの基本の記事が参考になります。",
  },
  {
    q: "隣の家が建て替え工事を始めました。境界ぎわの庭木が心配です。",
    a: "工事が始まる前、遅くとも仮囲いができた段階で、施工会社と隣地の所有者に境界ぎわの木について伝えておいてください。根が境界の近くまで伸びている木は、基礎工事の掘削で根が切られて弱ることがあります。張り出した枝は工事の妨げになる前にこちらで整え、ほこりを浴びる木は工事中に葉を洗い流すと傷みを減らせます。工事で木に影響が出た場合の話し合いは施工会社と隣地の所有者との間で行うもので、境界の位置がはっきりしない場合は土地家屋調査士などの専門家に相談する範囲です。",
  },
  {
    q: "切った枝や刈った草の処分もお願いできますか？",
    a: "伐採110番は伐採後の木材処分まで一括対応を掲げています。その他の業者でも処分まで含めて対応してもらえることが一般的ですが、処分費が料金に含まれるかどうかはサービス・加盟店により異なるため、見積もり時に必ずご確認ください。自分で家庭ごみとして出す場合は、お住まいの市区町村のルール（長さ・束ね方・量の制限など）の確認が必要です。隣が集合住宅の場合は、共用のごみ置き場に出すことはできないため、自宅側で処分の段取りを組んでください。",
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

export default function AreaKawaguchiPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "【2026年最新】川口の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較",
    description:
      "川口で剪定・伐採・草刈りを依頼できる庭業者5社を、料金・特徴で比較した記事です。",
    image: `${SITE}/images/kv-top.jpg`,
    datePublished: "2026-09-09T00:00:00+09:00",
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
      { "@type": "ListItem", position: 2, name: "川口の庭業者おすすめ5選", item: `${SITE}${PATH}` },
    ],
  };

  const toc: { href: string; label: string; sub?: { href: string; label: string }[] }[] = [
    {
      href: "#sagamihara5",
      label: "1｜川口で依頼できるおすすめの庭業者5選",
      sub: [
        { href: "#hikaku", label: "川口の庭業者の比較一覧" },
        ...companies.map((c) => ({ href: `#${c.slug}`, label: `${c.num}｜【${c.catch}】${c.name}` })),
      ],
    },
    { href: "#kojoato", label: "2｜工場・倉庫の跡地に建った家の庭における土と水の確認" },
    { href: "#tonari-apart", label: "3｜隣が集合住宅の場合の枝葉の管理と連絡先" },
    { href: "#ueki-sanchi", label: "4｜植木の産地に近い街での植え替えを含む相談の方法" },
    { href: "#tatekae", label: "5｜隣地の建て替え工事中に庭木を守る段取り（根・枝・ほこり・境界）" },
    { href: "#erabikata", label: "6｜庭業者の選び方（4つの手順）" },
    { href: "#faq", label: "7｜川口の庭業者でよくある質問" },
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
              <li className="text-[#33402f]">川口の庭業者おすすめ5選</li>
            </ol>
          </nav>

          {/* h1・更新日・タグchips */}
          <header className="grid gap-4">
            <h1 className="text-2xl md:text-[32px] font-bold leading-normal tracking-wide text-[#33402f]">
              【2026年最新】川口の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較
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
              {["川口", "剪定", "伐採", "草刈り", "業者比較"].map((t) => (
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
                alt="川口の剪定・伐採・草刈り業者の比較"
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
              「工場跡地に建った家で、庭の一角だけ木が育たない」「隣のアパートの駐輪場に落ち葉が落ちて苦情が来た」「植木の産地が近いので、木を替えるところから依頼したい」「隣の家が建て替えを始め、境界ぎわの木が心配」など、川口で庭業者を探すきっかけには、工場や倉庫の跡地が次々と宅地に変わり、戸建てと集合住宅が隣り合い、植木の産地を抱える街ならではの事情が関わることがあります。
            </p>
            <p>
              本記事では、川口市内から依頼できる主要な庭業者を、当サイト編集部が各社の紹介ページ作成時に調査した料金・サービス内容をもとに比較しています。あわせて、「工場や倉庫の跡地に建った家の庭は、入れ替えられた土を前提に根と水を確認すること」「隣が集合住宅の場合は、共用部へ落ちる枝葉と連絡先を先に把握すること」「植木の産地に近い街では、木の入れ替えや植え足しまで含めて相談しやすいこと」「隣地で建て替え工事が始まったら、庭木を守るための段取りを組むこと」など、川口で特に確認しておくべき依頼の考え方もまとめています。業者選びの参考としてご活用ください。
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
          <H2 id="sagamihara5" num="1">川口で依頼できるおすすめの庭業者5選</H2>
          <p className="leading-loose mb-2 text-[#4a5443]">
            川口市内から依頼できる主要な庭業者5社を紹介します。掲載している料金・サービス内容は、当サイト編集部が各社の紹介ページ作成時に公式サイト等を調査した掲載値です（2026年9月9日時点の掲載内容）。実際の総額は樹種・本数・庭の状況で変わるため、必ず作業前に見積もりで確認してください。なお、口コミで地域の業者を選べるくらしのマーケットと、ダスキンは、比較表に掲載しています。
          </p>

          <h3
            id="hikaku"
            className="scroll-mt-20 relative pb-3 mt-8 mb-5 border-b-4 border-[#EFF7EC] text-lg md:text-[22px] font-bold text-[#33402f]"
          >
            川口の庭業者の比較一覧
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
            ※料金は当サイトの各社紹介ページ作成時に確認した掲載値（最低価格・相場の目安）です。2026年9月9日時点の掲載内容であり、樹種・本数・面積・庭の状況により総額は変動します。お庭マスターは加盟店方式のサービスのため、川口での対応可否は公式サイト・見積もり時にご確認ください。最新の料金は各社公式サイト・見積もりでご確認ください。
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
          <H2 id="kojoato" num="2">工場・倉庫の跡地に建った家の庭における土と水の確認</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            川口は古くから町工場の多い街で、近年は工場や倉庫の跡地がまとまった区画の分譲住宅地やマンションに変わる動きが続いています。こうした土地に建った家の庭の土は、もともとそこにあったものではなく、<Hl>造成の際に入れ替えられたり、砕石で埋め戻されたり、締め固められたりした土</Hl>です。表面には植栽用の土が入っていても、その下は場所によって性質が均一でなく、古い基礎やコンクリートの破片が残っていることもあります。「同じ庭の中でも、この一角だけ木が育たない」「雨の後、一部だけ水が引かない」といった状態は、地面の下の違いが原因になっていることがあります。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            育ちの悪い木を切る前や、新しく木を植える前には、<Hl>まず地面の下がどうなっているかを確認する</Hl>ことが必要です。水がたまる場所を見つけて一角を掘り、土の色と手触り、どのくらいの深さで固いものに当たるかを確認します。雨水の出口である排水桝が土や落ち葉でふさがれていないかも点検してください。考え方は<Link href="/niwa-mizuhake/" className="text-[#2D7F3E] underline">庭の水はけ改善の考え方</Link>、<Link href="/haisuimasu-tenken/" className="text-[#2D7F3E] underline">庭の排水桝の点検の基本</Link>、土そのものを改良する考え方は<Link href="/kadan-tsuchizukuri/" className="text-[#2D7F3E] underline">花壇の土づくりの基本</Link>にまとめています。土地の履歴そのものについては、購入時の重要事項説明や売主・建築会社に確認する範囲で、庭業者に依頼できるのは目に見える土の状態の改善までです。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            地面の下の状態が分かったら、<Hl>その土に合う木を選ぶか、植える場所の土を作り替えるか</Hl>を決めます。深く根を張る木を固い地面の上に無理に植えるより、浅く根を張る低木や下草を中心にする、植える場所だけ深く掘って土を入れ替える、地植えをやめて鉢やプランターに切り替えるといった選択肢があります。根が舗装や構造物に与える影響は<Link href="/niwaki-neagari-hoso/" className="text-[#2D7F3E] underline">庭木の根上がりと舗装への影響</Link>、低木中心の庭の管理は<Link href="/teiboku-kanri/" className="text-[#2D7F3E] underline">低木・植え込みの管理の基本</Link>、鉢と地植えの使い分けは<Link href="/hachiue-jiue-uekae/" className="text-[#2D7F3E] underline">鉢植えから地植えへの植え替え</Link>を参考にしてください。弱った木が枯れたかどうかは<Link href="/niwaki-kareta/" className="text-[#2D7F3E] underline">庭木が枯れたかどうかの見分け方</Link>を参考に春の芽吹きまで見てから判断し、入れ替える場合は、伐採110番のように抜根と処分まで一括で依頼できるサービスに植え直しまで含めて相談すると、段取りを組みやすくなります。
          </p>

          {/* 3 */}
          <H2 id="tonari-apart" num="3">隣が集合住宅の場合の枝葉の管理と連絡先</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            川口の住宅地では、戸建ての隣にアパートや小規模なマンションが建っている街並みが珍しくありません。隣が戸建てであれば隣家の方に声をかければ済む枝葉の問題も、<Hl>隣が集合住宅の場合は、落ち先が共用通路や駐輪場、ごみ置き場になり、相談先は住民ではなく建物の管理会社やオーナー</Hl>になります。落ち葉が駐輪場にたまる、枝が共用通路の上に張り出す、実が落ちて通路が汚れるといった状態は、住民には片付ける立場がなく、管理会社を通じて苦情として届くことが多いため、事前に対策しておくことをおすすめします。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            手入れの優先順位は、<Hl>共用部側に張り出した枝を先に整え、落葉の時期の前に一度手を入れる</Hl>ことです。ご自身の木の枝が敷地の外に張り出している場合、越境した枝の扱いには法律上の決まりがあるため、まず現状を確認したうえで、共用部側に枝を伸ばさない形に仕立て直します。考え方は<Link href="/eda-ekkyo/" className="text-[#2D7F3E] underline">隣家への枝の越境と対処の基本</Link>、境界の位置がはっきりしない場合は<Link href="/shikichi-kyokai-hei/" className="text-[#2D7F3E] underline">敷地境界と塀の基礎知識</Link>を参考に、土地家屋調査士などの専門家に確認する範囲です。落葉の時期と実の落ちる時期は木の種類で決まっているため、<Link href="/ochiba-taisaku/" className="text-[#2D7F3E] underline">落ち葉対策と掃除の基本</Link>と<Link href="/niwa-soji-nenkan/" className="text-[#2D7F3E] underline">庭掃除・庭仕事の年間スケジュールの解説記事</Link>で時期の目安をつかみ、その前に剪定を入れる段取りを組んでください。共用通路に届きそうな木を1本だけ小さくする場合、剪定110番は剪定1本4,000円〜（税込・出張費は地域により別途の場合あり）、お庭マスターは剪定1本550円〜の掲載料金で、いずれも見積もりは無料です。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            作業の当日は、<Hl>共用部に枝葉を落とさない養生と、落ちた場合の片付けの範囲</Hl>を業者と決めておきます。集合住宅の住民の出入りが多い時間帯や、駐輪場の自転車の上に枝葉が落ちる場所については、作業前に管理会社へ連絡を入れておくと安心です。切った枝葉を集合住宅の共用のごみ置き場に出すことはできないため、処分は自宅側で手配します。毎年同じ時期に共用部側を整えることが決まっている場合は、smileガーデンの定額制の年間管理プランのように回数と時期を決めて任せ、写真付きの作業報告書で仕上がりを確認する方法があります。木そのものを共用部に届かない大きさに保つ管理に切り替える場合は、<Link href="/teire-raku-niwaki/" className="text-[#2D7F3E] underline">手入れが楽な庭木の選び方</Link>と<Link href="/ochiba-sukunai-niwaki/" className="text-[#2D7F3E] underline">落ち葉が少ない庭木の選び方</Link>が参考になります。
          </p>

          {/* 4 */}
          <H2 id="ueki-sanchi" num="4">植木の産地に近い街での植え替えを含む相談の方法</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            川口の東部には古くからの植木の産地があり、市内や近隣には植木の生産者や造園業者、植木を扱う店が集まっています。こうした街の利点は、<Hl>「今ある木を切る・整える」だけでなく、「別の木に替える」「植え足す」という選択肢が身近にある</Hl>ことです。大きくなりすぎた木を切って終わりにするのではなく、手入れの軽い木に替える、目隠しの役割を残したまま小さな木に入れ替えるといった相談がしやすい環境です。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            依頼の基本は、<Hl>「切る・抜く」「植える」「その後の手入れ」を分けて考え、誰に何を依頼するかを整理する</Hl>ことです。植える木の選定は植木の生産者や造園業者の範囲、抜根と処分は伐採110番のように一括で依頼できるサービスの範囲、植えた後の剪定や消毒は庭業者の範囲という分け方です。お庭マスターは庭木の植え替え・消毒・年間管理の相談に対応しているため、植え替えとその後の手入れをまとめて相談できます。造園業者と植木屋の得意分野の違いは<Link href="/zoen-uekiya-chigai/" className="text-[#2D7F3E] underline">造園業者と植木屋の違い</Link>、伐採と抜根の使い分けは<Link href="/bassai-bakkon-chigai/" className="text-[#2D7F3E] underline">伐採と抜根の違い</Link>、切り株を残した場合の影響は<Link href="/kirikabu-hochi/" className="text-[#2D7F3E] underline">切り株の放置リスクの解説記事</Link>にまとめています。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            木を替える・増やす場合に事前に決めておくべきなのが、<Hl>将来の大きさと、隣家や道路、建物との距離</Hl>です。手入れの軽さで選ぶ場合は<Link href="/teire-raku-niwaki/" className="text-[#2D7F3E] underline">手入れが楽な庭木の選び方</Link>、目隠しの役割で選ぶ場合は<Link href="/mekakushi-niwaki/" className="text-[#2D7F3E] underline">目隠しになる庭木の選び方</Link>、配置の考え方は<Link href="/shokusai-haichi-keikaku/" className="text-[#2D7F3E] underline">植栽の配置計画の立て方</Link>を参考にしてください。植えた直後の木は根が張るまで支柱と水やりが必要なため、<Link href="/niwaki-shichu/" className="text-[#2D7F3E] underline">庭木の支柱の立て方の基本</Link>と<Link href="/niwaki-mizuyari/" className="text-[#2D7F3E] underline">庭木の水やりの基本</Link>で最初の数年の手入れをご確認ください。今ある木を別の場所に移して活かせるかは<Link href="/niwaki-ishoku/" className="text-[#2D7F3E] underline">庭木の移植の解説記事</Link>で目安をつかめます。植栽を含めた費用は、抜根・処分・植え直し・その後の手入れを分けて見積もりで確認するのが基本です。
          </p>

          {/* 5 */}
          <H2 id="tatekae" num="5">隣地の建て替え工事中に庭木を守る段取り（根・枝・ほこり・境界）</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            川口では、古い家や工場が解体されて新しい住宅やマンションに建て替わる工事が、住宅地の各所で続いています。隣地で工事が始まると、こちらの庭には<Hl>基礎工事の掘削で境界近くの根が切られる、張り出した枝が工事の妨げになる、ほこりを浴びて葉が汚れる、仮囲いで日当たりと風通しが変わる</Hl>といった影響が出ます。工事そのものはこちらで止められないため、庭木を守る立場で事前に段取りしておくことが大切です。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            段取りの順番は、<Hl>境界、枝、根、ほこり</Hl>です。まず、境界ぎわの木と塀の位置を確認し、工事が始まる前か、遅くとも仮囲いができた段階で、施工会社と隣地の所有者に木について伝えておきます。境界の位置がはっきりしない場合は<Link href="/shikichi-kyokai-hei/" className="text-[#2D7F3E] underline">敷地境界と塀の基礎知識</Link>を参考に、土地家屋調査士などの専門家に相談する範囲です。次に、隣地側に張り出した枝は工事の妨げになる前にこちらで整えておきます。考え方は<Link href="/eda-ekkyo/" className="text-[#2D7F3E] underline">隣家への枝の越境と対処の基本</Link>にまとめています。根については、掘削で根が切られた木は風で倒れやすくなり、水を吸う力も落ちるため、<Link href="/niwaki-shichu/" className="text-[#2D7F3E] underline">庭木の支柱の立て方の基本</Link>を参考に支柱を添え、<Link href="/niwaki-mizuyari/" className="text-[#2D7F3E] underline">庭木の水やりの基本</Link>を参考に乾燥する季節の水やりを増やします。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            工事の間は、<Hl>葉に付いたほこりを水で洗い流し、弱った木を「枯れた」と決めつけない</Hl>ことが基本です。見極めは<Link href="/niwaki-kareta/" className="text-[#2D7F3E] underline">庭木が枯れたかどうかの見分け方</Link>を参考に、春の芽吹きまで見てから判断します。工事で木に影響が出た場合の話し合いは施工会社と隣地の所有者との間で行うもので、庭業者に依頼できるのは木を守る手入れと、傷んだ後の整理までです。境界ぎわの木を工事の前に整理する場合は、伐採110番のように処分まで一括で依頼できるサービスに、切り分けて搬出する方法を含めて相談できます。工事が終わった後は、隣の建物の高さや窓の位置が変わっていることが多いため、<Link href="/mekakushi-niwaki/" className="text-[#2D7F3E] underline">目隠しになる庭木の選び方</Link>と<Link href="/hikage-niwa-shokusai/" className="text-[#2D7F3E] underline">北向き・日陰の庭の植栽の考え方</Link>を参考に、新しい日当たりに合わせて植栽を見直してください。塀やフェンスを作り直す場合は<Link href="/ikegaki-fence-hikaku/" className="text-[#2D7F3E] underline">生垣とフェンスの比較</Link>と<Link href="/niwa-reform-gaiko-chigai/" className="text-[#2D7F3E] underline">庭のリフォームと外構工事の違い</Link>を参考に、庭業者と外構業者のどちらに依頼する内容かを分けておいてください。
          </p>

          {/* 地域固有の公式情報（2026-11-05 確認） */}
          <section id="chiiki-koyu" className="scroll-mt-20 mt-14 mb-10 rounded-2xl border border-[#bfe0b8] bg-[#f1f9ee] p-5 md:p-6">
            <h2 className="text-lg md:text-xl font-bold text-[#33402f] mb-4 leading-snug">川口市の剪定枝の出し方（市の公式情報）</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-[#4a5443] mb-4">
              <li className="leading-loose">自宅内の庭木の直径10cm以下の枝等は、長さ40cm以下に切ってひもで束ね、袋に入れずに一般ごみとして出します。</li>
              <li className="leading-loose">直径10cm〜50cmの枝・幹は長さ120cm以下に切って粗大ごみ、直径50cmを超える幹は縦に割ります。</li>
              <li className="leading-loose">土は払い、生木は乾燥させてから出します。量が多いときの自己搬入は前日までの電話予約制です。</li>
            </ul>
            <p className="text-xs md:text-sm leading-relaxed text-[#6b7563] mb-3">
              出典：<a href="https://www.city.kawaguchi.lg.jp/kurashi_tetsuzuki/gomi_risaikuru/2/1/9617.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">家庭ごみの分け方・出し方／川口市ホームページ</a>（2026年11月5日確認）
            </p>
            <p className="text-sm md:text-base font-bold">
              <Link href="/area/kawaguchi/senteieda/" className="text-[#2D7F3E] underline">
                川口市の剪定枝の出し方を詳しく見る
              </Link>
            </p>
          </section>

          {/* 地域固有の公式情報（2026-11-11 確認） */}
          <section id="chiiki-koyu-ikegaki" className="scroll-mt-20 mt-14 mb-10 rounded-2xl border border-[#bfe0b8] bg-[#f1f9ee] p-5 md:p-6">
            <h2 className="text-lg md:text-xl font-bold text-[#33402f] mb-4 leading-snug">川口市の生け垣設置等補助金（市の公式情報）</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-[#4a5443] mb-4">
              <li className="leading-loose">道路に接する場所での生け垣設置・植込地設置・フェンス緑化に補助があり、市内業者を利用する場合に限られます。</li>
              <li className="leading-loose">生け垣は1メートルあたり11,000円まで（延長20メートルまで）、同じ位置にある既存塀の撤去は1メートルあたり8,800円までです。工事の前にみどり課への相談が必要です。</li>
            </ul>
            <p className="text-xs md:text-sm leading-relaxed text-[#6b7563] mb-3">
              出典：<a href="https://www.city.kawaguchi.lg.jp/soshiki/01130/070/2/2248.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">生け垣や屋上緑化等に対する補助制度｜川口市ホームページ</a>（2026年11月11日確認）
            </p>
            <p className="text-sm md:text-base font-bold">
              <Link href="/area/kawaguchi/ikegaki-josei/" className="text-[#2D7F3E] underline">
                川口市の生け垣設置等補助金を詳しく見る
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
          <H2 id="faq" num="7">川口の庭業者でよくある質問</H2>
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
            川口で剪定・伐採・草刈りを依頼できる主要な庭業者を比較しました。隣の集合住宅に届きそうな木を1本単位で小さく整える場合は樹種別の目安がある剪定110番や1本単位の料金体系のお庭マスター、宅地の外周や建物の裏手の草を範囲を決めて片付ける場合は面積単価が分かりやすい草刈り110番、隣地の工事に合わせて境界ぎわの木を整理する場合や植え替え前の抜根を依頼する場合は処分まで一括で対応する伐採110番、隣が集合住宅で枝葉の落ち先に配慮が必要な庭を定期的に整える場合はsmileガーデンが適しており、目的によって向いているサービスは異なります。口コミで地域の業者を選びたい方はくらしのマーケット、大手企業のサービスを希望する方は、ダスキンも選択肢となります。
          </p>
          <p className="leading-loose mb-8 text-[#4a5443]">
            工場や倉庫の跡地が宅地に変わり、戸建てと集合住宅が隣り合い、植木の産地を抱える川口では、庭の置かれた状況を伝えることが依頼の出発点になります。工場跡地の庭は地面の下を確認してから木を選ぶこと、隣が集合住宅の場合は共用部側の枝を先に整え、連絡先が管理会社であることを把握しておくこと、木を替える・増やす場合は切る・植える・手入れの担当を分けて依頼すること、隣地の工事が始まったら境界・枝・根・ほこりの順で木を守ること、そして処分費・出張費を含めた総額を作業前に確認することが、業者選びにおける共通の注意点です。本記事の比較を参考に、庭の状況に合った業者をお選びください。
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
              {["川口", "剪定", "伐採", "草刈り", "業者比較", "エリア別"].map((t) => (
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
                { href: "/niwa-mizuhake/", label: "庭の水はけ改善の考え方" },
                { href: "/eda-ekkyo/", label: "隣家への枝の越境と対処の基本" },
                { href: "/zoen-uekiya-chigai/", label: "造園業者と植木屋の違い" },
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
