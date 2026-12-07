export type DashboardRange = "7d" | "30d" | "90d" | "all";

export type DashboardStats = {
  totalAppointments: number;
  todayAppointments: number;
  pendingAppointments: number;
  upcomingAppointments: number;
  totalPatients: number;
  activePatients: number;
  totalDoctors: number;
  activeDoctors: number;
  publishedDoctors: number;
  totalEnquiries: number;
  newEnquiries: number;
  pendingEnquiries: number;
  totalBlogs: number;
  publishedBlogs: number;
  draftBlogs: number;
  totalTestimonials: number;
  publishedTestimonials: number;
  pendingTestimonials: number;
  total: number;
  today: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
  noShow: number;
  rescheduled: number;
  upcoming: number;
};

export type DashboardSnapshot = {
  range: DashboardRange;
  generatedAt: string;
  stats: DashboardStats;
  appointmentTrend: Array<{
    label: string;
    appointments: number;
    date: string;
  }>;
  statusDistribution: Array<{ name: string; value: number; color: string }>;
  treatmentPopularity: Array<{ name: string; value: number }>;
  upcomingAppointments: Array<{
    id: string;
    patient: string;
    doctor: string;
    treatment: string;
    time: string;
    status: string;
    appointmentDate: string;
    startTime: string;
  }>;
  calendarDays: Array<{ date: string; count: number }>;
  recentEnquiries: Array<{
    id: string;
    name: string;
    subject: string;
    status: string;
    time: string;
    createdAt: string;
  }>;
  recentActivities: Array<{
    id: string;
    module: string;
    summary: string;
    time: string;
    href: string;
  }>;
  notifications: Array<{
    id: string;
    title: string;
    time: string;
    href?: string;
  }>;
};
