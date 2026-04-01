import { useEffect, useState } from "react";
import { getListings, claimItem } from "../services/community";

function Community() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const load = async () => {
            const res = await getListings();
            setItems(res.data);
        };
        load();
    }, []);

    return (
        <div>
            <h2>🌍 Nearby Food</h2>

            {items.length === 0 && <p>No listings yet</p>}

            {items.map((item) => (
                <div
                    key={item.id}
                    style={{
                        border: "1px solid gray",
                        margin: "10px",
                        padding: "10px",
                    }}
                >
                    <p><b>{item.item_name}</b></p>
                    <p>Expires: {item.expiry_date}</p>
                    <p>Status: {item.status}</p>

                    {item.status !== "claimed" && (
                        <button
                            onClick={async () => {
                                await claimItem(item.id);
                                window.location.reload();
                            }}
                        >
                            Claim
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}

export default Community;