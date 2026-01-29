# ViaNimbus — Software Requirements Specification (SRS)
Version 1.0 — React Frontend + ASP.NET Backend  
Roman Republic Edition

---

## 1. Game Description

Imagine a world where the Roman Republic has discovered *nubes computatrum* — cloud computing — centuries ahead of schedule. Senators, magistrates, legion commanders, and provincial governors all rely on your cloud platform to keep the Republic functioning.

You, the player, are the **Praefectus Nubium** — the Prefect of the Clouds — responsible for designing, deploying, and maintaining the empire’s digital infrastructure.

The game must evoke a **Roman Republic atmosphere** through:

- Latin‑inspired terminology  
- Roman offices and institutions  
- Provincial regions  
- Political intrigue  
- Events tied to Roman culture, warfare, and bureaucracy  

ViaNimbus blends **cloud architecture**, **DevOps**, and **Roman statecraft** into a turn‑based simulation.

---

## 2. Regions of the Republic (Cloud Regions)

The Republic’s cloud infrastructure spans five major regions:

| Region Name | Description |
|-------------|-------------|
| **Roma‑Primus** | Primary region, seat of the Senate, lowest latency for central workloads |
| **Alexandria‑Orientalis** | Scholarly and scientific hub, strong compute but higher political risk |
| **Carthago‑Occidentalis** | Trade‑heavy region with high throughput but moderate reliability |
| **Athenae‑Mediterranea** | Balanced region with strong cultural institutions and moderate cost |
| **Londinium‑Ultima** | Frontier region, high latency, low cost, high risk |

Each region has:

```
Region {
  name: string;
  latency: number;         // affects satisfaction
  costMultiplier: number;  // affects monthly cloud cost
  reliability: number;     // affects incident frequency
  risk: number;            // rebellions, storms, corruption
}
```

---

## 3. World Events (Roman‑Themed)

Events occur at the **start of each month** and may affect:

- Requirements  
- User demand  
- Costs  
- Incidents  
- Deployment success  

Example events:

- “A senator demands a new analytics dashboard before the next vote.”
- “A barbarian incursion increases traffic to the Legionary Office.”
- “A scribe accidentally deletes a production table.”
- “The Oracle predicts high load next month — prepare scaling.”
- “A corrupt provincial governor inflates cloud usage.”
- “A triumphal parade causes a massive spike in web traffic.”

---

## 4. Game Start Flow

1. Player receives:
   - One starting Solution  
   - A starting budget  
   - No team members  

2. Player must hire an initial team:
   - Game suggests junior candidates (low salary, low skills)
   - Player may accept or choose manually

3. Once the team is hired:
   - First month begins  
   - Requirements appear  
   - Player enters Team Mode or Architecture Mode  

---

## 5. Core Game Entities (Domain Models)

### 5.1 Solution

```
Solution {
  id: string;
  name: string;
  description: string;

  requirements: Requirement[];
  codebase: Codebase;
  architecture: Architecture;
  endUsers: EndUserGroup[];

  satisfaction: number;     // computed
  monthlyDemand: number;    // total users
}
```

---

### 5.2 Requirement

```
Requirement {
  id: string;
  description: string;
  dueDate: Date;

  complexity: {
    dev: number;
    ops: number;
    automation: number;
    total: number;
  }
}
```

---

### 5.3 Codebase

```
Codebase {
  maturity: number;
  bugs: number;
  technicalDebt: number;

  environment: number;      // IaC / Ops quality
  automation: number;       // CI/CD quality
  testing: number;          // test coverage
  dataIntegrity: number;    // DB/storage/backup quality
}
```

#### Testing Score Rules

- Baseline = 10% of total Solution complexity, minimum 1  
- Development reduces testing by sum of Dev skill applied  
- Testing tasks increase testing by sum of Testing skill applied  

---

### 5.4 Architecture

```
Architecture {
  region: string;           // Roma‑Primus, Alexandria‑Orientalis, etc.
  scale: number;            // 1k, 10k, 100k, 1M users
}
```

---

### 5.5 End‑User Group

```
EndUserGroup {
  region: string;
  userCount: number;
}
```

---

### 5.6 Team Member

```
TeamMember {
  id: string;
  name: string;

  salary: number;
  hiringCost: number;

  skills: {
    dev: number;      // 0–5
    ops: number;      // 0–5
    dba: number;      // 0–5
    testing: number;  // 0–5
  };

  state: "available" | "assigned" | "training" | "vacation";
}
```

#### Skill Restrictions

Team members **cannot** be assigned to tasks where their skill = 0.

---

## 6. Deployment Success Formula

```
if (OpsScore <= 0)
    Success = 0;
else
    Success = Testing / (
        (Maturity / Req.Dev) +
        (Ops / Req.Ops) +
        (Automation / Req.Automation)
    ) - (Bugs + TechnicalDebt) / Req.Total;
```

Normalize to 0–100.

---

## 7. End‑User Satisfaction

```
Satisfaction = Success% - Latency(region)
```

Effects:

- High satisfaction → user growth → budget increases  
- Low satisfaction → user decline → budget decreases  

---

## 8. Play Modes

### 8.1 Team Mode

Player can:

- View Solutions & Codebases  
- Hire team members (pay hiring bonus)  
- Fire team members  
- Train team members (skill +1, salary increases)  
- Assign team members to tasks:
  - Development → Maturity ↑  
  - Ops/IaC → Environment ↑  
  - Automation → CI/CD ↑  
  - DBA/Storage → Data Integrity ↑  
  - Bug Fixing → Bugs ↓  
  - Technical Debt Reduction → Debt ↓  
  - Testing → Testing ↑  

---

### 8.2 Architecture Mode

Player can:

- Choose deployment region  
- Choose scale (1K, 10K, 100K, 1M users)  
- Adjust architecture features:
  - Redundancy  
  - Monitoring  
  - Failover  
  - Backup/data durability (rolled into Data Integrity)

Architecture affects:

- Environment score  
- Data Integrity  
- Cost  
- Latency  

---

## 9. Turn Structure (Monthly)

### Start of Month

- New requirements  
- Roman‑themed events  
- Team availability updates  
- Budget updates  
- Annual salary increases (every 12 turns)  

### Player Actions

- Switch between Team Mode & Architecture Mode  
- Assign team members  
- Train team members  
- Hire/fire  
- Adjust architecture  
- Review codebases  
- Review user demand  

### End of Month

- Apply team contributions  
- Update codebase stats  
- Apply Testing Score changes  
- Run CI/CD pipelines  
- Attempt deployments  
- Compute Success%  
- Update Satisfaction  
- Adjust user counts (growth/decline)  
- Resolve incidents  
- Apply monthly cloud costs  
- Apply salaries  
- Apply hiring bonuses  

---

## 10. ASP.NET Backend Requirements

### 10.1 API Endpoints

```
POST   /api/game
GET    /api/game/{id}
PUT    /api/game/{id}

GET    /api/solutions
GET    /api/solutions/{id}
PUT    /api/solutions/{id}

GET    /api/team
PUT    /api/team/{id}
POST   /api/team
DELETE /api/team/{id}
```

### 10.2 Backend Features

- In‑memory storage (early chapters)  
- Optional cloud storage (later chapters)  
- DTOs matching frontend models  
- CORS enabled for React frontend  
- Swagger/OpenAPI enabled  

