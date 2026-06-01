import React from "react";
import { View, Dimensions, Text, ScrollView } from "react-native";
import { LineChart } from "react-native-chart-kit";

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

const COLORS = [
  "#42A5F5", "#FFA726", "#66BB6A", "#EF5350",
  "#AB47BC", "#26C6DA", "#FF7043", "#8D6E63",
  "#78909C", "#EC407A",
];

const ActivityTypeLineChart: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) return null;

  const getColor = (index: number) =>
    COLORS[index % COLORS.length];

  // Each activity type is its own dataset with one point
  // We need at least 2 points per dataset for LineChart to render
  // So we create a timeline of all type names as X axis
  // and each dataset has values only at its position (0 elsewhere)
 

  const labels = React.useMemo(
  () => data.map(t => t.activityTypeNameEn || t.activityTypeNameAr || "Unknown"),
  [data]
);

const datasets = React.useMemo(() =>
  data.map((activity, index) => {
    const counts = data.map((_, i) =>
      i === index ? activity.activeCount || 0 : 0
    );
    return {
      data: counts,
      color: () => COLORS[index % COLORS.length],
      strokeWidth: 2,
    };
  }),
[data]);

  const legend = data.map(
    t => t.activityTypeNameEn || t.activityTypeNameAr || "Unknown"
  );

  const chartWidth = Math.max(screenWidth - 20, labels.length * 90);

  return (
    <View>
      <Text style={{ fontWeight: "bold", marginBottom: 10, fontSize: 14 }}>
        Activity Types
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <LineChart
          data={{ labels, datasets }}
          width={chartWidth}
          height={140}
          chartConfig={{
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            decimalPlaces: 0,
            color: () => "#000",
            labelColor: () => "#000",
            propsForDots: {
              r: "4"
            },
            propsForLabels: {
              fontSize: 10
            }
          }}
          bezier
          style={{
            borderRadius: 12,
            paddingBottom: 5
          }}
        />
      </ScrollView>

      {/* Custom Legend */}
      <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 0, paddingHorizontal: 4 }}>
        {data.map((a, index) => (
          <View
            key={index}
            style={{ flexDirection: "row", alignItems: "center", marginRight: 12, marginBottom: 6 }}
          >
            <View
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: getColor(index),
                marginRight: 4,
              }}
            />
            <Text style={{ fontSize: 10 }}>
              {a.activityTypeNameEn || a.activityTypeNameAr || "Unknown"}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default ActivityTypeLineChart;