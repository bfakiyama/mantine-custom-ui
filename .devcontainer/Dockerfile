FROM node:20-bullseye

# Install additional tools
RUN apt-get update && apt-get install -y \
    git \
    curl \
    vim \
    && rm -rf /var/lib/apt/lists/*

# Install pnpm and Claude Code CLI
RUN npm install -g pnpm @anthropic-ai/claude-code

# pnpm をグローバルで使えるように
RUN corepack enable

# Set working directory
WORKDIR /home/node
USER node

RUN mkdir -p /home/node/workspace \
    && chown -R $UID:$GID /home/node
