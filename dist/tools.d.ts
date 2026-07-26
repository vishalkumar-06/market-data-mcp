import { ExecutionContext } from "@nitrostack/core";
export declare class MarketDataTools {
    getMarketSnapshot(input: {
        symbols: string[];
        workflow_id?: string;
    }, ctx?: ExecutionContext): Promise<import("./mcp-utils.js").MCPToolResult>;
    getPriceHistory(input: {
        symbol: string;
        days: number;
        workflow_id?: string;
    }, ctx?: ExecutionContext): Promise<import("./mcp-utils.js").MCPToolResult>;
    getVolatilityMetrics(input: {
        symbols: string[];
        workflow_id?: string;
    }, ctx?: ExecutionContext): Promise<import("./mcp-utils.js").MCPToolResult>;
}
//# sourceMappingURL=tools.d.ts.map