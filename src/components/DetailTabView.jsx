import React from 'react';
import { 
    AnnualGoalCard, ProductionCard, DeliveryCard, ArchiveCard,
    LineProgressCard, FinalAssemblyCard, StepAssemblyCard,
    AnnualViewMock, MonthlyViewMock, AircraftViewMock, // 将要创建的模拟视图
    AnnualGoalLLMSummary, ProductionPlanLLMSummary, DeliveryPlanLLMSummary, FinalAssemblyLLMSummary, // 引入LLM总结视图
    SupplierCapacityCard, SupplierDeliveryCard, SupplierCompletenessCard,
    SupplierCapacityLLMSummary, SupplierDeliveryLLMSummary, SupplierCompletenessLLMSummary,
    SupplierRetentionEfficiencyCard, SupplierQualityOverviewCard, SupplierFrrAchievementCard,
    SupplierRetentionEfficiencyLLMSummary, SupplierQualityOverviewLLMSummary, SupplierFrrAchievementLLMSummary,
    SupplierCrReportCard, SupplierQualityPerformanceCard, SupplierCorrectiveActionCard,
    SupplierCrReportLLMSummary, SupplierQualityPerformanceLLMSummary, SupplierCorrectiveActionLLMSummary
} from './StaticBizCards';

// 映射卡片类型到其对应的Tab内容组件
// 我们将客户订好的详细视图，放在最合适的Tab下
const tabContentMap = {
  annual_goal: {
    '年度情况': AnnualGoalCard,
    '月度计划与情况': MonthlyViewMock,
    '架次情况': AircraftViewMock,
    'AI总结': AnnualGoalLLMSummary,
  },
  production_plan: {
    '年度情况': AnnualViewMock,
    '月度计划与情况': ProductionCard,
    '架次情况': AircraftViewMock,
    'AI总结': ProductionPlanLLMSummary,
  },
  delivery_plan: {
    '年度情况': AnnualViewMock,
    '月度计划与情况': MonthlyViewMock,
    '架次情况': DeliveryCard, // 此卡片按对象维度划分，最接近明细维度
    'AI总结': DeliveryPlanLLMSummary,
  },
  archive_plan: {
    '年度情况': AnnualViewMock,
    '月度计划与情况': ArchiveCard, // 此卡片本身是月度数据
    '架次情况': AircraftViewMock,
  },
  line_progress: {
    '年度情况': AnnualViewMock,
    '月度计划与情况': LineProgressCard,
    '架次情况': AircraftViewMock,
  },
  final_assembly: {
    'AI总结': FinalAssemblyLLMSummary,
    '年度情况': FinalAssemblyCard,
  },
  supplier_capacity_overview: {
    'AI总结': SupplierCapacityLLMSummary,
    '年度情况': SupplierCapacityCard,
  },
  supplier_delivery_panorama: {
    'AI总结': SupplierDeliveryLLMSummary,
    '年度情况': SupplierDeliveryCard,
  },
  supplier_completeness_analysis: {
    'AI总结': SupplierCompletenessLLMSummary,
    '年度情况': SupplierCompletenessCard,
  },
  supplier_retention_efficiency: {
    'AI总结': SupplierRetentionEfficiencyLLMSummary,
    '年度情况': SupplierRetentionEfficiencyCard,
  },
  supplier_quality_overview: {
    'AI总结': SupplierQualityOverviewLLMSummary,
    '年度情况': SupplierQualityOverviewCard,
  },
  supplier_frr_achievement: {
    'AI总结': SupplierFrrAchievementLLMSummary,
    '年度情况': SupplierFrrAchievementCard,
  },
  supplier_cr_report: {
    'AI总结': SupplierCrReportLLMSummary,
    '年度情况': SupplierCrReportCard,
  },
  supplier_quality_performance: {
    'AI总结': SupplierQualityPerformanceLLMSummary,
    '年度情况': SupplierQualityPerformanceCard,
  },
  supplier_corrective_action: {
    'AI总结': SupplierCorrectiveActionLLMSummary,
    '年度情况': SupplierCorrectiveActionCard,
  },
  step_assembly: {
    '年度情况': AnnualViewMock,
    '月度计划与情况': StepAssemblyCard,
    '架次情况': AircraftViewMock,
  },
  default: { // 兜底配置
    '年度情况': () => <AnnualViewMock title="年度情况 (默认视图)" />,
    '月度计划与情况': () => <MonthlyViewMock title="月度计划 (默认视图)" />,
    '架次情况': () => <AircraftViewMock title="架次情况 (默认视图)" />,
  }
};


const DetailTabView = ({ cardType }) => {
  const contentConfig = tabContentMap[cardType] || tabContentMap.default;
  
  // 定义内容的渲染顺序
  const contentOrder = ['AI总结', '年度情况', '月度计划与情况', '架次情况'];

  // 为数据表格部分添加统一标题的组件
  const SectionWrapper = ({ title, children }) => (
    <div>
      <h3 className="text-base font-bold text-slate-300 mb-4 border-b border-slate-700/50 pb-3">{title}</h3>
      {children}
    </div>
  );

  return (
    <div className="space-y-10">
      {contentOrder.map(sectionName => {
        const ContentComponent = contentConfig[sectionName];
        if (!ContentComponent) return null;
        
        // “AI总结”组件自带布局和标题，直接渲染
        if (sectionName === 'AI总结') {
          return <ContentComponent key={sectionName} />;
        }
        
        // 其他部分（数据表格）用 SectionWrapper 包裹来添加标题
        return (
          <SectionWrapper key={sectionName} title={sectionName}>
            <ContentComponent />
          </SectionWrapper>
        );
      })}
    </div>
  );
};

export default DetailTabView;
