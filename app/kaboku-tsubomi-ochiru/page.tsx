import type { Metadata } from "next";
import Link from "next/link";
import KnowArticle, { Hl, SITE, type KnowArticleData } from "../components/KnowArticle";

const PATH = "/kaboku-tsubomi-ochiru/";

export const metadata: Metadata = {
  title: {
    absolute: "花木のつぼみが落ちる・咲かずに落ちる｜原因の見分け方と翌年に向けた手入れをわかりやすく解説｜お庭のミカタ",
  },
  description:
    "ツバキやサザンカ、ツツジなどの花木で、つぼみが咲く前に落ちるときの見方を一般知識として解説。つぼみが育つ時期の水切れ、水はけの悪さや根詰まり、室内の乾燥、病気による落蕾の見分け方、確認の手順、避けるべき対処、業者に相談する目安まで、公的機関の資料をもとに編集部がまとめました。",
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: "花木のつぼみが落ちる・咲かずに落ちる｜原因の見分け方と翌年に向けた手入れ",
    description:
      "つぼみが咲く前に落ちる原因は、落ちた季節よりも前、つぼみが作られていた時期の管理にあることが多いとされます。病気による落蕾との見分け方と確認の手順を解説します。",
    url: `${SITE}${PATH}`,
    type: "article",
    images: ["/images/kv-top.jpg"],
  },
};

const data: KnowArticleData = {
  slug: "kaboku-tsubomi-ochiru",
  published: "2026-10-22",
  updatedLabel: "2026年12月23日",
  h1: "花木のつぼみが落ちる・咲かずに落ちる｜原因の見分け方と翌年に向けた手入れをわかりやすく解説",
  breadcrumbLabel: "花木のつぼみが咲く前に落ちる",
  tagChips: ["つぼみ", "落蕾", "花木", "ツバキ"],
  ldHeadline: "花木のつぼみが落ちる・咲かずに落ちる｜原因の見分け方と翌年に向けた手入れ",
  ldDescription:
    "花木のつぼみが咲く前に落ちるときの一般知識。つぼみが育つ時期の水切れ、水はけの悪さや根詰まり、病気による落蕾の見分け方、確認の手順、避けるべき対処、相談の目安をまとめた記事です。",
  lead: (
    <>
      <p className="mb-4">
        椿（ツバキ）の蕾（つぼみ）が咲く前に落ちる理由は、大きく分けて2つです。
        1つは<Hl>つぼみが育っていた時期の水切れや水はけの悪さなど、管理や環境による落蕾</Hl>です。カリフォルニア大学の総合的病害虫管理（UC IPM）は、つぼみの早期落下を病原体ではなく栽培管理に起因する障害とし、今季の落蕾はつぼみが育っていた前年の夏から秋の管理不足によるものと説明しています（<a href="https://ipm.ucanr.edu/home-and-landscape/premature-bud-drop/" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">UC IPM「Premature Bud Drop」</a>・2026年11月14日確認）。
      </p>
      <p className="mb-4">
        もう1つは<Hl>ツバキ菌核病による落蕾</Hl>です。石川県の病害虫防除室は、この病気は花だけに発生し「花蕾や開花中の花弁に感染し、褐変して早期に落下します」と説明しています（<a href="https://www.pref.ishikawa.lg.jp/noken/noushi/boujositsu_dayori/documents/boujo15.pdf" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">石川県農林総合研究センター 病害虫防除室「ツバキ菌核病に注意！」</a>・2026年11月14日確認）。
        <Hl>つぼみや花びらが茶色く変色して落ち、株元に直径1cm前後の杯の形をした小さなキノコがある</Hl>場合はこの病気を疑い、落ちた花やつぼみを集めて処分してください。
      </p>
      <p className="mb-4">
        つぼみではなく、<Hl>咲いた椿の花が形を保ったまま丸ごと落ちるのは、ツバキの散り方</Hl>です。東京都建設局が掲載する井の頭恩賜公園の花便りは、サザンカとツバキはよく似ているものの「花びらが一枚ずつ落ちるのがサザンカで、花が咲いたまま落ちるのがツバキです」と説明しています（<a href="https://www.kensetsu.metro.tokyo.lg.jp/documents/d/kensetsu/flower20251212-pdf" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">東京都建設局「井の頭恩賜公園花便り」令和7年12月12日号</a>・2026年12月6日確認）。花びらが茶色く変色してから落ちる場合は、上のツバキ菌核病を疑ってください。
      </p>
      <p className="mb-4">
        「つぼみはたくさん付いていたのに、咲く前にぽろぽろ落ちてしまった」「ツバキのつぼみが茶色くなって落ちる」「毎年つぼみは付くのに、半分も咲かない」といった悩みは、花を楽しみに待っていた分だけ落胆の大きい異変です。
      </p>
      <p>
        まず押さえていただきたいのは、<Hl>つぼみが落ちる原因は、落ちた時期よりも前、つぼみが作られていた時期の管理にあることが多い</Hl>という点です。カリフォルニア大学の総合的病害虫管理（UC IPM）の解説では、つぼみの早期落下は病原体ではなく栽培管理に起因する障害とされ、<Hl>今季の落蕾は、つぼみが育っていた前年の夏から秋の管理不足によるもの</Hl>と説明されています。一方で、ツバキのように<Hl>病気によってつぼみや花が褐変して早く落ちる</Hl>場合もあります。本記事では、両者の見分け方、確認の手順、翌年に向けて見直す点、業者に相談したほうがよい状態を整理します。
      </p>
    </>
  ),
  conclusionTitle: "落ちたつぼみの色と、前年の夏から秋の水やりを振り返ってください。褐変して落ちる場合は病気を疑い、落ちた花やつぼみは株元から片付けます。",
  conclusionBody: (
    <p>
      つぼみの落下で最初に見るべきなのは、<Hl>落ちたつぼみが緑のままか、茶色く変色しているか</Hl>です。褐変がなく落ちる場合は、水やりと根の状態を確認します。UC IPM は対策として<Hl>適切な水やりと良好な水はけ</Hl>を挙げ、新潟県都市緑花センターの相談回答も、ツバキのつぼみが落ちる原因に<Hl>根詰まりや排水不良</Hl>を挙げています。これに対し、ツバキでつぼみや花びらが<Hl>茶色く変色して早く落ちる場合は、ツバキ菌核病</Hl>の可能性があり、石川県の病害虫防除室は、落ちた病気の花を放置すると翌年の伝染源になると注意を促しています。<Hl>落ちたつぼみが増え続ける場合や、葉や枝にも異変がある場合は、業者に確認を依頼する</Hl>ことをおすすめします。外観だけで原因を断定することは難しいため、本記事は判断の目安としてお読みください。
    </p>
  ),
  basicsHeading: "つぼみが咲く前に落ちることに関する基礎知識（5つの項目）",
  basicsIntro: (
    <p>
      つぼみが作られる時期と、落ち方の違いを理解しておくと、原因の見当を付けやすくなります。
    </p>
  ),
  basicsLabel: "基本",
  basics: [
    {
      title: "花芽ができる時期は樹種ごとに異なり、夏にできる花木があります",
      desc: "新潟県都市緑花センターの植物Q&Aでは、花芽ができる時期を、クルメツツジは7月末から8月、サツキは8月頃、キンモクセイは8月上旬、ロウバイは6月から7月と回答しています。ツバキについては、UC IPM が、つぼみは前年の夏から秋に育つと説明しています。つぼみが落ちた時点の天候や手入れだけでなく、前年の夏までさかのぼって管理を振り返ってください。",
    },
    {
      title: "水の吸収が間に合わないと、つぼみは落ちます",
      desc: "UC IPM は、つぼみの早期落下を栽培管理による障害と位置付け、今季の落蕾はつぼみが育っていた前年の夏から秋の管理不足によるものと説明しています。鉢植えのツバキのつぼみが落ちるという相談に対し、新潟県都市緑花センターは、花が開くときには多くの水分が必要で、吸収が間に合わないと落下につながると回答しています。吸収を妨げる要件には根詰まりを挙げ、植え替えを勧めています。",
    },
    {
      title: "水はけの悪さや根の不調も、つぼみが落ちる原因に挙げられています",
      desc: "新潟県都市緑花センターは、つぼみは付くが咲かずに落ちるというツバキの相談に「排水不良による場合もある」と回答し、別の相談でも、根の活動がよくないとみて排水のよい所へ移すよう勧めています。米国コネチカット州農業試験場も、ツバキの生理的な落蕾に関わる要因の一つに水の与えすぎを挙げています。水を与えているのにつぼみが落ちる場合は、土の水はけを確認してください。見方は庭の水はけ改善の記事にまとめています。",
    },
    {
      title: "室内の乾燥、日照不足、高温、肥料の与えすぎでも落ちることがあります",
      desc: "コネチカット州農業試験場は、ツバキのつぼみが開く前に落ちる要因として、水の与えすぎのほかに、日照不足、高温、肥料の与えすぎを挙げ、均一な水やりで抑えられると説明しています。新潟県都市緑花センターは、11月中旬に室内へ取り込んだツバキの小さなつぼみが落ちた相談に、室内で空気の乾燥が進んだためとみられると回答しています。寒さについては、冬に凍って根が傷み、落葉につながったとみられる地植えのツバキの回答例があります。",
    },
    {
      title: "ツバキでは、病気によってつぼみや花が褐変して早く落ちることがあります",
      desc: "石川県の病害虫防除室の資料では、ツバキ菌核病は花だけに発生し、つぼみや開花中の花びらに感染して褐変させ、早く落下させると説明されています。症状のある株の周りの地面には、直径1センチ前後の杯の形をした小さなキノコが見られるとされます。病原菌は落ちた病気の花の中で夏を越し、翌年の開花期にキノコを生じるため、落ちた花を放置すると翌年の伝染源になるとされています。",
    },
  ],
  stepsHeading: "つぼみが落ちるときの確認手順（4つの手順）",
  stepsIntro: (
    <p>
      落ちたつぼみ、株元、前年からの管理を順に確認します。
    </p>
  ),
  steps: [
    {
      title: "落ちたつぼみの色と、落ち方を確認します",
      desc: "まず、落ちたつぼみをいくつか拾い、緑のままか、乾いて縮んでいるか、茶色く変色しているかを見ます。木全体から落ちているのか、特定の枝に偏っているのかもあわせて確認してください。変色したつぼみや、株元のキノコのようなものは、写真に撮って記録しておくと、あとで相談するときの手がかりになります。",
    },
    {
      title: "株元の土の湿り具合と、前年の夏から秋の水やりを振り返ります",
      desc: "根元の土を指で少し掘り、乾ききっているか、いつもじっとり湿っているかを確かめます。そのうえで、前の年の夏から秋に雨の少ない時期が続かなかったか、水やりを控えていなかったか、鉢植えを乾かしすぎていなかったかを振り返ってください。鉢植えの場合は、根が鉢いっぱいに回っていないかも確認します。原因がつぼみの育つ時期にあることが多いため、今の状態だけでなく、前年の様子を思い出すことが大切です。",
    },
    {
      title: "株元に褐変した花やキノコがないか、ツバキでは特に確認します",
      desc: "ツバキで、褐変したつぼみや花が落ちている場合は、株元の地面を観察し、杯の形をした小さなキノコが出ていないかを確認します。石川県の資料では、このキノコに刺激を与えると胞子が煙のように飛び散ると説明されています。病気が疑われる場合は、落ちた花やつぼみを集めて処分し、株元に掃き寄せないようにしてください。処分の方法はお住まいの自治体の分別ルールに従います。",
    },
    {
      title: "落蕾が続く場合や、葉や枝にも異変がある場合は業者へ相談します",
      desc: "数年続けてつぼみが大量に落ちる、葉の色が悪い、枝先が枯れ込んでいる、幹に穴や木くずがあるといった場合は、つぼみだけの問題ではなく、木全体が弱っている可能性があります。相談の際は、樹種、落ち始めた時期、落ちたつぼみの写真、株元の写真、前年の水やりや植え替え、根元の工事の有無を伝えると、原因の見当が付きやすくなります。",
    },
  ],
  ngHeading: "つぼみが落ちるときに避けるべき行動",
  ngs: [
    {
      title: "落ちたつぼみや花を、株元に掃き寄せたままにしないようにします",
      desc: "石川県の病害虫防除室は、落ちた花を株元に掃き寄せることは病原菌を接種しているようなものだとして、やめるよう呼びかけています。ツバキ菌核病の病原菌は落ちた病気の花の中で夏を越すため、株元に残すと翌年の発生につながります。原因がはっきりしない場合も、落ちたつぼみや花は集めて処分してください。",
    },
    {
      title: "土の乾き具合を確かめずに、水やりを急に増やすことは避けます",
      desc: "コネチカット州農業試験場は、水の与えすぎを、ツバキの落蕾に関わる要因と、根の傷みから葉が黄色くなる原因の両方に挙げています。UC IPM も、水やりと水はけの両方を対策に挙げています。水を増やす前に、必ず根元の土を触って乾き具合を確認してください。水やりの頻度や時間帯の考え方は庭木の水やりの記事を参考にしてください。",
    },
    {
      title: "原因が分からないうちに、肥料を多く与えることは控えます",
      desc: "コネチカット州農業試験場は、肥料の与えすぎをツバキの落蕾に関わる要因に挙げ、ツバキは土にたまる塩類の濃度の高さに特に弱いと説明しています。原因の見当が付くまでは肥料を控え、施肥の時期や考え方は庭木の肥料の記事を確認してから判断してください。",
    },
    {
      title: "つぼみが付いている時期に、枝先を刈り込むことは避けます",
      desc: "つぼみの付いた枝先を切ると、残っていたつぼみも失われます。新潟県都市緑花センターは、ツツジ類の刈り込みや剪定は、遅く行うと夏にできた花芽を切り落とすため、花後なるべくすみやかに行うのが基本と回答しています。適期は樹種によって異なります。剪定の時期は庭木の剪定時期の記事や花木の開花を良くする手入れの記事にまとめています。",
    },
  ],
  proHeading: "業者に相談したほうがよいケースと依頼の考え方",
  proParas: [
    <p key="1">
      <Hl>数年続けてつぼみが大量に落ちる、つぼみだけでなく葉の色も悪い、枝先が枯れ込んできた、幹に穴や木くずがある、植え替えや根元の工事のあとから落蕾が始まった</Hl>。このような場合は、つぼみだけの問題ではなく<Hl>木全体の健康の問題</Hl>として、庭木の手入れを扱う業者に確認を依頼してください。判断の結果、水はけの見直し、枯れ枝の整理、病気への対処、経過を見るといった方向性が示されます。一度だけ少しつぼみが落ちた程度で、葉や枝が元気な場合は、まず翌年に向けて水やりと株元の片付けを見直すことから始めてください。
    </p>,
    <p key="2">
      相談するときは、<Hl>樹種、落ち始めた時期、落ちたつぼみの色、株元の様子、前年の夏から秋の水やりの状況</Hl>を伝えると、原因の見当が付きやすくなります。費用は木の大きさや作業の内容で変わるため、現地を確認してもらったうえで、作業ごとの内訳を見積もりで確認してください。
    </p>,
    <p key="3">
      花が咲かない原因の全体像は<Link href="/kaboku-kaika-teire/" className="text-[#2D7F3E] underline">花木の開花を良くする手入れ</Link>、ツバキ・サザンカの手入れは<Link href="/tsubaki-sazanka-teire/" className="text-[#2D7F3E] underline">ツバキ・サザンカの手入れ</Link>、水やりの見直しは<Link href="/niwaki-mizuyari/" className="text-[#2D7F3E] underline">庭木の水やりの基本</Link>、水はけの見方は<Link href="/niwa-mizuhake/" className="text-[#2D7F3E] underline">庭の水はけ改善の考え方</Link>、病気や虫の見つけ方は<Link href="/niwaki-byogaichu/" className="text-[#2D7F3E] underline">庭木の病害虫対策の基本</Link>をご覧ください。
    </p>,
    <p key="4" className="text-sm text-gray-600">
      出典（いずれも2026年10月22日確認）：
      <a href="https://ipm.ucanr.edu/home-and-landscape/premature-bud-drop/" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">University of California Statewide IPM Program「Premature Bud Drop」</a>
      ／
      <a href="https://www.pref.ishikawa.lg.jp/noken/noushi/boujositsu_dayori/documents/boujo15.pdf" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">石川県農林総合研究センター 病害虫防除室「ツバキ菌核病に注意！」（2017年3月27日）</a>
    </p>,
    <p key="5" className="text-sm text-gray-600">
      出典（いずれも2026年12月23日確認）：公益財団法人新潟県都市緑花センター「植物Q&amp;A」
      <a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413&question_id=1397#question_1397" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">ツバキ（鉢植えのつぼみが落ちる）</a>
      ／
      <a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413&question_id=1412#question_1412" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">ツバキ（つぼみが咲かずに落ちる）</a>
      ／
      <a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413&question_id=1413#question_1413" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">ツバキ（つぼみが落ちてしまう）</a>
      ／
      <a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413&question_id=1432#question_1432" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">ツバキ（室内で小さなつぼみが落ちた）</a>
      ／
      <a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=413&question_id=1398#question_1398" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">ツバキ（地植えの落葉）</a>
      ／
      <a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=209&question_id=583#question_583" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">クルメツツジ</a>
      ／
      <a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=270&question_id=817#question_817" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">サツキ</a>
      ／
      <a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=188&question_id=531#question_531" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">キンモクセイ</a>
      ／
      <a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=706&question_id=2295#question_2295" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">ロウバイ</a>
      ／
      <a href="https://www.greenery-niigata.or.jp/useful/qa/system/detail.php?plant_id=16&question_id=70#question_70" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">アザレア</a>
      ／
      <a href="https://portal.ct.gov/caes/plant-pest-handbook/pphc/camellia-camellia" className="text-[#2D7F3E] underline" target="_blank" rel="noopener noreferrer">The Connecticut Agricultural Experiment Station「Camellia (Camellia)」</a>
    </p>,
  ],
  ctaHeading: "落蕾が何年も続く場合や、葉や枝にも異変がある場合は、早めの点検をおすすめします",
  ctaText:
    "つぼみが落ちる原因は、前年の水やりのように見直せば翌年に改善できるものもあれば、根の傷みや病気のように木全体に関わるものもあります。数年続けて落蕾がある場合や、葉や枝にも変化がある場合は、早めの点検をおすすめします。現地調査・見積もり無料のサービスを利用すると、金額を確認してから判断できます。",
  faqHeading: "花木のつぼみが落ちることのよくある質問",
  faqs: [
    {
      q: "椿（ツバキ）の蕾が落ちる理由は何ですか？",
      a: "主な理由は2つです。1つはつぼみが育っていた前年の夏から秋の水切れや水はけの悪さなど、管理や環境によるもので、UC IPM はつぼみの早期落下を栽培管理に起因する障害と説明しています。もう1つはツバキ菌核病で、石川県の病害虫防除室は、花だけに発生し、つぼみや開花中の花びらに感染して褐変させ、早く落下させると説明しています。つぼみが茶色く変色して落ち、株元に直径1cm前後の杯の形をしたキノコがある場合は、菌核病を疑ってください。",
    },
    {
      q: "つぼみはたくさん付いたのに、咲く前に落ちてしまいました。今からできることはありますか？",
      a: "すでに落ちたつぼみを戻すことはできませんが、残っているつぼみを守り、翌年に向けて管理を見直すことはできます。根元の土の乾き具合を確認し、乾ききっていれば根元にしみ込むように水を与え、常に湿っていれば水はけを確認してください。UC IPM は、今季の落蕾はつぼみが育っていた前年の夏から秋の管理によるものと説明しているため、翌年は夏から秋の水切れに特に注意します。",
    },
    {
      q: "ツバキのつぼみが茶色くなって落ちます。病気でしょうか？",
      a: "ツバキのつぼみや花びらが褐変して早く落ちる場合は、ツバキ菌核病の可能性があります。石川県の病害虫防除室の資料では、この病気は花だけに発生し、症状のある株の周りの地面に直径1センチ前後の杯の形をした小さなキノコが見られると説明されています。落ちた花やつぼみは集めて処分し、株元に掃き寄せないようにしてください。判断に迷うときは、落ちたつぼみと株元の写真を撮って相談してください。",
    },
    {
      q: "鉢植えの花木のつぼみが落ちやすいのはなぜですか？",
      a: "ツバキの鉢植えでは、根詰まりで水の吸収が間に合わないことが原因に挙げられます。新潟県都市緑花センターは、花が開くときには多くの水分が必要で、吸収が間に合わないとつぼみの落下につながるとし、崩れにくい用土への植え替えを勧めています。冬に室内へ取り込んだ鉢では、空気の乾燥でつぼみが落ちたとみられる回答例もあります。鉢から地面へ植え替えるかどうかは、鉢植えから地植えへの植え替えの記事も参考になります。",
    },
    {
      q: "毎年つぼみが落ちる木は、植え替えたほうがよいのでしょうか？",
      a: "まず水やり、水はけ、株元の片付けを見直し、水はけの悪い場所に植わっている場合は植え替えを検討します。新潟県都市緑花センターは、つぼみが咲かずに落ちるツバキの相談に、排水不良の可能性を挙げて9月に場所を替えて植え直すよう回答し、別の相談でも排水のよい所へ移して様子を見るよう勧めています。菌核病が疑われる場合もあるため、株元のキノコの有無もあわせて確認してください。植え替えの考え方は庭木の植え替え・移植の記事にまとめています。",
    },
  ],
  related: [
    { href: "/tsubaki-hana-sakanai/", label: "椿の花が咲かない原因", desc: "花芽の時期と枝葉の茂りすぎ" },
    { href: "/tsubaki-hachiue/", label: "椿の鉢植えと植え替え", desc: "時期・用土・庭への下ろし方" },
    {
      href: "/kaboku-kaika-teire/",
      label: "花木の開花を良くする手入れ",
      desc: "花が咲かない原因と剪定・施肥の考え方",
    },
    {
      href: "/tsubaki-sazanka-teire/",
      label: "ツバキ・サザンカの手入れ",
      desc: "剪定の時期と害虫への注意",
    },
    {
      href: "/niwaki-mizuyari/",
      label: "庭木の水やりの基本",
      desc: "頻度・時間帯・季節ごとの考え方",
    },
    {
      href: "/niwa-mizuhake/",
      label: "庭の水はけ改善の考え方",
      desc: "水たまり・ぬかるみの原因と対策",
    },
    {
      href: "/niwaki-byogaichu/",
      label: "庭木の病害虫対策の基本",
      desc: "葉の異変・虫のサインの見つけ方と対処",
    },
  ],
};

export default function KabokuTsubomiOchiruPage() {
  return <KnowArticle data={data} />;
}
