import React from "react";
import { View, Text, LayoutChangeEvent } from "react-native";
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

const fixedColors = ["#42A5F5", "#FFA726", "#66BB6A", "#EF5350", "#AB47BC"];

const getColor = (index: number, total: number) =>
  index < fixedColors.length
    ? fixedColors[index]
    : `hsl(${(index * 360) / total}, 70%, 50%)`;

const parseDate = (dateStr: string) => {
  const [datePart, timePart] = dateStr.split(" ");
  const [day, month, year] = datePart.split("/");
  return new Date(`${year}-${month}-${day}T${timePart}`);
};

const EmployeeLineChart: React.FC<Props> = ({ data }) => {
  const [containerWidth, setContainerWidth] = React.useState(0);

  const onLayout = (event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  };

  const timestamps = React.useMemo(() => {
    if (!data || data.length === 0) return [];
    return Array.from(new Set(data.map(x => x.creationTime))).sort(
      (a, b) => parseDate(a).getTime() - parseDate(b).getTime()
    );
  }, [data]);

  const employees = React.useMemo(() => {
    if (!data || data.length === 0) return [];
    return Array.from(
      new Set(data.map(x => x.userNameEn || x.userNameAr || "Unknown"))
    );
  }, [data]);

  const datasets = React.useMemo(() => {
    if (!data || data.length === 0) return [{ data: [0], color: () => "#000", strokeWidth: 2 }];
    return employees.map((emp, index) => ({
      data: timestamps.map(ts => {
        const record = data.find(
          x =>
            (x.userNameEn || x.userNameAr || "Unknown") === emp &&
            x.creationTime === ts
        );
        return record ? record.totalCount : 0;
      }),
      color: () => getColor(index, employees.length),
      strokeWidth: 2,
    }));
  }, [data, timestamps, employees]);

  const labels = React.useMemo(() => {
    if (!data || data.length === 0) return [];
    return timestamps.map(t =>
      parseDate(t).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
      })
    );
  }, [timestamps]);

  if (!data || data.length === 0) return null;

  return (
    <View onLayout={onLayout}>
      <Text style={{ fontWeight: "bold", marginBottom: 10 }}>
        Activity Employee Trend Analysis last 7 days
      </Text>

      {containerWidth > 0 && (
        <LineChart
          data={{ labels, datasets }}
          width={containerWidth}
          height={200}
          chartConfig={{
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            decimalPlaces: 0,
            color: () => "#00000036",
            labelColor: () => "#000",
            propsForDots: { r: "4" },
            propsForLabels: { fontSize: 8 },
          }}
          bezier
          verticalLabelRotation={-90}
          style={{ borderRadius: 12, paddingBottom: 3 }}
        />
      )}

      <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
        {employees.map((emp, index) => (
          <View
            key={emp}
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginRight: 3,
              marginBottom: 4,
            }}
          >
            <View
              style={{
                width: 10,
                height: 10,
                backgroundColor: getColor(index, employees.length),
                marginRight: 2,
                borderRadius: 2,
              }}
            />
            <Text style={{ fontSize: 7 }}>{emp}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default EmployeeLineChart;