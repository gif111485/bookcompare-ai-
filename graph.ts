export type ConnectionType = 'similar' | 'complementary' | 'conflicting';
export type GraphNode = { id: string; type: 'book' | 'idea' | 'theme'; label: string; category?: string; };
export type GraphEdge = { id: string; source: string; target: string; type: ConnectionType; strength: number; };
