import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/chadokuga-kujo/";
const A = "text-[#2D7F3E] underline";
const YOKOHAMA = "https://www.city.yokohama.lg.jp/kenko-iryo-fukushi/kenko-iryo/eiken/kankyoeisei/gaichu/niwaki.html";
const FUKUOKA = "https://www.pref.fukuoka.lg.jp/uploaded/life/805964_62798281_misc.pdf";
const NILIM = "https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0669pdf/ks066916.pdf";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const SETAGAYA = "https://www.city.setagaya.lg.jp/documents/4728/29589_5.pdf";
const YAMATO = "https://www.city.yamato.lg.jp/material/files/group/26/000050757.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "チャドクガの駆除は葉裏に固まっているうちに｜幼虫の時期は年2回、枝葉ごと袋に切り落とす｜お庭のミカタ",
  },
  description:
    "チャドクガの駆除の時期と手順を、横浜市衛生研究所・国土技術政策総合研究所・福岡県・熊本市・世田谷区・大和市の6つの資料で比べました。幼虫が出る月の違い、枝葉ごと袋に切り落とす方法、冬の卵の取り除き方をまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "チャドクガの駆除",
    description:
      "横浜市は、虫のいる枝や葉の下に大きい袋を置き、袋の中に切り落とす方法を案内しています。幼虫の時期は6資料とも年2回です。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: string[][] = [
  ["国土技術政策総合研究所", "4〜6月", "7〜9月", "4月下旬にふ化。枝や葉裏の卵の塊で冬を越す"],
  ["横浜市衛生研究所", "5〜6月", "9〜10月", "卵で冬を越す。さなぎになる前には離れ離れになる"],
  ["福岡県", "5〜6月", "8〜9月", "成虫の羽化は6〜7月と10〜11月。土中で蛹になる"],
  ["熊本市", "6月頃", "10月頃", "触れると大変かゆく、しばらく続く"],
  ["大和市（園芸相談）", "6月頃", "7月下旬〜8月頃", "6月の発生が多いと8〜9月に大発生する"],
  ["世田谷区", "4〜9月の間に年2回", "（同左）", "発生初期は葉裏に群生し、その後は木全体に分散する"],
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">資料</th>
          <th className="border px-2 py-2 text-left">1回目</th>
          <th className="border px-2 py-2 text-left">2回目</th>
          <th className="border px-2 py-2 text-left">あわせて書かれている内容</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.join("|")}>
            {r.map((c, i) => (
              <td key={i} className="border px-2 py-2">{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年12月13日に6つの資料を開き、幼虫または発生の時期として書かれた月を当サイトで並べました。大和市の資料には「6月上旬頃と7月下旬頃」「6月頃と8月頃」の2通りの回答があるため、幅で記載しています。地域と年によって前後します。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "chadokuga-kujo",
  published: "2026-12-13",
  updatedLabel: "2026年12月13日",
  h1: "チャドクガの駆除は葉裏に固まっているうちに｜幼虫の時期は年2回、枝葉ごと袋に切り落とす",
  breadcrumbLabel: "チャドクガの駆除",
  tagChips: ["チャドクガ", "ツバキ", "サザンカ", "毛虫", "駆除時期"],
  ldHeadline: "チャドクガの駆除は葉裏に固まっているうちに｜幼虫の時期は年2回、枝葉ごと袋に切り落とす",
  ldDescription:
    "チャドクガの幼虫の発生時期と駆除の手順を、国と自治体の6つの資料で比較した記事です。",
  lead: (
    <>
      <p className="mb-4">
        チャドクガは、ツバキやサザンカの葉を食べる毛虫です。駆除は、<Hl>幼虫が葉裏に固まっている時期に、枝葉ごと切り取る</Hl>のが基本です。横浜市衛生研究所は、<Hl>虫のいる枝や葉の下に大きい袋を置き、袋の中に切り落とす</Hl>方法を案内しています（出典：<a href={YOKOHAMA} className={A} target="_blank" rel="noopener noreferrer">横浜市 5月、6月の庭木の手入れにはご注意！（チャドクガ）</a>、2026年12月13日確認）。
      </p>
      <p>
        幼虫が出るのは年2回で、月を分けて書いている5つの資料では、1回目が4〜6月、2回目が7〜10月に入ります。本記事では、資料ごとの時期の違いと、夏と冬それぞれの取り除き方を整理します。
      </p>
    </>
  ),
  conclusionTitle: "5月に入ったらツバキ・サザンカの葉裏を見て、固まった幼虫を枝ごと袋に落とします。2回目は8〜9月に確認し、冬は葉裏の卵の塊を取り除きます。",
  conclusionBody: (
    <>
      <p>幼虫が見られる時期を資料ごとに並べると、次のとおりです。</p>
      {table}
      <p className="mt-4">
        2回目の時期は資料によって7月から10月まで開きがあります。<Hl>8月のお盆前後と9月中旬の2度、葉裏を見る</Hl>ようにすると、どの資料の時期にも対応しやすくなります（当サイトの整理）。
      </p>
    </>
  ),
  basicsHeading: "チャドクガを駆除する前に確認したい5つの点",
  basicsIntro: <p>作業中の接触を防ぐうえで関係の深い内容を選びました。</p>,
  basicsLabel: "要点",
  basics: [
    {
      title: "毒の毛は、幼虫以外にも付いている",
      desc: "福岡県の資料は、成虫・幼虫・マユ・卵の塊のいずれも毒刺毛を持つとしています。横浜市は、脱ぎ捨てた皮にも毒針が付いていて、風で飛ぶこともあるとしています。",
    },
    {
      title: "小さいうちは1枚の葉に並んでいる",
      desc: "大和市の園芸相談は、3令位までは1枚の葉に並んで付き、3令の後半から木全体に広がると回答しています。この段階を過ぎると、世田谷区も個人での駆除は難しくなるとしています。",
    },
    {
      title: "見る場所は、低い位置の葉裏",
      desc: "大和市は、高さ1〜1.5m位の葉裏に産卵するとしています。脚立に乗らなくても見られる高さから確認を始められます。",
    },
    {
      title: "食べ跡で時期が分かる",
      desc: "国総研によると、1回目の幼虫は新葉を食べ、2回目の幼虫は初めに葉の表皮を残して食べるため、円形の褐色の跡が残ります。",
    },
    {
      title: "ツバキとサザンカ以外にも付く",
      desc: "福岡県はチャやナツツバキ、熊本市はヒメシャラを挙げています。福岡県は、異常発生するとサクラ、コナラ、クリなども食害するとしています。",
    },
  ],
  stepsHeading: "枝葉ごと取り除く手順",
  stepsIntro: <p>横浜市衛生研究所の案内を中心に、準備から後片付けまでを並べました。</p>,
  steps: [
    {
      title: "肌を出さない服装にする",
      desc: "長袖、長ズボン、手袋、帽子、保護めがねを着けます。風のある日は毛が飛ぶおそれがあるため、作業日を変えます。",
    },
    {
      title: "枝の下に大きい袋を置く",
      desc: "横浜市は、幼虫がわずかな振動で葉や枝から離れ、糸を引いて落ちるとしています。枝に触れる前に袋の位置を決めます。",
    },
    {
      title: "幼虫の付いた枝や葉を、袋の中へ切り落とす",
      desc: "枝を揺らさないよう、付け根を一度で切ります。袋の外に落ちた幼虫は、割り箸でつまんで袋に入れます。",
    },
    {
      title: "周りの枝を見直し、袋を閉じて処分する",
      desc: "切り取った枝の近くの葉裏も確認します。袋の口を閉じ、お住まいの自治体の区分に従って出します。",
    },
    {
      title: "冬の間に、葉裏の卵の塊を取り除く",
      desc: "国総研と福岡県は、枝や葉裏の卵の塊で冬を越すとしています。卵の塊にも毒の毛があるため、冬でも手袋を着け、葉ごと取り除きます。",
    },
  ],
  ngHeading: "チャドクガの駆除で避けたいこと",
  ngs: [
    {
      title: "枝をたたく、揺らすことは避けます",
      desc: "幼虫が散らばって落ち、取り残しと接触の両方が増えます。",
    },
    {
      title: "死骸や抜け殻を素手で片付けることは避けます",
      desc: "毒の毛は死んだ後も残ります。薬剤を使った後も、落ちた幼虫と抜け殻は手袋を着けて集めます。",
    },
    {
      title: "幼虫がいない時期の薬剤散布は避けます",
      desc: "大和市は、薬剤散布は虫を見てから行えばよく、虫が小さいうちに行うのが大事と回答しています。薬剤を使う場合は、農薬のラベルで対象の樹木と害虫を確認してください。",
    },
    {
      title: "生垣の刈り込みを、確認なしで始めることは避けます",
      desc: "5〜6月と8〜10月は、刈り込みの前に葉裏を見ます。刈払いの機械で幼虫ごと切ると、毒の毛が飛び散るおそれがあります。",
    },
  ],
  proHeading: "業者に頼む目安と費用の確認",
  proParas: [
    <p key="1">
      世田谷区は、幼虫が木全体に分散すると個人での駆除は難しくなるとしています（出典：<a href={SETAGAYA} className={A} target="_blank" rel="noopener noreferrer">世田谷区 植栽ガイドブック「3 維持・管理」（PDF）</a>、2026年12月13日確認）。木全体に広がっている場合、2mを超える高さに付いている場合、生垣の長い区間に出ている場合は、業者への相談が目安です。見積もりでは、切り取りと薬剤散布のどちらで行うか、落ちた幼虫の回収まで含むかを確認してください。
    </p>,
    <p key="2">
      時期と生態の出典は<a href={NILIM} className={A} target="_blank" rel="noopener noreferrer">国総研 資料第669号 街路樹に見られる害虫（PDF）</a>、<a href={FUKUOKA} className={A} target="_blank" rel="noopener noreferrer">福岡県 花き花木の病害虫・雑草の発生生態と防除（PDF）</a>、<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a>、<a href={YAMATO} className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例《庭木》（PDF）</a>です（いずれも同日確認）。
    </p>,
    <p key="3">
      世田谷区は、枝を剪定しておくと駆除しやすく、発生の予防にもなるとしています。剪定の時期は<Link href="/tsubaki-sazanka-teire/" className={A}>ツバキ・サザンカの手入れ</Link>、触れてしまったときの対応は<Link href="/kemushi-chui/" className={A}>毛虫に触れたときの注意と予防</Link>で確認できます。
    </p>,
  ],
  ctaHeading: "チャドクガの駆除を業者に相談する",
  ctaText: "木全体に広がった場合や高い枝の作業は、庭木の害虫に対応する業者を比較して相談できます。",
  faqHeading: "チャドクガの駆除でよくある質問",
  faqs: [
    {
      q: "チャドクガの時期はいつですか？",
      a: "幼虫は年2回です。国総研は4〜6月と7〜9月、横浜市は5〜6月と9〜10月、福岡県は5〜6月と8〜9月としています。",
    },
    {
      q: "毒針毛に触れたらどうすればよいですか？",
      a: "横浜市は、水道水を勢いよく流し、ガムテープで押さえてはがす操作を繰り返し、再び水で流すよう案内しています。痛みが残り、赤くはれて湿疹が出た場合は医師に相談してください。",
    },
    {
      q: "放置するとどうなりますか？",
      a: "国総研は、葉を食い尽くすことがあるとしています。大和市は、6月の発生が多いと8〜9月に大発生するとしています。",
    },
    {
      q: "冬にできる対策はありますか？",
      a: "葉裏の卵の塊を、葉ごと取り除きます。卵の塊にも毒の毛があるため、手袋を着けて作業してください。",
    },
    {
      q: "ツバキを植えていなければ出ませんか？",
      a: "チャやナツツバキ、ヒメシャラにも付きます。庭にツバキ科の木があれば、同じ時期に葉裏を確認してください。",
    },
  ],
  related: [
    { href: "/taiwan-kidokuga/", label: "タイワンキドクガ", desc: "沖縄などに分布する毛虫" },
    { href: "/kemushi-chui/", label: "毛虫に触れたときの注意と予防", desc: "初期対応と医療機関に相談する目安" },
    { href: "/iraga-yochu/", label: "イラガの幼虫", desc: "緑色のとげのある幼虫とマユの取り方" },
    { href: "/tsubaki-sazanka-teire/", label: "ツバキ・サザンカの手入れ", desc: "剪定の時期と花芽の残し方" },
    { href: "/natsutsubaki-sentei/", label: "ナツツバキの剪定", desc: "同じツバキ科の落葉樹" },
    { href: "/niwaki-shodoku-gyosha-handan/", label: "庭木の消毒を業者に頼む判断", desc: "自分で行う範囲と依頼の目安" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
