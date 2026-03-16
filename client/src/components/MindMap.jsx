import React, { useMemo } from 'react';
import ReactFlow, { Background, Controls } from 'reactflow';
import 'reactflow/dist/style.css';

const MindMap = ({ summary }) => {
    // Basic logic to turn summary into nodes
    const nodes = useMemo(() => {
        const lines = summary.split('\n').filter(line => line.trim().length > 10).slice(0, 10);
        const centerNode = {
            id: 'root',
            data: { label: 'Document Focus' },
            position: { x: 400, y: 200 },
            style: { background: '#6366f1', color: '#fff', borderRadius: '50%', width: 150, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }
        };

        const leafNodes = lines.map((line, i) => {
            const angle = (i / lines.length) * 2 * Math.PI;
            const radius = 250;
            const cleanLine = line.replace(/[#*`~_]/g, '').trim();
            // Extract first 1-3 words
            const words = cleanLine.split(/\s+/).filter(w => w.length > 0);
            const shortLabel = words.slice(0, 3).join(' ') + (words.length > 3 ? '...' : '');

            return {
                id: `node-${i}`,
                data: { label: shortLabel || 'Key Point' },
                position: {
                    x: 400 + Math.cos(angle) * radius,
                    y: 200 + Math.sin(angle) * radius
                },
                style: { background: 'rgba(30, 41, 59, 0.8)', border: '1px solid #ec4899', color: '#fff', borderRadius: '8px', padding: '10px', fontSize: '10px', width: 120, textAlign: 'center' }
            };
        });

        return [centerNode, ...leafNodes];
    }, [summary]);

    const edges = useMemo(() => {
        return nodes.slice(1).map((node, i) => ({
            id: `edge-${i}`,
            source: 'root',
            target: node.id,
            animated: true,
            style: { stroke: '#ec4899' }
        }));
    }, [nodes]);

    return (
        <div style={{ width: '100%', height: '100%', background: '#0f172a' }}>
            <ReactFlow nodes={nodes} edges={edges} fitView>
                <Background color="#1e293b" gap={20} />
                <Controls />
            </ReactFlow>
        </div>
    );
};

export default MindMap;
