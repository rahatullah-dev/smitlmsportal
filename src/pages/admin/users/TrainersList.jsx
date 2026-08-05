import React, { useState, useEffect } from 'react';
import { Plus, Search, RefreshCw } from 'lucide-react';
import PageHeader from '../../../components/common/ui/PageHeader';
import Button from '../../../components/common/ui/Button';
import StatisticsCard from '../../../components/admin/dashboard/StatisticsCard';
import TrainersTable from '../../../components/admin/users/tables/TrainersTable';
import TrainerFormModal from '../../../components/admin/users/modals/TrainerFormModal';
import TrainerDeleteModal from '../../../components/admin/users/modals/TrainerDeleteModal';
import { userManagementService } from '../../../services/admin/userManagement.service';
import { useAuth } from '../../../hooks/useAuth';
import Loader from '../../../components/common/ui/Loader';
import EmptyState from '../../../components/common/ui/EmptyState';
import { Users, Briefcase, UserCheck } from 'lucide-react';

export default function TrainersList() {
  const { userProfile } = useAuth();
  const [trainers, setTrainers] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [employmentFilter, setEmploymentFilter] = useState('all');

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState(null);

  // Load trainers
  const loadTrainers = async (showLoader = true) => {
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
      if (departmentFilter !== 'all') {
        filters.department = departmentFilter;
      }
      if (employmentFilter !== 'all') {
        filters.employmentStatus = employmentFilter;
      }

      const { data, error } = await userManagementService.getAllTrainers(filters);

      if (error) {
        console.error('Error loading trainers:', error);
      } else {
        setTrainers(data || []);
      }
    } catch (error) {
      console.error('Failed to load trainers:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Load statistics
  const loadStats = async () => {
    try {
      const { data, error } = await userManagementService.getTrainerStats();
      if (!error && data) {
        setStats(data);
      }
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  useEffect(() => {
    loadTrainers();
    loadStats();
  }, [statusFilter, departmentFilter, employmentFilter]);

  // Handle search
  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadTrainers(false);
      return;
    }

    setRefreshing(true);
    try {
      const { data, error } = await userManagementService.searchTrainers(searchTerm);
      if (!error) {
        setTrainers(data || []);
      }
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setRefreshing(false);
    }
  };

  // Handle create trainer
  const handleCreateTrainer = () => {
    setSelectedTrainer(null);
    setShowCreateModal(true);
  };

  // Handle edit trainer
  const handleEditTrainer = (trainer) => {
    setSelectedTrainer(trainer);
    setShowEditModal(true);
  };

  // Handle delete trainer
  const handleDeleteTrainer = (trainer) => {
    setSelectedTrainer(trainer);
    setShowDeleteModal(true);
  };

  // Handle status change
  const handleStatusChange = async (trainer, newStatus) => {
    try {
      const { success, error } = await userManagementService.updateTrainerStatus(
        trainer.uid,
        newStatus,
        userProfile?.uid
      );

      if (success) {
        loadTrainers(false);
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
    setSelectedTrainer(null);

    if (shouldRefresh) {
      loadTrainers(false);
      loadStats();
    }
  };

  if (loading) {
    return <Loader fullScreen text="Loading trainers..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Trainers Management"
        subtitle="Manage trainer accounts, departments, and course assignments"
        breadcrumbs={['Portal', 'Admin', 'User Management', 'Trainers']}
      >
        <Button
          variant="primary"
          size="md"
          icon={Plus}
          onClick={handleCreateTrainer}
        >
          Add Trainer
        </Button>
      </PageHeader>

      {/* Statistics */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          <StatisticsCard
            title="Total Trainers"
            value={stats.total}
            icon={Users}
            iconBgColor="bg-smit-100 dark:bg-smit-900/40"
            iconColor="text-smit-600"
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
            title="Full-Time"
            value={stats.fullTime}
            icon={Briefcase}
            iconBgColor="bg-blue-100 dark:bg-blue-900/40"
            iconColor="text-blue-600"
          />
          <StatisticsCard
            title="Part-Time"
            value={stats.partTime}
            icon={Briefcase}
            iconBgColor="bg-purple-100 dark:bg-purple-900/40"
            iconColor="text-purple-600"
          />
          <StatisticsCard
            title="Contract"
            value={stats.contract}
            icon={Briefcase}
            iconBgColor="bg-amber-100 dark:bg-amber-900/40"
            iconColor="text-amber-600"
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
                placeholder="Search by name, email, trainer ID, or department..."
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
            onClick={() => loadTrainers(false)}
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
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            className="px-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500/20 focus:border-smit-500"
          >
            <option value="all">All Departments</option>
            <option value="Web Development">Web Development</option>
            <option value="Mobile Development">Mobile Development</option>
            <option value="Data Science">Data Science</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Digital Marketing">Digital Marketing</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={employmentFilter}
            onChange={(e) => setEmploymentFilter(e.target.value)}
            className="px-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500/20 focus:border-smit-500"
          >
            <option value="all">All Employment Types</option>
            <option value="full-time">Full-Time</option>
            <option value="part-time">Part-Time</option>
            <option value="contract">Contract</option>
          </select>
        </div>
      </div>

      {/* Trainers Table */}
      {trainers.length === 0 && !refreshing ? (
        <EmptyState
          icon={Users}
          title="No trainers found"
          description={
            searchTerm
              ? 'Try adjusting your search or filters'
              : 'Get started by adding your first trainer'
          }
        />
      ) : (
        <TrainersTable
          trainers={trainers}
          loading={refreshing}
          onEdit={handleEditTrainer}
          onDelete={handleDeleteTrainer}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* Modals */}
      {showCreateModal && (
        <TrainerFormModal
          isOpen={showCreateModal}
          onClose={handleModalClose}
          mode="create"
        />
      )}

      {showEditModal && selectedTrainer && (
        <TrainerFormModal
          isOpen={showEditModal}
          onClose={handleModalClose}
          mode="edit"
          trainer={selectedTrainer}
        />
      )}

      {showDeleteModal && selectedTrainer && (
        <TrainerDeleteModal
          isOpen={showDeleteModal}
          onClose={handleModalClose}
          trainer={selectedTrainer}
        />
      )}
    </div>
  );
}
