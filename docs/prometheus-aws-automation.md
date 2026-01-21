# Prometheus monitoring on AWS (EC2, ECS, Lambda)

This guide describes a scalable Prometheus architecture and how to automate deployments on AWS after validating locally with Docker Desktop.

## 1) Architecture overview

**Core components**
- **Prometheus**: scrapes metrics from your services and infrastructure exporters.
- **Grafana**: dashboards and alert visualization.
- **Exporters**:
  - **Node Exporter** for EC2 node metrics.
  - **cAdvisor** for container metrics.
  - **MySQL Exporter** for database metrics.
  - **Custom exporters** (React/Angular/JS/Python) for application-specific KPIs.

**Scaling guidance**
- Use **sharded Prometheus** with remote-write into **Amazon Managed Prometheus (AMP)** for long-term storage.
- Keep scrape intervals consistent and target cardinality budgets (e.g., avoid unbounded labels).
- Create recording rules for heavy queries and keep alert rules light.

## 2) Local validation (Docker Desktop first)

1. Run the entire stack:
   ```bash
   docker compose up --build
   ```
2. Validate targets:
   - Prometheus UI: `http://localhost:9090/targets`
   - Grafana UI: `http://localhost:3000` (admin/admin)
   - API metrics: `http://localhost:4000/metrics`
3. Optional: run custom exporters locally and add them to `prometheus/targets/extra-targets.yml`.

## 3) EC2 automation (self-managed Prometheus)

**Approach**: Use EC2 for Prometheus + Grafana, and deploy the application via Docker Compose (or systemd containers).

1. Provision EC2 (t3.small or larger) and open ports `9090`, `3000`, `4000`, `5173` in the security group.
2. Install Docker and Docker Compose on the instance.
3. Use the provided deployment scripts (e.g. `deploy_ec2.sh`) to bootstrap the app.
4. Place `prometheus/prometheus.yml` on the EC2 host and set scrape targets:
   - `api:4000` for the application metrics.
   - `node-exporter:9100` and `cadvisor:8080` for infra/container metrics.
5. (Optional) Add Alertmanager for notifications and hook it to your on-call tooling.

## 4) ECS integration (service discovery)

**Approach**: Deploy Prometheus as a task in ECS (EC2 or Fargate). Use ECS service discovery to avoid static IPs.

- Enable **Cloud Map** service discovery and configure Prometheus to use `ecs_sd_configs`.
- Example snippet:
  ```yaml
  scrape_configs:
    - job_name: 'ecs-tasks'
      ecs_sd_configs:
        - region: eu-north-1
          cluster: ccd-cluster
          services: [ccd-api]
      relabel_configs:
        - source_labels: [__meta_ecs_task_definition_family]
          target_label: service
  ```

## 5) Lambda integration

**Approach**: Push metrics instead of scrape.

- Add **AWS Lambda Powertools** or a **Prometheus client** to publish custom metrics.
- Use **Pushgateway** in your VPC or send metrics to **Amazon Managed Prometheus (AMP)** via **ADOT** collector.
- Use a background process to expose `/metrics` for local Lambda testing where applicable.

## 6) AWS automation options

- **Terraform/CloudFormation**: codify Prometheus + Grafana + exporters + security groups.
- **GitHub Actions/Jenkins**: build, test, and deploy images to ECS/EC2.
- **SSM/Ansible**: bootstrap exporters on EC2 nodes at scale.

## 7) Operational best practices

- Keep **label cardinality** low (avoid user IDs, order IDs, or request IDs).
- Use **recording rules** for heavy queries.
- Separate **infra metrics** and **app metrics** for clearer alerting.
- Enforce **RBAC** for Grafana and avoid public admin logins.

