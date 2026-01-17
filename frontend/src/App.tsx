import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import StudentDashboard from './pages/student/Dashboard';
import SubmitFeedbackPage from './pages/student/feedback/SubmitFeedbackPage';
import MyFeedbackPage from './pages/student/feedback/MyFeedbackPage';
import TrendingDishesPage from './pages/student/TrendingDishesPage';
import WeeklyMenuPage from './pages/student/WeeklyMenuPage';
import ProfilePage from './pages/student/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import OwnerDashboard from './pages/owner/Dashboard';
import AnalyticsPage from './pages/owner/analytics/AnalyticsPage';
import AllFeedbackPage from './pages/owner/feedback/AllFeedbackPage';
import MenuManagementPage from './pages/owner/menu/MenuManagementPage';
import WeeklySchedulePage from './pages/owner/menu/WeeklySchedulePage';
import NoticesPage from './pages/owner/NoticesPage';
import InviteOwnerPage from './pages/owner/InviteOwnerPage';
import AcceptInvitationPage from './pages/AcceptInvitationPage';
import ProtectedRoute from './components/shared/ProtectedRoute';
import Navbar from './components/layout/Navbar';
import { useThemeStore } from './store/themeStore';
import { useEffect } from 'react';
import api from './lib/axios';
import { useAuthStore } from './store/authStore';

const queryClient = new QueryClient();

function App() {
  const setTheme = useThemeStore((state) => state.setTheme);
  const theme = useThemeStore((state) => state.theme);

  const { user, login } = useAuthStore();

  useEffect(() => {
    setTheme(theme);
  }, [theme, setTheme]);

  // Refresh user data on app load
  useEffect(() => {
    const fetchUser = async () => {
      // Only fetch if we think we are logged in (to update stale data)
      if (user?.token) {
        try {
          const { data } = await api.get('/auth/me');
          // Merge with existing token
          login({ ...data, token: user.token });
        } catch (error) {
          console.error("Failed to refresh user profile", error);
        }
      }
    };
    fetchUser();
  }, []); // Run once on mount

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="flex min-h-screen flex-col bg-background font-sans antialiased text-foreground">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/accept-invitation" element={<AcceptInvitationPage />} />

              {/* Student Routes */}
              <Route element={<ProtectedRoute allowedRoles={['student']} />}>
                <Route path="/student" element={<StudentDashboard />} />
                <Route path="/student/submit-feedback" element={<SubmitFeedbackPage />} />
                <Route path="/student/my-feedback" element={<MyFeedbackPage />} />
                <Route path="/student/trending" element={<TrendingDishesPage />} />
                <Route path="/student/profile" element={<ProfilePage />} />
                <Route path="/student/menu" element={<WeeklyMenuPage />} />
                <Route path="/student/settings" element={<SettingsPage />} />
              </Route>

              {/* Owner Routes */}
              <Route element={<ProtectedRoute allowedRoles={['owner']} />}>
                <Route path="/owner" element={<OwnerDashboard />} />
                <Route path="/owner/analytics" element={<AnalyticsPage />} />
                <Route path="/owner/feedback" element={<AllFeedbackPage />} />
                <Route path="/owner/menu" element={<MenuManagementPage />} />
                <Route path="/owner/weekly-menu" element={<WeeklySchedulePage />} />
                <Route path="/owner/notices" element={<NoticesPage />} />
                <Route path="/owner/invite" element={<InviteOwnerPage />} />
                <Route path="/owner/settings" element={<SettingsPage />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
      <Toaster position="top-center" richColors />
    </QueryClientProvider>
  );
}

export default App;
