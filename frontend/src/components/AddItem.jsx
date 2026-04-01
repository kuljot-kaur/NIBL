import { useState } from "react";
import { addGrocery } from "../services/fridge";

function AddItem() {
    const [name, setName] = useState("");
    const [expiry, setExpiry] = useState("");

    const handleSubmit = async () => {
        await addGrocery({
            name,
            expiry_date: expiry,
        });

        alert("Added!");
    };

    return (
        <div>
            <input
                placeholder="Item name"
                onChange={(e) => setName(e.target.value)}
            />
            <input
                type="date"
                onChange={(e) => setExpiry(e.target.value)}
            />

            <button
                onClick={async () => {
                    await addGrocery(); // your function
                    window.location.reload();
                }}
            >
                Add
            </button>
        </div>
    );
}
export default AddItem;