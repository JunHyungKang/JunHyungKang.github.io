import Link from 'next/link';
import SelectedWriting from '@/components/SelectedWriting';
import { pageMetadata } from '@/lib/pageMetadata';
import styles from './profile.module.css';

export const metadata = pageMetadata(
  '/about',
  '강준형 소개 · Junhyung Kang',
  '아이유노글로벌 AIX 유닛 리더 강준형의 경력과 프로젝트. 플랜트 설계와 프로젝트 관리에서 AI 에이전트 플랫폼 개발까지, 직접 맡은 일과 기술적 판단을 소개합니다.',
);

export default function About() {
  return (
    <main className={`wrap ${styles.profile}`}>
      <header className={styles.intro}>
        <h1 lang="en">Junhyung Kang</h1>
        <p className={styles.role} lang="en">AIX Unit Lead at IYUNO Global</p>
        <p>강준형입니다. 아이유노글로벌에서 AIX 유닛을 이끌고 있습니다. 현업 담당자가 업무 절차를 직접 구성하고 여러 AI 에이전트에서 재사용할 수 있는 플랫폼을 만듭니다.</p>
        <p>플랜트 배관 설계와 자동차 제동 시스템 개발 관리를 거쳐 인공지능을 공부했습니다. 지금은 업무를 자동화할 때 어떤 판단을 모델에 맡기고 어디서 사람이 확인할지에 관심이 많습니다.</p>
        <div className="links">
          <a href="https://github.com/JunHyungKang">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/junhyung-kang-071605106/">LinkedIn ↗</a>
          <a href="https://devocean.sk.com/experts/view.do?ID=gogo0920007&page=">DEVOCEAN ↗</a>
        </div>
      </header>

      <div className={styles.layout}>
        <nav className={styles.index} aria-label="소개 목차">
          <a href="#work">경력</a>
          <a href="#writing">기술 글</a>
          <a href="#community">기여와 활동</a>
          <a href="#research">학력과 연구</a>
        </nav>
        <div className={styles.content}>
          <section id="work">
            <h2>경력</h2>
            <h3>IYUNO Global · AIX 유닛 리더</h3>
            <small>2026.09 — 현재 · X Team</small>
            <p>사내 AI 에이전트 플랫폼을 직접 설계하고 개발했습니다. 어떤 업무부터 적용할지 현업 담당자와 정하고, 실제 업무에 쓰기 전에 확인할 기준을 세웁니다.</p>
            <p>같은 업무라도 에이전트가 바뀔 때마다 절차를 새로 만들면 관리가 어렵습니다. 그래서 업무 단계와 사용할 도구, 사람이 승인할 지점을 하나의 워크플로로 묶었습니다. 누가 실행할 수 있는지와 누가 수정할 수 있는지도 구분했습니다.</p>

            <h3>SK AX (구 SK C&amp;C) · AI 엔지니어</h3>
            <small>2022.01 — 2026.09</small>
            <p><strong>온톨로지 기반 데이터 검색.</strong> 질문과 비슷한 문장을 찾아도 업무에 필요한 데이터가 서로 어떻게 연결되는지는 알기 어려웠습니다. 데이터 사이의 관계를 정의하는 플랫폼의 기술 리드를 맡았습니다. 에이전트가 보낸 질문을 그래프 질의로 바꾸고 답의 근거를 함께 돌려주는 기능을 직접 구현했습니다.</p>
            <p><strong>제조 공정 스케줄링.</strong> 한 기계에 여러 작업이 같은 시간에 배정되는 오류가 있었습니다. 언어 모델은 작업 순서를 정하고, 계산 도구는 기계가 비는 시간을 구하도록 나눴습니다. 일정이 겹치지 않는지 검사한 뒤 작업 시간을 확정하도록 바꿔 운영에 적용했습니다.</p>
            <p><strong>세무 상담.</strong> 에이전트 개발 파트를 이끌며 법령과 판례, 해석례를 찾아 답변에 근거를 표시하도록 설계했습니다. 판단에 필요한 정보가 빠져 있으면 먼저 되묻도록 했고, 세무 담당자와 베타 버전을 검증했습니다.</p>
            <details>
              <summary>코드 평가와 비전 AI 등 다른 개발 경험</summary>
              <p>코드 정적 분석 결과와 기술 가이드를 함께 검토해 코드 리뷰에 근거를 남기는 평가 도구를 개발했습니다. 금융 문서 검색과 자연어를 SQL로 변환하는 모델을 시험하고, 개발 도구에 연결할 코드 작성용 소형 언어 모델을 학습하고 배포했습니다.</p>
              <p>드론과 CCTV 영상에서 사람과 장비를 탐지하는 모델을 개발했습니다. 이후 시각 언어 모델로 설비 도면을 읽고 질문에 답하는 시제품도 만들었습니다. 복잡한 도면에서는 연결 관계를 잘못 읽는 경우가 남았습니다.</p>
            </details>

            <h3>엔지니어링과 프로젝트 관리</h3>
            <ul>
              <li><strong>만도</strong> · 시스템 PM으로 차량 제동 시스템 개발을 관리했습니다.<small>2018.10 — 2019.08</small></li>
              <li><strong>한국에머슨</strong> · 플랜트 계측 프로젝트의 일정과 요구사항, 위험 요소를 관리했습니다.<small>2016.12 — 2018.09</small></li>
              <li><strong>삼성물산</strong> · 해외 플랜트의 배관을 설계했습니다.<small>2012.01 — 2016.07</small></li>
            </ul>
          </section>

          <SelectedWriting />

          <section id="community">
            <h2>기여와 활동</h2>
            <ul>
              <li><strong>LangChain</strong> · Azure OpenAI Responses API를 호출할 때 모델 이름을 처리하는 오류를 수정했습니다. <a href="https://github.com/langchain-ai/langchain/pull/32649">병합된 PR #32649 ↗</a></li>
              <li><strong>강의와 멘토링</strong> · DEVOCEAN 전문가와 SK그룹 생성형 AI 사내 강사·시니어 멘토로 활동했습니다. 현업 개발자와 함께 프로젝트 범위를 정하고 작동하는 시제품을 만들었습니다.</li>
              <li><strong>2025 SK그룹 AI 경연 최우수상</strong> · 팀에서 음성 전처리와 음성 인식 모델 미세 조정을 맡았습니다.</li>
              <li>2023 SK C&amp;C 생성형 AI 아이디어 경진대회 3위</li>
              <li>2020 AI 그랜드 챌린지 행동 인식 부문 3위</li>
            </ul>
            <Link href="/projects">공개 프로젝트와 재현 코드 →</Link>
          </section>

          <section id="research">
            <h2>학력과 연구</h2>
            <p><strong>성균관대학교 일반대학원</strong> · 인공지능학과 공학석사<br />2019.09 — 2022.02</p>
            <p><strong>성균관대학교</strong> · 기계공학부 공학사<br />2006.03 — 2012.02</p>
            <p>대학원에서는 항공·위성 영상에서 물체를 탐지하는 방법을 연구했습니다. 학위 논문에서는 강화학습으로 학습 과정을 조정하는 시계열 예측 방법을 다뤘습니다.</p>
            <details>
              <summary>논문 목록</summary>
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

              <h3>학위 논문</h3>
              <ul>
                  <li>
                      <span>M.S. 학위 논문.</span> “Time series prediction with dynamic learning by reinforcement learning” (2022).
                  </li>
              </ul>
            </details>
            <details>
              <summary>개발 도구와 자격</summary>
              <p>Python, LangChain, LangGraph, Transformers, PyTorch, TensorFlow, PEFT</p>
              <p>Azure AI Document Intelligence Solution · TensorFlow Developer Certificate</p>
            </details>
          </section>
        </div>
      </div>
    </main>
  );
}
