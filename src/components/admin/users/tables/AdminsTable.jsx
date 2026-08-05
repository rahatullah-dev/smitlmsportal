import React from 'react';
import { Edit, Trash2, MoreVertical, Shield } from 'lucide-react';
import { Card, CardBody } from '../../../common/ui/Card';
import { cn } from '../../../../utils/cn';

const statusColors = {
  active: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
  inactive: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400',
  suspended: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
};

const roleColors = {
  admin: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
  super_admin: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
};

export default function AdminsTable({
  admins,
  loading,
  currentUserId,
  currentUserRole,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  const [openDropdown, setOpenDropdown] = React.useState(null);

  const handleDropdownToggle = (adminId) => {
    setOpenDropdown(openDropdown === adminId ? null : adminId);
  };

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => setOpenDropdown(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  if (loading) {
    return (
      <Card>
        <CardBody className="p-8 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-smit-500 border-t-transparent rounded-full mx-auto mb-3"></div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Loading admins...</p>
        </CardBody>
      </Card>
    );
  }

  const canEdit = (admin) => {
    // Super Admin can edit anyone
    if (currentUserRole === 'super_admin') return true;
    // Regular admin can only edit other regular admins (not Super Admin)
    return admin.role !== 'super_admin';
  };

  const canDelete = (admin) => {
    // Only Super Admin can delete
    if (currentUserRole !== 'super_admin') return false;
    // Cannot delete self
    if (admin.uid === currentUserId) return false;
    return true;
  };

  const canChangeStatus = (admin) => {
    // Cannot change own status to inactive
    if (admin.uid === currentUserId) return false;
    // Super Admin can change anyone's status
    if (currentUserRole === 'super_admin') return true;
    // Regular admin cannot change Super Admin status
    return admin.role !== 'super_admin';
  };

  return (
    <Card>
      <CardBody className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Admin
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Admin ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Last Login
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Created Date
                </th>
                <th className="px-6 py-3 text-right text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {admins.map((admin) => (
                <tr
                  key={admin.uid || admin.id}
                  className={cn(
                    'hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors',
                    admin.uid === currentUserId && 'bg-indigo-50/50 dark:bg-indigo-900/10'
                  )}
                >
                  {/* Admin Name & Avatar */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shrink-0 overflow-hidden">
                        {admin.photoURL ? (
                          <img
                            src={admin.photoURL}
                            alt={admin.fullName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          admin.fullName?.charAt(0).toUpperCase() || 'A'
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                            {admin.fullName || 'N/A'}
                          </p>
                          {admin.uid === currentUserId && (
                            <span className="text-xs px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 font-medium">
                              You
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {admin.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Admin ID */}
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono text-slate-700 dark:text-slate-300">
                      {admin.adminId || 'N/A'}
                    </span>
                  </td>

                  {/* Role */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {admin.role === 'super_admin' && (
                        <Shield className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      )}
                      <span
                        className={cn(
                          'px-2 py-1 rounded-md text-xs font-semibold',
                          roleColors[admin.role] || roleColors.admin
                        )}
                      >
                        {admin.role === 'super_admin' ? 'Super Admin' : 'Admin'}
                      </span>
                    </div>
                  </td>

                  {/* Contact */}
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-slate-700 dark:text-slate-300">
                        {admin.phone || 'N/A'}
                      </p>
                      {admin.cnic && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                          {admin.cnic}
                        </p>
                      )}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        'px-2 py-1 rounded-md text-xs font-semibold',
                        statusColors[admin.status] || statusColors.inactive
                      )}
                    >
                      {admin.status?.charAt(0).toUpperCase() + admin.status?.slice(1) || 'Inactive'}
                    </span>
                  </td>

                  {/* Last Login */}
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      {admin.lastLogin
                        ? new Date(admin.lastLogin).toLocaleDateString()
                        : 'Never'}
                    </span>
                  </td>

                  {/* Created Date */}
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      {admin.createdAt
                        ? new Date(admin.createdAt).toLocaleDateString()
                        : 'N/A'}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDropdownToggle(admin.uid || admin.id);
                        }}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        aria-label="Actions"
                      >
                        <MoreVertical className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                      </button>

                      {/* Dropdown Menu */}
                      {openDropdown === (admin.uid || admin.id) && (
                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-50">
                          <div className="py-1">
                            {canEdit(admin) && (
                              <button
                                onClick={() => {
                                  onEdit(admin);
                                  setOpenDropdown(null);
                                }}
                                className="flex w-full items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                              >
                                <Edit className="w-4 h-4" />
                                Edit Admin
                              </button>
                            )}

                            {/* Status Change Options */}
                            {canChangeStatus(admin) && admin.status !== 'active' && (
                              <button
                                onClick={() => {
                                  onStatusChange(admin, 'active');
                                  setOpenDropdown(null);
                                }}
                                className="flex w-full items-center gap-2 px-4 py-2 text-sm text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                              >
                                Set Active
                              </button>
                            )}

                            {canChangeStatus(admin) && admin.status !== 'suspended' && (
                              <button
                                onClick={() => {
                                  onStatusChange(admin, 'suspended');
                                  setOpenDropdown(null);
                                }}
                                className="flex w-full items-center gap-2 px-4 py-2 text-sm text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
                              >
                                Suspend
                              </button>
                            )}

                            {canChangeStatus(admin) && admin.status !== 'inactive' && admin.uid !== currentUserId && (
                              <button
                                onClick={() => {
                                  onStatusChange(admin, 'inactive');
                                  setOpenDropdown(null);
                                }}
                                className="flex w-full items-center gap-2 px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900/20 transition-colors"
                              >
                                Mark Inactive
                              </button>
                            )}

                            {(canEdit(admin) || canDelete(admin)) && <div className="border-t border-slate-200 dark:border-slate-700 my-1"></div>}

                            {canDelete(admin) && (
                              <button
                                onClick={() => {
                                  onDelete(admin);
                                  setOpenDropdown(null);
                                }}
                                className="flex w-full items-center gap-2 px-4 py-2 text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                                Delete Admin
                              </button>
                            )}

                            {!canEdit(admin) && !canDelete(admin) && (
                              <div className="px-4 py-2 text-xs text-slate-500 dark:text-slate-400">
                                No actions available
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardBody>
    </Card>
  );
}
