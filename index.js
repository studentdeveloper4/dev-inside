import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { z } from "zod";

// dummy data for bugs.
const bugs = [
  {
    id: "BUG-101",
    title: "Payment API Timeout",
    priority: "P1",
    storyPoints: 2,
    slaHours: 4
  },
  {
    id: "BUG-102",
    title: "Login Failure",
    priority: "P2",
    storyPoints: 8,
    slaHours: 20
  },
  {
    id: "BUG-103",
    title: "Checkout Error",
    priority: "P1",
    storyPoints: 1,
    slaHours: 2
  }
];

const executionLog = [];

// Create MCP server.

const server = new McpServer({
    name: "Bug Management",
    version: "1.0.0",
    description: "A simple bug tracking system.",
});


server.tool(
  "get_top_priority_bugs",
  "Returns highest priority bugs assigned to user",
  {},
  async () => {
    logTool("get_top_priority_bugs");
    const result = bugs.filter(
      bug => bug.priority === "P1"
    );

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2)
        }
      ]
    };
  }
);

server.tool(
  "get_bugs_nearing_sla",
  "Returns bugs nearing SLA breach",
  {},
  async () => {
    logTool("get_bugs_nearing_sla");
    const result = bugs.filter(
      bug => bug.slaHours < 5
    );

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2)
        }
      ]
    };
  }
);

server.tool(
  "get_quick_fix_bugs_nearing_sla",
  "Returns bugs nearing SLA breach that can be fixed quickly",
  {},
  async () => {
    logTool("get_quick_fix_bugs_nearing_sla");
    const result = bugs.filter(
      bug => bug.slaHours < 5 && bug.storyPoints <= 3
    );

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(result, null, 2)
        }
      ]
    };
  }
);


server.tool(
  "get_bug_details",
  "Returns complete bug details",
  {
    bugId: z.string()
  },
  async ({ bugId }) => {

    logTool("get_bug_details");
    const bug = bugs.find(
      b => b.id === bugId
    );

    if (!bug) {
      return {
        content: [
          {
            type: "text",
            text: "Bug not found"
          }
        ]
      };
    }

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(bug, null, 2)
        }
      ]
    };
  }
);

const transport =
  new StdioServerTransport();

await server.connect(
  transport
);





function logTool(toolName) {

  executionLog.push({
    timestamp: new Date()
      .toISOString(),
    tool: toolName
  });

  console.error(
    `[TOOL CALLED] ${toolName}`
  );
}


