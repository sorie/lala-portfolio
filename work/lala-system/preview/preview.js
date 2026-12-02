(function () {
  const navItems = document.querySelectorAll(".lala-catalog-nav__item");
  const sections = document.querySelectorAll(".lala-catalog-section");

  const chartScale = {
    x: {
      grid: { display: false },
      border: { display: false },
      ticks: { color: "#4b5375", font: { size: 12, weight: "500" } },
    },
    y: {
      grid: { color: "#e7ebf4", borderDash: [2, 4], drawBorder: false },
      border: { display: false },
      ticks: { color: "#4b5375", font: { size: 12, weight: "500" } },
    },
  };

  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }

  const tableRows = [
    { id: 1, name: "North Region", description: "Quarterly rollout plan for enterprise accounts.", status: "Active", updatedAt: "2026.05.28" },
    { id: 2, name: "Support Queue", description: "Ticket backlog review and priority reassignment.", status: "Active", updatedAt: "2026.05.27" },
    { id: 3, name: "Billing Export", description: "Monthly invoice batch for finance reconciliation.", status: "Draft", updatedAt: "2026.05.26" },
    { id: 4, name: "Access Audit", description: "Role and permission review for admin users.", status: "Active", updatedAt: "2026.05.25" },
    { id: 5, name: "Policy Update", description: "Terms revision pending legal sign-off.", status: "Pending", updatedAt: "2026.05.24" },
    { id: 6, name: "Data Import", description: "CSV migration with duplicate detection enabled.", status: "Active", updatedAt: "2026.05.23" },
    { id: 7, name: "Release Notes", description: "Draft changelog for the next platform release.", status: "Draft", updatedAt: "2026.05.22" },
    { id: 8, name: "Inventory Sync", description: "Nightly job status and error summary.", status: "Active", updatedAt: "2026.05.21" },
    { id: 9, name: "User Onboarding", description: "Welcome email sequence and default settings.", status: "Active", updatedAt: "2026.05.20" },
    { id: 10, name: "Security Scan", description: "Scheduled vulnerability report for Q2.", status: "Pending", updatedAt: "2026.05.19" },
    { id: 11, name: "API Usage", description: "Rate limit thresholds and alert configuration.", status: "Active", updatedAt: "2026.05.18" },
    { id: 12, name: "Form Template", description: "New request form layout and validation rules.", status: "Draft", updatedAt: "2026.05.17" },
    { id: 13, name: "Report Archive", description: "Exported dashboards moved to cold storage.", status: "Active", updatedAt: "2026.05.16" },
    { id: 14, name: "Legacy Cleanup", description: "Deprecated records flagged for deletion.", status: "Completed", updatedAt: "2026.05.15" },
    { id: 15, name: "Sync Check", description: "Cross-check of source data against the warehouse.", status: "Active", updatedAt: "2026.05.14" },
  ];

  const tableDefaultColDef = {
    sortable: true,
    resizable: true,
    minWidth: 60,
    filter: false,
    suppressHeaderMenuButton: false,
    headerClass: "hdr-left",
    wrapText: true,
    autoHeight: true,
  };

  const tableColumnDefs = [
    {
      headerName: "NO",
      field: "id",
      width: 70,
      maxWidth: 80,
      cellClass: "cell-center",
      headerClass: "hdr-center",
    },
    {
      headerName: "Name",
      field: "name",
      minWidth: 160,
      flex: 0.9,
      wrapText: true,
      autoHeight: true,
      cellRenderer: (params) => {
        if (!params.data) return params.value ?? "";
        const link = document.createElement("a");
        link.href = "#";
        link.className = "lala-table-panel__link";
        link.textContent = params.value ?? "";
        link.addEventListener("click", (event) => event.preventDefault());
        return link;
      },
    },
    {
      headerName: "Description",
      field: "description",
      minWidth: 280,
      flex: 1.4,
      wrapText: true,
      autoHeight: true,
      cellClass: "cell-description",
    },
    {
      headerName: "Status",
      field: "status",
      width: 120,
      wrapText: true,
      autoHeight: true,
      cellClass: "cell-status cell-center",
      headerClass: "hdr-center",
    },
    {
      headerName: "Updated",
      field: "updatedAt",
      width: 120,
      wrapText: true,
      autoHeight: true,
      cellClass: "cell-center",
      headerClass: "hdr-center",
    },
  ];

  function getFilteredTableRows(keyword) {
    const q = keyword.trim().toLowerCase();
    if (!q) return tableRows;
    return tableRows.filter((row) => row.name.toLowerCase().includes(q));
  }

  function updateTableTotal(count) {
    const el = document.getElementById("data-table-total");
    if (el) el.textContent = String(count);
  }

  function initDataTableGrid() {
    if (typeof agGrid === "undefined") return;
    const el = document.getElementById("data-table-grid");
    if (!el || window.dataTableGridApi) return;

    const searchInput = document.getElementById("data-table-search");
    let filteredRows = getFilteredTableRows(searchInput ? searchInput.value : "");
    updateTableTotal(filteredRows.length);

    window.dataTableGridApi = agGrid.createGrid(el, {
      theme: "legacy",
      rowData: filteredRows,
      getRowId: (params) => String(params.data?.id ?? ""),
      columnDefs: tableColumnDefs,
      defaultColDef: tableDefaultColDef,
      pagination: true,
      paginationPageSize: 10,
      paginationPageSizeSelector: [10, 15, 30, 50],
      animateRows: false,
      headerHeight: 48,
      suppressRowTransform: true,
      suppressCellFocus: true,
      suppressMovableColumns: true,
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        filteredRows = getFilteredTableRows(searchInput.value);
        updateTableTotal(filteredRows.length);
        window.dataTableGridApi.setGridOption("rowData", filteredRows);
      });
    }
  }

  function initCharts() {
    if (window.lalaChartsReady || typeof Chart === "undefined") return;
    window.lalaChartsReady = true;

    const c1 = cssVar("--lala-chart-1") || "#2b3695";
    const c2 = cssVar("--lala-chart-2") || "#57a4e8";
    const c3 = cssVar("--lala-chart-3") || "#232323";
    const c4 = cssVar("--lala-chart-4") || "#c6e7cc";
    const c5 = cssVar("--lala-chart-5") || "#faae68";

    const barEl = document.getElementById("chart-bar");
    if (barEl) {
      new Chart(barEl, {
        type: "bar",
        data: {
          labels: ["Category A", "Category B", "Category C", "Category D", "Category E"],
          datasets: [
            { label: "Series A", data: [5.5, 2.7, 4.2, 2.9, 5.7], backgroundColor: c1, borderRadius: 2, barPercentage: 0.55, categoryPercentage: 0.62 },
            { label: "Series B", data: [4.2, 4.1, 1.8, 1.4, 5.7], backgroundColor: c2, borderRadius: 2, barPercentage: 0.55, categoryPercentage: 0.62 },
            { label: "Series C", data: [3.6, 1.7, 1.1, 2.0, 1.9], backgroundColor: c3, borderRadius: 2, barPercentage: 0.55, categoryPercentage: 0.62 },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { ...chartScale, y: { ...chartScale.y, max: 6, ticks: { ...chartScale.y.ticks, stepSize: 2 } } },
        },
      });
    }

    const stackedEl = document.getElementById("chart-stacked");
    if (stackedEl) {
      new Chart(stackedEl, {
        type: "bar",
        data: {
          labels: ["Planning", "Build", "Review", "Launch"],
          datasets: [
            { label: "Segment A", data: [4, 3, 3, 5], backgroundColor: c1, stack: "s" },
            { label: "Segment B", data: [2, 4, 1, 2], backgroundColor: c2, stack: "s" },
            { label: "Segment C", data: [2, 2, 3, 5], backgroundColor: c4, stack: "s" },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            ...chartScale,
            x: { ...chartScale.x, stacked: true },
            y: { ...chartScale.y, stacked: true, max: 14, ticks: { ...chartScale.y.ticks, stepSize: 2 } },
          },
        },
      });
    }

    const lineEl = document.getElementById("chart-line");
    if (lineEl) {
      new Chart(lineEl, {
        type: "line",
        data: {
          labels: ["24'-4", "25'-1", "25'-2", "25'-3"],
          datasets: [
            { label: "Series A", data: [11, 10.2, 7, 11.1], borderColor: c1, backgroundColor: c1, borderWidth: 2, pointRadius: 0, tension: 0.3 },
            { label: "Series B", data: [9.5, 9.2, 7.1, 8.7], borderColor: c2, backgroundColor: c2, borderWidth: 2, pointRadius: 0, tension: 0.3 },
            { label: "Series C", data: [3.8, 6, 4.4, 4.8], borderColor: c4, backgroundColor: c4, borderWidth: 2, pointRadius: 0, tension: 0.3 },
            { label: "Series D", data: [7.2, 6.1, 6.4, 6], borderColor: c5, backgroundColor: c5, borderWidth: 2, pointRadius: 0, tension: 0.3 },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { ...chartScale, y: { ...chartScale.y, max: 15, ticks: { ...chartScale.y.ticks, stepSize: 5 } } },
        },
      });
    }

    const donutOptions = {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "66%",
      spacing: 1,
      plugins: { legend: { display: false }, tooltip: { enabled: true } },
      borderWidth: 2,
      borderColor: "#ffffff",
    };

    const pieResultEl = document.getElementById("chart-pie-result");
    if (pieResultEl) {
      new Chart(pieResultEl, {
        type: "doughnut",
        data: {
          labels: ["Active", "Pending", "Closed"],
          datasets: [{
            data: [3, 3, 2],
            backgroundColor: [
              cssVar("--lala-pie-result-1") || "#2b3695",
              cssVar("--lala-pie-result-2") || "#6976eb",
              cssVar("--lala-pie-result-3") || "#adb4f3",
            ],
          }],
        },
        options: donutOptions,
      });
    }

    const pieProgressEl = document.getElementById("chart-pie-progress");
    if (pieProgressEl) {
      new Chart(pieProgressEl, {
        type: "doughnut",
        data: {
          labels: ["Completed", "In progress"],
          datasets: [{
            data: [5, 1],
            backgroundColor: [
              cssVar("--lala-pie-progress-1") || "#f68d2b",
              cssVar("--lala-pie-progress-2") || "#ffd200",
            ],
          }],
        },
        options: donutOptions,
      });
    }

    const pieArticleEl = document.getElementById("chart-pie-article");
    if (pieArticleEl) {
      new Chart(pieArticleEl, {
        type: "doughnut",
        data: {
          labels: ["Used", "Remaining"],
          datasets: [{
            data: [5, 1],
            backgroundColor: [
              cssVar("--lala-pie-article-1") || "#9f9059",
              cssVar("--lala-pie-article-2") || "#e9d389",
            ],
          }],
        },
        options: donutOptions,
      });
    }
  }

  function showSection(id) {
    navItems.forEach((item) => item.classList.toggle("is-active", item.dataset.section === id));
    sections.forEach((section) => section.classList.toggle("is-active", section.dataset.section === id));

    const main = document.querySelector(".lala-catalog-main");
    if (main) main.scrollTop = 0;

    if (id === "data-table") {
      initDataTableGrid();
    }

    if (id === "bar-chart" || id === "stacked-bar-chart" || id === "line-chart" || id === "pie-chart") {
      initCharts();
    }
  }

  navItems.forEach((item) => {
    item.addEventListener("click", () => showSection(item.dataset.section));
  });

  document.querySelectorAll("[data-tabs-line]").forEach((bar) => {
    bar.querySelectorAll(".lala-tabs-line__tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        bar.querySelectorAll(".lala-tabs-line__tab").forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        const panel = bar.parentElement.querySelector(".lala-tabs-panel");
        if (panel) panel.textContent = tab.textContent + " panel content";
      });
    });
  });

  document.querySelectorAll("[data-tabs-segment]").forEach((track) => {
    track.querySelectorAll(".lala-tabs-segment__btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        track.querySelectorAll(".lala-tabs-segment__btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });
  });

  showSection("tokens");
  initDataTableGrid();
})();
