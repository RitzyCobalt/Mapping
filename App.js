import React from "react"
import { Map, Marker, Overlay, GeoJson, ZoomControl } from "pigeon-maps"

export default function WatershedMap() {
  // Your 5 Watershed Points from Naic
  const points = [
    { anchor: [14.332696, 120.778908], id: 1 },
    { anchor: [14.332922, 120.778781], id: 2 },
    { anchor: [14.333113, 120.778712], id: 3 },
    { anchor: [14.333331, 120.778747], id: 4 },
    { anchor: [14.333532, 120.778836], id: 5 },
  ]

  // The Polygon for St. Julianne Homes (Closed Loop)
  const mainWatershedGeoJson = {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [120.780107, 14.332658], // Start point
              [120.778537, 14.331791],
              [120.772892, 14.335706],
              [120.774144, 14.336993],
              [120.780107, 14.332658]  // End point (must match start)
            ]
          ]
        }
      }
    ]
  }
  return (
    <div style={{ height: "100vh", width: "100vw" }}>
      <Map defaultCenter={[14.333, 120.778]} defaultZoom={16}>
        <ZoomControl />

        {/* This component reads the data from Part 1 and draws the area */}
        <GeoJson
          data={mainWatershedGeoJson}
          styleCallback={() => ({
            fill: "rgba(48, 165, 255, 0.3)", // Light blue watershed area
            stroke: "blue",                // Darker blue border
            strokeWidth: "2"
          })}
        />

        {/* This loops through your points and places the red markers */}
        {points.map((p) => (
          <Marker 
            key={p.id} 
            anchor={p.anchor} 
            color="red" 
            onClick={() => alert(`Watershed Point ${p.id}`)} 
          />
        ))}
      </Map>
    </div>
  )
}