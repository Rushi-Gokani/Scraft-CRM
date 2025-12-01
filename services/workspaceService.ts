import axios from 'axios';

const API_URL = 'https://openapi.nocodebackend.com';
const INSTANCE_ID = '54182_scraft_crm_database';
const API_TOKEN = '7c75216a2a9deb111680b64caeb3ad6af5d5fece5aee4fc06f5d0abd9d22';

export interface Workspace {
  id: number;
  owner_id: number;
  name: string;
  created_at: string;
}

export interface WorkspaceMember {
  id: number;
  workspace_id: number;
  user_id: number;
  role: string;
  created_at: string;
}

export const workspaceService = {
  async createWorkspace(name: string, ownerId: number) {
    try {
      const response = await axios.post(
        `${API_URL}/create/workspaces?Instance=${INSTANCE_ID}`,
        {
          name,
          owner_id: ownerId,
        },
        {
          headers: {
            'Authorization': `Bearer ${API_TOKEN}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error('Create workspace error:', error);
      throw error;
    }
  },

  async getWorkspaces(userId: number) {
    try {
      // 1. Get workspaces owned by user
      const ownedResponse = await axios.get(
        `${API_URL}/read/workspaces?Instance=${INSTANCE_ID}&owner_id=${userId}`,
        {
          headers: {
            'Authorization': `Bearer ${API_TOKEN}`,
          }
        }
      );
      
      const ownedWorkspaces = ownedResponse.data.data || [];

      // 2. Get workspaces where user is a member
      const memberResponse = await axios.get(
        `${API_URL}/read/workspace_members?Instance=${INSTANCE_ID}&user_id=${userId}`,
        {
          headers: {
            'Authorization': `Bearer ${API_TOKEN}`,
          }
        }
      );
      
      const memberRecords = memberResponse.data.data || [];
      const memberWorkspaceIds = memberRecords.map((m: WorkspaceMember) => m.workspace_id);
      
      let memberWorkspaces: Workspace[] = [];
      if (memberWorkspaceIds.length > 0) {
        // Fetch details for these workspaces
        // Note: The API might not support "IN" query easily for IDs in a simple way if not documented, 
        // but swagger says "field[in]=a,b,c". Let's try that.
        const idsStr = memberWorkspaceIds.join(',');
        const workspacesResponse = await axios.get(
          `${API_URL}/read/workspaces?Instance=${INSTANCE_ID}&id[in]=${idsStr}`,
          {
            headers: {
              'Authorization': `Bearer ${API_TOKEN}`,
            }
          }
        );
        memberWorkspaces = workspacesResponse.data.data || [];
      }

      // Combine and deduplicate (though they should be distinct sets usually)
      const allWorkspaces = [...ownedWorkspaces, ...memberWorkspaces];
      // Simple dedupe by ID just in case
      const uniqueWorkspaces = Array.from(new Map(allWorkspaces.map(item => [item.id, item])).values());
      
      return uniqueWorkspaces;
    } catch (error) {
      console.error('Get workspaces error:', error);
      throw error;
    }
  },

  async updateWorkspace(id: number, name: string) {
    try {
      const response = await axios.put(
        `${API_URL}/update/workspaces/${id}?Instance=${INSTANCE_ID}`,
        {
          name,
        },
        {
          headers: {
            'Authorization': `Bearer ${API_TOKEN}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error('Update workspace error:', error);
      throw error;
    }
  },

  async deleteWorkspace(id: number) {
    try {
      const response = await axios.delete(
        `${API_URL}/delete/workspaces/${id}?Instance=${INSTANCE_ID}`,
        {
          headers: {
            'Authorization': `Bearer ${API_TOKEN}`,
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error('Delete workspace error:', error);
      throw error;
    }
  },

  async inviteMember(workspaceId: number, userId: number, role: string = 'member') {
    try {
      const response = await axios.post(
        `${API_URL}/create/workspace_members?Instance=${INSTANCE_ID}`,
        {
          workspace_id: workspaceId,
          user_id: userId,
          role,
        },
        {
          headers: {
            'Authorization': `Bearer ${API_TOKEN}`,
            'Content-Type': 'application/json'
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error('Invite member error:', error);
      throw error;
    }
  },
  
  async getWorkspaceMembers(workspaceId: number) {
     try {
      const response = await axios.get(
        `${API_URL}/read/workspace_members?Instance=${INSTANCE_ID}&workspace_id=${workspaceId}`,
        {
          headers: {
            'Authorization': `Bearer ${API_TOKEN}`,
          }
        }
      );
      return response.data.data || [];
    } catch (error) {
      console.error('Get workspace members error:', error);
      throw error;
    }
  }
};
