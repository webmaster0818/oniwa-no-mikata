import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/shio-josou/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "塩で除草してもよい？庭の土と植木に残る害と、代わりの方法｜お庭のミカタ" },
  description: "庭の雑草に塩をまいてもよいのかを解説します。効きにくい雑草があること、土にたまった塩が植木に与える影響、塩化カルシウムや酢との違い、熱湯や手取りなど代わりの方法を、米国の大学の資料で説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "塩での除草",
    description: "塩での除草が庭に向かない理由と、塩化カルシウム・酢・熱湯の違い、代わりの方法を、米国の2つの大学の資料をもとに整理した記事です。",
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
  slug: "shio-josou",
  published: "2027-01-02",
  updatedLabel: "2027年1月2日",
  h1: "塩で除草してもよい？｜庭の土と植木に残る害、酢・熱湯との違いと代わりの方法",
  breadcrumbLabel: "塩での除草",
  tagChips: ["塩", "除草", "塩化カルシウム", "酢", "熱湯"],
  ldHeadline: "塩で除草してもよい？｜庭の土と植木に残る害、酢・熱湯との違いと代わりの方法",
  ldDescription: "塩での除草が庭に向かない理由と、塩化カルシウム・酢・熱湯の違い、代わりの方法を、米国の2つの大学の資料をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">庭の除草に塩をまく方法は<Hl>勧められません</Hl>。アイオワ州立大学は、塩では抑えられない雑草が多く、特にイネ科の草には効きにくいうえ、何年も使い続けると土の塩分が高くなると説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/faq/it-good-practice-apply-salt-asparagus-planting" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Is it a good practice to apply salt to an asparagus planting?」</a>、2027年1月2日確認）。</p>
    <p className="mb-4">塩が土にたまると、植木や芝生も水を吸いにくくなります。隙間の小さな草には熱湯、花壇には手取りと浅い草かきが代わりになります。出典はアスパラガス畑の除草や、道路にまく凍結防止用の塩についての解説です。庭に塩をまいて雑草を枯らす試験の結果ではありません。</p>
  </>),
  conclusionTitle: "塩はまかず、狭い隙間は熱湯、花壇は手取りと浅い草かきで対処します。",
  conclusionBody: (<><p className="mt-4">身近なもので除草する方法を比べました。</p>{table(["方法", "効き方と注意点"], [["塩（塩化ナトリウム）", "効かない雑草が多い。土にたまり、植木を傷める"], ["塩化カルシウム", "塩より害はやや小さいが、植物を傷める。コンクリートや金属の腐食も強い"], ["酢", "葉を傷めることがある。植物に使う製品としての表示はない"], ["熱湯", "かかった部分だけが枯れる。根は残る。若い一年草に向く"], ["手取り・浅い草かき", "家庭菜園のアスパラガスで、最もよい方法とされる"], ["マルチング（土を覆う）", "厚さ5〜7.5cmで雑草を抑える助けになる"]])}<p className="text-xs mt-2 text-gray-600">出典：塩・手取りは<a href="https://yardandgarden.extension.iastate.edu/faq/it-good-practice-apply-salt-asparagus-planting" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Is it a good practice to apply salt to an asparagus planting?」</a>と<a href="https://yardandgarden.extension.iastate.edu/how-to/using-deicing-salts-home-landscape" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Using Deicing Salts in the Home Landscape」</a>、塩化カルシウムは<a href="https://yardandgarden.extension.iastate.edu/how-to/using-deicing-salts-home-landscape" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Using Deicing Salts in the Home Landscape」</a>、酢は<a href="https://yardandgarden.extension.iastate.edu/how-to/chemical-injury-garden-plants" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Chemical Injury to Garden Plants」</a>、熱湯は<a href="https://yardandgarden.extension.iastate.edu/faq/can-i-manage-weeds-boiling-water" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Can I manage weeds with boiling water?」</a>、マルチングは<a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/herbicides/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Herbicides」</a>（いずれも2027年1月2日確認）。</p></>),
  basicsHeading: "塩が庭に与える影響",
  basicsIntro: <p>アイオワ州立大学が、凍結防止用の塩が庭の植物に与える影響として挙げている点です。</p>,
  basicsLabel: "影響",
  basics: [
    { title: "水があっても吸えなくなる", desc: "土の塩分が高いと、土が湿っていても植物は十分な水を吸えません。" },
    { title: "養分の吸収が妨げられる", desc: "根から必要な養分を取り込みにくくなります。" },
    { title: "土の構造が壊れる", desc: "ナトリウムが多いと、土の構造が損なわれます。" },
    { title: "影響が数年かけて出ることもある", desc: "塩分が何年もたまると、樹木が少しずつ弱り、枯れることがあります。" },
  ],
  stepsHeading: "塩を使わずに雑草を減らす手順",
  stepsIntro: <p>場所に合わせて方法を分けます。</p>,
  steps: [
    { title: "場所を分ける", desc: "植物のない敷石やコンクリートの隙間と、植木や草花のある場所を分けて考えます。" },
    { title: "隙間の草には熱湯をかける", desc: "やかんを使い、草に直接、たっぷりとかけます。やけどと、近くの植物への跳ね返りに注意します。" },
    { title: "7〜10日後にもう一度かける", desc: "1回で株全体が枯れることは少なく、根の張った草は数日で芽を出し直します。" },
    { title: "花壇は手で抜き、浅く草をかく", desc: "深く耕さず、表面の若い草を取り除きます。" },
    { title: "抜いた後の土を覆う", desc: "花壇では、マルチング材を5〜7.5cmの厚さに敷きます。" },
  ],
  ngHeading: "塩や身近な薬品で避けたいこと",
  ngs: [
    { title: "植木や芝生の近くに塩をまくこと", desc: "樹木、低木、草花、芝生のいずれも塩の害を受けます。" },
    { title: "効かないからと毎年まき足すこと", desc: "使い続けるほど、土の塩分が高くなります。" },
    { title: "塩化カルシウムなら安全と考えること", desc: "塩化ナトリウムより害は小さいとされますが、害がないわけではありません。" },
    { title: "漂白剤や洗浄剤を草にかけること", desc: "植物だけでなく、人や動物にも有害なものが多くあります。" },
  ],
  proHeading: "酢・熱湯・除草剤の使い分けと、塩をまいた後の対処",
  proParas: [
    <p key="0">アイオワ州立大学は、酢や消毒用アルコール、せっけんなどについて、<Hl>安全とうたわれていても葉を傷めることがあり、植物に使うための表示もない</Hl>と説明しています（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/chemical-injury-garden-plants" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Chemical Injury to Garden Plants」</a>）。これは庭の植物に薬害が出る例としての説明です。酢で雑草が根まで枯れるかどうかは書かれていません。</p>,
    <p key="1">熱湯は、触れた部分だけを枯らす方法です。芽を出したばかりの一年草に最も効き、<Hl>土の中の根や茎までは枯れません</Hl>（出典：<a href="https://yardandgarden.extension.iastate.edu/faq/can-i-manage-weeds-boiling-water" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Can I manage weeds with boiling water?」</a>）。地下茎で増える<Link href="/dokudami-sugina-taisaku/" className={A}>ドクダミやスギナ</Link>、<Link href="/hamasuge-kujo/" className={A}>ハマスゲ</Link>では、地下の部分への対処が別に必要です。</p>,
    <p key="2">除草剤を使う場合、フロリダ大学は、雑草の種類に合う製品を選び、表示された使い方を守るよう求めています。種類によっては土に長く残り、その後の植物の生育を妨げます（出典：<a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/herbicides/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Herbicides」</a>）。</p>,
    <p key="3">すでに塩をまいてしまった場所では、<Hl>水をたっぷりかけて根の範囲から塩を流す</Hl>方法があります。アイオワ州立大学が、冬に塩がたまった場所について、早春に土の凍結が解けた後の対処として挙げているものです（出典：<a href="https://yardandgarden.extension.iastate.edu/how-to/using-deicing-salts-home-landscape" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Using Deicing Salts in the Home Landscape」</a>）。流した水が隣の敷地や花壇に向かわないかを、先に確かめてください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2027年1月2日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/it-good-practice-apply-salt-asparagus-planting" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Is it a good practice to apply salt to an asparagus planting?」</a>（英語。冬の寒さが厳しい米国アイオワ州の解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/using-deicing-salts-home-landscape" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Using Deicing Salts in the Home Landscape」</a>（英語。道路や玄関先にまく凍結防止用の塩の解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/how-to/chemical-injury-garden-plants" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Chemical Injury to Garden Plants」</a>（英語。薬品による植物の傷みの解説）</li>
        <li><a href="https://yardandgarden.extension.iastate.edu/faq/can-i-manage-weeds-boiling-water" className={A} target="_blank" rel="noopener noreferrer">アイオワ州立大学エクステンション「Can I manage weeds with boiling water?」</a>（英語）</li>
        <li><a href="https://gardeningsolutions.ifas.ufl.edu/care/weeds-and-invasive-plants/herbicides/" className={A} target="_blank" rel="noopener noreferrer">フロリダ大学 Gardening Solutions「Herbicides」</a>（英語。霜の少ない米国フロリダ州の気候を前提とした解説）</li>
      </ul>
    </div>,
  ],
  ctaHeading: "庭の草刈り・草むしりを業者に相談する",
  ctaText: "広さ、草の高さ、残したい植木の位置を伝えます。除草剤を使うかどうか、刈った草の処分を含むかを見積もりで確かめ、比較してご検討ください。",
  faqHeading: "塩での除草でよくある質問",
  faqs: [
    { q: "塩をまくと雑草は生えなくなりますか？", a: "塩では抑えられない雑草が多く、特にイネ科の草には効きにくいとされています。使い続けると土に塩分がたまり、植木や草花にも害が出ます。" },
    { q: "塩化カルシウムで除草できますか？", a: "除草の効果を示す記載は、今回の資料にありません。塩化ナトリウムより害は小さいものの植物を傷め、コンクリートや金属の腐食も強いとされています。" },
    { q: "酢は除草剤の代わりになりますか？", a: "葉を傷めることはありますが、植物に使うための表示がない家庭用品です。今回の資料では、雑草が根まで枯れるとは確認できませんでした。" },
    { q: "熱湯での除草は何回必要ですか？", a: "1回で株全体が枯れることは少ないため、7〜10日後にもう一度かけます。根の深い草は、芽を出し直すことがあります。" },
    { q: "塩をまいてしまったらどうすればよいですか？", a: "水をたっぷりかけて、根の範囲から塩を流します。植木の葉の縁が茶色くなる、生育が止まるなどの様子がないかも見てください。" },
  ],
  related: [
    { href: "/zasso-taisaku/", label: "庭の雑草対策", desc: "方法ごとの比較" },
    { href: "/tobiishi-zasso/", label: "飛び石まわりの雑草", desc: "隙間から生える草の対処" },
    { href: "/dokudami-sugina-taisaku/", label: "ドクダミ・スギナの対策", desc: "地下茎で増える草" },
    { href: "/mokusakueki-tsukaikata/", label: "木酢液の使い方", desc: "庭で使うときの注意" },
    { href: "/konishikisou-kujo/", label: "コニシキソウの駆除", desc: "敷石の隙間に広がる草" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
