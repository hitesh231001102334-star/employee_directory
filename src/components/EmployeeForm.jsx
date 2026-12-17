import { useState } from "react";

function EmployeeForm({ departments, existingIds, initialData, onSave, onCancel }) {
    const isEditing = Boolean(initialData);

    const [id, setId] = useState(initialData ? initialData.id : "");
    const [name, setName] = useState(initialData ? initialData.name : "");
    const [department, setDepartment] = useState(
        initialData ? initialData.department : departments[0]
    );
    const [gender, setGender] = useState(initialData ? initialData.gender : "Male");
    const [phone, setPhone] = useState(initialData ? initialData.phone : "");
    const [localAddress, setLocalAddress] = useState(
        initialData ? initialData.localAddress : ""
    );
    const [permanentAddress, setPermanentAddress] = useState(
        initialData ? initialData.permanentAddress : ""
    );
    const [sameAsLocal, setSameAsLocal] = useState(
        initialData
            ? initialData.localAddress.trim() !== "" &&
                initialData.localAddress === initialData.permanentAddress
            : false
    );
    const [errors, setErrors] = useState({});

    function clearError(field) {
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: "" }));
        }
    }

    function handleLocalAddressChange(event) {
        const value = event.target.value;
        setLocalAddress(value);
        clearError("localAddress");

        if (sameAsLocal) {
            setPermanentAddress(value);
            clearError("permanentAddress");
        }
    }

    function handleSameAsLocalChange(event) {
        const checked = event.target.checked;
        setSameAsLocal(checked);

        if (checked) {
            setPermanentAddress(localAddress);
            clearError("permanentAddress");
        }
    }

    function validate() {
        const nextErrors = {};
        const trimmedId = id.trim();
        const trimmedName = name.trim();
        const trimmedPhone = phone.trim();
        const trimmedLocal = localAddress.trim();
        const trimmedPermanent = permanentAddress.trim();

        if (!trimmedId) {
            nextErrors.id = "Employee ID is required.";
        } else {
            const duplicate = existingIds.some(
                (existingId) =>
                    existingId.toLowerCase() === trimmedId.toLowerCase() &&
                    (!isEditing || existingId.toLowerCase() !== initialData.id.toLowerCase())
            );
            if (duplicate) {
                nextErrors.id = "This Employee ID already exists.";
            }
        }

        if (!trimmedName) {
            nextErrors.name = "Full name is required.";
        }

        if (!department) {
            nextErrors.department = "Select a department.";
        }

        if (!trimmedPhone) {
            nextErrors.phone = "Phone number is required.";
        } else if (!/^[0-9+\-\s]{7,15}$/.test(trimmedPhone)) {
            nextErrors.phone = "Enter a valid phone number (7-15 digits).";
        }

        if (!trimmedLocal) {
            nextErrors.localAddress = "Local address is required.";
        }

        if (!trimmedPermanent) {
            nextErrors.permanentAddress = "Permanent address is required.";
        }

        return nextErrors;
    }

    function handleSubmit(event) {
        event.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        onSave({
            id: id.trim(),
            name: name.trim(),
            department,
            gender,
            phone: phone.trim(),
            localAddress: localAddress.trim(),
            permanentAddress: permanentAddress.trim()
        });
    }

    return (
        <section className="form-panel">
            <div className="form-panel-header">
                <h2>{isEditing ? "Edit Employee Record" : "Add New Employee"}</h2>
                <button type="button" className="btn btn-text" onClick={onCancel}>
                    Close
                </button>
            </div>

            <form onSubmit={handleSubmit} className="employee-form" noValidate>
                <div className="form-grid">
                    <div className="form-field">
                        <label htmlFor="emp-id">Employee ID</label>
                        <input
                            id="emp-id"
                            type="text"
                            placeholder="e.g. FRM-106"
                            value={id}
                            onChange={(e) => {
                                setId(e.target.value);
                                clearError("id");
                            }}
                        />
                        {errors.id && <span className="field-error">{errors.id}</span>}
                    </div>

                    <div className="form-field">
                        <label htmlFor="emp-name">Full Name</label>
                        <input
                            id="emp-name"
                            type="text"
                            placeholder="Enter employee name"
                            value={name}
                            onChange={(e) => {
                                setName(e.target.value);
                                clearError("name");
                            }}
                        />
                        {errors.name && <span className="field-error">{errors.name}</span>}
                    </div>

                    <div className="form-field">
                        <label htmlFor="emp-department">Department Name</label>
                        <select
                            id="emp-department"
                            value={department}
                            onChange={(e) => {
                                setDepartment(e.target.value);
                                clearError("department");
                            }}
                        >
                            {departments.map((dept) => (
                                <option key={dept} value={dept}>
                                    {dept}
                                </option>
                            ))}
                        </select>
                        {errors.department && (
                            <span className="field-error">{errors.department}</span>
                        )}
                    </div>

                    <div className="form-field">
                        <label htmlFor="emp-phone">Phone Number</label>
                        <input
                            id="emp-phone"
                            type="tel"
                            placeholder="e.g. 9825142310"
                            value={phone}
                            onChange={(e) => {
                                setPhone(e.target.value);
                                clearError("phone");
                            }}
                        />
                        {errors.phone && <span className="field-error">{errors.phone}</span>}
                    </div>

                    <div className="form-field form-field-full">
                        <span className="field-label">Gender</span>
                        <div className="radio-group">
                            {["Male", "Female", "Other"].map((option) => (
                                <label key={option} className="radio-option">
                                    <input
                                        type="radio"
                                        name="gender"
                                        value={option}
                                        checked={gender === option}
                                        onChange={(e) => setGender(e.target.value)}
                                    />
                                    <span>{option}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-field form-field-full">
                        <label htmlFor="emp-local-address">Local Address</label>
                        <textarea
                            id="emp-local-address"
                            rows="2"
                            placeholder="Current quarters or local residential address"
                            value={localAddress}
                            onChange={handleLocalAddressChange}
                        />
                        {errors.localAddress && (
                            <span className="field-error">{errors.localAddress}</span>
                        )}
                    </div>

                    <div className="form-field form-field-full">
                        <div className="address-label-row">
                            <label htmlFor="emp-permanent-address">Permanent Address</label>
                            <label className="checkbox-inline">
                                <input
                                    type="checkbox"
                                    checked={sameAsLocal}
                                    onChange={handleSameAsLocalChange}
                                />
                                <span>Same as local address</span>
                            </label>
                        </div>
                        <textarea
                            id="emp-permanent-address"
                            rows="2"
                            placeholder="Home town or permanent residential address"
                            value={permanentAddress}
                            disabled={sameAsLocal}
                            onChange={(e) => {
                                setPermanentAddress(e.target.value);
                                clearError("permanentAddress");
                            }}
                        />
                        {errors.permanentAddress && (
                            <span className="field-error">{errors.permanentAddress}</span>
                        )}
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" className="btn btn-secondary" onClick={onCancel}>
                        Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                        {isEditing ? "Save Changes" : "Add Employee"}
                    </button>
                </div>
            </form>
        </section>
    );
}

export default EmployeeForm;
