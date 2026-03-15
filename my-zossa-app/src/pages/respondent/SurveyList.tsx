import { useNavigate } from 'react-router-dom';
import Lottie from 'react-lottie-player';
import lottieJson from '../../assets/survey-animation.json';

// 1. 인터페이스 정의
interface Survey {
  id: string;
  title: string;
  description: string;
  reward: number;
  duration: string;
}

const MOCK_SURVEYS: Survey[] = [
  {
    id: '1',
    title: '2026년 전기차 이용 만족도 조사',
    description: '전기차를 소유하신 분들의 솔직한 의견을 듣습니다.',
    reward: 500,
    duration: '3분',
  },
  {
    id: '2',
    title: '창원시 맛집 탐방 선호도 조사',
    description: '지역 내 숨은 맛집 데이터를 수집합니다.',
    reward: 300,
    duration: '1분',
  },
];

export function SurveyListPage() {
  const navigate = useNavigate();

  return (
    <div style={containerStyle}>
      {/* 1. 상단 헤더 */}
      <div style={headerStyle}>
        <h2 style={titleStyle}>ZOSSA</h2>
      </div>

      {/* 중앙 Lottie 애니메이션 영역 */}
      <div style={lottieContainerStyle}>
        <Lottie
          loop
          animationData={lottieJson}
          play
          style={{ width: '180px', height: '180px' }} // 크기를 적절히 조절
        />
      </div>

      {/* 2. 설문 목록 영역 */}
      <div style={listStyle}>
        <p style={sectionLabelStyle}>참여 가능한 설문</p>
        
        {MOCK_SURVEYS.map((survey) => (
          <div 
            key={survey.id} 
            style={rowStyle}
            onClick={() => navigate(`/survey/${survey.id}`)}
          >
            <div style={contentStyle}>
              <div style={surveyTitleStyle}>{survey.title}</div>
              <div style={surveyDescStyle}>{survey.description}</div>
            </div>
            <div style={rightStyle}>
              <span style={badgeStyle}>{survey.reward}P</span>
              <div style={durationStyle}>{survey.duration}</div>
            </div>
          </div>
        ))}

        <div style={{ padding: '40px 20px', textAlign: 'center', color: '#B0B8C1', fontSize: '14px' }}>
          새로운 설문들이 기다리고 있어요!
        </div>
      </div>

      {/* 3. 우측 하단 플로팅 버튼 (FAB) */}
      <button 
        style={fabStyle} 
        onClick={() => navigate('/researcher/create')}
      >
        +
      </button>

      {/* 4. 최하단 탭 바 */}
      <div style={bottomNavStyle}>
        <div style={navItemStyle} onClick={() => navigate('/main')}>
          <div style={{ fontSize: '20px' }}>🏠</div>
          <span style={{ fontSize: '10px', color: '#0064FF', fontWeight: 'bold' }}>홈</span>
        </div>
        <div style={navItemStyle} onClick={() => alert('내 활동 페이지 준비 중')}>
          <div style={{ fontSize: '20px' }}>📝</div>
          <span style={{ fontSize: '10px' }}>내 활동</span>
        </div>
        <div style={navItemStyle} onClick={() => navigate('/profile')}>
          <div style={{ fontSize: '20px' }}>👤</div>
          <span style={{ fontSize: '10px' }}>계정</span>
        </div>
      </div>
    </div>
  );
}

// --- 통합 스타일 객체 (수정 및 추가됨) ---
const containerStyle: React.CSSProperties = {
  backgroundColor: '#FFFFFF',
  minHeight: '100vh',
  paddingBottom: '100px',
  position: 'relative',
  fontFamily: 'Pretendard, sans-serif',
};

const headerStyle: React.CSSProperties = {
  padding: '16px 24px',
  backgroundColor: '#FFFFFF',
  position: 'sticky',
  top: 0,
  zIndex: 10, // 더 높게 설정
};

const titleStyle: React.CSSProperties = {
  fontSize: '22px',
  fontWeight: '900',
  color: '#0064FF',
  margin: 0,
};

// 💡 누락되었던 Lottie 컨테이너 스타일 추가
const lottieContainerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '20px 0',
  backgroundColor: '#F9FAFB', // 약간의 배경색으로 구분감 제공
};

const sectionLabelStyle: React.CSSProperties = {
  padding: '0 24px',
  fontSize: '14px',
  fontWeight: 'bold',
  color: '#6B7684',
  marginBottom: '16px',
  marginTop: '20px',
};

const listStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
};

const rowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '20px 24px',
  borderBottom: '1px solid #F2F4F6',
  cursor: 'pointer',
};

const contentStyle: React.CSSProperties = {
  flex: 1,
  paddingRight: '12px',
};

const surveyTitleStyle: React.CSSProperties = {
  fontSize: '16px',
  fontWeight: '600',
  color: '#333D4B',
  marginBottom: '4px',
};

const surveyDescStyle: React.CSSProperties = {
  fontSize: '13px',
  color: '#6B7684',
  lineHeight: '1.4',
};

const rightStyle: React.CSSProperties = {
  textAlign: 'right',
  minWidth: '60px',
};

const badgeStyle: React.CSSProperties = {
  display: 'inline-block',
  padding: '4px 8px',
  backgroundColor: '#E8F3FF',
  color: '#1B64DA',
  borderRadius: '6px',
  fontSize: '12px',
  fontWeight: 'bold',
};

const durationStyle: React.CSSProperties = {
  fontSize: '11px',
  color: '#B0B8C1',
  marginTop: '6px',
};

const fabStyle: React.CSSProperties = {
  position: 'fixed',
  right: '20px',
  bottom: '90px',
  width: '56px',
  height: '56px',
  borderRadius: '28px',
  backgroundColor: '#0064FF',
  color: '#FFFFFF',
  fontSize: '28px',
  border: 'none',
  boxShadow: '0 4px 12px rgba(0, 100, 255, 0.3)',
  cursor: 'pointer',
  zIndex: 10,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const bottomNavStyle: React.CSSProperties = {
  position: 'fixed',
  bottom: 0,
  left: 0,
  right: 0,
  height: '70px',
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  borderTop: '1px solid #F2F4F6',
  display: 'flex',
  justifyContent: 'space-around',
  alignItems: 'center',
  zIndex: 100,
};

const navItemStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '4px',
  cursor: 'pointer',
  color: '#4E5968',
  flex: 1,
};