// src/pages/interview/Select.jsx
import React, { useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";

function Header() {
  const isLoggedIn = useMemo(() => !!localStorage.getItem("accessToken"), []);
  return (
    <header className="w-full h-14 border-b bg-white">
      <div className="max-w-[1200px] mx-auto h-full flex items-center justify-between px-4">
        <div className="text-sm font-semibold">AI 면접 코치</div>
        <nav className="flex items-center gap-2">
          {isLoggedIn && (
            <Link
              to="/mypage"
              className="px-3 py-1.5 rounded border text-sm hover:bg-gray-50"
            >
              마이페이지
            </Link>
          )}
          <Link
            to="/login"
            className="px-3 py-1.5 rounded border text-sm hover:bg-gray-50"
          >
            로그인
          </Link>
          <Link
            to="/signup"
            className="px-3 py-1.5 rounded bg-[#3B82F6] text-white text-sm hover:opacity-90"
          >
            회원가입
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default function Select() {
  const nav = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#F7FAFC]">
      <Header />

      <main className="max-w-[1200px] mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* 실전 면접 카드 */}
          <section className="p-8 rounded-2xl border bg-white shadow-sm">
            <h2 className="text-xl font-semibold mb-6">실전 면접</h2>

            <div className="w-24 h-24 rounded-full bg-green-100 border border-green-200 shadow-inner
                            flex items-center justify-center text-3xl font-bold text-green-600 mb-6">
              A+
            </div>

            <ul className="space-y-1.5 text-sm text-gray-700 mb-8">
              <li>실제 면접과 유사한 환경에서의 면접 연습</li>
              <li>다양한 면접 유형에 대한 연습 기회 제공</li>
              <li>나의 이력서를 기반으로 한 면접 시뮬레이션</li>
              <li>단계에 기반한 점수화 점검</li>
              <li>AI 분석을 통한 맞춤형 피드백 제공</li>
              <li>종합 리포트 및 면접 결과 가능성 제공</li>
            </ul>

            <button
              onClick={() => nav("/interview/resume")}
              className="px-4 h-9 rounded bg-green-600 text-white text-sm hover:bg-green-700"
            >
              실전 면접 시작하기
            </button>
          </section>

          {/* 모의 면접 카드 */}
          <section className="p-8 rounded-2xl border bg-white shadow-sm">
            <h2 className="text-xl font-semibold mb-6">모의 면접</h2>

            <div className="w-24 h-24 rounded-full bg-blue-100 border border-blue-200 shadow-inner
                            flex items-center justify-center text-3xl mb-6">
              🙂
            </div>

            <ul className="space-y-1.5 text-sm text-gray-700 mb-8">
              <li>다양한 면접 유형에 대한 연습 기회 제공</li>
              <li>나의 이력서를 기반으로 한 면접 시뮬레이션</li>
              <li>AI 분석을 통한 영상·음성 피드백 제공</li>
              <li>훈련 리포트 및 면접 결과 가능성 제공</li>
            </ul>

            <button
              onClick={() => nav("/interview/resume")}
              className="px-4 h-9 rounded bg-[#3B82F6] text-white text-sm hover:opacity-90"
            >
              면접 연습 시작하기
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}
