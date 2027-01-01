import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/mehishiba-kujo/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "メヒシバの駆除｜種を付ける前に抜き、春は芽が出る前に防ぐ｜お庭のミカタ" },
  description: "メヒシバの駆除方法を解説します。種が付く前に抜く時期、芽が出る地温と除草剤をまく時期、芝生を厚く保つ予防、花壇での草取りの注意点を、米国の2つの大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "メヒシバの駆除",
    description: "メヒシバを抜く時期、芝生での予防、除草剤の時期を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "mehishiba-kujo",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "メヒシバの駆除｜抜く時期、芝生での予防、芽が出る前の除草剤の使い方",
  breadcrumbLabel: "メヒシバの駆除",
  tagChips: ["メヒシバ", "イネ科", "一年草", "芝生の雑草", "夏の雑草"],
  ldHeadline: "メヒシバの駆除｜抜く時期、芝生での予防、芽が出る前の除草剤の使い方",
  ldDescription: "メヒシバを抜く時期、芝生での予防、除草剤の時期を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">メヒシバの仲間は、<Hl>夏の終わりに穂が出て種を付ける前に抜く</Hl>のが駆除の基本です。毎年種から芽を出す一年草で、1株が数千個の種を作ることがあります（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-control-crabgrass" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Control Crabgrass」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">芝生に広がった場合は、抜くだけでは追いつかないことがあります。フロリダ大学は、芽が出た後では、同州で育てる芝の多くについて、傷めずに枯らせる除草剤がほとんどないとし、<Hl>芽が出る前に防ぐ</Hl>ことを勧めています（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/crabgrass/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Crabgrass」</a>、同日確認）。アイオワ州の解説はメヒシバの近縁2種、フロリダ州の解説はメヒシバと同じ種を扱っています。</p>
  </>),
  conclusionTitle: "穂が出る前に抜き、翌春は芽が出る前の対策で数を減らします。",
  conclusionBody: (<><p className="mt-4">時期ごとの作業をまとめました。</p>{table(["時期", "作業"], [["春、芽が出る前", "芝生では、発芽を抑える除草剤を使う方法がある"], ["春〜夏の半ば", "地温が13℃ほどになると芽が出始める。小さいうちに抜く"], ["夏の終わりまで", "穂が出る前に抜き終える"], ["霜が降りた後", "株は枯れるが、土に落ちた種が残る"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-control-crabgrass" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Control Crabgrass」</a>（2027年1月2日確認）。時期は米国アイオワ州のものです。</p></>),
  basicsHeading: "メヒシバの性質",
  basicsIntro: <p>抜く時期を決める前に知っておきたい点をまとめました。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "暖かい時期に育つ一年草", desc: "春に種から芽を出し、夏の間に茂ります。寒さには耐えられません。" },
    { title: "地面をはうように広がる", desc: "葉は明るい緑色で、低く横に伸びます。" },
    { title: "穂は指を広げたような形", desc: "夏の終わりから霜の時期まで、細い穂が出ます。" },
    { title: "芝の薄い場所に入り込む", desc: "芽を出すには光が必要です。芝が厚いと芽が出にくくなります。" },
  ],
  stepsHeading: "メヒシバを減らす手順",
  stepsIntro: <p>庭と芝生に共通する進め方です。</p>,
  steps: [
    { title: "雨の後に抜く", desc: "土が湿っていると、手で抜きやすくなります。" },
    { title: "花壇では浅く草をかく", desc: "深く耕すと、埋まっていた種が表面に出て芽を出します。" },
    { title: "穂が出る前に抜き終える", desc: "1株でも残ると、多くの種が落ちます。" },
    { title: "芝の薄い場所を直す", desc: "すき間をなくし、種に光が届かないようにします。" },
    { title: "翌年の春に見回る", desc: "土に残った種から芽が出ます。毎年続けて数を減らします。" },
  ],
  ngHeading: "メヒシバの駆除で避けたいこと",
  ngs: [
    { title: "穂が付いた株を残すこと", desc: "土の中の種が増え、翌年も多く生えます。" },
    { title: "芽が出た後に、発芽を抑える除草剤を使うこと", desc: "このタイプは、すでに生えた草には効きません。" },
    { title: "種をまく予定の場所で発芽を抑える除草剤を使うこと", desc: "芝や草花、野菜の種も芽を出せなくなります。" },
    { title: "芝を短く刈りすぎること", desc: "丈の高い芝ほど葉の陰ができ、メヒシバが芽を出しにくくなります。" },
  ],
  proHeading: "芝生での除草剤の時期と、広がったときの判断",
  proParas: [
    <p key="0">発芽を抑える除草剤は、<Hl>早すぎても遅すぎても効果が落ちます</Hl>。早いと遅れて出る芽を抑えられず、遅いとすでに芽が出ています。アイオワ州立大学は、レンギョウの花が落ち始める頃を目安の一つに挙げています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-control-crabgrass" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Control Crabgrass」</a>）。同州での目安のため、日本では地温もあわせて確かめてください。</p>,
    <p key="1">フロリダ大学は、暖かい地域の芝について、気温が18〜21℃を安定して超える前に使うよう説明しています。また、除草剤と肥料が一緒になった製品は勧めていません。<Hl>除草剤に合う時期が、芝の肥料には合わないことがある</Hl>ためです（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/crabgrass/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Crabgrass」</a>）。製品が自宅の芝の種類に使えることを、表示で確かめてください。</p>,
    <p key="2">芽が出た後に使う除草剤は、葉が3〜5枚の小さな株に最も効きます。大きく育った株には効きにくいとされています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/how-control-crabgrass" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Control Crabgrass」</a>）。ひどく広がった芝生について、アイオワ州立大学は全面の作り直しを検討するよう勧めています。<Link href="/shibafu-harikae/" className={A}>芝生の張り替え</Link>もあわせて検討してください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/how-control-crabgrass" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「How to Control Crabgrass」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/crabgrass/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Crabgrass」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "芝生や庭の除草を業者に相談する",
  ctaText: "芝生の種類と広さ、メヒシバが生えている範囲を伝えます。手取りか除草剤か、芝の補修を含むかを見積もりで確かめ、比較してご検討ください。",
  faqHeading: "メヒシバの駆除でよくある質問",
  faqs: [
    { q: "メヒシバはいつ抜けばよいですか？", a: "小さいうちに抜き、遅くとも夏の終わりに穂が出る前に終えます。雨の後は抜きやすくなります。" },
    { q: "メヒシバは冬に枯れますか？", a: "一年草なので、寒さで枯れます。ただし、落ちた種が土に残り、春に芽を出します。" },
    { q: "芝生のメヒシバだけを枯らす除草剤はありますか？", a: "芽が出た後は、芝を傷めずに使えるものが限られます。芝の種類に使えることを製品の表示で確かめてください。" },
    { q: "発芽を抑える除草剤はいつまきますか？", a: "春に芽が出る前です。地温が13℃ほどになると芽が出始めます。" },
    { q: "メヒシバが毎年生えるのはなぜですか？", a: "1株が数千個の種を作ることがあり、土に残った種から毎年芽が出るためです。種を付ける前に抜くと、少しずつ減ります。" },
  ],
  related: [
    { href: "/shibafu-zasso/", label: "芝生の雑草", desc: "種類ごとの取り方" },
    { href: "/hamasuge-kujo/", label: "ハマスゲの駆除", desc: "三角形の茎の草" },
    { href: "/konishikisou-kujo/", label: "コニシキソウの駆除", desc: "地面に張り付く一年草" },
    { href: "/shibafu-tanemaki/", label: "芝生の種まき", desc: "薄い場所の直し方" },
    { href: "/5gatsu-zasso/", label: "5月の雑草対策", desc: "夏の雑草が伸びる前の作業" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
