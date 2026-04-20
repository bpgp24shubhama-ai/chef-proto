/**
 * Scripted content library for Opsmith CookCraft prototype.
 *
 * The entire prototype reads from this array — swapping presets
 * means editing this one file and nothing else.
 */

const PRESETS = [
  // ── Preset 1 — nginx reverse proxy (DEFAULT FOR DEMO) ──────────
  {
    chipTitle: 'nginx reverse proxy + TLS',
    prompt:
      "Configure an nginx reverse proxy on Ubuntu 22.04 web hosts, with TLS via Let's Encrypt. Reload on config change.",
    recipeCode: `# Cookbook:: nginx_proxy
# Recipe:: default

apt_update 'daily' do
  frequency 86_400
  action :periodic
end

package 'nginx' do
  action :install
end

directory '/etc/nginx/sites-enabled' do
  owner 'root'
  group 'root'
  mode '0755'
  action :create
end

template '/etc/nginx/sites-enabled/app.conf' do
  source 'app.conf.erb'
  variables(
    domain:   node['nginx']['domain'],
    upstream: node['nginx']['upstream']
  )
  notifies :reload, 'service[nginx]', :delayed
end

acme_certificate node['nginx']['domain'] do
  crt "/etc/ssl/\#{node['nginx']['domain']}.crt"
  key "/etc/ssl/\#{node['nginx']['domain']}.key"
  notifies :reload, 'service[nginx]', :delayed
end

service 'nginx' do
  action   [:enable, :start]
  supports reload: true
end`,
    plainEnglish:
      "Installs nginx on Ubuntu 22.04, configures a reverse-proxy site from a template, and provisions a Let's Encrypt TLS certificate for the configured domain. The nginx service reloads automatically whenever the config template changes, so no manual restart is needed.",
    actions: [
      'Install the nginx package via apt',
      'Render /etc/nginx/sites-enabled/app.conf from template',
      'Request a TLS certificate via acme_certificate for the configured domain',
      'Subscribe service[nginx] to reload on template change',
    ],
    attributes: [
      {
        name: "node['nginx']['domain']",
        default: 'example.com',
        env: 'app.production.com',
      },
      {
        name: "node['nginx']['upstream']",
        default: 'http://localhost:3000',
        env: 'http://app-be:8080',
      },
    ],
    tests: [
      'nginx package installed',
      'TLS cert chain valid',
      'service listening on :443',
      'reload hook fires on template change',
    ],
    prTitle: "feat(nginx): add Let's Encrypt reverse proxy",
    prRepo: 'chef-cookbooks/nginx-proxy',
    prBranch: 'feature/cookcraft-nginx-proxy',
    prLinesAdded: 47,
    prLinesRemoved: 0,
  },

  // ── Preset 2 — PostgreSQL 16 with encrypted connections ────────
  {
    chipTitle: 'PostgreSQL 16 with SSL',
    prompt:
      "Install PostgreSQL 16 on Linux hosts, create database 'app_prod', enforce SSL-only connections.",
    recipeCode: `# Cookbook:: postgres_app
# Recipe:: default

apt_repository 'postgresql' do
  uri          'https://apt.postgresql.org/pub/repos/apt'
  components   ['main']
  distribution "\#{node['lsb']['codename']}-pgdg"
  key          'https://www.postgresql.org/media/keys/ACCC4CF8.asc'
  action       :add
end

package 'postgresql-16' do
  action :install
end

service 'postgresql' do
  action [:enable, :start]
end

postgresql_database node['pg']['database'] do
  connection host: 'localhost', port: 5432, username: 'postgres'
  action :create
end

template '/etc/postgresql/16/main/pg_hba.conf' do
  source 'pg_hba.conf.erb'
  owner  'postgres'
  group  'postgres'
  mode   '0640'
  variables(require_ssl: true)
  notifies :restart, 'service[postgresql]', :delayed
end`,
    plainEnglish:
      "Adds the official PostgreSQL apt repository, installs PostgreSQL 16, creates a database named 'app_prod', and rewrites pg_hba.conf to reject all non-SSL connections. The service restarts automatically when authentication config changes.",
    actions: [
      'Add the PostgreSQL official apt repository',
      'Install the postgresql-16 package',
      'Create database app_prod via postgresql_database resource',
      'Rewrite pg_hba.conf to require SSL for all connections',
      'Restart postgresql on auth config change',
    ],
    attributes: [
      { name: "node['pg']['database']", default: 'app_prod', env: 'app_prod' },
      { name: "node['pg']['version']", default: '16', env: '16' },
      { name: "node['pg']['require_ssl']", default: 'true', env: 'true' },
    ],
    tests: [
      'postgresql-16 package installed',
      'service listening on :5432',
      'database app_prod exists',
      'pg_hba.conf rejects non-SSL',
    ],
    prTitle: 'feat(postgres): PG16 with SSL-only connections',
    prRepo: 'chef-cookbooks/postgres-app',
    prBranch: 'feature/cookcraft-postgres-ssl',
    prLinesAdded: 38,
    prLinesRemoved: 0,
  },

  // ── Preset 3 — SSH hardening for compliance ────────────────────
  {
    chipTitle: 'Harden SSH for compliance',
    prompt:
      'Harden SSH on Ubuntu servers: disable root login, enforce key-only auth, set 15-minute idle timeout.',
    recipeCode: `# Cookbook:: ssh_hardening
# Recipe:: default

template '/etc/ssh/sshd_config' do
  source 'sshd_config.erb'
  owner  'root'
  group  'root'
  mode   '0600'
  variables(
    permit_root_login:       node['ssh']['permit_root_login'],
    password_authentication: node['ssh']['password_auth'],
    client_alive_interval:   node['ssh']['idle_timeout']
  )
  notifies :restart, 'service[sshd]', :delayed
end

service 'sshd' do
  action [:enable, :start]
end

# Compliance waiver for known baseline deviations
inspec_waiver_file_entry 'Corporate-SSH-Baseline' do
  expiration   '2027-01-01'
  justification 'Required by InfoSec policy REV-4 \u00A73.2'
end`,
    plainEnglish:
      'Rewrites sshd_config to disable root login, reject password authentication, and forcibly disconnect idle sessions after 15 minutes. Restarts the sshd service on any config change and registers a compliance waiver for the baseline deviation.',
    actions: [
      'Render /etc/ssh/sshd_config from a hardened template',
      'Enforce PermitRootLogin no',
      'Enforce PasswordAuthentication no (key-only auth)',
      'Set ClientAliveInterval 900 (15-minute idle timeout)',
      'Restart sshd on config change',
    ],
    attributes: [
      {
        name: "node['ssh']['permit_root_login']",
        default: 'no',
        env: 'no',
      },
      { name: "node['ssh']['password_auth']", default: 'no', env: 'no' },
      { name: "node['ssh']['idle_timeout']", default: '900', env: '900' },
    ],
    tests: [
      'sshd_config permits no root login',
      'sshd_config rejects password auth',
      'idle timeout is 900 seconds',
      'sshd service running',
    ],
    prTitle: 'feat(ssh): harden sshd_config for CIS baseline',
    prRepo: 'chef-cookbooks/ssh-hardening',
    prBranch: 'feature/cookcraft-ssh-hardening',
    prLinesAdded: 29,
    prLinesRemoved: 0,
  },
]

export default PRESETS
