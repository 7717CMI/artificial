'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface PropositionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Proposition({ title, isOpen, onToggle, children }: PropositionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

// ─── Shared styles ───────────────────────────────────────────────────────────

const thBase = 'border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black'
const tdBase = 'border border-gray-300 px-3 py-2 text-sm text-black'

// ─── Demo Data ───────────────────────────────────────────────────────────────

interface CustomerRecord {
  // Customer Information (6)
  customerName: string
  companyName: string
  customerType: string
  primaryFocus: string
  aiStatus: string
  otherInsights: string
  // Contact Details (8)
  contactPerson: string
  designation: string
  department: string
  email: string
  phone: string
  linkedin: string
  website: string
  location: string
  // Technology Drivers & Risk Drivers (3) – Prop 2+
  primaryDrivers: string
  painPoints: string
  recentTriggers: string
  // Buying Center & Purchasing Behaviour (3) – Prop 3
  decisionMakers: string
  procurementMethod: string
  budgetSalesCycle: string
  // Service Requirements (3) – Prop 3
  serviceType: string
  contractDuration: string
  toolingExpectations: string
  // CMI Insights (2) – Prop 3
  benchmarkingSummary: string
  additionalNotes: string
}

const demoData: CustomerRecord[] = [
  {
    customerName: 'Tesla Gigafactory',
    companyName: 'Tesla Inc.',
    customerType: 'Manufacturing',
    primaryFocus: 'Industrial Robot',
    aiStatus: 'Deployed at scale',
    otherInsights: 'Fleet of 600+ robots across 3 Gigafactories; multi-site rollout planned for Berlin & Mexico; heavy interoperability needs with existing MES systems',
    contactPerson: 'Marcus Chen',
    designation: 'VP Manufacturing Engineering',
    department: 'Plant Engineering',
    email: 'm.chen@tesla.com',
    phone: '+1 510 555 0142',
    linkedin: 'linkedin.com/in/marcuschen-tesla',
    website: 'www.tesla.com',
    location: 'Fremont, CA, USA',
    primaryDrivers: 'Productivity Improvement',
    painPoints: 'Integration Complexity',
    recentTriggers: 'New Facility Expansion (Gigafactory Mexico)',
    decisionMakers: 'COO, Head of Automation',
    procurementMethod: 'Capex Purchase',
    budgetSalesCycle: '$50M+ / 12-18 months',
    serviceType: 'System Integration, Deployment',
    contractDuration: 'Multi-Year',
    toolingExpectations: 'Computer Vision, Safety Systems',
    benchmarkingSummary: 'Top-tier strategic account; industry leader in EV manufacturing automation',
    additionalNotes: 'Strong preference for vertically-integrated solutions; evaluating humanoid robots for sub-assembly tasks by 2027',
  },
  {
    customerName: 'Amazon Robotics Fulfillment',
    companyName: 'Amazon Inc.',
    customerType: 'Warehousing & Logistics',
    primaryFocus: 'AMR',
    aiStatus: 'Deployed at scale',
    otherInsights: 'Operating 750,000+ robots globally; fleet expansion of 200K units planned; strong focus on interoperability with Kiva/Proteus/Sparrow systems',
    contactPerson: 'Sarah Mitchell',
    designation: 'Director of Robotics Operations',
    department: 'Operations / Automation',
    email: 's.mitchell@amazon.com',
    phone: '+1 206 555 0198',
    linkedin: 'linkedin.com/in/sarahmitchell-amzn',
    website: 'www.aboutamazon.com',
    location: 'Seattle, WA, USA',
    primaryDrivers: 'Labor Shortage, Cost Optimization',
    painPoints: 'Reliability Issues, Downtime',
    recentTriggers: 'Wage Inflation, New Facility Expansion',
    decisionMakers: 'Head of Operations, CIO',
    procurementMethod: 'Capex Purchase / In-house R&D',
    budgetSalesCycle: '$200M+ / 6-12 months',
    serviceType: 'Deployment, System Integration',
    contractDuration: 'Multi-Year',
    toolingExpectations: 'SLAM, Computer Vision',
    benchmarkingSummary: 'Largest AMR fleet globally; defines industry benchmarks for warehouse automation',
    additionalNotes: 'Acquired Kiva Systems; developing proprietary Proteus AMR; open to 3rd-party cobots for niche tasks',
  },
  {
    customerName: 'BMW Group - Spartanburg Plant',
    companyName: 'BMW AG',
    customerType: 'Manufacturing',
    primaryFocus: 'Collaborative Robot (Cobot)',
    aiStatus: 'In Production',
    otherInsights: 'Deploying cobots for body-in-white assembly; planning multi-site rollout to Munich & Dingolfing plants; regulatory compliance with EU Machinery Directive',
    contactPerson: 'Dr. Klaus Weber',
    designation: 'Head of Production Innovation',
    department: 'Innovation',
    email: 'k.weber@bmw.de',
    phone: '+49 89 555 0234',
    linkedin: 'linkedin.com/in/klausweber-bmw',
    website: 'www.bmwgroup.com',
    location: 'Spartanburg, SC, USA',
    primaryDrivers: 'Safety Enhancement, Productivity Improvement',
    painPoints: 'Integration Complexity, Regulatory Constraints',
    recentTriggers: 'Automation Mandate (Neue Klasse platform launch)',
    decisionMakers: 'Plant Head, Head of Automation',
    procurementMethod: 'Leasing',
    budgetSalesCycle: '$15M-25M / 9-12 months',
    serviceType: 'Site Assessment, Deployment',
    contractDuration: 'Multi-Year',
    toolingExpectations: 'Safety Systems, Computer Vision',
    benchmarkingSummary: 'Premium OEM with strong automation heritage; cobot adoption accelerating for flexible assembly',
    additionalNotes: 'Evaluating NVIDIA Isaac Sim for digital twin-based robot programming; partnership with KUKA for heavy-payload tasks',
  },
  {
    customerName: 'DHL Smart Warehouse',
    companyName: 'DHL Supply Chain',
    customerType: 'Warehousing & Logistics',
    primaryFocus: 'AMR',
    aiStatus: 'Pilot Stage',
    otherInsights: 'Piloting Locus Robotics AMRs at 3 EU warehouses; fleet size target of 5,000 units by 2028; interoperability with WMS (Blue Yonder) critical',
    contactPerson: 'Anna Bergmann',
    designation: 'Global Head of Innovation',
    department: 'Operations / Innovation',
    email: 'a.bergmann@dhl.com',
    phone: '+49 228 555 0312',
    linkedin: 'linkedin.com/in/annabergmann-dhl',
    website: 'www.dhl.com',
    location: 'Bonn, Germany',
    primaryDrivers: 'Labor Shortage, Cost Optimization',
    painPoints: 'Downtime, Integration Complexity',
    recentTriggers: 'Wage Inflation, New Facility Expansion (Singapore hub)',
    decisionMakers: 'COO, Head of Operations',
    procurementMethod: 'Robotics-as-a-Service (RaaS)',
    budgetSalesCycle: '$8M-15M / 6-9 months',
    serviceType: 'Site Assessment, Deployment, System Integration',
    contractDuration: 'Yearly (with renewal option)',
    toolingExpectations: 'SLAM, Computer Vision',
    benchmarkingSummary: 'Early-stage AMR adopter; high potential for multi-site scale-up across 220+ warehouses globally',
    additionalNotes: 'Preference for RaaS model to reduce capex; evaluating Fetch Robotics and 6 River Systems in parallel',
  },
  {
    customerName: 'Siemens Smart Factory',
    companyName: 'Siemens AG',
    customerType: 'Manufacturing',
    primaryFocus: 'Industrial Robot',
    aiStatus: 'Deployed at scale',
    otherInsights: 'Fully lights-out factory in Amberg; 75% automation rate; digital twin integration with Siemens Xcelerator; scaling AI-driven quality inspection',
    contactPerson: 'Thomas Hoffmann',
    designation: 'VP Digital Industries',
    department: 'Automation / IT',
    email: 't.hoffmann@siemens.com',
    phone: '+49 911 555 0456',
    linkedin: 'linkedin.com/in/thomashoffmann-siemens',
    website: 'www.siemens.com',
    location: 'Amberg, Germany',
    primaryDrivers: 'Productivity Improvement, Cost Optimization',
    painPoints: 'Integration Complexity',
    recentTriggers: 'Automation Mandate (Industry 4.0 initiative)',
    decisionMakers: 'Head of Automation, CIO',
    procurementMethod: 'Capex Purchase',
    budgetSalesCycle: '$30M-50M / 12-18 months',
    serviceType: 'System Integration',
    contractDuration: 'Multi-Year',
    toolingExpectations: 'Computer Vision, Safety Systems, Digital Twins',
    benchmarkingSummary: 'Industry 4.0 pioneer; benchmark for lights-out manufacturing; strong digital twin capabilities',
    additionalNotes: 'Internal robotics R&D combined with KUKA partnership; exploring generative AI for adaptive robot control paths',
  },
  {
    customerName: 'Mayo Clinic - Surgical Robotics',
    companyName: 'Mayo Clinic',
    customerType: 'Healthcare',
    primaryFocus: 'Humanoid Robot',
    aiStatus: 'Pilot Stage',
    otherInsights: 'Piloting autonomous delivery robots for pharmacy & lab specimen transport; evaluating surgical assist cobots; strict FDA regulatory requirements',
    contactPerson: 'Dr. Emily Nakamura',
    designation: 'Chief Innovation Officer',
    department: 'Innovation',
    email: 'e.nakamura@mayo.edu',
    phone: '+1 507 555 0567',
    linkedin: 'linkedin.com/in/emilynakamura-mayo',
    website: 'www.mayoclinic.org',
    location: 'Rochester, MN, USA',
    primaryDrivers: 'Safety Enhancement, Productivity Improvement',
    painPoints: 'Regulatory Constraints, Reliability Issues',
    recentTriggers: 'Safety Compliance (FDA robotics guidelines 2025)',
    decisionMakers: 'COO, Head of Operations, CIO',
    procurementMethod: 'Leasing',
    budgetSalesCycle: '$5M-10M / 18-24 months',
    serviceType: 'Site Assessment, Deployment',
    contractDuration: 'Multi-Year',
    toolingExpectations: 'Computer Vision, Safety Systems',
    benchmarkingSummary: 'Leading U.S. hospital system; early healthcare robotics adopter; high regulatory bar creates competitive moat',
    additionalNotes: 'Requires FDA 510(k) clearance for clinical-adjacent robots; interested in Diligent Robotics Moxi platform for logistics tasks',
  },
  {
    customerName: 'Walmart Distribution Network',
    companyName: 'Walmart Inc.',
    customerType: 'Retail',
    primaryFocus: 'AMR',
    aiStatus: 'Validation',
    otherInsights: 'Validating Symbotic AI-powered sorting system across 42 distribution centers; fleet target of 10,000+ AMRs; multi-site rollout in phases',
    contactPerson: 'James Rodriguez',
    designation: 'SVP Supply Chain Technology',
    department: 'Operations / IT',
    email: 'j.rodriguez@walmart.com',
    phone: '+1 479 555 0678',
    linkedin: 'linkedin.com/in/jamesrodriguez-wmt',
    website: 'www.walmart.com',
    location: 'Bentonville, AR, USA',
    primaryDrivers: 'Cost Optimization, Labor Shortage',
    painPoints: 'Integration Complexity, Downtime',
    recentTriggers: 'New Facility Expansion, Automation Mandate',
    decisionMakers: 'COO, Head of Operations',
    procurementMethod: 'Capex Purchase / Joint Venture',
    budgetSalesCycle: '$100M+ / 12-24 months',
    serviceType: 'System Integration, Deployment',
    contractDuration: 'Multi-Year',
    toolingExpectations: 'SLAM, Computer Vision, Safety Systems',
    benchmarkingSummary: 'Largest retailer globally; $14B Symbotic partnership signals massive scale-up; benchmark for retail logistics automation',
    additionalNotes: 'Strategic partnership with Symbotic; also piloting Brain Corp autonomous floor cleaners in 1,800+ stores',
  },
  {
    customerName: 'Samsung Electronics - Hwaseong',
    companyName: 'Samsung Electronics Co.',
    customerType: 'Manufacturing',
    primaryFocus: 'Industrial Robot',
    aiStatus: 'Deployed at scale',
    otherInsights: 'Semiconductor fab automation with 500+ robots; cleanroom-grade cobots for chip handling; planning expansion to Taylor, TX fab facility',
    contactPerson: 'Dr. Ji-Hoon Park',
    designation: 'Executive VP Manufacturing',
    department: 'Plant Engineering',
    email: 'j.park@samsung.com',
    phone: '+82 31 555 0789',
    linkedin: 'linkedin.com/in/jihoonpark-samsung',
    website: 'www.samsung.com',
    location: 'Hwaseong, South Korea',
    primaryDrivers: 'Productivity Improvement, Safety Enhancement',
    painPoints: 'Reliability Issues, Integration Complexity',
    recentTriggers: 'New Facility Expansion (Taylor, TX fab)',
    decisionMakers: 'Plant Head, Head of Automation',
    procurementMethod: 'Capex Purchase',
    budgetSalesCycle: '$80M-120M / 12-18 months',
    serviceType: 'System Integration, Deployment',
    contractDuration: 'Multi-Year',
    toolingExpectations: 'Computer Vision, Safety Systems',
    benchmarkingSummary: 'Top-3 semiconductor manufacturer; cleanroom automation requirements create premium robotics demand',
    additionalNotes: 'Strong FANUC and Yaskawa relationships; exploring AI-driven defect inspection with in-house Deep Learning team',
  },
  {
    customerName: 'Marriott International',
    companyName: 'Marriott International Inc.',
    customerType: 'Hospitality',
    primaryFocus: 'Humanoid Robot',
    aiStatus: 'Pilot Stage',
    otherInsights: 'Piloting delivery robots at 12 properties in Asia-Pacific; evaluating humanoid concierge robots; guest experience & labor cost focus',
    contactPerson: 'Lisa Tanaka',
    designation: 'Global Director of Innovation',
    department: 'Innovation / Operations',
    email: 'l.tanaka@marriott.com',
    phone: '+1 301 555 0890',
    linkedin: 'linkedin.com/in/lisatanaka-marriott',
    website: 'www.marriott.com',
    location: 'Bethesda, MD, USA',
    primaryDrivers: 'Labor Shortage, Cost Optimization',
    painPoints: 'Reliability Issues, Guest Acceptance',
    recentTriggers: 'Wage Inflation, Post-pandemic labor shortages',
    decisionMakers: 'COO, Head of Operations',
    procurementMethod: 'Robotics-as-a-Service (RaaS)',
    budgetSalesCycle: '$2M-5M / 6-9 months',
    serviceType: 'Site Assessment, Deployment',
    contractDuration: 'Yearly',
    toolingExpectations: 'SLAM, Computer Vision',
    benchmarkingSummary: 'Largest hotel chain globally; early hospitality robotics adopter; scale potential across 8,500+ properties',
    additionalNotes: 'Using Bear Robotics Servi for F&B delivery; evaluating LG CLOi for lobby concierge at flagship properties',
  },
  {
    customerName: 'Pfizer - McPherson Plant',
    companyName: 'Pfizer Inc.',
    customerType: 'Manufacturing',
    primaryFocus: 'Collaborative Robot (Cobot)',
    aiStatus: 'In Production',
    otherInsights: 'Cobots deployed for vial inspection & packaging; GMP compliance critical; planning rollout to Puurs (Belgium) & Kalamazoo plants',
    contactPerson: 'Dr. Rachel Kim',
    designation: 'Head of Manufacturing Technology',
    department: 'Plant Engineering / Automation',
    email: 'r.kim@pfizer.com',
    phone: '+1 620 555 0901',
    linkedin: 'linkedin.com/in/rachelkim-pfizer',
    website: 'www.pfizer.com',
    location: 'McPherson, KS, USA',
    primaryDrivers: 'Safety Enhancement, Productivity Improvement',
    painPoints: 'Regulatory Constraints, Integration Complexity',
    recentTriggers: 'Safety Compliance (FDA cGMP updates), Capacity Expansion',
    decisionMakers: 'Plant Head, Head of Automation, Quality Head',
    procurementMethod: 'Leasing',
    budgetSalesCycle: '$10M-20M / 12-18 months',
    serviceType: 'Site Assessment, Deployment, System Integration',
    contractDuration: 'Multi-Year',
    toolingExpectations: 'Computer Vision, Safety Systems',
    benchmarkingSummary: 'Top-5 pharma company; cobot adoption driven by GMP & cleanroom requirements; high compliance bar',
    additionalNotes: 'Universal Robots UR10e deployed for palletizing; evaluating ABB GoFa for sterile fill-finish lines with ISO Class 5 cleanroom rating',
  },
]

// ─── Proposition 1: Customer Information + Contact Details ────────────────────

function Proposition1Table() {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={6} className="bg-[#F5D0B0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={8} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
          </tr>
          <tr>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[120px]`}>Customer Name</th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[130px]`}>Company Name</th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[180px]`}>
              <div>Customer Type of Business</div>
              <div className="font-normal text-[10px] text-gray-600">(Manufacturing / Warehousing & Logistics / Healthcare / Hospitality / Retail / ...)</div>
            </th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[170px]`}>
              <div>Primary Program Focus</div>
              <div className="font-normal text-[10px] text-gray-600">(AMR / Humanoid Robot / Collaborative Robot (Cobot) / Industrial Robot)</div>
            </th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[160px]`}>
              <div>AI / Autonomy Usage Status</div>
              <div className="font-normal text-[10px] text-gray-600">(Pilot Stage / In Production / Validation / Deployed at)</div>
            </th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[200px]`}>
              <div>Other Key Insights</div>
              <div className="font-normal text-[10px] text-gray-600">(Fleet Size Plans / Multi-site Rollout / Interoperability Needs / Regulatory Constraints / Safety)</div>
            </th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[120px]`}>Key Contact Person</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[120px]`}>Designation/Role</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[170px]`}>
              <div>Function / Department</div>
              <div className="font-normal text-[10px] text-gray-600">(Operations / Automation / Plant Engineering / Innovation / IT)</div>
            </th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[140px]`}>Email Address</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[140px]`}>Phone/WhatsApp Number</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[130px]`}>LinkedIn Profile</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[120px]`}>Website URL</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[110px]`}>Location</th>
          </tr>
        </thead>
        <tbody>
          {demoData.map((c, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className={tdBase}>{c.customerName}</td>
              <td className={tdBase}>{c.companyName}</td>
              <td className={tdBase}>{c.customerType}</td>
              <td className={tdBase}>{c.primaryFocus}</td>
              <td className={tdBase}>{c.aiStatus}</td>
              <td className={tdBase}>{c.otherInsights}</td>
              <td className={tdBase}>{c.contactPerson}</td>
              <td className={tdBase}>{c.designation}</td>
              <td className={tdBase}>{c.department}</td>
              <td className={`${tdBase} text-blue-600 hover:underline`}><a href={`mailto:${c.email}`}>{c.email}</a></td>
              <td className={tdBase}>{c.phone}</td>
              <td className={`${tdBase} text-blue-600 hover:underline`}><a href={`https://${c.linkedin}`} target="_blank" rel="noopener noreferrer">{c.linkedin}</a></td>
              <td className={`${tdBase} text-blue-600 hover:underline`}><a href={`https://${c.website}`} target="_blank" rel="noopener noreferrer">{c.website}</a></td>
              <td className={tdBase}>{c.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ─── Proposition 2: Prop 1 + Technology Drivers & Risk Drivers ────────────────

function Proposition2Table() {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={6} className="bg-[#F5D0B0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={8} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Technology Drivers & Risk Drivers
            </th>
          </tr>
          <tr>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[120px]`}>Customer Name</th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[130px]`}>Company Name</th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[180px]`}>
              <div>Customer Type of Business</div>
              <div className="font-normal text-[10px] text-gray-600">(Manufacturing / Warehousing & Logistics / Healthcare / Hospitality / Retail / ...)</div>
            </th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[170px]`}>
              <div>Primary Program Focus</div>
              <div className="font-normal text-[10px] text-gray-600">(AMR / Humanoid Robot / Collaborative Robot (Cobot) / Industrial Robot)</div>
            </th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[160px]`}>
              <div>AI / Autonomy Usage Status</div>
              <div className="font-normal text-[10px] text-gray-600">(Pilot Stage / In Production / Validation / Deployed at)</div>
            </th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[200px]`}>
              <div>Other Key Insights</div>
              <div className="font-normal text-[10px] text-gray-600">(Fleet Size Plans / Multi-site Rollout / Interoperability Needs / Regulatory Constraints / Safety)</div>
            </th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[120px]`}>Key Contact Person</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[120px]`}>Designation/Role</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[170px]`}>
              <div>Function / Department</div>
              <div className="font-normal text-[10px] text-gray-600">(Operations / Automation / Plant Engineering / Innovation / IT)</div>
            </th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[140px]`}>Email Address</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[140px]`}>Phone/WhatsApp Number</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[130px]`}>LinkedIn Profile</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[120px]`}>Website URL</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[110px]`}>Location</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[170px]`}>
              <div>Primary Drivers</div>
              <div className="font-normal text-[10px] text-gray-600">(Labor Shortage / Productivity Improvement / Cost Optimization / Safety Enhancement / ...)</div>
            </th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[160px]`}>
              <div>Pain Point Category</div>
              <div className="font-normal text-[10px] text-gray-600">(Integration Complexity / Reliability Issues / Downtime / ...)</div>
            </th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[180px]`}>
              <div>Recent Triggers / Events</div>
              <div className="font-normal text-[10px] text-gray-600">(New Facility Expansion / Wage Inflation / Automation Mandate / Safety ...)</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {demoData.map((c, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className={tdBase}>{c.customerName}</td>
              <td className={tdBase}>{c.companyName}</td>
              <td className={tdBase}>{c.customerType}</td>
              <td className={tdBase}>{c.primaryFocus}</td>
              <td className={tdBase}>{c.aiStatus}</td>
              <td className={tdBase}>{c.otherInsights}</td>
              <td className={tdBase}>{c.contactPerson}</td>
              <td className={tdBase}>{c.designation}</td>
              <td className={tdBase}>{c.department}</td>
              <td className={`${tdBase} text-blue-600 hover:underline`}><a href={`mailto:${c.email}`}>{c.email}</a></td>
              <td className={tdBase}>{c.phone}</td>
              <td className={`${tdBase} text-blue-600 hover:underline`}><a href={`https://${c.linkedin}`} target="_blank" rel="noopener noreferrer">{c.linkedin}</a></td>
              <td className={`${tdBase} text-blue-600 hover:underline`}><a href={`https://${c.website}`} target="_blank" rel="noopener noreferrer">{c.website}</a></td>
              <td className={tdBase}>{c.location}</td>
              <td className={tdBase}>{c.primaryDrivers}</td>
              <td className={tdBase}>{c.painPoints}</td>
              <td className={tdBase}>{c.recentTriggers}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ─── Proposition 3: Prop 2 + Buying Center + Service Requirements + CMI Insights

function Proposition3Table() {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th colSpan={6} className="bg-[#F5D0B0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Customer Information
            </th>
            <th colSpan={8} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Contact Details
            </th>
            <th colSpan={3} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Technology Drivers & Risk Drivers
            </th>
            <th colSpan={3} className="bg-[#A8D8A8] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Buying Center & Purchasing Behaviour
            </th>
            <th colSpan={3} className="bg-[#F5D0B0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              Service Requirements
            </th>
            <th colSpan={2} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black">
              CMI Insights
            </th>
          </tr>
          <tr>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[120px]`}>Customer Name</th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[130px]`}>Company Name</th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[180px]`}>
              <div>Customer Type of Business</div>
              <div className="font-normal text-[10px] text-gray-600">(Manufacturing / Warehousing & Logistics / Healthcare / Hospitality / Retail / ...)</div>
            </th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[170px]`}>
              <div>Primary Program Focus</div>
              <div className="font-normal text-[10px] text-gray-600">(AMR / Humanoid Robot / Collaborative Robot (Cobot) / Industrial Robot)</div>
            </th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[160px]`}>
              <div>AI / Autonomy Usage Status</div>
              <div className="font-normal text-[10px] text-gray-600">(Pilot Stage / In Production / Validation / Deployed at)</div>
            </th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[200px]`}>
              <div>Other Key Insights</div>
              <div className="font-normal text-[10px] text-gray-600">(Fleet Size Plans / Multi-site Rollout / Interoperability Needs / Regulatory Constraints / Safety)</div>
            </th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[120px]`}>Key Contact Person</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[120px]`}>Designation/Role</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[170px]`}>
              <div>Function / Department</div>
              <div className="font-normal text-[10px] text-gray-600">(Operations / Automation / Plant Engineering / Innovation / IT)</div>
            </th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[140px]`}>Email Address</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[140px]`}>Phone/WhatsApp Number</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[130px]`}>LinkedIn Profile</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[120px]`}>Website URL</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[110px]`}>Location</th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[170px]`}>
              <div>Primary Drivers</div>
              <div className="font-normal text-[10px] text-gray-600">(Labor Shortage / Productivity Improvement / Cost Optimization / Safety Enhancement / ...)</div>
            </th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[160px]`}>
              <div>Pain Point Category</div>
              <div className="font-normal text-[10px] text-gray-600">(Integration Complexity / Reliability Issues / Downtime / ...)</div>
            </th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[180px]`}>
              <div>Recent Triggers / Events</div>
              <div className="font-normal text-[10px] text-gray-600">(New Facility Expansion / Wage Inflation / Automation Mandate / Safety ...)</div>
            </th>
            <th className={`${thBase} bg-[#C8E6C8] min-w-[160px]`}>
              <div>Decision Makers</div>
              <div className="font-normal text-[10px] text-gray-600">(COO / Head of Operations / Plant Head / Head of Automation / CIO)</div>
            </th>
            <th className={`${thBase} bg-[#C8E6C8] min-w-[170px]`}>
              <div>Procurement Method</div>
              <div className="font-normal text-[10px] text-gray-600">(Capex Purchase / Leasing / Robotics-as-a-Service (RaaS) / ...)</div>
            </th>
            <th className={`${thBase} bg-[#C8E6C8] min-w-[150px]`}>Budget Levels & Sales Cycle Estimate</th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[180px]`}>
              <div>Service Type Required</div>
              <div className="font-normal text-[10px] text-gray-600">(Site Assessment / Deployment / System Integration / ...)</div>
            </th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[160px]`}>
              <div>Contract Duration Preference</div>
              <div className="font-normal text-[10px] text-gray-600">(Monthly / Yearly / Multi-Year)</div>
            </th>
            <th className={`${thBase} bg-[#FDE8D0] min-w-[170px]`}>
              <div>Tooling / Technology Expectations</div>
              <div className="font-normal text-[10px] text-gray-600">(SLAM / Computer Vision / Safety Systems)</div>
            </th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[160px]`}>
              <div>Customer Benchmarking Summary</div>
              <div className="font-normal text-[10px] text-gray-600">(Potential Customers)</div>
            </th>
            <th className={`${thBase} bg-[#B0E0E6] min-w-[160px]`}>Additional Comments/Notes By CMI team</th>
          </tr>
        </thead>
        <tbody>
          {demoData.map((c, i) => (
            <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className={tdBase}>{c.customerName}</td>
              <td className={tdBase}>{c.companyName}</td>
              <td className={tdBase}>{c.customerType}</td>
              <td className={tdBase}>{c.primaryFocus}</td>
              <td className={tdBase}>{c.aiStatus}</td>
              <td className={tdBase}>{c.otherInsights}</td>
              <td className={tdBase}>{c.contactPerson}</td>
              <td className={tdBase}>{c.designation}</td>
              <td className={tdBase}>{c.department}</td>
              <td className={`${tdBase} text-blue-600 hover:underline`}><a href={`mailto:${c.email}`}>{c.email}</a></td>
              <td className={tdBase}>{c.phone}</td>
              <td className={`${tdBase} text-blue-600 hover:underline`}><a href={`https://${c.linkedin}`} target="_blank" rel="noopener noreferrer">{c.linkedin}</a></td>
              <td className={`${tdBase} text-blue-600 hover:underline`}><a href={`https://${c.website}`} target="_blank" rel="noopener noreferrer">{c.website}</a></td>
              <td className={tdBase}>{c.location}</td>
              <td className={tdBase}>{c.primaryDrivers}</td>
              <td className={tdBase}>{c.painPoints}</td>
              <td className={tdBase}>{c.recentTriggers}</td>
              <td className={tdBase}>{c.decisionMakers}</td>
              <td className={tdBase}>{c.procurementMethod}</td>
              <td className={tdBase}>{c.budgetSalesCycle}</td>
              <td className={tdBase}>{c.serviceType}</td>
              <td className={tdBase}>{c.contractDuration}</td>
              <td className={tdBase}>{c.toolingExpectations}</td>
              <td className={tdBase}>{c.benchmarkingSummary}</td>
              <td className={tdBase}>{c.additionalNotes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openProposition, setOpenProposition] = useState<number | null>(1)

  const toggleProposition = (num: number) => {
    setOpenProposition(openProposition === num ? null : num)
  }

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Customer Intelligence Database</h2>

      <Proposition
        title="Proposition 1 - Basic"
        isOpen={openProposition === 1}
        onToggle={() => toggleProposition(1)}
      >
        <Proposition1Table />
      </Proposition>

      <Proposition
        title="Proposition 2 - Advanced"
        isOpen={openProposition === 2}
        onToggle={() => toggleProposition(2)}
      >
        <Proposition2Table />
      </Proposition>

      <Proposition
        title="Proposition 3 - Premium"
        isOpen={openProposition === 3}
        onToggle={() => toggleProposition(3)}
      >
        <Proposition3Table />
      </Proposition>
    </div>
  )
}
