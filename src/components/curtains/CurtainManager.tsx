import React, { useState } from 'react';
import { CurtainOrder, OrderStatus, Worker, WorkerRole } from '../../types';
import {
  Scissors,
  Home,
  Users,
  Search,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  AlertCircle,
  Phone,
  MapPin,
  Calendar,
  IndianRupee,
  Receipt,
  Printer,
  X,
} from 'lucide-react';

interface CurtainManagerProps {
  orders: CurtainOrder[];
  workers: Worker[];
  onUpdateOrders: (orders: CurtainOrder[]) => void;
  onUpdateWorkers: (workers: Worker[]) => void;
  isAdmin?: boolean;
}

export const CurtainManager: React.FC<CurtainManagerProps> = ({
  orders,
  workers,
  onUpdateOrders,
  onUpdateWorkers,
  isAdmin = true,
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'workers'>('orders');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Modals
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isWorkerModalOpen, setIsWorkerModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState<CurtainOrder | null>(null);
  const [editingWorker, setEditingWorker] = useState<Worker | null>(null);
  const [viewSlipOrder, setViewSlipOrder] = useState<CurtainOrder | null>(null);

  // Order Form state
  const [orderForm, setOrderForm] = useState<Partial<CurtainOrder>>({
    clientName: '',
    phone: '',
    propertyType: 'Kothi (Bungalow)',
    locationName: '',
    cityVillage: 'Hisar',
    status: 'Pending',
    windowsCount: 10,
    doorsCount: 2,
    fabricType: 'Royal Velvet (Emerald/Gold)',
    trackType: 'Motorized Smart Track',
    fittingsIncluded: true,
    stitchingRatePerPanel: 220,
    panelsTotal: 20,
    totalAmount: 45000,
    advancePaid: 20000,
    balanceDue: 25000,
    assignedMeasuringStaff: workers.find((w) => w.role === 'Measuring Staff')?.name || '',
    assignedTailor: workers.find((w) => w.role === 'Stitching Tailor')?.name || '',
    assignedInstaller: workers.find((w) => w.role === 'Curtain Installer')?.name || '',
    orderDate: new Date().toISOString().slice(0, 10),
    targetDeliveryDate: new Date(Date.now() + 10 * 86400000).toISOString().slice(0, 10),
    notes: '',
  });

  // Worker Form state
  const [workerForm, setWorkerForm] = useState<Partial<Worker>>({
    name: '',
    role: 'Measuring Staff',
    phone: '',
    city: 'Hisar',
    activeLocationsCount: 0,
    workloadStatus: 'Available',
  });

  // Unique cities/villages list for filter
  const allCities = Array.from(new Set(orders.map((o) => o.cityVillage)));

  const handleOpenAddOrder = () => {
    setEditingOrder(null);
    setOrderForm({
      clientName: '',
      phone: '',
      propertyType: 'Kothi (Bungalow)',
      locationName: '',
      cityVillage: 'Hisar',
      status: 'Pending',
      windowsCount: 10,
      doorsCount: 2,
      fabricType: 'Royal Velvet (Emerald/Gold)',
      trackType: 'Motorized Smart Track',
      fittingsIncluded: true,
      stitchingRatePerPanel: 220,
      panelsTotal: 20,
      totalAmount: 45000,
      advancePaid: 20000,
      balanceDue: 25000,
      assignedMeasuringStaff: workers.find((w) => w.role === 'Measuring Staff')?.name || 'Rajesh Bishnoi',
      assignedTailor: workers.find((w) => w.role === 'Stitching Tailor')?.name || 'Master Aslam',
      assignedInstaller: workers.find((w) => w.role === 'Curtain Installer')?.name || 'Vikas & Pardeep Team',
      orderDate: new Date().toISOString().slice(0, 10),
      targetDeliveryDate: new Date(Date.now() + 10 * 86400000).toISOString().slice(0, 10),
      notes: '',
    });
    setIsOrderModalOpen(true);
  };

  const handleOpenEditOrder = (order: CurtainOrder) => {
    setEditingOrder(order);
    setOrderForm(order);
    setIsOrderModalOpen(true);
  };

  const handleSaveOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const total = Number(orderForm.totalAmount) || 0;
    const advance = Number(orderForm.advancePaid) || 0;
    const balance = Math.max(0, total - advance);

    if (editingOrder) {
      const updated = orders.map((o) =>
        o.id === editingOrder.id
          ? ({
              ...editingOrder,
              ...orderForm,
              totalAmount: total,
              advancePaid: advance,
              balanceDue: balance,
            } as CurtainOrder)
          : o
      );
      onUpdateOrders(updated);
    } else {
      const newOrder: CurtainOrder = {
        id: `curt-${Date.now()}`,
        clientName: orderForm.clientName || 'Valued Client',
        phone: orderForm.phone || '+91 90000-00000',
        propertyType: orderForm.propertyType || 'Kothi (Bungalow)',
        locationName: orderForm.locationName || 'Main Bungalow Residence',
        cityVillage: orderForm.cityVillage || 'Hisar',
        status: (orderForm.status as OrderStatus) || 'Pending',
        windowsCount: Number(orderForm.windowsCount) || 1,
        doorsCount: Number(orderForm.doorsCount) || 0,
        fabricType: orderForm.fabricType || 'Royal Velvet',
        trackType: orderForm.trackType || 'Standard Rod',
        fittingsIncluded: orderForm.fittingsIncluded ?? true,
        stitchingRatePerPanel: Number(orderForm.stitchingRatePerPanel) || 200,
        panelsTotal: Number(orderForm.panelsTotal) || 10,
        totalAmount: total,
        advancePaid: advance,
        balanceDue: balance,
        assignedMeasuringStaff: orderForm.assignedMeasuringStaff || 'Rajesh Bishnoi',
        assignedTailor: orderForm.assignedTailor || 'Master Aslam',
        assignedInstaller: orderForm.assignedInstaller || 'Vikas & Pardeep Team',
        orderDate: orderForm.orderDate || new Date().toISOString().slice(0, 10),
        targetDeliveryDate: orderForm.targetDeliveryDate || '',
        notes: orderForm.notes || '',
      };
      onUpdateOrders([newOrder, ...orders]);
    }
    setIsOrderModalOpen(false);
  };

  const handleDeleteOrder = (id: string) => {
    if (confirm('Delete this Kothi curtain order?')) {
      onUpdateOrders(orders.filter((o) => o.id !== id));
    }
  };

  const handleUpdateOrderStatus = (id: string, status: OrderStatus) => {
    const updated = orders.map((o) => (o.id === id ? { ...o, status } : o));
    onUpdateOrders(updated);
  };

  // Worker controls
  const handleOpenAddWorker = () => {
    setEditingWorker(null);
    setWorkerForm({
      name: '',
      role: 'Measuring Staff',
      phone: '',
      city: 'Hisar',
      activeLocationsCount: 0,
      workloadStatus: 'Available',
    });
    setIsWorkerModalOpen(true);
  };

  const handleOpenEditWorker = (worker: Worker) => {
    setEditingWorker(worker);
    setWorkerForm(worker);
    setIsWorkerModalOpen(true);
  };

  const handleSaveWorker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workerForm.name) return;

    if (editingWorker) {
      const updated = workers.map((w) =>
        w.id === editingWorker.id ? ({ ...w, ...workerForm } as Worker) : w
      );
      onUpdateWorkers(updated);
    } else {
      const newWorker: Worker = {
        id: `worker-${Date.now()}`,
        name: workerForm.name,
        role: (workerForm.role as WorkerRole) || 'Measuring Staff',
        phone: workerForm.phone || '+91 90000-00000',
        city: workerForm.city || 'Hisar',
        activeLocationsCount: Number(workerForm.activeLocationsCount) || 0,
        workloadStatus: (workerForm.workloadStatus as any) || 'Available',
      };
      onUpdateWorkers([...workers, newWorker]);
    }
    setIsWorkerModalOpen(false);
  };

  const handleDeleteWorker = (id: string) => {
    if (confirm('Remove worker from staff list?')) {
      onUpdateWorkers(workers.filter((w) => w.id !== id));
    }
  };

  // Filtered orders
  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== 'all' && o.status !== statusFilter) return false;
    if (cityFilter !== 'all' && o.cityVillage !== cityFilter) return false;
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matchClient = o.clientName.toLowerCase().includes(term);
      const matchPhone = o.phone.toLowerCase().includes(term);
      const matchLoc = o.locationName.toLowerCase().includes(term);
      const matchCity = o.cityVillage.toLowerCase().includes(term);
      if (!matchClient && !matchPhone && !matchLoc && !matchCity) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Header & Metrics Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Scissors className="w-6 h-6 text-amber-600" />
            Curtain & Tailoring Work Manager (Kothi & Villages)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Track bungalow measurements, tailors, installation crews, fabrics, rods, advance payments, and delivery dates.
          </p>
        </div>

        {isAdmin && (
          <div className="flex items-center gap-2">
            {activeTab === 'orders' ? (
              <button
                onClick={handleOpenAddOrder}
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-xs transition active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" /> Add Kothi Order
              </button>
            ) : (
              <button
                onClick={handleOpenAddWorker}
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-xs transition active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" /> Add Staff / Tailor
              </button>
            )}
          </div>
        )}
      </div>

      {/* Tabs Switcher: Orders vs Workers */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-amber-500 text-slate-950 shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Home className="w-4 h-4" />
            Kothi & Village Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('workers')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
              activeTab === 'workers'
                ? 'bg-amber-500 text-slate-950 shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Users className="w-4 h-4" />
            Staff & Workload Directory ({workers.length})
          </button>
        </div>

        {activeTab === 'orders' && (
          <div className="hidden lg:flex items-center gap-4 text-xs font-mono">
            <span className="text-slate-500">
              Total Active: <strong className="text-slate-900">{orders.filter(o => o.status !== 'Completed').length}</strong>
            </span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500">
              Balance Due: <strong className="text-amber-600">₹{orders.reduce((acc, o) => acc + o.balanceDue, 0).toLocaleString('en-IN')}</strong>
            </span>
          </div>
        )}
      </div>

      {/* VIEW 1: ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {/* Filters Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search Kothi, client name, city or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg text-xs">
              {['all', 'Pending', 'In Progress', 'Completed'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-md font-medium transition cursor-pointer ${
                    statusFilter === st
                      ? 'bg-white text-slate-900 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st === 'all' ? 'All Status' : st}
                </button>
              ))}
            </div>

            {/* City / Village Filter */}
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="px-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 text-slate-700"
            >
              <option value="all">All Cities & Villages</option>
              {allCities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Orders List / Cards */}
          <div className="grid grid-cols-1 gap-4">
            {filteredOrders.map((order) => {
              const isPaid = order.balanceDue === 0;
              return (
                <div
                  key={order.id}
                  className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-slate-300 transition flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  {/* Left Column: Client & Location */}
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-amber-700 font-mono">
                        {order.propertyType}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                          order.status === 'Completed'
                            ? 'bg-emerald-50 text-emerald-700'
                            : order.status === 'In Progress'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {order.status}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="text-xs text-slate-400 font-mono">
                        Target: {order.targetDeliveryDate || 'TBD'}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      {order.clientName}
                      <a
                        href={`tel:${order.phone}`}
                        className="text-xs font-normal text-slate-500 hover:text-slate-900 flex items-center gap-1"
                      >
                        <Phone className="w-3 h-3 text-emerald-600" /> {order.phone}
                      </a>
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0" />
                      <span>
                        <strong>{order.locationName}</strong> ({order.cityVillage})
                      </span>
                    </div>

                    <div className="text-xs text-slate-500 pt-1">
                      <span>
                        Fabric: <strong className="text-slate-700">{order.fabricType}</strong>
                      </span>
                      <span className="mx-2">·</span>
                      <span>
                        Track: <strong className="text-slate-700">{order.trackType}</strong>
                      </span>
                      <span className="mx-2">·</span>
                      <span>
                        Openings: {order.windowsCount} Windows / {order.doorsCount} Doors
                      </span>
                    </div>

                    {/* Assigned Staff */}
                    <div className="flex flex-wrap items-center gap-3 pt-2 text-[11px] text-slate-500">
                      <span>
                        📏 Measuring: <strong>{order.assignedMeasuringStaff}</strong>
                      </span>
                      <span>
                        ✂️ Tailor: <strong>{order.assignedTailor}</strong>
                      </span>
                      <span>
                        🛠️ Installer: <strong>{order.assignedInstaller}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Middle Column: Financial Ledger */}
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 min-w-[200px] text-right space-y-1">
                    <div className="flex justify-between items-center text-xs text-slate-500">
                      <span>Panels Stitching:</span>
                      <span className="font-mono text-slate-700">
                        {order.panelsTotal} × ₹{order.stitchingRatePerPanel}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-500">
                      <span>Total Amount:</span>
                      <span className="font-mono font-bold text-slate-900">
                        ₹{order.totalAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-500">
                      <span>Advance Paid:</span>
                      <span className="font-mono text-emerald-600">
                        ₹{order.advancePaid.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="pt-1 border-t border-slate-200 flex justify-between items-center text-xs font-bold">
                      <span>Balance Due:</span>
                      <span
                        className={`font-mono text-sm tabular-nums ${
                          isPaid ? 'text-emerald-600' : 'text-amber-700'
                        }`}
                      >
                        {isPaid ? '✓ Fully Cleared' : `₹${order.balanceDue.toLocaleString('en-IN')}`}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Actions */}
                  <div className="flex lg:flex-col items-center justify-end gap-2 shrink-0">
                    <button
                      onClick={() => setViewSlipOrder(order)}
                      className="flex-1 lg:flex-initial inline-flex items-center justify-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold transition cursor-pointer"
                    >
                      <Receipt className="w-3.5 h-3.5" /> Work Slip
                    </button>

                    {isAdmin && (
                      <div className="flex items-center gap-1">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="px-2 py-1 text-xs border border-slate-200 rounded-lg bg-white text-slate-700"
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                        </select>

                        <button
                          onClick={() => handleOpenEditOrder(order)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                          title="Edit order"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => handleDeleteOrder(order.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                          title="Delete order"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {filteredOrders.length === 0 && (
              <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 p-6">
                <Scissors className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                <h4 className="text-sm font-semibold text-slate-800">No Kothi Orders Found</h4>
                <p className="text-xs text-slate-500 mt-1">
                  Try adjusting search parameters or add a new Kothi bungalow curtain order.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW 2: WORKERS & STAFF DIRECTORY */}
      {activeTab === 'workers' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {workers.map((worker) => {
              // Find all orders assigned to this worker
              const assignedOrders = orders.filter(
                (o) =>
                  o.assignedMeasuringStaff === worker.name ||
                  o.assignedTailor === worker.name ||
                  o.assignedInstaller === worker.name
              );

              return (
                <div
                  key={worker.id}
                  className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                          {worker.role}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 mt-0.5">{worker.name}</h3>
                      </div>

                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded ${
                          worker.workloadStatus === 'Available'
                            ? 'bg-emerald-50 text-emerald-700'
                            : worker.workloadStatus === 'Active'
                              ? 'bg-blue-50 text-blue-700'
                              : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {worker.workloadStatus}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <a href={`tel:${worker.phone}`} className="hover:underline">
                        {worker.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{worker.city}</span>
                    </div>

                    {/* Assigned Kothis */}
                    <div className="pt-2 border-t border-slate-100">
                      <div className="text-[11px] font-semibold text-slate-500 mb-1">
                        Active Kothi Assignments ({assignedOrders.length}):
                      </div>
                      <div className="space-y-1">
                        {assignedOrders.slice(0, 3).map((ao) => (
                          <div
                            key={ao.id}
                            className="text-xs bg-slate-50 px-2 py-1 rounded text-slate-700 flex justify-between items-center"
                          >
                            <span className="truncate">{ao.locationName}</span>
                            <span className="text-[10px] text-slate-400 shrink-0 font-mono">
                              {ao.status}
                            </span>
                          </div>
                        ))}
                        {assignedOrders.length === 0 && (
                          <div className="text-xs text-slate-400 italic">
                            No active jobs currently assigned.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {isAdmin && (
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2 mt-4">
                      <button
                        onClick={() => handleOpenEditWorker(worker)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer"
                        title="Edit worker"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteWorker(worker.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                        title="Remove worker"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT KOTHI ORDER */}
      {isOrderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 my-auto max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">
                {editingOrder ? 'Edit Kothi Curtain Order' : 'Add New Kothi Curtain Order'}
              </h3>
              <button
                onClick={() => setIsOrderModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveOrder} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={orderForm.clientName}
                    onChange={(e) => setOrderForm({ ...orderForm, clientName: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    placeholder="e.g. Chaudhary Raghuvir Singh"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={orderForm.phone}
                    onChange={(e) => setOrderForm({ ...orderForm, phone: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    placeholder="e.g. +91 98120-11234"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Property Type
                  </label>
                  <select
                    value={orderForm.propertyType}
                    onChange={(e) => setOrderForm({ ...orderForm, propertyType: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  >
                    <option value="Kothi (Bungalow)">Kothi (Bungalow)</option>
                    <option value="Farmhouse">Farmhouse</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Commercial">Commercial / Hotel</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    City / Village
                  </label>
                  <input
                    type="text"
                    required
                    value={orderForm.cityVillage}
                    onChange={(e) => setOrderForm({ ...orderForm, cityVillage: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    placeholder="e.g. Hisar / Balsamand"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Order Status</label>
                  <select
                    value={orderForm.status}
                    onChange={(e) => setOrderForm({ ...orderForm, status: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Location / Bungalow Details *
                </label>
                <input
                  type="text"
                  required
                  value={orderForm.locationName}
                  onChange={(e) => setOrderForm({ ...orderForm, locationName: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  placeholder="e.g. Kothi #42, Sector 14, Near Community Center"
                />
              </div>

              {/* Fabric & Track */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Fabric Selection
                  </label>
                  <input
                    type="text"
                    value={orderForm.fabricType}
                    onChange={(e) => setOrderForm({ ...orderForm, fabricType: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    placeholder="e.g. Royal Velvet (Emerald Green)"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Rod / Track System
                  </label>
                  <input
                    type="text"
                    value={orderForm.trackType}
                    onChange={(e) => setOrderForm({ ...orderForm, trackType: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    placeholder="e.g. Motorized Smart Track / Brass Rod"
                  />
                </div>
              </div>

              {/* Sizing & Panels */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Windows</label>
                  <input
                    type="number"
                    min="0"
                    value={orderForm.windowsCount}
                    onChange={(e) => setOrderForm({ ...orderForm, windowsCount: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Doors</label>
                  <input
                    type="number"
                    min="0"
                    value={orderForm.doorsCount}
                    onChange={(e) => setOrderForm({ ...orderForm, doorsCount: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Total Panels</label>
                  <input
                    type="number"
                    min="1"
                    value={orderForm.panelsTotal}
                    onChange={(e) => setOrderForm({ ...orderForm, panelsTotal: Number(e.target.value) })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">Rate / Panel</label>
                  <input
                    type="number"
                    min="0"
                    value={orderForm.stitchingRatePerPanel}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, stitchingRatePerPanel: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              {/* Staff Assignments */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Measuring Staff
                  </label>
                  <select
                    value={orderForm.assignedMeasuringStaff}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, assignedMeasuringStaff: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  >
                    {workers
                      .filter((w) => w.role === 'Measuring Staff')
                      .map((w) => (
                        <option key={w.id} value={w.name}>
                          {w.name}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Stitching Tailor
                  </label>
                  <select
                    value={orderForm.assignedTailor}
                    onChange={(e) => setOrderForm({ ...orderForm, assignedTailor: e.target.value })}
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  >
                    {workers
                      .filter((w) => w.role === 'Stitching Tailor')
                      .map((w) => (
                        <option key={w.id} value={w.name}>
                          {w.name}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Installation Team
                  </label>
                  <select
                    value={orderForm.assignedInstaller}
                    onChange={(e) =>
                      setOrderForm({ ...orderForm, assignedInstaller: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  >
                    {workers
                      .filter((w) => w.role === 'Curtain Installer')
                      .map((w) => (
                        <option key={w.id} value={w.name}>
                          {w.name}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              {/* Financial Ledger */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Total Amount (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={orderForm.totalAmount}
                    onChange={(e) =>
                      setOrderForm({
                        ...orderForm,
                        totalAmount: Number(e.target.value),
                        balanceDue: Math.max(
                          0,
                          Number(e.target.value) - (Number(orderForm.advancePaid) || 0)
                        ),
                      })
                    }
                    className="w-full px-3 py-2 text-xs font-mono font-bold border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Advance Paid (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={orderForm.advancePaid}
                    onChange={(e) =>
                      setOrderForm({
                        ...orderForm,
                        advancePaid: Number(e.target.value),
                        balanceDue: Math.max(
                          0,
                          (Number(orderForm.totalAmount) || 0) - Number(e.target.value)
                        ),
                      })
                    }
                    className="w-full px-3 py-2 text-xs font-mono font-bold text-emerald-700 border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Balance Due (Auto)
                  </label>
                  <div className="w-full px-3 py-2 text-xs font-mono font-bold text-amber-700 bg-white border border-slate-300 rounded-lg">
                    ₹
                    {(
                      (Number(orderForm.totalAmount) || 0) - (Number(orderForm.advancePaid) || 0)
                    ).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Kothi Specific Notes & Window Details
                </label>
                <textarea
                  rows={2}
                  value={orderForm.notes}
                  onChange={(e) => setOrderForm({ ...orderForm, notes: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  placeholder="e.g. Double height ceiling in living room, motorized track power plug on left side..."
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsOrderModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-xs cursor-pointer"
                >
                  {editingOrder ? 'Update Kothi Order' : 'Create Kothi Order'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD / EDIT WORKER */}
      {isWorkerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              {editingWorker ? 'Edit Staff Member' : 'Add Staff Member'}
            </h3>

            <form onSubmit={handleSaveWorker} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={workerForm.name}
                  onChange={(e) => setWorkerForm({ ...workerForm, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  placeholder="e.g. Master Aslam"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Role</label>
                <select
                  value={workerForm.role}
                  onChange={(e) => setWorkerForm({ ...workerForm, role: e.target.value as any })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                >
                  <option value="Measuring Staff">Measuring Staff</option>
                  <option value="Stitching Tailor">Stitching Tailor</option>
                  <option value="Curtain Installer">Curtain Installer</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Phone Number</label>
                <input
                  type="text"
                  value={workerForm.phone}
                  onChange={(e) => setWorkerForm({ ...workerForm, phone: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  placeholder="+91 94160-XXXXX"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Coverage City / Unit</label>
                <input
                  type="text"
                  value={workerForm.city}
                  onChange={(e) => setWorkerForm({ ...workerForm, city: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  placeholder="e.g. Hisar, Sirsa, Fatehabad"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Workload Status</label>
                <select
                  value={workerForm.workloadStatus}
                  onChange={(e) => setWorkerForm({ ...workerForm, workloadStatus: e.target.value as any })}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                >
                  <option value="Available">Available (Open for new Kothis)</option>
                  <option value="Active">Active (Normal workload)</option>
                  <option value="High Load">High Load (Max capacity)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsWorkerModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-xs cursor-pointer"
                >
                  Save Staff Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: PRINTABLE WORK SLIP */}
      {viewSlipOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <div className="text-xs font-bold uppercase text-amber-600">Bishnoi App Studio</div>
                <h3 className="text-base font-bold text-slate-900">Kothi Curtain Work Slip</h3>
              </div>
              <button
                onClick={() => setViewSlipOrder(null)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 space-y-1">
                <div>
                  <strong>Client:</strong> {viewSlipOrder.clientName} ({viewSlipOrder.phone})
                </div>
                <div>
                  <strong>Location:</strong> {viewSlipOrder.locationName}, {viewSlipOrder.cityVillage}
                </div>
                <div>
                  <strong>Property:</strong> {viewSlipOrder.propertyType}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 border border-slate-100 rounded">
                  <span className="text-slate-400 block text-[10px]">FABRIC</span>
                  <strong>{viewSlipOrder.fabricType}</strong>
                </div>
                <div className="p-2 border border-slate-100 rounded">
                  <span className="text-slate-400 block text-[10px]">TRACK / ROD</span>
                  <strong>{viewSlipOrder.trackType}</strong>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 bg-slate-50 rounded">
                  <span className="text-[10px] text-slate-400 block">WINDOWS</span>
                  <span className="font-bold text-slate-900 font-mono">{viewSlipOrder.windowsCount}</span>
                </div>
                <div className="p-2 bg-slate-50 rounded">
                  <span className="text-[10px] text-slate-400 block">DOORS</span>
                  <span className="font-bold text-slate-900 font-mono">{viewSlipOrder.doorsCount}</span>
                </div>
                <div className="p-2 bg-slate-50 rounded">
                  <span className="text-[10px] text-slate-400 block">PANELS</span>
                  <span className="font-bold text-slate-900 font-mono">{viewSlipOrder.panelsTotal}</span>
                </div>
              </div>

              <div className="p-3 bg-amber-50/70 rounded-lg border border-amber-200/60 space-y-1">
                <div className="flex justify-between">
                  <span>Total Work Amount:</span>
                  <strong className="font-mono">₹{viewSlipOrder.totalAmount.toLocaleString('en-IN')}</strong>
                </div>
                <div className="flex justify-between text-emerald-700">
                  <span>Advance Received:</span>
                  <strong className="font-mono">₹{viewSlipOrder.advancePaid.toLocaleString('en-IN')}</strong>
                </div>
                <div className="flex justify-between border-t border-amber-200/60 pt-1 text-slate-900 font-bold">
                  <span>Remaining Balance:</span>
                  <span className="font-mono text-amber-800">
                    ₹{viewSlipOrder.balanceDue.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-slate-500">
                Staff Assigned: {viewSlipOrder.assignedMeasuringStaff} (Measuring) • {viewSlipOrder.assignedTailor} (Tailoring) • {viewSlipOrder.assignedInstaller} (Installation)
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" /> Print Slip
              </button>
              <button
                onClick={() => setViewSlipOrder(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
