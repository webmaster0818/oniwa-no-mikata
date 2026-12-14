import Link from "next/link";
import type { Metadata } from "next";
import { agents } from "./agentsData";

const SITE = "https://oniwa-no-mikata.com";

export const metadata: Metadata = {
  title: { absolute: "庭・剪定業者7社の料金・対応まとめ｜依頼前に比較｜お庭のミカタ" },
  description:
    "剪定・伐採・草刈り業者7社の料金・対応を業者別に調査しました。剪定110番をはじめ、各社のメリット・注意点、対応サービス、料金を比較でき、ご自身に合う業者選びにお役立ていただけます。",
  alternates: { canonical: `${SITE}/agents/` },
};

export default function AgentsIndexPage() {
  return (
    <article className="bg-white text-[#33402f]">
      <nav aria-label="パンくず" className="max-w-4xl mx-auto px-4 pt-4 text-xs text-[#6b7563]">
        <ol className="flex flex-wrap gap-1">
          <li><Link href="/" className="hover:underline">お庭のミカタ</Link></li>
          <li>/</li>
          <li className="text-[#33402f]">業者の料金・対応</li>
        </ol>
      </nav>
      <div className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold mb-3">庭・剪定業者7社の料金・対応まとめ</h1>
        <p className="text-[#6b7563] mb-8 leading-relaxed">
          主要な剪定・伐採・草刈り業者の料金・対応サービス・依頼前の注意点を、編集部が中立的な立場で調査し、まとめました。各社の紹介ページを、依頼前の比較にお役立てください。
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {agents.map((a) => (
            <Link key={a.slug} href={`/agents/${a.slug}/`} className="block rounded-2xl border border-[#d6e4d0] p-5 hover:shadow-md hover:border-[#FF8C00] transition">
              <p className="font-bold text-[#33402f] mb-1">{a.name}</p>
              <p className="text-xs text-[#9aa394]">料金・対応を見る →</p>
            </Link>
          ))}
          {/* 2026-12-10 felmat 提携申請中の紹介ページ（agentsData とは別の個別ページ） */}
          <Link href="/agents/chikurin-rescue/" className="block rounded-2xl border border-[#d6e4d0] p-5 hover:shadow-md hover:border-[#FF8C00] transition">
            <p className="font-bold text-[#33402f] mb-1">竹林レスキュー隊 <span className="text-xs font-normal text-[#6b7563]">【PR】</span></p>
            <p className="text-xs text-[#9aa394]">料金・対応を見る →</p>
          </Link>
          <Link href="/agents/kakaku-oniwa/" className="block rounded-2xl border border-[#d6e4d0] p-5 hover:shadow-md hover:border-[#FF8C00] transition">
            <p className="font-bold text-[#33402f] mb-1">価格.com お庭のお手入れ <span className="text-xs font-normal text-[#6b7563]">【PR】</span></p>
            <p className="text-xs text-[#9aa394]">料金・対応を見る →</p>
          </Link>
          <Link href="/agents/bassai-takumi/" className="block rounded-2xl border border-[#d6e4d0] p-5 hover:shadow-md hover:border-[#FF8C00] transition">
            <p className="font-bold text-[#33402f] mb-1">伐採の匠（庭木の造園屋） <span className="text-xs font-normal text-[#6b7563]">【PR】</span></p>
            <p className="text-xs text-[#9aa394]">料金・対応を見る →</p>
          </Link>
          <Link href="/agents/machikado-oniwa/" className="block rounded-2xl border border-[#d6e4d0] p-5 hover:shadow-md hover:border-[#FF8C00] transition">
            <p className="font-bold text-[#33402f] mb-1">街角お庭相談所 <span className="text-xs font-normal text-[#6b7563]">【PR】</span></p>
            <p className="text-xs text-[#9aa394]">料金・対応を見る →</p>
          </Link>
          {/* 2026-12-14 提携済み・紹介ページ新設 */}
          <Link href="/agents/oniwa-110ban/" className="block rounded-2xl border border-[#d6e4d0] p-5 hover:shadow-md hover:border-[#FF8C00] transition">
            <p className="font-bold text-[#33402f] mb-1">お庭110番 <span className="text-xs font-normal text-[#6b7563]">【PR】</span></p>
            <p className="text-xs text-[#9aa394]">料金・対応を見る →</p>
          </Link>
          <Link href="/agents/senbatsu/" className="block rounded-2xl border border-[#d6e4d0] p-5 hover:shadow-md hover:border-[#FF8C00] transition">
            <p className="font-bold text-[#33402f] mb-1">SENBATSU（センバツ） <span className="text-xs font-normal text-[#6b7563]">【PR】</span></p>
            <p className="text-xs text-[#9aa394]">料金・対応を見る →</p>
          </Link>
          <Link href="/agents/bassai-group/" className="block rounded-2xl border border-[#d6e4d0] p-5 hover:shadow-md hover:border-[#FF8C00] transition">
            <p className="font-bold text-[#33402f] mb-1">伐採グループ <span className="text-xs font-normal text-[#6b7563]">【PR】</span></p>
            <p className="text-xs text-[#9aa394]">料金・対応を見る →</p>
          </Link>
        </div>
      </div>
    </article>
  );
}
