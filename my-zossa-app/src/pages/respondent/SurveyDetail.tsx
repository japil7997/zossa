import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export function SurveyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [answer, setAnswer] = useState<string>('');

  const handleSubmit = () => {
    if (!answer) {
      alert('답변을 선택해 주세요!');
      return;
    }
    alert('설문에 참여해 주셔서 감사합니다! 500P가 적립되었습니다.');
    navigate('/surveys');
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <button onClick={() => navigate(-1)} style={backButtonStyle}>←</button>
        <span style={titleStyle}>설문 응답</span>
      </div>

      <div style={contentStyle}>
        <h3 style={questionStyle}>Q. 현재 이용 중인 전기차 모델은 무엇인가요?</h3>
        
        <div style={optionsContainerStyle}>
          {['테슬라 모델 3/Y', '아이오닉 5/6', 'EV6/9', '기타'].map((option) => (
            <label key={option} style={optionLabelStyle(answer === option)}>
              <input
                type="radio"
                name="survey-option"
                value={option}
                style={{ display: 'none' }}
                onChange={(e) => setAnswer(e.target.value)}
              />
              {option}
            </label>
          ))}
        </div>
      </div>

      <div style={footerStyle}>
        <button onClick={handleSubmit} style={submitButtonStyle(!!answer)}>
          제출하기
        </button>
      </div>
    </div>
  );
}

// --- Styles ---
const containerStyle: React.CSSProperties = {
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#FFFFFF',
  fontFamily: 'Pretendard, sans-serif',
};

const headerStyle: React.CSSProperties = {
  padding: '16px',
  display: 'flex',
  alignItems: 'center',
  borderBottom: '1px solid #F2F4F6',
};

const backButtonStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  fontSize: '24px',
  cursor: 'pointer',
  marginRight: '12px',
};

const titleStyle: React.CSSProperties = {
  fontSize: '18px',
  fontWeight: 'bold',
};

const contentStyle: React.CSSProperties = {
  padding: '30px 24px',
  flex: 1,
};

const questionStyle: React.CSSProperties = {
  fontSize: '20px',
  lineHeight: '1.5',
  color: '#191F28',
  marginBottom: '30px',
};

const optionsContainerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
};

const optionLabelStyle = (isSelected: boolean): React.CSSProperties => ({
  padding: '18px',
  borderRadius: '12px',
  border: isSelected ? '2px solid #0064FF' : '1px solid #E5E8EB',
  backgroundColor: isSelected ? '#F2F8FF' : '#FFFFFF',
  color: isSelected ? '#0064FF' : '#4E5968',
  fontSize: '16px',
  fontWeight: isSelected ? 'bold' : 'normal',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
});

const footerStyle: React.CSSProperties = {
  padding: '24px',
};

const submitButtonStyle = (isActive: boolean): React.CSSProperties => ({
  width: '100%',
  height: '56px',
  backgroundColor: isActive ? '#0064FF' : '#E5E8EB',
  color: isActive ? '#FFFFFF' : '#B0B8C1',
  border: 'none',
  borderRadius: '16px',
  fontSize: '17px',
  fontWeight: 'bold',
  cursor: isActive ? 'pointer' : 'default',
});