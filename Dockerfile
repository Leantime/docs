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
# fontconfig: sharp needs it to draw the text on the link-preview cards (src/lib/preview-card.ts).
RUN apt-get update \
	&& apt-get install -y --no-install-recommends git ca-certificates fontconfig \
	&& rm -rf /var/lib/apt/lists/*

WORKDIR /site

# Dependencies first, so they're only reinstalled when package-lock.json changes.
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

# Each page's "Last updated" date comes from the git history, and the build may not have it: Coolify
# builds from the files without the .git folder, and a shallow clone has only the latest commit.
# Fetch it (commits and folder listings only, no file contents: a few MB) when it's missing; if that
# fails, the build goes on and the pages show no date.
#
# The history is fetched up to the commit being built, so a build of an older commit or another
# branch doesn't show dates for changes it doesn't contain. Coolify passes that commit as
# SOURCE_COMMIT (Advanced > "Include source commit in build"); without it, the build uses master.
ARG SOURCE_COMMIT=""
RUN if [ ! -d .git ]; then \
		{ git init -q \
		&& git remote add origin https://github.com/Leantime/docs.git \
		&& git fetch -q --filter=blob:none origin "${SOURCE_COMMIT:-master}" \
		&& git update-ref refs/heads/master FETCH_HEAD; } \
		|| echo "Couldn't fetch the git history: pages will show no Last updated date."; \
	elif [ -f .git/shallow ]; then \
		git fetch --unshallow --quiet || echo "Couldn't fetch the git history: Last updated dates will be off."; \
	fi

RUN npm run build

# nginx redirects for old and mixed-case API reference addresses, from the pages just built.
RUN node scripts/api-class-redirects.mjs dist > api-class-redirects.conf

# --- Serve ---
FROM nginx:1.28-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /site/api-class-redirects.conf /etc/nginx/api-class-redirects.conf
COPY --from=build /site/dist /usr/share/nginx/html

EXPOSE 80

# Coolify switches to a new version only once it answers.
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
	CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
