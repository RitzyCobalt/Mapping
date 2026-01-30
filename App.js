import React, { useState } from "react"
import { Map, Marker, GeoJson, ZoomControl } from "pigeon-maps"

export default function WatershedSystem() {
  const [view, setView] = useState("map"); 
  const [selectedPoint, setSelectedPoint] = useState(null);

  // Updated names to "Sensor X"
  const points = [
    { id: 1, name: "Sensor 1", anchor: [14.332696, 120.778908], depth: 14, status: "Normal", lastUpdate: "2 mins ago" },
    { id: 2, name: "Sensor 2", anchor: [14.333113, 120.778712], depth: 17, status: "Warning", lastUpdate: "5 mins ago" },
    { id: 3, name: "Sensor 3", anchor: [14.333532, 120.778836], depth: 11, status: "Normal", lastUpdate: "1 min ago" },
  ];

  const mainWatershedGeoJson = {
    type: "FeatureCollection",
    features: [{
      type: "Feature",
      geometry: {
        type: "Polygon",
        coordinates: [[[120.780506, 14.333154], [120.778537, 14.331791], [120.777826, 14.333477], [120.778732, 14.334163], [120.780506, 14.333154]]]
      }
    }]
  };

  const getColor = (s) => s === "Critical" ? "red" : s === "Warning" ? "orange" : "#007bff";

  // Helper to determine the Header Title based on the view
  const getHeaderTitle = () => {
    if (view === "map") return "Real-time Spatial Monitoring";
    if (view === "logs") return "Historical Sensor Logs";
    if (view === "alerts") return "System Alerts & Notifications";
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Segoe UI', Tahoma, sans-serif", backgroundColor: "#f4f7f6" }}>
      
      {/* SIDEBAR NAVIGATION */}
      <aside style={{ width: "260px", backgroundColor: "#001529", color: "white", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px", background: "#002140", textAlign: "center" }}>
          <h3 style={{ margin: 0 }}>Labac-Alemang Watershed</h3>
          <small style={{ color: "#69C0FF", display: "block", marginBottom: "2px" }}>St. Julianne Homes Sector</small>
          <small style={{ color: "#A6ADB4", opacity: 0.8 }}>Naic, Cavite</small>
        </div>
        <nav style={{ flex: 1, marginTop: "20px" }}>
          <button onClick={() => setView("map")} style={navBtnStyle(view === "map")}>📍 Live Map</button>
          <button onClick={() => setView("logs")} style={navBtnStyle(view === "logs")}>📋 Data Logs</button>
          <button onClick={() => setView("alerts")} style={navBtnStyle(view === "alerts")}>🔔 Alerts</button>
        </nav>
        <div style={{ padding: "20px", fontSize: "12px", borderTop: "1px solid #333" }}>
          System Status: <span style={{ color: "#52c41a" }}>● Online</span>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        
        <header style={{ padding: "15px 30px", background: "white", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ margin: 0, color: "#333" }}>{getHeaderTitle()}</h2>
          <div style={{ background: "#e6f7ff", padding: "5px 15px", borderRadius: "20px", color: "#1890ff", fontSize: "14px" }}>
            Total Nodes: 3 Active
          </div>
        </header>

        <section style={{ flex: 1, position: "relative", overflowY: "auto" }}>
          
          {/* VIEW 1: MAP */}
          {view === "map" && (
            <>
              <Map defaultCenter={[14.333, 120.778]} defaultZoom={17}>
                <ZoomControl />
                <GeoJson data={mainWatershedGeoJson} styleCallback={() => ({ fill: "rgba(24, 144, 255, 0.2)", stroke: "#1890ff", strokeWidth: "2" })} />
                {points.map(p => (
                  <Marker key={p.id} anchor={p.anchor} color={getColor(p.status)} onClick={() => setSelectedPoint(p)} />
                ))}
              </Map>

              {selectedPoint && (
                <div style={cardStyle}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <h4 style={{ margin: 0 }}>{selectedPoint.name}</h4>
                    <button onClick={() => setSelectedPoint(null)} style={{ border: "none", background: "none", cursor: "pointer" }}>✕</button>
                  </div>
                  <hr />
                  
                  {/* DEPTH & STATUS */}
                  <p style={{ margin: "10px 0" }}>Depth: <strong>{selectedPoint.depth} in</strong></p>
                  <p style={{ margin: "10px 0" }}>Status: <span style={{ color: getColor(selectedPoint.status), fontWeight: "bold" }}>{selectedPoint.status}</span></p>
                  
                  {/* COORDINATES */}
                  <div style={{ marginTop: "15px", padding: "10px", backgroundColor: "#f9f9f9", borderRadius: "5px", fontSize: "12px", color: "#666" }}>
                    <strong>Location Details:</strong>
                    <div style={{ marginTop: "5px" }}>Latitude: {selectedPoint.anchor[0]}</div>
                    <div>Longitude: {selectedPoint.anchor[1]}</div>
                  </div>

                  <p style={{ fontSize: "11px", color: "#999", marginTop: "10px" }}>Updated: {selectedPoint.lastUpdate}</p>
                </div>
              )}
            </>
          )}

          {/* VIEW 2: LOGS */}
          {view === "logs" && (
            <div style={{ padding: "30px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", background: "white", borderRadius: "8px", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
                <thead style={{ background: "#fafafa", borderBottom: "1px solid #f0f0f0" }}>
                  <tr>
                    <th style={thStyle}>Device ID</th>
                    <th style={thStyle}>Coordinates</th>
                    <th style={thStyle}>Water Depth</th>
                    <th style={thStyle}>Risk Level</th>
                  </tr>
                </thead>
                <tbody>
                  {points.map(p => (
                    <tr key={p.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
                      <td style={tdStyle}>{p.name}</td>
                      <td style={{...tdStyle, fontSize: '12px', color: '#888'}}>
                        {p.anchor[0]}, {p.anchor[1]}
                      </td>
                      <td style={tdStyle}>{p.depth} in</td>
                      <td style={{ ...tdStyle, color: getColor(p.status), fontWeight: "bold" }}>{p.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ marginTop: "20px", color: "#666" }}>* These values are currently simulated. ESP32 hardware handshake pending Phase 2.</p>
            </div>
          )}

          {/* VIEW 3: ALERTS */}
          {view === "alerts" && (
             <div style={{ padding: "30px" }}>
                {/* Example simulated alerts based on your 'points' data */}
                <div style={alertItemStyle("orange")}>
                   <h4 style={{ margin: "0 0 5px 0", color: "#d46b08" }}>⚠️ Warning Threshold Met</h4>
                   <p style={{ margin: 0, color: "#555" }}><strong>Sensor 2</strong> is reporting water levels above 16 inches. Immediate verification recommended.</p>
                   <small style={{ color: "#999", display: "block", marginTop: "5px" }}>5 mins ago</small>
                </div>
                
                <div style={alertItemStyle("#007bff")}>
                   <h4 style={{ margin: "0 0 5px 0", color: "#0050b3" }}>ℹ️ System Maintenance</h4>
                   <p style={{ margin: 0, color: "#555" }}>Scheduled maintenance for Sensor 1 completed successfully.</p>
                   <small style={{ color: "#999", display: "block", marginTop: "5px" }}>2 hours ago</small>
                </div>

                {/* ADDED DISCLAIMER HERE */}
                <p style={{ marginTop: "20px", color: "#666" }}>* These values are currently simulated. ESP32 hardware handshake pending Phase 2.</p>
             </div>
          )}

        </section>
      </main>
    </div>
  );
}

// --- STYLES ---

const navBtnStyle = (active) => ({
  width: "100%", padding: "15px 20px", border: "none", textAlign: "left",
  background: active ? "#1890ff" : "transparent", color: "white",
  cursor: "pointer", fontSize: "16px", transition: "0.3s"
});

const thStyle = { padding: "15px", textAlign: "left", color: "#555", fontWeight: "600" };
const tdStyle = { padding: "15px", color: "#333" };
const cardStyle = {
  position: "absolute", top: "20px", right: "20px", width: "280px",
  backgroundColor: "white", padding: "20px", borderRadius: "12px",
  boxShadow: "0 8px 24px rgba(0,0,0,0.15)", zIndex: 1000
};

const alertItemStyle = (color) => ({
  backgroundColor: "white",
  borderLeft: `5px solid ${color}`,
  padding: "15px",
  marginBottom: "15px",
  borderRadius: "4px",
  boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
});
