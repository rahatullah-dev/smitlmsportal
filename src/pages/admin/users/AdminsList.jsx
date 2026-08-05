import React, { useState, useEffect } from 'react';
import { Plus, Search, RefreshCw } from 'lucide-react';
import PageHeader from '../../../components/common/ui/PageHeader';
import Button from '../../../components/common/ui/Button';
import StatisticsCard from '../../../components/admin/dashboard/StatisticsCard';
import AdminsTable from '../../../components/admin/users/tables/AdminsTable';
import AdminFormModal from '../../../components/admin/users/modals/AdminFormModal';
import AdminDeleteModal from '../../../components/admin/users/modals/AdminDeleteModal';
import { userManagementService } from '../../../services/admin/userManagement.service';
import { useAuth } from '../../../hooks/useAuth';
import Loader from '../../../components/common/ui/Loader';
import EmptyState from '../../../components/common/ui/EmptyState';
import { Shield, UserCheck, Users } from 'lucide-react';

export default function AdminsList() {
  const { userProfile } = useAuth();
  const [admins, setAdmins] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState(null);

  // Check if current user is Super Admin
  const isSuperAdmin = userProfile?.role === 'super_admin';

  // Load admins
  const loadAdmins = async (showLoader = true) => {
    if (showLoader) {
      setLoading(true);
    } else {
      setRefreshing(true);
    }

    try {
      const filters = {};
      if (statusFilter !== 'all') {
        filters.status = statusFilter;
      }
      if (roleFilter !== 'all') {
        filters.role = roleFilter;
      }

      const { data, error } = await userManagementService.getAllAdmins(filters);

      if (error) {
        console.error('Error loading admins:', error);
      } else {
        setAdmins(data || []);
      }
    } catch (error) {
      console.error('Failed to load admins:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Load statistics
  const loadStats = async () => {
    try {
      const { data, error } = await userManagementService.getAdminStats();
      if (!error && data) {
        setStats(data);
      }
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  useEffect(() => {
    loadAdmins();
    loadStats();
  }, [statusFilter, roleFilter]);

  // Handle search
  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadAdmins(false);
      return;
    }

    setRefreshing(true);
    try {
      const { data, error } = await userManagementService.searchAdmins(searchTerm);
      if (!error) {
        setAdmins(data || []);
      }
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setRefreshing(false);
    }
  };

  // Handle create admin
  const handleCreateAdmin = () => {
    if (!isSuperAdmin) {
      alert('Only Super Admin can create admin accounts');
      return;
    }
    setSelectedAdmin(null);
    setShowCreateModal(true);
  };

  // Handle edit admin
  const handleEditAdmin = (admin) => {
    // Regular admin cannot edit Super Admin
    if (admin.role === 'super_admin' && !isSuperAdmin) {
      alert('Only Super Admin can modify Super Admin accounts');
      return;
    }
    setSelectedAdmin(admin);
    setShowEditModal(true);
  };

  // Handle delete admin
  const handleDeleteAdmin = (admin) => {
    // Only Super Admin can delete
    if (!isSuperAdmin) {
      alert('Only Super Admin can delete admin accounts');
      return;
    }
    // Prevent self deletion
    if (admin.uid === userProfile?.uid) {
      alert('You cannot delete your own account');
      return;
    }
    setSelectedAdmin(admin);
    setShowDeleteModal(true);
  };

  // Handle status change
  const handleStatusChange = async (admin, newStatus) => {
    // Prevent self deactivation
    if (admin.uid === userProfile?.uid && newStatus === 'inactive') {
      alert('You cannot deactivate your own account');
      return;
    }

    // Regular admin cannot change Super Admin status
    if (admin.role === 'super_admin' && !isSuperAdmin) {
      alert('Only Super Admin can modify Super Admin accounts');
      return;
    }

    try {
      const { success, error } = await userManagementService.updateAdminStatus(
        admin.uid,
        newStatus,
        userProfile?.uid,
        userProfile?.role,
        admin
      );

      if (success) {
        loadAdmins(false);
        loadStats();
      } else {
        console.error('Failed to update status:', error);
        alert('Failed to update status: ' + error);
      }
    } catch (error) {
      console.error('Status update error:', error);
      alert('Failed to update status');
    }
  };

  // Handle modal close and refresh
  const handleModalClose = (shouldRefresh) => {
    setShowCreateModal(false);
    setShowEditModal(false);
    setShowDeleteModal(false);
    setSelectedAdmin(null);

    if (shouldRefresh) {
      loadAdmins(false);
      loadStats();
    }
  };

  if (loading) {
    return <Loader fullScreen text="Loading admins..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Management"
        subtitle="Manage admin and super admin accounts with role-based permissions"
        breadcrumbs={['Portal', 'Admin', 'User Management', 'Admins']}
      >
        {isSuperAdmin && (
          <Button
            variant="primary"
            size="md"
            icon={Plus}
            onClick={handleCreateAdmin}
          >
            Add Admin
          </Button>
        )}
      </PageHeader>

      {/* Statistics */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatisticsCard
            title="Total Admins"
            value={stats.total}
            icon={Shield}
            iconBgColor="bg-indigo-100 dark:bg-indigo-900/40"
            iconColor="text-indigo-600"
          />
          <StatisticsCard
            title="Active"
            value={stats.active}
            icon={UserCheck}
            iconBgColor="bg-emerald-100 dark:bg-emerald-900/40"
            iconColor="text-emerald-600"
          />
          <StatisticsCard
            title="Inactive"
            value={stats.inactive}
            icon={Users}
            iconBgColor="bg-slate-100 dark:bg-slate-800"
            iconColor="text-slate-600"
          />
          <StatisticsCard
            title="Admins"
            value={stats.admins}
            icon={Users}
            iconBgColor="bg-blue-100 dark:bg-blue-900/40"
            iconColor="text-blue-600"
          />
          <StatisticsCard
            title="Super Admins"
            value={stats.superAdmins}
            icon={Shield}
            iconBgColor="bg-purple-100 dark:bg-purple-900/40"
            iconColor="text-purple-600"
          />
        </div>
      )}

      {/* Search and Filters */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name, email, or admin ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-smit-500/20 focus:border-smit-500"
              />
            </div>
            <Button variant="outline" size="md" onClick={handleSearch}>
              Search
            </Button>
          </div>

          <Button
            variant="ghost"
            size="md"
            icon={RefreshCw}
            onClick={() => loadAdmins(false)}
            isLoading={refreshing}
          >
            Refresh
          </Button>
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500/20 focus:border-smit-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500/20 focus:border-smit-500"
          >
            <option value="all">All Roles</option>
            <option value="admin">Admin</option>
            <option value="super_admin">Super Admin</option>
          </select>
        </div>
      </div>

      {/* Admins Table */}
      {admins.length === 0 && !refreshing ? (
        <EmptyState
          icon={Shield}
          title="No admins found"
          description={
            searchTerm
              ? 'Try adjusting your search or filters'
              : 'Get started by adding your first admin'
          }
        />
      ) : (
        <AdminsTable
          admins={admins}
          loading={refreshing}
          currentUserId={userProfile?.uid}
          currentUserRole={userProfile?.role}
          onEdit={handleEditAdmin}
          onDelete={handleDeleteAdmin}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* Modals */}
      {showCreateModal && (
        <AdminFormModal
          isOpen={showCreateModal}
          onClose={handleModalClose}
          mode="create"
          currentUserRole={userProfile?.role}
        />
      )}

      {showEditModal && selectedAdmin && (
        <AdminFormModal
          isOpen={showEditModal}
          onClose={handleModalClose}
          mode="edit"
          admin={selectedAdmin}
          currentUserId={userProfile?.uid}
          currentUserRole={userProfile?.role}
        />
      )}

      {showDeleteModal && selectedAdmin && (
        <AdminDeleteModal
          isOpen={showDeleteModal}
          onClose={handleModalClose}
          admin={selectedAdmin}
          currentUserRole={userProfile?.role}
        />
      )}
    </div>
  );
}
