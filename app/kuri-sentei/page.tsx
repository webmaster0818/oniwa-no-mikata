import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kuri-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "栗の木の剪定｜時期は12〜2月。高さは3.5m以下に抑え、中まで日を入れる｜お庭のミカタ" },
  description: "栗の木の剪定時期と切り方を解説します。剪定は葉が落ちた12〜2月に行い、込み合った枝を間引いて木の中まで日を入れます。若い木の仕立て方、大きくなった木を低くする手順、切った枝を片付ける時期も説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "栗の剪定",
    description: "栗の木の剪定時期、植えてからの年数ごとの切り方、高くなった木の下げ方、切った枝の片付け時期を、県の栽培指針と公的な園芸相談の回答をもとに整理した記事です。",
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
  slug: "kuri-sentei",
  published: "2026-12-30",
  updatedLabel: "2026年12月30日",
  h1: "栗の木の剪定｜冬に切る枝と年数ごとの仕立て方、高くなった木の下げ方",
  breadcrumbLabel: "栗の剪定",
  tagChips: ["栗", "落葉樹", "冬の剪定", "樹高を下げる", "家庭果樹"],
  ldHeadline: "栗の木の剪定｜冬に切る枝と年数ごとの仕立て方、高くなった木の下げ方",
  ldDescription: "栗の木の剪定時期、植えてからの年数ごとの切り方、高くなった木の下げ方、切った枝の片付け時期を、県の栽培指針と公的な園芸相談の回答をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">栗の木の剪定は、<Hl>12〜2月</Hl>に行います。山口県の栽培指針は、葉が落ちて休んでいるこの時期を剪定の作業にあてています（出典：<a href="https://www.pref.yamaguchi.lg.jp/uploaded/attachment/207356.pdf" className={A} target="_blank" rel="noopener noreferrer">山口県 果樹の栽培指針「くり」（PDF）</a>、2026年12月30日確認）。</p>
    <p className="mb-4">大切なのは、<Hl>木の中まで日を入れること</Hl>です。同じ指針は、実のなる枝を充実させるために、木の内側にも十分に日が当たる剪定を挙げています。この指針は農家向けのため、このページでは庭の木にも使える部分を選んで紹介します。</p>
  </>),
  conclusionTitle: "12〜2月に、込み合った枝を間引き、高さを3.5m以下に抑えます。",
  conclusionBody: (<><p className="mt-4">植えてからの年数で、切り方が変わります。</p>{table(["植えてからの年数", "冬の剪定", "ねらい"], [["2〜3年", "逆向きの枝と重なった枝を間引き、元気な枝の先を軽く切る", "骨組みになる枝を伸ばす"], ["4〜6年", "中心の込み合った枝を抜く", "下の枝に日を当てる"], ["7〜8年", "太い枝を2〜3本残し、中心の幹を抜く", "高さ4m以下の、上が開いた形にする"], ["実がなる大きさになった木", "高さを3.5m以下に抑え、込み合った枝を減らす", "実のなる枝を充実させる"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.pref.yamaguchi.lg.jp/uploaded/attachment/207356.pdf" className={A} target="_blank" rel="noopener noreferrer">山口県 果樹の栽培指針「くり」（PDF）</a>の月別作業（2026年12月30日確認）。</p></>),
  basicsHeading: "剪定に関わる栗の性質",
  basicsIntro: <p>冬に葉を落とす木です。枝が込み合って内側が陰になると、よい実のなる枝が育ちにくくなります。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "よい枝の太さは7〜8mm以上", desc: "翌年に実をつける枝は、付け根の太さが7〜8mm以上ある充実したものがよいとされています。" },
    { title: "実のなる枝は間隔をあけて残す", desc: "指針の目安は、広がった枝の面積1㎡あたり6〜8本です。" },
    { title: "幼い木は弱めに切る", desc: "若い木の剪定は、なるべく弱くします。" },
    { title: "花粉を出す別の品種が必要", desc: "農家の畑では、受粉用の品種を2割以上混ぜて植えます。庭でも、近くに違う品種があるかを確かめます。" },
  ],
  stepsHeading: "冬の剪定の手順",
  stepsIntro: <p>脚立を使う作業は1人で行わず、地面から届く範囲を中心に進めます。</p>,
  steps: [
    { title: "枯れた枝を取り除く", desc: "炭そ病の発生源になるため、最初に切って片付けます。" },
    { title: "内側に向かう枝と重なった枝を切る", desc: "付け根から切り、木の中に日が入るようにします。" },
    { title: "上の方の込み合った枝を減らす", desc: "下の枝が陰にならないようにします。" },
    { title: "実のなる枝を選んで残す", desc: "付け根が太く、充実した枝を残します。細く弱い枝を減らします。" },
    { title: "6月下旬に、勢いの強い枝を間引く", desc: "夏に真上へ強く伸びた枝を付け根から切り、日当たりと風通しを保ちます。" },
  ],
  ngHeading: "実が減る切り方と片付け",
  ngs: [
    { title: "高い木を一度に低く切ること", desc: "下の枝が育っていないうちに上を切ると、実のなる枝がなくなります。下に枝を育ててから下げます。" },
    { title: "太い枝の途中で切ること", desc: "高さを下げるときは、横に太い枝が出ている位置まで切ります。" },
    { title: "切った枝を4月までに処分すること", desc: "害虫のクリタマバチの天敵を守るため、切った枝は4月末まで残し、5月末までに片付ける方法が示されています。" },
    { title: "落ちた実とイガを残しておくこと", desc: "取り残した実は集めて処分します。イガも片付けて、害虫のすみかを減らします。" },
  ],
  proHeading: "高くなった栗の木の下げ方と、実が早く落ちる原因",
  proParas: [
    <p key="0">高くなった栗の木は、数年かけて下げます。山口県の指針は、まず上の枝を間引いて下の枝に日を当て、新しい枝を出させる方法を示しています。下の枝に実がなるようになってから、中心の幹を切り下げます。目標は3.5mです。ちょうどよい位置に太い枝がないときは、枝を育ててから順に下げます（出典：<a href="https://www.pref.yamaguchi.lg.jp/uploaded/attachment/207356.pdf" className={A} target="_blank" rel="noopener noreferrer">山口県 果樹の栽培指針「くり」（PDF）</a>）。ほかの木にも使える考え方は<Link href="/niwaki-hikuku-suru/" className={A}>庭木を低くする方法</Link>で説明しています。</p>,
    <p key="1">8月に実が落ちるときは、虫の被害が考えられます。新潟県都市緑花センターは、8月中旬の相談に、実の中に入るモモノマダラメイガが原因と回答しています。秋に季節外れの花が咲いた相談では、咲いた分だけ翌年の花芽が減るものの、今の実の養分を奪うほどの影響はないとしています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=205" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「クリ」</a>）。</p>,
    <p key="2">品種によって、炭そ病の出やすさが違います。山口県の指針では、銀寄・岸根・石鎚で発生が少なく、国見・丹沢で多いとしています。苗を植えるときは、幅1m、深さ60cmの穴を掘り、深植えを避けます。植えた苗は、地面から60cmの高さで切り返します（出典：<a href="https://www.pref.yamaguchi.lg.jp/uploaded/attachment/207356.pdf" className={A} target="_blank" rel="noopener noreferrer">山口県 果樹の栽培指針「くり」（PDF）</a>）。真上に伸びる枝の扱いは<Link href="/tochoushi-sentei/" className={A}>徒長枝の剪定</Link>をご覧ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月30日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.pref.yamaguchi.lg.jp/uploaded/attachment/207356.pdf" className={A} target="_blank" rel="noopener noreferrer">山口県 果樹の栽培指針「くり」（PDF）</a>（農家向けの指針）</li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=205" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「クリ」</a>（8月中旬・10月中旬受付の回答）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "高くなった栗の木の剪定を業者に相談する",
  ctaText: "木の高さ、幹の太さ、隣の家や道路との距離を伝えます。数年に分けて下げる方法に対応しているか、切った枝の処分まで含まれるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "栗の剪定でよくある質問",
  faqs: [
    { q: "栗の木の剪定時期はいつですか？", a: "葉が落ちている12〜2月です。6月下旬には、勢いの強い枝を間引きます。" },
    { q: "栗の木はどのくらいの高さに抑えますか？", a: "山口県の指針は、実がなる大きさの木で3.5m以下を目安にしています。" },
    { q: "高くなった木を一度に低くできますか？", a: "避けます。下の枝を育ててから、太い枝のある位置まで順に切り下げます。" },
    { q: "切った枝はすぐ捨ててよいですか？", a: "害虫の天敵を守るため、4月末まで残し、5月末までに片付ける方法があります。" },
    { q: "8月に実が落ちるのはなぜですか？", a: "実の中に入る虫の被害が考えられます。落ちた実は集めて処分します。" },
  ],
  related: [
    { href: "/kurumi-sodatekata/", label: "くるみの木の育て方", desc: "必要な広さと、収穫までの年数" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/niwaki-hikuku-suru/", label: "庭木を低くする方法", desc: "芯止めと切り下げの限界" },
    { href: "/tochoushi-sentei/", label: "徒長枝の剪定", desc: "勢いよく伸びた枝の切り方" },
    { href: "/momo-sentei/", label: "桃の剪定", desc: "実を残すための冬の切り方" },
    { href: "/ringo-sentei/", label: "りんごの剪定", desc: "切る枝の見分け方と若い木の仕立て方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
