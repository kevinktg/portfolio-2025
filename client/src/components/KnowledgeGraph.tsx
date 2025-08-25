import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { knowledgeGraphData, GraphNode, GraphEdge } from '../data/knowledgeGraph';
import './KnowledgeGraph.css';

interface NodeData extends GraphNode {
  x?: number;
  y?: number;
  fx?: number | null;
  fy?: number | null;
}

interface LinkData extends GraphEdge {
  source: NodeData;
  target: NodeData;
}

const KnowledgeGraph: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedNode, setSelectedNode] = useState<NodeData | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; content: string } | null>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = 800;
    const height = 600;

    // Clear previous content
    svg.selectAll('*').remove();

    // Create the graph data structure
    const nodes: NodeData[] = knowledgeGraphData.nodes.map(node => ({ ...node }));
    const links: LinkData[] = knowledgeGraphData.edges.map(edge => ({
      ...edge,
      source: nodes.find(n => n.id === edge.source)!,
      target: nodes.find(n => n.id === edge.target)!
    }));

    // Create force simulation
    const simulation = d3.forceSimulation(nodes)
      .force('link', d3.forceLink(links).id((d: any) => d.id).distance(150))
      .force('charge', d3.forceManyBody().strength(-300))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(50));

    // Create arrow markers
    svg.append('defs').selectAll('marker')
      .data(['arrow'])
      .enter().append('marker')
      .attr('id', d => d)
      .attr('viewBox', '0 -5 10 10')
      .attr('refX', 25)
      .attr('refY', 0)
      .attr('markerWidth', 6)
      .attr('markerHeight', 6)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-5L10,0L0,5')
      .attr('fill', '#94a3b8');

    // Create links
    const link = svg.append('g')
      .selectAll('line')
      .data(links)
      .enter().append('line')
      .attr('stroke', '#94a3b8')
      .attr('stroke-width', 2)
      .attr('marker-end', 'url(#arrow)');

    // Create link labels
    const linkLabels = svg.append('g')
      .selectAll('text')
      .data(links)
      .enter().append('text')
      .attr('font-size', '12px')
      .attr('fill', '#94a3b8')
      .attr('text-anchor', 'middle')
      .text(d => d.label);

    // Create nodes
    const node = svg.append('g')
      .selectAll('g')
      .data(nodes)
      .enter().append('g')
      .call(d3.drag<any, NodeData>()
        .on('start', dragstarted)
        .on('drag', dragged)
        .on('end', dragended))
      .on('click', (event, d) => setSelectedNode(d))
      .on('mouseover', (event, d) => {
        setTooltip({
          x: event.pageX,
          y: event.pageY,
          content: `${d.label}\n${d.description}`
        });
      })
      .on('mouseout', () => setTooltip(null));

    // Add circles to nodes
    node.append('circle')
      .attr('r', 25)
      .attr('fill', d => d.color)
      .attr('stroke', '#374151')
      .attr('stroke-width', 2);

    // Add labels to nodes
    node.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '.35em')
      .attr('font-size', '12px')
      .attr('font-weight', 'bold')
      .attr('fill', 'white')
      .text(d => d.label);

    // Update positions on simulation tick
    simulation.on('tick', () => {
      link
        .attr('x1', (d: any) => d.source.x)
        .attr('y1', (d: any) => d.source.y)
        .attr('x2', (d: any) => d.target.x)
        .attr('y2', (d: any) => d.target.y);

      linkLabels
        .attr('x', (d: any) => (d.source.x + d.target.x) / 2)
        .attr('y', (d: any) => (d.source.y + d.target.y) / 2);

      node
        .attr('transform', (d: any) => `translate(${d.x},${d.y})`);
    });

    // Drag functions
    function dragstarted(event: any, d: NodeData) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event: any, d: NodeData) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event: any, d: NodeData) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    // Cleanup
    return () => {
      simulation.stop();
    };
  }, []);

  return (
    <div className="knowledge-graph-container">
      <div className="graph-header">
        <h2>Knowledge Graph: Kevin & Tools</h2>
        <p>Interactive visualization of your development ecosystem in Cursor</p>
      </div>
      
      <div className="graph-content">
        <svg
          ref={svgRef}
          width="800"
          height="600"
          className="knowledge-graph-svg"
        />
        
        {selectedNode && (
          <div className="node-details">
            <h3>{selectedNode.label}</h3>
            <p className="node-description">{selectedNode.description}</p>
            <div className="node-properties">
              {Object.entries(selectedNode.properties).map(([key, value]) => (
                <div key={key} className="property">
                  <strong>{key}:</strong>
                  {Array.isArray(value) ? (
                    <ul>
                      {value.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <span>{String(value)}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {tooltip && (
        <div
          className="tooltip"
          style={{
            left: tooltip.x + 10,
            top: tooltip.y - 10,
          }}
        >
          {tooltip.content.split('\n').map((line, index) => (
            <div key={index}>{line}</div>
          ))}
        </div>
      )}
    </div>
  );
};

export default KnowledgeGraph;
