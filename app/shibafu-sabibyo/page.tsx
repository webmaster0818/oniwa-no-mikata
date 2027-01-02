import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/shibafu-sabibyo/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "芝生のさび病の対策｜オレンジ色の粉の見分け方と、肥料・芝刈りでの直し方｜お庭のミカタ" },
  description: "芝生のさび病の見分け方と対策を解説します。白い靴で歩いて確かめる方法、出やすい条件、肥料・芝刈り・水やりでの直し方、殺菌剤を使う前に確かめることを、米国の2つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "芝生のさび病",
    description: "芝生のさび病の見分け方、出やすい条件、手入れでの直し方、殺菌剤の考え方を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "shibafu-sabibyo",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "芝生のさび病の対策｜オレンジ色の粉での見分け方と、肥料・芝刈り・水やりでの直し方",
  breadcrumbLabel: "芝生のさび病",
  tagChips: ["芝生", "さび病", "オレンジ色の粉", "芝刈り", "肥料"],
  ldHeadline: "芝生のさび病の対策｜オレンジ色の粉での見分け方と、肥料・芝刈り・水やりでの直し方",
  ldDescription: "芝生のさび病の見分け方、出やすい条件、手入れでの直し方、殺菌剤の考え方を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">芝生がオレンジ色に見え、歩くと靴に粉が付くときは、<Hl>さび病</Hl>が疑われます。カビの仲間が原因の病気で、芝の伸びが鈍ったときにひどくなります（出典：<a href="https://yardandgarden.extension.iastate.edu/faq/large-areas-my-lawn-have-turned-orange-why" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Large areas of my lawn have turned orange. Why?」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">対策の中心は殺菌剤ではなく、<Hl>肥料の過不足をなくし、こまめに芝を刈る</Hl>ことです。アイオワ州立大学は、多くの場合に殺菌剤の散布は必要ないとしています（出典：同じ）。同大学の解説は、寒さに強い西洋芝が多い地域のものです。コウライシバなどの日本の芝では、作業の時期と刈る高さが変わります。</p>
  </>),
  conclusionTitle: "肥料と芝刈りで芝の伸びを回復させ、水やりは朝に済ませます。",
  conclusionBody: (<><p className="mt-4">芝生の変色を見分ける目安をまとめました。</p>{table(["見た目", "疑われる原因"], [["全体がオレンジ色で、靴に粉が付く", "さび病"], ["丸い形に変色し、外側へ広がる。縁が濃い色やオレンジ色に見える", "ラージパッチ"], ["短く刈った後に変色した", "刈りすぎによる傷みも確かめる"], ["乾燥や寒さの後に変色した", "水不足、寒さの害、肥料不足も確かめる"]])}<p className="text-xs mt-2 text-gray-600">出典：さび病は<a href="https://yardandgarden.extension.iastate.edu/faq/large-areas-my-lawn-have-turned-orange-why" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Large areas of my lawn have turned orange. Why?」</a>、ラージパッチは<a href="https://gardeningsolutions.ifas.ufl.edu/lawns/problems-and-solutions/large-patch/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Large Patch in Florida Lawns」</a>、病気以外の原因は<a href="https://gardeningsolutions.ifas.ufl.edu/lawns/problems-and-solutions/lawn-diseases/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Lawn Diseases」</a>（いずれも2027年1月2日確認）。</p></>),
  basicsHeading: "さび病が出やすい条件",
  basicsIntro: <p>アイオワ州立大学が、さび病の起こりやすい条件として挙げている点です。</p>,
  basicsLabel: "特徴",
  basics: [
    { title: "夏の半ばから終わり", desc: "同州では、この時期に最も多く出ます。" },
    { title: "昼は暖かく、夜は暑すぎない天気", desc: "湿度が高く、朝露が多い時期に広がりやすくなります。" },
    { title: "水と肥料の不足", desc: "芝の伸びが鈍ると、症状が重くなります。" },
    { title: "踏み固められた土", desc: "芝の伸びが鈍り、症状が重くなります。" },
  ],
  stepsHeading: "芝生のさび病を直す手順",
  stepsIntro: <p>芝が育っている時期に、上から順に行います。</p>,
  steps: [
    { title: "白い靴で芝生を歩く", desc: "靴にオレンジ色の粉が付くかを確かめます。" },
    { title: "芝を刈る", desc: "1回に刈る長さは、草丈の3分の1までにします。芝が乾いているときに行います。" },
    { title: "芝刈り機を洗う", desc: "病気の出た場所は最後に刈り、刈りかすを機械から落とします。" },
    { title: "肥料の量を見直す", desc: "不足も与えすぎも病気につながります。芝の種類に合う時期と量を、製品の表示で確かめます。" },
    { title: "朝に水をやる", desc: "夜の水やりは葉がぬれている時間を長くします。乾いているときは、回数を減らして深くまで水を届けます。" },
    { title: "固い土に穴を開ける", desc: "踏み固められた場所では、土を抜き取る形の穴あけをします。" },
  ],
  ngHeading: "さび病の芝生で避けたいこと",
  ngs: [
    { title: "夜に水をまくこと", desc: "葉が長くぬれていると、カビの仲間が入り込みやすくなります。" },
    { title: "一度に短く刈ること", desc: "芝の養分の蓄えが減り、芝が薄くなります。" },
    { title: "肥料を一度に多く与えること", desc: "与えすぎると、ほかの病気が出やすくなります。" },
    { title: "病名を確かめずに殺菌剤をまくこと", desc: "原因が違えば効きません。乾燥や刈りすぎでも、似た変色が起こります。" },
  ],
  proHeading: "殺菌剤を使うかどうかの判断と、日陰の芝生の対処",
  proParas: [
    <p key="0">殺菌剤は、<Hl>症状が出る前か、出始めにまかないと効きにくい</Hl>ものがほとんどです。アイオワ州立大学は、さび病について、被害が大きくなる前に天候が変わるか、芝が休眠に入ることが多いと説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-prevent-turfgrass-diseases" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prevent Turfgrass Diseases」</a>）。</p>,
    <p key="1">殺菌剤をまいても、すでに変色した葉は元に戻りません。フロリダ大学は、<Hl>新しい葉が伸びて初めて見た目が回復する</Hl>としています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/lawns/problems-and-solutions/lawn-diseases/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Lawn Diseases」</a>）。使う場合は、芝生とさび病の両方に登録のある製品かを、表示で確かめてください。</p>,
    <p key="2">日当たりや風通しの悪い場所では、葉が乾きにくく、病気が重くなることがあります。まわりの木の枝を減らして、光と風を入れます。日が十分に当たらない場所では、芝生以外の植物に替える方法もあります（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-prevent-turfgrass-diseases" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prevent Turfgrass Diseases」</a>）。丸い形の枯れは<Link href="/large-patch/" className={A}>ラージパッチ</Link>、庭木の葉に出るさび病は<Link href="/sabibyo-taisaku/" className={A}>庭木のさび病</Link>で説明しています。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/large-areas-my-lawn-have-turned-orange-why" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Large areas of my lawn have turned orange. Why?」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-prevent-turfgrass-diseases" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Prevent Turfgrass Diseases」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/lawns/problems-and-solutions/lawn-diseases/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Lawn Diseases」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/lawns/problems-and-solutions/large-patch/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Large Patch in Florida Lawns」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "芝生の手入れを業者に相談する",
  ctaText: "芝生の種類と広さ、変色が始まった時期、肥料と水やりの回数を伝えます。芝刈りだけか、肥料や穴あけも含むかを見積もりで確かめ、比較してご検討ください。",
  faqHeading: "芝生のさび病でよくある質問",
  faqs: [
    { q: "芝生のオレンジ色の粉は何ですか？", a: "さび病の菌が作る胞子と考えられます。白い靴で歩き、粉が付くかで確かめられます。" },
    { q: "芝生のさび病は自然に治りますか？", a: "天候が変わって芝の伸びが戻ると、目立たなくなることがあります。肥料と芝刈りで、伸びを助けてください。" },
    { q: "芝生のさび病に殺菌剤は必要ですか？", a: "多くの場合は必要ないとされています。毎年同じ場所に出て困るときは、病名を確かめてから検討します。" },
    { q: "さび病の芝を刈ってもよいですか？", a: "刈ってかまいません。芝が乾いているときに、草丈の3分の1までの長さを刈り、終わった後に機械を洗います。" },
    { q: "さび病はどのような芝生に出やすいですか？", a: "水や肥料が足りない芝生、土が踏み固められた芝生で重くなりやすいとされています。" },
  ],
  related: [
    { href: "/large-patch/", label: "ラージパッチとは", desc: "丸い形に茶色くなる病気" },
    { href: "/shibafu-byoki/", label: "芝生の病気の見分け方", desc: "変色の原因の切り分け" },
    { href: "/shibafu-hiryo/", label: "芝生の肥料", desc: "与える時期と量" },
    { href: "/shibakari-jiki/", label: "芝刈りの時期", desc: "刈る高さと回数" },
    { href: "/shibafu-sprinkler/", label: "芝生のスプリンクラー", desc: "朝の水やりと水量の測り方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
