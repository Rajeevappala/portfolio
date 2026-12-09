import { useState } from 'react';
import './ProjectDemoWindow.css';

const ATTENDANCE_STATUSES = ['Present', 'Absent', 'Half Day', 'Leave', 'Holiday', 'WFH'];

const ETL_STAGES = [
  {
    id: 'extract',
    label: '01 Extract CSV',
    title: 'Raw Retail CSV Ingestion',
    summary: 'Reads daily retail sales CSV batches from source storage into Python pre-ingestion staging.',
    code: `# Python Schema & CSV Validation\nrequired_cols = ["sale_id", "store_id", "sku", "amount", "sale_date"]\ndf = pd.read_csv(batch_path)\nassert set(required_cols).issubset(df.columns)`,
  },
  {
    id: 'transform',
    label: '02 Clean & Validate',
    title: 'Missing & Anomaly Handling',
    summary: 'Handles null entries, anomalous values, and enforces normalized column types prior to SQL load.',
    code: `# Clean anomalous rows & enforce types\ndf = df.dropna(subset=["sale_id", "sale_date"])\ndf = df[df["amount"] >= 0]\ndf["sale_date"] = pd.to_datetime(df["sale_date"]).dt.date`,
  },
  {
    id: 'load',
    label: '03 ADF -> Azure SQL',
    title: 'Automated ADF Daily Pipeline',
    summary: 'Scheduled Azure Data Factory trigger executes daily refresh into indexed Azure SQL tables.',
    code: `-- Structured Azure SQL Target Table\nCREATE TABLE dbo.RetailSales (\n  SaleID BIGINT PRIMARY KEY,\n  StoreID INT NOT NULL,\n  SaleAmount DECIMAL(12,2) NOT NULL,\n  SaleDate DATE NOT NULL\n);`,
  },
];

const SQL_VIEWS = [
  {
    id: 'schema',
    label: '3NF Schema',
    code: `-- Normalized 3NF Relational Design (SQL Server)\nCREATE TABLE dbo.TripData (\n  TripID BIGINT PRIMARY KEY,\n  HackLicense VARCHAR(32) NOT NULL,\n  PickupLat DECIMAL(9,6) CHECK (PickupLat BETWEEN -90 AND 90),\n  PickupLon DECIMAL(9,6) CHECK (PickupLon BETWEEN -180 AND 180)\n);`,
  },
  {
    id: 'cast',
    label: 'Type Conversion',
    code: `-- Precision Geospatial Conversion (NVARCHAR -> DECIMAL)\nINSERT INTO dbo.TripData (TripID, HackLicense, PickupLat, PickupLon)\nSELECT TripID, HackLicense,\n  TRY_CAST(pickup_latitude AS DECIMAL(9,6)),\n  TRY_CAST(pickup_longitude AS DECIMAL(9,6))\nFROM dbo.RawTripStaging\nWHERE TRY_CAST(pickup_latitude AS DECIMAL(9,6)) IS NOT NULL;`,
  },
];

export default function ProjectDemoWindow({ project, activeBeat = 0 }) {
  const [hrmTab, setHrmTab] = useState('attendance');
  const [selectedStatus, setSelectedStatus] = useState('Present');
  const [etlStageIdx, setEtlStageIdx] = useState(0);
  const [sqlViewIdx, setSqlViewIdx] = useState(0);

  if (!project) return null;

  const { media } = project;

  if (media.videoDesktop) {
    return (
      <div className="browser-frame">
        <div className="browser-chrome">
          <div className="browser-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="browser-url">{media.urlLabel}</div>
          <span className="browser-tag">Recording</span>
        </div>
        <div className="browser-body">
          <video
            className="demo-media-video"
            src={media.videoDesktop}
            controls
            playsInline
            muted
            loop
          />
        </div>
      </div>
    );
  }

  if (media.screenshot) {
    return (
      <div className="browser-frame">
        <div className="browser-chrome">
          <div className="browser-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="browser-url">{media.urlLabel}</div>
          <span className="browser-tag">Preview</span>
        </div>
        <div className="browser-body">
          <img
            className="demo-media-img"
            src={media.screenshot}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="browser-frame">
      <div className="browser-chrome">
        <div className="browser-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="browser-url">{media.urlLabel}</div>
        <span className="browser-tag">Interactive Architecture</span>
      </div>

      <div className="browser-body">
        {media.fallbackMode === 'hrm-interactive' && (
          <>
            <div className="demo-header">
              <span className="demo-title">HRM Portal • ~70 Employees</span>
              <div className="demo-tabs">
                <button
                  type="button"
                  className={`demo-tab ${hrmTab === 'attendance' ? 'demo-tab--active' : ''}`}
                  onClick={() => setHrmTab('attendance')}
                >
                  Attendance Flow
                </button>
                <button
                  type="button"
                  className={`demo-tab ${hrmTab === 'auth' ? 'demo-tab--active' : ''}`}
                  onClick={() => setHrmTab('auth')}
                >
                  OTP + JWT Auth
                </button>
              </div>
            </div>

            {hrmTab === 'attendance' ? (
              <>
                <div className="demo-grid">
                  <div className="demo-card">
                    <div className="demo-card-label">PostgreSQL Constraint</div>
                    <div className="demo-card-value">UNIQUE (employee_id, date)</div>
                  </div>
                  <div className="demo-card">
                    <div className="demo-card-label">Retrieval Endpoint</div>
                    <div className="demo-card-value">GET /attendance?month=YYYY-MM</div>
                  </div>
                </div>
                <div>
                  <div className="demo-card-label">Validated Attendance Statuses</div>
                  <div className="demo-status-row" role="group" aria-label="Attendance status options">
                    {ATTENDANCE_STATUSES.map((st) => (
                      <button
                        key={st}
                        type="button"
                        className={`demo-status-pill ${
                          selectedStatus === st ? 'demo-status-pill--selected' : ''
                        }`}
                        onClick={() => setSelectedStatus(st)}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
                <pre className="demo-code">
                  {`// Attendance Validation Payload\n{ employee_id: "EMP_042", date: "2026-05-18", status: "${selectedStatus}" }\n// Enforced: 1 record per employee per calendar date`}
                </pre>
              </>
            ) : (
              <>
                <div className="demo-grid">
                  <div className="demo-card">
                    <div className="demo-card-label">Authentication</div>
                    <div className="demo-card-value">Hashed Email OTP + Rate Limiting</div>
                  </div>
                  <div className="demo-card">
                    <div className="demo-card-label">Session Protection</div>
                    <div className="demo-card-value">Signed JWT Token Retrieval</div>
                  </div>
                </div>
                <pre className="demo-code">
                  {`POST /api/auth/request-otp  -> Hashes OTP & enforces rate limit\nPOST /api/auth/verify-otp   -> Verifies hash, issues JWT session\nGET  /api/employees/portal  -> Role-scoped Admin / Employee view`}
                </pre>
              </>
            )}
          </>
        )}

        {media.fallbackMode === 'etl-interactive' && (
          <>
            <div className="demo-header">
              <span className="demo-title">Azure Data Factory • Hands-On Cloud ETL</span>
              <div className="demo-tabs">
                {ETL_STAGES.map((stage, i) => (
                  <button
                    key={stage.id}
                    type="button"
                    className={`demo-tab ${etlStageIdx === i ? 'demo-tab--active' : ''}`}
                    onClick={() => setEtlStageIdx(i)}
                  >
                    {stage.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="demo-arch" aria-label="Retail Sales Data Pipeline architecture">
              <div className="demo-arch-label">
                Hands-On Learning Architecture • CSV → Python → ADF → Azure SQL
              </div>
              <div className="demo-arch-flow">
                <span className="demo-arch-node">CSV Data</span>
                <span className="demo-arch-arrow" aria-hidden="true">→</span>
                <span className="demo-arch-node">Python Processing</span>
                <span className="demo-arch-arrow" aria-hidden="true">→</span>
                <span className="demo-arch-node">Azure Data Factory</span>
                <span className="demo-arch-arrow" aria-hidden="true">→</span>
                <span className="demo-arch-node demo-arch-node--accent">Azure SQL DB</span>
              </div>
            </div>

            <div className="demo-card">
              <div className="demo-card-label">{ETL_STAGES[etlStageIdx].title}</div>
              <div className="demo-card-value">{ETL_STAGES[etlStageIdx].summary}</div>
            </div>

            <pre className="demo-code">{ETL_STAGES[etlStageIdx].code}</pre>
          </>
        )}

        {media.fallbackMode === 'sql-interactive' && (
          <>
            <div className="demo-header">
              <span className="demo-title">Microsoft SQL Server • 3NF Design</span>
              <div className="demo-tabs">
                {SQL_VIEWS.map((view, i) => (
                  <button
                    key={view.id}
                    type="button"
                    className={`demo-tab ${sqlViewIdx === i ? 'demo-tab--active' : ''}`}
                    onClick={() => setSqlViewIdx(i)}
                  >
                    {view.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="demo-grid">
              <div className="demo-card">
                <div className="demo-card-label">Source Datasets</div>
                <div className="demo-card-value">TripData &amp; FareData Flat Files</div>
              </div>
              <div className="demo-card">
                <div className="demo-card-label">Integrity Rules</div>
                <div className="demo-card-value">3NF • PK / FK / Check Constraints</div>
              </div>
            </div>

            <pre className="demo-code">{SQL_VIEWS[sqlViewIdx].code}</pre>
          </>
        )}

        <div className="demo-footnote">
          <span>Story Beat 0{activeBeat + 1} • Verified Resume Architecture</span>
          <span>Screenshot / Video Slot Ready</span>
        </div>
      </div>
    </div>
  );
}
