// ASP の計測コード（2026-12-10 tomomi-2 1580449199093186651・MediaXAI 1580448868485570685）。
// ★ASP の原稿をそのまま保持する（href/src・パラメータ・1×1 の計測 img を変えない）。表示は app/agents/[slug]/page.tsx。
export interface AffCode { asp: string; program: string; bannerHtml?: string; textHtml: string }
export const affiliateCodes: Record<string, AffCode> = {
  "sentei-110ban": {
    asp: "A8",
    program: "s00000015223022 どんな木でも庭木一本からお任せください！【剪定110番】",
    bannerHtml: "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIH3G+BPJZNM+39GM+3N1AJ5\" rel=\"nofollow\"> <img border=\"0\" width=\"468\" height=\"60\" alt=\"\" src=\"https://www27.a8.net/svt/bgt?aid=261202444708&wid=051&eno=01&mid=s00000015223022009000&mc=1\"></a> <img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BIH3G+BPJZNM+39GM+3N1AJ5\" alt=\"\">",
    textHtml: "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIH3G+BPJZNM+39GM+3N1I8Y\" rel=\"nofollow\">実績多数！庭木一本からのご依頼も可能【剪定110番】</a> <img border=\"0\" width=\"1\" height=\"1\" src=\"https://www18.a8.net/0.gif?a8mat=4BIH3G+BPJZNM+39GM+3N1I8Y\" alt=\"\">",
  },
  "kusakari-110ban": {
    asp: "A8",
    program: "s00000015223021 草刈り・芝刈り・草むしりすべてお任せください！【草刈り110番】",
    bannerHtml: "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIH3G+BOD4G2+39GM+3H7135\" rel=\"nofollow\"> <img border=\"0\" width=\"336\" height=\"280\" alt=\"\" src=\"https://www26.a8.net/svt/bgt?aid=261202444706&wid=051&eno=01&mid=s00000015223021028000&mc=1\"></a> <img border=\"0\" width=\"1\" height=\"1\" src=\"https://www19.a8.net/0.gif?a8mat=4BIH3G+BOD4G2+39GM+3H7135\" alt=\"\">",
    textHtml: "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIH3G+BOD4G2+39GM+3H18R6\" rel=\"nofollow\">【草刈り110番】</a> <img border=\"0\" width=\"1\" height=\"1\" src=\"https://www18.a8.net/0.gif?a8mat=4BIH3G+BOD4G2+39GM+3H18R6\" alt=\"\">",
  },
  "bassai-110ban": {
    asp: "A8",
    program: "s00000015223015 伐採・間伐はプロにお任せ！【伐採110番】",
    bannerHtml: "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIH3G+BQQUV6+39GM+2HCIR5\" rel=\"nofollow\"> <img border=\"0\" width=\"300\" height=\"250\" alt=\"\" src=\"https://www22.a8.net/svt/bgt?aid=261202444710&wid=051&eno=01&mid=s00000015223015007000&mc=1\"></a> <img border=\"0\" width=\"1\" height=\"1\" src=\"https://www14.a8.net/0.gif?a8mat=4BIH3G+BQQUV6+39GM+2HCIR5\" alt=\"\">",
    textHtml: "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIH3G+BQQUV6+39GM+2HBG6A\" rel=\"nofollow\">庭木の伐採　素早く綺麗に対応します！【伐採110番】</a> <img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BIH3G+BQQUV6+39GM+2HBG6A\" alt=\"\">",
  },
  "oniwa-master": {
    asp: "A8",
    program: "s00000014894006 剪定、伐採の専門【お庭マスター】",
    bannerHtml: "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIH3G+BT4LAA+36X8+ZSD69\" rel=\"nofollow\"> <img border=\"0\" width=\"320\" height=\"50\" alt=\"\" src=\"https://www24.a8.net/svt/bgt?aid=261202444714&wid=051&eno=01&mid=s00000014894006011000&mc=1\"></a> <img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BIH3G+BT4LAA+36X8+ZSD69\" alt=\"\">",
    textHtml: "<a href=\"https://px.a8.net/svt/ejp?a8mat=4BIH3G+BT4LAA+36X8+ZQ80I\" rel=\"nofollow\">【お庭マスター】</a> <img border=\"0\" width=\"1\" height=\"1\" src=\"https://www11.a8.net/0.gif?a8mat=4BIH3G+BT4LAA+36X8+ZQ80I\" alt=\"\">",
  },
};
export const getAff = (slug: string): AffCode | undefined => affiliateCodes[slug];
