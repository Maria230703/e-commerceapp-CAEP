# Deployment diagrams

A deployment diagram sits beside L1 to L4, not below L4: modeling a level never requires one.
It maps the L2 containers onto infrastructure and never adds architecture. A container or an
interaction you need here and do not find at L2 is an L2 gap: add it there first.

## Container or deployment concern

| Deployment element, never an L2 node | Stays an L2 container |
|---|---|
| load balancer, firewall, DNS, CDN, ingress, service mesh | the CAEP `ApiGateway`: it is generated and runs in every environment |
| Docker runtime, Kubernetes cluster, namespace, node pool | a function or handler you wrote |
| managed runtimes (Container Apps, Fargate, App Runner, Cloud Run) | a bucket, schema or CDN whose contents you own |
| a cloud API gateway in front of the system (API Management, Amazon API Gateway) | |

Never reshape L2 to match an environment: every environment of a system shows the same
containers, only the infrastructure under them differs.

## Elements

| Element | Is | Rules |
|---|---|---|
| deployment environment | one diagram's scope: development, test, staging, production | set `environmentKind` and `provider`; children inherit the environment |
| deployment node | where things run: region, account, network, cluster, VM, runtime, managed service, device, browser | nests at any depth; never something you wrote; an empty node (no instance or infrastructure node beneath it) is removed |
| container instance | a reference to an L2 container (`containerId`) | always inside a deployment node |
| infrastructure node | carries or guards traffic | a leaf, always inside a deployment node |

- **`kind` and `technology`** on every node: `kind` is the neutral shape, `technology` what the
  vendor calls it (`kind: cluster`, `technology: Azure Kubernetes Service`). Platform specifics
  go in the node's `properties`, never in new fields.
- **The modeler allows, you do not**: an instance or an infrastructure node directly in the
  environment; an instance named differently from its container (keep the names equal, also
  after a rename); the same count stated both as `replicas` and as the node's `instances`.
- **An instance** holds runtime facts only (`workloadKind`, `image`, `replicas`, `ports`,
  `secretRefs`), never the container's technology. An unbound instance (no resolvable
  `containerId`) is drawn dashed and must not remain.
- **Software system instance.** To deploy another system as a black box, point `containerId`
  at that system. The owning system is never offered, and one view never holds both a system
  instance and an instance of a container inside that system (validation error).
- No component instances and no persons.

## Relationships

- Instance-to-instance edges are **derived** from the L2 interactions, with their description
  verbatim; they cannot be drawn or deleted. To change one, change the L2 interaction; a
  missing one means the containers do not talk at L2.
- Drawn by hand: deployment node to deployment node; infrastructure node to deployment node,
  infrastructure node or instance; instance to infrastructure node. Never between a node and
  something it contains.
- There is no technology field on relationships: write the protocol in the description,
  in brackets (`Forwards requests to [HTTPS]`).
- A hand-drawn instance edge from older models hides the derived one for that pair: remove it
  when it has no L2 counterpart or its wording diverges.

## Counts and the limits of this modeler

- There are no deployment groups: derivation is bounded to the instances of one diagram. Model
  one self-contained unit (one instance of each participating container in one node) and put
  the count on the node's `instances`; never N side-by-side copies wired in a mesh. Draw
  separate copies only when they really differ (regions, sizing, active/passive), with their
  cross-copy edges.
- `instances` is an integer: state an autoscaling range as a `properties` entry keyed
  `instances` (`2..10`), which wins over the integer.
- No health checks on instances: write them in the description or `properties`.
- These absences are tool limits, not model defects: do not report them in a review.

## Environments and views

- One environment per infrastructure: a laptop and a cluster are two environments.
- A view is a named selection of an environment's elements answering one operational question
  (where it runs, how it scales, what holds state, how it fails over). It copies nothing; an
  empty selection is the whole environment. Two views that differ by a few hidden elements are
  one view.
- Deleting a view removes nothing. Deleting an environment removes its whole infrastructure
  subtree, never the L2 containers.

## Providers

| `provider` | Typical layers (`kind`: technology) |
|---|---|
| `docker-desktop` | `device` laptop, one `container-runtime` with every instance; no load balancer, no namespaces |
| `docker-compose` | host (`virtual-machine` or `device`), `container-runtime` per Compose service; `workloadKind: compose-service` |
| `kubernetes` | `cluster`, `namespace`, `node-pool`; `ingress`, `service-mesh`; `k8s-deployment`, `k8s-statefulset` for databases and brokers you run |
| `azure`, `aws`, `gcp` | `account`, `region`, `network`, `serverless-environment` or `cluster`, `managed-service` for managed data |
| `on-premises` | `data-center`, `network` zones, `virtual-machine`, `container-runtime` for IIS, Tomcat or a JVM |

- **docker-compose** feeds the generated `.caep/docker-compose.yml`, rewritten from the model on
  every refresh: change the model, never the file. Set `image` only for what you do not build
  (`postgres:16`). An image tag takes the technology's version only when the technology names
  its own runtime (`dotnet`, `python`, `nginx`): `django 5` is not `python:5`.
- Draw a node only when a reader would act differently because it is drawn.
