# #begin-template nexus/dockerfile.ejs
# Auto-generated file. Do not modify please.

FROM node:22-alpine
WORKDIR /deps

COPY package.json .npmrc ./
RUN --mount=type=secret,id=npmrc,dst=/tmp/.npmrc-secret \
    cat /tmp/.npmrc-secret .npmrc > /root/.npmrc && \
    npm install --omit=dev --ignore-scripts && \
    rm -f /root/.npmrc

WORKDIR /app

RUN cp -r /deps/node_modules/@caep/nexus/* /app && npm install --omit=dev --ignore-scripts && rm -f .npmrc

ENV CAEP_NEXUS_DATA_FOLDER=forms
ENV CAEP_NEXUS_BACKUP_STRATEGY=count
ENV CAEP_NEXUS_BACKUP_RETENTION=1

CMD ["node", "bin/caep-nexus"]