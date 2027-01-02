import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/shibafu-mushi/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "芝生の虫の見分け方と駆除｜枯れ方でわかる害虫の種類と、土をめくる確かめ方｜お庭のミカタ" },
  description: "芝生に付く虫の見分け方と対策を解説します。コガネムシの幼虫、ヨトウムシやツトガの仲間、シバオサゾウムシの被害の違い、芝をめくって確かめる手順、薬を使う前の注意を、環境省と米国の大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "芝生の虫",
    description: "芝生を傷める虫の種類と被害の違い、虫がいるかを確かめる手順、対策の考え方を、環境省とフロリダ大学の資料をもとに整理した記事です。",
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
  slug: "shibafu-mushi",
  published: "2027-01-03",
  updatedLabel: "2027年1月3日",
  h1: "芝生の虫の見分け方と駆除｜枯れ方の違い、土をめくる確かめ方、薬を使う前の注意",
  breadcrumbLabel: "芝生の虫",
  tagChips: ["芝生", "害虫", "コガネムシの幼虫", "スジキリヨトウ", "シバツトガ"],
  ldHeadline: "芝生の虫の見分け方と駆除｜枯れ方の違い、土をめくる確かめ方、薬を使う前の注意",
  ldDescription: "芝生を傷める虫の種類と被害の違い、虫がいるかを確かめる手順、対策の考え方を、環境省とフロリダ大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">芝生が枯れて虫が疑われるときは、<Hl>薬をまく前に、どの虫がいるかを確かめます</Hl>。フロリダ大学は、虫の種類によって適した対策が変わること、芝生の傷みの原因は虫だけではないことを説明しています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/lawns/problems-and-solutions/lawn-insect-pests/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Lawn Insect Pests」</a>、2027年1月3日確認）。</p>
    <p className="mb-4">環境省のマニュアルでは、芝に使う生物農薬などの対象として、スジキリヨトウ、シバツトガ、タマナヤガ、コガネムシ類の幼虫、シバオサゾウムシの幼虫が挙がっています（出典：<a href="https://www.env.go.jp/content/900542686.pdf" className={A} target="_blank" rel="noopener noreferrer">環境省「公園・街路樹等病害虫・雑草管理マニュアル」</a>、同日確認）。この記事では、これらに近い虫の被害と確かめ方をまとめます。</p>
  </>),
  conclusionTitle: "枯れ方で見当をつけ、芝をめくって虫を見つけてから対策を選びます。",
  conclusionBody: (<><p className="mt-4">芝生の枯れ方と、疑われる虫をまとめました。</p>{table(["枯れ方・様子", "疑われる虫"], [["黄色くなり、芝が土から簡単にはがれる。丸まった白い幼虫がいる", "コガネムシの仲間の幼虫"], ["広い範囲が同じように食べられ、地面が見える", "ヨトウムシの仲間の幼虫"], ["夏に、短く刈りすぎたような見た目になる。葉にかじった跡がある", "ツトガの仲間の幼虫"], ["軽く引くと芝が抜け、茎の中におがくずのような粉がある", "シバオサゾウムシの仲間"], ["土の表面近くにトンネルがある", "ケラの仲間"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://gardeningsolutions.ifas.ufl.edu/lawns/problems-and-solutions/lawn-insect-pests/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Lawn Insect Pests」</a>、<a href="https://gardeningsolutions.ifas.ufl.edu/care/pests-and-diseases/pests/white-grubs/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「White Grubs」</a>（いずれも2027年1月3日確認）。米国の芝生に出る種類の解説のため、日本の虫は「仲間」として示しました。</p></>),
  basicsHeading: "芝生を傷める主な虫",
  basicsIntro: <p>食べる場所は、根、葉、茎に分かれます（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/lawns/problems-and-solutions/lawn-insect-pests/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Lawn Insect Pests」</a>）。</p>,
  basicsLabel: "虫の種類",
  basics: [
    { title: "コガネムシの仲間の幼虫", desc: "根を食べます。体を「C」の形に丸める白い幼虫で、大きな被害は夏の終わりから秋の初めに目立ちます。" },
    { title: "ヨトウムシの仲間の幼虫", desc: "葉を食べる、ガの幼虫です。フロリダ州では春と秋に被害が出ますが、芝が完全に枯れることはまれです。" },
    { title: "ツトガの仲間の幼虫", desc: "夜に葉を食べ、昼は土の表面で丸まっています。" },
    { title: "シバオサゾウムシの仲間", desc: "成虫は茎やランナーをかじり、幼虫は茎の中や根を食べます。病気や乾燥の傷みと間違えやすい虫です。" },
  ],
  stepsHeading: "芝生に虫がいるかを確かめる手順",
  stepsIntro: <p>枯れた部分の中央ではなく、緑の部分との境目を調べます。</p>,
  steps: [
    { title: "葉にかじった跡がないか見る", desc: "ひざをついて葉を近くで見ます。芝をかき分け、丸まった幼虫も探します。" },
    { title: "芝を軽く引く", desc: "簡単に抜ける場合は、根や茎が食べられているおそれがあります。" },
    { title: "芝を3方向から切る", desc: "変色した場所の端で、30cm四方ほどの3辺に、深さ5cmほどの切れ目を入れます。" },
    { title: "芝をめくって土を見る", desc: "根がほとんどなく、土の表面に丸まった白い幼虫がいれば、根を食べられたと考えられます。" },
    { title: "めくった芝を元に戻す", desc: "土に密着させ、乾かないように水をやります。" },
    { title: "見つけた虫を写真に残す", desc: "大きさと数も控えると、薬を選ぶときや業者に相談するときに役立ちます。" },
  ],
  ngHeading: "芝生の虫の対策で避けたいこと",
  ngs: [
    { title: "虫を見ないで殺虫剤をまくこと", desc: "乾燥や病気が原因なら効きません。虫を食べるハチなどの天敵を減らすこともあります。" },
    { title: "芝生全体に薬をまくこと", desc: "フロリダ大学は、被害のある場所だけに使うよう勧めています。" },
    { title: "水をやりすぎること", desc: "土が湿っていると、コガネムシの仲間の卵がかえりやすく、幼虫も生き残りやすくなります。" },
    { title: "短く刈りすぎること", desc: "芝が弱ります。芝の種類に合う高さで刈り、傷んだ後の回復を助けます。" },
  ],
  proHeading: "薬を使うときの選び方と、芝の回復",
  proParas: [
    <p key="0">環境省のマニュアルには、化学合成の殺虫剤以外の方法も載っています。<Hl>BT剤</Hl>は、細菌が作る成分を食べた虫に効く薬です。芝では、シバツトガ、スジキリヨトウ、タマナヤガが対象に挙がっています。虫に感染する<Hl>線虫の製剤</Hl>には、コガネムシ類の幼虫やシバオサゾウムシの幼虫を対象に含むものがあります（出典：<a href="https://www.env.go.jp/content/900542686.pdf" className={A} target="_blank" rel="noopener noreferrer">環境省「公園・街路樹等病害虫・雑草管理マニュアル」</a>）。</p>,
    <p key="1">同じ種類の薬でも、製品によって使える虫と植物が違います。<Hl>「芝」と虫の名前の両方が書かれている製品</Hl>かを、購入前に表示で確かめてください。マニュアルは公園や街路樹の管理向けですが、農薬の飛散を抑え、散布の前に周囲へ知らせるという考え方は、住宅の庭でも参考になります。</p>,
    <p key="2">葉を食べられただけなら、芝は回復することがあります。フロリダ大学は、ツトガの仲間の被害について、<Hl>適切な水やりを続けて芝を健康に保てば回復する</Hl>としています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/lawns/problems-and-solutions/lawn-insect-pests/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Lawn Insect Pests」</a>）。根まで食べられて広く枯れた場所は、<Link href="/shibafu-harikae/" className={A}>芝生の張り替え</Link>を検討します。幼虫の時期ごとの動きは<Link href="/koganemushi-yochu-kujo/" className={A}>コガネムシの幼虫の駆除</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月3日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/lawns/problems-and-solutions/lawn-insect-pests/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Lawn Insect Pests」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/care/pests-and-diseases/pests/white-grubs/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「White Grubs」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://www.env.go.jp/content/900542686.pdf" className={A} target="_blank" rel="noopener noreferrer">環境省「公園・街路樹等病害虫・雑草管理マニュアル」</a>（令和2年5月の改訂版。芝の害虫名と農薬の種類の部分を、当サイトで要約・加工）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "芝生の害虫を業者に相談する",
  ctaText: "枯れ始めた時期、枯れた場所の広さ、見つけた虫の写真を伝えます。虫の種類を調べてから作業するか、使う薬の名前を教えてもらえるかを確かめ、比較してご検討ください。",
  faqHeading: "芝生の虫でよくある質問",
  faqs: [
    { q: "芝生の虫はどうやって見つけますか？", a: "緑の部分と枯れた部分の境目で、葉のかじり跡を見ます。次に芝を切ってめくり、土の表面に幼虫がいないかを確かめます。" },
    { q: "芝生に白い幼虫がいます。何の虫ですか？", a: "体が「C」の形に丸まっていれば、コガネムシの仲間の幼虫と考えられます。芝の根を食べます。" },
    { q: "芝生の虫は自然にいなくなりますか？", a: "ヨトウムシの仲間は、ハチなどの天敵に抑えられることが多いとされています。芝がはがれるほどの被害なら、虫を確かめて対策します。" },
    { q: "虫に食べられた芝生は元に戻りますか？", a: "葉だけの被害なら、水やりと手入れを続けると回復することがあります。根がなくなった場所は張り替えを検討します。" },
    { q: "芝生の虫に殺虫剤は必要ですか？", a: "数が少なければ、まず手入れで様子を見ます。使う場合は、芝と虫の名前の両方が表示された製品を選びます。" },
  ],
  related: [
    { href: "/koganemushi-yochu-kujo/", label: "コガネムシの幼虫の駆除", desc: "時期ごとの動きと捕り方" },
    { href: "/shibafu-bubun-gare/", label: "芝生の部分枯れ", desc: "一部だけ枯れる原因" },
    { href: "/shibafu-byoki/", label: "芝生の病気の見分け方", desc: "変色の原因の切り分け" },
    { href: "/shibafu-madani/", label: "芝生のマダニ", desc: "人やペットを刺す虫への備え" },
    { href: "/shibafu-teire/", label: "芝生の手入れの基本", desc: "年間の作業" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
