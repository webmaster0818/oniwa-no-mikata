import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/bara-sashiki/";
const A = "text-[#2D7F3E] underline";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=515";
const MAFF = "https://www.maff.go.jp/j/kanbo/tizai/brand/syubyo_top/faq.html";

export const metadata: Metadata = {
  title: { absolute: "バラの挿し木｜鉛筆より少し細い枝を2〜3節で切り、トゲは残す。発根後は翌春まで育てる｜お庭のミカタ" },
  description: "バラの挿し木に使う枝の太さと長さ、トゲの扱い、発根後の液肥と植え替え、穂先が枯れ込んだときの対処を、新潟県都市緑花センターの回答をもとに解説します。接ぎ木の台木と、増やした苗を譲る前に確認する種苗法の決まりも説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "バラの挿し木",
    description: "バラの挿し木に使う枝、発根後の管理、接ぎ木の台木、登録品種の扱いを、新潟県都市緑花センターと農林水産省の資料をもとに整理した記事です。",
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
  slug: "bara-sashiki",
  published: "2026-12-23",
  updatedLabel: "2026年12月23日",
  h1: "バラの挿し木｜枝の選び方・発根後の育て方と、接ぎ木の台木",
  breadcrumbLabel: "バラの挿し木",
  tagChips: ["バラ", "挿し木", "接ぎ木", "台木", "登録品種"],
  ldHeadline: "バラの挿し木｜枝の選び方・発根後の育て方と、接ぎ木の台木",
  ldDescription: "バラの挿し木に使う枝、発根後の管理、接ぎ木の台木、登録品種の扱いを、新潟県都市緑花センターと農林水産省の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">バラの挿し木には、<Hl>鉛筆より少し細い枝を2〜3節ごとに切った穂</Hl>を使います。これは、モッコウバラの挿し木についての相談に、新潟県都市緑花センターが示した目安です。トゲは発根に影響しないため、<Hl>取らずに残します</Hl>（出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A「バラ」</a>、2026年12月23日確認）。</p>
    <p className="mb-4">根が出た後は急いで植え替えず、薄めた液肥を月2〜3回与えて育て、<Hl>翌年の春に植え替えます</Hl>。増やした苗を人に譲る場合は、品種が種苗法の登録品種かどうかを先に確かめます。今回確認した回答には、挿す時期と用土の記載がありません。この2点は、庭木全般の資料をまとめた<Link href="/sashiki-yarikata/" className={A}>挿し木のやり方</Link>をご覧ください。</p>
  </>),
  conclusionTitle: "穂の準備から植え替えまでは、傷を増やさず、根が伸びるまで待つことが基本です。",
  conclusionBody: (<><p className="mt-4">新潟県都市緑花センターに寄せられた相談と回答を、作業の順に並べ替えました。</p><>{table(["作業", "回答の内容", "相談の受付時期"], [["穂を切る", "鉛筆くらいの太さより少し細い枝を、2〜3節ごとに切る（モッコウバラ）", "6月中旬"], ["トゲの扱い", "発根への影響はない。余計な傷を避けるため、そのまま挿す", "6月中旬"], ["穂先が枯れてきたとき", "枯れ込みのない緑色の部分まで切り戻し、切り口に殺菌剤を散布する", "9月上旬"], ["発根した後", "薄めた液肥を月2〜3回与え、根が十分に伸びるまで育てる", "9月上旬"], ["植え替え", "急がない。翌年の春でもよい", "9月上旬"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A「バラ」</a>（2026年12月23日確認）。右の列は相談を受け付けた時期で、作業の適期を示すものではありません。</p></></>),
  basicsHeading: "挿し木と接ぎ木の違い",
  basicsIntro: (<><p>挿し木は枝から直接根を出させる方法、接ぎ木は別の株（台木）の根に枝をつなぐ方法です。新潟県都市緑花センターの回答には、両方の相談が載っています。</p></>),
  basicsLabel: "基本",
  basics: [
    { title: "接ぎ木の台木にはノイバラが使われる", desc: "台木は一般に販売されていないため、増やす人が種から育てるか、挿し木で用意すると回答しています。" },
    { title: "台木は幹を1本に絞って太らせる", desc: "ノイバラの苗の枝数ばかり増えて太らないという相談には、主幹以外の芽を早めにかき取り、枝を出させないよう案内しています。" },
    { title: "接ぐ位置はなるべく低くする", desc: "台木から出る芽を抑える意味もあり、切り接ぎでも芽接ぎでも、接ぐ部分は下のほうにします。" },
    { title: "家庭で始めやすいのは挿し木", desc: "接ぎ木は、台木を育てる作業から始まります。株を1〜2本増やす目的であれば、台木のいらない挿し木のほうが準備が少なく済みます。この比較は当サイトの整理です。" },
  ],
  stepsHeading: "バラを挿し木で増やす手順",
  stepsIntro: <p>穂の扱いと発根後の管理は新潟県都市緑花センターの回答、品種の確認は農林水産省の説明をもとにしています。</p>,
  steps: [
    { title: "品種名を確かめる", desc: "苗のラベルで品種名を確認します。増やした苗を譲る予定がある場合は、登録品種かどうかも調べます。" },
    { title: "元気な枝を選んで切る", desc: "病気の斑点や枯れ込みのない枝を選び、鉛筆より少し細い部分を2〜3節ごとに切り分けます。" },
    { title: "トゲを残したまま挿す", desc: "トゲを折り取ると傷が増えます。扱いにくいときは、厚手の手袋で手を保護します。" },
    { title: "穂先の色を見て切り戻す", desc: "先端から茶色く枯れてきたら、緑色の部分まで切り戻します。" },
    { title: "翌春まで育てて植え替える", desc: "根が十分に伸びるまでは薄い液肥で育て、翌年の春に鉢や庭へ移します。" },
  ],
  ngHeading: "バラの挿し木で避けたいこと",
  ngs: [
    { title: "根が出てすぐに植え替えること", desc: "回答では、植え替えは急がなくてよいとされています。根が少ないうちに動かすと、伸び始めた根を傷めます。" },
    { title: "病気の疑いがある穂を残すこと", desc: "穂先の枯れ込みがキャンカー（枝枯れを起こす病気）によるものであれば、至急処分したほうがよいとされています。" },
    { title: "根にコブのある株から増やすこと", desc: "根のコブは根頭がんしゅ病と回答されています。よい防除法はなく、株は廃棄の対象です。症状の見分け方は、バラが枯れる原因の記事で説明しています。" },
  ],
  proHeading: "増やしたバラを人に譲る前に確認すること",
  proParas: [
    <p key="0">品種登録されたバラには「育成者権」があります。農林水産省は、<Hl>個人的または家庭的な利用には育成者権の効力は及ばない</Hl>としています。自宅の庭で楽しむための挿し木は、この範囲と考えられます。一方、許諾を得ずに登録品種を増やしてフリマサイトなどに出品する行為は、種苗法違反と説明しています（出典：<a href={MAFF} className={A} target="_blank" rel="noopener noreferrer">農林水産省「種苗法に関する一般的なご質問」</a>、2026年12月23日確認）。</p>,
    <p key="1">無償であっても注意が必要です。同じ資料は、登録品種の種子を許諾なく「近所に配る等」した場合を、家庭的な利用とはいえない例に挙げています。登録品種か一般の品種かを区別できないときは、増やして販売しないことが推奨されています。</p>,
    <p key="2">根のコブや枝の枯れ込みは<Link href="/bara-kareru/" className={A}>バラが枯れる原因</Link>、発根した苗を鉢で育てる方法は<Link href="/bara-hachiue/" className={A}>バラの鉢植えと植え替え</Link>で解説しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月23日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A 「バラ」（質問ごとに受付時期を記載）</a></li>
        <li><a href={MAFF} className={A} target="_blank" rel="noopener noreferrer">農林水産省「種苗法に関する一般的なご質問」</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったバラの剪定や植え替えを業者に相談する",
  ctaText: "親株が大きくなりすぎている場合は、剪定や移植を庭の業者に依頼できます。品種名と株の高さを伝え、バラの作業に対応しているかを確認してください。",
  faqHeading: "バラの挿し木でよくある質問",
  faqs: [
    { q: "バラの挿し木にはどの枝を使いますか？", a: "新潟県都市緑花センターは、モッコウバラについて、鉛筆くらいの太さより少し細い枝を2〜3節ごとに切って挿すと回答しています。" },
    { q: "挿し木の前にトゲを取る必要はありますか？", a: "必要ありません。トゲの有無は発根に影響せず、傷を増やさないためにも残すほうがよいとされています。" },
    { q: "根が出たらいつ植え替えますか？", a: "翌年の春が目安です。それまでは薄めた液肥を月2〜3回与え、根を伸ばします。" },
    { q: "挿し木で増やしたバラを販売できますか？", a: "登録品種の場合は、育成者権者の許諾が必要です。登録品種かどうか分からない場合も、農林水産省は増殖と販売をしないことを推奨しています。" },
    { q: "接ぎ木用の台木は購入できますか？", a: "新潟県都市緑花センターは、一般に台木の販売はなく、ノイバラを種または挿し木から育てて使うと回答しています。" },
  ],
  related: [
    { href: "/mokkoubara-sentei/", label: "モッコウバラの剪定", desc: "初夏の花が終わった直後に切る" },
    { href: "/sashiki-yarikata/", label: "挿し木のやり方", desc: "庭木全般の時期・用土・手順" },
    { href: "/bara-hachiue/", label: "バラの鉢植えと植え替え", desc: "発根した苗を鉢で育てる" },
    { href: "/bara-kareru/", label: "バラが枯れる原因", desc: "枝の枯れ込みと根のコブ" },
    { href: "/bara-teire-kihon/", label: "庭のバラの手入れの基本", desc: "品種による違いと剪定の考え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
