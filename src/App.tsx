import { Routes, Route, Navigate } from "react-router-dom";
import MobileLayout from "@/components/layout/MobileLayout";
import PlainLayout from "@/components/layout/PlainLayout";
import RequireAuth from "@/components/layout/RequireAuth";
import HomePage from "@/features/home/HomePage";
import QuotesPage from "@/features/quotes/QuotesPage";
import TradePage from "@/features/trade/TradePage";
import AssetsPage from "@/features/assets/AssetsPage";
import WithdrawPage from "@/features/assets/WithdrawPage";
import RechargePage from "@/features/assets/RechargePage";
import ExchangePage from "@/features/assets/ExchangePage";
import WithdrawalHistoryPage from "@/features/assets/WithdrawalHistoryPage";
import WithdrawalDetailPage from "@/features/assets/WithdrawalDetailPage";
import TransferPage from "@/features/assets/TransferPage";
import PersonalCenterPage from "@/features/personal-center/PersonalCenterPage";
import CustomerServicePage from "@/features/support/CustomerServicePage";
import SecurityCenterPage from "@/features/security/SecurityCenterPage";
import GoogleVerificationPage from "@/features/security/GoogleVerificationPage";
import ChangePasswordPage from "@/features/security/ChangePasswordPage";
import FundPasswordPage from "@/features/security/FundPasswordPage";
import AuthenticatePage from "@/features/security/AuthenticatePage";
import InviteFriendsPage from "@/features/invite/InviteFriendsPage";
import PlatformIntroductionPage from "@/features/about/PlatformIntroductionPage";
import HelpCenterPage from "@/features/about/HelpCenterPage";
import LoginPage from "@/features/auth/LoginPage";
import RegisterPage from "@/features/auth/RegisterPage";

export default function App() {
  return (
    <Routes>
      {/* Public auth pages */}
      <Route element={<PlainLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>

      {/* Everything else requires an authenticated session */}
      <Route element={<RequireAuth />}>
        {/* Main tabs (with bottom navigation) */}
        <Route element={<MobileLayout />}>
          <Route index element={<HomePage />} />
          <Route path="quotes" element={<QuotesPage />} />
          <Route path="trade" element={<TradePage />} />
          <Route path="assets" element={<AssetsPage />} />
        </Route>

        {/* Sub-pages (own header, no bottom navigation) */}
        <Route element={<PlainLayout />}>
          <Route path="personal-center" element={<PersonalCenterPage />} />
          <Route path="customer-service" element={<CustomerServicePage />} />
          <Route path="security-center" element={<SecurityCenterPage />} />
          <Route path="security-center/google" element={<GoogleVerificationPage />} />
          <Route path="security-center/change-password" element={<ChangePasswordPage />} />
          <Route path="security-center/fund-password" element={<FundPasswordPage />} />
          <Route path="authenticate" element={<AuthenticatePage />} />
          <Route path="invite" element={<InviteFriendsPage />} />
          <Route path="platform-introduction" element={<PlatformIntroductionPage />} />
          <Route path="help-center" element={<HelpCenterPage />} />
          <Route path="withdraw" element={<WithdrawPage />} />
          <Route path="recharge" element={<RechargePage />} />
          <Route path="exchange" element={<ExchangePage />} />
          <Route path="withdraw/history" element={<WithdrawalHistoryPage />} />
          <Route path="withdraw/history/:id" element={<WithdrawalDetailPage />} />
          <Route path="transfer" element={<TransferPage />} />
        </Route>
      </Route>

      {/* Unknown routes fall back to home (which itself requires auth) */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
