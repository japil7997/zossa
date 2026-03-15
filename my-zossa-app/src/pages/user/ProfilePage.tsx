import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export function ProfilePage() {
  const navigate = useNavigate();
  
  const [user] = useState({
    name: '김제필',
    birth: '1991.11.30',
    juminTail: '1',
    phone: '010-1234-5678',
    address: '경상남도 창원시 성산구...',
    points: 12500,
  });

  const gender = parseInt(user.juminTail) % 2 !== 0 ? '남성' : '여성';

  return (
    <div style={containerStyle}>
      {/* 1. 상단 내비게이션 (홈으로 돌아가는 버튼 포함) */}
      <div style={headerStyle}>
        <button onClick={() => navigate('/surveys')} style={backButtonStyle}>←</button>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0 }}>내 정보</h2>
        <div style={{ width: '24px' }}></div> {/* 좌측 버튼과 대칭을 위한 공간 */}
      </div>

      <div style={{ padding: '20px' }}>
        {/* 2. 프로필 섹션 */}
        <section style={profileCardStyle}>
          <div style={avatarWrapperStyle}>
            <div style={dummyAvatarStyle}>🖼️</div> 
          </div>
          <h2 style={userNameStyle}>{user.name} <span style={genderBadgeStyle}>{gender}</span></h2>
          <p style={userSubStyle}>{user.birth} · {user.phone}</p>
        </section>

        {/* 3. 포인트 섹션 */}
        <section style={infoSectionStyle}>
          <div style={pointBoxStyle}>
            <div style={{ textAlign: 'left' }}>
              <p style={labelStyle}>현재 보유 포인트</p>
              <p style={pointValueStyle}>{user.points.toLocaleString()} P</p>
            </div>
            <button style={historyBtnStyle} onClick={() => alert('포인트 내역 페이지로 이동')}>
              내역 보기
            </button>
          </div>
        </section>

        {/* 4. 상세 정보 섹션 */}
        <section style={infoSectionStyle}>
          <div style={infoRowStyle}>
            <span style={infoLabelStyle}>주소</span>
            <span style={infoValueStyle}>{user.address}</span>
          </div>
          <div style={infoRowStyle} onClick={() => alert('수정 페이지 이동')}>
            <span style={infoLabelStyle}>내 정보 수정</span>
            <span style={{ color: '#B0B8C1' }}>〉</span>
          </div>
        </section>

        <button style={logoutButtonStyle}>로그아웃</button>
      </div>

      {/* 5. 최하단 탭 바 (공통 내비게이션) */}
      <div style={bottomNavStyle}>
        <div style={navItemStyle} onClick={() => navigate('/surveys')}>
          <div style={{ fontSize: '20px' }}>🏠</div>
          <span style={{ fontSize: '10px' }}>홈</span>
        </div>
        <div style={navItemStyle} onClick={() => alert('준비 중')}>
          <div style={{ fontSize: '20px' }}>📝</div>
          <span style={{ fontSize: '10px' }}>내 활동</span>
        </div>
        <div style={{ ...navItemStyle, color: '#0064FF' }}>
          <div style={{ fontSize: '20px' }}>👤</div>
          <span style={{ fontSize: '10px', fontWeight: 'bold' }}>계정</span>
        </div>
      </div>
    </div>
  );
}

// --- Styles (내비게이션 추가됨) ---
const containerStyle: React.CSSProperties = { 
  backgroundColor: '#F9FAFB', 
  minHeight: '100vh', 
  paddingBottom: '80px', // 탭 바 공간 확보
  fontFamily: 'Pretendard, sans-serif' 
};

const headerStyle: React.CSSProperties = { 
  display: 'flex', 
  justifyContent: 'space-between', 
  alignItems: 'center', 
  padding: '16px 20px', 
  backgroundColor: '#fff', 
  borderBottom: '1px solid #F2F4F6',
  position: 'sticky',
  top: 0,
  zIndex: 10
};

const backButtonStyle: React.CSSProperties = { 
  border: 'none', 
  background: 'none', 
  fontSize: '24px', 
  cursor: 'pointer',
  color: '#191F28'
};

const profileCardStyle: React.CSSProperties = { backgroundColor: '#fff', padding: '30px 20px', borderRadius: '24px', textAlign: 'center', marginBottom: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' };
const avatarWrapperStyle: React.CSSProperties = { marginBottom: '16px' };
const dummyAvatarStyle: React.CSSProperties = { width: '80px', height: '80px', borderRadius: '40px', backgroundColor: '#E8F3FF', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px' };
const userNameStyle: React.CSSProperties = { fontSize: '20px', fontWeight: 'bold', color: '#191F28', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' };
const genderBadgeStyle: React.CSSProperties = { fontSize: '12px', backgroundColor: '#F2F4F6', padding: '2px 8px', borderRadius: '4px', color: '#4E5968' };
const userSubStyle: React.CSSProperties = { fontSize: '14px', color: '#6B7684', margin: 0 };
const infoSectionStyle: React.CSSProperties = { backgroundColor: '#fff', borderRadius: '20px', padding: '16px', marginBottom: '16px' };
const pointBoxStyle: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px' };
const labelStyle: React.CSSProperties = { fontSize: '13px', color: '#8B95A1', marginBottom: '4px' };
const pointValueStyle: React.CSSProperties = { fontSize: '22px', fontWeight: 'bold', color: '#0064FF' };
const historyBtnStyle: React.CSSProperties = { backgroundColor: '#F2F4F6', border: 'none', padding: '10px 16px', borderRadius: '10px', fontSize: '13px', fontWeight: 'bold', color: '#4E5968', cursor: 'pointer' };
const infoRowStyle: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', padding: '14px 4px', borderBottom: '1px solid #F9FAFB', cursor: 'pointer' };
const infoLabelStyle: React.CSSProperties = { fontSize: '15px', color: '#4E5968' };
const infoValueStyle: React.CSSProperties = { fontSize: '15px', color: '#191F28', fontWeight: '500' };
const logoutButtonStyle: React.CSSProperties = { width: '100%', padding: '16px', border: 'none', background: 'none', color: '#B0B8C1', fontSize: '14px', cursor: 'pointer', marginTop: '10px' };

const bottomNavStyle: React.CSSProperties = {
  position: 'fixed', bottom: 0, left: 0, right: 0, height: '70px',
  backgroundColor: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)',
  borderTop: '1px solid #F2F4F6', display: 'flex', justifyContent: 'space-around', alignItems: 'center', zIndex: 100,
};
const navItemStyle: React.CSSProperties = {
  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', color: '#4E5968', flex: 1,
};