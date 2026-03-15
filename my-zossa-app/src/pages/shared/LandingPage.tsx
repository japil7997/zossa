import { useNavigate } from 'react-router-dom';
import Lottie from 'react-lottie-player';
import lottieJson from '../../assets/survey-animation.json';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={containerStyle}>
      {/* 상단 텍스트 영역 */}
      <div style={headerStyle}>
        <h1 style={titleStyle}>세상의 모든 의견을<br />연결합니다</h1>
        <p style={subtitleStyle}>설문에 참여하고 리워드를 쌓아보세요</p>
      </div>

      {/* 중앙 Lottie */}
      <div style={lottieContainerStyle}>
        <Lottie
          loop
          animationData={lottieJson}
          play
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* 하단 글래스모피즘 버튼 영역 */}
      <div style={glassContainerStyle}>
        <button 
          onClick={() => navigate('/surveys')} 
          style={tossButtonStyle}
        >
          토스로 시작하기
        </button>
      </div>
    </div>
  );
}

// --- Styles (CSS-in-JS) ---

const containerStyle: React.CSSProperties = {
  height: '100vh',
  backgroundColor: '#FFFFFF',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '60px 24px',
  boxSizing: 'border-box',
  fontFamily: 'Pretendard, -apple-system, sans-serif',
};

const headerStyle: React.CSSProperties = {
  textAlign: 'center',
  marginTop: '40px',
};

const titleStyle: React.CSSProperties = {
  fontSize: '26px',
  fontWeight: 'bold',
  lineHeight: '1.4',
  margin: 0,
  color: '#191F28',
};

const subtitleStyle: React.CSSProperties = {
  fontSize: '16px',
  color: '#4E5968',
  marginTop: '12px',
};

const lottieContainerStyle: React.CSSProperties = {
  width: '280px',
  height: '280px',
};

const glassContainerStyle: React.CSSProperties = {
  width: '100%',
  padding: '20px',
  borderRadius: '24px',
  background: 'rgba(255, 255, 255, 0.4)',
  backdropFilter: 'blur(10px)',
  WebkitBackdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
  boxSizing: 'border-box',
};

const tossButtonStyle: React.CSSProperties = {
  width: '100%',
  height: '56px',
  backgroundColor: '#0064FF',
  color: '#FFFFFF',
  border: 'none',
  borderRadius: '16px',
  fontSize: '17px',
  fontWeight: 'bold',
  cursor: 'pointer',
};