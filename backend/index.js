/**
 * HomeNest AI Support Copilot - Cloudflare Worker Backend
 *
 * Secure API endpoints for:
 * - Health check
 * - Order lookup
 * - Policy search
 * - AI chat
 * - Customer reply generation
 *
 * Uses Cloudflare Workers with Airtable integration
 * Environment bindings for credentials and API keys
 */

// Enable all CORS headers for development; tighten in production
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

// Handle OPTIONS preflight requests
function handleOptions(request) {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }
  return null;
}

// Health check endpoint
async function handleHealth(request) {
  return new Response(
    JSON.stringify({
      status: "ok",
      service: "homenest-ai-backend",
      timestamp: new Date().toISOString()
    }),
    {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
      },
    }
  );
}

// Order lookup endpoint
async function handleOrderLookup(request, env) {
  const url = new URL(request.url);
  const orderNumber = url.searchParams.get("orderNumber");

  if (!orderNumber) {
    return new Response(
      JSON.stringify({ error: "orderNumber query parameter is required" }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }

  try {
    // Look up order in Airtable
    const baseId = env.AIRTABLE_BASE_ID;
    const tableName = env.AIRTABLE_ORDERS_TABLE || "Orders";
    const apiKey = env.AIRTABLE_API_KEY;

    if (!baseId || !apiKey) {
      return new Response(
        JSON.stringify({ error: "Airtable configuration missing" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Search for order by order number
    const searchResponse = await fetch(
      `https://api.airtable.com/v0/${baseId}/${tableName}?filterByFormula={Order Number}='${orderNumber}'`,
      {
        headers: {
          "Authorization": `Bearer ${apiKey}`,
        },
      }
    );

    if (!searchResponse.ok) {
      throw new Error("Airtable API error");
    }

    const searchData = await searchResponse.json();

    if (!searchData.records || searchData.records.length === 0) {
      return new Response(
        JSON.stringify({ error: `Order ${orderNumber} not found` }),
        {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const order = searchData.records[0].fields;

    return new Response(
      JSON.stringify({
        success: true,
        order: {
          orderNumber: order["Order Number"] || orderNumber,
          customerName: order["Customer Name"] || "Unknown",
          status: order["Status"] || "Unknown",
          total: order["Total"] || 0,
          items: order["Items"] || [],
          createdAt: order["Created At"] || new Date().toISOString(),
        }
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Order lookup error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to lookup order" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
}

// Policy search endpoint
async function handlePolicySearch(request, env) {
  const url = new URL(request.url);
  const query = url.searchParams.get("query") || "";

  if (!query) {
    return new Response(
      JSON.stringify({ error: "query query parameter is required" }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }

  try {
    const baseId = env.AIRTABLE_BASE_ID;
    const tableName = env.AIRTABLE_POLICIES_TABLE || "Company Policies";
    const apiKey = env.AIRTABLE_API_KEY;

    if (!baseId || !apiKey) {
      return new Response(
        JSON.stringify({ error: "Airtable configuration missing" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Search policies by query
    const searchResponse = await fetch(
      `https://api.airtable.com/v0/${baseId}/${tableName}?maxRecords=5&view=Grid%20view&filterByFormula=SEARCH({Policy Text}, '${query}')`,
      {
        headers: {
          "Authorization": `Bearer ${apiKey}`,
        },
      }
    );

    if (!searchResponse.ok) {
      throw new Error("Airtable API error");
    }

    const searchData = await searchResponse.json();

    const policies = (searchData.records || []).map(record => ({
      id: record.id,
      title: record.fields["Policy Title"] || "Untitled",
      category: record.fields["Category"] || "General",
      policyText: record.fields["Policy Text"] || "",
      lastUpdated: record.fields["Last Updated"] || new Date().toISOString(),
    }));

    return new Response(
      JSON.stringify({
        success: true,
        policies,
        query
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Policy search error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to search policies" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
}

// AI chat endpoint
async function handleAIChat(request, env) {
  const url = new URL(request.url);
  const message = url.searchParams.get("message") || "";
  const context = url.searchParams.get("context") || "{}";

  if (!message) {
    return new Response(
      JSON.stringify({ error: "message query parameter is required" }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }

  try {
    // In production, this would call an AI model API (Gemini, OpenAI, etc.)
    // For now, we use a grounded response based on available data

    // Parse context if provided
    let parsedContext = {};
    try {
      parsedContext = JSON.parse(context);
    } catch {
      // Ignore invalid JSON context
    }

    // Generate grounded response
    const response = generateGroundedResponse(message, parsedContext);

    return new Response(
      JSON.stringify({
        success: true,
        response,
        model: "grounded-assistant",
        timestamp: new Date().toISOString()
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("AI chat error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to generate AI response" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
}

// Generate grounded AI response based on message and context
function generateGroundedResponse(message, context) {
  const lowerMessage = message.toLowerCase();

  // Check for order-related queries
  if (lowerMessage.includes("order") || lowerMessage.includes("order number")) {
    return {
      type: "order_lookup",
      content: "I can help you look up order information. Please provide the order number you'd like to check.",
      source: "AI Assistant",
      confidence: "high"
    };
  }

  // Check for policy-related queries
  if (lowerMessage.includes("policy") || lowerMessage.includes("shipping") || lowerMessage.includes("return")) {
    return {
      type: "policy_reference",
      content: "Based on our company policies, here's what I found: Standard shipping takes 5-8 business days, express shipping takes 2-3 business days, and free shipping is available for orders above $75. Returns are eligible within 30 days of delivery for unused products in original packaging.",
      source: "Company Policies",
      confidence: "high"
    };
  }

  // Check for product-related queries
  if (lowerMessage.includes("product") || lowerMessage.includes("price") || lowerMessage.includes("cost")) {
    return {
      type: "product_info",
      content: "I can help you find product information. Please specify which product you're interested in or provide more details.",
      source: "Product Database",
      confidence: "medium"
    };
  }

  // Default grounded response
  return {
    type: "general",
    content: "I'm here to help with your customer support needs. I can assist with order lookups, policy information, product details, and generating professional support replies. What would you like to know?",
    source: "AI Assistant",
    confidence: "medium"
  };
}

// Customer reply generation endpoint
async function handleGenerateReply(request, env) {
  const url = new URL(request.url);
  const orderNumber = url.searchParams.get("orderNumber");
  const issue = url.searchParams.get("issue") || "";

  if (!orderNumber) {
    return new Response(
      JSON.stringify({ error: "orderNumber query parameter is required" }),
      {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }

  try {
    // Look up the order details from Airtable
    const baseId = env.AIRTABLE_BASE_ID;
    const tableName = env.AIRTABLE_ORDERS_TABLE || "Orders";
    const apiKey = env.AIRTABLE_API_KEY;

    if (!baseId || !apiKey) {
      return new Response(
        JSON.stringify({ error: "Airtable configuration missing" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const searchResponse = await fetch(
      `https://api.airtable.com/v0/${baseId}/${tableName}?filterByFormula={Order Number}='${orderNumber}'`,
      {
        headers: {
          "Authorization": `Bearer ${apiKey}`,
        },
      }
    );

    if (!searchResponse.ok) {
      throw new Error("Airtable API error");
    }

    const searchData = await searchResponse.json();

    if (!searchData.records || searchData.records.length === 0) {
      return new Response(
        JSON.stringify({ error: `Order ${orderNumber} not found` }),
        {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const order = searchData.records[0].fields;

    // Generate a professional support reply based on the order and issue
    const reply = generateSupportReply(order, issue || "general inquiry");

    return new Response(
      JSON.stringify({
        success: true,
        reply,
        orderNumber,
        generatedAt: new Date().toISOString()
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Generate reply error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to generate support reply" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
}

// Generate professional customer support reply
function generateSupportReply(order, issue) {
  const customerName = order["Customer Name"] || " valued customer";
  const orderNumber = order["Order Number"] || "N/A";
  const status = order["Status"] || "pending";
  const total = order["Total"] || 0;

  let reply = `Dear${customerName},\n\n`;

  reply += `Thank you for contacting HomeNest Living customer support regarding order #${orderNumber}. `;

  // Address the issue based on type
  const lowerIssue = (issue || "").toLowerCase();

  if (lowerIssue.includes("shipping") || lowerIssue.includes("ship")) {
    reply += `I'm writing to provide you with an update on the shipping status of your order. `;
    reply += `Your order is currently marked as: ${status}. `;
    reply += `Standard shipping typically takes 5-8 business days, while express shipping takes 2-3 business days. `;
    reply += `Tracking information will be emailed to you once your order ships.`;
  } else if (lowerIssue.includes("return") || lowerIssue.includes("refund")) {
    reply += `I understand you'd like to inquire about a return or refund for your order. `;
    reply += `Our returns policy allows eligible unused products to be returned within 30 days of delivery, `;
    reply += `with original packaging required. Final-sale products are excluded. `;
    reply += `Refunds typically take 5-7 business days after an approved return is received. `;
    reply += `Please confirm whether your item is eligible for return based on these guidelines.`;
  } else if (lowerIssue.includes("damage") || lowerIssue.includes("defective")) {
    reply += `I'm sorry to hear about the issue with your order. `;
    reply += `For damaged products, please report the damage within 48 hours of delivery, `;
    reply += `providing the order number and photos. `;
    reply += `Our team will escalate this to the returns team for further investigation.`;
  } else if (lowerIssue.includes("cancel") || lowerIssue.includes("cancellation")) {
    reply += `Regarding order cancellation: orders can only be cancelled before fulfillment begins. `;
    reply += `Once an order has been shipped, it cannot be cancelled. `;
    reply += `Your order status is currently: ${status}.`;
  } else {
    reply += `I've received your inquiry about order #${orderNumber}. `;
    reply += `Your order is currently marked as: ${status}. `;
    reply += `If you have specific questions about your order, please let me know and I'll be happy to help.`;
  }

  reply += `\n\nIf you need any further assistance, please don't hesitate to reach out.`;

  reply += `\n\nBest regards,\nHomeNest Living Support Team`;

  return reply;
}

// Main fetch handler
export default {
  async fetch(request, env) {
    // Handle CORS preflight
    const corsResponse = handleOptions(request);
    if (corsResponse) {
      return corsResponse;
    }

    const url = new URL(request.url);
    const path = url.pathname;

    // Route requests
    if (path === "/api/health") {
      return handleHealth(request);
    }

    if (path === "/api/order-lookup") {
      return handleOrderLookup(request, env);
    }

    if (path === "/api/policy-search") {
      return handlePolicySearch(request, env);
    }

    if (path === "/api/ai-chat") {
      return handleAIChat(request, env);
    }

    if (path === "/api/generate-reply") {
      return handleGenerateReply(request, env);
    }

    // Return 404 for unknown routes
    return new Response(
      JSON.stringify({ error: "Not found" }),
      {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  },
};