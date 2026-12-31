import SelectedWriting from '@/components/SelectedWriting';
import Link from 'next/link';
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata = pageMetadata('/about', 'AI 엔지니어 강준형 소개', '현재 (주)아이유노글로벌 X Team의 AIX unit 리더로 일하는 AI 엔지니어 강준형의 LLM·생성형 AI 경험을 소개합니다.');

export default function About() {
  return (
    <main className="wrap journal">
      <h1>Junhyung <em>Kang</em></h1>
      <p>AI 엔지니어 강준형입니다. 아이유노글로벌 X Team에서 AIX 유닛을 이끌며 사내 업무를 자동화하고 있습니다. 이곳에는 모델을 실제 서비스에 연결하면서 부딪힌 문제와 직접 해 본 실험을 씁니다.</p>
      <div className="links">
        <a href="mailto:gogo0920007@gmail.com">이메일</a>
        <a href="https://github.com/JunHyungKang">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/junhyung-kang-071605106/">LinkedIn ↗</a>
        <a href="https://devocean.sk.com/experts/view.do?ID=gogo0920007&page=">DEVOCEAN ↗</a>
      </div>
      <section>
        <h2>경력</h2>
        <h3>IYUNO Global · AIX 유닛 리더</h3>
        <small>2026.09 — 현재</small>
        <p>LLM과 AI 에이전트를 활용해 사내 업무 절차와 운영을 자동화합니다.</p>
        <h3>SK AX (C&amp;C) · AI 엔지니어</h3>
        <small>2022.01 — 2026.09</small>
        <p>제조 전문가의 지식을 바탕으로 에이전트를 만들고 관리하는 플랫폼을 개발했습니다. 그전에는 세법 분석용 멀티 에이전트 챗봇과 금융 문서를 검색해 답하는 서비스를 만들었습니다.</p>
        <p>자연어를 SQL로 변환하는 모델과 코드 작성용 소형 언어 모델을 개발하고, 드론과 CCTV 영상에서 물체를 탐지하는 모델을 만들었습니다.</p>
        <Link href="/projects">공개 프로젝트 보기 →</Link>
        <h3>이전 경력</h3>
        <p>만도에서 차량 제동 시스템 개발을 관리했고(2018.10–2019.07), 한국에머슨에서 계측 프로젝트를 맡았습니다(2016.12–2018.10). 삼성물산에서는 해외 플랜트 배관을 설계했습니다(2012.01–2016.07).</p>
      </section>
      <SelectedWriting />
      <section>
        <h2>수상과 활동</h2>
        <ul>
          <li>2025 · SK그룹 AI 경진대회 소형 언어 모델 개발 2위</li>
          <li>2025 · <Link href="/projects#langchain">LangChain 기여 #32649</Link></li>
          <li>2024–2026 · DEVOCEAN 전문가, 생성형 AI 엔지니어 사내 강사 및 멘토</li>
          <li>2023 · SK C&amp;C 생성형 AI 아이디어 경진대회 3위</li>
          <li>2020 · AI 그랜드 챌린지 행동 인식 부문 3위</li>
        </ul>
      </section>
      <section>
        <h2>학력과 기술</h2>
        <p>성균관대학교 인공지능 석사 (2019.08–2022.03)<br />성균관대학교 기계공학 학사 (2006.03–2012.03)</p>
        <p>Python, LangChain, LangGraph, Transformers, PyTorch, TensorFlow, PEFT</p>
        <p>Azure AI Document Intelligence Solution · TensorFlow Developer Certificate</p>
      </section>
      {/* 논문 */}
      <section>
          <h2>논문</h2>

          <div>
              <div>
                  <h3>제1저자</h3>
                  <ul>
                      <li>
                          <span>Kang, Junhyung, et al.</span> “A survey of deep learning-based object detection methods and datasets for overhead imagery.” <em>IEEE Access</em> 10 (2022).
                      </li>
                      <li>
                          <span>Kang, Junhyung, and Simon S. Woo.</span> “DLPNet: Dynamic Loss Parameter Network using Reinforcement Learning for Aerial Imagery Detection.” <em>AIPR</em> (2021).
                      </li>
                      <li>
                          <span>Kang, Junhyung, et al.</span> “Sarod: Efficient End-To-End Object Detection On SAR Images.” <em>ICIP</em> (2021).
                      </li>
                  </ul>
              </div>

              <div>
                  <h3>공동 저자</h3>
                  <ul>
                      <li>
                          <span>Kim, Dongwoo, ... Kang, Junhyung, et al.</span> “Deep Learning for Overseeing Indo-Pacific Bottlenose Dolphin Tourism Law Enforcement.” <em>CAI Workshop on AI for Environmental Intelligence: The Past, The Present, and The Future</em> (2025). <a href="https://openreview.net/forum?id=bnduW0yJrV" target="_blank" rel="noopener noreferrer">[OpenReview]</a>
                      </li>
                      <li>
                          <span>An, Jaeju, et al.</span> “VFP290k: A large-scale benchmark dataset for vision-based fallen person detection.” <em>NeurIPS Datasets and Benchmarks Track</em> (2021).
                      </li>
                      <li>
                          <span>전소원, 강준형, 황진희, 우사이먼성일.</span> “국내 딥페이크 기술 현황 및 제도적 대응방안 연구” <em>CISC-S</em> (2020).
                      </li>
                  </ul>
              </div>

              <div>
                  <h3>학위 논문</h3>
                  <ul>
                      <li>
                          <span>M.S. 학위 논문.</span> “Time series prediction with dynamic learning by reinforcement learning” (2022).
                      </li>
                  </ul>
              </div>
          </div>
      </section>
    </main>
  );
}
