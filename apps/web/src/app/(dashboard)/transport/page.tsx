'use client';

import React, { useState } from 'react';
import {
  Bus,
  Plus,
  Users,
  MapPin,
  Phone,
  Shield,
  CheckCircle,
  AlertCircle,
  Clock,
  Search,
  ArrowRight,
  X,
  CreditCard,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface VehicleItem {
  id: string;
  plateNumber: string;
  model: string;
  capacity: number;
  assignedRoute: string;
  driverName: string;
  status: 'ACTIVE' | 'MAINTENANCE' | 'INACTIVE';
}

interface RouteItem {
  id: string;
  routeName: string;
  departureTime: string;
  pickupPoints: string[];
  vehiclePlate: string;
  driverName: string;
  enrolledStudents: number;
  maxCapacity: number;
}

interface StudentPassenger {
  id: string;
  studentName: string;
  admissionNumber: string;
  gradeLevel: string;
  pickupPoint: string;
  routeId: string;
  parentPhone: string;
  monthlyFee: number;
}

const INITIAL_VEHICLES: VehicleItem[] = [
  {
    id: 'veh-01',
    plateNumber: '3-AA-A20171',
    model: 'Toyota Coaster (30 Seats)',
    capacity: 30,
    assignedRoute: 'Route 1: Megenagna - Bole - Menelik II',
    driverName: 'Tadesse Worku',
    status: 'ACTIVE',
  },
  {
    id: 'veh-02',
    plateNumber: '3-AA-A20172',
    model: 'Toyota Coaster (30 Seats)',
    capacity: 30,
    assignedRoute: 'Route 2: CMC - Ayat - Kazanchis',
    driverName: 'Kassahun Bekele',
    status: 'ACTIVE',
  },
  {
    id: 'veh-03',
    plateNumber: '3-AA-B44019',
    model: 'Isuzu NPR Bus (45 Seats)',
    capacity: 45,
    assignedRoute: 'Route 3: Saris - Gotera - Mexico - Piazza',
    driverName: 'Mulugeta Tesfaye',
    status: 'ACTIVE',
  },
  {
    id: 'veh-04',
    plateNumber: '3-AA-C11984',
    model: 'Toyota HiAce Minibus (14 Seats)',
    capacity: 14,
    assignedRoute: 'Staff Shuttle & Emergency Relief',
    driverName: 'Getnet Hailu',
    status: 'MAINTENANCE',
  },
];

const INITIAL_ROUTES: RouteItem[] = [
  {
    id: 'rt-01',
    routeName: 'Route 1: Megenagna - Bole - Menelik II',
    departureTime: '06:45 AM',
    pickupPoints: ['Megenagna Square', 'Bole Medhanialem', 'Olympia', 'St. Urael', 'School Gate'],
    vehiclePlate: '3-AA-A20171',
    driverName: 'Tadesse Worku (+251911445566)',
    enrolledStudents: 28,
    maxCapacity: 30,
  },
  {
    id: 'rt-02',
    routeName: 'Route 2: CMC - Ayat - Kazanchis',
    departureTime: '06:30 AM',
    pickupPoints: ['Ayat Roundabout', 'CMC Michael', 'Megenagna', 'Kazanchis', 'School Gate'],
    vehiclePlate: '3-AA-A20172',
    driverName: 'Kassahun Bekele (+251912889900)',
    enrolledStudents: 30,
    maxCapacity: 30,
  },
  {
    id: 'rt-03',
    routeName: 'Route 3: Saris - Gotera - Mexico - Piazza',
    departureTime: '06:40 AM',
    pickupPoints: ['Saris Abo', 'Gotera Interchange', 'Mexico Square', 'Churchill Ave', 'School Gate'],
    vehiclePlate: '3-AA-B44019',
    driverName: 'Mulugeta Tesfaye (+251911001122)',
    enrolledStudents: 39,
    maxCapacity: 45,
  },
];

const INITIAL_PASSENGERS: StudentPassenger[] = [
  {
    id: 'pass-01',
    studentName: 'Abebe Bikila Worku',
    admissionNumber: 'ADM/2017/042',
    gradeLevel: 'Grade 11-Nat-A',
    pickupPoint: 'Bole Medhanialem',
    routeId: 'rt-01',
    parentPhone: '+251911334455',
    monthlyFee: 1500,
  },
  {
    id: 'pass-02',
    studentName: 'Hirut Girma Tadesse',
    admissionNumber: 'ADM/2017/105',
    gradeLevel: 'Grade 10-B',
    pickupPoint: 'CMC Michael',
    routeId: 'rt-02',
    parentPhone: '+251922778899',
    monthlyFee: 1600,
  },
  {
    id: 'pass-03',
    studentName: 'Chala Kebede Gudina',
    admissionNumber: 'ADM/2017/092',
    gradeLevel: 'Grade 12-Soc-A',
    pickupPoint: 'Mexico Square',
    routeId: 'rt-03',
    parentPhone: '+251933556677',
    monthlyFee: 1400,
  },
];

export default function TransportPage() {
  const { t, locale } = useI18n();
  const isAmharic = locale === 'am';

  const [activeTab, setActiveTab] = useState<'routes' | 'fleet' | 'passengers'>('routes');
  const [routes, setRoutes] = useState<RouteItem[]>(INITIAL_ROUTES);
  const [vehicles, setVehicles] = useState<VehicleItem[]>(INITIAL_VEHICLES);
  const [passengers, setPassengers] = useState<StudentPassenger[]>(INITIAL_PASSENGERS);

  // Assign Student Modal
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [studentAdmission, setStudentAdmission] = useState('');
  const [studentName, setStudentName] = useState('');
  const [selectedRouteId, setSelectedRouteId] = useState(routes[0].id);
  const [selectedPickup, setSelectedPickup] = useState(routes[0].pickupPoints[0]);
  const [parentPhone, setParentPhone] = useState('');

  const totalSeats = vehicles.reduce((acc, v) => acc + v.capacity, 0);
  const totalEnrolled = passengers.length;

  const handleAssignStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentAdmission || !studentName) return;

    const newPassenger: StudentPassenger = {
      id: `pass-${Date.now()}`,
      studentName,
      admissionNumber: studentAdmission,
      gradeLevel: 'Grade 10-A',
      pickupPoint: selectedPickup,
      routeId: selectedRouteId,
      parentPhone: parentPhone || '+251911000000',
      monthlyFee: 1500,
    };

    setPassengers([newPassenger, ...passengers]);

    // Update route enrolled count
    setRoutes(
      routes.map((r) =>
        r.id === selectedRouteId
          ? { ...r, enrolledStudents: r.enrolledStudents + 1 }
          : r,
      ),
    );

    setIsAssignModalOpen(false);
    setStudentAdmission('');
    setStudentName('');
    setParentPhone('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Bus className="w-7 h-7 text-amber-600" />
            {isAmharic ? 'የትራንስፖርት እና አውቶቡስ አስተዳደር' : 'School Transport & Fleet Operations'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isAmharic
              ? 'የአውቶቡስ መስመሮች፣ የተሸከርካሪዎች ቁጥጥር እና የተማሪዎች የጉዞ ምደባ'
              : 'School bus fleet management, designated routes, and student passenger dispatch'}
          </p>
        </div>
        <button
          onClick={() => setIsAssignModalOpen(true)}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          {isAmharic ? 'ተማሪ ለጉዞ መዝግብ' : 'Assign Student to Bus'}
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {isAmharic ? 'አጠቃላይ አውቶቡሶች' : 'Active Fleet'}
            </p>
            <p className="text-2xl font-bold mt-1 text-foreground">
              {vehicles.filter((v) => v.status === 'ACTIVE').length} / {vehicles.length}
            </p>
            <span className="text-xs text-emerald-600 font-medium">
              {vehicles.filter((v) => v.status === 'ACTIVE').length} {isAmharic ? 'በአገልግሎት ላይ' : 'Operational'}
            </span>
          </div>
          <div className="w-12 h-12 bg-amber-50 dark:bg-amber-950/50 rounded-xl flex items-center justify-center text-amber-600">
            <Bus className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-card border rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {isAmharic ? 'የአውቶቡስ መስመሮች' : 'Designated Routes'}
            </p>
            <p className="text-2xl font-bold mt-1 text-foreground">{routes.length}</p>
            <span className="text-xs text-muted-foreground">Addis Ababa Metropolitan</span>
          </div>
          <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/50 rounded-xl flex items-center justify-center text-blue-600">
            <MapPin className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-card border rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {isAmharic ? 'የተመዘገቡ ተሳፋሪዎች' : 'Assigned Students'}
            </p>
            <p className="text-2xl font-bold mt-1 text-foreground">
              {routes.reduce((acc, r) => acc + r.enrolledStudents, 0)}
            </p>
            <span className="text-xs text-emerald-600 font-medium">
              {Math.round((routes.reduce((acc, r) => acc + r.enrolledStudents, 0) / totalSeats) * 100)}% {isAmharic ? 'የመቀመጫ ምጣኔ' : 'Seat Utilization'}
            </span>
          </div>
          <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl flex items-center justify-center text-emerald-600">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-card border rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {isAmharic ? 'የወር የትራንስፖርት ገቢ' : 'Monthly Bus Revenue'}
            </p>
            <p className="text-2xl font-bold mt-1 text-foreground">
              {(routes.reduce((acc, r) => acc + r.enrolledStudents, 0) * 1500).toLocaleString()} ETB
            </p>
            <span className="text-xs text-muted-foreground">1,500 ETB / student / mo</span>
          </div>
          <div className="w-12 h-12 bg-purple-50 dark:bg-purple-950/50 rounded-xl flex items-center justify-center text-purple-600">
            <CreditCard className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b flex items-center gap-4">
        <button
          onClick={() => setActiveTab('routes')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'routes'
              ? 'border-amber-600 text-amber-600'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          {isAmharic ? 'የአውቶቡስ መስመሮች' : 'Bus Routes'} ({routes.length})
        </button>
        <button
          onClick={() => setActiveTab('fleet')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'fleet'
              ? 'border-amber-600 text-amber-600'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          {isAmharic ? 'የተሸከርካሪዎች ዝርዝር' : 'Fleet & Drivers'} ({vehicles.length})
        </button>
        <button
          onClick={() => setActiveTab('passengers')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'passengers'
              ? 'border-amber-600 text-amber-600'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          {isAmharic ? 'የተሳፋሪ ተማሪዎች ዝርዝር' : 'Passenger Manifest'} ({passengers.length})
        </button>
      </div>

      {/* TAB 1: BUS ROUTES */}
      {activeTab === 'routes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {routes.map((rt) => {
            const isFull = rt.enrolledStudents >= rt.maxCapacity;

            return (
              <div
                key={rt.id}
                className="bg-card border rounded-2xl p-5 shadow-sm hover:border-amber-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="px-3 py-1 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold text-xs rounded-full border border-amber-200 dark:border-amber-800">
                      {rt.departureTime}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        isFull
                          ? 'bg-red-50 text-red-700 dark:bg-red-900/50 dark:text-red-300'
                          : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'
                      }`}
                    >
                      {isFull ? (isAmharic ? 'ሞልቷል' : 'Full') : `${rt.maxCapacity - rt.enrolledStudents} seats left`}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-foreground mt-3">{rt.routeName}</h3>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                    <Bus className="w-3.5 h-3.5 text-muted-foreground" />
                    Plate: {rt.vehiclePlate}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-muted-foreground" />
                    Driver: {rt.driverName}
                  </p>

                  {/* Pickup Points Timeline */}
                  <div className="mt-4 pt-3 border-t">
                    <p className="text-xs font-bold text-muted-foreground mb-2 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {isAmharic ? 'የመጫኛ ጣቢያዎች' : 'Pickup Stations'}:
                    </p>
                    <div className="space-y-1.5 pl-2 border-l-2 border-amber-200 dark:border-amber-900">
                      {rt.pickupPoints.map((point, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                          <span className="text-foreground">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t flex items-center justify-between text-xs">
                  <div>
                    <span className="text-muted-foreground">{isAmharic ? 'ተሳፋሪ' : 'Students'}: </span>
                    <span className="font-bold text-foreground">
                      {rt.enrolledStudents} / {rt.maxCapacity}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedRouteId(rt.id);
                      setSelectedPickup(rt.pickupPoints[0]);
                      setIsAssignModalOpen(true);
                    }}
                    disabled={isFull}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                      isFull
                        ? 'bg-muted text-muted-foreground cursor-not-allowed'
                        : 'bg-amber-600 hover:bg-amber-700 text-white'
                    }`}
                  >
                    {isAmharic ? 'ተማሪ መዝግብ' : 'Assign Student'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: FLEET & DRIVERS */}
      {activeTab === 'fleet' && (
        <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 border-b text-xs text-muted-foreground uppercase font-semibold">
              <tr>
                <th className="px-4 py-3">{isAmharic ? 'ታርጋ & ሞዴል' : 'Vehicle Plate & Model'}</th>
                <th className="px-4 py-3">{isAmharic ? 'የመቀመጫ ብዛት' : 'Seating Capacity'}</th>
                <th className="px-4 py-3">{isAmharic ? 'የተመደበለት መስመር' : 'Assigned Route'}</th>
                <th className="px-4 py-3">{isAmharic ? 'አሽከርካሪ' : 'Designated Driver'}</th>
                <th className="px-4 py-3">{isAmharic ? 'ሁኔታ' : 'Operational Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {vehicles.map((v) => (
                <tr key={v.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-foreground">{v.plateNumber}</p>
                    <span className="text-xs text-muted-foreground">{v.model}</span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-foreground">
                    {v.capacity} {isAmharic ? 'ወንበሮች' : 'seats'}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-foreground font-medium">
                    {v.assignedRoute}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-foreground">
                    {v.driverName}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`px-2.5 py-1 text-xs rounded-full font-bold ${
                        v.status === 'ACTIVE'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                      }`}
                    >
                      {v.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: PASSENGER MANIFEST */}
      {activeTab === 'passengers' && (
        <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 border-b text-xs text-muted-foreground uppercase font-semibold">
              <tr>
                <th className="px-4 py-3">{isAmharic ? 'ተማሪ & የመታወቂያ ቁጥር' : 'Student & Admission'}</th>
                <th className="px-4 py-3">{isAmharic ? 'ክፍል' : 'Grade / Section'}</th>
                <th className="px-4 py-3">{isAmharic ? 'የመጫኛ ጣቢያ' : 'Pickup Station'}</th>
                <th className="px-4 py-3">{isAmharic ? 'የወላጅ ስልክ' : 'Parent Contact'}</th>
                <th className="px-4 py-3">{isAmharic ? 'የወር ክፍያ' : 'Monthly Fee'}</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {passengers.map((p) => (
                <tr key={p.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-foreground">{p.studentName}</p>
                    <span className="text-xs font-mono text-muted-foreground">{p.admissionNumber}</span>
                  </td>
                  <td className="px-4 py-3.5 text-xs font-medium text-foreground">
                    {p.gradeLevel}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-foreground">
                      <MapPin className="w-3.5 h-3.5 text-amber-600" />
                      {p.pickupPoint}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs font-mono text-foreground">
                    {p.parentPhone}
                  </td>
                  <td className="px-4 py-3.5 font-bold text-foreground text-xs">
                    {p.monthlyFee.toLocaleString()} ETB
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ASSIGN STUDENT MODAL */}
      {isAssignModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-card border rounded-2xl w-full max-w-md p-6 shadow-xl relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setIsAssignModalOpen(false)}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Bus className="w-5 h-5 text-amber-600" />
              {isAmharic ? 'ተማሪ ለትምህርት ቤት አውቶቡስ መመደቢያ' : 'Assign Student to Bus Route'}
            </h3>

            <form onSubmit={handleAssignStudent} className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  {isAmharic ? 'የተማሪ ሙሉ ስም' : 'Student Full Name'}
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Kidus Solomon"
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  {isAmharic ? 'የተማሪ መታወቂያ' : 'Admission Number'}
                </label>
                <input
                  type="text"
                  required
                  value={studentAdmission}
                  onChange={(e) => setStudentAdmission(e.target.value)}
                  placeholder="ADM/2017/140"
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  {isAmharic ? 'የአውቶቡስ መስመር' : 'Select Bus Route'}
                </label>
                <select
                  value={selectedRouteId}
                  onChange={(e) => {
                    setSelectedRouteId(e.target.value);
                    const found = routes.find((r) => r.id === e.target.value);
                    if (found) setSelectedPickup(found.pickupPoints[0]);
                  }}
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.routeName} ({r.maxCapacity - r.enrolledStudents} seats left)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  {isAmharic ? 'የመጫኛ ጣቢያ' : 'Designated Pickup Station'}
                </label>
                <select
                  value={selectedPickup}
                  onChange={(e) => setSelectedPickup(e.target.value)}
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {routes
                    .find((r) => r.id === selectedRouteId)
                    ?.pickupPoints.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  {isAmharic ? 'የአስቸኳይ ጊዜ የወላጅ ስልክ' : 'Parent Emergency Phone'}
                </label>
                <input
                  type="text"
                  value={parentPhone}
                  onChange={(e) => setParentPhone(e.target.value)}
                  placeholder="+251911445566"
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAssignModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium border rounded-lg hover:bg-muted"
                >
                  {isAmharic ? 'ሰርዝ' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors"
                >
                  {isAmharic ? 'መዝግብ' : 'Confirm Passenger'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
