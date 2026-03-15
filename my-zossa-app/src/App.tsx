import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/shared/LandingPage';
import { SurveyListPage } from './pages/respondent/SurveyList';
import { SurveyDetailPage } from './pages/respondent/SurveyDetail';
import { ResearcherDashboard } from './pages/researcher/Dashboard';
import { CreateSurveyPage } from './pages/researcher/CreateSurvey';
import { ProfilePage } from './pages/user/ProfilePage';
import './App.css'; // 전역 폰트나 reset CSS를 여기에 넣으세요.


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/surveys" element={<SurveyListPage />} />
		<Route path="/survey/:id" element={<SurveyDetailPage />} />
		<Route path="/researcher" element={<ResearcherDashboard />} />
		<Route path="/researcher/create" element={<CreateSurveyPage />} />
		<Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </Router>
  );
}

export default App;