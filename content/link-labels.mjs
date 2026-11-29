// Keep evidence URLs intact while showing the work name instead of a commit hash.
const labels={
 '273dfe8e':'타격·토큰 처리',
 '38ece00':'로그 업로드 정책 조정',
 '05a52c2e':'OnHit 효과 생성',
 'dae17817':'상태이상 스택 관리',
 'fb8f396':'저장 복원 시 보드 재구성 방지',
 '9886361':'Steam Cloud 프로필 복원',
 '341ea62':'툴팁 표시와 갱신 분리',
 'fd97e5b':'전투 통계 UI 갱신 최적화',
 '5360a3f':'언어별 폰트 검증',
 'c811ed2':'에디터 및 Placeholder 검사',
 '9e427baf':'Steam 도전과제 연동',
 'ed3ccb31':'골드 도전과제 조건 변경',
 '3229148':'상품 생성기 및 상점 관련 변경'
};
export function readableLinkLabel(label,url){
 if(!url.includes('/commit/'))return label;
 const text=label.replace(/\b[0-9a-f]{7,40}\b/gi,'').replace(/^개인\s*커밋\s*/,'').replace(/^[\s—–/\-]+|[\s—–/\-]+$/g,'').trim();
 if(text)return text;
 const hash=url.split('/commit/')[1];
 return Object.entries(labels).find(([prefix])=>hash.startsWith(prefix))?.[1]||'변경 내용 보기';
}
