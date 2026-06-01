

export interface ActivityData {
  activitySummary: ActivitySummary;
  activityPriorities: ActivityPriority[];
  activityDepartments: ActivityDepartment[];
  activityTypes: ActivityType[];
  activityAreas: ActivityArea[];
  dailyActivityTrends: DailyActivityTrend[];
  activityAreaLocation: ActivityAreaLocation[];
  activityEmployeeTrendAnalysis: ActivityEmployeeTrend[];
}

export interface ActivitySummary {
  totalActivities: number;
  activeActivities: number;
  inactiveActivities: number;
  activitiesInDateRange: number;
  activitiesToday: number;
  activitiesThisWeek: number;
  activitiesThisMonth: number;
  uniqueActivityTypes: number;
  uniqueDepartments: number;
  uniqueAreas: number;
}

export interface ActivityPriority {
  priorityId: number;
  priorityNameEn: string;
  priorityNameAr: string;
  priorityIconPath: string;
  totalCount: number;
  activeCount: number;
  countInDateRange: number;
}

export interface ActivityDepartment {
  departmentId: number;
  departmentNameEn: string;
  departmentNameAr: string;
  totalCount: number;
  activeCount: number;
  countInDateRange: number;
}

export interface ActivityType {
  activityTypeId: number;
  activityTypeNameEn: string;
  activityTypeNameAr: string;
  activityTypeIconPath: string;

  parentActivityTypeId: number;
  parentActivityTypeNameEn: string;
  parentActivityTypeNameAr: string;

  departmentId: number;
  departmentNameEn: string;
  departmentNameAr: string;

  totalCount: number;
  activeCount: number;
  countInDateRange: number;
}


export interface ActivityArea {
  areaId: number;
  areaNameEn: string;
  areaNameAr: string;
  totalCount: number;
  activeCount: number;
  countInDateRange: number;
}

export interface DailyActivityTrend {
  activityDate: string;
  totalCount: number;
  activeCount: number;
}

export interface ActivityAreaLocation {
  longitude: number;
  latitude: number;
  areaCount: number;
}

export interface ActivityData {
  activitySummary: ActivitySummary;
  activityPriorities: ActivityPriority[];
  activityDepartments: ActivityDepartment[];
  activityTypes: ActivityType[];
  activityAreas: ActivityArea[];
  dailyActivityTrends: DailyActivityTrend[];
  activityAreaLocation: ActivityAreaLocation[];
  activityEmployeeTrendAnalysis: ActivityEmployeeTrend[];
}

export interface ActivityEmployeeTrend {
  userNameEn: string;
  userNameAr: string;
  creationTime: string; 
  totalCount: number;
}