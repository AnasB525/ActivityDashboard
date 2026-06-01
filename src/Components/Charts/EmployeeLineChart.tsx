import React from "react";
import { View, Text, ScrollView } from "react-native";
import { LineChart } from "react-native-chart-kit";

type ActivityItem = {
  creationTime: string;
  userNameEn?: string;
  userNameAr?: string;
  totalCount: number;
};

type Props = {
  data: ActivityItem[];
};

const EmployeeLineChart: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) return null;

  const parseDate = (dateStr: string) => {
    const [datePart, timePart] = dateStr.split(" ");
    const [day, month, year] = datePart.split("/");
    return new Date(`${year}-${month}-${day}T${timePart}`);
  };

  const timestamps = Array.from(
    new Set(data.map(x => x.creationTime))
  ).sort(
    (a, b) => parseDate(a).getTime() - parseDate(b).getTime()
  );


  const employees = Array.from(
    new Set(data.map(x => x.userNameEn || x.userNameAr || "Unknown"))
  );

  const fixedColors = ["#42A5F5", "#FFA726", "#66BB6A", "#EF5350", "#AB47BC"];

  const datasets = employees.map((emp, index) => {
    const color =
      index < fixedColors.length
        ? fixedColors[index]
        : `hsl(${(index * 360) / employees.length}, 70%, 50%)`;

    const counts = timestamps.map(ts => {
      const record = data.find(
        x =>
          (x.userNameEn || x.userNameAr || "Unknown") === emp &&
          x.creationTime === ts
      );
      return record ? record.totalCount : 0;
    });

    return {
      data: counts,
      color: () => color,
      strokeWidth: 2
    };
  });

  
  const labels = timestamps.map(t =>
    parseDate(t).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit"
    })
  );


  const chartWidth = Math.max(350, timestamps.length * 70);

  return (
    <View>
      <Text style={{ fontWeight: "bold", marginBottom: 10 }}>
        Activity Employee Trend Analysis
      </Text>

      {/* ✅ Scrollable chart */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <LineChart
          data={{
            labels,
            datasets
          }}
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

      {/* ✅ Custom Legend */}
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
        }}
      >
        {employees.map((emp, index) => {
          const color =
            index < fixedColors.length
              ? fixedColors[index]
              : `hsl(${(index * 360) / employees.length}, 70%, 50%)`;

          return (
            <View
              key={emp}
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginRight: 5,
                marginBottom: 0,
              }}
            >
              <View
                style={{
                  width: 10,
                  height: 10,
                  backgroundColor: color,
                  marginRight: 2,
                  borderRadius: 2
                }}
              />
              <Text style={{ fontSize: 10 }}>{emp}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default EmployeeLineChart;