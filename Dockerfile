# build the production frontend
FROM node:24-bookworm-slim AS build

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --include=dev

COPY . .

# configure public frontend values at build time
ARG VITE_CONTACT_FORM_ID=""
ARG VITE_SITE_ORIGIN=""

ENV VITE_CONTACT_FORM_ID=${VITE_CONTACT_FORM_ID}
ENV VITE_SITE_ORIGIN=${VITE_SITE_ORIGIN}

RUN npm run build \
    && npm run check:build

# serve the compiled frontend
FROM caddy:2-alpine AS runtime

ARG VCS_REF=unknown

LABEL org.opencontainers.image.title="Portfolio Site"
LABEL org.opencontainers.image.source="https://github.com/duckduckz/portfolio-site"
LABEL org.opencontainers.image.revision="${VCS_REF}"

# remove capabilities needed only for privileged ports
RUN apk add --no-cache libcap-utils \
    && capabilities="$(getcap /usr/bin/caddy)" \
    && if [ -n "$capabilities" ]; then \
        setcap -r /usr/bin/caddy; \
    fi

COPY Caddyfile /etc/caddy/Caddyfile

COPY --from=build /app/dist /srv

# use writable temporary storage for runtime configuration
ENV XDG_CONFIG_HOME=/tmp
ENV XDG_DATA_HOME=/tmp

USER 10001:10001

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1

CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]