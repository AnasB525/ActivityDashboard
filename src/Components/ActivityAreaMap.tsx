import React, { useRef } from "react";
import { View, Text } from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { createStyles } from "../Utils/createStyles";

type ActivityAreaLocation = {
  latitude: number;
  longitude: number;
  areaCount: number;
};

type Props = {
  data?: ActivityAreaLocation[];
};

const ActivityAreaMap: React.FC<Props> = ({ data = [] }) => {
  const mapRef = useRef<MapView>(null);

  const BOUNDS = {
    southwest: { latitude: 21.589334, longitude: 39.105589 },
    northeast: { latitude: 21.625280, longitude: 39.107503 },
  };

  const getRegionFromBounds = (sw: any, ne: any) => {
    return {
      latitude: (sw.latitude + ne.latitude) / 2,
      longitude: (sw.longitude + ne.longitude) / 2,
      latitudeDelta: ne.latitude - sw.latitude,
      longitudeDelta: ne.longitude - sw.longitude,
    };
  };

  const handleMapReady = () => {
    const region = getRegionFromBounds(
      BOUNDS.southwest,
      BOUNDS.northeast
    );

    mapRef.current?.animateToRegion(region, 0);

      mapRef.current?.animateCamera(
    {
      heading: 90,
      pitch: 0,
      zoom: 15,
    },
    { duration: 0 }
  );
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        mapType="satellite"
        rotateEnabled={false}
        pitchEnabled={false}
        onMapReady={handleMapReady}
      >
        {data.map((item, index) => (
          <Marker
            key={index}
            coordinate={{
              latitude: item.latitude,
              longitude: item.longitude,
            }}
          >
            <View style={styles.marker}>
              <Text style={styles.markerText}>{item.areaCount}</Text>
            </View>
          </Marker>
        ))}
      </MapView>
    </View>
  );
};

export default ActivityAreaMap;

const styles = createStyles({
  container: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
    overflow: "hidden",
  },
  map: {
    flex: 1,
  },
  marker: {
    backgroundColor: "#007cc4ff",
    padding: 6,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "white",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 30,
  },
  markerText: {
    color: "white",
    fontWeight: "bold",
  },
});