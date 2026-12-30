import { useEffect } from "react";
import { GlobalHeader } from "@/components/dashboard/GlobalHeader";
import { LeftSidebar } from "@/components/dashboard/LeftSidebar";
import { HeroSection } from "@/components/dashboard/HeroSection";
import { EligibilityOverview } from "@/components/dashboard/EligibilityOverview";
import { SimulatorGauge } from "@/components/dashboard/SimulatorGauge";
import { RequiredDocuments } from "@/components/dashboard/RequiredDocuments";
import { RecommendedSchemes } from "@/components/dashboard/RecommendedSchemes";
import { EligibilityDashboard } from "@/components/dashboard/EligibilityDashboard";
import { ClaimAssistance } from "@/components/dashboard/ClaimAssistance";
import { OptimizationDashboard } from "@/components/dashboard/OptimizationDashboard";
import { InsightsDashboard } from "@/components/dashboard/InsightsDashboard";
import { SchemeDetailsModal } from "@/components/dashboard/SchemeDetailsModal";
import { ProfileCompletionModal } from "@/components/dashboard/ProfileCompletionModal";
import { ApplyNowPage } from "@/components/dashboard/ApplyNowPage";
import { RTAPanel } from "@/components/dashboard/RTAPanel";
import { AllSchemesPanel } from "@/components/dashboard/AllSchemesPanel";
import { GovernmentServicesPanel } from "@/components/dashboard/GovernmentServicesPanel";
import { AadhaarDataVaultModal } from "@/components/dashboard/AadhaarDataVaultModal";
import {
  EligibilityOverviewSkeleton,
  RecommendedSchemesSkeleton,
  SimulatorGaugeSkeleton,
  RequiredDocumentsSkeleton,
  LoadingOverlay,
} from "@/components/dashboard/SkeletonLoader";
import { useBBN } from "@/context/BBNContext";

const Index = () => {
  const { activeTab, userProfile, runQuery, isApplying, closeSchemeDetails, isLoading, error } = useBBN();

  useEffect(() => {
    closeSchemeDetails();
    if (userProfile && activeTab !== "Dashboard" && activeTab !== "All Schemes" && activeTab !== "Karnataka Schemes" && activeTab !== "Tamil Nadu Schemes" && activeTab !== "Government Services" && activeTab !== "Jammu and Kashmir Services" && activeTab !== "Gujarat Services" && activeTab !== "Rajasthan Services" && activeTab !== "Bihar Services" && activeTab !== "Haryana Services") {
      runQuery(`Show me details for ${activeTab}`);
    }
  }, [activeTab, userProfile]);

  const renderDashboardLayout = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        {isLoading ? <EligibilityOverviewSkeleton /> : <EligibilityOverview />}
        {isLoading ? <RecommendedSchemesSkeleton /> : <RecommendedSchemes />}
      </div>

      <aside className="space-y-6">
        {isLoading ? <SimulatorGaugeSkeleton /> : <SimulatorGauge />}
        <RTAPanel />
        {isLoading ? <RequiredDocumentsSkeleton /> : <RequiredDocuments />}
      </aside>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "Eligibility":
        return <EligibilityDashboard />;
      case "Claim Assistance":
        return <ClaimAssistance />;
      case "Optimization":
        return <OptimizationDashboard />;
      case "Insights":
        return <InsightsDashboard />;
      case "All Schemes":
        return (
          <div className="max-w-5xl">
            <AllSchemesPanel />
          </div>
        );
      case "Karnataka Schemes":
        return <div className="max-w-5xl"><AllSchemesPanel stateFilter="Karnataka" /></div>;
      case "Tamil Nadu Schemes":
        return <div className="max-w-5xl"><AllSchemesPanel stateFilter="Tamil Nadu" /></div>;
      case "Government Services":
        return <GovernmentServicesPanel key="government-services" />;
      case "Jammu and Kashmir Services":
        return <GovernmentServicesPanel key="jammu-and-kashmir-services" initialState="Jammu and Kashmir" />;
      case "Gujarat Services":
        return <GovernmentServicesPanel key="gujarat-services" initialState="Gujarat" />;
      case "Rajasthan Services":
        return <GovernmentServicesPanel key="rajasthan-services" initialState="Rajasthan" />;
      case "Bihar Services":
        return <GovernmentServicesPanel key="bihar-services" initialState="Bihar" />;
      case "Haryana Services":
        return <GovernmentServicesPanel key="haryana-services" initialState="Haryana" />;
      default:
        return renderDashboardLayout();
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden font-sans">
      <GlobalHeader />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <LeftSidebar />

        <main className="flex-1 min-h-0 p-6 overflow-y-auto hide-scrollbar">
          {error && <div role="alert" className="mb-4 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">{error}</div>}
          {activeTab !== "Eligibility" && activeTab !== "Claim Assistance" && activeTab !== "Insights" && activeTab !== "All Schemes" && activeTab !== "Karnataka Schemes" && activeTab !== "Tamil Nadu Schemes" && activeTab !== "Government Services" && activeTab !== "Jammu and Kashmir Services" && activeTab !== "Gujarat Services" && activeTab !== "Rajasthan Services" && activeTab !== "Bihar Services" && activeTab !== "Haryana Services" && (
            <HeroSection showSearch={activeTab !== "Optimization"} />
          )}
          {renderContent()}
        </main>
      </div>

      {/* Full-page loading overlay for Aadhaar / profile lookups */}
      {isLoading && !userProfile && (
        <LoadingOverlay message="Looking up your profile…" />
      )}

      <SchemeDetailsModal />
      <ProfileCompletionModal />
      <AadhaarDataVaultModal />
      {isApplying && <ApplyNowPage />}
    </div>
  );
};

export default Index;
