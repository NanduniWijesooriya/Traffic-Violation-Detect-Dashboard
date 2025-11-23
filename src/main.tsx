import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import store from "./store.ts";
import { Provider } from "react-redux";
import HomePage from "./pages/HomePage.tsx";
import WelcomePage from "./pages/WelcomePage.tsx";
import SignInPage from "./pages/Auth/SignInPage.tsx";
import SignUpPage from "./pages/Auth/SignUpPage.tsx";
import PublicRoute from "./components/PublicRoute.tsx";
import PrivateRoute from "./components/PrivateRoute.tsx";
import RulesPage from "./pages/Rules/pages/RulesPage.tsx";
import ViolationPage from "./pages/Violations/pages/ViolationPage.tsx";
import ReportPage from "./pages/Reports/pages/ReportPage.tsx";
import ProfilePage from "./pages/Profile/pages/ProfilePage.tsx";
import GenerateReportPage from "./pages/Violations/pages/GenerateReportPage.tsx";
import MonitorDashboardPage from "./pages/monitor-pages/MonitorDashboardPage.tsx";
import ViolationDetailPage from "./pages/monitor-pages/ViolationDetailPage.tsx";
import AuthorizeProtection from "./components/AuthorizeProtection.tsx";
import UnauthorizedPage from "./components/UnauthorizedPage .tsx";
import NotFoundPage from "./components/NotFoundPage.tsx";
import CheckoutPage from "./pages/checkout/CheckoutPage.tsx";
import UserPaymentsPage from "./pages/user-payments/UserPaymentsPage.tsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<App />}>
        {/* Public Route - Shows Welcome Page Only If NOT Authenticated */}
        <Route element={<PublicRoute />}>
          <Route index element={<WelcomePage />} />
        </Route>

        {/* Always Accessible Routes */}
        <Route path="/sign-in" element={<SignInPage />} />
        <Route path="/sign-up" element={<SignUpPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        {/* Protected Routes - Only Accessible If Authenticated */}
        <Route element={<PrivateRoute />}>
          <Route element={<AuthorizeProtection allowedRoles={["Admin"]} />}>
            <Route path="/dashboard" element={<HomePage />} />

            {/* Rules Related Routes */}
            <Route path="/trafic-rules" element={<RulesPage />} />

            {/* Violations Related Rules */}
            <Route path="/violations" element={<ViolationPage />} />

            {/* Reports Related Routes */}
            <Route path="/reports" element={<ReportPage />} />
            <Route
              path="/:id/generate-report"
              element={<GenerateReportPage />}
            />

            {/* Profile Related Routes */}
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          <Route element={<AuthorizeProtection allowedRoles={["User"]} />}>
            {/* Second user realted routes */}
            <Route path="/monitor" element={<MonitorDashboardPage />} />
            <Route path="/monitor/:id" element={<ViolationDetailPage />} />
          </Route>

          <Route element={<AuthorizeProtection allowedRoles={["Customer"]} />}>
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/user-payments" element={<UserPaymentsPage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </>
  )
);

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  </Provider>
);
