import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kuwa-sentei/";
const A = "text-[#2D7F3E] underline";

export const metadata: Metadata = {
  title: { absolute: "クワ（桑）の剪定｜深く切るなら芽吹き前の春。秋に低く切ると翌春の枝枯れが増える｜お庭のミカタ" },
  description: "クワ（桑）の剪定時期を、福島県・岩手県の蚕業試験場の試験をもとに解説します。切る時期と高さで翌春の枝枯れがどう変わったかを表にまとめ、庭の桑を小さく保つ手順を整理しました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "クワ（桑）の剪定",
    description: "クワは芽吹き前の春に切り戻します。秋に低く切った桑では、翌春の枝枯れが多くなりました。",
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
  slug: "kuwa-sentei",
  published: "2026-12-17",
  updatedLabel: "2026年12月17日",
  h1: "クワ（桑）の剪定｜深く切るなら芽吹き前の春、秋の深切りは翌春の枝枯れを招く",
  breadcrumbLabel: "クワ（桑）の剪定",
  tagChips: ["クワ", "桑", "マルベリー", "剪定時期", "落葉樹"],
  ldHeadline: "クワ（桑）の剪定｜深く切るなら芽吹き前の春、秋の深切りは翌春の枝枯れを招く",
  ldDescription: "クワは芽吹き前の春に切り戻します。秋に低く切った桑では、翌春の枝枯れが多くなりました。",
  lead: (<>
    <p className="mb-4">庭のクワを深く切り戻す時期は、<Hl>芽吹き前の春</Hl>が適しています。福島県蚕業試験場の試験では、前年の秋に切りすぎた桑園は、その後の樹勢の点から発芽前に切る「春切り」が望ましいと判断されています（出典：<a href="https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/048/048-299.pdf" className={A} target="_blank" rel="noopener noreferrer">東北農業研究48号 1993年の冷害と翌年の桑収穫法</a>、2026年12月17日確認）。</p>
    <p className="mb-4">反対に注意が必要なのは秋です。<Hl>秋に低く切るほど、また切る時期が遅いほど、翌春に枝先が枯れる割合が高くなりました。</Hl> 伸びすぎが気になっても、秋は邪魔な枝を軽く切る程度にとどめます。</p>
  </>),
  conclusionTitle: "枝を短く切り戻す作業は、落葉期の終わりから芽吹き前に行います。秋の深い切り戻しは、翌春の枝枯れにつながります。",
  conclusionBody: (<><p className="mt-4">秋に切る時期を変えた岩手県蚕業試験場の試験では、10月10日に切った枝の枯れ込みは、9月10日の3倍以上でした。</p><>{table(["切った日", "切った後の枝の長さ", "翌春に枯れた長さ", "枯れた割合"], [["9月10日", "102.8cm", "8.3cm", "8.1%"], ["9月20日", "104.9cm", "10.9cm", "10.4%"], ["9月30日", "101.8cm", "16.6cm", "16.3%"], ["10月10日", "98.4cm", "27.1cm", "27.5%"]])}<p className="text-xs mt-2 text-gray-600">出典：<a href="https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/021/021-277.pdf" className={A} target="_blank" rel="noopener noreferrer">東北農業研究21号 晩秋期における桑の中間伐採時期と寒枯れ</a>（岩手県蚕業試験場一戸分場・1976年秋に伐採・品種は改良鼠返、2026年12月17日確認）。寒冷地の桑園での結果です。</p></></>),
  basicsHeading: "切る高さと枝枯れの関係",
  basicsIntro: (<><p>福島県蚕業試験場は、冷夏だった1993年の秋に高さを変えて切った桑を、翌年6月に調べています。低く切った区ほど、枝枯れが長くなる傾向がありました。</p><>{table(["秋に残した高さ", "枯れた長さ", "枯れた割合"], [["80cm", "10cm", "13%"], ["75cm", "5cm", "7%"], ["72cm", "7cm", "10%"], ["58cm", "9cm", "16%"], ["56cm", "17cm", "30%"], ["54cm", "32cm", "59%"], ["50cm", "22cm", "44%"], ["43cm", "32cm", "74%"]])}<p className="text-xs mt-2 text-gray-600">出典：東北農業研究48号（福島県蚕業試験場、2026年12月17日確認）。いちばん太い枝を調べた値です。枝枯れは、観察により芽枯病と軟腐病の併発と推察されています。</p></></>),
  basicsLabel: "性質",
  basics: [
    { title: "秋は翌春のための養分を蓄える時期", desc: "桑は晩秋の生育で養分を蓄え、その量が翌春の樹勢に影響します。葉のついた枝を秋に大きく減らすと、蓄えが少なくなります。" },
    { title: "切った後に枝がよく伸びる", desc: "福島県の試験では、7月に枝を切った桑から再び枝が伸び、10月上旬に収穫できる長さになりました。庭木としては、切っても短期間で元の大きさに近づく木です。" },
    { title: "夏に切る場合は葉を残す", desc: "同県の別の試験では、夏の切り戻しをやや高めにして葉を多く残すと、樹勢を維持できると考察されています。" },
    { title: "1本でも実がつくことがある", desc: "雌雄異株ですが、まれに1本に雌花と雄花の両方がつく株もあります。風で花粉が運ばれるため、離れた木から受粉する可能性もあります。" },
  ],
  stepsHeading: "庭のクワを小さく保つ剪定手順",
  stepsIntro: <p>高さを下げる作業は春、伸びすぎた枝の調整は夏と分けて考えます。</p>,
  steps: [
    { title: "芽吹き前に枝の付け根を確認する", desc: "枯れた枝、内側へ向く枝、低く垂れた枝を先に元から切ります。" },
    { title: "残す高さを決めて切り戻す", desc: "脚立を使わずに届く高さを基準に、前年に伸びた枝を短くします。何年も放置した木は、太い枝を一度にすべて落とさず、数年に分けます。" },
    { title: "太い切り口を保護する", desc: "太い枝を切った場合は、切り口に癒合剤などを塗り、腐れや枯れ込みを防ぎます。" },
    { title: "夏は伸びすぎた枝だけを切る", desc: "通路や隣地へ出る枝を選び、葉のついた枝を残します。株全体を低く刈る作業は避けます。" },
    { title: "秋は軽い手入れで終える", desc: "9月以降は、風で折れそうな枝や邪魔な枝に限ります。形の作り直しは翌春へ回します。" },
  ],
  ngHeading: "クワの剪定で避けたいこと",
  ngs: [
    { title: "秋に株元近くまで切ることは避けます", desc: "43cmまで切った区では、残した枝の74%が翌春に枯れました。寒い地域では影響が大きくなるおそれがあります。" },
    { title: "毎年、夏に枝をすべて落とすことは避けます", desc: "夏に全部の枝を切る方法は、時期が遅いと樹勢の低下を招くと報告されています。" },
    { title: "試験の数値をそのまま庭木に当てはめません", desc: "紹介した試験は、葉を収穫する桑園で行われたものです。庭の1本では、枯れ込みを見ながら高さを決めます。" },
  ],
  proHeading: "実を楽しむ場合の切り方と相談先",
  proParas: [
    <p key="0">実を収穫したい年は、春の切り戻しを控えめにし、枝を残した部分と切った部分の実つきを比べます。1本で実がなる性質については、新潟県都市緑花センターが回答しています（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=218" className={A} target="_blank" rel="noopener noreferrer">植物Q&A クワ</a>、2026年12月17日確認）。葉を食べる虫では、アメリカシロヒトリが6〜7月と8〜9月頃に出るため、早い時期に枝ごと取り除きます（出典：<a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=664" className={A} target="_blank" rel="noopener noreferrer">植物Q&A ヤマグワ</a>、2026年12月17日確認）。</p>,
    <p key="1">2階に届く高さまで育った木や、幹の太い木の切り戻しは、落ちる枝が重く危険です。業者には、落葉期から芽吹き前の作業を希望すると伝えます。処分する枝の量も見積もり時に確認してください。</p>,
    <div key="s" className="text-sm">
      <p className="font-bold mb-1">出典一覧（いずれも2026年12月17日確認）</p>
      <ul className="list-disc pl-5 space-y-1">
<li><a href="https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/048/048-299.pdf" className={A} target="_blank" rel="noopener noreferrer">東北農業研究48号 1993年の冷害と翌年の桑収穫法（福島県蚕業試験場・PDF）</a></li>
<li><a href="https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/021/021-277.pdf" className={A} target="_blank" rel="noopener noreferrer">東北農業研究21号 晩秋期における桑の中間伐採時期と寒枯れ（岩手県蚕業試験場・PDF）</a></li>
<li><a href="https://www.naro.go.jp/org/tarc/to-noken/DB/DATA/042/042-337.pdf" className={A} target="_blank" rel="noopener noreferrer">東北農業研究42号 密植速成桑園の収穫技術（福島県蚕業試験場・PDF）</a></li>
<li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=218" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A クワ</a></li>
<li><a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=664" className={A} target="_blank" rel="noopener noreferrer">新潟県都市緑花センター 植物Q&A ヤマグワ</a></li>
<li><a href="https://www.hro.or.jp/forest/research/fri/database/qandaitiran/iji.html" className={A} target="_blank" rel="noopener noreferrer">北海道立総合研究機構 林業試験場 森とみどりのＱ＆Ａ（切り口の保護）</a></li>
      </ul>
    </div>,
  ],
  ctaHeading: "大きくなったクワの剪定を業者に相談する",
  ctaText: "クワは切った後の枝の伸びが早い木です。切る高さと時期、枝の処分費を含めた見積もりを比較してご検討ください。",
  faqHeading: "クワの剪定でよくある質問",
  faqs: [
    { q: "クワの剪定時期はいつですか？", a: "深く切り戻す場合は、芽吹き前の春です。夏は伸びすぎた枝だけを切り、秋の深い切り戻しは避けます。" },
    { q: "秋にクワを切るとどうなりますか？", a: "翌春に枝先が枯れやすくなります。岩手県の試験では、枯れた割合が9月10日の伐採で8.1%、10月10日で27.5%でした。" },
    { q: "クワは1本でも実がなりますか？", a: "なることがあります。まれに雌花と雄花を1本につける株があり、風で運ばれた花粉で受粉する可能性もあります。" },
    { q: "クワを低く切ってもよいですか？", a: "春の芽吹き前であれば低く切り戻せます。秋に50cm以下まで切った試験区では枝枯れが増えました。" },
  ],
  related: [
    { href: "/mulberry-sodatekata/", label: "マルベリーの育て方", desc: "植え場所と、1本で実がなる品種" },
    { href: "/ichijiku-saibai/", label: "いちじくの栽培", desc: "同じクワ科の果樹" },
    { href: "/kaju-niwaki-teire/", label: "庭の果樹の手入れの基本", desc: "実がならないときの見方" },
    { href: "/sentei-jiki/", label: "庭木の剪定時期の基本", desc: "落葉樹と常緑樹の違い" },
    { href: "/ochanoki-sentei/", label: "お茶の木の剪定", desc: "深さで変わる切り方" },
    { href: "/niwaki-bassai-kyoka/", label: "庭木の伐採と許可", desc: "切る前に確認する手続き" },
  ],
};

export default function Page() {
  return <KnowArticle data={data} />;
}
