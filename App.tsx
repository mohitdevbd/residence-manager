import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, 
  BedDouble, 
  Users, 
  Wallet, 
  FileText, 
  LogOut, 
  Menu, 
  Plus, 
  Edit, 
  Trash2, 
  CheckCircle, 
  AlertCircle,
  Search,
  Filter,
  DollarSign,
  User as UserIcon,
  Home,
  Zap,
  Droplets,
  Wifi,
  ChevronRight,
  TrendingUp,
  CreditCard,
  Download,
  AlertTriangle,
  Bell,
  Clock,
  Languages,
  Smartphone,
  Lock
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { 
  INITIAL_ROOMS, 
  INITIAL_TENANTS, 
  INITIAL_PAYMENTS, 
  INITIAL_BILLS, 
  SAMPLE_OWNER
} from './constants';
import { Room, Tenant, Payment, Bill, User, Role } from './types';
import { Card, Badge, Button, Input, Select, Modal, Textarea, Toast } from './components/UIComponents';

// --- Translations ---
const TRANSLATIONS = {
  en: {
    // General
    dashboard: 'Dashboard',
    myAccount: 'My Account',
    rooms: 'Rooms',
    tenants: 'Tenants',
    payments: 'Payments',
    bills: 'Bills',
    signOut: 'Sign Out',
    welcomeBack: 'Welcome back',
    overviewText: 'Overview of your rental properties',
    manageYour: 'Manage your',
    // Login
    welcomeTitle: 'Welcome to RentFlow',
    selectSample: 'Select a portal to continue',
    owner: 'Property Owner',
    ownerDesc: 'Manage rooms, tenants & finances',
    tenant: 'Tenant Portal',
    tenantDesc: 'View bills & payment history',
    loginAsTenant: 'Login as Tenant',
    mobileNumber: 'Mobile Number',
    password: 'Password',
    login: 'Login',
    backToRole: 'Back',
    loginError: 'Invalid mobile number or password',
    loginSuccess: 'Login successful!',
    ownerLoginNote: '(Default Owner Access)',
    passwordNote: '01000000001 / sample-only',
    // Stats
    totalRooms: 'Total Rooms',
    activeTenants: 'Active Tenants',
    outstandingDues: 'Outstanding Dues',
    totalCollected: 'Collected (Total)',
    advanceBalance: 'Advance Balance',
    pendingBills: 'Pending Bills',
    paidBills: 'Paid Bills',
    // Tables & Lists
    roomOverview: 'Room Overview',
    viewAll: 'View All',
    recentPayments: 'Recent Payments',
    financialSummary: 'Financial Summary',
    noTenant: 'No tenant assigned',
    floor: 'Floor',
    month: 'month',
    room: 'Room',
    downloadReceipt: 'Download Receipt',
    dueDate: 'Due Date',
    // Table Headers
    thTenant: 'Tenant',
    thRoom: 'Room',
    thAmount: 'Amount',
    thStatus: 'Status',
    thReceipt: 'Receipt',
    thType: 'Type',
    thDate: 'Date',
    thMethod: 'Method',
    thActions: 'Actions',
    thDueDate: 'Due Date',
    // Buttons
    addRoom: 'Add Room',
    addTenant: 'Add Tenant',
    recordPayment: 'Record Payment',
    addBill: 'Add Bill',
    edit: 'Edit',
    sendReminder: 'Send Reminder',
    markPaid: 'Mark Paid',
    download: 'Download',
    cancel: 'Cancel',
    save: 'Save',
    confirm: 'Confirm Delete',
    delete: 'Delete',
    // Tenant Portal
    notifications: 'Notifications',
    myBills: 'My Bills',
    paymentHistory: 'Payment History',
    immediatePayment: 'Immediate payment required',
    securityDeposit: 'Security deposit',
    noBills: 'No bills found',
    noPayments: 'No payments recorded',
    overdue: 'OVERDUE',
    newBills: 'New Bills',
    overdueBill: 'Overdue Bill',
    // Modals Titles
    modalAddRoom: 'Add New Room',
    modalEditRoom: 'Edit Room',
    modalAddTenant: 'Add New Tenant',
    modalEditTenant: 'Edit Tenant',
    modalRecordPayment: 'Record Payment',
    modalAddBill: 'Add New Bill',
    modalEditBill: 'Edit Bill',
    modalTenantDetails: 'Tenant Details',
    modalConfirmDelete: 'Delete Confirmation',
    // Labels
    labelRoomNumber: 'Room Number',
    labelFloor: 'Floor',
    labelMonthlyRent: 'Monthly Rent (৳)',
    labelDescription: 'Description',
    labelFullName: 'Full Name',
    labelEmail: 'Email',
    labelPhone: 'Phone',
    labelAssignRoom: 'Assign Room',
    labelCustomRent: 'Custom Rent (৳)',
    labelMoveInDate: 'Move-in Date',
    labelIdProof: 'ID Proof Number',
    labelAdvance: 'Advance Balance (৳)',
    labelDues: 'Outstanding Dues (৳)',
    labelEmergency: 'Emergency Contact',
    labelAmount: 'Amount (৳)',
    labelPaymentType: 'Payment Type',
    labelForMonth: 'For Month',
    labelPaymentDate: 'Payment Date',
    labelPaymentMethod: 'Payment Method',
    labelStatus: 'Status',
    labelNotes: 'Notes',
    labelBillType: 'Bill Type',
    labelBillMonth: 'Bill Month',
    labelDueDate: 'Due Date',
    // Placeholders
    phRoomNumber: 'e.g., 101',
    phFloor: 'e.g., 1',
    phRent: 'e.g., 5000',
    phDesc: 'Room amenities, features...',
    phName: 'John Doe',
    phEmail: 'sample@example.invalid',
    phPhone: '+91 98765 43210',
    phCustomRent: 'Leave empty for room default',
    phId: 'Aadhar/Passport number',
    phEmergency: 'Name and phone number',
    phNotes: 'Any additional notes...',
    phBillDesc: 'Bill details...',
    phSearch: 'Search tenant or room...',
    // Select Options
    optSelectRoom: 'Select room',
    optSelectTenant: 'Select tenant',
    optAllMonths: 'All Months',
    optAllTypes: 'All Types',
    optAllStatus: 'All Status',
    // Values
    valOccupied: 'occupied',
    valVacant: 'vacant',
    valActive: 'active',
    valPaid: 'paid',
    valPending: 'pending',
    valPartial: 'partial',
    valRent: 'Rent',
    valBill: 'Bill',
    valAdvance: 'Advance',
    valSecurity: 'Security Deposit',
    valElectricity: 'Electricity',
    valWater: 'Water',
    valInternet: 'Internet',
    valMaintenance: 'Maintenance',
    valCash: 'Cash',
    valUpi: 'UPI',
    valBank: 'Bank Transfer',
    // Messages
    msgRoomAdded: 'Room added successfully!',
    msgRoomUpdated: 'Room updated successfully!',
    msgRoomDeleted: 'Room deleted successfully!',
    msgTenantAdded: 'Tenant added successfully!',
    msgTenantUpdated: 'Tenant updated successfully!',
    msgTenantDeleted: 'Tenant deleted successfully!',
    msgPaymentRecorded: 'Payment recorded successfully!',
    msgBillAdded: 'Bill added successfully!',
    msgBillUpdated: 'Bill updated successfully!',
    msgBillDeleted: 'Bill deleted successfully!',
    msgBillPaid: 'Bill marked as paid!',
    msgReminderSent: 'Automated reminder sent to',
    msgNoDues: 'No outstanding dues for',
    msgDeleteConfirm: 'Are you sure you want to delete this item? This action cannot be undone.',
    // Tenant Notifications
    notifOutstanding: 'You have outstanding rent dues of',
    notifNewBills: 'new bill(s) generated.',
    notifAllGood: 'All caught up! No pending notifications.',
    // Tenant Card
    cardAdvance: 'Advance',
    cardDues: 'Dues',
    cardAssignedRoom: 'Assigned Room',
    cardOutstandingBills: 'Outstanding Bills',
    cardRecentHistory: 'Recent Payment History',
  },
  bn: {
    // General
    dashboard: 'ড্যাশবোর্ড',
    myAccount: 'আমার অ্যাকাউন্ট',
    rooms: 'রুম',
    tenants: 'ভাড়াটিয়া',
    payments: 'পেমেন্ট',
    bills: 'বিল',
    signOut: 'সাইন আউট',
    welcomeBack: 'স্বাগতম',
    overviewText: 'আপনার ভাড়ার সম্পত্তির সারাংশ',
    manageYour: 'ব্যবস্থাপনা করুন',
    // Login
    welcomeTitle: 'RentFlow তে স্বাগতম',
    selectSample: 'চালিয়ে যেতে একটি পোর্টাল নির্বাচন করুন',
    owner: 'বাড়ির মালিক',
    ownerDesc: 'রুম, ভাড়াটিয়া এবং অর্থ ব্যবস্থাপনা',
    tenant: 'ভাড়াটিয়া পোর্টাল',
    tenantDesc: 'বিল এবং পেমেন্ট ইতিহাস দেখুন',
    loginAsTenant: 'ভাড়াটিয়া হিসেবে লগইন করুন',
    mobileNumber: 'মোবাইল নম্বর',
    password: 'পাসওয়ার্ড',
    login: 'লগইন',
    backToRole: 'ফিরে যান',
    loginError: 'ভুল মোবাইল নম্বর বা পাসওয়ার্ড',
    loginSuccess: 'লগইন সফল!',
    ownerLoginNote: '(ডিফল্ট মালিক প্রবেশাধিকার)',
    passwordNote: 'নমুনা · 01000000001 / sample-only',
    // Stats
    totalRooms: 'মোট রুম',
    activeTenants: 'সক্রিয় ভাড়াটিয়া',
    outstandingDues: 'বকেয়া টাকা',
    totalCollected: 'মোট সংগ্রহ',
    advanceBalance: 'অগ্রিম জমা',
    pendingBills: 'বকেয়া বিল',
    paidBills: 'পরিশোধিত বিল',
    // Tables & Lists
    roomOverview: 'রুমের সারাংশ',
    viewAll: 'সব দেখুন',
    recentPayments: 'সাম্প্রতিক পেমেন্ট',
    financialSummary: 'আর্থিক সারাংশ',
    noTenant: 'কোন ভাড়াটিয়া নেই',
    floor: 'তলা',
    month: 'মাস',
    room: 'রুম',
    downloadReceipt: 'রসিদ ডাউনলোড করুন',
    dueDate: 'শেষ তারিখ',
    // Table Headers
    thTenant: 'ভাড়াটিয়া',
    thRoom: 'রুম',
    thAmount: 'পরিমাণ',
    thStatus: 'অবস্থা',
    thReceipt: 'রসিদ',
    thType: 'ধরন',
    thDate: 'তারিখ',
    thMethod: 'পদ্ধতি',
    thActions: 'অ্যাকশন',
    thDueDate: 'শেষ তারিখ',
    // Buttons
    addRoom: 'রুম যোগ করুন',
    addTenant: 'ভাড়াটিয়া যোগ করুন',
    recordPayment: 'পেমেন্ট নিন',
    addBill: 'বিল যোগ করুন',
    edit: 'সম্পাদনা',
    sendReminder: 'রিমাইন্ডার',
    markPaid: 'পরিশোধিত',
    download: 'ডাউনলোড',
    cancel: 'বাতিল',
    save: 'সংরক্ষণ',
    confirm: 'মুছে ফেলুন',
    delete: 'মুছে ফেলুন',
    // Tenant Portal
    notifications: 'নোটিফিকেশন',
    myBills: 'আমার বিল',
    paymentHistory: 'পেমেন্ট ইতিহাস',
    immediatePayment: 'তাত্ক্ষণিক পেমেন্ট প্রয়োজন',
    securityDeposit: 'নিরাপত্তা জামানত',
    noBills: 'কোন বিল পাওয়া যায়নি',
    noPayments: 'কোন পেমেন্ট রেকর্ড নেই',
    overdue: 'মেয়াদোত্তীর্ণ',
    newBills: 'নতুন বিল',
    overdueBill: 'মেয়াদোত্তীর্ণ বিল',
    // Modals Titles
    modalAddRoom: 'নতুন রুম যোগ করুন',
    modalEditRoom: 'রুম সম্পাদনা করুন',
    modalAddTenant: 'নতুন ভাড়াটিয়া যোগ করুন',
    modalEditTenant: 'ভাড়াটিয়া সম্পাদনা করুন',
    modalRecordPayment: 'পেমেন্ট রেকর্ড করুন',
    modalAddBill: 'নতুন বিল যোগ করুন',
    modalEditBill: 'বিল সম্পাদনা করুন',
    modalTenantDetails: 'ভাড়াটিয়ার বিবরণ',
    modalConfirmDelete: 'ডিলিট নিশ্চিত করুন',
    // Labels
    labelRoomNumber: 'রুম নম্বর',
    labelFloor: 'তলা',
    labelMonthlyRent: 'মাসিক ভাড়া (৳)',
    labelDescription: 'বিবরণ',
    labelFullName: 'পুরো নাম',
    labelEmail: 'ইমেল',
    labelPhone: 'ফোন',
    labelAssignRoom: 'রুম বরাদ্দ',
    labelCustomRent: 'কাস্টম ভাড়া (৳)',
    labelMoveInDate: 'ও ওঠার তারিখ',
    labelIdProof: 'আইডি নম্বর',
    labelAdvance: 'অগ্রিম জমা (৳)',
    labelDues: 'বকেয়া (৳)',
    labelEmergency: 'জরুরি যোগাযোগ',
    labelAmount: 'পরিমাণ (৳)',
    labelPaymentType: 'পেমেন্টের ধরন',
    labelForMonth: 'মাসের জন্য',
    labelPaymentDate: 'পেমেন্টের তারিখ',
    labelPaymentMethod: 'পেমেন্ট পদ্ধতি',
    labelStatus: 'অবস্থা',
    labelNotes: 'নোট',
    labelBillType: 'বিলের ধরন',
    labelBillMonth: 'বিলের মাস',
    labelDueDate: 'শেষ তারিখ',
    // Placeholders
    phRoomNumber: 'যেমন, ১০১',
    phFloor: 'যেমন, ১',
    phRent: 'যেমন, ৫০০০',
    phDesc: 'রুমের সুবিধা...',
    phName: 'জন ডো',
    phEmail: 'sample@example.invalid',
    phPhone: '+৮৮০...',
    phCustomRent: 'ডিফল্টের জন্য খালি রাখুন',
    phId: 'জাতীয় পরিচয়পত্র/পাসপোর্ট',
    phEmergency: 'নাম এবং ফোন নম্বর',
    phNotes: 'অতিরিক্ত নোট...',
    phBillDesc: 'বিলের বিবরণ...',
    phSearch: 'ভাড়াটিয়া বা রুম খুঁজুন...',
    // Select Options
    optSelectRoom: 'রুম নির্বাচন করুন',
    optSelectTenant: 'ভাড়াটিয়া নির্বাচন করুন',
    optAllMonths: 'সব মাস',
    optAllTypes: 'সব ধরন',
    optAllStatus: 'সব অবস্থা',
    // Values
    valOccupied: 'পূর্ণ',
    valVacant: 'খালি',
    valActive: 'সক্রিয়',
    valPaid: 'পরিশোধিত',
    valPending: 'অপেক্ষমান',
    valPartial: 'আংশিক',
    valRent: 'ভাড়া',
    valBill: 'বিল',
    valAdvance: 'অগ্রিম',
    valSecurity: 'নিরাপত্তা জামানত',
    valElectricity: 'বিদ্যুৎ',
    valWater: 'পানি',
    valInternet: 'ইন্টারনেট',
    valMaintenance: 'রক্ষণাবেক্ষণ',
    valCash: 'নগদ',
    valUpi: 'UPI',
    valBank: 'ব্যাংক ট্রান্সফার',
    // Messages
    msgRoomAdded: 'রুম সফলভাবে যোগ করা হয়েছে!',
    msgRoomUpdated: 'রুম সফলভাবে আপডেট করা হয়েছে!',
    msgRoomDeleted: 'রুম সফলভাবে মুছে ফেলা হয়েছে!',
    msgTenantAdded: 'ভাড়াটিয়া সফলভাবে যোগ করা হয়েছে!',
    msgTenantUpdated: 'ভাড়াটিয়া সফলভাবে আপডেট করা হয়েছে!',
    msgTenantDeleted: 'ভাড়াটিয়া সফলভাবে মুছে ফেলা হয়েছে!',
    msgPaymentRecorded: 'পেমেন্ট সফলভাবে রেকর্ড করা হয়েছে!',
    msgBillAdded: 'বিল সফলভাবে যোগ করা হয়েছে!',
    msgBillUpdated: 'বিল সফলভাবে আপডেট করা হয়েছে!',
    msgBillDeleted: 'বিল সফলভাবে মুছে ফেলা হয়েছে!',
    msgBillPaid: 'বিল পরিশোধিত হিসেবে চিহ্নিত করা হয়েছে!',
    msgReminderSent: 'স্বয়ংক্রিয় রিমাইন্ডার পাঠানো হয়েছে',
    msgNoDues: 'কোন বকেয়া নেই',
    msgDeleteConfirm: 'আপনি কি নিশ্চিত যে আপনি এটি মুছে ফেলতে চান? এই ক্রিয়াটি পূর্বাবস্থায় ফেরানো যাবে না।',
    // Tenant Notifications
    notifOutstanding: 'আপনার বকেয়া ভাড়া রয়েছে',
    notifNewBills: 'টি নতুন বিল তৈরি হয়েছে।',
    notifAllGood: 'সব ঠিক আছে! কোন নোটিফিকেশন নেই।',
    // Tenant Card
    cardAdvance: 'অগ্রিম',
    cardDues: 'বকেয়া',
    cardAssignedRoom: 'বরাদ্দকৃত রুম',
    cardOutstandingBills: 'বকেয়া বিল',
    cardRecentHistory: 'সাম্প্রতিক পেমেন্ট ইতিহাস',
  }
};

// --- Helper Functions ---
const formatCurrency = (amount: number) => `৳${amount.toLocaleString()}`;

const isBillOverdue = (dateString: string) => {
  const dueDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  dueDate.setHours(0, 0, 0, 0);
  return dueDate < today;
};

// --- Login Component ---
const LoginView: React.FC<{ 
  onLogin: (role: Role, tenantUser?: User) => void;
  lang: 'en' | 'bn';
  setLang: (l: 'en' | 'bn') => void;
  allTenants: Tenant[];
}> = ({ onLogin, lang, setLang, allTenants }) => {
  const [mode, setMode] = useState<'selection' | 'tenant_login'>('selection');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const t = (key: keyof typeof TRANSLATIONS['en']) => TRANSLATIONS[lang][key] || key;

  const handleTenantLogin = () => {
    // Sample persona switch only
    const tenant = allTenants.find(t => t.phone === mobile);
    
    if (tenant && tenant.id === 't1' && password === 'sample-only') {
      const tenantUser: User = {
        id: `user-${tenant.id}`,
        name: tenant.name,
        email: tenant.email,
        role: 'tenant',
        tenantId: tenant.id,
        avatar: `https://example.invalid/sample`
      };
      onLogin('tenant', tenantUser);
    } else {
      setError(t('loginError'));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center relative">
        <div className="absolute top-4 right-4">
          <button 
            type="button"
            onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center gap-2 text-sm font-medium transition-colors"
          >
            <Languages className="w-4 h-4" />
            {lang === 'en' ? 'বাংলা' : 'English'}
          </button>
        </div>
        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-200">
          <Home className="text-white w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">{t('welcomeTitle')}</h1>
        
        {mode === 'selection' ? (
          <>
            <p className="text-slate-500 mb-8">{t('selectSample')}</p>
            <div className="space-y-4">
              <button 
                type="button"
                onClick={() => onLogin('owner')}
                className="w-full p-4 border border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center group"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Users className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-slate-900">{t('owner')}</h3>
                  <p className="text-xs text-slate-500">{t('ownerLoginNote')}</p>
                </div>
                <ChevronRight className="ml-auto text-slate-400" />
              </button>

              <button 
                type="button"
                onClick={() => setMode('tenant_login')}
                className="w-full p-4 border border-slate-200 rounded-xl hover:border-emerald-500 hover:bg-emerald-50 transition-all flex items-center group"
              >
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mr-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <UserIcon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-slate-900">{t('tenant')}</h3>
                  <p className="text-xs text-slate-500">{t('tenantDesc')}</p>
                </div>
                <ChevronRight className="ml-auto text-slate-400" />
              </button>
            </div>
          </>
        ) : (
          <div className="text-left">
             <div className="mb-6 flex items-center">
                <button onClick={() => {setMode('selection'); setError('');}} className="p-1 -ml-2 text-slate-400 hover:text-slate-600">
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
                <h2 className="text-lg font-bold ml-2 text-slate-900">{t('loginAsTenant')}</h2>
             </div>

             <div className="space-y-4">
                <div className="relative">
                  <Smartphone className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
                  <input 
                    type="tel" 
                    placeholder={t('mobileNumber')}
                    className="w-full pl-10 pr-4 py-3 bg-slate-700 border border-slate-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 text-slate-400 w-5 h-5" />
                  <input 
                    type="password" 
                    placeholder={t('password')}
                    className="w-full pl-10 pr-4 py-3 bg-slate-700 border border-slate-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <p className="text-xs text-slate-500 text-center">{t('passwordNote')}</p>
                
                {error && <p className="text-sm text-red-500 text-center font-medium bg-red-50 p-2 rounded">{error}</p>}

                <Button className="w-full py-3" onClick={handleTenantLogin}>
                  {t('login')}
                </Button>
             </div>
          </div>
        )}
      </Card>
    </div>
  );
};

// --- Sidebar Component ---
const Sidebar: React.FC<{ 
  currentView: string; 
  setView: (v: string) => void; 
  role: Role; 
  onLogout: () => void;
  lang: 'en' | 'bn';
  setLang: (l: 'en' | 'bn') => void;
}> = ({ currentView, setView, role, onLogout, lang, setLang }) => {
  const t = (key: keyof typeof TRANSLATIONS['en']) => TRANSLATIONS[lang][key] || key;

  const menuItems = role === 'owner' ? [
    { id: 'dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { id: 'rooms', label: t('rooms'), icon: BedDouble },
    { id: 'tenants', label: t('tenants'), icon: Users },
    { id: 'payments', label: t('payments'), icon: Wallet },
    { id: 'bills', label: t('bills'), icon: FileText },
  ] : [
    { id: 'dashboard', label: t('myAccount'), icon: UserIcon },
  ];

  return (
    <div className="w-64 bg-white h-screen border-r border-slate-200 flex flex-col fixed left-0 top-0 hidden md:flex">
      <div className="p-6 border-b border-slate-100 flex items-center">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
          <Home className="text-white w-5 h-5" />
        </div>
        <div>
          <h1 className="font-bold text-lg text-slate-800">RentFlow</h1>
          <p className="text-xs text-slate-500 uppercase tracking-wider">{role === 'owner' ? t('owner') : t('tenant')}</p>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map(item => (
          <button
            key={item.id}
            type="button"
            onClick={() => setView(item.id)}
            className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              currentView === item.id 
                ? 'bg-blue-50 text-blue-700' 
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <item.icon className={`w-5 h-5 mr-3 ${currentView === item.id ? 'text-blue-600' : 'text-slate-400'}`} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100 space-y-2">
        <button 
          type="button"
          onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
          className="w-full flex items-center px-4 py-3 text-slate-600 hover:bg-slate-50 rounded-lg transition-colors text-sm font-medium"
        >
          <Languages className="w-5 h-5 mr-3" />
          {lang === 'en' ? 'বাংলা' : 'English'}
        </button>
        <button type="button" onClick={onLogout} className="w-full flex items-center px-4 py-3 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium">
          <LogOut className="w-5 h-5 mr-3" />
          {t('signOut')}
        </button>
      </div>
    </div>
  );
};

// --- Mobile Header ---
const MobileHeader: React.FC<{ toggleSidebar: () => void }> = ({ toggleSidebar }) => (
  <div className="md:hidden bg-white border-b border-slate-200 p-4 flex justify-between items-center sticky top-0 z-10">
    <div className="flex items-center">
      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
        <Home className="text-white w-5 h-5" />
      </div>
      <span className="font-bold text-slate-800">RentFlow</span>
    </div>
    <button type="button" onClick={toggleSidebar}>
      <Menu className="w-6 h-6 text-slate-600" />
    </button>
  </div>
);

// --- Main App Component ---
export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState('dashboard');
  
  // -- LOCAL STORAGE INIT --
  const [rooms, setRooms] = useState<Room[]>(() => {
    const saved = localStorage.getItem('portfolio-sample:'+'sample_rentflow_rooms');
    return saved ? JSON.parse(saved) : INITIAL_ROOMS;
  });
  const [tenants, setTenants] = useState<Tenant[]>(() => {
    const saved = localStorage.getItem('portfolio-sample:'+'sample_rentflow_tenants');
    return saved ? JSON.parse(saved) : INITIAL_TENANTS;
  });
  const [payments, setPayments] = useState<Payment[]>(() => {
    const saved = localStorage.getItem('portfolio-sample:'+'sample_rentflow_payments');
    return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
  });
  const [bills, setBills] = useState<Bill[]>(() => {
    const saved = localStorage.getItem('portfolio-sample:'+'sample_rentflow_bills');
    return saved ? JSON.parse(saved) : INITIAL_BILLS;
  });

  // -- SAVE EFFECTS --
  useEffect(() => { localStorage.setItem('portfolio-sample:'+'sample_rentflow_rooms', JSON.stringify(rooms)); }, [rooms]);
  useEffect(() => { localStorage.setItem('portfolio-sample:'+'sample_rentflow_tenants', JSON.stringify(tenants)); }, [tenants]);
  useEffect(() => { localStorage.setItem('portfolio-sample:'+'sample_rentflow_payments', JSON.stringify(payments)); }, [payments]);
  useEffect(() => { localStorage.setItem('portfolio-sample:'+'sample_rentflow_bills', JSON.stringify(bills)); }, [bills]);
  
  // Initialize language from localStorage (public/default)
  const [lang, setLang] = useState<'en' | 'bn'>(() => {
    try {
      const saved = localStorage.getItem('portfolio-sample:'+'sample_rentflow_lang_public');
      return (saved === 'en' || saved === 'bn') ? saved : 'en';
    } catch (e) {
      return 'en';
    }
  });
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Modals state
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [isTenantModalOpen, setIsTenantModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isBillModalOpen, setIsBillModalOpen] = useState(false);
  
  // Tenant Details Modal State
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [isTenantDetailsModalOpen, setIsTenantDetailsModalOpen] = useState(false);

  // Delete Confirmation Modal State
  const [deleteConfirm, setDeleteConfirm] = useState<{isOpen: boolean, type: 'room' | 'tenant' | 'bill' | null, id: string | null}>({
    isOpen: false, type: null, id: null
  });
  
  // Notification State
  const [notification, setNotification] = useState<{message: string, type?: 'success' | 'error'} | null>(null);

  // Form states (simplified for brevity)
  const [newRoom, setNewRoom] = useState<Partial<Room>>({});
  const [newTenant, setNewTenant] = useState<Partial<Tenant>>({});
  const [newPayment, setNewPayment] = useState<Partial<Payment>>({ date: new Date().toISOString().split('T')[0] });
  const [newBill, setNewBill] = useState<Partial<Bill>>({});

  const t = (key: keyof typeof TRANSLATIONS['en']) => TRANSLATIONS[lang][key] || key;

  // Custom handler to persist language preferences per account
  const handleLanguageChange = (l: 'en' | 'bn') => {
    setLang(l);
    try {
      if (user) {
        // Save to user-specific key
        localStorage.setItem('portfolio-sample:'+`sample_rentflow_lang_${user.id}`, l);
      } else {
        // Save to public key (login screen)
        localStorage.setItem('portfolio-sample:'+'sample_rentflow_lang_public', l);
      }
    } catch (e) {
      console.error("Failed to save language preference", e);
    }
  };

  // Helper to map dynamic values for translation
  const translateValue = (val: string) => {
    const map: {[key: string]: string} = {
      'occupied': t('valOccupied'),
      'vacant': t('valVacant'),
      'active': t('valActive'),
      'paid': t('valPaid'),
      'pending': t('valPending'),
      'partial': t('valPartial'),
      'rent': t('valRent'),
      'bill': t('valBill'),
      'advance': t('valAdvance'),
      'security_deposit': t('valSecurity'),
      'electricity': t('valElectricity'),
      'water': t('valWater'),
      'internet': t('valInternet'),
      'maintenance': t('valMaintenance'),
      'cash': t('valCash'),
      'upi': t('valUpi'),
      'bank_transfer': t('valBank'),
    };
    return map[val] || val;
  };

  const handleLogin = (role: Role, tenantUser?: User) => {
    const newUser = role === 'owner' ? SAMPLE_OWNER : (tenantUser || null);
    
    if (newUser) {
        setUser(newUser);
        setView('dashboard');
        
        // Attempt to load user-specific language preference
        try {
          const savedUserLang = localStorage.getItem('portfolio-sample:'+`sample_rentflow_lang_${newUser.id}`);
          if (savedUserLang === 'en' || savedUserLang === 'bn') {
            setLang(savedUserLang);
          }
        } catch (e) {
          console.error("Failed to load user language preference", e);
        }
    }
  };

  const handleLogout = () => {
    setUser(null);
    // Revert to public/default language preference for the login screen
    try {
      const publicLang = localStorage.getItem('portfolio-sample:'+'sample_rentflow_lang_public');
      if (publicLang === 'en' || publicLang === 'bn') {
        setLang(publicLang);
      }
    } catch (e) {
      console.error("Failed to load public language preference", e);
    }
  };

  // CRUD Actions
  const handleSaveRoom = () => {
    if (!newRoom.number || !newRoom.rentAmount) return;

    if (newRoom.id) {
        // Edit Room
        setRooms(prev => prev.map(r => r.id === newRoom.id ? { ...r, ...newRoom } as Room : r));
        setNotification({ message: t('msgRoomUpdated') });
    } else {
        // Add Room
        const room: Room = {
          id: `r${Date.now()}`,
          number: newRoom.number!,
          floor: newRoom.floor || 1,
          rentAmount: Number(newRoom.rentAmount),
          status: 'vacant',
          description: newRoom.description
        };
        setRooms(prev => [...prev, room]);
        setNotification({ message: t('msgRoomAdded') });
    }
    
    setIsRoomModalOpen(false);
    setNewRoom({});
    setTimeout(() => setNotification(null), 3000);
  };

  const confirmDelete = (type: 'room' | 'tenant' | 'bill', id: string) => {
    if (type === 'room') {
        const room = rooms.find(r => r.id === id);
        if (room?.status === 'occupied') {
            alert("Cannot delete an occupied room. Please remove the tenant first.");
            return;
        }
    }
    setDeleteConfirm({ isOpen: true, type, id });
  };

  const executeDelete = () => {
    if (!deleteConfirm.id || !deleteConfirm.type) return;

    if (deleteConfirm.type === 'room') {
        setRooms(prev => prev.filter(r => r.id !== deleteConfirm.id));
        setNotification({ message: t('msgRoomDeleted'), type: 'error' });
    } else if (deleteConfirm.type === 'tenant') {
        const tenant = tenants.find(t => t.id === deleteConfirm.id);
        if (tenant && tenant.roomId) {
             setRooms(prev => prev.map(r => r.id === tenant.roomId ? { ...r, status: 'vacant', tenantId: undefined } : r));
        }
        setTenants(prev => prev.filter(t => t.id !== deleteConfirm.id));
        setNotification({ message: t('msgTenantDeleted'), type: 'error' });
    } else if (deleteConfirm.type === 'bill') {
        setBills(prev => prev.filter(b => b.id !== deleteConfirm.id));
        setNotification({ message: t('msgBillDeleted'), type: 'error' });
    }

    setDeleteConfirm({ isOpen: false, type: null, id: null });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleEditRoom = (room: Room) => {
    setNewRoom(room);
    setIsRoomModalOpen(true);
  };

  const handleSaveTenant = () => {
    if (!newTenant.name || !newTenant.roomId) return;
    
    if (newTenant.id) {
        // Edit Tenant
        const oldTenant = tenants.find(t => t.id === newTenant.id);
        const oldRoomId = oldTenant?.roomId;
        const newRoomId = newTenant.roomId;

        // Handle room change logic
        if (oldRoomId !== newRoomId && oldRoomId) {
            // Vacate old room and occupy new room
            setRooms(prev => prev.map(r => {
                if (r.id === oldRoomId) return { ...r, status: 'vacant', tenantId: undefined };
                if (r.id === newRoomId) return { ...r, status: 'occupied', tenantId: newTenant.id };
                return r;
            }));
        } else {
             // Just ensure the new/current room is occupied if it wasn't
             setRooms(prev => prev.map(r => r.id === newRoomId ? { ...r, status: 'occupied', tenantId: newTenant.id } : r));
        }
        
        setTenants(prev => prev.map(t => t.id === newTenant.id ? { ...t, ...newTenant } as Tenant : t));
        setNotification({ message: t('msgTenantUpdated') });

    } else {
        // Add Tenant
        const tenant: Tenant = {
          id: `t${Date.now()}`,
          name: newTenant.name!,
          email: newTenant.email || '',
          phone: newTenant.phone || '',
          roomId: newTenant.roomId,
          moveInDate: newTenant.moveInDate || new Date().toISOString().split('T')[0],
          rentAmount: newTenant.rentAmount,
          advanceBalance: Number(newTenant.advanceBalance) || 0,
          outstandingDues: Number(newTenant.outstandingDues) || 0,
          status: 'active',
        };
        
        // Update room status
        setRooms(prev => prev.map(r => r.id === tenant.roomId ? { ...r, status: 'occupied', tenantId: tenant.id } : r));
        setTenants(prev => [...prev, tenant]);
        setNotification({ message: t('msgTenantAdded') });
    }
    
    setIsTenantModalOpen(false);
    setNewTenant({});
    setTimeout(() => setNotification(null), 3000);
  };

  const handleEditTenant = (tenant: Tenant) => {
    setNewTenant(tenant);
    setIsTenantModalOpen(true);
  };

  const handleAddPayment = () => {
    if (!newPayment.tenantId) {
        setNotification({ message: "Please select a tenant", type: 'error' });
        setTimeout(() => setNotification(null), 3000);
        return;
    }
    if (!newPayment.amount) {
        setNotification({ message: "Please enter an amount", type: 'error' });
        setTimeout(() => setNotification(null), 3000);
        return;
    }

    const date = newPayment.date || new Date().toISOString().split('T')[0];

    const payment: Payment = {
      id: `p${Date.now()}`,
      tenantId: newPayment.tenantId,
      roomId: tenants.find(t => t.id === newPayment.tenantId)?.roomId || 'unknown',
      amount: Number(newPayment.amount),
      type: newPayment.type as any || 'rent',
      status: newPayment.status as any || 'paid',
      date: date,
      forMonth: newPayment.forMonth || 'Current',
      method: newPayment.method as any || 'cash',
      receiptNo: `RCP-${Date.now()}`,
      notes: newPayment.notes
    };
    
    setPayments(prev => [payment, ...prev]);
    setIsPaymentModalOpen(false);
    setNewPayment({ date: new Date().toISOString().split('T')[0] }); // Reset with date
    setNotification({ message: t('msgPaymentRecorded') });
    setTimeout(() => setNotification(null), 3000);
  };
  
  const handleSaveBill = () => {
    if(!newBill.tenantId || !newBill.amount) return;
    
    if (newBill.id) {
        // Edit existing bill
        setBills(prev => prev.map(b => b.id === newBill.id ? { ...b, ...newBill } as Bill : b));
        setNotification({ message: t('msgBillUpdated') });
    } else {
        // Add new bill
        const bill: Bill = {
            id: `b${Date.now()}`,
            tenantId: newBill.tenantId!,
            type: newBill.type as any || 'other',
            amount: Number(newBill.amount),
            status: 'pending',
            billDate: newBill.billDate || new Date().toISOString().split('T')[0],
            dueDate: newBill.dueDate || new Date().toISOString().split('T')[0],
            description: newBill.description
        }
        setBills(prev => [bill, ...prev]);
        setNotification({ message: t('msgBillAdded') });
    }
    
    setIsBillModalOpen(false);
    setNewBill({});
    setTimeout(() => setNotification(null), 3000);
  }

  const handleEditBill = (bill: Bill) => {
      setNewBill(bill);
      setIsBillModalOpen(true);
  }

  const handleMarkBillPaid = (id: string) => {
      setBills(prev => prev.map(b => b.id === id ? { ...b, status: 'paid' } : b));
      setNotification({ message: t('msgBillPaid') });
      setTimeout(() => setNotification(null), 3000);
  }

  // Generate and download receipt logic
  const downloadReceipt = (payment: Payment) => {
    const tenant = tenants.find(t => t.id === payment.tenantId);
    const room = rooms.find(r => r.id === payment.roomId);
    
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    if(!ctx) return;

    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 800, 400);

    // Decorative Bar
    ctx.fillStyle = '#2563EB';
    ctx.fillRect(0, 0, 20, 400);

    // Content
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 32px Inter, sans-serif';
    ctx.fillText('RentFlow Receipt', 60, 60);

    ctx.font = '16px Inter, sans-serif';
    ctx.fillStyle = '#64748b';
    ctx.fillText(`Receipt #: ${payment.receiptNo}`, 60, 90);
    ctx.fillText(`Date: ${payment.date}`, 60, 115);

    // Details Box
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(60, 150, 680, 200);
    ctx.strokeStyle = '#e2e8f0';
    ctx.strokeRect(60, 150, 680, 200);

    ctx.fillStyle = '#1e293b';
    ctx.font = '20px Inter, sans-serif';
    ctx.fillText(`Received from: ${tenant?.name || 'Unknown'}`, 90, 200);
    ctx.fillText(`Amount Paid: ৳${payment.amount.toLocaleString()}`, 90, 240);
    ctx.fillText(`Payment Type: ${payment.type.replace('_', ' ')}`, 90, 280);
    ctx.fillText(`For: Room ${room?.number || 'N/A'} - ${payment.forMonth}`, 90, 320);

    // Status Stamp
    ctx.save();
    ctx.translate(600, 80);
    ctx.rotate(Math.PI / -6);
    ctx.fillStyle = 'rgba(16, 185, 129, 0.1)';
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.rect(-70, -30, 140, 60);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#10B981';
    ctx.font = 'bold 24px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PAID', 0, 0);
    ctx.restore();

    // Trigger Download
    const link = document.createElement('a');
    link.download = `${payment.receiptNo}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleSendReminder = (tenant: Tenant) => {
    const totalDue = tenant.outstandingDues;
    const pendingBillsCount = bills.filter(b => b.tenantId === tenant.id && b.status === 'pending').length;
    
    if (totalDue === 0 && pendingBillsCount === 0) {
      setNotification({ message: `${t('msgNoDues')} ${tenant.name}.`, type: 'error' });
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    const message = `${t('msgReminderSent')} ${tenant.email} (Dues: ${formatCurrency(totalDue)})`;
    setNotification({ message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleViewTenantDetails = (tenant: Tenant) => {
    setSelectedTenant(tenant);
    setIsTenantDetailsModalOpen(true);
  };

  // Dashboard Calculations
  const totalRevenue = payments.reduce((acc, curr) => acc + curr.amount, 0);
  const occupiedRooms = rooms.filter(r => r.status === 'occupied').length;
  const outstandingDues = tenants.reduce((acc, curr) => acc + curr.outstandingDues, 0);
  const totalAdvance = tenants.reduce((acc, curr) => acc + curr.advanceBalance, 0);
  
  const pendingBillsTotal = bills.filter(b => b.status === 'pending').reduce((acc, curr) => acc + curr.amount, 0);
  const paidBillsTotal = bills.filter(b => b.status === 'paid').reduce((acc, curr) => acc + curr.amount, 0);


  if (!user) return <LoginView onLogin={handleLogin} lang={lang} setLang={handleLanguageChange} allTenants={tenants} />;

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar currentView={view} setView={setView} role={user.role} onLogout={handleLogout} lang={lang} setLang={handleLanguageChange} />
      
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <MobileHeader toggleSidebar={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />

        <main className="flex-1 p-6 overflow-y-auto">
          {/* Header Section */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 capitalize">
                {view === 'dashboard' ? (user.role === 'tenant' ? t('myAccount') : t('dashboard')) : t(view as any)}
              </h2>
              <p className="text-slate-500 text-sm">
                {view === 'dashboard' 
                  ? (user.role === 'tenant' ? t('welcomeBack') : t('overviewText')) 
                  : `${t('manageYour')} ${t(view as any)}`}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {user.role === 'owner' && view === 'rooms' && (
                <Button onClick={() => setIsRoomModalOpen(true)} icon={Plus}>{t('addRoom')}</Button>
              )}
              {user.role === 'owner' && view === 'tenants' && (
                <Button onClick={() => setIsTenantModalOpen(true)} icon={Plus}>{t('addTenant')}</Button>
              )}
              {user.role === 'owner' && view === 'payments' && (
                <Button onClick={() => setIsPaymentModalOpen(true)} icon={Plus}>{t('recordPayment')}</Button>
              )}
               {user.role === 'owner' && view === 'bills' && (
                <Button onClick={() => setIsBillModalOpen(true)} icon={Plus}>{t('addBill')}</Button>
              )}
              <div className="hidden md:flex items-center gap-3 pl-4 border-l border-slate-200">
                <div className="text-right hidden lg:block">
                  <p className="text-sm font-medium text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500 capitalize">{user.role}</p>
                </div>
                <img src={user.avatar || "https://picsum.photos/200"} alt="Profile" className="w-10 h-10 rounded-full border border-slate-200" />
              </div>
            </div>
          </header>

          {/* DASHBOARD VIEW */}
          {view === 'dashboard' && (
            user.role === 'owner' ? (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="flex items-center p-6">
                  <div className="p-3 rounded-full bg-blue-50 text-blue-600 mr-4">
                    <BedDouble className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">{t('totalRooms')}</p>
                    <h3 className="text-2xl font-bold text-slate-900">{rooms.length}</h3>
                    <p className="text-xs text-slate-400 mt-1">{occupiedRooms} {t('valOccupied')}, {rooms.length - occupiedRooms} {t('valVacant')}</p>
                  </div>
                </Card>
                <Card className="flex items-center p-6">
                  <div className="p-3 rounded-full bg-emerald-50 text-emerald-600 mr-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">{t('activeTenants')}</p>
                    <h3 className="text-2xl font-bold text-slate-900">{tenants.length}</h3>
                  </div>
                </Card>
                <Card className="flex items-center p-6">
                  <div className="p-3 rounded-full bg-amber-50 text-amber-600 mr-4">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">{t('outstandingDues')}</p>
                    <h3 className="text-2xl font-bold text-slate-900">{formatCurrency(outstandingDues)}</h3>
                  </div>
                </Card>
                <Card className="flex items-center p-6">
                  <div className="p-3 rounded-full bg-violet-50 text-violet-600 mr-4">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">{t('totalCollected')}</p>
                    <h3 className="text-2xl font-bold text-slate-900">{formatCurrency(totalRevenue)}</h3>
                  </div>
                </Card>
              </div>

              {/* Charts & Lists */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 {/* Room Overview List */}
                <div className="lg:col-span-2 space-y-6">
                   <Card>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-slate-800">{t('roomOverview')}</h3>
                        <button type="button" onClick={() => setView('rooms')} className="text-blue-600 text-sm hover:underline flex items-center">
                            {t('viewAll')} <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {rooms.slice(0, 4).map(room => {
                            const tenant = tenants.find(t => t.roomId === room.id);
                            return (
                                <div key={room.id} className="border border-slate-100 rounded-lg p-4 bg-slate-50/50">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-2">
                                            <BedDouble className="w-4 h-4 text-slate-400" />
                                            <span className="font-semibold text-slate-900">{room.number}</span>
                                        </div>
                                        <Badge variant={room.status === 'occupied' ? 'success' : 'neutral'}>
                                            {translateValue(room.status)}
                                        </Badge>
                                    </div>
                                    <div className="text-sm text-slate-500 mb-2">
                                        {tenant ? (
                                            <div className="flex items-center gap-2">
                                                <Users className="w-3 h-3" /> {tenant.name}
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-2">
                                                <Users className="w-3 h-3" /> {t('noTenant')}
                                            </div>
                                        )}
                                    </div>
                                    <div className="font-semibold text-blue-600">
                                        {formatCurrency(room.rentAmount)}<span className="text-xs text-slate-400 font-normal">/{t('month')}</span>
                                    </div>
                                </div>
                            )
                        })}
                        {rooms.length === 0 && <p className="text-slate-500 text-sm col-span-2 text-center py-4">No rooms added yet. Click 'Add Room' to start.</p>}
                    </div>
                   </Card>
                   
                   {/* Recent Payments Table */}
                   <Card noPadding>
                    <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                      <h3 className="font-bold text-slate-800">{t('recentPayments')}</h3>
                      <button type="button" onClick={() => setView('payments')} className="text-blue-600 text-sm hover:underline flex items-center">
                          {t('viewAll')} <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500">
                          <tr>
                            <th className="px-6 py-3 font-medium">{t('thTenant')}</th>
                            <th className="px-6 py-3 font-medium">{t('thRoom')}</th>
                            <th className="px-6 py-3 font-medium">{t('thAmount')}</th>
                            <th className="px-6 py-3 font-medium">{t('thStatus')}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {payments.slice(0, 5).map(payment => {
                            const tenant = tenants.find(t => t.id === payment.tenantId);
                            const room = rooms.find(r => r.id === payment.roomId);
                            return (
                              <tr key={payment.id} className="hover:bg-slate-50">
                                <td className="px-6 py-3 font-medium text-slate-900">{tenant?.name || 'Unknown'}</td>
                                <td className="px-6 py-3 text-slate-500">{room?.number}</td>
                                <td className="px-6 py-3 font-bold text-slate-800">{formatCurrency(payment.amount)}</td>
                                <td className="px-6 py-3">
                                  <Badge variant={payment.status === 'paid' ? 'success' : 'warning'}>{translateValue(payment.status)}</Badge>
                                </td>
                              </tr>
                            );
                          })}
                          {payments.length === 0 && <tr><td colSpan={4} className="px-6 py-4 text-center text-slate-500">No payments recorded yet.</td></tr>}
                        </tbody>
                      </table>
                    </div>
                  </Card>
                </div>

                <div className="space-y-6">
                  {/* Financial Summary Card */}
                  <Card>
                    <h3 className="font-bold text-slate-800 mb-6">{t('financialSummary')}</h3>
                    <div className="space-y-4">
                        <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-100">
                            <p className="text-sm text-emerald-700 font-medium">{t('advanceBalance')}</p>
                            <p className="text-2xl font-bold text-emerald-600 mt-1">{formatCurrency(totalAdvance)}</p>
                        </div>
                        <div className="p-4 rounded-lg bg-red-50 border border-red-100">
                            <p className="text-sm text-red-700 font-medium">{t('outstandingDues')}</p>
                            <p className="text-2xl font-bold text-red-600 mt-1">{formatCurrency(outstandingDues)}</p>
                        </div>
                        <div className="p-4 rounded-lg bg-amber-50 border border-amber-100">
                            <p className="text-sm text-amber-700 font-medium">{t('pendingBills')}</p>
                            <p className="text-2xl font-bold text-amber-600 mt-1">{bills.filter(b => b.status === 'pending').length}</p>
                        </div>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
            ) : (
             // Tenant Specific Dashboard View
             (() => {
                const myTenant = tenants.find(t => t.id === user.tenantId);
                const myBills = bills.filter(b => b.tenantId === user.tenantId);
                const myPayments = payments.filter(p => p.tenantId === user.tenantId);
                const overdueBills = myBills.filter(b => b.status === 'pending' && isBillOverdue(b.dueDate));
                const pendingBills = myBills.filter(b => b.status === 'pending' && !isBillOverdue(b.dueDate));
                
                return (
                  <div className="space-y-8">
                    {/* Notifications Section */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                      <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                        <Bell className="w-5 h-5 mr-2 text-blue-600" /> {t('notifications')}
                      </h3>
                      <div className="space-y-3">
                         {myTenant?.outstandingDues > 0 && (
                            <div className="flex items-start p-3 bg-red-50 text-red-800 rounded-lg border border-red-100">
                              <AlertCircle className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="font-semibold text-sm">{t('outstandingDues')}</p>
                                <p className="text-sm text-red-700">{t('notifOutstanding')} {formatCurrency(myTenant.outstandingDues)}.</p>
                              </div>
                            </div>
                         )}
                         {overdueBills.map(bill => (
                           <div key={bill.id} className="flex items-start p-3 bg-amber-50 text-amber-800 rounded-lg border border-amber-100">
                              <AlertTriangle className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="font-semibold text-sm">{t('overdueBill')}</p>
                                <p className="text-sm text-amber-700">
                                  {lang === 'en' 
                                    ? `Your ${translateValue(bill.type)} bill of ${formatCurrency(bill.amount)} was due on ${bill.dueDate}.`
                                    : `আপনার ${formatCurrency(bill.amount)} এর ${translateValue(bill.type)} বিল ${bill.dueDate} এ বকেয়া ছিল।`
                                  }
                                </p>
                              </div>
                           </div>
                         ))}
                         {pendingBills.length > 0 && (
                            <div className="flex items-start p-3 bg-blue-50 text-blue-800 rounded-lg border border-blue-100">
                              <FileText className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
                              <div>
                                <p className="font-semibold text-sm">{t('newBills')}</p>
                                <p className="text-sm text-blue-700">
                                  {lang === 'en'
                                   ? `You have ${pendingBills.length} ${t('notifNewBills')}`
                                   : `আপনার ${pendingBills.length} ${t('notifNewBills')}`
                                  }
                                </p>
                              </div>
                            </div>
                         )}
                         {myTenant?.outstandingDues === 0 && overdueBills.length === 0 && pendingBills.length === 0 && (
                            <div className="flex items-center p-3 bg-emerald-50 text-emerald-800 rounded-lg border border-emerald-100">
                              <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                              <p className="text-sm font-medium">{t('notifAllGood')}</p>
                            </div>
                         )}
                      </div>
                    </div>

                    {/* Financial Stats Grid for Tenant */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <Card className="flex items-center p-6 border-l-4 border-l-red-500">
                          <div className="p-3 rounded-full bg-red-50 text-red-600 mr-4">
                            <AlertCircle className="w-8 h-8" />
                          </div>
                          <div>
                            <p className="text-sm text-slate-500 font-medium">{t('cardDues')}</p>
                            <h3 className="text-3xl font-bold text-slate-900 mt-1">{formatCurrency(myTenant?.outstandingDues || 0)}</h3>
                            <p className="text-xs text-slate-400 mt-2">{t('immediatePayment')}</p>
                          </div>
                       </Card>

                       <Card className="flex items-center p-6 border-l-4 border-l-emerald-500">
                          <div className="p-3 rounded-full bg-emerald-50 text-emerald-600 mr-4">
                            <Wallet className="w-8 h-8" />
                          </div>
                          <div>
                            <p className="text-sm text-slate-500 font-medium">{t('cardAdvance')}</p>
                            <h3 className="text-3xl font-bold text-slate-900 mt-1">{formatCurrency(myTenant?.advanceBalance || 0)}</h3>
                            <p className="text-xs text-slate-400 mt-2">{t('securityDeposit')}</p>
                          </div>
                       </Card>
                    </div>

                    {/* My Bills Table */}
                    <Card noPadding>
                        <div className="px-6 py-4 border-b border-slate-100 font-bold text-slate-900 flex items-center">
                            <FileText className="w-5 h-5 mr-2 text-blue-600"/> {t('myBills')}
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 text-slate-500">
                                    <tr>
                                        <th className="px-6 py-3 font-medium text-slate-600">{t('thType')}</th>
                                        <th className="px-6 py-3 font-medium text-slate-600">{t('thDueDate')}</th>
                                        <th className="px-6 py-3 font-medium text-slate-600">{t('thAmount')}</th>
                                        <th className="px-6 py-3 font-medium text-slate-600">{t('thStatus')}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {myBills.map(bill => {
                                        const overdue = isBillOverdue(bill.dueDate) && bill.status === 'pending';
                                        return (
                                            <tr key={bill.id} className={overdue ? 'bg-red-50/10' : ''}>
                                                <td className="px-6 py-4 capitalize font-medium text-slate-900">{translateValue(bill.type)}</td>
                                                <td className={`px-6 py-4 ${overdue ? 'text-red-600 font-bold' : 'text-slate-600'}`}>{bill.dueDate}</td>
                                                <td className="px-6 py-4 font-bold text-slate-900">{formatCurrency(bill.amount)}</td>
                                                <td className="px-6 py-4">
                                                    <Badge variant={bill.status === 'paid' ? 'success' : 'warning'}>{translateValue(bill.status)}</Badge>
                                                    {overdue && <span className="ml-2 text-xs text-red-600 font-bold">{t('overdue')}</span>}
                                                </td>
                                            </tr>
                                        )
                                    })}
                                    {myBills.length === 0 && (
                                        <tr><td colSpan={4} className="px-6 py-8 text-center text-slate-400">{t('noBills')}</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    {/* Payment History Table */}
                    <Card noPadding>
                        <div className="px-6 py-4 border-b border-slate-100 font-bold text-slate-900 flex items-center">
                            <CreditCard className="w-5 h-5 mr-2 text-blue-600"/> {t('paymentHistory')}
                        </div>
                         <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-slate-50 text-slate-500">
                                    <tr>
                                        <th className="px-6 py-3 font-medium text-slate-600">{t('thDate')}</th>
                                        <th className="px-6 py-3 font-medium text-slate-600">{t('thType')}</th>
                                        <th className="px-6 py-3 font-medium text-slate-600">{t('thAmount')}</th>
                                        <th className="px-6 py-3 font-medium text-slate-600">{t('thReceipt')}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {myPayments.map(payment => (
                                        <tr key={payment.id}>
                                            <td className="px-6 py-4 text-slate-600">{payment.date}</td>
                                            <td className="px-6 py-4 capitalize text-slate-900">{translateValue(payment.type)}</td>
                                            <td className="px-6 py-4 font-bold text-slate-900">{formatCurrency(payment.amount)}</td>
                                            <td className="px-6 py-4">
                                                 <button 
                                                  type="button"
                                                  onClick={() => downloadReceipt(payment)}
                                                  className="text-blue-600 hover:text-blue-800 flex items-center text-xs font-medium"
                                                >
                                                  <Download className="w-3 h-3 mr-1" /> {payment.receiptNo}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {myPayments.length === 0 && (
                                        <tr><td colSpan={4} className="px-6 py-8 text-center text-slate-400">{t('noPayments')}</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                  </div>
                );
             })()
            )
          )}

          {/* ROOMS VIEW */}
          {view === 'rooms' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {rooms.map(room => {
                const tenant = tenants.find(t => t.roomId === room.id);
                return (
                  <Card key={room.id} className="relative group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                          <BedDouble className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 text-lg">{room.number}</h3>
                          <p className="text-xs text-slate-500">{t('floor')} {room.floor}</p>
                        </div>
                      </div>
                      <Badge variant={room.status === 'occupied' ? 'success' : 'neutral'}>{translateValue(room.status)}</Badge>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-sm text-slate-600">
                        <Users className="w-4 h-4 mr-2 text-slate-400" />
                        {tenant ? <span className="font-medium text-slate-900">{tenant.name}</span> : t('noTenant')}
                      </div>
                      <div className="flex items-center text-sm text-slate-600">
                        <DollarSign className="w-4 h-4 mr-2 text-slate-400" />
                        <span className="font-bold text-blue-600 text-lg">{formatCurrency(room.rentAmount)}</span>
                        <span className="text-xs text-slate-400 ml-1">/{t('month')}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4 border-t border-slate-100">
                      <Button variant="outline" size="sm" className="flex-1" icon={Edit} onClick={() => handleEditRoom(room)}>{t('edit')}</Button>
                      <button 
                        type="button"
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        onClick={() => confirmDelete('room', room.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </Card>
                );
              })}
              {rooms.length === 0 && (
                <div className="col-span-full text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <BedDouble className="w-8 h-8 text-slate-300" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900">No rooms added</h3>
                    <p className="text-slate-500 mt-1 mb-4">Get started by adding your first rental room.</p>
                    <Button onClick={() => setIsRoomModalOpen(true)} icon={Plus}>{t('addRoom')}</Button>
                </div>
              )}
            </div>
          )}

          {/* TENANTS VIEW */}
          {view === 'tenants' && (
            <div className="space-y-4">
               {/* Summary Cards for Tenants */}
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <Card className="flex items-center p-4">
                         <div className="p-3 bg-blue-50 text-blue-600 rounded-lg mr-4"><Users /></div>
                         <div><p className="text-sm font-medium text-slate-600">{t('activeTenants')}</p><h3 className="text-2xl font-bold text-slate-900">{tenants.length}</h3></div>
                    </Card>
                    <Card className="flex items-center p-4">
                         <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg mr-4"><CheckCircle /></div>
                         <div><p className="text-sm font-medium text-slate-600">{t('advanceBalance')}</p><h3 className="text-2xl font-bold text-slate-900">{formatCurrency(totalAdvance)}</h3></div>
                    </Card>
                    <Card className="flex items-center p-4">
                         <div className="p-3 bg-red-50 text-red-600 rounded-lg mr-4"><AlertCircle /></div>
                         <div><p className="text-sm font-medium text-slate-600">{t('outstandingDues')}</p><h3 className="text-2xl font-bold text-slate-900">{formatCurrency(outstandingDues)}</h3></div>
                    </Card>
               </div>

              {tenants.map(tenant => {
                const room = rooms.find(r => r.id === tenant.roomId);
                const hasPendingDues = tenant.outstandingDues > 0;
                const hasPendingBills = bills.some(b => b.tenantId === tenant.id && b.status === 'pending');

                return (
                  <Card key={tenant.id} className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-lg font-bold">
                        {tenant.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 
                            className="font-bold text-slate-900 cursor-pointer hover:text-blue-600 hover:underline transition-all"
                            onClick={() => handleViewTenantDetails(tenant)}
                          >
                            {tenant.name}
                          </h3>
                          <Badge variant="success">{t('valActive')}</Badge>
                          {(hasPendingDues || hasPendingBills) && (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              onClick={() => handleSendReminder(tenant)}
                              className="ml-2 border-amber-200 text-amber-700 hover:bg-amber-50 hover:border-amber-300 transition-colors"
                            >
                              <Bell className="w-3 h-3 mr-1" /> {t('sendReminder')}
                            </Button>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-x-4 text-sm text-slate-600 mt-1">
                          <span className="flex items-center"><Users className="w-3 h-3 mr-1" /> {tenant.phone}</span>
                          <span className="flex items-center"><Users className="w-3 h-3 mr-1" /> {tenant.email}</span>
                          <span className="flex items-center"><BedDouble className="w-3 h-3 mr-1" /> {t('room')} {room?.number}</span>
                          <span className="flex items-center"><FileText className="w-3 h-3 mr-1" /> Since {tenant.moveInDate}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-8 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-8">
                       <div>
                            <p className="text-xs font-medium text-slate-600">{t('cardAdvance')}</p>
                            <p className="font-bold text-emerald-600">{formatCurrency(tenant.advanceBalance)}</p>
                       </div>
                       <div>
                            <p className="text-xs font-medium text-slate-600">{t('cardDues')}</p>
                            <p className="font-bold text-red-600">{formatCurrency(tenant.outstandingDues)}</p>
                       </div>
                       <div className="flex gap-2">
                            <Button variant="outline" size="sm" icon={Edit} onClick={() => handleEditTenant(tenant)}>{t('edit')}</Button>
                            <button 
                                type="button"
                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100"
                                onClick={() => confirmDelete('tenant', tenant.id)}
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                       </div>
                    </div>
                  </Card>
                );
              })}
              {tenants.length === 0 && (
                <div className="col-span-full text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="w-8 h-8 text-slate-300" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-900">No tenants yet</h3>
                    <p className="text-slate-500 mt-1 mb-4">Add a tenant to start tracking rent and bills.</p>
                    <Button onClick={() => setIsTenantModalOpen(true)} icon={Plus}>{t('addTenant')}</Button>
                </div>
              )}
            </div>
          )}

          {/* PAYMENTS VIEW */}
          {view === 'payments' && (
            <Card noPadding>
              <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                  <input type="text" placeholder={t('phSearch')} className="w-full pl-10 pr-4 py-2 bg-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400" />
                </div>
                <div className="flex gap-2">
                  <select className="border border-slate-600 bg-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none">
                    <option>{t('optAllMonths')}</option>
                    <option>Nov 2024</option>
                    <option>Oct 2024</option>
                  </select>
                  <select className="border border-slate-600 bg-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none">
                    <option>{t('optAllTypes')}</option>
                    <option>{t('valRent')}</option>
                    <option>{t('valBill')}</option>
                    <option>{t('valAdvance')}</option>
                  </select>
                </div>
              </div>

               <div className="px-6 py-4 bg-slate-50 flex items-center gap-2">
                    <div className="p-2 bg-emerald-100 text-emerald-600 rounded">
                        <CreditCard className="w-5 h-5"/>
                    </div>
                    <div>
                        <p className="text-xs text-slate-500">{t('totalCollected')}</p>
                        <p className="text-xl font-bold text-emerald-600">{formatCurrency(totalRevenue)}</p>
                    </div>
               </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-white border-b border-slate-100 text-slate-500">
                    <tr>
                      <th className="px-6 py-3 font-medium">{t('thReceipt')}</th>
                      <th className="px-6 py-3 font-medium">{t('thTenant')}</th>
                      <th className="px-6 py-3 font-medium">{t('thRoom')}</th>
                      <th className="px-6 py-3 font-medium">{t('thAmount')}</th>
                      <th className="px-6 py-3 font-medium">{t('thType')}</th>
                      <th className="px-6 py-3 font-medium">{t('thDate')}</th>
                      <th className="px-6 py-3 font-medium">{t('thMethod')}</th>
                      <th className="px-6 py-3 font-medium">{t('thStatus')}</th>
                      <th className="px-6 py-3 font-medium">{t('thActions')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {payments.map(payment => {
                      const tenant = tenants.find(t => t.id === payment.tenantId);
                      const room = rooms.find(r => r.id === payment.roomId);
                      return (
                        <tr key={payment.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4 text-slate-400 font-mono text-xs">{payment.receiptNo}</td>
                          <td className="px-6 py-4 font-medium text-slate-900">{tenant?.name}</td>
                          <td className="px-6 py-4 text-slate-500">{room?.number}</td>
                          <td className="px-6 py-4 font-bold text-emerald-600">{formatCurrency(payment.amount)}</td>
                          <td className="px-6 py-4 capitalize text-slate-600">{translateValue(payment.type)}</td>
                          <td className="px-6 py-4 text-slate-500">{payment.date}</td>
                          <td className="px-6 py-4 capitalize text-slate-500">{translateValue(payment.method)}</td>
                          <td className="px-6 py-4">
                            <Badge variant={payment.status === 'paid' ? 'success' : payment.status === 'partial' ? 'warning' : 'danger'}>
                              {translateValue(payment.status)}
                            </Badge>
                          </td>
                          <td className="px-6 py-4">
                            <button 
                              type="button"
                              onClick={() => downloadReceipt(payment)}
                              className="text-slate-400 hover:text-blue-600 transition-colors"
                              title={t('downloadReceipt')}
                            >
                              <Download className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                     {payments.length === 0 && (
                        <tr><td colSpan={9} className="px-6 py-8 text-center text-slate-500 italic">No payments recorded yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

           {/* BILLS VIEW */}
           {view === 'bills' && (
            <div className="space-y-6">
                <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                      <input 
                        type="text" 
                        placeholder={t('phSearch')} 
                        className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <select className="px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>{t('optAllStatus')}</option>
                      <option>{t('valPaid')}</option>
                      <option>{t('valPending')}</option>
                    </select>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-red-50 p-4 rounded-xl border border-red-100 flex items-center gap-3">
                         <div className="p-2 bg-white rounded-lg shadow-sm text-red-500"><AlertCircle className="w-5 h-5"/></div>
                         <div><p className="text-xs text-red-600 uppercase font-bold">{t('pendingBills')}</p><p className="text-2xl font-bold text-red-700">{formatCurrency(pendingBillsTotal)}</p></div>
                    </div>
                    <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex items-center gap-3">
                         <div className="p-2 bg-white rounded-lg shadow-sm text-emerald-500"><CheckCircle className="w-5 h-5"/></div>
                         <div><p className="text-xs text-emerald-600 uppercase font-bold">{t('paidBills')}</p><p className="text-2xl font-bold text-emerald-700">{formatCurrency(paidBillsTotal)}</p></div>
                    </div>
                </div>

                <div className="space-y-4">
                    {bills.map(bill => {
                        const tenant = tenants.find(t => t.id === bill.tenantId);
                        const room = rooms.find(r => r.id === tenant?.roomId);
                        const icons = {
                            electricity: Zap,
                            water: Droplets,
                            internet: Wifi,
                            maintenance: Home,
                            other: FileText
                        }
                        const Icon = icons[bill.type] || FileText;
                        const overdue = isBillOverdue(bill.dueDate) && bill.status === 'pending';

                        return (
                            <Card key={bill.id} className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 ${overdue ? 'border-red-200 bg-red-50/20' : ''}`}>
                                <div className="flex items-start gap-4">
                                    <div className={`p-3 rounded-lg ${overdue ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-700'}`}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-bold text-slate-900 capitalize">{translateValue(bill.type)} {t('valBill')}</h3>
                                            <Badge variant={bill.status === 'paid' ? 'success' : 'warning'}>{translateValue(bill.status)}</Badge>
                                            {overdue && (
                                              <span className="flex items-center text-xs font-bold text-red-600 animate-pulse">
                                                <AlertTriangle className="w-3 h-3 mr-1" /> {t('overdue')}
                                              </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-slate-600 mt-1">{tenant?.name} • {t('room')} {room?.number}</p>
                                        <p className="text-xs text-slate-400 mt-1">{bill.description}</p>
                                        <p className={`text-xs mt-1 ${overdue ? 'text-red-600 font-semibold' : 'text-slate-500'}`}>{t('dueDate')}: {bill.dueDate}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 mt-4 sm:mt-0 w-full sm:w-auto justify-between sm:justify-end">
                                    <span className="text-xl font-bold text-slate-900">{formatCurrency(bill.amount)}</span>
                                    <div className="flex gap-2">
                                        {bill.status === 'pending' && (
                                            <Button variant="outline" size="sm" icon={CheckCircle} onClick={() => handleMarkBillPaid(bill.id)}>
                                                {t('markPaid')}
                                            </Button>
                                        )}
                                        <Button variant="ghost" size="sm" className="p-2" onClick={() => handleEditBill(bill)}>
                                            <Edit className="w-4 h-4" />
                                        </Button>
                                        <Button 
                                            variant="ghost" 
                                            size="sm" 
                                            className="p-2 text-red-500 hover:bg-red-50" 
                                            onClick={() => confirmDelete('bill', bill.id)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        )
                    })}
                     {bills.length === 0 && (
                        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                <FileText className="w-8 h-8 text-slate-300" />
                            </div>
                            <h3 className="text-lg font-medium text-slate-900">No bills recorded</h3>
                            <p className="text-slate-500 mt-1 mb-4">Create bills for your tenants.</p>
                            <Button onClick={() => setIsBillModalOpen(true)} icon={Plus}>{t('addBill')}</Button>
                        </div>
                     )}
                </div>
            </div>
           )}

        </main>
      </div>

      {/* --- NOTIFICATION TOAST --- */}
      <Toast 
        message={notification?.message || ''}
        type={notification?.type || 'success'}
        isVisible={!!notification}
        onClose={() => setNotification(null)}
      />

      {/* --- MODALS --- */}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, type: null, id: null })}
        title={t('modalConfirmDelete')}
        footer={
          <>
            <Button variant="outline" onClick={() => setDeleteConfirm({ isOpen: false, type: null, id: null })}>{t('cancel')}</Button>
            <Button variant="danger" onClick={executeDelete}>{t('delete')}</Button>
          </>
        }
      >
        <p className="text-slate-600">{t('msgDeleteConfirm')}</p>
      </Modal>

      {/* Add Room Modal */}
      <Modal isOpen={isRoomModalOpen} onClose={() => setIsRoomModalOpen(false)} title={newRoom.id ? t('modalEditRoom') : t('modalAddRoom')}>
        <div className="grid grid-cols-2 gap-4">
          <Input label={t('labelRoomNumber')} placeholder={t('phRoomNumber')} value={newRoom.number || ''} onChange={e => setNewRoom({...newRoom, number: e.target.value})} />
          <Input label={t('labelFloor')} type="number" placeholder={t('phFloor')} value={newRoom.floor || ''} onChange={e => setNewRoom({...newRoom, floor: Number(e.target.value)})} />
        </div>
        <Input label={t('labelMonthlyRent')} type="number" placeholder={t('phRent')} value={newRoom.rentAmount || ''} onChange={e => setNewRoom({...newRoom, rentAmount: Number(e.target.value)})} />
        <div className="mb-4">
            <Textarea 
              label={t('labelDescription')} 
              placeholder={t('phDesc')}
              rows={3} 
              value={newRoom.description || ''} 
              onChange={e => setNewRoom({...newRoom, description: e.target.value})}
            />
        </div>
        <div className="flex justify-end gap-3 mt-6">
            <Button variant="outline" onClick={() => setIsRoomModalOpen(false)}>{t('cancel')}</Button>
            <Button onClick={handleSaveRoom}>{newRoom.id ? t('save') : t('addRoom')}</Button>
        </div>
      </Modal>

      {/* Add Tenant Modal */}
      <Modal isOpen={isTenantModalOpen} onClose={() => setIsTenantModalOpen(false)} title={newTenant.id ? t('modalEditTenant') : t('modalAddTenant')}>
        <Input label={t('labelFullName')} placeholder={t('phName')} value={newTenant.name || ''} onChange={e => setNewTenant({...newTenant, name: e.target.value})} />
        <div className="grid grid-cols-2 gap-4">
            <Input label={t('labelEmail')} placeholder={t('phEmail')} value={newTenant.email || ''} onChange={e => setNewTenant({...newTenant, email: e.target.value})} />
            <Input label={t('labelPhone')} placeholder={t('phPhone')} value={newTenant.phone || ''} onChange={e => setNewTenant({...newTenant, phone: e.target.value})} />
        </div>
        <div className="grid grid-cols-2 gap-4">
            <Select 
                label={t('labelAssignRoom')}
                options={[
                  {value: '', label: t('optSelectRoom')}, 
                  // Include vacant rooms AND the current tenant's room if editing
                  ...rooms.filter(r => r.status === 'vacant' || (newTenant.id && r.id === newTenant.roomId)).map(r => ({value: r.id, label: `${t('room')} ${r.number} (${t('floor')} ${r.floor})`}))
                ]} 
                value={newTenant.roomId || ''}
                onChange={e => setNewTenant({...newTenant, roomId: e.target.value})}
            />
             <Input label={t('labelCustomRent')} placeholder={t('phCustomRent')} type="number" value={newTenant.rentAmount || ''} onChange={e => setNewTenant({...newTenant, rentAmount: Number(e.target.value)})} />
        </div>
        <div className="grid grid-cols-2 gap-4">
            <Input label={t('labelMoveInDate')} type="date" value={newTenant.moveInDate || ''} onChange={e => setNewTenant({...newTenant, moveInDate: e.target.value})} />
            <Input label={t('labelIdProof')} placeholder={t('phId')} value={newTenant.idProof || ''} onChange={e => setNewTenant({...newTenant, idProof: e.target.value})} />
        </div>
        <div className="grid grid-cols-2 gap-4">
            <Input label={t('labelAdvance')} type="number" placeholder="0" value={newTenant.advanceBalance || ''} onChange={e => setNewTenant({...newTenant, advanceBalance: Number(e.target.value)})} />
            <Input label={t('labelDues')} type="number" placeholder="0" value={newTenant.outstandingDues || ''} onChange={e => setNewTenant({...newTenant, outstandingDues: Number(e.target.value)})} />
        </div>
        <Input label={t('labelEmergency')} placeholder={t('phEmergency')} value={newTenant.emergencyContact || ''} onChange={e => setNewTenant({...newTenant, emergencyContact: e.target.value})} />
        <div className="flex justify-end gap-3 mt-6">
            <Button variant="outline" onClick={() => setIsTenantModalOpen(false)}>{t('cancel')}</Button>
            <Button onClick={handleSaveTenant}>{newTenant.id ? t('save') : t('addTenant')}</Button>
        </div>
      </Modal>

      {/* Record Payment Modal */}
      <Modal isOpen={isPaymentModalOpen} onClose={() => setIsPaymentModalOpen(false)} title={t('modalRecordPayment')}>
        <Select 
            label={`${t('thTenant')} *`} 
            options={[{value: '', label: t('optSelectTenant')}, ...tenants.map(t => ({value: t.id, label: t.name}))]} 
            value={newPayment.tenantId || ''}
            onChange={e => setNewPayment({...newPayment, tenantId: e.target.value})}
        />
        <div className="grid grid-cols-2 gap-4">
            <Input label={t('labelAmount')} type="number" placeholder={t('phRent')} value={newPayment.amount || ''} onChange={e => setNewPayment({...newPayment, amount: Number(e.target.value)})} />
            <Select 
                label={`${t('labelPaymentType')} *`} 
                options={[{value: 'rent', label: t('valRent')}, {value: 'bill', label: t('valBill')}, {value: 'advance', label: t('valAdvance')}, {value: 'security_deposit', label: t('valSecurity')}]} 
                value={newPayment.type || 'rent'}
                onChange={e => setNewPayment({...newPayment, type: e.target.value as any})}
            />
        </div>
        <div className="grid grid-cols-2 gap-4">
            <Select 
                label={t('labelForMonth')}
                options={['November 2025', 'October 2025', 'September 2025'].map(m => ({value: m, label: m}))}
                value={newPayment.forMonth}
                onChange={e => setNewPayment({...newPayment, forMonth: e.target.value})}
            />
            <Input label={t('labelPaymentDate')} type="date" value={newPayment.date || ''} onChange={e => setNewPayment({...newPayment, date: e.target.value})} />
        </div>
        <div className="grid grid-cols-2 gap-4">
             <Select 
                label={t('labelPaymentMethod')}
                options={[{value: 'cash', label: t('valCash')}, {value: 'upi', label: t('valUpi')}, {value: 'bank_transfer', label: t('valBank')}]} 
                value={newPayment.method || 'cash'}
                onChange={e => setNewPayment({...newPayment, method: e.target.value as any})}
            />
             <Select 
                label={t('labelStatus')}
                options={[{value: 'paid', label: t('valPaid')}, {value: 'partial', label: t('valPartial')}, {value: 'pending', label: t('valPending')}]} 
                value={newPayment.status || 'paid'}
                onChange={e => setNewPayment({...newPayment, status: e.target.value as any})}
            />
        </div>
        <div className="mb-4">
            <Textarea 
              label={t('labelNotes')}
              placeholder={t('phNotes')}
              rows={2}
              value={newPayment.notes || ''} 
              onChange={e => setNewPayment({...newPayment, notes: e.target.value})}
            />
        </div>
        <div className="flex justify-end gap-3 mt-6">
            <Button variant="outline" onClick={() => setIsPaymentModalOpen(false)}>{t('cancel')}</Button>
            <Button onClick={handleAddPayment}>{t('recordPayment')}</Button>
        </div>
      </Modal>

      {/* Add/Edit Bill Modal */}
       <Modal isOpen={isBillModalOpen} onClose={() => setIsBillModalOpen(false)} title={newBill.id ? t('modalEditBill') : t('modalAddBill')}>
        <Select 
            label={`${t('thTenant')} *`}
            options={[{value: '', label: t('optSelectTenant')}, ...tenants.map(t => ({value: t.id, label: t.name}))]} 
            value={newBill.tenantId || ''}
            onChange={e => setNewBill({...newBill, tenantId: e.target.value})}
        />
        <div className="grid grid-cols-2 gap-4">
            <Select 
                label={`${t('labelBillType')} *`}
                options={[{value: 'electricity', label: t('valElectricity')}, {value: 'water', label: t('valWater')}, {value: 'internet', label: t('valInternet')}, {value: 'maintenance', label: t('valMaintenance')}]} 
                value={newBill.type || 'electricity'}
                onChange={e => setNewBill({...newBill, type: e.target.value as any})}
            />
            <Input label={t('labelAmount')} type="number" placeholder="500" value={newBill.amount || ''} onChange={e => setNewBill({...newBill, amount: Number(e.target.value)})} />
        </div>
        <div className="grid grid-cols-2 gap-4">
            <Select 
                label={t('labelBillMonth')}
                options={['November 2025', 'October 2025'].map(m => ({value: m, label: m}))}
            />
            <Input label={t('labelDueDate')} type="date" value={newBill.dueDate || ''} onChange={e => setNewBill({...newBill, dueDate: e.target.value})} />
        </div>
        <div className="mb-4">
            <Textarea 
              label={t('labelDescription')}
              placeholder={t('phBillDesc')}
              rows={2} 
              value={newBill.description || ''} 
              onChange={e => setNewBill({...newBill, description: e.target.value})}
            />
        </div>
        <div className="flex justify-end gap-3 mt-6">
            <Button variant="outline" onClick={() => setIsBillModalOpen(false)}>{t('cancel')}</Button>
            <Button onClick={handleSaveBill}>{newBill.id ? t('save') : t('addBill')}</Button>
        </div>
      </Modal>

      {/* Tenant Details Modal */}
      <Modal 
        isOpen={isTenantDetailsModalOpen} 
        onClose={() => setIsTenantDetailsModalOpen(false)} 
        title={selectedTenant ? `${t('modalTenantDetails')}: ${selectedTenant.name}` : t('modalTenantDetails')}
      >
        {selectedTenant && (
            <div className="space-y-6">
                {/* Personal Info */}
                <div className="grid grid-cols-2 gap-4 text-sm bg-slate-50 p-4 rounded-xl">
                    <div>
                        <p className="text-slate-500 mb-1">{t('labelEmail')}</p>
                        <p className="font-medium text-slate-800 break-all">{selectedTenant.email}</p>
                    </div>
                    <div>
                        <p className="text-slate-500 mb-1">{t('labelPhone')}</p>
                        <p className="font-medium text-slate-800">{selectedTenant.phone}</p>
                    </div>
                    <div>
                        <p className="text-slate-500 mb-1">{t('labelMoveInDate')}</p>
                        <p className="font-medium text-slate-800">{selectedTenant.moveInDate}</p>
                    </div>
                    <div>
                        <p className="text-slate-500 mb-1">{t('labelStatus')}</p>
                        <Badge variant={selectedTenant.status === 'active' ? 'success' : 'neutral'}>{translateValue(selectedTenant.status)}</Badge>
                    </div>
                </div>

                {/* Financials Summary */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                        <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide">{t('cardAdvance')}</p>
                        <p className="text-xl font-bold text-emerald-700 mt-1">{formatCurrency(selectedTenant.advanceBalance)}</p>
                    </div>
                    <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                        <p className="text-xs font-bold text-red-700 uppercase tracking-wide">{t('cardDues')}</p>
                        <p className="text-xl font-bold text-red-700 mt-1">{formatCurrency(selectedTenant.outstandingDues)}</p>
                    </div>
                </div>

                {/* Room Info */}
                <div className="p-4 border border-slate-200 rounded-xl">
                    <h4 className="font-bold text-slate-900 mb-3 flex items-center text-sm">
                        <BedDouble className="w-4 h-4 mr-2 text-blue-600"/> {t('cardAssignedRoom')}
                    </h4>
                    {(() => {
                        const room = rooms.find(r => r.id === selectedTenant.roomId);
                        return room ? (
                            <div className="flex justify-between items-center text-sm">
                                <div>
                                    <span className="font-bold text-lg text-slate-800">{room.number}</span>
                                    <span className="text-slate-500 ml-2">({t('floor')} {room.floor})</span>
                                </div>
                                <div className="text-right">
                                    <span className="font-bold text-blue-600">{formatCurrency(selectedTenant.rentAmount || room.rentAmount)}</span>
                                    <span className="text-xs text-slate-400">/{t('month')}</span>
                                </div>
                            </div>
                        ) : <p className="text-slate-500 text-sm">{t('noTenant')}</p>;
                    })()}
                </div>

                {/* Outstanding Bills */}
                <div>
                    <h4 className="font-bold text-slate-900 mb-3 flex items-center text-sm">
                        <AlertCircle className="w-4 h-4 mr-2 text-amber-600"/> {t('cardOutstandingBills')}
                    </h4>
                    <div className="border border-slate-200 rounded-xl overflow-hidden">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500">
                                <tr>
                                    <th className="px-4 py-2 font-medium">{t('thType')}</th>
                                    <th className="px-4 py-2 font-medium">{t('thDueDate')}</th>
                                    <th className="px-4 py-2 font-medium text-right">{t('thAmount')}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {bills.filter(b => b.tenantId === selectedTenant.id && b.status === 'pending').map(bill => (
                                    <tr key={bill.id}>
                                        <td className="px-4 py-2 capitalize text-slate-800">{translateValue(bill.type)}</td>
                                        <td className="px-4 py-2 text-slate-600">{bill.dueDate}</td>
                                        <td className="px-4 py-2 text-right font-medium text-slate-800">{formatCurrency(bill.amount)}</td>
                                    </tr>
                                ))}
                                {bills.filter(b => b.tenantId === selectedTenant.id && b.status === 'pending').length === 0 && (
                                    <tr><td colSpan={3} className="px-4 py-3 text-center text-slate-500 italic">{t('noBills')}</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Payment History */}
                <div>
                    <h4 className="font-bold text-slate-900 mb-3 flex items-center text-sm">
                        <Clock className="w-4 h-4 mr-2 text-blue-600"/> {t('cardRecentHistory')}
                    </h4>
                    <div className="border border-slate-200 rounded-xl overflow-hidden max-h-48 overflow-y-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500 sticky top-0">
                                <tr>
                                    <th className="px-4 py-2 font-medium">{t('thDate')}</th>
                                    <th className="px-4 py-2 font-medium">{t('thType')}</th>
                                    <th className="px-4 py-2 font-medium text-right">{t('thAmount')}</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {payments.filter(p => p.tenantId === selectedTenant.id).slice(0, 10).map(payment => (
                                    <tr key={payment.id}>
                                        <td className="px-4 py-2 text-slate-600">{payment.date}</td>
                                        <td className="px-4 py-2 capitalize text-slate-800">{translateValue(payment.type)}</td>
                                        <td className="px-4 py-2 text-right font-medium text-emerald-600">{formatCurrency(payment.amount)}</td>
                                    </tr>
                                ))}
                                {payments.filter(p => p.tenantId === selectedTenant.id).length === 0 && (
                                    <tr><td colSpan={3} className="px-4 py-3 text-center text-slate-500 italic">{t('noPayments')}</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        )}
      </Modal>

    </div>
  );
}
