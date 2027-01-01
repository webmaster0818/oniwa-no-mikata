import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/karibarai-maintenance/";
const A = "text-[#2D7F3E] underline";
const KINKI = "https://www-2.kkr.mlit.go.jp/kingi/kensetsu/bcu0ke0000000ahr-att/katakakeshiki.pdf";
const NARO = "https://www.naro.go.jp/org/iam/anzenweb/poster/poster_A4/poster_22.pdf";

export const metadata: Metadata = {
  title: {
    absolute: "草刈機（刈払機・草刈り機）のメンテナンス｜使用後の清掃・点検と保管、症状別に見る箇所｜お庭のミカタ",
  },
  description:
    "刈払機（肩掛け式の草刈り機）のメンテナンスを、国土交通省近畿地方整備局の安全対策マニュアルと農研機構の安全資料をもとにまとめました。使用後の清掃と点検、定期的なグリスアップや点火プラグの清掃、長期保管前の燃料の抜き取り、エンジンがかからないときなど症状別に見る箇所を解説します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "刈払機（草刈り機）のメンテナンス",
    description:
      "使用後・定期・長期保管前に行う刈払機の手入れを、公的な資料をもとに整理しました。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const ROWS: { timing: string; item: string; source: string }[] = [
  { timing: "作業前", item: "刈刃の欠け・ひび割れ・変形がないか確認し、正しい工具で確実に締め付ける", source: "近畿地方整備局" },
  { timing: "作業前", item: "刈刃の取付けネジは左ネジが多いため、締めたつもりで緩めていないか確認する", source: "農研機構" },
  { timing: "使用後（日々）", item: "エンジン周辺の刈草・ホコリを取り除き、油や汚れを拭き取る", source: "近畿地方整備局" },
  { timing: "使用後（日々）", item: "エアクリーナの確認と清掃", source: "近畿地方整備局" },
  { timing: "使用後（日々）", item: "燃料タンクの空気穴の周辺と燃料フィルタの確認・清掃", source: "近畿地方整備局" },
  { timing: "使用後（日々）", item: "刈刃周辺のゴミを取り除き、ひび割れ・欠け・ガタツキ・緩みがないか確認", source: "近畿地方整備局" },
  { timing: "使用後（日々）", item: "肩掛けバンド・吊り金具・飛散防護カバーの状態確認", source: "近畿地方整備局" },
  { timing: "定期的に", item: "歯車室・シャフトの点検とグリスアップ", source: "近畿地方整備局" },
  { timing: "定期的に", item: "マフラー周辺の清掃、点火プラグの取り外し・清掃", source: "近畿地方整備局" },
  { timing: "定期的に", item: "刃先の目立て（ヤスリ・砥石）、チップソーは切れ味が落ちたら交換", source: "近畿地方整備局" },
  { timing: "長期保管前", item: "各部の点検・整備の後、燃料を抜き取ってから保管する", source: "近畿地方整備局" },
];

const table = (
  <div className="overflow-x-auto mt-4">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="bg-[#f3f7f1]">
          <th className="border px-2 py-2 text-left">時期</th>
          <th className="border px-2 py-2 text-left">手入れの内容</th>
          <th className="border px-2 py-2 text-left">出典</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map((r, i) => (
          <tr key={i}>
            <td className="border px-2 py-2">{r.timing}</td>
            <td className="border px-2 py-2">{r.item}</td>
            <td className="border px-2 py-2">{r.source}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="text-xs mt-2 text-gray-600">
      2026年11月21日に、国土交通省近畿地方整備局 近畿技術事務所「肩掛け式草刈機の安全対策マニュアル（案）」（2021年2月）の「作業前の確認」「作業後の点検・整備」「定期的な点検・整備」と、農研機構のポスター「刈払機の事故を防止するために」を開き、手入れの時期ごとに当サイトで並べ替えました。機種ごとの内容は各メーカーの取扱説明書に従ってください。
    </p>
  </div>
);

const data: KnowArticleData = {
  slug: "karibarai-maintenance",
  published: "2026-11-21",
  updatedLabel: "2027年1月1日",
  h1: "刈払機（草刈り機）のメンテナンス｜使用後の清掃・定期点検・長期保管前の燃料抜き",
  breadcrumbLabel: "刈払機のメンテナンス",
  tagChips: ["刈払機", "草刈り機", "メンテナンス", "点検", "保管"],
  ldHeadline: "刈払機（草刈り機）のメンテナンス｜使用後の清掃・定期点検・長期保管前の燃料抜き",
  ldDescription:
    "刈払機（肩掛け式の草刈り機）の使用後の清掃と点検、定期的な整備、長期保管前の燃料の抜き取り、刈刃の点検を、国土交通省近畿地方整備局と農研機構の資料をもとに解説した記事です。",
  lead: (
    <>
      <p className="mb-4">
        草刈機（刈払機）のメンテナンスは、<Hl>使い終わるたびの清掃と点検</Hl>が基本です。国土交通省近畿地方整備局 近畿技術事務所の「肩掛け式草刈機の安全対策マニュアル（案）」は、使用後に刈草やホコリなどを清掃し、簡単な点検や整備を行うことで、<Hl>故障や事故を防ぎ、安定した草刈性能が確保される</Hl>としています。長期間保管する場合は、各部の点検・整備の後、燃料の劣化やエンジンへの影響を考慮して<Hl>燃料を抜き取ってから保管する</Hl>としています（出典：<a href={KINKI} className={A} target="_blank" rel="noopener noreferrer">国土交通省 近畿地方整備局「肩掛け式草刈機の安全対策マニュアル（案）」（PDF）</a>、2027年1月1日確認）。
      </p>
      <p>
        刈刃の点検については、農研機構が<Hl>刈刃の取付けネジは左ネジが多く、締め付けたつもりが緩めてしまうことがある</Hl>と注意を促しています（出典：<a href={NARO} className={A} target="_blank" rel="noopener noreferrer">農研機構「刈払機の事故を防止するために」（PDF）</a>、2026年11月21日確認）。本記事では、2つの資料の記載を手入れの時期ごとに並べ替えて整理します。
      </p>
    </>
  ),
  conclusionTitle: "使うたびにエンジン周り・エアクリーナ・燃料タンク・刈刃を清掃・点検し、定期的にグリスアップと点火プラグの清掃を行います。しばらく使わないときは燃料を抜いて保管します。",
  conclusionBody: (
    <>
      <p>
        2つの資料に書かれている手入れを、時期ごとに当サイトで並べると次のとおりです。近畿地方整備局のマニュアルは河川堤防の除草作業向けですが、家庭で使う肩掛け式の刈払機にも同じ部品があります。
      </p>
      {table}
    </>
  ),
  basicsHeading: "刈払機のメンテナンスに関する4つの基本",
  basicsIntro: (
    <p>
      以下は、近畿地方整備局のマニュアルと農研機構の資料に書かれている内容を整理したものです。詳しい整備方法は、お使いの機種の取扱説明書に従ってください。
    </p>
  ),
  basicsLabel: "基本",
  basics: [
    {
      title: "エアクリーナの汚れは始動不良の原因になる",
      desc: "近畿地方整備局のマニュアルでは、エアクリーナが汚れていたりゴミが詰まっていたりすると、エンジンが始動しにくくなることや回転が十分に上がらなくなることがあるとしています。",
    },
    {
      title: "燃料タンクの空気穴が詰まると燃料が届かない",
      desc: "同じマニュアルでは、燃料タンクの空気穴が汚れていたりゴミが詰まっていたりすると燃料が十分に供給されないとし、混合燃料を使う場合は小さなゴミが付着しやすいとしています。",
    },
    {
      title: "燃料は機種で決まっている",
      desc: "マニュアルでは、4サイクルエンジンと2サイクルエンジンの違いを確認し、必ず規定の燃料を使うとしています。2サイクルエンジンの混合燃料は、決められた混合比（50：1など）で準備するとしています。",
    },
    {
      title: "刈刃のひびや欠けは破片が飛ぶ原因になる",
      desc: "農研機構の資料では、刈刃にヒビが入ったり欠けたまま使用すると破片が飛んできて危険とし、異常があるときは新しい刈刃と交換するとしています。",
    },
  ],
  extraSections: [
    {
      heading: "草刈機の調子が悪いときに見る箇所（症状別）",
      body: (
        <>
        <p className="mt-4">
          次の表は、近畿地方整備局のマニュアルに載っている代表的なトラブルシューティングの例です（出典：<a href={KINKI} className={A} target="_blank" rel="noopener noreferrer">国土交通省 近畿地方整備局「肩掛け式草刈機の安全対策マニュアル（案）」（PDF）</a>を加工して作成、2027年1月1日確認）。点検は、<Hl>エンジンを止め、冷えてから</Hl>行ってください。
        </p>
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[#f3f7f1]">
                <th className="border px-2 py-2 text-left">症状</th>
                <th className="border px-2 py-2 text-left">主に見る箇所</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-2 py-2">エンジンが始動しない</td>
                <td className="border px-2 py-2">燃料系統、点火プラグ関連、エアクリーナ</td>
              </tr>
              <tr>
                <td className="border px-2 py-2">エンジンの回転が上がらない・安定しない</td>
                <td className="border px-2 py-2">暖機不足、燃料フィルタ、エアクリーナ、オーバーヒート、マフラー関連、水の混入</td>
              </tr>
              <tr>
                <td className="border px-2 py-2">刈刃が回転しない</td>
                <td className="border px-2 py-2">刈刃の締め付け、刈草の詰まり、駆動系</td>
              </tr>
              <tr>
                <td className="border px-2 py-2">刈刃の回転を調整できない</td>
                <td className="border px-2 py-2">スロットルレバー、ワイヤー、燃料系統</td>
              </tr>
              <tr>
                <td className="border px-2 py-2">エンジンが停止しない</td>
                <td className="border px-2 py-2">停止スイッチ、電気系統</td>
              </tr>
              <tr>
                <td className="border px-2 py-2">異音や振動がある</td>
                <td className="border px-2 py-2">各部の締め付け・グリスアップ、刈刃の損傷、異物の付着、本体の歪み</td>
              </tr>
              <tr>
                <td className="border px-2 py-2">異臭や煙が出る</td>
                <td className="border px-2 py-2">油脂類の不足・漏れ、刈草の焦げ・燃焼、エンジン不良</td>
              </tr>
            </tbody>
          </table>
          <p className="text-xs mt-2 text-gray-600">
            機種ごとの詳しい手順は、取扱説明書のトラブルシューティングで確かめてください。
          </p>
        </div>
        <p className="mt-4">
          同マニュアルは、取扱説明書を見ても原因が分からず解決しない場合は、必ずサービス工場などに修理を依頼し、<Hl>故障した状態で作業を続けない</Hl>よう求めています。
        </p>
        </>
      ),
    },
  ],
  stepsHeading: "使用後に行う4つの手入れの手順",
  stepsIntro: (
    <p>
      エンジンを止め、エンジンやマフラーが冷えてから作業します。刈刃に触れるため、手袋を着用してください。
    </p>
  ),
  steps: [
    {
      title: "エンジン周りの刈草とホコリを取る",
      desc: "近畿地方整備局のマニュアルでは、エンジンの周りには吸気・排気・高温となる場所があるため、刈草やホコリを取り除き、油や汚れを拭き取るとしています。",
    },
    {
      title: "エアクリーナと燃料タンク周りを清掃する",
      desc: "エアクリーナの確認と清掃、燃料タンクの空気穴の周辺の清掃を行います。燃料フィルタは使用時間により汚れるため、タンクの内部から引き出して確認・清掃するとしています。",
    },
    {
      title: "刈刃の周辺を清掃し、ひび・欠け・緩みを確かめる",
      desc: "刈刃を固定しているボルトの内側や歯車室にも小さなゴミが付着することがあるため、定期的に内部を確認して清掃するとしています。",
    },
    {
      title: "肩掛けバンドや飛散防護カバーを確かめる",
      desc: "マニュアルでは、肩掛けバンド・吊り金具・飛散防護カバーなどに異常が見られる場合は、そのまま使用せずに調整や部品交換を行うとしています。",
    },
  ],
  ngHeading: "刈払機の手入れで避けたいこと",
  ngs: [
    {
      title: "エンジンを止めずに刈刃の詰まりを取ることは避けます",
      desc: "農研機構の資料では、刈刃への巻き付きや詰まりは、必ずエンジンを停止させ、刈刃が止まったのを確認してから取り除くとしています。",
    },
    {
      title: "エンジンが熱いうちに燃料を補給することは避けます",
      desc: "近畿地方整備局のマニュアルでは、燃料の補給は必ずエンジンを停止し、エンジンやマフラーが冷えた状態で、平坦で周囲に燃えやすいものがない場所で行うとしています。",
    },
    {
      title: "飛散防護カバーを外したまま使うことは避けます",
      desc: "農研機構の資料では、カバーは決まった位置に取り付けて使用し、後ろへずらしたり取り外したりするのは危険としています。破損した場合は新品に交換するとしています。",
    },
  ],
  proHeading: "業者に頼む目安と依頼のポイント",
  proParas: [
    <p key="1">
      <Hl>エンジンがかからない状態が続く、歯車室やシャフトから異音がする、刈刃の交換に自信がない</Hl>といった場合は、購入した販売店やメーカーの修理窓口に相談してください。庭の草刈りそのものを任せたい場合は、草刈りに対応する業者に依頼する方法もあります。
    </p>,
    <p key="2">
      刈払機を安全に使う方法は<Link href="/karibarai-anzen/" className={A}>草刈り機（刈払機）を安全に使う</Link>、庭仕事の道具全般の手入れは<Link href="/niwa-dogu-erabikata/" className={A}>庭仕事の道具の選び方と手入れ</Link>、草刈りの料金の例は<Link href="/kusakari-110ban-kusakari-ryokin/" className={A}>草刈り110番の草刈り料金</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "草刈りを任せたいときに相談する",
  ctaText:
    "刈払機は使うたびの清掃と点検で長く使えます。手入れや作業の負担が大きいときは、草刈りを業者に任せる方法もあります。",
  faqHeading: "刈払機のメンテナンスのよくある質問",
  faqs: [
    {
      q: "冬の間しまっておくときはどうすればよいですか？",
      a: "近畿地方整備局のマニュアルでは、使用後に長期間保管する場合は、各部の点検・整備の後、燃料の劣化やエンジンへの影響を考慮して燃料を抜き取ってから保管するとしています。",
    },
    {
      q: "草刈機の回転が上がらないときは、どこを見ればよいですか？",
      a: "近畿地方整備局のマニュアルでは、主な箇所として、暖機不足、燃料フィルタ、エアクリーナ、オーバーヒート、マフラー関連、水の混入を挙げています。燃料フィルタは使用時間により汚れやホコリで詰まることがあるため、燃料タンクの内部から引き出して確認し、清掃します。",
    },
    {
      q: "刈刃の目立ては自分でできますか？",
      a: "マニュアルでは、長時間使用すると刃先が摩耗したり欠損したりするとし、ヤスリや砥石で目立てができる場合には刃先を整形し、チップソーなどは切れ味が低下したら部品交換するとしています。",
    },
    {
      q: "久しぶりに使うときにエンジンがかかりにくいのはなぜですか？",
      a: "マニュアルでは、気温が低い場合や長期間使用していなかった際の始動について、燃料ポンプとチョークレバーを調整してからエンジンを始動するとしています。エアクリーナの汚れや燃料タンクの空気穴の詰まりも、始動しにくくなる原因として挙げています。",
    },
    {
      q: "点検の記録はつけたほうがよいですか？",
      a: "近畿地方整備局のマニュアルには、刈刃の状態・燃料・エアクリーナとマフラー・飛散防護カバー・グリスアップ・異音や振動など10項目と「その他」からなる日常点検の記録用紙の例が付いています。家庭でも、同じ項目を使う前に確かめると点検漏れを防げます。",
    },
  ],
  related: [
    {
      href: "/chainsaw-metate/",
      label: "チェーンソーの研ぎ方（目立て）",
      desc: "ソーチェーンの目立て",
    },
    {
      href: "/kusakari-jiki/",
      label: "草刈りの時期",
      desc: "5・7・9月の年3回が目安",
    },
    {
      href: "/karibarai-anzen/",
      label: "草刈り機（刈払機）を安全に使う",
      desc: "飛び石・キックバックと服装",
    },
    {
      href: "/niwa-dogu-erabikata/",
      label: "庭仕事の道具の選び方と手入れ",
      desc: "道具ごとの手入れの基本",
    },
    {
      href: "/chainsaw-tsukaikata/",
      label: "チェーンソーの使い方と安全",
      desc: "エンジン工具の扱い方",
    },
    {
      href: "/zasso-taisaku/",
      label: "雑草対策の方法比較",
      desc: "草刈りの回数を減らす方法",
    },
  ],
};

export default function KaribaraiMaintenancePage() {
  return <KnowArticle data={data} />;
}
