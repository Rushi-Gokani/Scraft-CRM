import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Settings, Trash2, UserPlus, Users, Briefcase, X, Loader2, Edit2 } from 'lucide-react';
import { workspaceService, Workspace } from '../services/workspaceService';
import { authService } from '../services/authService';

export const WorkspaceList: React.FC = () => {
  const navigate = useNavigate();
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedWorkspace, setSelectedWorkspace] = useState<Workspace | null>(null);
  const [newWorkspaceName, setNewWorkspaceName] = useState('');
  const [inviteUserId, setInviteUserId] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      setCurrentUser(user);
      fetchWorkspaces(user.id);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const fetchWorkspaces = async (userId: number) => {
    try {
      setLoading(true);
      const data = await workspaceService.getWorkspaces(userId);
      setWorkspaces(data);
    } catch (err) {
      setError('Failed to load workspaces');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateWorkspace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    
    try {
      setActionLoading(true);
      await workspaceService.createWorkspace(newWorkspaceName, currentUser.id);
      await fetchWorkspaces(currentUser.id);
      setShowCreateModal(false);
      setNewWorkspaceName('');
    } catch (err) {
      console.error(err);
      setError('Failed to create workspace');
    } finally {
      setActionLoading(false);
    }
  };

  const handleEditWorkspace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWorkspace) return;

    try {
      setActionLoading(true);
      await workspaceService.updateWorkspace(selectedWorkspace.id, newWorkspaceName);
      await fetchWorkspaces(currentUser.id);
      setShowEditModal(false);
      setNewWorkspaceName('');
      setSelectedWorkspace(null);
    } catch (err) {
      console.error(err);
      setError('Failed to update workspace');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteWorkspace = async (workspaceId: number) => {
    if (!window.confirm('Are you sure you want to delete this workspace?')) return;

    try {
      setActionLoading(true);
      await workspaceService.deleteWorkspace(workspaceId);
      if (currentUser) {
        await fetchWorkspaces(currentUser.id);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to delete workspace');
    } finally {
      setActionLoading(false);
    }
  };

  const handleInviteMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWorkspace) return;

    try {
      setActionLoading(true);
      // Note: In a real app we'd probably search for user by email first to get ID
      // For now assuming ID is entered or we need a lookup mechanism.
      // Since the requirement says "invite option", and we have user_id in the API,
      // we might need a way to look up user by email.
      // But for this step, let's assume we pass the ID directly or handle it simply.
      // If the user inputs an email, we might need to search for the user first.
      // Let's try to search user by email if the input looks like an email.
      
      let userIdToInvite = parseInt(inviteUserId);
      
      if (isNaN(userIdToInvite) && inviteUserId.includes('@')) {
         // Search for user by email
         // We need to expose a search method in authService or similar?
         // authService.signIn does a search, maybe we can reuse the search endpoint logic here?
         // Let's just try to use the search endpoint directly here or add a helper in authService.
         // For now, I'll assume the user enters an ID for simplicity as per the "working backend" requirement
         // but ideally we should search. I'll add a TODO or try to implement search if I can.
         // Let's just try to parse int for now.
         alert("Please enter a User ID (integer) for now. Email lookup not yet implemented.");
         setActionLoading(false);
         return;
      }

      await workspaceService.inviteMember(selectedWorkspace.id, userIdToInvite);
      alert('Member invited successfully');
      setShowInviteModal(false);
      setInviteUserId('');
      setSelectedWorkspace(null);
    } catch (err) {
      console.error(err);
      setError('Failed to invite member');
    } finally {
      setActionLoading(false);
    }
  };

  const openEditModal = (workspace: Workspace) => {
    setSelectedWorkspace(workspace);
    setNewWorkspaceName(workspace.name);
    setShowEditModal(true);
  };

  const openInviteModal = (workspace: Workspace) => {
    setSelectedWorkspace(workspace);
    setShowInviteModal(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Workspaces</h1>
            <p className="text-slate-600 mt-2">Manage your workspaces and teams</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-colors"
          >
            <Plus className="h-5 w-5 mr-2" />
            New Workspace
          </button>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm flex justify-between items-center">
            {error}
            <button onClick={() => setError(null)} className="text-red-800 hover:text-red-900">
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 text-slate-900 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workspaces.map((workspace) => (
              <div key={workspace.id} className="bg-white rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-shadow p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 bg-slate-100 rounded-lg">
                    <Briefcase className="h-6 w-6 text-slate-700" />
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => openInviteModal(workspace)}
                      className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                      title="Invite Member"
                    >
                      <UserPlus className="h-5 w-5" />
                    </button>
                    {currentUser && workspace.owner_id === currentUser.id && (
                      <>
                        <button
                          onClick={() => openEditModal(workspace)}
                          className="p-1 text-slate-400 hover:text-blue-600 transition-colors"
                          title="Edit Workspace"
                        >
                          <Edit2 className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleDeleteWorkspace(workspace.id)}
                          className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                          title="Delete Workspace"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{workspace.name}</h3>
                <div className="flex items-center text-sm text-slate-500 mb-4">
                  <Users className="h-4 w-4 mr-1" />
                  <span>Created {new Date(workspace.created_at).toLocaleDateString()}</span>
                </div>
                <button
                  onClick={() => navigate(`/workspace/${workspace.id}`)}
                  className="w-full py-2 px-4 border border-slate-300 rounded-md shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-colors"
                >
                  Open Workspace
                </button>
              </div>
            ))}
            
            {workspaces.length === 0 && (
              <div className="col-span-full text-center py-12 bg-white rounded-lg border border-dashed border-slate-300">
                <Briefcase className="mx-auto h-12 w-12 text-slate-400" />
                <h3 className="mt-2 text-sm font-medium text-slate-900">No workspaces</h3>
                <p className="mt-1 text-sm text-slate-500">Get started by creating a new workspace.</p>
                <div className="mt-6">
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900"
                  >
                    <Plus className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                    New Workspace
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Create Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Create New Workspace</h3>
                <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <form onSubmit={handleCreateWorkspace}>
                <div className="mb-4">
                  <label htmlFor="workspaceName" className="block text-sm font-medium text-slate-700 mb-1">
                    Workspace Name
                  </label>
                  <input
                    type="text"
                    id="workspaceName"
                    required
                    value={newWorkspaceName}
                    onChange={(e) => setNewWorkspaceName(e.target.value)}
                    className="block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-900 focus:ring-slate-900 sm:text-sm border p-2"
                    placeholder="My Awesome Workspace"
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50"
                  >
                    {actionLoading ? 'Creating...' : 'Create Workspace'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {showEditModal && (
          <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Edit Workspace</h3>
                <button onClick={() => setShowEditModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <form onSubmit={handleEditWorkspace}>
                <div className="mb-4">
                  <label htmlFor="editWorkspaceName" className="block text-sm font-medium text-slate-700 mb-1">
                    Workspace Name
                  </label>
                  <input
                    type="text"
                    id="editWorkspaceName"
                    required
                    value={newWorkspaceName}
                    onChange={(e) => setNewWorkspaceName(e.target.value)}
                    className="block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-900 focus:ring-slate-900 sm:text-sm border p-2"
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowEditModal(false)}
                    className="px-4 py-2 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50"
                  >
                    {actionLoading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Invite Modal */}
        {showInviteModal && (
          <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Invite Member</h3>
                <button onClick={() => setShowInviteModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <form onSubmit={handleInviteMember}>
                <div className="mb-4">
                  <label htmlFor="inviteUserId" className="block text-sm font-medium text-slate-700 mb-1">
                    User ID
                  </label>
                  <input
                    type="text"
                    id="inviteUserId"
                    required
                    value={inviteUserId}
                    onChange={(e) => setInviteUserId(e.target.value)}
                    className="block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-900 focus:ring-slate-900 sm:text-sm border p-2"
                    placeholder="Enter User ID"
                  />
                  <p className="mt-1 text-xs text-slate-500">Enter the ID of the user you want to invite.</p>
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowInviteModal(false)}
                    className="px-4 py-2 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={actionLoading}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 disabled:opacity-50"
                  >
                    {actionLoading ? 'Inviting...' : 'Invite'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
