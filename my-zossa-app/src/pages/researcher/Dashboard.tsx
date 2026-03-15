import { useNavigate } from 'react-router-dom';

export function ResearcherDashboard() {
  const navigate = useNavigate();

  // 임시 데이터: 내가 만든 설문 목록
  const mySurveys = [
    { id: '1', title: '2026 전기차 만족도', respondents: 124, status: '진행중' },
    { id: '2', title: '창원 맛집 데이터', respondents: 45, status: '마감' },
  ];

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h2 style={titleStyle}>조사자 센터</h2>
        <button onClick={() => navigate('/researcher/create')} style={addButtonStyle}>
          + 새 설문 만들기
        </button>
      </div>

      <div style={statsContainerStyle}>
        <div style={statBoxStyle}>
          <span style={statLabelStyle}>전체 응답자</span>
          <span style={statValueStyle}>169명</span>
        </div>
        <div style={statBoxStyle}>
          <span style={statLabelStyle}>누적 지급 포인트</span>
          <span style={statValueStyle}>84,500P</span>
        </div>
      </div>

      <div style={listAreaStyle}>
        <h3 style={sectionTitleStyle}>내 설문 현황</h3>
        {mySurveys.map(survey => (
          <div key={survey.id} style={surveyCardStyle}>
            <div>
              <div style={surveyTitleStyle}>{survey.title}</div>
              <div style={surveyInfoStyle}>응답 {survey.respondents}명 · {survey.status}</div>
            </div>
            <button style={detailButtonStyle}>통계 보기</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Styles ---
const containerStyle: React.CSSProperties = { padding: '24px', backgroundColor: '#F9FAFB', minHeight: '100vh', fontFamily: 'Pretendard, sans-serif' };
const headerStyle: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' };
const titleStyle: React.CSSProperties = { fontSize: '22px', fontWeight: 'bold', margin: 0 };
const addButtonStyle: React.CSSProperties = { padding: '10px 16px', backgroundColor: '#0064FF', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' };
const statsContainerStyle: React.CSSProperties = { display: 'flex', gap: '12px', marginBottom: '32px' };
const statBoxStyle: React.CSSProperties = { flex: 1, padding: '20px', backgroundColor: '#fff', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' };
const statLabelStyle: React.CSSProperties = { fontSize: '13px', color: '#6B7684', marginBottom: '8px' };
const statValueStyle: React.CSSProperties = { fontSize: '20px', fontWeight: 'bold', color: '#191F28' };
const listAreaStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '16px' };
const sectionTitleStyle: React.CSSProperties = { fontSize: '16px', fontWeight: 'bold', color: '#4E5968' };
const surveyCardStyle: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', backgroundColor: '#fff', borderRadius: '16px', border: '1px solid #F2F4F6' };
const surveyTitleStyle: React.CSSProperties = { fontSize: '16px', fontWeight: '600', marginBottom: '4px' };
const surveyInfoStyle: React.CSSProperties = { fontSize: '13px', color: '#8B95A1' };
const detailButtonStyle: React.CSSProperties = { background: '#F2F4F6', border: 'none', padding: '8px 12px', borderRadius: '8px', fontSize: '13px', color: '#4E5968', cursor: 'pointer' };