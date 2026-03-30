import api from './api';

export interface DashboardStats {
  total_students: number;
  pending_admissions: number;
  total_agents: number;
  total_revenue: number;
}

export interface RecentApplication {
  id: number;
  student_name: string;
  course: string;
  status: string;
  application_date: string;
}

export const getDashboardStats = async (): Promise<DashboardStats> => {
  try {
    console.log('Fetching dashboard stats...');
    const response = await api.get('/dashboard/stats');
    console.log('Dashboard stats response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch dashboard stats:', error);
    return {
      total_students: 0,
      pending_admissions: 0,
      total_agents: 0,
      total_revenue: 0
    };
  }
};

export const getRecentApplications = async (limit: number = 5): Promise<RecentApplication[]> => {
  try {
    console.log('Fetching recent applications...');
    const response = await api.get(`/dashboard/recent-applications?limit=${limit}`);
    console.log('Recent applications response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch recent applications:', error);
    return [];
  }
};

// For backward compatibility
export const dashboardService = {
  getStats: getDashboardStats,
  getRecentApplications: getRecentApplications
};
