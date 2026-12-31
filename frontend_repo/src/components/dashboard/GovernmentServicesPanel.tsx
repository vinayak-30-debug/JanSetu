import { useMemo, useState } from "react";
import { ArrowUpRight, BadgeCheck, Building2, FileSearch, MapPin, Search, X } from "lucide-react";
import { safeExternalUrl } from "@/lib/safeUrl";

const VERIFIED_ON = "7 Dec 2026";
type GovernmentService = {
  id: string;
  state?: string;
  name: string;
  department: string;
  category: string;
  aliases: string;
  summary: string;
  channelUrl?: string;
};

const TELANGANA_SERVICES: GovernmentService[] = [
  {
    id: "telangana-caste-certificate",
    name: "Caste Certificate",
    department: "Revenue Department, Telangana",
    category: "Identity & Certificates",
    aliases: "community certificate proof of caste",
    summary: "Apply for a caste certificate through Telangana’s MeeSeva services.",
  },
  {
    id: "telangana-income-certificate",
    name: "Income Certificate",
    department: "Revenue Department, Telangana",
    category: "Identity & Certificates",
    aliases: "proof of income income proof",
    summary: "Apply for an income certificate through Telangana’s MeeSeva services.",
  },
  {
    id: "telangana-residence-certificate",
    name: "Residence Certificate",
    department: "Revenue Department, Telangana",
    category: "Identity & Certificates",
    aliases: "domicile certificate proof of address address proof",
    summary: "Find the official route for a Telangana residence certificate.",
  },
  {
    id: "telangana-birth-certificate",
    name: "Birth Certificate",
    department: "Public Utility Services, Telangana",
    category: "Civil Registration",
    aliases: "birth registration child birth document",
    summary: "Get the official application form for a birth certificate.",
    channelUrl: "https://ts.meeseva.telangana.gov.in/meeseva/downloadzip.htm?filename=CDMAAPPLICATIONFORBIRTHCERTIFICATE.pdf",
  },
  {
    id: "telangana-land-records",
    name: "Record of Rights (ROR)",
    department: "Revenue Department, Telangana",
    category: "Land & Housing",
    aliases: "land records pahani property record",
    summary: "Open Telangana’s official state services listing for Record of Rights.",
  },
  {
    id: "telangana-death-certificate",
    name: "Death Certificate",
    department: "Municipal Administration & Urban Development, Telangana",
    category: "Civil Registration",
    aliases: "death registration certificate deceased",
    summary: "Find the official route to register a death and request its certificate.",
  },
  {
    id: "telangana-driving-licence",
    name: "Driving Licence",
    department: "Transport Department, Telangana",
    category: "Transport",
    aliases: "learner license renewal duplicate address change",
    summary: "View Telangana Transport Department guidance for learner and driving licences.",
    channelUrl: "https://www.transport.telangana.gov.in/html/driving-licence.html",
  },
  {
    id: "telangana-building-permit",
    name: "Building or Development Permit",
    department: "Municipal Administration & Urban Development, Telangana",
    category: "Local & Municipal Services",
    aliases: "building permission construction house plan approval",
    summary: "Find the state listed application channel for building and development permission.",
  },
  {
    id: "telangana-school-registration",
    name: "School Registration",
    department: "School Education Department, Telangana",
    category: "Education",
    aliases: "register a school school recognition education institution",
    summary: "Open the state listed service for school registration and related approvals.",
  },
  {
    id: "telangana-motor-transport-worker-registration",
    name: "Motor Transport Worker Registration",
    department: "Labour Department, Telangana",
    category: "Business & Employment",
    aliases: "labour registration transport worker license",
    summary: "Find registration and licensing information for motor transport workers.",
  },
  {
    id: "telangana-public-utility-forms",
    name: "Public Utility Application Forms",
    department: "Government of Telangana",
    category: "Utilities",
    aliases: "forms applications government certificates",
    summary: "Browse official public utility forms published by the Telangana government.",
    channelUrl: "https://www.telangana.gov.in/services/public-utility-forms/",
  },
];

const ANDHRA_PRADESH_SERVICES: GovernmentService[] = [
  {
    id: "andhra-income-certificate", state: "Andhra Pradesh",
    name: "Income Certificate", department: "Revenue Department, Andhra Pradesh",
    category: "Identity & Certificates", aliases: "income proof annual income certificate",
    summary: "Apply for an income certificate through Andhra Pradesh MeeSeva.",
  },
  {
    id: "andhra-integrated-certificate", state: "Andhra Pradesh",
    name: "Integrated Certificate (Caste, Nativity & Date of Birth)", department: "Revenue Department, Andhra Pradesh",
    category: "Identity & Certificates", aliases: "caste community nativity domicile date of birth certificate",
    summary: "Request an integrated certificate through the state’s MeeSeva service channel.",
  },
  {
    id: "andhra-family-member-certificate", state: "Andhra Pradesh",
    name: "Family Member Certificate", department: "Revenue Department, Andhra Pradesh",
    category: "Identity & Certificates", aliases: "family certificate legal heir family members",
    summary: "Find the Revenue Department’s MeeSeva service for a family member certificate.",
  },
  {
    id: "andhra-birth-certificate", state: "Andhra Pradesh",
    name: "Birth Certificate", department: "Municipal Administration, Andhra Pradesh",
    category: "Civil Registration", aliases: "birth registration child certificate",
    summary: "Request a birth certificate through the relevant local body or MeeSeva channel.",
    channelUrl: "https://cdma.ap.gov.in/services/online-services/",
  },
  {
    id: "andhra-death-certificate", state: "Andhra Pradesh",
    name: "Death Certificate", department: "Municipal Administration, Andhra Pradesh",
    category: "Civil Registration", aliases: "death registration deceased certificate",
    summary: "Request a death certificate through the relevant local body or MeeSeva channel.",
    channelUrl: "https://cdma.ap.gov.in/services/online-services/",
  },
  {
    id: "andhra-ration-card", state: "Andhra Pradesh",
    name: "Ration Card Services", department: "Civil Supplies Department, Andhra Pradesh",
    category: "Health & Social Services", aliases: "new ration card add member corrections household card",
    summary: "Access listed services for ration card issue, corrections, and household changes.",
  },
  {
    id: "andhra-land-records", state: "Andhra Pradesh",
    name: "Land Records (MeeBhoomi)", department: "Revenue Department, Andhra Pradesh",
    category: "Land & Housing", aliases: "adangal 1b pahani land ownership survey records",
    summary: "View Andhra Pradesh land records and related Revenue services.",
    channelUrl: "https://meebhoomi.ap.gov.in/",
  },
  {
    id: "andhra-municipal-services", state: "Andhra Pradesh",
    name: "Municipal Services", department: "Commissioner & Director of Municipal Administration, Andhra Pradesh",
    category: "Local & Municipal Services", aliases: "property tax water charges trade license building permission marriage registration",
    summary: "Browse municipal services including property tax, water charges, trade licences, and registrations.",
    channelUrl: "https://cdma.ap.gov.in/services/online-services/",
  },
];

const DELHI_SERVICES: GovernmentService[] = [
  {
    id: "delhi-caste-certificate", state: "Delhi",
    name: "Caste Certificate", department: "Department of Revenue, Delhi",
    category: "Identity & Certificates", aliases: "sc st obc caste community certificate",
    summary: "Apply for a caste certificate through Delhi e-District.",
    channelUrl: "https://edistrict.delhi.gov.in/",
  },
  {
    id: "delhi-income-certificate", state: "Delhi",
    name: "Income and EWS Certificate", department: "Department of Revenue, Delhi",
    category: "Identity & Certificates", aliases: "income proof economically weaker section assets certificate",
    summary: "Apply for an income or Economically Weaker Section certificate through Delhi e-District.",
    channelUrl: "https://revenue.delhi.gov.in/revenue/apply-online-certificates-1",
  },
  {
    id: "delhi-domicile-certificate", state: "Delhi",
    name: "Domicile / Residence Certificate", department: "Department of Revenue, Delhi",
    category: "Identity & Certificates", aliases: "residence proof nativity address certificate",
    summary: "Find the Delhi Revenue Department route for a domicile certificate.",
    channelUrl: "https://edistrict.delhi.gov.in/",
  },
  {
    id: "delhi-birth-death-registration", state: "Delhi",
    name: "Birth and Death Registration", department: "Municipal Corporation of Delhi",
    category: "Civil Registration", aliases: "birth certificate death certificate register birth death",
    summary: "Access MCD registration and certificate services for births and deaths.",
    channelUrl: "https://mcdonline.nic.in/portal/mService",
  },
  {
    id: "delhi-marriage-registration", state: "Delhi",
    name: "Marriage Registration Certificate", department: "Department of Revenue, Delhi",
    category: "Civil Registration", aliases: "register marriage marriage certificate",
    summary: "Apply for a marriage registration certificate through Delhi e-District.",
    channelUrl: "https://edistrict.delhi.gov.in/",
  },
  {
    id: "delhi-ration-card", state: "Delhi",
    name: "Ration Card Services", department: "Department of Food, Supplies and Consumer Affairs, Delhi",
    category: "Health & Social Services", aliases: "food security card new ration card add member change address e ration card",
    summary: "Find Delhi ration card application, update, and e-Ration Card services.",
    channelUrl: "https://nfs.delhi.gov.in/",
  },
  {
    id: "delhi-property-tax-mutation", state: "Delhi",
    name: "Property Tax and Mutation", department: "Municipal Corporation of Delhi",
    category: "Land & Housing", aliases: "house tax property tax pay tax change name property records",
    summary: "Access MCD property tax payment and mutation or change-of-name services.",
    channelUrl: "https://mcdonline.nic.in/portal/mService",
  },
  {
    id: "delhi-driving-licence", state: "Delhi",
    name: "Driving Licence Services", department: "Transport Department, Delhi",
    category: "Transport", aliases: "learner license renewal duplicate change address driving permit",
    summary: "Apply for or manage a learner or driving licence using Delhi’s official transport route.",
    channelUrl: "https://transport.delhi.gov.in/our-services/driving-license",
  },
];

const MADHYA_PRADESH_SERVICES: GovernmentService[] = [
  {
    id: "mp-certificates", state: "Madhya Pradesh",
    name: "Certificates and Citizen Services", department: "Public Service Management Department, Madhya Pradesh",
    category: "Identity & Certificates", aliases: "caste income residence domicile certificate lok seva e district",
    summary: "Browse Madhya Pradesh e-Services, including citizen certificates and other department services.",
    channelUrl: "https://services.mp.gov.in/eservice/eServices",
  },
  {
    id: "mp-residence-certificate", state: "Madhya Pradesh",
    name: "Residence Certificate", department: "Public Service Management Department, Madhya Pradesh",
    category: "Identity & Certificates", aliases: "domicile local resident address proof niwas praman patra",
    summary: "Find the state e-District route for a Madhya Pradesh residence certificate.",
    channelUrl: "https://mpedistrict.gov.in/MPL/Home.aspx",
  },
  {
    id: "mp-birth-death-certificates", state: "Madhya Pradesh",
    name: "Birth and Death Certificates", department: "Urban Development & Housing Department, Madhya Pradesh",
    category: "Civil Registration", aliases: "birth registration death registration janam mrityu certificate",
    summary: "Apply for urban local body birth or death registration and certificate services online.",
    channelUrl: "https://www.mpenagarpalika.gov.in/",
  },
  {
    id: "mp-marriage-registration", state: "Madhya Pradesh",
    name: "Marriage Registration", department: "Urban Development & Housing Department, Madhya Pradesh",
    category: "Civil Registration", aliases: "marriage certificate vivah registration",
    summary: "Access marriage registration services through the Madhya Pradesh municipal services portal.",
    channelUrl: "https://www.mpenagarpalika.gov.in/",
  },
  {
    id: "mp-land-records", state: "Madhya Pradesh",
    name: "Land Records (MP Bhulekh)", department: "Commissioner, Land Records, Madhya Pradesh",
    category: "Land & Housing", aliases: "khasra khatauni b1 land map naksha mutation revenue records",
    summary: "Search Madhya Pradesh land records and request certified copies of Khasra, Khatauni, and maps.",
    channelUrl: "https://mpbhulekh.gov.in/",
  },
  {
    id: "mp-property-tax-municipal", state: "Madhya Pradesh",
    name: "Municipal Property Tax and Water Services", department: "Urban Development & Housing Department, Madhya Pradesh",
    category: "Utilities", aliases: "house tax property tax water bill water connection municipal payment",
    summary: "Find municipal property tax, water billing, and connection services for Madhya Pradesh urban local bodies.",
    channelUrl: "https://www.mpenagarpalika.gov.in/",
  },
  {
    id: "mp-driving-licence", state: "Madhya Pradesh",
    name: "Driving Licence Services", department: "Transport Department, Madhya Pradesh",
    category: "Transport", aliases: "learner license renewal duplicate address change vehicle transport",
    summary: "Apply for or manage a learner or driving licence through the official Parivahan service for Madhya Pradesh.",
    channelUrl: "https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do",
  },
  {
    id: "mp-public-grievance", state: "Madhya Pradesh",
    name: "Public Service Grievance and Complaint", department: "Public Service Management Department, Madhya Pradesh",
    category: "Local & Municipal Services", aliases: "complaint help grievance service delivery cm helpline lok seva",
    summary: "Register or follow up on a complaint about public services delivered by the Madhya Pradesh government.",
    channelUrl: "https://cmhelpline.mp.gov.in/",
  },
];

const GUJARAT_SERVICES: GovernmentService[] = [
  {
    id: "gujarat-income-certificate", state: "Gujarat",
    name: "Income Certificate", department: "Revenue Department, Gujarat",
    category: "Identity & Certificates", aliases: "proof of income income proof aay pramanpatra",
    summary: "Apply for an income certificate through Digital Gujarat citizen services.",
    channelUrl: "https://www.digitalgujarat.gov.in/Services/CitizenServices.aspx",
  },
  {
    id: "gujarat-domicile-certificate", state: "Gujarat",
    name: "Domicile Certificate (By Birth)", department: "Revenue Department, Gujarat",
    category: "Identity & Certificates", aliases: "residence certificate nativity address proof mukam pramanpatra",
    summary: "Apply for a domicile certificate by birth through Digital Gujarat.",
    channelUrl: "https://www.digitalgujarat.gov.in/Services/CitizenServices.aspx",
  },
  {
    id: "gujarat-caste-certificate", state: "Gujarat",
    name: "Caste Certificate", department: "Revenue Department, Gujarat",
    category: "Identity & Certificates", aliases: "community certificate sc st obc caste proof jati pramanpatra",
    summary: "Find caste and community certificate services on the official Digital Gujarat portal.",
    channelUrl: "https://www.digitalgujarat.gov.in/",
  },
  {
    id: "gujarat-ews-certificate", state: "Gujarat",
    name: "Income and Assets Certificate (EWS)", department: "Digital Gujarat, Government of Gujarat",
    category: "Identity & Certificates", aliases: "economically weaker section ews income assets certificate",
    summary: "Apply for the Economically Weaker Sections income and assets certificate listed on Digital Gujarat.",
    channelUrl: "https://www.digitalgujarat.gov.in/Services/CitizenServices.aspx",
  },
  {
    id: "gujarat-birth-certificate", state: "Gujarat",
    name: "Birth Certificate", department: "Government of Gujarat",
    category: "Civil Registration", aliases: "birth registration child certificate janam pramanpatra",
    summary: "Request a birth certificate through Digital Gujarat’s Digital Seva Setu services.",
    channelUrl: "https://www.digitalgujarat.gov.in/Services/DSSServices.aspx",
  },
  {
    id: "gujarat-death-certificate", state: "Gujarat",
    name: "Death Certificate", department: "Government of Gujarat",
    category: "Civil Registration", aliases: "death registration deceased certificate mrutyu pramanpatra",
    summary: "Request a death certificate through Digital Gujarat’s Digital Seva Setu services.",
    channelUrl: "https://www.digitalgujarat.gov.in/Services/DSSServices.aspx",
  },
  {
    id: "gujarat-ration-card", state: "Gujarat",
    name: "Ration Card Services", department: "Food, Civil Supplies and Consumer Affairs Department, Gujarat",
    category: "Health & Social Services", aliases: "new ration card add member duplicate separate ration card change",
    summary: "Apply for a new ration card, add or remove a member, or request a duplicate through Digital Seva Setu.",
    channelUrl: "https://www.digitalgujarat.gov.in/Services/DSSServices.aspx",
  },
  {
    id: "gujarat-land-records", state: "Gujarat",
    name: "Land Records (AnyROR)", department: "Revenue Department, Gujarat",
    category: "Land & Housing", aliases: "7/12 8a vf7 vf8a property card anyror bhulekh land record",
    summary: "View rural 7/12 and 8A records or urban property cards on Gujarat’s official AnyROR portal.",
    channelUrl: "https://anyror.gujarat.gov.in/",
  },
  {
    id: "gujarat-driving-licence", state: "Gujarat",
    name: "Driving Licence Services", department: "Transport Department, Gujarat",
    category: "Transport", aliases: "learner license renewal duplicate extract driving permit dl",
    summary: "Find driving licence renewal, duplicate, and extract services listed on Digital Seva Setu.",
    channelUrl: "https://www.digitalgujarat.gov.in/Services/DSSServices.aspx",
  },
];

const HARYANA_SERVICES_URL = "https://saralharyana.gov.in/";

const HARYANA_SERVICES: GovernmentService[] = [
  { id: "haryana-income-certificate", state: "Haryana", name: "Income Certificate", department: "Revenue and Disaster Management Department, Haryana", category: "Identity & Certificates", aliases: "income proof aay praman patra", summary: "Apply for an income certificate through Haryana Antyodaya SARAL.", channelUrl: HARYANA_SERVICES_URL },
  { id: "haryana-caste-certificate", state: "Haryana", name: "Caste Certificate", department: "Welfare of Scheduled Castes and Backward Classes Department, Haryana", category: "Identity & Certificates", aliases: "community certificate sc st obc scheduled caste backward class", summary: "Find caste certificate application services through Haryana Antyodaya SARAL.", channelUrl: HARYANA_SERVICES_URL },
  { id: "haryana-residence-certificate", state: "Haryana", name: "Residence Certificate", department: "Revenue and Disaster Management Department, Haryana", category: "Identity & Certificates", aliases: "domicile niwas address proof", summary: "Find residence certificate application services through Haryana Antyodaya SARAL.", channelUrl: HARYANA_SERVICES_URL },
  { id: "haryana-birth-certificate", state: "Haryana", name: "Birth and Death Certificates", department: "Urban Local Bodies Department, Haryana", category: "Civil Registration", aliases: "birth registration death certificate janam mrityu", summary: "Access birth and death registration and certificate services through Haryana’s official service portal.", channelUrl: HARYANA_SERVICES_URL },
  { id: "haryana-ration-card", state: "Haryana", name: "Ration Card Services", department: "Food, Civil Supplies and Consumer Affairs Department, Haryana", category: "Health & Social Services", aliases: "nfsa pds add member update family id", summary: "Find Haryana ration card services and application guidance through Antyodaya SARAL.", channelUrl: HARYANA_SERVICES_URL },
  { id: "haryana-land-records", state: "Haryana", name: "Land and Revenue Services", department: "Revenue and Disaster Management Department, Haryana", category: "Land & Housing", aliases: "jamabandi mutation property record land registration", summary: "Browse Haryana land and revenue related citizen services on Antyodaya SARAL.", channelUrl: HARYANA_SERVICES_URL },
  { id: "haryana-driving-licence", state: "Haryana", name: "Driving Licence Services", department: "Transport Department, Haryana", category: "Transport", aliases: "learner licence renewal duplicate vehicle registration", summary: "Find Haryana transport services and application links through Antyodaya SARAL.", channelUrl: HARYANA_SERVICES_URL },
];

const RAJASTHAN_SERVICES: GovernmentService[] = [
  { id: "rajasthan-bonafide-certificate", state: "Rajasthan", name: "Bonafide Certificate", department: "Revenue Department, Rajasthan", category: "Identity & Certificates", aliases: "domicile residence certificate proof of residence", summary: "Apply for a digitally signed bonafide certificate through Rajasthan eMitra.", channelUrl: "https://emitra.rajasthan.gov.in/" },
  { id: "rajasthan-caste-certificate", state: "Rajasthan", name: "Caste and Minority Certificates", department: "Social Justice & Empowerment Department, Rajasthan", category: "Identity & Certificates", aliases: "community certificate sc st obc minority caste proof", summary: "Find caste and minority certificate application services on Rajasthan eMitra.", channelUrl: "https://emitra.rajasthan.gov.in/" },
  { id: "rajasthan-birth-certificate", state: "Rajasthan", name: "Birth Certificate", department: "Local Self Government Department, Rajasthan", category: "Civil Registration", aliases: "birth registration child janam praman patra", summary: "Request a birth certificate through Rajasthan eMitra citizen services.", channelUrl: "https://emitra.rajasthan.gov.in/" },
  { id: "rajasthan-death-certificate", state: "Rajasthan", name: "Death Certificate", department: "Local Self Government Department, Rajasthan", category: "Civil Registration", aliases: "death registration deceased mrityu praman patra", summary: "Request a death certificate through Rajasthan eMitra citizen services.", channelUrl: "https://emitra.rajasthan.gov.in/" },
  { id: "rajasthan-land-records", state: "Rajasthan", name: "Jamabandi and Land Records", department: "Revenue Board, Rajasthan", category: "Land & Housing", aliases: "apna khata khasra khatauni mutation land record ror", summary: "View Jamabandi records and find mutation and other land record services on Apna Khata.", channelUrl: "https://apnakhata.rajasthan.gov.in/" },
  { id: "rajasthan-ration-card", state: "Rajasthan", name: "Ration Card Services", department: "Food and Civil Supplies Department, Rajasthan", category: "Health & Social Services", aliases: "food security nfsa add member update ration card", summary: "Find ration card and related citizen application services through Rajasthan eMitra.", channelUrl: "https://emitra.rajasthan.gov.in/" },
  { id: "rajasthan-utility-payments", state: "Rajasthan", name: "Utility Bill Payments", department: "Government of Rajasthan", category: "Utilities", aliases: "electricity water bill payment recharge", summary: "Access utility bill payment services through Rajasthan eMitra.", channelUrl: "https://emitra.rajasthan.gov.in/" },
  { id: "rajasthan-employment-registration", state: "Rajasthan", name: "Employment Registration", department: "Department of Skill, Employment and Entrepreneurship, Rajasthan", category: "Business & Employment", aliases: "job seeker register employment exchange berojgari", summary: "Find employment registration services through Rajasthan eMitra.", channelUrl: "https://emitra.rajasthan.gov.in/" },
];

const UTTAR_PRADESH_SERVICES: GovernmentService[] = [
  {
    id: "uttar-pradesh-caste-certificate", state: "Uttar Pradesh",
    name: "Caste Certificate", department: "Revenue Department, Uttar Pradesh",
    category: "Identity & Certificates", aliases: "community certificate proof of caste sc st obc",
    summary: "Apply for a caste certificate through Uttar Pradesh e-District.",
    channelUrl: "https://edistrict.up.gov.in/",
  },
  {
    id: "uttar-pradesh-income-certificate", state: "Uttar Pradesh",
    name: "Income Certificate", department: "Revenue Department, Uttar Pradesh",
    category: "Identity & Certificates", aliases: "proof of income income proof",
    summary: "Apply for an income certificate through Uttar Pradesh e-District.",
    channelUrl: "https://edistrict.up.gov.in/",
  },
  {
    id: "uttar-pradesh-domicile-certificate", state: "Uttar Pradesh",
    name: "Domicile Certificate", department: "Revenue Department, Uttar Pradesh",
    category: "Identity & Certificates", aliases: "residence certificate address proof niwas praman patra",
    summary: "Apply for a domicile certificate through Uttar Pradesh e-District.",
    channelUrl: "https://edistrict.up.gov.in/",
  },
  {
    id: "uttar-pradesh-khatauni", state: "Uttar Pradesh",
    name: "Khatauni (Land Record) Application", department: "Revenue Department, Uttar Pradesh",
    category: "Land & Housing", aliases: "land record khasra khatauni property record",
    summary: "Find the official Uttar Pradesh service for requesting a copy of Khatauni.",
    channelUrl: "https://edistrict.up.gov.in/",
  },
  {
    id: "uttar-pradesh-solvency-certificate", state: "Uttar Pradesh",
    name: "Solvency Certificate", department: "Revenue Department, Uttar Pradesh",
    category: "Identity & Certificates", aliases: "financial solvency संपत्ति प्रमाणपत्र",
    summary: "Apply for a solvency certificate through Uttar Pradesh e-District.",
    channelUrl: "https://edistrict.up.gov.in/",
  },
];

const ALL_SERVICES = [...TELANGANA_SERVICES, ...ANDHRA_PRADESH_SERVICES, ...DELHI_SERVICES, ...MADHYA_PRADESH_SERVICES, ...GUJARAT_SERVICES, ...HARYANA_SERVICES, ...RAJASTHAN_SERVICES, ...UTTAR_PRADESH_SERVICES];

const STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh",
  "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep",
  "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
].sort((a, b) => a.localeCompare(b));
const CATEGORIES = ["All services", ...Array.from(new Set(ALL_SERVICES.map((service) => service.category)))];
const STATE_SERVICES_URL = "https://www.telangana.gov.in/services/state-services/";
const MEESEVA_SERVICES_URL = "https://www.telangana.gov.in/services/meeseva-services/";
const ANDHRA_MEESEVA_URL = "https://onlineap.meeseva.gov.in/CitizenPortal/UserInterface/Citizen/Home.aspx";
const DELHI_SERVICES_URL = "https://delhi.gov.in/page/citizen-services";
const UTTAR_PRADESH_SERVICES_URL = "https://edistrict.up.gov.in/";
const MP_SERVICES_URL = "https://services.mp.gov.in/eservice/eServices";
const GUJARAT_SERVICES_URL = "https://www.digitalgujarat.gov.in/";
const RAJASTHAN_SERVICES_URL = "https://emitra.rajasthan.gov.in/";
const OFFICIAL_SERVICES_URL: Record<string, string> = {
  "Andhra Pradesh": ANDHRA_MEESEVA_URL,
  Delhi: DELHI_SERVICES_URL,
  Gujarat: GUJARAT_SERVICES_URL,
  Haryana: HARYANA_SERVICES_URL,
  Rajasthan: RAJASTHAN_SERVICES_URL,
  "Madhya Pradesh": MP_SERVICES_URL,
  "Uttar Pradesh": UTTAR_PRADESH_SERVICES_URL,
};

export function GovernmentServicesPanel({ initialState = "Telangana" }: { initialState?: string }) {
  const [query, setQuery] = useState("");
  const [state, setState] = useState(initialState);
  const [category, setCategory] = useState("All services");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const services = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return ALL_SERVICES.filter((service) => {
      if ((service.state || "Telangana") !== state) return false;
      const matchesCategory = category === "All services" || service.category === category;
      const matchesQuery = !normalizedQuery || `${service.name} ${service.aliases} ${service.department} ${service.summary}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query, state]);

  const selectedService = ALL_SERVICES.find((service) => service.id === selectedId);
  const selectedState = selectedService?.state || "Telangana";
  const officialServicesUrl = OFFICIAL_SERVICES_URL[selectedState] || MEESEVA_SERVICES_URL;

  return (
    <section className="mx-auto max-w-6xl space-y-7 pb-10" aria-labelledby="government-services-title">
      <div className="rounded-3xl bg-gradient-to-br from-primary to-primary-light p-7 text-primary-foreground shadow-lg md:p-9">
        <div className="flex items-start gap-4">
          <div className="rounded-2xl bg-white/15 p-3"><Building2 size={25} aria-hidden="true" /></div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] opacity-80">JanSetu · Government Services</p>
            <h1 id="government-services-title" className="mt-2 text-3xl font-bold md:text-4xl">What service do you need?</h1>
            <p className="mt-2 max-w-2xl text-sm opacity-90 md:text-base">Search by service name or describe what you need in everyday words. We’ll point you to the official source.</p>
          </div>
        </div>
        <label className="mt-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-foreground shadow-sm">
          <Search size={20} className="shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="sr-only">Search government services</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “proof of address” or “birth certificate”" className="w-full bg-transparent outline-none placeholder:text-muted-foreground" />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <MapPin size={17} aria-hidden="true" />
          <label htmlFor="services-state">Show services for</label>
        </div>
        <select id="services-state" value={state} onChange={(event) => setState(event.target.value)} className="rounded-xl border border-border bg-card px-4 py-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary">
          {STATES.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Service categories">
        {CATEGORIES.map((item) => (
          <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item} className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${category === item ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`}>
            {item}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-foreground">Services for {state}</h2>
        {services.length > 0 && <span className="text-sm text-muted-foreground">{services.length} listings</span>}
      </div>

      {services.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <button key={service.id} onClick={() => setSelectedId(service.id)} className="group rounded-2xl border border-border bg-card p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <div className="flex items-start justify-between gap-3">
                <span className="rounded-xl bg-primary/10 p-2.5 text-primary"><FileSearch size={20} aria-hidden="true" /></span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700"><BadgeCheck size={14} aria-hidden="true" /> Official listing</span>
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{service.category}</p>
              <h3 className="mt-1 text-lg font-bold text-foreground group-hover:text-primary">{service.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.summary}</p>
              <p className="mt-4 text-xs text-muted-foreground">{service.department}</p>
            </button>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
          <FileSearch size={28} className="mx-auto text-muted-foreground" aria-hidden="true" />
          <h3 className="mt-3 text-lg font-semibold">No verified services found</h3>
          <p className="mx-auto mt-1 max-w-lg text-sm text-muted-foreground">There are no published listings for {state}{query ? ` matching “${query}”` : ""} yet. Choose Gujarat, Telangana, Andhra Pradesh, Delhi, Madhya Pradesh, or Uttar Pradesh, or try another search.</p>
        </div>
      )}

      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedId(null); }}>
          <article role="dialog" aria-modal="true" aria-labelledby="service-detail-title" className="w-full max-w-xl rounded-t-3xl bg-card p-6 shadow-2xl sm:rounded-3xl md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div><p className="text-sm font-semibold text-primary">{selectedService.category}</p><h2 id="service-detail-title" className="mt-1 text-2xl font-bold">{selectedService.name}</h2></div>
              <button onClick={() => setSelectedId(null)} aria-label="Close service details" className="rounded-full p-2 text-muted-foreground hover:bg-muted"><X size={20} /></button>
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground">{selectedService.summary}</p>
            <dl className="mt-6 space-y-4 rounded-2xl bg-muted/50 p-4 text-sm">
              <div><dt className="font-semibold">Jurisdiction</dt><dd className="mt-1 text-muted-foreground">{selectedState}</dd></div>
              <div><dt className="font-semibold">Responsible authority</dt><dd className="mt-1 text-muted-foreground">{selectedService.department}</dd></div>
              <div><dt className="font-semibold">Last checked</dt><dd className="mt-1 text-muted-foreground">{VERIFIED_ON}</dd></div>
            </dl>
            <div className="mt-5 rounded-2xl border border-border p-4">
              <p className="text-sm font-semibold">Official source</p>
              {safeExternalUrl(selectedService.channelUrl || officialServicesUrl) && (
                <a href={safeExternalUrl(selectedService.channelUrl || officialServicesUrl)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary underline underline-offset-4">Open {selectedState} government service listing <ArrowUpRight size={15} aria-hidden="true" /></a>
              )}
              <p className="mt-2 text-xs text-muted-foreground">External site · {selectedState} Government. Application steps, fees, and processing times are not shown here unless confirmed by the authority.</p>
            </div>
            {safeExternalUrl(officialServicesUrl) && (
              <a href={safeExternalUrl(officialServicesUrl)} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-center font-semibold text-primary-foreground hover:opacity-90">Continue to official service information <ArrowUpRight size={17} aria-hidden="true" /></a>
            )}
          </article>
        </div>
      )}
    </section>
  );
}
