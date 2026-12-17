import { useState } from "react";
import { DEPARTMENTS, INITIAL_EMPLOYEES } from "./data/employees";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import "./App.css";

function App() {
    const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
    const [searchQuery, setSearchQuery] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("All");
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);

    const normalizedSearch = searchQuery.trim().toLowerCase();

    const filteredEmployees = employees.filter((employee) => {
        const matchesDepartment =
            departmentFilter === "All" || employee.department === departmentFilter;

        if (!matchesDepartment) {
            return false;
        }

        if (!normalizedSearch) {
            return true;
        }

        return (
            employee.name.toLowerCase().includes(normalizedSearch) ||
            employee.id.toLowerCase().includes(normalizedSearch) ||
            employee.department.toLowerCase().includes(normalizedSearch) ||
            employee.phone.toLowerCase().includes(normalizedSearch) ||
            employee.localAddress.toLowerCase().includes(normalizedSearch) ||
            employee.permanentAddress.toLowerCase().includes(normalizedSearch)
        );
    });

    function getDepartmentCount(dept) {
        if (dept === "All") {
            return employees.length;
        }
        return employees.filter((emp) => emp.department === dept).length;
    }

    function handleOpenAddForm() {
        setEditingEmployee(null);
        setConfirmDeleteId(null);
        setIsFormOpen(true);
    }

    function handleOpenEditForm(employee) {
        setEditingEmployee(employee);
        setConfirmDeleteId(null);
        setIsFormOpen(true);
    }

    function handleCloseForm() {
        setIsFormOpen(false);
        setEditingEmployee(null);
    }

    function handleSaveEmployee(employeeData) {
        if (editingEmployee) {
            setEmployees((prev) =>
                prev.map((emp) => (emp.id === editingEmployee.id ? employeeData : emp))
            );
        } else {
            setEmployees((prev) => [employeeData, ...prev]);
        }

        setIsFormOpen(false);
        setEditingEmployee(null);
    }

    function handleRequestDelete(employeeId) {
        setConfirmDeleteId(employeeId);
    }

    function handleConfirmDelete(employeeId) {
        setEmployees((prev) => prev.filter((emp) => emp.id !== employeeId));
        setConfirmDeleteId(null);

        if (editingEmployee && editingEmployee.id === employeeId) {
            setIsFormOpen(false);
            setEditingEmployee(null);
        }
    }

    function handleCancelDelete() {
        setConfirmDeleteId(null);
    }

    function handleResetFilters() {
        setSearchQuery("");
        setDepartmentFilter("All");
    }

    const hasActiveFilter = normalizedSearch !== "" || departmentFilter !== "All";
    const existingIds = employees.map((emp) => emp.id);

    return (
        <div className="page-shell">
            <header className="topbar">
                <div className="topbar-title">
                    <h1>Greenfield Farm Staff Directory</h1>
                    <p className="subtitle">
                        Personnel registry across crop, dairy, irrigation, storage, and office units
                    </p>
                </div>

                <div className="topbar-actions">
                    <div className="count-summary">
                        <span className="count-number">{employees.length}</span>
                        <span className="count-label">Total Staff</span>
                    </div>
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleOpenAddForm}
                    >
                        + Add Employee
                    </button>
                </div>
            </header>

            {isFormOpen && (
                <EmployeeForm
                    key={editingEmployee ? editingEmployee.id : "new-employee"}
                    departments={DEPARTMENTS}
                    existingIds={existingIds}
                    initialData={editingEmployee}
                    onSave={handleSaveEmployee}
                    onCancel={handleCloseForm}
                />
            )}

            <section className="directory-section">
                <div className="toolbar">
                    <div className="search-box">
                        <label htmlFor="employee-search" className="sr-only">
                            Search employee
                        </label>
                        <input
                            id="employee-search"
                            type="search"
                            placeholder="Search by name, ID, phone, or address..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="filter-box">
                        <label htmlFor="department-select">Department:</label>
                        <select
                            id="department-select"
                            value={departmentFilter}
                            onChange={(e) => setDepartmentFilter(e.target.value)}
                        >
                            <option value="All">All Departments ({employees.length})</option>
                            {DEPARTMENTS.map((dept) => (
                                <option key={dept} value={dept}>
                                    {dept} ({getDepartmentCount(dept)})
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="department-strip" role="tablist" aria-label="Filter by department">
                    {["All", ...DEPARTMENTS].map((dept) => {
                        const active = departmentFilter === dept;
                        return (
                            <button
                                key={dept}
                                type="button"
                                className={active ? "dept-pill active" : "dept-pill"}
                                onClick={() => setDepartmentFilter(dept)}
                            >
                                <span>{dept}</span>
                                <span className="pill-count">{getDepartmentCount(dept)}</span>
                            </button>
                        );
                    })}
                </div>

                <div className="results-bar">
                    <span>
                        Showing <strong>{filteredEmployees.length}</strong> of{" "}
                        <strong>{employees.length}</strong> employees
                        {departmentFilter !== "All" ? ` in ${departmentFilter}` : ""}
                    </span>
                    {hasActiveFilter && (
                        <button
                            type="button"
                            className="btn btn-text"
                            onClick={handleResetFilters}
                        >
                            Clear filters
                        </button>
                    )}
                </div>

                <EmployeeTable
                    employees={filteredEmployees}
                    editingId={editingEmployee ? editingEmployee.id : null}
                    confirmDeleteId={confirmDeleteId}
                    hasActiveFilter={hasActiveFilter}
                    onEdit={handleOpenEditForm}
                    onRequestDelete={handleRequestDelete}
                    onConfirmDelete={handleConfirmDelete}
                    onCancelDelete={handleCancelDelete}
                    onResetFilters={handleResetFilters}
                />
            </section>
        </div>
    );
}

export default App;
