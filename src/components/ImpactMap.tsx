import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { feature } from 'topojson-client';
import { motion } from 'motion/react';

const locations = [
  { name: "Kampala, Uganda", coords: [32.5825, 0.3476], type: "Innovator", color: "#800000" },
  { name: "Nairobi, Kenya", coords: [36.8219, -1.2921], type: "Innovator", color: "#800000" },
  { name: "Lagos, Nigeria", coords: [3.3792, 6.5244], type: "Innovator", color: "#800000" },
  { name: "Cape Town, South Africa", coords: [18.4241, -33.9249], type: "Mentor", color: "#EAB308" },
  { name: "New York, USA", coords: [-74.0060, 40.7128], type: "Partner", color: "#2563EB" },
  { name: "London, UK", coords: [-0.1276, 51.5074], type: "Partner", color: "#2563EB" },
  { name: "Helsinki, Finland", coords: [24.9384, 60.1699], type: "Partner", color: "#2563EB" },
  { name: "Mumbai, India", coords: [72.8777, 19.0760], type: "Innovator", color: "#800000" },
  { name: "Singapore", coords: [103.8198, 1.3521], type: "Mentor", color: "#EAB308" },
  { name: "Sydney, Australia", coords: [151.2093, -33.8688], type: "Innovator", color: "#800000" },
  { name: "Berlin, Germany", coords: [13.4050, 52.5200], type: "Mentor", color: "#EAB308" },
  { name: "San Francisco, USA", coords: [-122.4194, 37.7749], type: "Partner", color: "#2563EB" },
];

export default function ImpactMap() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [tooltip, setTooltip] = useState<{ name: string, type: string, x: number, y: number } | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 1200;
    const height = 600;

    const svg = d3.select(svgRef.current)
      .attr("viewBox", `0 0 ${width} ${height}`)
      .attr("preserveAspectRatio", "xMidYMid meet");

    svg.selectAll("*").remove();

    const projection = d3.geoMercator()
      .scale(180)
      .translate([width / 2, height / 1.5]);

    const path = d3.geoPath().projection(projection);

    const g = svg.append("g");

    // Load world map data
    d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json").then((data: any) => {
      const countries = feature(data, data.objects.countries);

      g.selectAll("path")
        .data((countries as any).features)
        .enter()
        .append("path")
        .attr("d", path as any)
        .attr("fill", "#f3f4f6")
        .attr("stroke", "#e5e7eb")
        .attr("stroke-width", 0.5);

      // Add markers
      const markers = g.selectAll("circle")
        .data(locations)
        .enter()
        .append("circle")
        .attr("cx", d => projection(d.coords as [number, number])![0])
        .attr("cy", d => projection(d.coords as [number, number])![1])
        .attr("r", 0)
        .attr("fill", d => d.color)
        .attr("stroke", "#fff")
        .attr("stroke-width", 1.5)
        .style("cursor", "pointer")
        .on("mouseenter", (event, d) => {
          const [x, y] = d3.pointer(event, svgRef.current);
          setTooltip({ name: d.name, type: d.type, x, y });
          d3.select(event.currentTarget)
            .transition()
            .duration(200)
            .attr("r", 10);
        })
        .on("mouseleave", (event) => {
          setTooltip(null);
          d3.select(event.currentTarget)
            .transition()
            .duration(200)
            .attr("r", 6);
        });

      markers.transition()
        .duration(1000)
        .delay((_, i) => i * 100)
        .attr("r", 6);
    });

    // Zoom functionality
    const zoom = d3.zoom()
      .scaleExtent([1, 8])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });

    svg.call(zoom as any);

  }, []);

  return (
    <div className="relative w-full bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden p-8">
      <div className="absolute top-8 left-8 z-10">
        <h3 className="text-2xl font-bold text-maroon-900 mb-2">Global Impact Network</h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-maroon-800" />
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Innovators</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gold-500" />
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Mentors</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-600" />
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Partners</span>
          </div>
        </div>
      </div>

      <svg ref={svgRef} className="w-full h-auto min-h-[400px] md:min-h-[600px]"></svg>

      {tooltip && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute pointer-events-none bg-maroon-900 text-white p-3 rounded-xl shadow-2xl z-50"
          style={{ left: tooltip.x + 15, top: tooltip.y - 40 }}
        >
          <p className="text-xs font-black uppercase tracking-widest text-gold-400 mb-1">{tooltip.type}</p>
          <p className="text-sm font-bold whitespace-nowrap">{tooltip.name}</p>
        </motion.div>
      )}

      <div className="absolute bottom-8 right-8 text-right">
        <p className="text-xs text-gray-400 font-medium italic">Scroll to zoom • Drag to pan</p>
      </div>
    </div>
  );
}
