import React from "react";
import { View, Text, LayoutChangeEvent } from "react-native";
import { BarChart } from "react-native-chart-kit";

type Trend = {
  activityDate?: string;
  totalCount?: number;
};

type Props = {
  data: Trend[];
};

const DailyActivityTrendsChart: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) return null;

  const [containerWidth, setContainerWidth] = React.useState(0);

  const onLayout = (event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  };

  const labels = React.useMemo(
    () =>
      data.map(p =>
        p.activityDate
          ? new Date(p.activityDate).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "2-digit",
            })
          : "No Date"
      ),
    [data]
  );

  const counts = React.useMemo(
    () => data.map(p => p.totalCount || 0),
    [data]
  );

  return (
    <View onLayout={onLayout}>
      <Text style={{ fontWeight: "bold", marginBottom: 0 }}>
        Last Thirty Days Activity :
      </Text>

      {containerWidth > 0 && (
        <BarChart
          data={{
            labels,
            datasets: [{ data: counts }],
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
            barPercentage: 0.5,
          }}
          style={{ borderRadius: 12 }}
        />
      )}
    </View>
  );
};

export default DailyActivityTrendsChart;