import Link from "next/link";
import { pageMeta } from "@/lib/seo";

// 비공개 테스트 테스터 모집 페이지 (2027-01-02, M-048 노드 5)
// 혜택은 1년 무료(쿠폰 TESTER2027). 별점·리뷰를 조건으로 걸지 않는다(구글 정책).
const base = pageMeta({
  path: "/tester",
  title: "앱 테스터 모집 — 1년 무료",
  description:
    "비전드림 안드로이드 앱 정식 출시 전 테스터를 모집합니다. 2주 동안 앱을 설치해 두면 프리미엄 1년 무료. 구글 그룹 가입 → 테스트 참여 → 설치 3단계.",
});
// 한국어 전용 페이지 → 없는 en/ja 주소를 hreflang으로 알리지 않는다
export const metadata = { ...base, alternates: { canonical: "/tester" } };

const GROUP_URL = "https://groups.google.com/g/visiondream-testers";
const TEST_URL = "https://play.google.com/apps/testing/kr.visiondream.app";

// 구글 검토가 통과돼 테스트 참여 화면이 열리면 true로 바꾼다 (2027-01-02 검토 중)
const TEST_OPEN = false;

const STEPS = [
  { n: "1", t: "구글 그룹 가입", d: "아래 버튼에서 '그룹 가입'을 누릅니다. 플레이스토어에 로그인된 구글 계정으로 해 주세요.", href: GROUP_URL, cta: "그룹 가입하기" },
  { n: "2", t: "테스트 참여", d: "같은 계정으로 '테스터 되기'를 누릅니다.", href: TEST_URL, cta: "테스터 되기" },
  { n: "3", t: "설치", d: "같은 화면의 'Google Play에서 다운로드'로 설치합니다.", href: TEST_URL, cta: "설치 화면 열기" },
];

export default function TesterPage() {
  return (
    <main className="min-h-screen bg-[#F0F7FF]">
      <section className="bg-gradient-to-b from-[#0e2746] to-[#105d9e] px-5 py-16 text-center text-white">
        <p className="text-sm font-semibold text-white/70">안드로이드 · 정식 출시 전 비공개 테스트</p>
        <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">비전드림 테스터 모집</h1>
        <p className="mx-auto mt-4 max-w-xl text-white/85">
          2주 동안 앱을 설치해 두고 편하게 써 보시면, 정식 출시 후 <b className="text-[#FFD66B]">프리미엄 1년 무료</b>를 드립니다.
        </p>
      </section>

      <section className="mx-auto max-w-2xl px-5 py-12">
        <ol className="space-y-4">
          {STEPS.map((s) => (
            <li key={s.n} className="rounded-2xl border border-[#105D9E]/10 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#105D9E] font-bold text-white">{s.n}</span>
                <div className="flex-1">
                  <h2 className="text-lg font-bold text-[#1A2332]">{s.t}</h2>
                  <p className="mt-1 text-sm text-[#6B7A8D]">{s.d}</p>
                  {TEST_OPEN || s.href === GROUP_URL ? (
                    <a href={s.href} target="_blank" rel="noopener" className="mt-3 inline-block rounded-full bg-[#105D9E] px-5 py-2 text-sm font-bold text-white hover:brightness-110">
                      {s.cta}
                    </a>
                  ) : (
                    <p className="mt-3 rounded-xl bg-[#FFF6DD] px-4 py-3 text-sm font-semibold text-[#1A2332]">
                      구글 검토 중이라 곧 열립니다. 먼저 1단계 그룹에 가입해 주시고, 며칠 뒤 이 페이지를 다시 열어 주세요.
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 rounded-2xl bg-white p-6 text-sm text-[#1A2332] shadow-sm">
          <h3 className="font-bold">1년 무료 받는 법</h3>
          <p className="mt-2 text-[#6B7A8D]">설치 후 앱 → 구독 화면에서 코드 <b className="text-[#105D9E]">TESTER2027</b>을 입력하세요.</p>
          <h3 className="mt-5 font-bold">꼭 지켜 주세요</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[#6B7A8D]">
            <li>2주(14일) 동안 앱을 지우지 말고, 그룹에서도 나가지 말아 주세요.</li>
            <li>별점·리뷰는 필요 없습니다. 불편한 점은 ceo@phoenixcorp.kr로 알려 주세요.</li>
            <li>안드로이드 휴대폰, 대한민국 플레이스토어 계정에서 참여할 수 있습니다.</li>
            <li>2단계 화면이 "찾을 수 없음"으로 나오면 1단계 그룹 가입 뒤 몇 분 후 다시 열어 주세요.</li>
          </ul>
        </div>

        <p className="mt-8 text-center text-sm text-[#6B7A8D]">
          아이폰이신가요? <Link href="/download" className="font-semibold text-[#105D9E] underline">웹에서 바로 시작하기</Link>
        </p>
      </section>
    </main>
  );
}
