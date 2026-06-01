import React from "react";
import { View, ScrollView, Dimensions,Text, LayoutChangeEvent } from "react-native";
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


  const filteredData = React.useMemo(
  () => (data || []).filter(a => (a.activeCount || 0) >= 5),
  [data]
);

const truncate = (text: string, maxLength = 10) =>
  text.length > maxLength ? text.slice(0, maxLength) + "..." : text;

if (!filteredData || filteredData.length === 0) return null;

const labels = React.useMemo(
  () =>
    filteredData.map(a =>
      truncate(a.areaNameEn || a.areaNameAr || "Unknown", 13)
    ),
  [filteredData]
);

const activeData = React.useMemo(
  () => filteredData.map(a => a.activeCount || 0),
  [filteredData]
);
const [containerWidth, setContainerWidth] = React.useState(0);

  const onLayout = (event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  };

  return (
     <View onLayout={onLayout}>
          <Text style={{ fontWeight: "bold", marginBottom: 0 }}>
            Last Thirty Days Activity :
          </Text>
    
          {containerWidth > 0 && (
            <BarChart
              data={{
                labels,
                datasets: [{ data: activeData }]
              }}
              width={containerWidth}
              height={210}
              fromZero
              showValuesOnTopOfBars
              yAxisLabel=""
              yAxisSuffix=""
              verticalLabelRotation={-48}
              chartConfig={{
                backgroundGradientFrom: "#fff",
                backgroundGradientTo: "#fff",
                decimalPlaces: 0,
                color: () => "#42A5F5",
                labelColor: () => "#000",
                propsForLabels: {
                  fontSize: 8,
                },
                barPercentage: 0.4,
              }}
              style={{ borderRadius: 12 }}
            />
          )}
        </View>
  );
};

export default ActivityAreasHorizontalChart;