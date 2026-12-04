# docs.leantime.io: builds the site and serves it with nginx. Coolify builds this file on every deploy.
#
# If the build fails (a broken internal link, a heading or SEO check), the image isn't made and the
# site that's live stays live.
#
# Try it locally:
#   docker build -t leantime-docs . && docker run --rm -p 8080:80 leantime-docs
# then open http://localhost:8080

# --- Build ---
FROM node:24-bookworm-slim AS build

# git: each page's "Last updated" date comes from the git history.
RUN apt-get update \
	&& apt-get install -y --no-install-recommends git ca-certificates \
	&& rm -rf /var/lib/apt/lists/*

WORKDIR /site

# Dependencies first, so they're only reinstalled when package-lock.json changes.
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

# A shallow clone has only the latest commit, which would date every page today. Fetch the rest of
# the history when it's missing; if that fails, the build goes on without it.
RUN if [ -f .git/shallow ]; then \
		git fetch --unshallow --quiet || echo "Couldn't fetch the git history: Last updated dates will be off."; \
	fi

RUN npm run build

# --- Serve ---
FROM nginx:1.28-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /site/dist /usr/share/nginx/html

EXPOSE 80

# Coolify switches to a new version only once it answers.
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
	CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
