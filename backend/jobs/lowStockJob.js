const cron = require("node-cron");

const Inventory = require("../models/Inventory");
const { sendEmail } = require("../services/emailService");

const startLowStockJob = () => {
    const threshold = Number(
        process.env.LOW_STOCK_THRESHOLD || 20
    );

    // Runs every hour.
    cron.schedule("0 * * * *", async () => {
        try {
            const lowStockItems = await Inventory.find({
                stock: {
                    $lt: threshold,
                },
            }).sort({
                stock: 1,
            });

            if (lowStockItems.length === 0) {
                return;
            }

            const rows = lowStockItems
                .map(
                    (item) =>
                        `<tr>
                            <td>${item.name}</td>
                            <td>${item.category}</td>
                            <td>${item.stock}</td>
                        </tr>`
                )
                .join("");

            await sendEmail({
                to: process.env.ADMIN_EMAIL,
                subject: "Pizza Store - Low Stock Alert",
                html: `
                    <h2>Low Stock Alert</h2>

                    <p>
                        The following inventory items are below
                        the configured threshold of ${threshold}.
                    </p>

                    <table border="1" cellpadding="8">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Stock</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${rows}
                        </tbody>
                    </table>
                `,
            });

            console.log("Low-stock email sent");
        } catch (error) {
            console.error(
                "Low-stock job error:",
                error.message
            );
        }
    });

    console.log(
        `Low-stock job started. Threshold: ${threshold}`
    );
};

module.exports = startLowStockJob;