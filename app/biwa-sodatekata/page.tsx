import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/biwa-sodatekata/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "びわの育て方｜最低気温−3℃を下回らない日なたに植え、花と若い実を寒さから守る｜お庭のミカタ" },
  description: "びわの木の育て方を解説します。冬に花が咲くため、最低気温が−3℃を下回らない場所が目安です。植え付け、肥料、芽かき、実の間引き、収穫の時期と、実がならない原因、葉が落ちる理由を公的な資料をもとに説明します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "びわの育て方",
    description: "びわの木を植える場所、年間の作業、実がならない原因、葉が落ちる理由を県の栽培指針と園芸相談の回答をもとに整理した記事です。",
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
  slug: "biwa-sodatekata",
  published: "2026-12-29",
  updatedLabel: "2026年12月29日",
  h1: "びわの育て方｜植える場所と年間の作業、実がならない原因",
  breadcrumbLabel: "びわの育て方",
  tagChips: ["びわ", "ビワ", "常緑の果樹", "冬に開花", "寒さ対策"],
  ldHeadline: "びわの育て方｜植える場所と年間の作業、実がならない原因",
  ldDescription: "びわの木を植える場所、年間の作業、実がならない原因、葉が落ちる理由を県の栽培指針と園芸相談の回答をもとに整理した記事です。",
  lead: (<>
    <p className="mb-4">びわを育てる場所は、日当たりと水はけが良く、<Hl>冬の最低気温が−3℃を下回らない所</Hl>が目安です。山口県の栽培指針が、屋外で実を収穫する園地の条件として示しています（出典：<a href="https://www.pref.yamaguchi.lg.jp/uploaded/attachment/207374.pdf" className={A} target="_blank" rel="noopener noreferrer">山口県 令和7年度果樹栽培指導指針「びわ」（PDF）</a>、2026年12月29日確認）。</p>
    <p className="mb-4">寒さが問題になるのは、びわが<Hl>10月下旬から2月中旬に花を咲かせる</Hl>ためです（時期は同じ指針による）。木は冬を越せても、受粉した花や若い実が寒さで落ちることがあります（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=547" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ビワ」</a>、同日確認）。</p>
  </>),
  conclusionTitle: "木は新潟の冬でも枯れにくい一方、実を収穫できるかどうかは冬の寒さで決まります。",
  conclusionBody: (<><p className="mt-4">屋外で育てるびわの、1年の作業を並べました。</p>{table(["時期", "木の様子", "作業"], [["2月", "花が終わる", "中旬までに肥料。下旬に苗の植え付け"], ["3月下旬", "実が大きくなり始める", "寒さの心配がなくなったら、実を間引いて袋をかける"], ["5月下旬〜6月中旬", "収穫", "収穫の前に肥料。5月下旬は早生、6月上旬は茂木、6月中旬は田中"], ["6月", "夏の枝が伸びる", "収穫後すぐに芽かき。枝先の芽を2本残す"], ["8月下旬〜9月上旬", "花芽ができる", "込んだ枝の間引きと、秋の肥料"], ["10月中旬〜11月上旬", "花が咲き始める", "花の房が多い木は、房を減らす"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.pref.yamaguchi.lg.jp/uploaded/attachment/207374.pdf" className={A} target="_blank" rel="noopener noreferrer">山口県 令和7年度果樹栽培指導指針「びわ」（PDF）</a>（2026年12月29日確認）。山口県の農家向けの作業暦から、庭の木にも関わる作業を当サイトで選びました。</p></>),
  basicsHeading: "植える前に知っておきたいびわの性質",
  basicsIntro: <p>苗を選ぶ段階で、実がなるまでの年数と品種の寒さへの強さを確かめます。</p>,
  basicsLabel: "性質",
  basics: [
    { title: "種から育てると、実がなるまで長くかかる", desc: "新潟県都市緑花センターは、種から育てた木は親と同じものにならず、実をつけるまでに相当の時間がかかると回答しています。早く収穫したい場合は苗を選びます。" },
    { title: "品種で寒さへの強さが違う", desc: "山口県の指針は、「茂木」は寒さに弱いため暖かい地域に向くとしています。「長崎早生」は、茂木より約20日早く咲き始めるものの、寒さの害は少ないとされています。" },
    { title: "春から初夏に古い葉が落ちる", desc: "5月に葉が黄色くなって落ちるという相談に、同センターは古い葉が落ちる時期に当たったものと回答しています。" },
    { title: "野生化することがある", desc: "環境省の外来種リストでは、適切な管理が必要な「産業管理外来種」に掲載されています。暖かい地域の石灰岩地などで野生化しているためです。落ちた実や種は、庭の外に捨てずに片付けます。" },
  ],
  stepsHeading: "びわの苗の植え付けと、若い木の手入れ",
  stepsIntro: <p>暖かくなり始める2月下旬からが、植え付けの時期です。</p>,
  steps: [
    { title: "日なたで、冬の風が当たりにくい場所を選ぶ", desc: "水はけも確かめます。冷たい空気がたまるくぼ地は避けると安心です。" },
    { title: "植えた後に十分に水を与える", desc: "支柱を立て、株元にわらを敷いて乾燥を防ぎます。" },
    { title: "鉢植えは2年に1回ほど植え替える", desc: "ひと回り大きい鉢に替え、ゆっくり効く肥料を混ぜます。鉢は大きすぎないものを選びます。" },
    { title: "植えて2〜3年目から枝を横へ誘引する", desc: "真上に伸びる性質があるため、枝を横に倒して低く育てます。" },
    { title: "5〜6年目に、高さ1.5mほどで幹の先を止める", desc: "後から出る真上に伸びる枝は、早めに取り除きます。" },
  ],
  ngHeading: "びわを育てるときに避けたいこと",
  ngs: [
    { title: "冬に強く剪定すること", desc: "花や若い実を失います。大和市の園芸相談は、剪定は9月に、込んだ所を間引く程度と回答しています。" },
    { title: "室内で育てた苗を急に日なたに出すこと", desc: "葉が日焼けして枯れることがあります。曇りや雨の日に出して慣らします。" },
    { title: "夏に水を切らすこと", desc: "鉢植えでは、数日の留守で葉先が枯れることがあります。" },
    { title: "アブラムシやカイガラムシを放っておくこと", desc: "葉が黒くなるすす病の原因になります。アリが多く通う枝は、虫がいないかを確かめます。" },
  ],
  proHeading: "実がならない原因と、実を間引くかどうかの判断",
  proParas: [
    <p key="0">花がたくさん咲いても実が残らない場合は、寒さによる落果を疑います。受粉した後の花は特に寒さに弱いためです。新潟県都市緑花センターは、寒冷紗でくるんで守る方法を回答しています。種から育てた若い木に花が咲かない場合は、まだ実をつける年数に達していない可能性があります。</p>,
    <p key="1">実の間引きは、地域によって判断が分かれます。山口県の指針では、1つの房に「茂木」で3〜5個、実の大きい「田中」で1〜2個を残します。一方、寒さで自然に実が減る新潟では、間引きは不要と回答されています。3月下旬に残った実の数を見て決めてください。間引いた後は、虫を防ぐために早めに袋をかけます。</p>,
    <p key="2">木が高くなりすぎると、間引きも収穫も難しくなります。大きくなった木を低くする方法は<Link href="/biwa-kiru/" className={A}>びわの木を切る</Link>、ほかの果樹に共通する手入れは<Link href="/kaju-niwaki-teire/" className={A}>庭の果樹の手入れの基本</Link>で説明しています。脚立での作業が続く高さになったら、業者への依頼もご検討ください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月29日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
        <li><a href="https://www.pref.yamaguchi.lg.jp/uploaded/attachment/207374.pdf" className={A} target="_blank" rel="noopener noreferrer">山口県 令和7年度果樹栽培指導指針「びわ」（PDF）</a></li>
        <li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=547" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&amp;A「ビワ」</a></li>
        <li><a href="https://www.city.yamato.lg.jp/material/files/group/26/000050751.pdf" className={A} target="_blank" rel="noopener noreferrer">大和市 園芸相談の事例（果樹・PDF）</a> 番号43</li>
        <li><a href="https://www.env.go.jp/nature/intro/2outline/list/list2_plants.pdf" className={A} target="_blank" rel="noopener noreferrer">環境省「生態系被害防止外来種リスト」（植物・PDF）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったびわの木の手入れを業者に相談する",
  ctaText: "木の高さ、植えてからの年数、実を収穫したいかどうかを伝えます。花の咲く冬を避けて作業できるかを確かめて、見積もりを比較してご検討ください。",
  faqHeading: "びわの育て方でよくある質問",
  faqs: [
    { q: "びわの木は寒い地域でも育ちますか？", a: "木は冬を越せることがありますが、花と若い実が寒さで落ちやすくなります。屋外で収穫する場合は、最低気温が−3℃を下回らない場所が目安です。" },
    { q: "びわは種から育てられますか？", a: "育てられます。ただし親と同じ実になるとは限らず、実がなるまでに長い年数がかかります。" },
    { q: "びわの収穫時期はいつですか？", a: "山口県の指針では、早生の品種が5月下旬、「茂木」が6月上旬、「田中」が6月中旬です。" },
    { q: "びわの葉が黄色くなって落ちるのは病気ですか？", a: "5月頃であれば、古い葉が落ちる時期に当たっている可能性があります。若い葉まで枯れる場合は、水切れや日焼けを確かめます。" },
    { q: "びわの剪定時期はいつですか？", a: "9月に、込んだ所を間引く程度に行います。冬は花が咲いているため、強い剪定を避けます。" },
  ],
  related: [
    { href: "/guava-sodatekata/", label: "グァバの育て方", desc: "冬の温度と、低く保つ剪定" },
    { href: "/lychee-sodatekata/", label: "ライチの育て方", desc: "冬越しの温度と、実がなるまでの年数" },
    { href: "/popo-sodatekata/", label: "ポポーの育て方", desc: "違う品種を2本植える理由と人工授粉" },
    { href: "/biwa-kiru/", label: "びわの木を切る", desc: "大きくなった木を低くする方法" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/lemon-sodatekata/", label: "レモンの木の育て方", desc: "植え付け・寒さ対策・剪定" },
    { href: "/niwaki-mizuyari/", label: "庭木の水やりの基本", desc: "季節ごとの与え方" },
    { href: "/momo-sentei/", label: "桃の剪定", desc: "冬の剪定と実の残し方" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
