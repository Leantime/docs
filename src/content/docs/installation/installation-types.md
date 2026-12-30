---
title: "Installation options"
description: "Choose how to self-host Leantime: Docker, a Linux server with Apache or Nginx, cPanel shared hosting, a Synology NAS or Kubernetes, and what each one needs."
head:
  - tag: title
    content: "How to install Leantime: Docker, server or shared hosting"
---

Choose how to install Leantime on your own server (self-hosted). Check the [system requirements](/installation/system-requirements/) first. If you'd rather not run a server, [Leantime Cloud](https://leantime.io/pricing/) runs Leantime for you. Still deciding? See [what's free and what each plugin adds](/getting-started/compare-open-source-and-cloud/), or read the overview of [open source project management with Leantime](https://leantime.io/all-about-open-source-project-management/).

**New to self-hosting?** It means running an app on a computer you control. Start with [What is self-hosting?](https://leantime.io/what-is-self-hosting/) It explains the words you'll meet, what you need and how an AI assistant can help you set it up.

**Want to use the phone app?** On your own server it needs the paid [Advanced Authentication](/plugins/advanced-authentication/) plugin. With Leantime Cloud, the app works without it. To try the app first, open it and choose **Explore the demo**.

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

Yes. The Leantime team can install it on your server. They can also keep it maintained and up to date for you. These are paid services. See the [Leantime Marketplace](https://marketplace.leantime.io/) for the installation and support plans.

To do it yourself with help from other users, ask in the [community chat](https://discord.gg/4zMzJtAq9z).
