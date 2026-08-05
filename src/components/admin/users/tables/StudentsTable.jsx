import React from 'react';
import { Edit, Trash2, MoreVertical } from 'lucide-react';
import { Card, CardBody } from '../../../common/ui/Card';
import { cn } from '../../../../utils/cn';

const statusColors = {
  active: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400',
  inactive: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400',
  suspended: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400',
  graduated: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
};

export default function StudentsTable({ students, loading, onEdit, onDelete, onStatusChange }) {
  const [openDropdown, setOpenDropdown] = React.useState(null);

  const handleDropdownToggle = (studentId) => {
    setOpenDropdown(openDropdown === studentId ? null : studentId);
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
          <p className="text-sm text-slate-500 dark:text-slate-400">Loading students...</p>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card>
      <CardBody className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Student ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Course & Batch
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Enrolled
                </th>
                <th className="px-6 py-3 text-right text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {students.map((student) => (
                <tr
                  key={student.uid || student.id}
                  className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                >
                  {/* Student Name & Avatar */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-smit-500 to-smit-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                        {student.fullName?.charAt(0).toUpperCase() || 'S'}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                          {student.fullName || 'N/A'}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Student ID */}
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono text-slate-700 dark:text-slate-300">
                      {student.studentId || 'N/A'}
                    </span>
                  </td>

                  {/* Course & Batch */}
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {student.course || 'Not Assigned'}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {student.batch || 'No Batch'}
                      </p>
                    </div>
                  </td>

                  {/* Contact */}
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm text-slate-700 dark:text-slate-300">
                        {student.phone || 'N/A'}
                      </p>
                      {student.cnic && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                          {student.cnic}
                        </p>
                      )}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        'px-2 py-1 rounded-md text-xs font-semibold',
                        statusColors[student.status] || statusColors.inactive
                      )}
                    >
                      {student.status?.charAt(0).toUpperCase() + student.status?.slice(1) || 'Inactive'}
                    </span>
                  </td>

                  {/* Enrollment Date */}
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      {student.enrollmentDate
                        ? new Date(student.enrollmentDate).toLocaleDateString()
                        : 'N/A'}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDropdownToggle(student.uid || student.id);
                        }}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        aria-label="Actions"
                      >
                        <MoreVertical className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                      </button>

                      {/* Dropdown Menu */}
                      {openDropdown === (student.uid || student.id) && (
                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-50">
                          <div className="py-1">
                            <button
                              onClick={() => {
                                onEdit(student);
                                setOpenDropdown(null);
                              }}
                              className="flex w-full items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                            >
                              <Edit className="w-4 h-4" />
                              Edit Student
                            </button>

                            {/* Status Change Options */}
                            {student.status !== 'active' && (
                              <button
                                onClick={() => {
                                  onStatusChange(student, 'active');
                                  setOpenDropdown(null);
                                }}
                                className="flex w-full items-center gap-2 px-4 py-2 text-sm text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                              >
                                Set Active
                              </button>
                            )}

                            {student.status !== 'suspended' && (
                              <button
                                onClick={() => {
                                  onStatusChange(student, 'suspended');
                                  setOpenDropdown(null);
                                }}
                                className="flex w-full items-center gap-2 px-4 py-2 text-sm text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors"
                              >
                                Suspend
                              </button>
                            )}

                            {student.status !== 'graduated' && (
                              <button
                                onClick={() => {
                                  onStatusChange(student, 'graduated');
                                  setOpenDropdown(null);
                                }}
                                className="flex w-full items-center gap-2 px-4 py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                              >
                                Mark Graduated
                              </button>
                            )}

                            <div className="border-t border-slate-200 dark:border-slate-700 my-1"></div>

                            <button
                              onClick={() => {
                                onDelete(student);
                                setOpenDropdown(null);
                              }}
                              className="flex w-full items-center gap-2 px-4 py-2 text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                              Delete Student
                            </button>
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
