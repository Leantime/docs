---
title: "Install Leantime on Kubernetes"
description: "Install Leantime on Kubernetes with the Helm chart from Leantime's repository: values to set, your own domain, updates, backups and what the chart can't do yet."
head:
  - tag: title
    content: "Install Leantime on Kubernetes with Helm"
edition: self-hosted
checked: "3.15"
glance:
  minutes: 30
  level: "Advanced"
  needs:
    - "A Kubernetes cluster with a default storage class"
    - "Helm 3 or later, and kubectl set up to reach the cluster"
  where:
    - "A terminal where `helm` and `kubectl` can reach your cluster"
  result: "Leantime and its MariaDB database running in your cluster, with volumes for uploaded files, from the chart in Leantime's repository."
---

Leantime's repository includes a Helm chart in its `helm` folder. It runs one Leantime pod and its own MariaDB database, with volumes for uploaded files. It isn't published in a Helm repository, so you install it from a copy of the repository.

The steps below were tested with Leantime 3.15.3 on a local Kubernetes cluster. The chart is the same in 3.17.0. If you don't need Kubernetes, [Docker Compose](/installation/docker/) is simpler and covers more settings.

## Before you start

- A Kubernetes cluster with a default storage class, and `kubectl` set up to reach it.
- [Helm](https://helm.sh/docs/intro/install/) 3 or later.
- `git`, to get the chart.
- For your own domain: an ingress controller, like ingress-nginx, and a way to get a certificate.

## How do I install Leantime with Helm?

1. **Get the chart** from the latest release (3.17.0 in this example):

   ```sh
   git clone --depth 1 --branch v3.17.0 https://github.com/Leantime/leantime
   ```

2. **Get the chart's MariaDB dependency.** It comes from Bitnami's Helm repository, so add that first:

   ```sh
   helm repo add bitnami https://charts.bitnami.com/bitnami
   helm dependency build ./leantime/helm
   ```

3. **Write your settings** in a file called `values.yaml`, next to the `leantime` folder. Replace every value in angle brackets:

   ```yaml
   image:
     tag: "3.17.0"                 # the Leantime version; don't use "latest"
   app:
     url: "https://projects.example.com"
     session:
       password: "<long random value>"     # openssl rand -base64 32
   mariadb:
     auth:
       rootPassword: "<database root password>"
       password: "<database password>"
   ```

   The chart's defaults are public `changeme` passwords, so replace all three. `app.session.password` is Leantime's secret key. Keep `values.yaml` private: the passwords are stored in it as plain text.

4. **Install it:**

   ```sh
   helm install leantime -f values.yaml ./leantime/helm
   ```

5. **Wait for both pods** to show `Running` and `1/1`. The first start takes a minute or two:

   ```sh
   kubectl get pods
   ```

6. **Open the installer.** Set up your domain as described in [How do I use my own domain?](#how-do-i-use-my-own-domain), and open it in your browser. Enter your email address, name and company name and click **Install**. Then set your password and click through the welcome steps.

:::tip
To try Leantime before you set up a domain, add `leanSessionSecure: "false"` under `app:` and `url: "http://localhost:8080"`. Run `helm upgrade leantime -f values.yaml ./leantime/helm`, then `kubectl port-forward svc/leantime 8080:80`. Open `http://localhost:8080`. Without `leanSessionSecure: "false"`, you can't sign in over plain `http://`. Put both back before you go live.
:::

The service is named after the release: `leantime` here. With another release name, the service name can differ. Check it with `kubectl get svc`.

## How do I use my own domain?

Turn on the chart's ingress in `values.yaml`, with your domain and your ingress controller's class:

```yaml
ingress:
  enabled: true
  className: "nginx"
  annotations:
    cert-manager.io/cluster-issuer: "letsencrypt"   # if you use cert-manager
  hosts:
    - host: projects.example.com
      paths:
        - path: /
          pathType: Prefix
  tls:
    - secretName: leantime-tls
      hosts:
        - projects.example.com
```

Set `app.url` to the same `https://` address. Apply it with `helm upgrade leantime -f values.yaml ./leantime/helm`. Leantime trusts proxies on private networks, which usually include an ingress controller inside the cluster. You don't need `app.trustedProxies` unless a public CDN like Cloudflare sits in front (see [Run Leantime behind a reverse proxy](/installation/reverse-proxy/)).

## Which settings can I change?

The chart passes these groups of settings to Leantime. The chart's [README](https://github.com/Leantime/leantime/tree/master/helm) lists every key.

| Values | What they set |
| --- | --- |
| `image.tag` | The Leantime version |
| `app.url`, `app.trustedProxies`, `app.leanSessionSecure` | Your address and HTTPS (see [Run Leantime behind a reverse proxy](/installation/reverse-proxy/)) |
| `app.session.password`, `app.session.expiration` | The secret key, and the minutes without activity before sign-out (default 480, 8 hours) |
| `app.sitename`, `app.language`, `app.defaultTimezone` | Name, default language and time zone |
| `app.email.*` | Sending email through SMTP (see [Email configuration](/installation/email-configuration/)) |
| `app.s3.*` | Storing files in S3 (see [Configuration](/installation/configuration/#s3-file-storage)) |
| `app.ldap.*` | Signing in with LDAP (see [Authentication](/installation/authentication-configuration/)) |
| `persistence.size` | The size of each file volume (default 5 GB) |
| `persistence.plugins.enabled`, `persistence.plugins.size` | Keeps the plugins you install on their own volume. On by default, 1 GB. Chart 0.2.0 (Leantime 3.19) and later |
| `mariadb.auth.*` | The database passwords |

Other settings, like OpenID Connect, Redis or the sign-in limits, can't be set through the chart in 3.16.

## What can't the chart do yet?

- **Run more than one pod.** Keep `replicaCount: 1` and leave `autoscaling` off. Sign-ins are kept inside each pod. The file volumes can only be attached to one node (`ReadWriteOnce`). Every pod runs Leantime's scheduled jobs.
- **Use your own database.** The chart always runs its own MariaDB 10.6 from Bitnami's archived `bitnamilegacy` images. Leantime always connects to it.
- **Use LDAP without a small fix.** `app.ldap.baseDN` and `app.ldap.userDomain` don't reach Leantime. And with `app.ldap.keys` or `app.ldap.groupAssignment` set, the install fails with `expected string`. To fix that, open `leantime/helm/templates/deployment.yaml` and add `| quote` to those two lines, so they read:

  ```yaml
  value: {{ .Values.app.ldap.keys | quote }}
  value: {{ .Values.app.ldap.groupAssignment | quote }}
  ```

  Do the same for `app.ldap.defaultRoleKey` if you set it: `value: {{ .Values.app.ldap.defaultRoleKey | quote }}`. Kubernetes only accepts text for these values, not numbers.

Each restart or update of the Leantime pod also signs everyone out, because sign-ins are kept inside the pod.

## Do plugins stay when the pod restarts?

From chart 0.2.0, in Leantime 3.19, yes. Plugins you install in Leantime go on their own volume, like uploaded files. Before that, they were gone each time the pod was replaced. Their data in the database stayed.

**Updating from chart 0.1.0?** Chart 0.2.0 comes with Leantime 3.19. Get it first. Keep your `values.yaml`, but change `image.tag` to `"3.19.0"`. With the old tag, the update starts the old version again. Then, in the folder where you cloned Leantime:

```sh
git -C leantime fetch --depth 1 origin tag v3.19.0
git -C leantime checkout v3.19.0
helm dependency build ./leantime/helm
```

Changed files in the chart, like the LDAP fix above? Git won't switch while they're changed. Undo them with `git -C leantime checkout -- helm`, switch, then make the same change again.

**Plugins installed?** The update replaces the pod, so copy the plugin files out first and back after. As in [How do I update Leantime?](#how-do-i-update-leantime), stop the old pod before `helm upgrade`. Leantime is offline until the new pod starts.

```sh
POD=$(kubectl get pod -l app.kubernetes.io/name=leantime,app.kubernetes.io/instance=leantime -o jsonpath='{.items[0].metadata.name}')
kubectl cp "$POD":/var/www/html/app/Plugins ./leantime-plugins

kubectl scale deployment/leantime --replicas=0
kubectl wait --for=delete pod/"$POD" --timeout=120s
helm upgrade leantime -f values.yaml ./leantime/helm --wait

POD=$(kubectl get pod -l app.kubernetes.io/name=leantime,app.kubernetes.io/instance=leantime -o jsonpath='{.items[0].metadata.name}')
kubectl cp ./leantime-plugins/. "$POD":/var/www/html/app/Plugins
kubectl exec "$POD" -- php bin/leantime cache:clearAll
```

- **No plugins installed?** `helm upgrade` makes the volume. Nothing else to do.
- **Plugins built into your own image** keep working. They're copied onto the volume each time the pod starts, and the image's version wins.
- **Your storage has to give one more volume.** If it can't, the new pod can't start and `helm upgrade --wait` stops after its timeout. Leantime stays offline. To update without the volume, set `persistence.plugins.enabled: false` and run `helm upgrade` again. Switching it off later deletes the volume with the plugins on it.
- **Volumes only root can write to:** set `podSecurityContext.fsGroup: 1000`. Uploads and plugin installs both need it.

## How do I update Leantime?

1. [Back up](#how-do-i-back-up-leantime-on-kubernetes) the database and the files.
2. Change `image.tag` in `values.yaml` to the new version.
3. Stop the Leantime pod, then apply the update:

   ```sh
   kubectl scale deployment/leantime --replicas=0
   helm upgrade leantime -f values.yaml ./leantime/helm
   ```

   Its file volumes can only be attached to one pod at a time. Stopping the old pod first lets the new one attach them, even if it starts on another node. `helm upgrade` starts the new pod by itself. Leantime is offline for the minute in between. Do the same whenever you apply changed settings with `helm upgrade` on a cluster with more than one node.

4. Open Leantime. If the new version changes the database, Leantime shows **Update Database**: click **Update Now!**

Read what changed first in [Upgrade Leantime](/installation/upgrade-guide/).

## How do I back up Leantime on Kubernetes?

**The database:**

```sh
kubectl exec leantime-mariadb-0 -- sh -c 'mysqldump -u root -p"$MARIADB_ROOT_PASSWORD" --single-transaction leantime' > leantime-backup.sql
```

**The files.** Find the Leantime pod's name with `kubectl get pods`, then copy the folders out:

```sh
kubectl cp <leantime-pod>:/var/www/html/userfiles ./userfiles
kubectl cp <leantime-pod>:/var/www/html/public/userfiles ./public-userfiles
kubectl cp <leantime-pod>:/var/www/html/app/Plugins ./leantime-plugins
```

The last line copies your plugins (chart 0.2.0 and later). You can also install them again from the marketplace.

Keep `values.yaml` with the backups: it holds the secret key. See [Backup and restore](/installation/backup-restore/) for what to keep and how to restore.

:::caution[Warning]
`helm uninstall leantime` deletes the volumes with your uploaded files. Only the database volume (`data-leantime-mariadb-0`) stays. Back up the files before you uninstall.
:::

## What if something goes wrong?

- **`Error: no repository definition for https://charts.bitnami.com/bitnami`:** run `helm repo add bitnami https://charts.bitnami.com/bitnami`, then `helm dependency build ./leantime/helm` again.
- **The sign-in page just reloads:** `app.leanSessionSecure` is `"true"` (the default) and you opened Leantime over plain `http://`. Use your `https://` address, or see the tip under [How do I install Leantime with Helm?](#how-do-i-install-leantime-with-helm)
- **The Leantime pod stays at `0/1`:** it waits until it can reach the database. Check the database pod with `kubectl get pods`, and both logs with `kubectl logs deploy/leantime` and `kubectl logs leantime-mariadb-0`.
- **Anything else:** see [Common issues](/installation/common-issues/) and [Docker troubleshooting](/installation/docker-troubleshooting/). Leantime runs the same image on Kubernetes.

## Related

- [Install Leantime with Docker](/installation/docker/)
- [Run Leantime behind a reverse proxy](/installation/reverse-proxy/)
- [Upgrade Leantime](/installation/upgrade-guide/)
- [Backup and restore](/installation/backup-restore/)
