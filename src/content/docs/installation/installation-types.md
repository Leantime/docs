---
title: "Installation options"
description: "Choose how to self-host Leantime: Docker, a Linux server with Apache or Nginx, cPanel shared hosting, a Synology NAS or Kubernetes, and what each one needs."
head:
  - tag: title
    content: "How to install Leantime: Docker, server or shared hosting"
---

Choose how to install Leantime. Check the [system requirements](/installation/system-requirements/) first. If you'd rather not run a server, [Leantime Cloud](https://leantime.io/pricing/) runs Leantime for you.

- [Package based installation](/installation/package-installation/)
- [Shared hosting (cPanel)](/installation/shared-hosting/)
- [Docker based installation](/installation/docker/)
    - [Synology NAS](/installation/synology/)
    - [Kubernetes (Helm)](/installation/kubernetes/)
    - [Portainer](/installation/portainer/)
    - [Unraid](/installation/unraid/)
- [TrueNAS and Raspberry Pi](/installation/other-methods/)
- [One-click installs (Coolify, Cloudron, YunoHost, TurnKey and others)](/installation/one-click-installs/)

The official Docker image runs Leantime's [scheduled jobs](/installation/scheduled-jobs-and-redis/) for you. They send notification emails and run the daily jobs. With a package installation or shared hosting, you add a cron job for them.

## Can someone install Leantime for me?

Yes. If you'd rather not install Leantime yourself, the Leantime team can install it on your server, or install it and keep it maintained and up to date. These are paid services. See the [Leantime Marketplace](https://marketplace.leantime.io/) for the installation and support plans.

To do it yourself with help from other users, ask in the [community chat](https://discord.gg/4zMzJtAq9z).
