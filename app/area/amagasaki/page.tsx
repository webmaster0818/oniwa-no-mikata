import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

const SITE = "https://oniwa-no-mikata.com";
const PATH = "/area/amagasaki/";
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
      "【2026年最新】尼崎の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較｜お庭のミカタ",
  },
  description:
    "尼崎で剪定・伐採・草刈りを依頼できる庭業者5社を比較。剪定110番（1本4,000円〜）・草刈り110番（1平米163円〜）などの料金と特徴、長屋・連棟の家で足場と振動を隣と共有する段取り、路地の鉢植えの減らし方、密集街区で路地をふさがない枝の高さ、自転車の動線を基準にした手入れ範囲まで編集部が中立にまとめました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title:
      "【2026年最新】尼崎の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較",
    description:
      "尼崎で剪定・伐採・草刈りを依頼できる庭業者5社を料金・特徴で比較。壁を接して建つ長屋・連棟の家の小さな庭は足場と振動を隣と共有する前提で作業を段取りすること、路地に並べてきた鉢植え・プランターは減らす・地面に下ろす・手放すに分けてから依頼すること、木造の家が密集する街区の庭木は路地をふさがない高さと張り出しを基準に整えること、平坦で自転車で暮らす街の庭は自転車の置き場と出し入れの動線を基準に手入れ範囲を決めることも解説します。",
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
        から依頼者の近くのプロを手配する仕組みで、尼崎市内の依頼でも近隣の加盟店が対応します。
        <Hl>剪定1本4,000円〜（税込）の明朗会計</Hl>
        で、現地調査・見積もりは無料。見積もり後の追加料金がない点と、
        <Hl>24時間365日の受付</Hl>
        で庭木1本から相談できる点が特徴です。隣と壁を接した家の小さな庭で、路地に張り出した木を1本だけ小さく整えたいという依頼にも対応しやすいサービスです。請負賠償保険にも加入しています。
      </>
    ),
    recommend: [
      "路地に張り出した木を1本単位で小さく整えたい方",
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
        ため、自転車置き場のまわりや家の裏手の細長い場所など、範囲を決めて依頼しやすいサービスです。刈った後の
        <Hl>防草シート施工や除草剤散布</Hl>
        や、定期メンテナンスプランも用意されています。
      </>
    ),
    recommend: [
      "自転車置き場のまわりや家の裏手の草を範囲を決めて片付けたい方",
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
        のが特徴です。路地をふさぐほど大きくなった木の整理や、壁を接した家の小さな庭で家より高くなった木の伐採も、切り分けて運び出す方法を含めて相談できます。24時間受付で、見積もりは無料です。
      </>
    ),
    recommend: [
      "路地をふさぐほど大きくなった木を整理したい方",
      "壁を接した家の小さな庭で家より高くなった木を搬出方法から相談したい方",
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
        で剪定・消毒・施肥をセットで任せられます。路地に面した小さな庭を、枝が通り道に出ない状態で毎年保ちたい家では、回数と時期を決めて任せる形が向いています。作業後には
        <Hl>写真付きの作業報告書</Hl>
        が受け取れます。見積もり・出張は無料です。
      </>
    ),
    recommend: [
      "路地に面した庭を枝が通り道に出ない状態で毎年保ちたい方",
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
      "年間管理プラン、見積もり・出張費無料、年間実績3万件・リピート率95%以上という実績値、料金表の目安単価は、2026年10月19日に公式サイトで確認しています。尼崎市内の対応可否とプラン内容は見積もり時に確認してください。",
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
        され、予約前に業者とメッセージで相談できるため、壁を接した隣家との位置関係が分かる写真を送って、足場の置き方や作業の時間帯を聞いてから予約するといった使い方もしやすい仕組みです。作業中の事故に備え、<Hl>店舗が加入する保険</Hl>を予約の前にご確認ください。
      </>
    ),
    recommend: [
      "口コミを見て自分で地域の業者を選びたい方",
      "料金を比較してから依頼したい方",
      "予約前にメッセージで隣家との位置関係や作業の条件を相談してから依頼したい方",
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
    t: "① 庭の写真に「隣の家との壁の位置」と「路地の幅」を写し込んで伝える",
    b: "「剪定」「伐採」「草刈り」のどれを依頼したいのかに加えて、庭がどのような場所にあるかを写真でお伝えください。隣と壁を接した長屋や連棟の家の場合は、壁の位置と、庭に入る道筋が家の中を通るのか路地からなのかが分かる写真があると、足場の置き方と運び出しの段取りが伝わりやすくなります。路地に面した庭の場合は、路地の幅と、枝がどこまで張り出しているかが写っていると、切る高さを判断しやすくなります。自転車置き場のまわりの作業を依頼する場合は、自転車を出し入れする動線と、そこにかかる木と草の様子もあわせて写してください。",
  },
  {
    t: "② 処分費・出張費を含めた総額の見積もりを取る",
    b: "「1本◯◯円〜」「1平米◯◯円〜」という表示は最低価格で、実際は樹種・高さ・本数・面積・庭の状況で変わります。路地が狭く作業車を近くに停められず、切ったものを離れた場所まで運ぶ場合や、家の中を通して道具と枝を運び出す場合は、その手間が金額に含まれるかどうかが確認事項になります。鉢植えを鉢と土ごと処分する場合は、鉢の数と土の量で処分費が変わるため、分けてご確認ください。剪定枝や刈り草の処分費、出張費まで含めた総額を必ず作業前に確認してください。剪定110番・伐採110番・smileガーデンはいずれも見積もり無料、くらしのマーケットは出店者ごとに料金が事前明示されるため、金額を見てから判断できます。",
  },
  {
    t: "③ 「自分の判断で手を入れてよい範囲」を先に確かめる",
    b: "隣と壁を接した家では、壁そのものや、壁ぎわの塀・雨樋の所有関係がはっきりしないことがあります。境界の位置や塀の所有が分からない場合は、土地家屋調査士などの専門家に相談する範囲です。路地が公道なのか数軒で共有する私道なのかによって、路地に張り出した枝や路地に置く鉢の扱いも変わるため、購入時の書類や登記でご確認ください。隣家側に伸びた枝は、境界を越えている部分の扱いに法律上の決まりがあるため、無断で切らずに先に確認することが基本です。歩道側の街路樹や植樹帯は道路を管理する自治体の担当で、市営住宅や団地の敷地内の緑地はその管理者の担当です。庭業者に依頼する前に、手を入れてよい範囲と相談先を切り分けておくことで、後からのトラブルを避けられます。",
  },
  {
    t: "④ 急ぎでない場合は複数社を比較する",
    b: "同じ庭でも、業者によって得意分野や料金体系は異なります。壁を接した家や狭い路地での作業に慣れているか、家の中を通して運び出す作業を受けてくれるか、鉢植えの整理と処分まで一括で依頼できるかは、業者ごとに差が出やすい点です。時間に余裕があれば2〜3社から見積もりを取り、総額・作業範囲・処分費の扱いを比較することをおすすめします。金額や説明に納得できない場合は、その場で契約せずにお断りいただくこともできます。",
  },
];

const faqs = [
  {
    q: "尼崎で庭木1本だけの剪定でも依頼できますか？",
    a: "依頼できます。剪定110番は庭木1本からの依頼に対応しており、剪定1本4,000円〜（税込・出張費は地域により別途の場合あり）です。路地に張り出した木を1本だけ小さく整えたいという依頼でも相談できます。最低価格は樹種・高さにより変わるため、出張費を含めた総額を見積もりでご確認ください。現地調査・見積もりは無料です。",
  },
  {
    q: "隣と壁がつながった長屋で、庭に入るには家の中を通るしかありません。それでも依頼できますか？",
    a: "依頼できます。見積もりの際に、庭に入る道筋が家の中を通ること、脚立や道具を置ける地面の広さ、隣の家の窓や物干しの位置を事前にお伝えください。道具と切った枝を家の中を通して運び出す手間が金額に含まれるかどうかは、業者によって扱いが変わります。作業日の前に隣にひと声かけ、枝葉が隣側に落ちたときの片付けの範囲も決めておくと安心です。くらしのマーケットでは、予約前に隣家との位置関係が分かる写真を送り、足場の置き方をメッセージで確認してから予約できます。",
  },
  {
    q: "路地に並べた鉢植えが増えすぎて手に負えません。鉢ごとの処分まで依頼できますか？",
    a: "鉢の中の木の剪定や植え替え、不要になった鉢と土の処分は、庭業者に相談できる範囲です。まず、残す鉢、地面に下ろす鉢、手放す鉢に分けてから依頼すると、作業の内容と処分の量がはっきりします。鉢と土をまとめて処分する場合は、鉢の材質と土の量で処分費が変わるため、見積もりで分けてご確認ください。自分で捨てる場合は、お住まいの市区町村のルールで鉢と土の出し方が決まっているため、先に確認が必要です。当サイトの植木鉢・プランターの処分方法の記事が参考になります。",
  },
  {
    q: "路地に張り出した枝を近所の人から指摘されました。どこまで切ればよいですか？",
    a: "目安は、路地を歩く人や自転車の人の頭に当たらない高さで、自分の家の壁面より外に枝が出ない範囲に整えることです。路地が公道の場合は道路を管理する自治体の決まりが、数軒で共有する私道の場合は共有者同士の取り決めが関わるため、路地の性質を先にご確認ください。切った枝葉は路地に置いたままにせず当日に運び出すことも大切です。剪定110番は1本単位で依頼できるため、路地側の木だけ小さくしたいという依頼にも向いています。当サイトの隣家への枝の越境と対処の基本の記事に、近隣との考え方をまとめています。",
  },
  {
    q: "自転車置き場のまわりの草を毎年刈るのが大変です。生えにくくする方法はありますか？",
    a: "刈った後に防草シートを敷いて砂利で覆うと、自転車の出し入れの邪魔になる草が生えにくくなり、雨の日の泥はねも減ります。自転車を出し入れする動線の幅を先に決めて、その範囲を面で覆うのが基本です。草刈り110番は1平米163円〜（税込）の面積単価で範囲を決めて依頼でき、草刈り後の防草シート施工も相談できます。当サイトの自転車置き場と動線の考え方と、防草シートの基礎知識の記事が参考になります。",
  },
  {
    q: "切った枝や刈った草の処分もお願いできますか？",
    a: "伐採110番は伐採後の木材処分まで一括対応を掲げています。その他の業者でも処分まで含めて対応してもらえることが一般的ですが、処分費が料金に含まれるかどうかはサービス・加盟店により異なるため、見積もり時に必ずご確認ください。自分で家庭ごみとして出す場合は、お住まいの市区町村のルール（長さ・束ね方・量の制限など）の確認が必要です。路地の狭い街区では、集めた枝葉を路地に置いたままにしないことも大切です。",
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

export default function AreaAmagasakiPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "【2026年最新】尼崎の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較",
    description:
      "尼崎で剪定・伐採・草刈りを依頼できる庭業者5社を、料金・特徴で比較した記事です。",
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
      { "@type": "ListItem", position: 2, name: "尼崎の庭業者おすすめ5選", item: `${SITE}${PATH}` },
    ],
  };

  const toc: { href: string; label: string; sub?: { href: string; label: string }[] }[] = [
    {
      href: "#amagasaki5",
      label: "1｜尼崎で依頼できるおすすめの庭業者5選",
      sub: [
        { href: "#hikaku", label: "尼崎の庭業者の比較一覧" },
        ...companies.map((c) => ({ href: `#${c.slug}`, label: `${c.num}｜【${c.catch}】${c.name}` })),
      ],
    },
    { href: "#nagaya", label: "2｜壁を接して建つ長屋・連棟の家の小さな庭は「足場と振動を隣と共有する」前提で作業を段取りする" },
    { href: "#hachi", label: "3｜路地に並べてきた鉢植え・プランターは「減らす・地面に下ろす・手放す」に分けてから依頼する" },
    { href: "#roji", label: "4｜木造の家が密集する街区の庭木は「路地をふさがない高さと張り出し」を基準に整える" },
    { href: "#jitensha", label: "5｜平坦で自転車で暮らす街の庭は「自転車の置き場と出し入れの動線」を基準に木と草の手入れ範囲を決める" },
    { href: "#erabikata", label: "6｜庭業者の選び方（4つの手順）" },
    { href: "#faq", label: "7｜尼崎の庭業者でよくある質問" },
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
              <li className="text-[#33402f]">尼崎の庭業者おすすめ5選</li>
            </ol>
          </nav>

          {/* h1・更新日・タグchips */}
          <header className="grid gap-4">
            <h1 className="text-2xl md:text-[32px] font-bold leading-normal tracking-wide text-[#33402f]">
              【2026年最新】尼崎の庭業者おすすめ5選｜剪定・伐採・草刈りの料金を比較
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
              {["尼崎", "剪定", "伐採", "草刈り", "業者比較"].map((t) => (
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
                alt="尼崎の剪定・伐採・草刈り業者の比較"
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
              尼崎で庭業者を探すきっかけには、「隣と壁がつながった家で、木を切る作業の足場や振動が隣に及ばないか心配」「路地に並べてきた鉢が増えすぎて手に負えない」「路地に張り出した枝が自転車で通る人の頭に当たりそう」「自転車を出し入れするたびに枝と草が引っかかる」といったものがあります。こうした悩みには、平坦な街に工場と住宅と下町の路地が隣り合う尼崎ならではの事情が関係していることがあります。
            </p>
            <p>
              本記事では、尼崎市内から依頼できる主要な庭業者を、当サイト編集部が各社紹介ページの作成時に調査した料金・サービス内容で比較しました。あわせて、「壁を接して建つ長屋・連棟の家の小さな庭は足場と振動を隣と共有する前提で作業を段取りすること」「路地に並べてきた鉢植え・プランターは減らす・地面に下ろす・手放すに分けてから依頼すること」「木造の家が密集する街区の庭木は路地をふさがない高さと張り出しを基準に整えること」「平坦で自転車で暮らす街の庭は自転車の置き場と出し入れの動線を基準に手入れ範囲を決めること」といった、尼崎で庭の手入れを依頼する際に確認していただきたい考え方もまとめています。業者選びの参考としてご活用ください。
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
          <H2 id="amagasaki5" num="1">尼崎で依頼できるおすすめの庭業者5選</H2>
          <p className="leading-loose mb-2 text-[#4a5443]">
            尼崎市内から依頼できる主要な庭業者5社を紹介します。掲載している料金・サービス内容は、当サイト編集部が各社の紹介ページ作成時に公式サイト等を調査した掲載値です（2026年9月9日時点の掲載内容）。実際の総額は樹種・本数・庭の状況で変わるため、必ず作業前に見積もりで確認してください。なお、お庭マスター（現：お庭レスキュープロ）は、本ページではカード紹介に含めず、比較表のみに掲載しています。
          </p>

          <h3
            id="hikaku"
            className="scroll-mt-20 relative pb-3 mt-8 mb-5 border-b-4 border-[#EFF7EC] text-lg md:text-[22px] font-bold text-[#33402f]"
          >
            尼崎の庭業者の比較一覧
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
            ※料金は当サイトの各社紹介ページ作成時に確認した掲載値（最低価格・相場の目安）です。2026年9月9日時点の掲載内容であり、樹種・本数・面積・庭の状況により総額は変動します。お庭マスターは加盟店方式のサービスのため、尼崎での対応可否は公式サイト・見積もり時にご確認ください。最新の料金は各社公式サイト・見積もりでご確認ください。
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
          <H2 id="nagaya" num="2">壁を接して建つ長屋・連棟の家の小さな庭は「足場と振動を隣と共有する」前提で作業を段取りする</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            尼崎の南側の下町には、隣と壁を接して建つ長屋や連棟の家が今も残っていて、玄関先や裏手のわずかな地面に木を植え、鉢を並べて庭にしている家が少なくありません。こうした家の庭木の手入れでまず検討すべきなのは、<Hl>作業の足場をどこに置くか、切るときの振動や枝の落ちる先が隣の家に及ばないか</Hl>という点です。壁がつながっている家では、脚立の置き場も、切った枝を下ろす場所も、隣の敷地の一部を借りるかたちになりやすく、木そのものの状態と同じくらい「隣とどう共有するか」が段取りの中心になります。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            見積もりの際にお伝えいただきたいのは、隣との壁の位置、庭に入る道筋が家の中を通るのか路地からなのか、脚立や道具を置ける地面の広さ、そして隣の家の窓や物干しがどこにあるかです。作業日が決まったら隣にひと声かけておく、枝葉が隣側に落ちたときの片付けの範囲を先に決めておく、といった準備は<Link href="/sentei-irai-junbi/" className="text-[#2D7F3E] underline">庭木の剪定を依頼する前の準備</Link>にまとめています。隣家側に伸びた枝の扱いは<Link href="/eda-ekkyo/" className="text-[#2D7F3E] underline">隣家への枝の越境と対処の基本</Link>、壁や塀の所有がはっきりしないときの考え方は<Link href="/shikichi-kyokai-hei/" className="text-[#2D7F3E] underline">敷地境界と塀の基礎知識</Link>を参考にしてください。見積もりの項目の読み方は<Link href="/niwa-mitsumori-mikata/" className="text-[#2D7F3E] underline">剪定・伐採の見積もりの見方</Link>をご覧ください。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            家の中を通して道具や枝を運ぶ場合は、<Hl>運ぶ回数を減らせるよう、木を小さく保つ管理に早めに切り替える</Hl>ことが現実的です。大きくなりすぎてから切ると、切った枝の量も足場の高さも増え、隣への負担が大きくなります。狭い場所での庭の作り方は<Link href="/semai-niwa-layout/" className="text-[#2D7F3E] underline">狭い庭のレイアウトの考え方</Link>、木を一定の大きさに保つ考え方は<Link href="/symboltree-teire/" className="text-[#2D7F3E] underline">シンボルツリーの手入れの基本</Link>と<Link href="/sentei-jiki/" className="text-[#2D7F3E] underline">庭木の剪定時期の基本</Link>にまとめています。木を1本単位で小さく整える場合、剪定110番は剪定1本4,000円〜（税込・出張費は地域により別途の場合あり）の掲載料金で、見積もりは無料です。家より高くなった木を切り分けて運び出す場合は、伐採110番に処分まで一括で相談できます。くらしのマーケットでは、予約前に隣家との位置関係が分かる写真を送って、足場の置き方や作業の時間帯をメッセージで相談してから予約できます。
          </p>

          {/* 3 */}
          <H2 id="hachi" num="3">路地に並べてきた鉢植え・プランターは「減らす・地面に下ろす・手放す」に分けてから依頼する</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            尼崎の下町の路地には、家の前に鉢植えやプランターを並べて花や木を育てる家が多く、長年のうちに鉢の数が増え、鉢の中で木が大きくなりすぎたり、置いたまま動かせなくなったりしていることがあります。鉢の庭の手入れは、地面に植えた木とは違い、<Hl>「減らす」「地面に下ろす」「手放す」のどれにするかを鉢ごとに決める</Hl>ところから始まります。全部をそのままの形で整えようとするより、残す鉢を絞ったほうが、その後の水やりも植え替えも軽くなります。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            「減らす」は、手のかかる鉢や似た植物の鉢を整理して、世話をする数を絞ることです。「地面に下ろす」は、鉢の中で根が詰まった木を、庭の地面に植え替えることで、考え方は<Link href="/hachiue-jiue-uekae/" className="text-[#2D7F3E] underline">鉢植えから地植えへの植え替え</Link>にまとめています。ただし、壁を接した家の小さな地面では根の広がる余地と隣との距離が限られるため、下ろす木は将来の大きさを見て選びます。「手放す」は、枯れた株や不要になった鉢と土を処分することで、<Link href="/uekibachi-planter-shobun/" className="text-[#2D7F3E] underline">植木鉢・プランターの処分方法</Link>に鉢の材質ごとの出し方をまとめています。室内から出した観葉植物の扱いは<Link href="/kanyo-shokubutsu-soto/" className="text-[#2D7F3E] underline">観葉植物を屋外で育てる注意点</Link>、手のかからない鉢に切り替える考え方は<Link href="/taniku-shokubutsu-niwa-ue/" className="text-[#2D7F3E] underline">多肉植物の庭植えの基本</Link>を参考にしてください。残す鉢の水やりは<Link href="/niwaki-mizuyari/" className="text-[#2D7F3E] underline">庭木の水やりの基本</Link>にまとめています。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            鉢を並べる路地は、住む人の通り道でもあります。<Hl>鉢が路地にはみ出して通りにくくなっていないか、路地が公道なのか数軒で共有する私道なのか</Hl>を確かめ、通る幅を保てる並べ方に改めてください。庭業者に依頼できるのは、鉢の中の木の剪定や植え替え、不要な鉢と土の処分までで、鉢の数と土の量で処分費が変わるため、見積もりで分けて確認します。鉢の木を1本単位で整える場合は剪定110番、鉢の中で大きくなりすぎた木を切って処分する場合は伐採110番、鉢と土の処分を含む片付けを口コミで選んだ業者に依頼する場合はくらしのマーケットが向いています。
          </p>

          {/* 4 */}
          <H2 id="roji" num="4">木造の家が密集する街区の庭木は「路地をふさがない高さと張り出し」を基準に整える</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            尼崎には、木造の家が細い路地に沿って密に建ち並ぶ街区があります。こうした街区では、路地が住む人の通り道であると同時に、いざというときの避難や消防の通り道にもなります。庭木の手入れで基準とすべきなのは、<Hl>路地をふさがない高さと張り出し</Hl>です。路地に張り出した枝が人の頭の高さにある、切った枝葉を路地に積んだままにしている、枯れ枝が家のそばにたまっている、といった状態は、日常の通りにくさだけでなく、いざというときの妨げにもなります。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            手入れの目安は、路地側の枝を歩く人や自転車の人の頭より高い位置で切り、自分の家の壁面より外に出ない範囲に整えることです。枯れた木や枯れ枝は、風で落ちる前に早めに片付けるのが基本で、枯れたかどうかの見極めは<Link href="/niwaki-kareta/" className="text-[#2D7F3E] underline">庭木が枯れたかどうかの見分け方</Link>、高い木の危険の見つけ方は<Link href="/takagi-sentei-kiken/" className="text-[#2D7F3E] underline">高木剪定の危険と業者に依頼する判断</Link>にまとめています。落ち葉が路地の側溝や排水桝をふさがないよう、<Link href="/ochiba-taisaku/" className="text-[#2D7F3E] underline">落ち葉対策の基本</Link>と<Link href="/haisuimasu-tenken/" className="text-[#2D7F3E] underline">排水桝の点検の基本</Link>もあわせてご確認ください。切った枝葉は当日のうちに運び出すのが基本で、運び出しと処分の選択肢は<Link href="/senteieda-shobun/" className="text-[#2D7F3E] underline">剪定枝・刈り草の処分方法</Link>をご覧ください。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            路地に面した木を減らして、目隠しをフェンスに切り替える選択肢もあります。比較は<Link href="/ikegaki-fence-hikaku/" className="text-[#2D7F3E] underline">生垣とフェンスの比較</Link>、木で目隠しを続ける場合は<Link href="/mekakushi-niwaki/" className="text-[#2D7F3E] underline">目隠しになる庭木の選び方</Link>を参考にしてください。夜の路地の見え方は<Link href="/niwa-shomei-keikaku/" className="text-[#2D7F3E] underline">庭の照明計画の基本</Link>と<Link href="/niwa-bohan/" className="text-[#2D7F3E] underline">庭の防犯対策の基本</Link>にまとめています。歩道側の街路樹や植樹帯は道路を管理する自治体の担当で、庭業者に依頼して切ることはできません。<Hl>路地をふさぐほど大きくなった木を整理する場合は、切り分けて運び出す方法から相談できる伐採110番</Hl>、枝が通り道に出ない状態を毎年保つ場合はsmileガーデンの定額制の年間管理プランのように回数と時期を決めて任せる形が向いています。
          </p>

          {/* 5 */}
          <H2 id="jitensha" num="5">平坦で自転車で暮らす街の庭は「自転車の置き場と出し入れの動線」を基準に木と草の手入れ範囲を決める</H2>
          <p className="leading-loose mb-4 text-[#4a5443]">
            尼崎は市内のほとんどが平坦で、駅や買い物、通勤・通学に自転車を使う暮らしが根づいた街です。家の敷地の中でも、玄関先や庭の一角が自転車の置き場になっていることが多く、<Hl>自転車を出し入れする動線に枝や草がかかると、毎日の小さな不便が積み重なります</Hl>。庭の手入れを依頼する際は、木や草の状態から考えるより、自転車の置き場と出し入れの動線を先に決めて、そこにかかる木と草を「手入れの範囲」に入れるほうが、依頼する内容が明確になります。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            動線の足元は、門から置き場までの幅を決めて、その範囲を面で覆うのが基本です。刈った後に防草シートを敷いて砂利で覆うと、草が生えにくくなり、雨の日の泥はねも減ります。考え方は<Link href="/jitensha-okiba-dosen/" className="text-[#2D7F3E] underline">自転車置き場と動線の考え方</Link>、覆い方は<Link href="/bousou-sheet/" className="text-[#2D7F3E] underline">防草シートの基礎知識</Link>と<Link href="/jarishiki/" className="text-[#2D7F3E] underline">砂利敷きの基本</Link>、草が生えにくい仕上げは<Link href="/zasso-haenikui-niwa/" className="text-[#2D7F3E] underline">雑草が生えにくい庭の作り方</Link>、雨の日の足元は<Link href="/niwa-doma-concrete/" className="text-[#2D7F3E] underline">庭の土間・コンクリートの考え方</Link>にまとめています。車も停める家の場合は<Link href="/carport-mawari-shokusai/" className="text-[#2D7F3E] underline">カーポートまわりの植栽の考え方</Link>を参考にしてください。<Hl>面で草を片付ける場合、草刈り110番は1平米163円〜（税込）の面積単価で範囲を決めて依頼でき、草刈り後の防草シート施工も相談できます</Hl>。
          </p>
          <p className="leading-loose mb-4 text-[#4a5443]">
            動線にかかる木は、ハンドルやかごに枝が当たらない高さと、サドルに落ち葉や実、虫が落ちない樹種で考えます。落ち葉の少ない木への入れ替えは<Link href="/ochiba-sukunai-niwaki/" className="text-[#2D7F3E] underline">落ち葉の少ない庭木の選び方</Link>、毛虫が付きやすい木の注意は<Link href="/kemushi-chui/" className="text-[#2D7F3E] underline">庭木の毛虫の注意点</Link>、置き場のそばにできた蜂の巣の扱いは<Link href="/niwaki-hachinosu/" className="text-[#2D7F3E] underline">庭木の蜂の巣への対処</Link>にまとめています。自転車を家の裏手に置いている場合は、裏手の通路の幅を保つことが手入れの目的になり、動線にかかる木を1本単位で小さく整える場合は、剪定110番が向いています。毎年同じ時期に動線を整える場合は、smileガーデンの定額制の年間管理プランで回数と時期を決めて任せる方法もあります。
          </p>

          {/* 地域固有の公式情報（2026-12-09 確認） */}
          <section id="chiiki-sentei" className="scroll-mt-20 mt-14 mb-10 rounded-2xl border border-[#bfe0b8] bg-[#f1f9ee] p-5 md:p-6">
            <h2 className="text-lg md:text-xl font-bold text-[#33402f] mb-4 leading-snug">尼崎市で剪定した枝・落ち葉を出すとき（市の公式情報）</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-[#4a5443] mb-4">
              <li className="leading-loose">尼崎市のごみ分別辞典では、枝葉類（落ち葉・剪定枝を含む）は燃やすごみです。1回に出せるのは指定袋大2袋までで、一度に多量に出す場合は「臨時ごみ」として出すよう案内されています。</li>
              <li className="leading-loose">臨時ごみは有料・申込制で、家庭ごみ案内センター（06-6374-9999）への電話かインターネットで事前に収集日を予約します。土曜・日曜は収集しません。</li>
              <li className="leading-loose">自分でごみを持ち込む場合、自宅の庭木を剪定した木は長さ50センチメートル以下・太さ10センチメートル以下に切り、剪定した木くずや草は透明か半透明の袋に入れて持ち込みます。</li>
              <li className="leading-loose">請負などの事業活動に伴って生じるごみは市の臨時ごみでは収集しません。業者に剪定を頼む場合は、出た枝を業者が持ち帰るのかを見積もりの段階で確かめておくと迷いません。</li>
            </ul>
            <p className="text-xs md:text-sm leading-relaxed text-[#6b7563]">
              出典：<a href="https://www.city.amagasaki.hyogo.jp/kurashi/gomi/manner/dasikata/1037516.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">尼崎市「ごみ分別辞典」</a>、<a href="https://www.city.amagasaki.hyogo.jp/kurashi/gomi/manner/bunbetu/036_rinji.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">尼崎市「臨時ごみ（有料・申込制）」</a>、<a href="https://www.city.amagasaki.hyogo.jp/kurashi/gomi/seido/1040112/index.html" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">尼崎市「家庭から出たごみを持ち込む場合」</a>（いずれも2026年12月9日確認）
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
          <H2 id="faq" num="7">尼崎の庭業者でよくある質問</H2>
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
            尼崎で剪定・伐採・草刈りを依頼できる主要な庭業者を比較しました。路地に張り出した木を1本単位で小さく整える場合は樹種別の目安がある剪定110番、自転車置き場のまわりや家の裏手の草を範囲を決めて片付ける場合は面積単価が分かりやすい草刈り110番、路地をふさぐほど大きくなった木や、壁を接した家で家より高くなった木の整理には処分まで一括で対応する伐採110番、路地に面した庭を枝が通り道に出ない状態で毎年保つ場合はsmileガーデン、隣家との位置関係や作業の条件を写真で相談してから依頼する場合はくらしのマーケットというように、目的によって適したサービスは異なります。大手企業のサービスを希望する方は、ダスキンも選択肢となります。
          </p>
          <p className="leading-loose mb-8 text-[#4a5443]">
            平坦な街に工場と住宅と下町の路地が隣り合う尼崎では、「隣と路地をどう共有するか」を先に決めることが依頼の出発点になります。壁を接した家では足場と振動と枝の落ちる先を隣と共有する前提で段取りすること、路地の鉢植えは減らす・地面に下ろす・手放すに分けてから依頼すること、木造の家が密集する街区では路地をふさがない高さと張り出しを基準に木を整えること、自転車で暮らす家では置き場と動線を基準に手入れの範囲を決めること、そして処分費・出張費を含めた総額を作業前に確認することが、業者選びで共通して押さえておきたい点です。本記事の比較を参考に、庭の状況に合った業者をお選びください。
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
              {["尼崎", "剪定", "伐採", "草刈り", "業者比較", "エリア別"].map((t) => (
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
                { href: "/sentei-irai-junbi/", label: "庭木の剪定を依頼する前の準備" },
                { href: "/uekibachi-planter-shobun/", label: "植木鉢・プランターの処分方法" },
                { href: "/jitensha-okiba-dosen/", label: "自転車置き場と動線の考え方" },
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
