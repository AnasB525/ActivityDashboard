import React from "react";
import { View, Dimensions, Text, ScrollView, LayoutChangeEvent } from "react-native";
import { BarChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

type Activity = {
  departmentNameEn?: string;
  departmentNameAr?: string;
  activityTypeNameEn?: string;
  activityTypeNameAr?: string;
  activeCount?: number;
};

type Props = {
  data: Activity[];
};

const ActivityTypeBarChart: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) return null;

  const truncate = (text: string, maxLength = 10) =>
  text.length > maxLength ? text.slice(0, maxLength) + "..." : text;

 
  const labels = React.useMemo(
    () =>
      data.map(a =>
        truncate(a.activityTypeNameEn || a.activityTypeNameAr || "Unknown", 13)
      ),
    [data]
  );

  const counts = React.useMemo(
    () => data.map(t => t.activeCount || 0),
    [data]
  );

  const [containerWidth, setContainerWidth] = React.useState(0);

  const onLayout = (event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  };

  return (
     <View onLayout={onLayout}>
          <Text style={{ fontWeight: "bold", marginBottom: 0 }}>
            Activity By Type :
          </Text>
    
          {containerWidth > 0 && (
            <BarChart
              data={{
                labels,
                datasets: [{ data: counts }],
              }}
              width={containerWidth}
              height={220}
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
                  fontSize: 8,
                },
                barPercentage: 0.5,
              }}
              style={{ borderRadius: 12 }}
            />
          )}
        </View>
  );
};

export default ActivityTypeBarChart;