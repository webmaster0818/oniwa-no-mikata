import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/shishoboku/";
const A = "text-[#2D7F3E] underline";
const KUMAMOTO = "https://www.city.kumamoto.jp/kiji00350660/5_50660_362740_up_KSOTQ8RX.pdf";
const KUMAMOTO_ROAD = "https://www.city.kumamoto.jp/kiji00317386/index.html";
const SAKATA = "https://www.thr.mlit.go.jp/sakata/office/pdf/200908_bassai.pdf";
const KTR = "https://www.ktr.mlit.go.jp/ktr_content/content/000821452.pdf";
const RINYA = "https://www.rinya.maff.go.jp/j/gyoumu/sinrin_doboku/attach/pdf/sinrin_doboku-2.pdf";
const ROAD_LAW = "https://laws.e-gov.go.jp/law/327AC1000000180";
const CIVIL_LAW = "https://laws.e-gov.go.jp/law/129AC0000000089";
const KUMAMOTO_PREF = "https://www.pref.kumamoto.jp/soshiki/102/277871.html";

export const metadata: Metadata = {
  title: {
    absolute: "支障木とは｜景観・管理・利用のうえで不要または危険な木。道路にはみ出した庭木は所有者が管理する｜お庭のミカタ",
  },
  description:
    "支障木の意味を、熊本市の公共施設樹木の維持管理ガイドラインの定義と、熊本市・熊本県の道路沿いの樹木に関する案内をもとに整理しました。支障木が生じる要因、処理の考え方、道路の建築限界（車道4.5m・歩道2.5m）、作業前に確認することをまとめています。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "支障木とは",
    description:
      "熊本市のガイドラインは、支障木を「景観上、管理上、利用上、不必要あるいは危険な樹木」としています。道路に張り出した私有地の木は、原則として所有者が伐採・剪定します。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { src: string; item: string; note: string }[] = [
  { src: "熊本市（ガイドライン）", item: "支障木の定義", note: "景観上、管理上、利用上、不必要あるいは危険な樹木" },
  { src: "熊本市（ガイドライン）", item: "枯損木の定義", note: "枯れ木（病害虫や寿命で枯れた樹木）と損傷木（強風などによる枝折れ、傷口や空洞ができたもの）" },
  { src: "熊本市（ガイドライン）", item: "放置したときのおそれ", note: "倒木による周辺施設への損害、落枝によるけが、病害虫のすみかとなり周辺に被害が広がること" },
  { src: "熊本市（ガイドライン）", item: "処理の考え方", note: "簡便で完全な処理は伐採。多少の損傷や支障であれば、延命措置・損傷部の手当・移植なども含めて検討する" },
  { src: "熊本市（道路）", item: "道路に越境した私有地の樹木", note: "土地の所有者に所有権があるため、原則として市では伐採・剪定ができない。事故が起きた場合は所有者の責任が問われる場合がある" },
  { src: "熊本市（道路）・熊本県", item: "建築限界", note: "道路法・道路構造令により、車道の上空4.5m、歩道の上空2.5mの範囲に通行の障害となる物を置いてはならない" },
  { src: "熊本県", item: "緊急時の対応", note: "道路管理者が通行の支障となる樹木や枝葉を予告なく伐採・撤去することがある" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">資料</th>
          <th className="border px-2 py-2 text-left">項目</th>
          <th className="border px-2 py-2 text-left">記載の要点</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r) => (
          <tr key={r.src + r.item}>
            <td className="border px-2 py-2">{r.src}</td>
            <td className="border px-2 py-2">{r.item}</td>
            <td className="border px-2 py-2">{r.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月26日に、熊本市の公共施設樹木の維持管理ガイドライン（「2.4 枯損木・支障木対策」）、熊本市「道路上に張り出している樹木等の管理について」、熊本県「道路上に張り出している樹木の伐採・剪定のお願い」を開き、当サイトで項目ごとに整理しました。ガイドラインは市有施設の樹木を対象にした資料で、道路の案内は道路沿いの樹木所有者に向けたものです。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "shishoboku",
  published: "2026-11-26",
  updatedLabel: "2027年1月2日",
  h1: "支障木とは｜景観・管理・利用のうえで不要または危険な木。道路にはみ出した庭木は所有者が管理する",
  breadcrumbLabel: "支障木とは",
  tagChips: ["支障木", "枯損木", "伐採", "道路", "建築限界"],
  ldHeadline: "支障木とは｜景観・管理・利用のうえで不要または危険な木。道路にはみ出した庭木は所有者が管理する",
  ldDescription:
    "支障木の意味と、道路に張り出した庭木の扱いを、熊本市のガイドラインと熊本市・熊本県の道路の案内をもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        支障木とは、<Hl>景観上、管理上、利用上、不必要あるいは危険な樹木</Hl>のことです。熊本市の公共施設樹木の維持管理ガイドラインはこのように定義し、枯れ木・損傷木（枯損木）とあわせて、倒木による周辺施設への損害や落枝によるけがのおそれがあるとしています（出典：<a href={KUMAMOTO} className={A} target="_blank" rel="noopener noreferrer">熊本市 公共施設樹木の維持管理ガイドライン（PDF）</a>、2026年11月26日確認）。
      </p>
      <p>
        個人の庭で問題になりやすいのは、<Hl>道路に張り出した木</Hl>です。熊本市は、私有地から道路上へ越境している樹木は土地の所有者に所有権があるため原則として市では伐採・剪定ができないとし、所有者に管理を求めています（出典：<a href={KUMAMOTO_ROAD} className={A} target="_blank" rel="noopener noreferrer">熊本市 道路上に張り出している樹木等の管理について</a>、同日確認）。
      </p>
    </>
  ),
  conclusionTitle: "支障木は、通行・建物・電線・景観などの妨げになっている木や、倒れたり枝が落ちたりするおそれのある木を指します。自分の敷地の木であれば、伐採・剪定は原則として所有者が行います。",
  conclusionBody: (
    <>
      <p>3つの資料の記載を項目ごとにまとめると、次のとおりです。</p>
      {table}
      <p className="mt-4">
        ガイドラインは支障木の処理として伐採を第一に挙げつつ、支障が小さい場合は延命措置や移植も検討するとしています。庭木の場合も、すぐに伐採と決めず、剪定で支障が解消できるかを先に確かめると判断しやすくなります（当サイトの整理）。
      </p>
    </>
  ),
  basicsHeading: "支障木について押さえておきたい4つの基本",
  basicsIntro: <p>以下は、3つの資料に書かれている内容を整理したものです。</p>,
  basicsLabel: "基本",
  basics: [
    {
      title: "支障木は「不要または危険な木」",
      desc: "熊本市のガイドラインは、景観上、管理上、利用上、不必要あるいは危険な樹木を支障木としています。枯れていない健全な木でも、通行や施設の妨げになっていれば支障木に当たります。",
    },
    {
      title: "要因は寿命・自然・人の管理の3つ",
      desc: "ガイドラインは、枯損木や支障木が生じる要因として、寿命のほか、病虫害や気象・土壌・日照などの自然的要因と、劣悪な生育環境や管理の不備（施肥量の多寡、不適切な剪定・草刈り、適期に剪定しないことなど）による人為的要因を挙げています。",
    },
    {
      title: "道路の上には決まった空間がある",
      desc: "熊本市と熊本県は、道路法・道路構造令により、車道の上空4.5m、歩道の上空2.5mの範囲に通行の障害となる物を置いてはならないと案内しています。この範囲にはみ出した枝は、伐採・剪定をお願いする対象です。",
    },
    {
      title: "事故が起きると所有者の責任が問われることがある",
      desc: "熊本県は、倒木や枝葉が原因で事故が発生した場合、被害者から樹木所有者に対して管理責任を問われることがある（民法第717条）としています。",
    },
  ],
  extraSections: [
    {
      heading: "道路にはみ出した木の連絡先は、市役所・県・国のどこか",
      body: (
        <>
          <p>
            市道なら市役所ですが、県道や国道は管理する役所が違います。道路法は、道路の種類ごとに管理する者を定めています。
          </p>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#f3f7f1]">
                  <th className="border px-2 py-2 text-left">道路の種類</th>
                  <th className="border px-2 py-2 text-left">管理する者</th>
                  <th className="border px-2 py-2 text-left">道路法の条文</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-2 py-2">市町村道</td>
                  <td className="border px-2 py-2">その市町村</td>
                  <td className="border px-2 py-2">第16条</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">都道府県道</td>
                  <td className="border px-2 py-2">その都道府県</td>
                  <td className="border px-2 py-2">第15条</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">国道（政令で指定する区間）</td>
                  <td className="border px-2 py-2">国土交通大臣</td>
                  <td className="border px-2 py-2">第13条</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2">国道（それ以外の区間）</td>
                  <td className="border px-2 py-2">都道府県</td>
                  <td className="border px-2 py-2">第13条</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4">
            国が管理する国道では、区間ごとに担当の出張所が分かれています。山形県の酒田河川国道事務所は、国道7号・47号・112号の区間別に出張所の電話番号を示し、<Hl>伐採や剪定の作業をする前に出張所へ連絡する</Hl>よう求めています。民有地からはみ出した樹木や倒木で被害が出た場合は、樹木の所有者が損害賠償などの責任を問われる場合があるとも案内しています（出典：<a href={SAKATA} className={A} target="_blank" rel="noopener noreferrer">酒田河川国道事務所「道路にはみ出している樹木、枯れている木等の剪定・伐採のお願い」（PDF）</a>、2027年1月2日確認）。
          </p>
          <p className="mt-4">
            木の所有者に対応を求める仕組みも、法律にあります。
          </p>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li>道路法第43条は、みだりに道路に土石や竹木などをたい積することや、そのほか道路の構造や交通に支障を及ぼすおそれのある行為を禁止しています。</li>
            <li>道路法第44条では、道路管理者が沿道区域を指定して公示した場合、対象となる竹木の管理者は、交通への危険を防ぐために必要な措置を講じなければなりません。特に必要があるときは、道路管理者が措置を命じることができます。</li>
            <li>民法第717条は、竹木の植え方や支え方に不備があって他人に損害が生じた場合、まず占有者が、占有者が必要な注意をしていたときは所有者が、賠償の責任を負うと定めています。</li>
          </ul>
          <p className="text-xs mt-3 text-gray-600">
            条文は、e-Gov法令検索の<a href={ROAD_LAW} className={A} target="_blank" rel="noopener noreferrer">道路法</a>と<a href={CIVIL_LAW} className={A} target="_blank" rel="noopener noreferrer">民法</a>を2027年1月2日に確認し、当サイトで要約しました。隣の家の敷地に越えた枝は、民法第233条の決まりによります。
          </p>
        </>
      ),
    },
    {
      heading: "支障枝・工事の支障木とは｜似た言葉の使われ方",
      body: (
        <>
          <p>
            支障木に近い言葉は、国の資料でも場面ごとに使い分けられています。
          </p>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#f3f7f1]">
                  <th className="border px-2 py-2 text-left">言葉</th>
                  <th className="border px-2 py-2 text-left">使われる場面</th>
                  <th className="border px-2 py-2 text-left">資料の扱い</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-2 py-2 whitespace-nowrap">支障枝</td>
                  <td className="border px-2 py-2">街路樹の枝が標識や信号を見えにくくしているとき</td>
                  <td className="border px-2 py-2">支障枝の撤去などで対応する。剪定で改善できない場合や、頻繁な剪定が必要な場合は、樹木の撤去や施設の移設も含めて検討する（関東地方整備局）</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2 whitespace-nowrap">工事支障木</td>
                  <td className="border px-2 py-2">道路の工事や、水道・ガスなどの地下工事のとき</td>
                  <td className="border px-2 py-2">街路樹周辺の工事の留意事項に沿った対応が難しい場合に、撤去か移植を行う。生育がよく、移植先でも健全に育つと判断でき、根鉢の大きさや運搬などの条件に合う木は移植する（関東地方整備局）</td>
                </tr>
                <tr>
                  <td className="border px-2 py-2 whitespace-nowrap">工事の支障木</td>
                  <td className="border px-2 py-2">国有林の森林整備保全事業の工事のとき</td>
                  <td className="border px-2 py-2">原則として、工事の入札手続きの前に、立木のまま販売して処分することを検討する（林野庁）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4">
            道路の上の空間にも、数字の理由があります。関東地方整備局のマニュアルによると、車道の4.5mは、普通自動車やセミトレーラー連結車の規定上の高さ3.8mに、走行中の揺れなどに対応する余裕を加えた高さです。<Hl>重要物流道路では4.8m、小型道路では3m</Hl>とされています。
          </p>
          <p className="text-xs mt-3 text-gray-600">
            <a href={KTR} className={A} target="_blank" rel="noopener noreferrer">関東地方整備局 東京国道事務所「街路樹管理マニュアル」（令和4年2月・PDF）</a>の4章・12章、<a href={RINYA} className={A} target="_blank" rel="noopener noreferrer">林野庁「森林整備保全事業における支障木の取扱いについて」（令和3年2月4日・PDF）</a>をもとに当サイトで要約しました（いずれも2027年1月2日確認）。街路樹管理マニュアルは、道路に植えられた街路樹を対象にした資料です。
          </p>
        </>
      ),
    },
  ],
  stepsHeading: "庭の木が支障木になっていないか確かめる4つの手順",
  stepsIntro: <p>熊本市・熊本県の案内とガイドラインの記載にもとづく流れです。</p>,
  steps: [
    {
      title: "道路側の枝の高さを確かめる",
      desc: "車道側は地面から4.5m、歩道側は2.5mより低い位置に枝が出ていないかを見ます。熊本県は、建築限界にこだわらず道路上に張り出している樹木の管理を徹底するよう求めています。",
    },
    {
      title: "枯れ枝・折れ枝・傾きを確かめる",
      desc: "熊本県は、枯れ木・折れ木による通行障害やそのおそれを、支障となる例に挙げています。熊本市のガイドラインは、樹木点検などで異常を早期に発見することを求めています。",
    },
    {
      title: "電線の近くかどうかを確かめる",
      desc: "熊本県は、電線や電話線が近くにある場合は、事前に電力会社や電話会社に連絡するよう案内しています。",
    },
    {
      title: "剪定で済むか伐採が要るかを決める",
      desc: "ガイドラインは、多少の損傷や支障であれば延命措置や移植なども含めて総合的に検討するとしています。伐採する場合は、近所への周知にも配慮します。",
    },
  ],
  ngHeading: "支障木の対応で避けたいこと",
  ngs: [
    {
      title: "道路の上での作業を無断で始めることは避けます",
      desc: "熊本県は、道路上で作業する場合は道路占用許可や道路使用許可などの手続きが必要となる場合があるとし、管轄の維持管理課へ問い合わせるよう案内しています。",
    },
    {
      title: "手の届かない高い枝を無理に切ることは避けます",
      desc: "熊本県は、高所での作業は転落防止などの安全面に十分配慮し、手の届かない高い位置での作業は専門業者に依頼することを勧めています。",
    },
    {
      title: "電線にかかった枝を自分で切ることは避けます",
      desc: "電線や電話線が近い場合は、事前に電力会社や電話会社に連絡します（熊本県）。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      <Hl>高さ2.5mを超える位置の枝、太い幹の伐採、道路や電線に近い木</Hl>は、剪定・伐採業者に相談してください。「道路側の枝を建築限界より上まで上げたい」「電線に近い」と伝えると、作業の段取りを決めやすくなります。
    </p>,
    <p key="2">
      電線に枝が触れているときの連絡先は<Link href="/densen-eda-sesshoku/" className={A}>電線に木の枝が触れているとき</Link>、倒れた木の片付けは<Link href="/toboku-shori/" className={A}>倒木の処理</Link>、隣家に越えた枝は<Link href="/eda-ekkyo/" className={A}>隣家への枝の越境</Link>、伐採と抜根の考え方は<Link href="/bassai-bakkon-chigai/" className={A}>伐採と抜根の違い</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "支障木の剪定・伐採を業者に相談する",
  ctaText: "道路にはみ出した枝の剪定や、枯れて危険な木の伐採は、高所作業に慣れた業者に任せると安心です。",
  faqHeading: "支障木でよくある質問",
  faqs: [
    {
      q: "支障木とはどういう意味ですか？",
      a: "熊本市の公共施設樹木の維持管理ガイドラインは、支障木を「景観上、管理上、利用上、不必要あるいは危険な樹木」としています。",
    },
    {
      q: "道路にはみ出した庭木を市が切ってくれますか？",
      a: "熊本市は、私有地から道路上へ越境している樹木は土地の所有者に所有権があるため、原則として市では伐採や剪定ができないとしています。熊本県は、緊急の場合は道路管理者が予告なく伐採・撤去することがあるとしています。",
    },
    {
      q: "道路にはみ出した木は市役所に連絡すればよいですか？",
      a: "市町村道であれば、その市町村が道路を管理しています（道路法第16条）。都道府県道は都道府県、国道は区間により国土交通大臣か都道府県が管理します。国が管理する国道では、区間ごとに担当の出張所があります。",
    },
    {
      q: "支障枝とは何ですか？",
      a: "関東地方整備局の街路樹管理マニュアルでは、標識や信号を見えにくくしている街路樹への対応として「支障枝の撤去等」を挙げています。木全体ではなく、妨げになっている枝だけを取り除く場面で使われています。",
    },
    {
      q: "道路側の枝はどの高さまで切ればよいですか？",
      a: "熊本市・熊本県の案内では、道路法・道路構造令により、車道の上空4.5m、歩道の上空2.5mの範囲に通行の障害となる物を置いてはならないとされています。熊本県は、この範囲にこだわらず道路上に張り出した樹木を管理するよう求めています。",
    },
    {
      q: "支障木は必ず伐採しなければなりませんか？",
      a: "熊本市のガイドラインは、枯損木・支障木の簡便で完全な処理は伐採としつつ、多少の損傷や支障の場合は延命措置や損傷部の手当、移植など総合的な検討が必要としています。",
    },
  ],
  related: [
    { href: "/densen-eda-sesshoku/", label: "電線に木の枝が触れているとき", desc: "電力会社への連絡" },
    { href: "/toboku-shori/", label: "倒木の処理", desc: "倒れた木の片付けと連絡先" },
    { href: "/eda-ekkyo/", label: "隣家への枝の越境", desc: "隣地に越えた枝" },
    { href: "/niwaki-bassai-kyoka/", label: "庭木の伐採に許可・届出は必要か", desc: "切る前の確認" },
  ],
};

export default function ShishobokuPage() {
  return <KnowArticle data={data} />;
}
