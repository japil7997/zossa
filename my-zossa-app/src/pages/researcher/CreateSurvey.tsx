import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// 1. 데이터 구조 정의
interface Question {
  id: number;
  type: 'subjective' | 'objective' | 'image-choice';
  title: string;
  options: string[]; // 응답자가 선택할 예상 답변 리스트
  imageUrl?: string; // 모든 질문에 공통으로 들어갈 수 있는 이미지
}

export function CreateSurveyPage() {
  const navigate = useNavigate();
  
  // 설문 기본 정보 상태
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [reward, setReward] = useState(0);
  const [maxParticipants, setMaxParticipants] = useState(0);
  
  // 질문 리스트 상태 (기본 1개 질문으로 시작)
  const [questions, setQuestions] = useState<Question[]>([
    { id: Date.now(), type: 'objective', title: '', options: ['', ''], imageUrl: undefined }
  ]);

  // 100단위 보정 로직 (음수 방지 및 단위 고정)
  const sanitizeValue = (val: number) => Math.max(0, Math.floor(val / 100) * 100);

  // 결제 금액 계산 (수수료 10% 포함)
  const totalAmount = Math.floor(reward * maxParticipants * 1.1);

  // --- 질문 관리 함수들 ---
  const addQuestion = () => {
    setQuestions([...questions, { 
      id: Date.now(), 
      type: 'objective', 
      title: '', 
      options: ['', ''], 
      imageUrl: undefined 
    }]);
  };

  const updateQuestion = (qId: number, fields: Partial<Question>) => {
    setQuestions(questions.map(q => q.id === qId ? { ...q, ...fields } : q));
  };

  const handleImageUpload = (qId: number) => {
    // 실제 구현 시에는 파일 업로드 API 호출
    const dummyUrl = "https://via.placeholder.com/300x150?text=Survey+Image";
    updateQuestion(qId, { imageUrl: dummyUrl });
  };

  const addOption = (qId: number) => {
    const q = questions.find(item => item.id === qId);
    if (q) updateQuestion(qId, { options: [...q.options, ''] });
  };

  const updateOptionText = (qId: number, oIndex: number, text: string) => {
    const q = questions.find(item => item.id === qId);
    if (q) {
      const newOptions = [...q.options];
      newOptions[oIndex] = text;
      updateQuestion(qId, { options: newOptions });
    }
  };

  return (
    <div style={containerStyle}>
      {/* 상단 헤더 */}
      <div style={headerStyle}>
        <button onClick={() => navigate(-1)} style={backButtonStyle}>←</button>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0 }}>설문 만들기</h2>
      </div>

      <div style={formStyle}>
        {/* 섹션 1: 설문 개요 */}
        <div style={sectionStyle}>
          <input 
            style={titleInputStyle} 
            placeholder="설문 제목을 입력하세요" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea 
            style={descInputStyle} 
            placeholder="설문 목적과 참여 안내를 적어주세요."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* 섹션 2: 질문 리스트 */}
        {questions.map((q, qIndex) => (
          <div key={q.id} style={questionBoxStyle}>
            <div style={qHeaderStyle}>
              <span style={qNumberStyle}>질문 {qIndex + 1}</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button 
                  onClick={() => handleImageUpload(q.id)} 
                  style={q.imageUrl ? imgAddedButtonStyle : imgUploadButtonStyle}
                >
                  {q.imageUrl ? '✅ 이미지 완료' : '🖼️ 이미지'}
                </button>
                <select 
                  style={selectStyle}
                  value={q.type}
                  onChange={(e) => {
                    const type = e.target.value as any;
                    updateQuestion(q.id, { type, options: type === 'subjective' ? [] : ['', ''] });
                  }}
                >
                  <option value="objective">객관식</option>
                  <option value="subjective">주관식</option>
          
                </select>
              </div>
            </div>

            {/* 이미지 미리보기 */}
            {q.imageUrl && (
              <div style={imgPreviewContainer}>
                <img src={q.imageUrl} alt="preview" style={imgPreviewStyle} />
                <button style={imgDeleteStyle} onClick={() => updateQuestion(q.id, { imageUrl: undefined })}>✕</button>
              </div>
            )}

            <input 
              style={inputStyle} 
              placeholder="질문 내용을 입력하세요" 
              value={q.title}
              onChange={(e) => updateQuestion(q.id, { title: e.target.value })}
            />

            {/* 객관식 답변 후보군 */}
            {q.type !== 'subjective' && (
              <div style={optionAreaStyle}>
                <p style={optionLabelStyle}>응답 선택지 (예상 답변)</p>
                {q.options.map((option, oIndex) => (
                  <div key={oIndex} style={optionInputRow}>
                    <input 
                      style={optionInputStyle} 
                      placeholder={`선택지 ${oIndex + 1}`} 
                      value={option}
                      onChange={(e) => updateOptionText(q.id, oIndex, e.target.value)}
                    />
                    {q.options.length > 2 && (
                      <button 
                        style={removeBtnStyle} 
                        onClick={() => updateQuestion(q.id, { options: q.options.filter((_, i) => i !== oIndex) })}
                      >✕</button>
                    )}
                  </div>
                ))}
                <button onClick={() => addOption(q.id)} style={addOptionBtnStyle}>+ 답변 후보 추가</button>
              </div>
            )}
          </div>
        ))}

        <button onClick={addQuestion} style={addQuestionBtnStyle}>+ 질문 추가하기</button>

        {/* 섹션 3: 리워드 및 인원 (100단위 보정) */}
        <div style={sectionStyle}>
          <div style={rowInputStyle}>
            <label style={{ flex: 1 }}>인당 리워드</label>
            <input 
              type="number" 
              style={smallInputStyle} 
              value={reward} 
              step="100"
              onChange={(e) => setReward(Number(e.target.value))}
              onBlur={(e) => setReward(sanitizeValue(Number(e.target.value)))}
            />
            <span style={{ marginLeft: '8px' }}>P</span>
          </div>
          <div style={rowInputStyle}>
            <label style={{ flex: 1 }}>목표 인원</label>
            <input 
              type="number" 
              style={smallInputStyle} 
              value={maxParticipants} 
              step="100"
              onChange={(e) => setMaxParticipants(Number(e.target.value))}
              onBlur={(e) => setMaxParticipants(sanitizeValue(Number(e.target.value)))}
            />
            <span style={{ marginLeft: '8px' }}>명</span>
          </div>
        </div>
      </div>

      {/* 결제 안내 및 등록 바 */}
      <div style={paymentBarStyle}>
        <div>
          <p style={{ fontSize: '12px', color: '#6B7684', margin: 0 }}>최종 결제 금액</p>
          <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#0064FF', margin: 0 }}>
            {totalAmount.toLocaleString()}원
          </p>
        </div>
        <button 
          style={totalAmount > 0 ? submitBtnStyle : disabledBtnStyle} 
          onClick={() => totalAmount > 0 && alert(`${totalAmount.toLocaleString()}원 결제창으로 이동합니다.`)}
          disabled={totalAmount <= 0}
        >
          등록 및 결제
        </button>
      </div>
    </div>
  );
}

// --- Styles ---
const containerStyle: React.CSSProperties = { paddingBottom: '120px', backgroundColor: '#F2F4F6', minHeight: '100vh', fontFamily: 'Pretendard, sans-serif' };
const headerStyle: React.CSSProperties = { padding: '16px 20px', backgroundColor: '#fff', display: 'flex', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10, borderBottom: '1px solid #F2F4F6' };
const backButtonStyle: React.CSSProperties = { border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer', marginRight: '12px' };
const formStyle: React.CSSProperties = { padding: '16px' };
const sectionStyle: React.CSSProperties = { backgroundColor: '#fff', padding: '20px', borderRadius: '16px', marginBottom: '16px' };
const titleInputStyle: React.CSSProperties = { width: '100%', border: 'none', fontSize: '20px', fontWeight: 'bold', outline: 'none', marginBottom: '12px' };
const descInputStyle: React.CSSProperties = { width: '100%', border: 'none', fontSize: '15px', color: '#4E5968', outline: 'none', resize: 'none', minHeight: '60px' };
const questionBoxStyle: React.CSSProperties = { backgroundColor: '#fff', padding: '20px', borderRadius: '16px', marginBottom: '16px', border: '1px solid #E5E8EB' };
const qHeaderStyle: React.CSSProperties = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' };
const qNumberStyle: React.CSSProperties = { fontSize: '14px', fontWeight: 'bold', color: '#0064FF' };
const selectStyle: React.CSSProperties = { border: '1px solid #E5E8EB', borderRadius: '8px', padding: '6px 10px', fontSize: '13px' };
const imgUploadButtonStyle: React.CSSProperties = { border: '1px solid #E5E8EB', background: '#fff', borderRadius: '8px', padding: '6px 10px', fontSize: '12px', cursor: 'pointer', color: '#4E5968' };
const imgAddedButtonStyle: React.CSSProperties = { ...imgUploadButtonStyle, backgroundColor: '#E8F3FF', color: '#0064FF', border: '1px solid #0064FF' };
const imgPreviewContainer: React.CSSProperties = { position: 'relative', width: '100%', height: '160px', borderRadius: '12px', overflow: 'hidden', marginBottom: '16px', backgroundColor: '#F9FAFB' };
const imgPreviewStyle: React.CSSProperties = { width: '100%', height: '100%', objectFit: 'cover' };
const imgDeleteStyle: React.CSSProperties = { position: 'absolute', top: '8px', right: '8px', background: 'rgba(0,0,0,0.5)', color: '#fff', border: 'none', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer' };
const inputStyle: React.CSSProperties = { width: '100%', padding: '14px', borderRadius: '12px', border: '1px solid #F2F4F6', backgroundColor: '#F9FAFB', fontSize: '15px', boxSizing: 'border-box' };
const optionAreaStyle: React.CSSProperties = { marginTop: '16px', paddingLeft: '12px', borderLeft: '3px solid #0064FF' };
const optionLabelStyle: React.CSSProperties = { fontSize: '13px', fontWeight: 'bold', color: '#6B7684', marginBottom: '10px' };
const optionInputRow: React.CSSProperties = { display: 'flex', gap: '8px', marginBottom: '8px' };
const optionInputStyle: React.CSSProperties = { flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #E5E8EB', fontSize: '14px' };
const removeBtnStyle: React.CSSProperties = { border: 'none', background: 'none', color: '#B0B8C1', cursor: 'pointer', fontSize: '16px' };
const addOptionBtnStyle: React.CSSProperties = { border: 'none', background: 'none', color: '#0064FF', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer', padding: '8px 0' };
const addQuestionBtnStyle: React.CSSProperties = { width: '100%', padding: '16px', borderRadius: '16px', border: '2px dashed #B0B8C1', background: 'none', color: '#6B7684', fontWeight: 'bold', marginBottom: '20px', cursor: 'pointer' };
const rowInputStyle: React.CSSProperties = { display: 'flex', alignItems: 'center', marginBottom: '12px' };
const smallInputStyle: React.CSSProperties = { width: '120px', padding: '10px', borderRadius: '10px', border: '1px solid #E5E8EB', textAlign: 'right', fontSize: '16px', fontWeight: 'bold' };
const paymentBarStyle: React.CSSProperties = { position: 'fixed', bottom: 0, left: 0, right: 0, padding: '20px 24px', backgroundColor: '#fff', borderTop: '1px solid #F2F4F6', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 100 };
const submitBtnStyle: React.CSSProperties = { backgroundColor: '#0064FF', color: '#fff', border: 'none', padding: '16px 32px', borderRadius: '16px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' };
const disabledBtnStyle: React.CSSProperties = { ...submitBtnStyle, backgroundColor: '#E5E8EB', color: '#B0B8C1', cursor: 'not-allowed' };