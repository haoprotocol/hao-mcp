FROM node:22-alpine

WORKDIR /app

COPY package.json ./
COPY bin ./bin

ENV NODE_ENV=production
ENV HAO_MCP_URL=https://haoprotocol.com/mcp

ENTRYPOINT ["node", "bin/hao-mcp-bridge.mjs"]
