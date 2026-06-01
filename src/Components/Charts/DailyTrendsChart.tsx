import React from "react";
import { View, Dimensions, Text, ScrollView } from "react-native";
import { BarChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

type Trend = {
  activityDate?: string;
  totalCount?: number;
};

type Props = {
  data: Trend[];
};

const DailyActivityTrendsChart: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) return null;

 
  const labels = React.useMemo(
  () =>
    data.map(p =>
      p.activityDate
        ? new Date(p.activityDate).toLocaleDateString()
        : "No Date"
    ),
  [data]
);

  const [chartWidth, setChartWidth] = React.useState(0);

  // const counts = data.map(p => p.totalCount || 0);
  const counts = React.useMemo(
  () => data.map(p => p.totalCount || 0),
  [data]
);

  return (
    <ScrollView horizontal>
    <View>
      <Text style={{ fontWeight: "bold", marginBottom: 0 }}>Last Thirty Days Activity :</Text>
      <BarChart
        data={{
          labels,
          datasets: [{ data: counts }]
        }}
        width={Math.max(screenWidth, labels.length * 80)}
        height={160}
        fromZero
        showValuesOnTopOfBars
        yAxisLabel=""
        yAxisSuffix="" 
        
        verticalLabelRotation={0}
        chartConfig={{
          backgroundGradientFrom: "#fff",
          backgroundGradientTo: "#fff",
          decimalPlaces: 0,
          color: () => "#42A5F5",
          labelColor: () => "#000",
          propsForLabels: {
              fontSize: 10
            }
        }}
        
        style={{ borderRadius: 12 }}
      />
    </View>
    </ScrollView>
  );
};

export default DailyActivityTrendsChart;