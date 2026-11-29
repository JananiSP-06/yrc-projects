import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
const Explore = lazy(() => import('./pages/Explore'));
const DisasterDetail = lazy(() => import('./pages/DisasterDetail'));
const SafetyGuide = lazy(() => import('./pages/SafetyGuide'));
const EmergencyKit = lazy(() => import('./pages/EmergencyKit'));
const LearnPlay = lazy(() => import('./pages/LearnPlay'));
const QuizHub = lazy(() => import('./pages/QuizHub'));
const Scenarios = lazy(() => import('./pages/Scenarios'));
const SafeOrUnsafe = lazy(() => import('./pages/SafeOrUnsafe'));
const EscapeChallenge = lazy(() => import('./pages/EscapeChallenge'));
const Champion = lazy(() => import('./pages/Champion'));
const AwarenessCalendar = lazy(() => import('./pages/AwarenessCalendar'));
const EmergencyHelp = lazy(() => import('./pages/EmergencyHelp'));
const About = lazy(() => import('./pages/About'));
const KnowYourArea = lazy(() => import('./pages/KnowYourArea'));
const MythVsFact = lazy(() => import('./pages/MythVsFact'));
const FamilyPlan = lazy(() => import('./pages/FamilyPlan'));
const SafetyPledge = lazy(() => import('./pages/SafetyPledge'));
const Search = lazy(() => import('./pages/Search'));
const Login = lazy(() => import('./pages/Login'));
const Profile = lazy(() => import('./pages/Profile'));
const Admin = lazy(() => import('./pages/admin/Admin'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <AuthProvider>
    <Suspense fallback={<p className="p-10 text-center font-semibold" role="status">Loading...</p>}>
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="explore" element={<Explore />} />
        <Route path="explore/:slug" element={<DisasterDetail />} />
        <Route path="safety-guide" element={<SafetyGuide />} />
        <Route path="emergency-kit" element={<EmergencyKit />} />
        <Route path="learn-and-play" element={<LearnPlay />} />
        <Route path="learn-and-play/quiz" element={<QuizHub />} />
        <Route path="learn-and-play/scenarios" element={<Scenarios />} />
        <Route path="learn-and-play/safe-or-unsafe" element={<SafeOrUnsafe />} />
        <Route path="learn-and-play/escape" element={<EscapeChallenge />} />
        <Route path="learn-and-play/champion" element={<Champion />} />
        <Route path="awareness-calendar" element={<AwarenessCalendar />} />
        <Route path="emergency-help" element={<EmergencyHelp />} />
        <Route path="about" element={<About />} />
        <Route path="know-your-area" element={<KnowYourArea />} />
        <Route path="myth-vs-fact" element={<MythVsFact />} />
        <Route path="family-plan" element={<FamilyPlan />} />
        <Route path="safety-pledge" element={<SafetyPledge />} />
        <Route path="search" element={<Search />} />
        <Route path="login" element={<Login />} />
        <Route path="profile" element={<Profile />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </Suspense>
    </AuthProvider>
  );
}
