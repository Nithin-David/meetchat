import { Navigate, Route, Routes } from "react-router";
import HomePage from "./Pages/HomePage";
import SignupPage from "./Pages/SignupPage";
import LoginPage from "./Pages/LoginPage";
import ChatPage from "./Pages/ChatPage";
import OnboardPage from "./Pages/OnboardPage";
import NotificationsPage from "./Pages/NotificationsPage";
import CallPage from "./Pages/CallPage";
import PageLoader from "./components/PageLoader";

import { useAuthUser } from "./hooks/useAuthUser";
import Layout from "./components/Layout";
import useThemeStore from "./store/useTheme";
import FriendsPage from "./Pages/FriendsPage";

const App = () => {
  const { authUser, isLoading } = useAuthUser();
  const {theme} = useThemeStore();

  const isAuthenticated = Boolean(authUser);
  const isOnboarded = authUser?.isOnborded;

  console.log(authUser);

  if (isLoading) return <PageLoader />;

  return (
    <div className="h-screen overflow-y-hidden" data-theme={theme}>
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout isSidebarShow={true}>
                <HomePage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/signup"
          element={!isAuthenticated ? <SignupPage /> : <Navigate to={"/"} />}
        />
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              isOnboarded ? (
                <Navigate to={"/"} />
              ) : (
                <OnboardPage />
              )
            ) : (
              <LoginPage />
            )
          }
        />
        <Route
          path="/onboarding"
          element={
            isAuthenticated ? (
              isOnboarded ? (
                <HomePage />
              ) : (
                <OnboardPage />
              )
            ) : (
              <Navigate to={"/login"} />
            )
          }
        />
        <Route
          path="/notifications"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout isSidebarShow={true}>
                <NotificationsPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/chat/:id"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout isSidebarShow={false}>
                <ChatPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />

        <Route
          path="/call/:id"
          element={
            isAuthenticated && isOnboarded ? (
              <CallPage />
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
        <Route
          path="/friends"
          element={
            isAuthenticated && isOnboarded ? (
              <Layout isSidebarShow={true}>
                <FriendsPage />
              </Layout>
            ) : (
              <Navigate to={!isAuthenticated ? "/login" : "/onboarding"} />
            )
          }
        />
      </Routes>
    </div>
  );
};

export default App;
