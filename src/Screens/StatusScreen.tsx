import React, { useEffect, useState, useRef } from 'react';
import { ActivityIndicator, Text, View, InteractionManager } from 'react-native';
import { createStyles } from "../Utils/createStyles";
import { ActivityData } from "../api/ApiResponse";
import ActivityAreaMap from '../Components/ActivityAreaMap';
import EmployeeLineChart from '../Components/Charts/EmployeeLineChart';
import DailyActivityTrendsChart from '../Components/Charts/DailyTrendsChart';
import ActivityAreasHorizontalChart from '../Components/Charts/AreasHorizontalChart';
import ActivityTypeLineChart from '../Components/Charts/TypesLineChart';
import api from '../api/api';

 const views = ["map", "stats", "charts1","charts2"];


const StatusScreen = () => {

  const [dashboardData, setDashboardData] = useState<ActivityData>();
  const [loading, setLoading] = useState(false);
  const [refreshDateTime, setRefreshDateTime] = useState<string>();
  const [currentView, setCurrentView] = useState(0);
  

  const [chartsStep, setChartsStep] = useState(0);

  const lastViewSwitchRef = useRef(Date.now());

  const GetDashboardData = async () => {
    try {
      const now = new Date();

      const dateFrom = new Date(now);
      dateFrom.setDate(now.getDate() - 7);

      const dateTo = now;

      const payload = {
        dateFrom: dateFrom.toISOString(),
        dateTo: dateTo.toISOString()
      };

      const response = await api.post("/Dashboard/get-activity-dashboard", payload);
      setDashboardData(response.data.data);
    }
    catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      const now = new Date();
      const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      setRefreshDateTime(time);
    }
  };

  useEffect(() => {

    GetDashboardData();

    const dataInterval = setInterval(() => {
      GetDashboardData();
    }, 60000);

    const viewInterval = setInterval(() => {
      const now = Date.now();

      if (now - lastViewSwitchRef.current >= 30000) {
        setCurrentView(prev => (prev + 1) % views.length);
        lastViewSwitchRef.current = now;
      }
    }, 1000);

    return () => {
      clearInterval(dataInterval);
      clearInterval(viewInterval);
    };

  }, []);

  useEffect(() => {
  if (currentView === 2 ) {
    setChartsStep(0);

    let cancelled = false;

    const delay = (ms: number) => new Promise((resolve:any) => setTimeout(resolve, ms));

    const loadChartsSequentially = async () => {
      await delay(100);
      if (cancelled) return;
      setChartsStep(1);

      await delay(100);
      if (cancelled) return;
      setChartsStep(2);
    };
    

    loadChartsSequentially();

    return () => {
      cancelled = true;
    };
  }

  if (currentView === 3 ) {
    setChartsStep(0);

    let cancelled = false;

    const delay = (ms: number) => new Promise((resolve:any) => setTimeout(resolve, ms));

    const loadChartsSequentially = async () => {
      await delay(100);
      if (cancelled) return;
      setChartsStep(3);

      await delay(100);
      if (cancelled) return;
      setChartsStep(4);
    };
    

    loadChartsSequentially();

    return () => {
      cancelled = true;
    };
  }
}, [currentView]);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size={80} color="#007cc4ff" />
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>

      {/* Map */}
      {currentView === 0 && (
        <View style={styles.fullView}>
          <View style={styles.container}>
            <View style={styles.MapContainer}>
              <ActivityAreaMap
                data={dashboardData?.activityAreaLocation}
              />
            </View>
          </View>
        </View>
      )}

      {/* Statstics */}
      {currentView === 1 && (
        <View style={styles.fullView}>
          <View style={styles.container}>
            <View style={styles.DetailsContainer}>

              <View style={styles.NumericDetailsContainer}>
                <View style={[styles.numbersContainer, { flexBasis: "100%", backgroundColor: '#007cc4ff' }]}>
                  <Text style={[styles.TextStyle, { color: "white" }]}>Total Activities</Text>
                  <Text style={{ color: "white" }}>{dashboardData?.activitySummary?.totalActivities}</Text>
                </View>
              </View>

              <View style={styles.NumericDetailsContainer}>

                <View style={styles.numbersContainer}>
                  <Text style={styles.TextStyle}>Activities This Month</Text>
                  <Text>{dashboardData?.activitySummary?.activitiesThisMonth}</Text>
                </View>

                <View style={styles.numbersContainer}>
                  <Text style={styles.TextStyle}>Activities This Week</Text>
                  <Text>{dashboardData?.activitySummary?.activitiesThisWeek}</Text>
                </View>

                <View style={styles.numbersContainer}>
                  <Text style={styles.TextStyle}>Activities Today</Text>
                  <Text>{dashboardData?.activitySummary?.activitiesToday}</Text>
                </View>

              </View>

              <View style={styles.NumericDetailsContainer}>

                <View style={styles.numbersContainer}>
                  <Text style={styles.TextStyle}>Unique Activity Type</Text>
                  <Text>{dashboardData?.activitySummary?.uniqueActivityTypes}</Text>
                </View>

                <View style={styles.numbersContainer}>
                  <Text style={styles.TextStyle}>Unique Departments</Text>
                  <Text>{dashboardData?.activitySummary?.uniqueDepartments}</Text>
                </View>

                <View style={styles.numbersContainer}>
                  <Text style={styles.TextStyle}>Unique Areas</Text>
                  <Text>{dashboardData?.activitySummary?.uniqueAreas}</Text>
                </View>

              </View>

            </View>
          </View>
        </View>
      )}

      {/* Charts 1*/}
      {currentView === 2 && (
        <View style={styles.fullView}>
          <View style={styles.chartsContainer}>

            {chartsStep >= 1 &&(dashboardData?.dailyActivityTrends?.length ?? 0)>0&& (
              <View style={styles.chartBox}>
                <DailyActivityTrendsChart data={dashboardData?.dailyActivityTrends || []} />
              </View>
            )}

            {chartsStep >= 2 &&(dashboardData?.activityTypes?.length ?? 0)>0&&(
              <View style={styles.chartBox}>
                <ActivityTypeLineChart data={dashboardData?.activityTypes || []} />
              </View>
            )}

          </View>
        </View>
      )}


       {/* Charts 2*/}
      {currentView === 3 && (
        <View style={styles.fullView}>
          <View style={styles.chartsContainer}>

            {chartsStep >= 3 &&(dashboardData?.activityAreas?.length ?? 0)>0&& (
              <View style={styles.chartBox}>
                <ActivityAreasHorizontalChart data={dashboardData?.activityAreas || []} />
              </View>
            )}


            {chartsStep >= 4 &&(dashboardData?.activityEmployeeTrendAnalysis?.length ?? 0)>0&& (
              <View style={styles.chartBox}>
                <EmployeeLineChart data={dashboardData?.activityEmployeeTrendAnalysis || []} />
              </View>
            )}

          </View>
        </View>
      )}

      {/* Last Refresh */}
      <Text style={styles.LastRefreshText}>Last Refresh: {refreshDateTime}</Text>

    </View>
  );
};

const styles = createStyles({
  ScrrollContainer: {
    flex: 1,
    padding: 10,
    backgroundColor: 'white',
    flexDirection: 'column',
  },
  container: {
    flex: 1,
    padding: 10,
    height: "165rem",
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'row',
    gap: '1rem'
  },
  MapContainer: {
    flex: 1.5,
    backgroundColor: 'white',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    borderRadius: 8,
    elevation: 5,
  },
  DetailsContainer: {
    flex: 1,
    paddingLeft: '5rem',
    justifyContent: 'space-between',
  },
  NumericDetailsContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    width: "100%",
    gap: '1rem',
    height:"31%",
  },
  numbersContainer: {
    flexBasis: "30%",
    height: '100%',
    flex:1,
    backgroundColor: 'white',
    justifyContent: 'center',
    borderRadius: 8,
    elevation: 5,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  TextStyle: {
    color: "#007cc4ff",
    fontWeight: 'bold',
    textAlign: 'center'
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  LastRefreshText: {
    position: 'absolute',
    bottom: 10,
    right: 20,
    fontWeight: 'bold',
    backgroundColor: 'rgba(255,255,255,0.8)',
    padding: 2,
    borderRadius: 6,
  },
  screen: {
    flex: 1,
    backgroundColor: 'white',
  },
  fullView: {
    flex: 1,
    padding: 10,
  },
  chartsContainer: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignContent: "flex-start",
    padding: 10,
  },
  chartBox: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: 8,
    padding: 5,
    marginBottom: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  
});

export default StatusScreen;