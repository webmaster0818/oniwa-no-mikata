import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/smoketree-sentei/";
const A = "text-[#2D7F3E] underline";
const TOYAMA = "https://www.bgtym.org/fgbank/_wp/wp-content/uploads/2019/03/niwaki38.pdf";
const NIIGATA = "https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=364";

export const metadata: Metadata = {
  title: { absolute: "スモークツリーの剪定｜時期は落葉期の12〜2月。弱い枝を抜き、伸びすぎた枝は分かれ目で切る｜お庭のミカタ" },
  description: "スモークツリー（ケムリノキ）の剪定時期（12〜2月）、強剪定を避ける理由、ふところ枝・枝先・伸びすぎた枝の切り方を、花と緑の銀行（富山県）の樹木医の解説と新潟県都市緑花センターの回答をもとに説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "スモークツリーの剪定",
    description: "スモークツリーの剪定は落葉期の12〜2月が適期です。花芽ができているため、強剪定は避けます。",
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
  slug: "smoketree-sentei",
  published: "2026-12-22",
  updatedLabel: "2026年12月22日",
  h1: "スモークツリーの剪定｜時期は落葉している12〜2月、強く切らずに枝を整理する",
  breadcrumbLabel: "スモークツリーの剪定",
  tagChips: ["スモークツリー", "ケムリノキ", "ウルシ科", "落葉低木", "花は5〜6月"],
  ldHeadline: "スモークツリーの剪定｜時期は落葉している12〜2月、強く切らずに枝を整理する",
  ldDescription: "スモークツリーの剪定は落葉期の12〜2月が適期です。花芽ができているため、強剪定は避けます。",
  lead: (<>
    <p className="mb-4">スモークツリー（和名ケムリノキ）の剪定は、葉が落ちている<Hl>12〜2月ごろ</Hl>が適期です。富山県の公益財団法人 花と緑の銀行が発行する「花緑だより」で、樹木医が示している時期です。枝がよく伸びる木のため、樹形を整える毎年の剪定が欠かせないとしています（出典：<a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">花と緑の銀行 花緑だより208号 ケムリノキ</a>、2026年12月22日確認）。</p>
    <p className="mb-4">この時期には<Hl>すでに花芽ができている</Hl>ため、全体を短く切り詰める強剪定は避けます。弱い枝を抜き、込み合った枝先を減らし、伸びすぎた枝だけを枝分かれの位置まで戻すのが基本です。</p>
  </>),
  conclusionTitle: "落葉期に枝を整理し、花芽を残すために強剪定は避けます。",
  conclusionBody: (<><p className="mt-4">どの枝をどこで切るかを、2つの資料からまとめました。</p><>{table(["枝の状態", "切り方", "出典"], [["内側にある弱い枝（ふところ枝）", "切除する", "新潟県都市緑花センター"], ["枝先が多数に分かれた部分", "枝の位置と勢いを見て2本くらいに減らす。下の分かれ目までさかのぼって切ってもよい", "新潟県都市緑花センター"], ["伸びすぎた枝", "枝分かれの位置までさかのぼって切り詰める", "新潟県都市緑花センター"], ["木全体", "12〜2月に毎年剪定する。強剪定は避ける", "花と緑の銀行"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A スモークツリー（ケムリノキ）</a>、<a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">花と緑の銀行 花緑だより208号</a>（2026年12月22日確認）。</p></></>),
  basicsHeading: "スモークツリーの樹高・花と、枝が乱れやすい理由",
  basicsIntro: (<><p>新潟県都市緑花センターは、スモークツリーを「放置しておいて整った樹形になる種類ではない」と回答しています。形を作り込むより、乱れた枝を減らす考え方が合う木です。</p></>),
  basicsLabel: "性質",
  basics: [
    { title: "高さ3〜5mになる落葉低木", desc: "ヨーロッパ南部からヒマラヤ、中国が原産で、よく枝分かれします（花と緑の銀行）。" },
    { title: "煙のような姿になるのは雌株", desc: "花の後に花柄が糸のように伸びるのは雌株です。雄株は花柄があまり伸びず、同じ姿にはなりません（花と緑の銀行）。" },
    { title: "根が浅く、枝が細長い", desc: "強い風で木が倒れたり、枝が折れたりすることがあります（花と緑の銀行）。" },
    { title: "暑さと寒さに強い", desc: "地植えでは、植え付け直後とひどい日照りのときを除き、水やりはほとんど必要ありません（花と緑の銀行）。" },
  ],
  stepsHeading: "スモークツリーを冬に剪定する手順",
  stepsIntro: <p>葉が落ちて枝の重なりが見える時期に行います。</p>,
  steps: [
    { title: "木の内側から弱い枝を抜く", desc: "幹に近い場所で細く弱っている枝を、付け根から切ります。" },
    { title: "枝先の込み合いを減らす", desc: "先端で細かく分かれている箇所は、勢いと向きのよい枝を2本ほど残し、ほかを切ります。" },
    { title: "飛び出した枝を分かれ目まで戻す", desc: "長く伸びた枝は途中で切らず、枝分かれしている位置で切り、輪郭をそろえます。" },
    { title: "花芽の残り方を確かめて終える", desc: "離れた位置から全体を見ます。枝先をすべて切ると花芽も失うため、切る量を抑えて終えます。" },
  ],
  ngHeading: "スモークツリーの剪定で避けたいこと",
  ngs: [
    { title: "冬に強く切り詰めること", desc: "剪定の適期には花芽ができています。強く切るほど、翌年の花が減ります。" },
    { title: "何年も枝を放置すること", desc: "自然に形が整う木ではなく、枝もよく伸びます。毎年少しずつ整理します。" },
    { title: "風が直接当たる場所で枝を伸ばしたままにすること", desc: "根が浅く枝が細長いため、倒木や枝折れのおそれがあります。" },
  ],
  proHeading: "適期を過ぎて樹形が乱れているとき・病害虫が出たとき",
  proParas: [
    <p key="0">新潟県都市緑花センターの回答は、4月上旬に寄せられた「樹形が乱れて来ている」という相談に対するものです。回答では時期を限定せず、上の表の要領で枝を整理するよう案内しています。花を優先する場合は、花芽を落とす量が増えないよう、弱い枝と込み合った枝の整理にとどめます。</p>,
    <p key="1">花と緑の銀行は、病気や虫に強い木としたうえで、うどんこ病とカイガラムシが発生することがあると説明しています。葉が白くなる症状は<Link href="/niwaki-ha-shiroi/" className={A}>庭木の葉が白くなる原因</Link>、枝に付く虫は<Link href="/kaigaramushi-aburamushi/" className={A}>カイガラムシ・アブラムシの対策</Link>で確認できます。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月22日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href={TOYAMA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 花と緑の銀行「花緑だより」208号（2018年7月）庭木に利用する樹種の特徴と管理 ケムリノキ</a></li>
        <li><a href={NIIGATA} className={A} target="_blank" rel="noopener noreferrer">公益財団法人 新潟県都市緑花センター 植物Q&A スモークツリー（ケムリノキ）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "高くなったスモークツリーの剪定を業者に相談する",
  ctaText: "高さ3〜5mになる木です。脚立が必要な高さの場合は、現在の樹高と花を残したい希望を伝え、作業内容と処分費を含む見積もりを比較してご検討ください。",
  faqHeading: "スモークツリーの剪定でよくある質問",
  faqs: [
    { q: "スモークツリーの剪定時期はいつですか？", a: "落葉している12〜2月ごろです。花と緑の銀行の「花緑だより」で樹木医が示している時期です。" },
    { q: "スモークツリーを強剪定してもよいですか？", a: "避けます。剪定の適期には花芽ができているため、強く切ると花が減ります。" },
    { q: "スモークツリーに煙のような花が付かないのはなぜですか？", a: "雄株の可能性があります。花柄が糸のように伸びて煙状になるのは雌株で、雄株はあまり伸びません。冬に枝先を強く切った場合も花が減ります。" },
    { q: "スモークツリーの伸びすぎた枝はどこで切りますか？", a: "枝分かれしている位置までさかのぼって切ります。新潟県都市緑花センターの回答による方法です。" },
  ],
  related: [
    { href: "/hakuronishiki-sentei/", label: "ハクロニシキの剪定", desc: "冬の終わりの切り戻しと、春の葉色" },
    { href: "/temarishimotsuke-sentei/", label: "アメリカテマリシモツケの剪定", desc: "花後の剪定と、株の若返らせ方" },
    { href: "/lilac-sentei/", label: "ライラックの剪定", desc: "同じく花芽の位置に注意する落葉花木" },
    { href: "/kaboku-kaika-teire/", label: "花木の開花を良くする手入れ", desc: "花が咲かない原因と剪定" },
    { href: "/kyou-sentei/", label: "強剪定とは", desc: "木への負担と切った後の管理" },
    { href: "/taifu-niwaki-taisaku/", label: "庭木の台風対策", desc: "倒木と枝折れを防ぐ備え" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "樹種ごとの時期の考え方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
