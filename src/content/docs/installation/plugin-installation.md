---
title: "Install and configure plugins"
description: "Install Leantime plugins from the marketplace or by hand, add license keys, and set up AdvancedAuth single sign-on with GitHub, Google, Microsoft and more."
glance:
  minutes: 10
  level: "Beginner"
  needs:
    - "An administrator account in Leantime"
    - "A license key from the [Leantime Marketplace](https://marketplace.leantime.io/), for paid plugins"
    - "On Docker: the plugins folder kept in a volume, so plugins survive a restart"
  where:
    - "The [Leantime Marketplace](https://marketplace.leantime.io/), to get a license key"
    - "Leantime, under **Company → Plugins**"
    - "Leantime's `config/.env` file, only for plugins that need settings (such as Advanced Authentication)"
  result: "The plugin installed and turned on in Leantime, ready to use."
---

Plugins add features to Leantime. You get them from the [Leantime Marketplace](https://marketplace.leantime.io/), or install your own plugin by hand.

## Prerequisites

Before you install a plugin, make sure Leantime can write to its plugins folder (`app/Plugins/`).

### Docker Installations

**Critical:** You must mount the Plugins folder as a volume. Without this, plugins will disappear after container restarts.

In your `docker-compose.yml`, ensure you have:

```yaml
volumes:
  - plugins:/var/www/html/app/Plugins
```

Or if using `docker run`:

```bash
docker run -d \
  -v /path/to/plugins:/var/www/html/app/Plugins \
  # ... other options
  leantime/leantime:latest
```

The `www-data` user must have write access to the Plugins folder. The Leantime container runs as `www-data`, not as root. It can't change who owns the files itself. If the folder belongs to another user (for example a volume made by an older image), fix it once as root:

```bash
docker exec -u root <container_name> chown -R www-data:root /var/www/html/app/Plugins
docker exec -u root <container_name> chmod -R g=u /var/www/html/app/Plugins
```

The first line makes the container's `www-data` user the owner. The second gives the root group the same rights, as the folders in the image have. With Docker Compose, use `docker compose exec -u root leantime` instead of `docker exec -u root <container_name>`. For volumes that hold other folders, see [Docker troubleshooting](/installation/docker-troubleshooting/#the-container-is-unhealthy-or-nginx-keeps-restarting).

### Package/Traditional Installations

Ensure the `app/Plugins/` directory exists and is writable by your web server user:

```bash
sudo mkdir -p /var/www/html/leantime/app/Plugins
sudo chown -R www-data:www-data /var/www/html/leantime/app/Plugins
sudo chmod -R 755 /var/www/html/leantime/app/Plugins
```

### Shared Hosting (cPanel)

Using File Manager:

1. Navigate to your Leantime installation directory
2. Verify the `app/Plugins/` folder exists
3. If missing, create it
4. Set permissions to 755 via File Manager or terminal

---

## Installing from the Marketplace

From Leantime 3.19, one page does it all: **Plugins**. The **Store** tab shows what you can get. The **Manage** tab installs plugins with your key. It also turns them on and off and keeps them up to date. On Leantime 3.18 or older, the page is called **Leantime Apps** (see [On Leantime 3.18 or older](#on-leantime-318-or-older)).

### Step 1: Find a plugin in the Store

1. Sign in to Leantime as an Owner or Administrator.
2. Open **Company** in the top menu. In the left menu, click **Plugins** under **Administration**. The **Store** tab lists the plugins and bundles.
3. Click **Learn More** on a plugin. A window shows what it does, its price and the team size it covers.

![The Store tab of the Plugins page in Leantime, with plugins grouped by what they help with](/_images/installation/leantime-plugins-store-tab.webp)

![The window about one plugin: pictures, what it does, the price, Get it in the store and Already bought it? Install it](/_images/installation/leantime-plugins-store-window.webp)

### Step 2: Buy it and get your key

1. In the plugin's window, click **Get it in the store**. The plugin's page on [marketplace.leantime.io](https://marketplace.leantime.io/) opens.
2. Choose the number of users and complete the purchase.
3. Your license key arrives by email with your order receipt. It's also in your marketplace account under **License keys**. Lost it? The [Lost License](https://marketplace.leantime.io/lost-license/) page sends it again.

Free plugins like CalDAV Calendar Sync need a key too. The **Manage** tab links to the store page where you get it.

To choose between a plugin and a bundle, see [Buy a plugin from the Leantime Marketplace](/installation/buy-plugins/).

<span id="step-3-enter-the-key-and-install"></span>

### Step 3: Paste the key and install

1. Back in Leantime, click **Already bought it? Install it** in the plugin's window. Or open the **Manage** tab. Each plugin you don't have yet has a **License key** box.
2. Paste your key into the box next to the plugin and click **Install**. Leantime installs a version that works with your Leantime version.
3. When it's done, click **Turn on** in the plugin's row to start using it. Or turn it on later.

![More plugins on the Manage tab: a License key box and an Install button next to each plugin](/_images/installation/leantime-plugins-manage-paste-key.webp)

![The Manage tab: Bought a bundle? with a Bundle key box and Install all at the top, then Notes installed with a Turn on button in its row](/_images/installation/leantime-plugins-installed-turn-on.webp)

Some plugins say what turning them on changes. For example, MCP Server says that anyone with an account can then connect an AI assistant. If the key isn't accepted, the row says why (see [License Key Not Recognized](#license-key-not-recognized)).

Some plugins need more setup, for example variables in your `config/.env` file. See [Plugin Configuration](#plugin-configuration).

Leantime stores the key with the plugin, so updates don't ask for it again. For what happens when you add users, update Leantime or a plugin fails, see [Plugin Licenses, Updates and Problems](/installation/plugin-licenses/).

### Installing with a bundle key

On Leantime 3.19.1 or later, one bundle key installs the whole bundle:

1. Go to **Company → Plugins** and open the **Manage** tab.
2. Paste your bundle key under **Bought a bundle?** at the top and click **Install all**. Leantime installs each plugin in the bundle, one after the other. When it's done, it says how many were installed, for example "12 of 12 installed".
3. Click **Turn on all** next to **Installed**. It turns on every installed plugin that was never turned on, also ones installed before the bundle. To turn on only some, click **Turn on** in each plugin's row instead.

**Turn on all** leaves three plugins off on purpose, because they affect your whole team:

- **Advanced Authentication** can change how everyone signs in. The mobile app needs it to sign in.
- **CalDAV Calendar Sync** opens a calendar address on your server that accepts Leantime passwords.
- **MCP Server** lets anyone with an account connect an AI assistant that reads and changes what they can.

When you're ready, turn each one on with **Turn on** in its row.

**On Leantime 3.19.0:** paste the bundle key next to the first plugin and click **Install**. Leantime then offers **Use this key for the rest**, which puts the key in the other empty boxes. Click **Install** next to each plugin you want.

### On Leantime 3.18 or older

The page is **Company → Leantime Apps**, with two tabs:

1. On **Explore Apps**, click **Learn More** on the plugin. Choose a version that supports your Leantime version (see the **Compatibility** tab). Paste the key into **License Key** and click **Install**.
2. Wait for "Plugin installed successfully!".
3. On **My Apps**, click **Enable** next to the plugin.

---

## Manual Plugin Installation

For custom plugins, development builds, or plugins not in the marketplace:

### Step 1: Obtain the Plugin Files

Download or create your plugin package. Plugin packages are typically ZIP files containing a folder with the plugin name.

### Step 2: Upload to the Plugins Directory

**Via SFTP/FTP:**

1. Connect to your server
2. Navigate to `app/Plugins/`
3. Upload the plugin folder, not the ZIP file. Extract it first.

**Via Command Line:**

```bash
cd /var/www/html/leantime/app/Plugins
unzip /path/to/PluginName.zip
chown -R www-data:www-data PluginName
chmod -R 755 PluginName
```

**Docker:**

```bash
# Copy plugin to container
docker cp /path/to/PluginName <container_name>:/var/www/html/app/Plugins/

# Give the files to the container's www-data user (run as root)
docker exec -u root <container_name> chown -R www-data:root /var/www/html/app/Plugins/PluginName
```

`docker cp` creates the files as root. Leantime runs as `www-data`. Without the second command, Leantime can't update or remove the plugin.

**cPanel File Manager:**

1. Upload the ZIP file to `app/Plugins/`
2. Right-click the ZIP file and select **Extract**
3. Delete the ZIP file after extraction
4. Verify the plugin folder structure is correct

### Step 3: Verify Plugin Structure

A properly structured plugin folder should look like:

```
app/Plugins/
└── PluginName/
    ├── composer.json      # Required: plugin name, version, homepage, authors and supported Leantime versions
    ├── register.php       # Registers menus, events and settings
    ├── Controllers/       # Pages
    ├── Templates/         # Blade templates
    ├── Language/          # Translation files
    └── Services/          # Business logic
```

The `composer.json` needs at least:

```json
{
  "name": "vendor/pluginname",
  "description": "Plugin description",
  "version": "1.0.0",
  "type": "leantime-plugin",
  "homepage": "https://example.com/pluginname",
  "authors": [
    {
      "name": "Your name",
      "email": "you@example.com"
    }
  ],
  "extra": {
    "leantime": {
      "requires": ">=3.6 <4.0"
    }
  }
}
```

Leantime needs `name`, `description`, `version`, `homepage` and `authors` to list the plugin. If one is missing, the plugin doesn't show on the **Manage** tab. Leantime shows a message there instead, naming the folder it can't read.

`extra.leantime.requires` lists the Leantime versions the plugin supports. Leantime doesn't load a plugin on other versions. A plugin that leaves it out is treated as supporting Leantime 3.x. See [Plugin Development](/development/plugin-development/).

### Step 4: Install and turn it on

1. Go to **Company → Plugins** and open the **Manage** tab.
2. Your plugin is listed with an **Install** button and no key box. Click **Install**.
3. When it's installed, click **Turn on** in its row.

On Leantime 3.18 or older, go to **Company → Leantime Apps → My Apps**. Click **Activate** next to the plugin under **Downloaded Plugins**, then **Enable**.

---

## Plugin Bundles

[Bundles](https://marketplace.leantime.io/product-category/plugins/bundles/) get you several plugins for one team size in one purchase. Your bundle key works for every plugin in the bundle. Each plugin also has its own key. On Leantime 3.19.1 or later, **Install all** installs the whole bundle with the bundle key. On older versions, you install each plugin on its own, with either key (see [Installing with a bundle key](#installing-with-a-bundle-key)).

---

## Managing Installed Plugins

The **Manage** tab lists your plugins under **Installed**. Each shows **On** or **Turned off**. A plugin that's turned off has a **Turn on** button. The plugins you don't have yet are under **More plugins**.

![The Manage tab with two installed plugins, one on and one turned off, and More plugins below with key boxes](/_images/installation/leantime-plugins-manage-installed.webp)

Click a plugin's name to see more:

- **Where to find it:** the page where the plugin shows up in Leantime.
- **What it does** and its **Version**.
- **Key:** the end of the license key it was installed with. Click **Change key** to paste a new one, for example after you upgrade your license.

![An installed plugin opened: where to find it, what it does and its version](/_images/installation/leantime-plugins-row-details.webp)

Each installed plugin has a menu (the three dots on the right) with **Turn off** and **Delete**.

![The menu of an installed plugin with Turn off and Delete](/_images/installation/leantime-plugins-row-menu.webp)

---

## Updating Plugins

### Marketplace Plugins

Leantime checks for updates once a day. To check now, open the page menu (the three dots at the top right of the **Plugins** page) and click **Check for updates**.

A plugin with an update shows an **Update to** button with the new version, for example **Update to 1.4.0**. Click it. Owners and Administrators also get a notification.

![The page menu of the Plugins page with Check for updates and Plugin settings](/_images/installation/leantime-plugins-page-menu.webp)

Leantime uses the license key the plugin was installed with. It puts the previous version back if the new one doesn't load. See [How do plugin updates work?](/installation/plugin-licenses/#how-do-plugin-updates-work)

To install small updates without clicking, click **Plugin settings** in the page menu. Turn on **Update plugins automatically** and click **Save**. Big updates still wait for you. The same settings also have **Show pictures from the store**. Turn it off and the **Store** tab shows words only.

![The plugin settings: Update plugins automatically and Show pictures from the store](/_images/installation/leantime-plugins-settings.webp)

On Leantime 3.18 or older, **Check for updates** and **Update plugins automatically** are on the **My Apps** tab. An update shows as "v1.4.0 available" with an **Update** button.

### Manual Updates

For plugins you installed from a folder:

1. Turn the plugin off on the **Manage** tab (**Disable** in **My Apps** on 3.18 or older).
2. Back up the existing plugin folder.
3. Replace it with the new version's files.
4. Clear the cache: `sudo -u www-data php ./bin/leantime cache:clearAll` (as the web server user, so new cache files don't belong to root)
5. Turn the plugin on again.

---

## Uninstalling Plugins

### Turn it off

On the **Manage** tab, open the plugin's menu (the three dots) and click **Turn off**. Turning it off keeps the plugin's data. Click **Turn on** to get it back.

### Delete it

1. Back up your database.
2. Open the plugin's menu and click **Delete**. If the plugin is on, Leantime offers to turn it off first. Then click **Delete** again.
3. Confirm. Leantime deletes the plugin's files.

:::note
**Delete** runs the plugin's uninstall step. Some plugins delete their data there. Custom Fields, for example, deletes all your fields and their values. It can't be undone. To keep the data, leave the plugin turned off instead. To install a marketplace plugin again, you need its license key.
:::

On Leantime 3.18 or older, click **Disable** and then **Remove** in **My Apps**. Then delete the plugin's folder from `app/Plugins/` if you like.

---

## Plugin Configuration

Some plugins require additional configuration after installation, typically through environment variables in your `config/.env` file.

### General Configuration Pattern

Most plugins follow the pattern:

```ini
PLUGINNAME_SETTING=value
```

Check the plugin's documentation or marketplace page for specific configuration options.

---

## Advanced Auth Plugin

Setting up the Advanced Authentication plugin (sign-in providers, SAML, automatic accounts and the mobile app) is on its own page: [Advanced Authentication](/plugins/advanced-authentication/).

---

## Troubleshooting

### Plugin Not Appearing After Upload

**Check folder structure:**
```bash
ls -la app/Plugins/PluginName/
```

Ensure `composer.json` exists at the root of the plugin folder.

**Check permissions:**
```bash
# The web server user must own the files
sudo chown -R www-data:www-data app/Plugins/
sudo chmod -R 755 app/Plugins/
```

**Clear cache** (as the web server user, so new cache files don't belong to root):
```bash
sudo -u www-data php ./bin/leantime cache:clearAll
```

### Plugin Doesn't Load on Network Storage (Azure Files, SMB)

Marketplace plugins are a single `.phar` file. PHP runs the plugin from inside it. On some network file shares, such as Azure Files mounted over SMB, PHP can't read `.phar` files reliably. The plugin then shows as installed and enabled but doesn't appear anywhere in Leantime.

1. **Clear PHP's cache.** Restart PHP-FPM or your web server. On Azure App Service, restart the app. This clears OPcache, which can hold on to a copy of the plugin that didn't load.
2. **Keep the plugin on the server's own disk.** Unzip the plugin download into `app/Plugins/<PluginName>/` on local storage rather than the network share. The folder then holds `<PluginName>.phar` and `<PluginName>.phar.pubkey`. See [Manual Plugin Installation](/installation/plugin-installation/#manual-plugin-installation).
3. **Clear Leantime's cache** as the web server user:

```bash
sudo -u www-data php ./bin/leantime cache:clearAll
```

**If the plugin has to stay on the share,** unpack the `.phar` so PHP can read the plugin's files as plain files. This has worked on Azure App Service with an Azure Files share.

1. Go to the plugin's folder. The folder name must match the plugin's name exactly, including upper and lower case, for example `app/Plugins/AdvancedAuth/`.
2. Unpack the `.phar` into that same folder:

```bash
cd app/Plugins/AdvancedAuth
php -r '$phar = new Phar("AdvancedAuth.phar"); $phar->extractTo(".", null, true);'
```

3. Check that `composer.json` and `register.php` are now in the folder, next to `AdvancedAuth.phar`.
4. Leave `AdvancedAuth.phar` and `AdvancedAuth.phar.pubkey` where they are. Leantime still uses the `.phar` to load the plugin and check its license. If you delete or move it, the plugin doesn't load.
5. Give the web server user the new files (`chown -R www-data:www-data .`), restart PHP and clear Leantime's cache as above.

If PHP can't open the `.phar` on the share at all, copy the `.phar` and `.phar.pubkey` to a local folder, unpack them there, and copy the unpacked files into the plugin's folder.

An update replaces the `.phar` but not the unpacked files. Unpack the new `.phar` again after every update, including automatic ones. Keeping plugins on local storage avoids this step.

### Plugin Installation Fails (Docker)

**Volume not mounted:**

Check your `docker-compose.yml` includes the Plugins volume:

```yaml
volumes:
  - plugins:/var/www/html/app/Plugins
```

Restart with:
```bash
docker compose down
docker compose up -d
```

**Permission issues:** the container runs as `www-data`, so fix the owner as root:
```bash
docker exec -u root <container_name> chown -R www-data:root /var/www/html/app/Plugins
docker exec -u root <container_name> chmod -R g=u /var/www/html/app/Plugins
```

### Plugin Disappears After Container Restart

This indicates the Plugins folder is not properly mounted as a volume. Without a volume, everything in the container is lost when the container is recreated.

1. Stop the container
2. Update `docker-compose.yml` to mount the Plugins volume
3. After restarting, open the **Manage** tab of the **Plugins** page. Click **Install again** next to each marketplace plugin. It uses the key Leantime has saved. Plugins you added by hand have no **Install again**: copy their folders back into `app/Plugins/`. On 3.18 or older, install each plugin again with its license key.

<span id="marketplace-unreachable"></span>

### What if Leantime can't reach the plugin store?

The marketplace may be down. Or a firewall or DNS problem blocks your server from reaching it. Your installed plugins keep working.

Leantime gets plugins, licenses and updates from `marketplace.leantime.io`. From Leantime 3.19, the **Plugins** page then says "Leantime can't reach the plugin store right now. Your installed plugins still work." On Leantime 3.18 and older, you see one of these:

- **Leantime Apps** shows grey placeholder cards that never fill in, or says "Due to a global bit shortage our plugins are currently out of stock."
- **Learn More** or **Install** ends in an error, such as `cURL error 6: Could not resolve host: marketplace.leantime.io` or `Connection timed out`.

1. **Check that the marketplace is up.** Open [marketplace.leantime.io](https://marketplace.leantime.io/) in your own browser. If it doesn't load there either, try again later.
2. **Test from the server itself.** Run this on the server. In Docker, run `docker compose exec leantime sh` first.

   ```bash
   php -r "var_dump((bool) @file_get_contents('https://marketplace.leantime.io/'));"
   ```

   `bool(true)` means the server can reach it. `bool(false)` means something on the way blocks it. Some hosts turn off `allow_url_fopen`, which makes this show `bool(false)` anyway. There, try `curl -I https://marketplace.leantime.io/` instead.
3. **Allow outgoing HTTPS to `marketplace.leantime.io`** in your firewall. Leantime has no setting for an outgoing proxy. If your network only reaches the internet through a proxy, let this one address through directly.
4. **Check the server's DNS** if the error says "Could not resolve host". Docker uses the DNS of the machine it runs on.

**What keeps working without the marketplace:** all of Leantime, and the plugins you already installed. The daily license check is skipped, and your plugins stay on. You can't install or update plugins until the server can reach it again. See [What still needs a connection to the internet?](/installation/private-network/#what-still-needs-a-connection-to-the-internet)

### License Key Not Recognized

From Leantime 3.19, the plugin's row says what's wrong. For example: "The plugin store doesn't know this license key. Copy it again from your order email." Or: "This key is for a bundle that doesn't include this plugin." Then check these:

- Enter the key exactly as received, with no spaces before or after it.
- Use the key for this plugin, or your bundle key if the plugin is in your bundle. A single plugin's key only installs that plugin. Bundles bought before November 2026 may need each plugin's own key.
- Count your active users. If you have more than your license allows, the marketplace refuses the install. See [What counts as a user?](/installation/plugin-licenses/#what-does-up-to-3-users-mean)
- Check that the plugin supports your Leantime version. From 3.19, the **Manage** tab says so next to the plugin if it doesn't. On 3.18 or older, see the plugin's **Compatibility** tab.
- Make sure your server can reach `https://marketplace.leantime.io` (check firewall and proxy settings).
- Lost the key? The [Lost License](https://marketplace.leantime.io/lost-license/) page sends it again.
- Still stuck? [Contact the marketplace](https://marketplace.leantime.io/contact/).

### "There was an error installing the plugin"

You see this on Leantime 3.18 or older, in **Leantime Apps**, when the marketplace didn't accept the install and didn't say why. When the marketplace gives a reason, like a wrong key, Leantime shows that reason instead.

1. Check the key and your number of active users (see [License Key Not Recognized](#license-key-not-recognized)).
2. Check that your server can reach `https://marketplace.leantime.io`. A firewall or proxy can block it.
3. Look in `storage/logs/leantime-*.log` for the full error. If it says `Class "ZipArchive" not found`, see the next question.
4. Still stuck? [Contact the marketplace](https://marketplace.leantime.io/contact/) with the plugin name and your Leantime version.

### Class "ZipArchive" not found

The install stops while Leantime unpacks the plugin. Your server's PHP doesn't have the `zip` extension, which Leantime needs (see [Which PHP extensions does Leantime need?](/installation/system-requirements/#which-php-extensions-does-leantime-need)). Every plugin fails the same way until it's there.

1. Install the extension for the PHP version your web server runs. That can be a different version than the `php` command on the command line. On Debian or Ubuntu with PHP 8.3, that's `sudo apt install php8.3-zip`. On shared hosting, turn on `zip` in the PHP settings of your control panel.
2. Restart PHP-FPM or your web server.
3. Install the plugin again.

Same error? Your web server's PHP still doesn't have `zip`. `php -m` only checks the command-line PHP. It can list `zip` while your web server's PHP doesn't have it.

The official Docker image already has the extension.

<span id="plugin-wont-enable"></span>

### "There was a problem enabling the plugin"

From Leantime 3.19, the **Manage** tab says the plugin "could not be turned on". It gives the reason and a **Read more about this** link. On 3.18 or older, **My Apps** says "There was a problem enabling the plugin". Either way, Leantime can't switch the plugin on. For a marketplace plugin, it usually means Leantime couldn't confirm the license with the marketplace. You may also get a notification that the plugin "has been disabled due to license validation failure." Check these, in order:

- **More active users than the license allows.** See [What happens when we have more users than the license allows?](/installation/plugin-licenses/#what-happens-when-we-have-more-users-than-the-license-allows)
- **A wrong or missing key.** See [Where do I find my license key?](/installation/plugin-licenses/#where-do-i-find-my-license-key) and [License Key Not Recognized](#license-key-not-recognized).
- **The license is used on too many installations.** See [What are installations?](/installation/plugin-licenses/#what-are-installations) and [Can I move a plugin license to another server?](/installation/plugin-licenses/#can-i-move-a-plugin-license-to-another-server)
- **Your server can't reach the marketplace.** See [What if Leantime can't reach the plugin store?](#marketplace-unreachable).
- **Your server or database lacks something the plugin needs,** such as MySQL or a PHP extension. See [Why doesn't a plugin work on this server?](#plugin-not-supported-on-server).

If the plugin doesn't support your Leantime version, the message says so instead (see [What happens to plugins when I update Leantime?](/installation/plugin-licenses/#what-happens-to-plugins-when-i-update-leantime)).

"There was a problem installing the plugin" on the **Manage** tab (**My Apps** on 3.18 or older) means Leantime couldn't install a plugin you uploaded yourself. Check its folder (see [Plugin Not Appearing After Upload](#plugin-not-appearing-after-upload)) and the log file.

<span id="plugin-not-supported-on-server"></span>

### Why doesn't a plugin work on this server?

Some plugins need things that not every server has. Leantime 3.18 and older don't check for them before an install. Find your message or your setup below.

#### Your database is PostgreSQL

Use Leantime 3.19 or later, and the newest version of each plugin. These plugins work on PostgreSQL from the version shown:

| Plugin | Version |
|---|---|
| CalDAV Calendar Sync | 1.1.2 |
| Custom Fields | 1.8.0 |
| Custom Roles | 1.0.1 |
| Notes | 1.6.0 |
| Program Plans | 1.8.0 |
| Recurring Tasks | 1.5.1 |
| Strategies | 1.8.0 |

- Does the install end with `SQLSTATE[22008]: Datetime field overflow`? Update Leantime to 3.19 or later, then install the plugin again.
- Leantime switches off a plugin that fails on every page after 5 errors. See [Plugin Was Disabled On Its Own](#plugin-was-disabled-on-its-own). To switch it off sooner, see [How do I switch a plugin off when Leantime won't load?](/installation/plugin-licenses/#how-do-i-switch-a-plugin-off-when-leantime-wont-load)

#### "mkdir(): Permission denied"

The user your web server runs as can't write to `app/Plugins/`. This is common on a NAS, where folders often belong to another user. Make that user (often `www-data`) the owner of `app/Plugins/`, then install the plugin again.

#### "Unable to find the wrapper "phar"", or every page shows error 500 after an install

PHP's `phar` extension is off. Marketplace plugins come as `.phar` files, so Leantime can't load them. A failed install can then take the whole site down.

1. Delete the plugin's folder from `app/Plugins/`. Leantime opens again.
2. Turn on the `phar` extension for the PHP version your web server runs. On shared hosting, it's in the PHP settings of your control panel.
3. Install the plugin again.

#### "open_basedir restriction in effect"

Your host doesn't let PHP use the server's temp folder, where Leantime saves the plugin download. Every install fails the same way. Ask your host to allow the temp folder, or turn off `open_basedir` in your control panel's PHP settings.

The message `Class "ZipArchive" not found` has its own fix: see [Class "ZipArchive" not found](#class-ziparchive-not-found).

#### "The Process class relies on proc_open"

Leantime tests a new version in a separate PHP process before it keeps it. Many shared hosts block that (`proc_open`).

- **From Leantime 3.19,** Leantime checks this before it downloads anything. The update stops with "The plugin was not updated. Leantime tests an update before it keeps it, and this server doesn't let it start PHP for that." Automatic updates wait, and the **Manage** tab of the **Plugins** page still shows that an update is there. With `open_basedir` set, updates now work as long as PHP may start the `php` command.
- **On 3.18 and older,** installing works but every update is undone. The message starts with "The update of" and the plugin name, then "was rolled back to the previous version". Servers with `open_basedir` set had the same problem.

To fix it:

- Ask your host to allow `proc_open`. Then updates work as usual.
- Or update by hand. Delete the plugin's folder from `app/Plugins/`. Then click **Install again** next to the plugin on the **Manage** tab of the **Plugins** page. It puts back the newest version with the key Leantime has saved. The plugin's data stays in the database. On 3.18 or older, install it again in **My Apps** with your license key.

#### "Failed to install the … plugin DB"

Custom Fields, CalDAV Calendar Sync and Recurring Tasks make their own tables when they're turned on. If the database user isn't allowed to, every page shows an error until Leantime switches the plugin off. The notification then says it "was disabled because it kept causing errors".

Give Leantime's database user the `CREATE`, `ALTER` and `DROP` rights on its database. Then turn the plugin on again on the **Manage** tab.

### Plugin Was Disabled On Its Own

Leantime switches a plugin off when it keeps failing or when your active users go over its license. It stops loading a plugin that doesn't support your Leantime version. In each case, Owners and Administrators get a notification that says why. See [Plugin Licenses, Updates and Problems](/installation/plugin-licenses/).

### Plugin Causes Errors After Enabling

1. Turn the plugin off under **Company → Plugins → Manage**, or from the server with `sudo -u www-data php ./bin/leantime plugin:disable "<plugin name>"` (see [Using the Leantime CLI](/development/commandline/))
2. If you can't access Settings, disable via database:

```sql
UPDATE zp_plugins SET enabled = 0 WHERE foldername = 'PluginName';
```

3. Clear cache: `sudo -u www-data php ./bin/leantime cache:clearAll`
4. Check `storage/logs/leantime-*.log` for error details
5. Verify PHP version compatibility (Leantime and its plugins need PHP 8.2 or later)

### Database Schema Mismatch After Upgrade

If plugins fail after you upgraded Leantime, the database update probably didn't finish. Back up your database, then:

1. Open Leantime in your browser. If it shows **Update Database**, click **Update Now!**
2. Or run the update from the server, as the web server user so new files don't belong to root: `sudo -u www-data php ./bin/leantime db:migrate` (in Docker: `docker compose exec leantime php bin/leantime db:migrate`)

Don't add columns to the database by hand. The update adds them. Changes made by hand can make it fail.

### Sign-in provider or SAML problems

See [Troubleshooting](/plugins/advanced-authentication/#troubleshooting) on the Advanced Authentication page.

---

## Getting Help

- **Community Forum:** [community.leantime.io](https://community.leantime.io)
- **Discord:** [Leantime Discord](https://discord.gg/4zMzJtAq9z)
- **Plugin Support:** Paid plugins include support via [marketplace.leantime.io](https://marketplace.leantime.io)
- **Bug Reports:** [GitHub Issues](https://github.com/Leantime/leantime/issues)
