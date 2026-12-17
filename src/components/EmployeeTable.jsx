function EmployeeTable({
    employees,
    editingId,
    confirmDeleteId,
    hasActiveFilter,
    onEdit,
    onRequestDelete,
    onConfirmDelete,
    onCancelDelete,
    onResetFilters
}) {
    if (employees.length === 0) {
        return (
            <div className="empty-state">
                <p className="empty-state-title">No employee records found</p>
                <p className="empty-state-note">
                    {hasActiveFilter
                        ? "Try clearing the search query or choosing another department."
                        : "Use the Add Employee button above to register farm staff."}
                </p>
                {hasActiveFilter && (
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onResetFilters}
                    >
                        Reset Filters
                    </button>
                )}
            </div>
        );
    }

    return (
        <div className="table-wrap">
            <table className="directory-table">
                <thead>
                    <tr>
                        <th>Emp ID</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Gender</th>
                        <th>Phone Number</th>
                        <th>Local Address</th>
                        <th>Permanent Address</th>
                        <th className="actions-col">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee) => {
                        const isEditingRow = editingId === employee.id;
                        const isConfirmingDelete = confirmDeleteId === employee.id;

                        return (
                            <tr
                                key={employee.id}
                                className={isEditingRow ? "row-editing" : ""}
                            >
                                <td className="mono-cell">{employee.id}</td>
                                <td className="name-cell">{employee.name}</td>
                                <td>
                                    <span className="dept-tag">{employee.department}</span>
                                </td>
                                <td>{employee.gender}</td>
                                <td className="mono-cell">{employee.phone}</td>
                                <td className="address-cell">{employee.localAddress}</td>
                                <td className="address-cell">{employee.permanentAddress}</td>
                                <td className="actions-col">
                                    {isConfirmingDelete ? (
                                        <div className="inline-confirm">
                                            <button
                                                type="button"
                                                className="btn-inline btn-inline-danger"
                                                onClick={() => onConfirmDelete(employee.id)}
                                            >
                                                Confirm
                                            </button>
                                            <button
                                                type="button"
                                                className="btn-inline"
                                                onClick={onCancelDelete}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="row-actions">
                                            <button
                                                type="button"
                                                className="btn-inline"
                                                onClick={() => onEdit(employee)}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                className="btn-inline btn-inline-danger"
                                                onClick={() => onRequestDelete(employee.id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default EmployeeTable;
