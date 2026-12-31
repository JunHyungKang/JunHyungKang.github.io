import Link from 'next/link';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata('/projects', 'AI 엔지니어링 프로젝트', 'A2A 권한 회수 실험, FastMCP 호환성 검증, LangChain 기여와 개인 서비스를 소개합니다.');

const examples = 'https://github.com/JunHyungKang/JunHyungKang.github.io/tree/main/examples';

export default function Projects() {
  return (
    <main className="wrap journal">
      <h1>Projects</h1>
      <section id="a2a">
        <h2>A2A 작업 취소 실험</h2>
        <p>사용자가 앱에서 승인을 철회해도 이미 시작한 작업은 계속 실행됐습니다. 실행 중인 작업에 취소 요청을 보냈을 때와 데이터를 쓰기 직전에 권한을 다시 확인했을 때를 비교했습니다.</p>
        <div className="links">
          <Link href="/posts/2026-07-31-A2A-Agent-Delegation-Authorization">실험 기록</Link>
          <a href={examples + '/a2a-v1-revocation-lifecycle'}>재현 코드 ↗</a>
        </div>
      </section>
      <section id="mcp">
        <h2>FastMCP 호환성 검증</h2>
        <p>FastMCP 3.4.5를 새 환경에 설치하니 MCP Python SDK 1.29.0이 따라왔습니다. SDK 2.0.0으로 옮길 때 무엇이 달라지는지 패키지 조합과 연결 방식별로 확인했습니다.</p>
        <div className="links">
          <Link href="/posts/2026-07-28-MCP-Python-SDK-v2-FastMCP-Migration">마이그레이션 기록</Link>
          <a href={examples + '/mcp-v2-fastmcp-migration'}>재현 코드 ↗</a>
        </div>
      </section>
      <section id="langchain">
        <h2>LangChain 오픈소스 기여</h2>
        <p>LangChain에서 Azure OpenAI Responses API를 호출할 때 모델 이름을 처리하는 오류를 수정했습니다. 2025년 9월 8일에 변경 사항이 병합됐습니다.</p>
        <a href="https://github.com/langchain-ai/langchain/pull/32649">Pull request #32649 ↗</a>
      </section>
      <section>
        <h2>Free Utils</h2>
        <p>사진으로 아이의 미래 모습을 그려 보는 웹 서비스를 만들었습니다.</p>
        <a href="https://www.free-utils.app/baby-future">서비스 열기 ↗</a>
      </section>
      <Link href="/posts/2026-08-09-Agent-Ontology-Context">설계 기록 읽기 · 에이전트와 온톨로지 →</Link>
    </main>
  );
}
