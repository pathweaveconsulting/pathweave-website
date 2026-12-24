(() => {
  const offers = {
    "growth-readiness": "Growth Readiness Assessment (paid, fixed fee)",
    "approvals-roadmap": "Approvals Roadmap",
    "fractional-hr": "Fractional HR Leadership",
    "hr-consulting-smes": "HR Consulting for SMEs",
    "hr-outsourcing": "HR Outsourcing",
    "leadership-review": "Leadership or Board Review",
    "bhopal": "Plant Profit Improvement in Bhopal",
    "businessos": "BusinessOS (sales, distribution, CRM and data)",
    "capacity-outsourcing-review": "Capacity and Outsourcing Review",
    "commercial-excellence": "Commercial Excellence (pricing, discounts and margin)",
    "crm-revenue-operations": "CRM, Sales Operations and RevOps",
    "distributor-health-review": "Distributor Health Review",
    "energy-utilities-audit": "Energy and Utilities Cost Review",
    "group-transfer-pricing-review": "Inter-Plant Transfer Pricing and Margin Review",
    "growth-priorities-plan": "Growth Priorities Plan",
    "gtm-channel-execution": "Route to Market and Channel Execution",
    "hr-health-check": "HR Health Check",
    "hr-policies-handbook": "HR Policies and Employee Handbook",
    "hyderabad": "Plant Profit Improvement in Hyderabad",
    "implementation-support": "Plant Implementation Support",
    "incentive-eligibility-check": "Incentive Eligibility Check",
    "incentives-recoveries-review": "Industrial Incentives and Recoveries Review",
    "indirect-spend-freight-review": "Indirect Spend and Freight Review",
    "indore": "Plant Profit Improvement in Indore",
    "inventory-working-capital-scan": "Inventory and Working Capital Scan",
    "maintenance-spares-oee": "Maintenance, Spares and OEE Review",
    "manpower-productivity-study": "Manpower Productivity Study",
    "manufacturing-advisory": "Plant Profit for Manufacturers",
    "material-cost-leakage-scan": "Material Cost Leakage Scan",
    "nagpur": "Plant Profit Improvement in Nagpur",
    "new-hire-onboarding": "New-Hire Onboarding Programme",
    "peopleos": "PeopleOS (HR, payroll and compliance)",
    "plant-mis-production-dashboard": "Plant MIS and Daily Production Dashboard",
    "plant-profit-diagnostic": "Plant Profit Diagnostic",
    "price-recovery-product-margin-review": "Price Recovery and Product Margin Review",
    "production-planning-delivery": "Production Planning and On-Time Delivery Review",
    "purchase-price-health-check": "Purchase Price Health Check",
    "rejection-quality-cost-sprint": "Rejection and Quality Cost Review",
    "sales-commercial-excellence": "Sales Excellence",
    "sales-crm-health-check": "Sales and CRM Health Check",
    "sales-forecasting-pipeline-governance": "Sales Forecasting and Pipeline Review",
    "sales-team-capability": "Sales Team Capability Programme",
    "sales-transformation": "Sales Transformation",
    "scrap-yield-recovery": "Scrap and Yield Recovery Review",
    "sops-standard-work-training": "Shopfloor SOPs, Standard Work and Training Manuals",
    "statutory-compliance-audit": "Statutory Compliance Audit",
    "supervisor-manager-training": "Supervisor and First-Time Manager Training",
  };

  const slug = new URLSearchParams(window.location.search).get('offer');
  if (!Object.prototype.hasOwnProperty.call(offers, slug)) return;

  const offer = offers[slug];
  const status = document.getElementById('offer-status');
  status.hidden = false;
  status.textContent = 'You are asking about: ' + offer;

  for (const link of document.querySelectorAll('main a.contact-card[href]')) {
    const url = new URL(link.href);
    if (url.protocol === 'mailto:') {
      url.searchParams.set('subject', 'Enquiry: ' + offer);
      link.href = url.toString().replace(/\+/g, '%20');
    } else if (url.hostname === 'wa.me') {
      url.searchParams.set('text', 'Hi PathWeave, I would like to discuss ' + offer + '.');
      link.href = url.toString();
    }
  }
})();
