import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../../../components/KnowArticle";

const PATH = "/area/maebashi/senteieda/";
const A = "text-[#2D7F3E] underline";
const SRC = "https://www.city.maebashi.gunma.jp/kurashi_tetsuzuki/1/3/3/10362.html";

export const metadata: Metadata = {
  title: {
    absolute: "荻窪清掃工場・六供清掃工場への持ち込み｜前橋市の剪定枝は長さ50cm・太さ4cmまで｜お庭のミカタ",
  },
  description:
    "荻窪清掃工場（電話027-269-0621）と六供清掃工場には、前橋市内で出た剪定枝等を持ち込めます。受付は8時30分～11時45分と13時～16時30分で、富士見クリーンステーションでは剪定枝を処分していません。長さ50cm・太さ4cmを超えるものは工場で処理できないため一般廃棄物処理業者に有料で依頼します。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "前橋市の剪定枝の持ち込み先｜清掃工場2か所と受付時間、処理できない大きさ",
    description:
      "前橋市の剪定枝の自己搬入先は六供清掃工場と荻窪清掃工場。長さ50cm・太さ4cmを超えるものは処理業者へ。市の公式ページをもとに整理しました。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const data: KnowArticleData = {
  slug: "area/maebashi/senteieda",
  published: "2026-11-01",
  updatedLabel: "2027年1月2日",
  parent: { href: "/area/maebashi/", label: "前橋の庭業者" },
  badge: "前橋市の地域情報",
  h1: "荻窪清掃工場・六供清掃工場への剪定枝の持ち込み｜前橋市の受付時間と大きさの決まり",
  breadcrumbLabel: "前橋市の剪定枝の持ち込み先",
  tagChips: ["前橋市", "剪定枝", "自己搬入", "六供清掃工場", "荻窪清掃工場"],
  ldHeadline: "前橋市の剪定枝の持ち込み先｜清掃工場2か所と受付時間、処理できない大きさ",
  ldDescription:
    "前橋市の剪定枝等の自己搬入先（六供清掃工場・荻窪清掃工場）、対象となるもの、工場で処理できない大きさ（長さ50cm・太さ4cm超）、受付時間と休業日を市の公式ページをもとに整理した記事です。",
  lead: (
    <>
      <p className="mb-4">
        荻窪清掃工場（前橋市荻窪町677番地）と六供清掃工場には、<Hl>前橋市内から発生した剪定枝（枝木）・竹・草・葉・幹・根株</Hl>を持ち込めます。<Hl>長さ50センチメートル、太さ4センチを超えるものは工場で処理できません</Hl>。<Hl>富士見クリーンステーションでは剪定枝の処分を行っていません</Hl>。搬入する前に、予定する清掃工場へ電話で確認するよう案内されています（出典：<a href={SRC} className={A} target="_blank" rel="noopener noreferrer">前橋市「剪定枝等の搬入先について」</a>、2026年11月1日・11月25日確認）。
      </p>
      <div className="mb-4 overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-[#F3F8F3]">
              <th className="border border-gray-200 p-2 text-left">項目</th>
              <th className="border border-gray-200 p-2 text-left">荻窪清掃工場</th>
              <th className="border border-gray-200 p-2 text-left">六供清掃工場</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th className="border border-gray-200 p-2 text-left">所在地</th>
              <td className="border border-gray-200 p-2">前橋市荻窪町677番地</td>
              <td className="border border-gray-200 p-2">前橋市六供町三丁目1番地14</td>
            </tr>
            <tr>
              <th className="border border-gray-200 p-2 text-left">電話</th>
              <td className="border border-gray-200 p-2">027-269-0621</td>
              <td className="border border-gray-200 p-2">027-224-0130</td>
            </tr>
            <tr>
              <th className="border border-gray-200 p-2 text-left">受付時間</th>
              <td className="border border-gray-200 p-2" colSpan={2}>午前8時30分～11時45分、午後1時00分～4時30分</td>
            </tr>
            <tr>
              <th className="border border-gray-200 p-2 text-left">休業日</th>
              <td className="border border-gray-200 p-2" colSpan={2}>土曜・日曜、祝日（月曜・火曜を除く）、年末年始</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        このページで扱うのは剪定枝等の搬入です。<Hl>剪定枝以外の家庭ごみや粗大ごみを荻窪清掃工場・六供清掃工場・富士見クリーンステーションへ持ち込む場合</Hl>は、受け入れるごみの種類と手数料を、前橋市ホームページの<a href="https://www.city.maebashi.gunma.jp/kurashi_tetsuzuki/1/3/3/10367.html" className={A} target="_blank" rel="noopener noreferrer">「家庭ごみの自己搬入方法についてお知らせします」</a>か、各施設への電話で確認してください。ごみ集積場所への出し方は変更がないとされているため、集積所に出す場合は市の分別ルールで確認してください。
      </p>
    </>
  ),
  conclusionTitle: "剪定枝等は六供清掃工場か荻窪清掃工場へ、事前に電話で確認してから持ち込みます。長さ50cm・太さ4cmを超えるものは工場では処理できません。",
  conclusionBody: (
    <p>
      対象は<Hl>前橋市内から発生した剪定枝（枝木）、竹、草、葉、幹、根株</Hl>です。<Hl>長さ50センチメートル、太さ4センチを超えるもの</Hl>は工場で処理できないため、一般廃棄物処理業者（木くず）などに有料で処理を依頼します（出典：<a href={SRC} className={A} target="_blank" rel="noopener noreferrer">前橋市「剪定枝等の搬入先について」</a>、2026年11月1日確認）。
    </p>
  ),
  basicsHeading: "前橋市の剪定枝の持ち込みで押さえる4つのポイント",
  basicsLabel: "ポイント",
  basics: [
    {
      title: "搬入先は六供清掃工場と荻窪清掃工場",
      desc: "六供清掃工場（前橋市六供町三丁目1番地14、電話027-224-0130）と荻窪清掃工場（前橋市荻窪町677番地、電話027-269-0621）です。富士見クリーンステーションでは剪定枝を処分していません。",
    },
    {
      title: "対象は市内で出た枝木・竹・草・葉・幹・根株",
      desc: "前橋市内から発生した剪定枝（枝木）、竹、草、葉、幹、根株が対象です。",
    },
    {
      title: "長さ50cm・太さ4cmを超えるものは工場で処理できない",
      desc: "長さ50センチメートル、太さ4センチを超えるものは工場で処理できません。一般廃棄物処理業者（木くず）等に有料で処理を依頼します。",
    },
    {
      title: "受付は午前と午後、土日と一部の祝日は休み",
      desc: "搬入受付時間は午前8時30分から11時45分、午後1時00分から4時30分です。休業日は土曜・日曜、祝日（月曜・火曜を除く）と年末年始です。",
    },
  ],
  stepsHeading: "前橋市で剪定枝を清掃工場に持ち込むまでの手順（4つの手順）",
  steps: [
    {
      title: "長さ50cm・太さ4cm以内に切りそろえる",
      desc: "工場で処理できる大きさにそろえます。それを超える幹や太い枝は、処理業者への依頼を検討します。",
    },
    {
      title: "搬入する清掃工場を決めて電話で確認する",
      desc: "六供清掃工場か荻窪清掃工場のどちらに持ち込むかを決め、事前に電話で確認します。",
    },
    {
      title: "受付時間内に持ち込む",
      desc: "午前8時30分から11時45分、または午後1時00分から4時30分に持ち込みます。土曜・日曜、祝日（月曜・火曜を除く）、年末年始は休業日です。",
    },
    {
      title: "大きなものは処理業者に依頼する",
      desc: "長さ50cm・太さ4cmを超えるものは、一般廃棄物処理業者（木くず）等に有料で処理を依頼します。市は木くずのリサイクル案内も公開しています。",
    },
  ],
  ngHeading: "前橋市で剪定枝を持ち込むときに避けたいこと",
  ngs: [
    {
      title: "富士見クリーンステーションに持ち込みません",
      desc: "富士見クリーンステーションでは剪定枝の処分を行っていません。",
    },
    {
      title: "確認せずに持ち込みません",
      desc: "事前に搬入を予定する清掃工場へ電話で確認するよう案内されています。",
    },
    {
      title: "太さ4cmを超える枝をそのまま持ち込みません",
      desc: "長さ50cm、太さ4cmを超えるものは工場で処理できません。",
    },
  ],
  proHeading: "業者に頼む場合の確認点",
  proParas: [
    <p key="1">
      前橋市では太さ4cmを超える枝は清掃工場で処理できないため、太い枝が出る剪定や伐採は、業者に<Hl>処分まで含めて</Hl>依頼すると手間が少なく済みます。剪定110番は料金ページで「剪定 4,000円~(税込)」と示し、処分が必要な場合などは別途料金が発生する場合があること、地域によって別途出張費用がかかる場合があることを記載しています（出典：<a href="https://www.sharing-tech.co.jp/sentei/price/" className={A} target="_blank" rel="noopener noreferrer">剪定110番「料金」</a>、2026年11月1日確認）。
    </p>,
    <p key="2">
      前橋で依頼できる庭業者の比較は<Link href="/area/maebashi/" className={A}>前橋の庭業者おすすめ</Link>、処分方法の全体像は<Link href="/senteieda-shobun/" className={A}>剪定枝の処分方法</Link>にまとめています。
    </p>,
  ],
  ctaHeading: "太い枝が出るときは、処分込みで見積もりを取る",
  ctaText:
    "太さ4cmを超える枝や幹は清掃工場では処理できません。剪定や伐採を依頼するときは、処分費が見積もりに含まれているかを確認してから依頼先を決めてください。",
  faqHeading: "前橋市の剪定枝に関するよくある質問",
  faqs: [
    {
      q: "前橋市で剪定枝を持ち込める場所はどこですか？",
      a: "六供清掃工場と荻窪清掃工場です。富士見クリーンステーションでは剪定枝の処分を行っていません。",
    },
    {
      q: "荻窪清掃工場の電話番号と受付時間は？",
      a: "荻窪清掃工場は前橋市荻窪町677番地、電話027-269-0621です。剪定枝等の搬入受付時間は午前8時30分から11時45分、午後1時00分から4時30分で、土曜・日曜、祝日（月曜・火曜を除く）と年末年始は休業日です（2026年11月25日確認）。",
    },
    {
      q: "どのくらいの太さまで持ち込めますか？",
      a: "長さ50センチメートル、太さ4センチを超えるものは工場で処理できません。一般廃棄物処理業者（木くず）等に有料で依頼します。",
    },
    {
      q: "受付時間と休みの日は？",
      a: "午前8時30分から11時45分、午後1時00分から4時30分です。休業日は土曜・日曜、祝日（月曜・火曜を除く）と年末年始です。",
    },
    {
      q: "草や根も持ち込めますか？",
      a: "前橋市内から発生した剪定枝（枝木）、竹、草、葉、幹、根株が対象とされています。",
    },
  ],
  related: [
    { href: "/area/maebashi/", label: "前橋の庭業者おすすめ", desc: "剪定・伐採・草刈りを依頼できる業者の比較" },
    { href: "/senteieda-shobun/", label: "剪定枝の処分方法", desc: "ごみ収集・持ち込み・業者処分の比べ方" },
    { href: "/bassai-110ban-bassai-bakkon/", label: "伐採110番の伐採・抜根", desc: "太い幹や根株が出る作業の依頼先" },
    { href: "/sentei-110ban-sentei-ryokin/", label: "剪定110番の剪定料金", desc: "料金ページの表示と処分費の確認点" },
  ],
};

export default function MaebashiSenteiedaPage() {
  return <KnowArticle data={data} />;
}
