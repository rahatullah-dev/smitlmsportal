import React, { useState, useEffect } from 'react';
import { Plus, Search, RefreshCw } from 'lucide-react';
import PageHeader from '../../../components/common/ui/PageHeader';
import Button from '../../../components/common/ui/Button';
import StatisticsCard from '../../../components/admin/dashboard/StatisticsCard';
import StudentsTable from '../../../components/admin/users/tables/StudentsTable';
import StudentFormModal from '../../../components/admin/users/modals/StudentFormModal';
import StudentDeleteModal from '../../../components/admin/users/modals/StudentDeleteModal';
import { userManagementService } from '../../../services/admin/userManagement.service';
import { useAuth } from '../../../hooks/useAuth';
import Loader from '../../../components/common/ui/Loader';
import EmptyState from '../../../components/common/ui/EmptyState';
import { Users } from 'lucide-react';

export default function StudentsList() {
  const { userProfile } = useAuth();
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Load students
  const loadStudents = async (showLoader = true) => {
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

      const { data, error } = await userManagementService.getAllStudents(filters);

      if (error) {
        console.error('Error loading students:', error);
      } else {
        setStudents(data || []);
      }
    } catch (error) {
      console.error('Failed to load students:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Load statistics
  const loadStats = async () => {
    try {
      const { data, error } = await userManagementService.getStudentStats();
      if (!error && data) {
        setStats(data);
      }
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  useEffect(() => {
    loadStudents();
    loadStats();
  }, [statusFilter]);

  // Handle search
  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadStudents(false);
      return;
    }

    setRefreshing(true);
    try {
      const { data, error } = await userManagementService.searchStudents(searchTerm);
      if (!error) {
        setStudents(data || []);
      }
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setRefreshing(false);
    }
  };

  // Handle create student
  const handleCreateStudent = () => {
    setSelectedStudent(null);
    setShowCreateModal(true);
  };

  // Handle edit student
  const handleEditStudent = (student) => {
    setSelectedStudent(student);
    setShowEditModal(true);
  };

  // Handle delete student
  const handleDeleteStudent = (student) => {
    setSelectedStudent(student);
    setShowDeleteModal(true);
  };

  // Handle status change
  const handleStatusChange = async (student, newStatus) => {
    try {
      const { success, error } = await userManagementService.updateStudentStatus(
        student.uid,
        newStatus,
        userProfile?.uid
      );

      if (success) {
        loadStudents(false);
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
    setSelectedStudent(null);

    if (shouldRefresh) {
      loadStudents(false);
      loadStats();
    }
  };

  if (loading) {
    return <Loader fullScreen text="Loading students..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Students Management"
        subtitle="Manage student accounts, enrollment, and status"
        breadcrumbs={['Portal', 'Admin', 'User Management', 'Students']}
      >
        <Button
          variant="primary"
          size="md"
          icon={Plus}
          onClick={handleCreateStudent}
        >
          Add Student
        </Button>
      </PageHeader>

      {/* Statistics */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatisticsCard
            title="Total Students"
            value={stats.total}
            icon={Users}
            iconBgColor="bg-smit-100 dark:bg-smit-900/40"
            iconColor="text-smit-600"
          />
          <StatisticsCard
            title="Active"
            value={stats.active}
            icon={Users}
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
            title="Suspended"
            value={stats.suspended}
            icon={Users}
            iconBgColor="bg-amber-100 dark:bg-amber-900/40"
            iconColor="text-amber-600"
          />
          <StatisticsCard
            title="Graduated"
            value={stats.graduated}
            icon={Users}
            iconBgColor="bg-blue-100 dark:bg-blue-900/40"
            iconColor="text-blue-600"
          />
        </div>
      )}

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, email, or student ID..."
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

        <div className="flex gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-smit-500/20 focus:border-smit-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
            <option value="graduated">Graduated</option>
          </select>

          <Button
            variant="ghost"
            size="md"
            icon={RefreshCw}
            onClick={() => loadStudents(false)}
            isLoading={refreshing}
          >
            Refresh
          </Button>
        </div>
      </div>

      {/* Students Table */}
      {students.length === 0 && !refreshing ? (
        <EmptyState
          icon={Users}
          title="No students found"
          description={
            searchTerm
              ? 'Try adjusting your search or filters'
              : 'Get started by adding your first student'
          }
        />
      ) : (
        <StudentsTable
          students={students}
          loading={refreshing}
          onEdit={handleEditStudent}
          onDelete={handleDeleteStudent}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* Modals */}
      {showCreateModal && (
        <StudentFormModal
          isOpen={showCreateModal}
          onClose={handleModalClose}
          mode="create"
        />
      )}

      {showEditModal && selectedStudent && (
        <StudentFormModal
          isOpen={showEditModal}
          onClose={handleModalClose}
          mode="edit"
          student={selectedStudent}
        />
      )}

      {showDeleteModal && selectedStudent && (
        <StudentDeleteModal
          isOpen={showDeleteModal}
          onClose={handleModalClose}
          student={selectedStudent}
        />
      )}
    </div>
  );
}
