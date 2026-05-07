const order = { status: "pending" };

let result;

if (order.status === "pending") {
    result = "Processing";
} else if (order.status === "shipped") {
    result = "Shipped";
} else if (order.status === "delivered") {
    result = "Delivered";
} else {
    result = "Unknown status";
}

console.log(result);
