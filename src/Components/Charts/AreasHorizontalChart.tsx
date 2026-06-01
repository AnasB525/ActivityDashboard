import React from "react";
import { View, ScrollView, Dimensions,Text } from "react-native";
import { BarChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

type Area = {
  areaNameEn?: string;
  areaNameAr?: string;
  activeCount?: number;
};

type Props = {
  data: Area[];
};

const ActivityAreasHorizontalChart: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) return null;


  const labels = React.useMemo(
    () => data.map(a => a.areaNameEn || a.areaNameAr || "Unknown"),
    [data]
  );

  const activeData = React.useMemo(
  () => data.map(a => a.activeCount || 0),
  [data]
);

  return (
    <ScrollView horizontal>
      
      <View>
        <Text style={{ fontWeight: "bold", marginBottom: 0 }}>Activity Areas</Text>
        <BarChart
          data={{
            labels,
            datasets: [{ data: activeData }]
          }}
          width={Math.max(screenWidth, labels.length * 80)}
          height={160}
          fromZero
          showValuesOnTopOfBars

          yAxisLabel=""  
          yAxisSuffix="" 

          chartConfig={{
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(66,165,245,${opacity})`,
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

export default ActivityAreasHorizontalChart;