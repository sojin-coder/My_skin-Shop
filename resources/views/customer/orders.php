<?php
function e($value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

$name    = $_SESSION['customer_name'] ?? 'Customer';
$initial = strtoupper(substr($name, 0, 1));
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Orders · Customer</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        /* Base, sidebar and top bar come from customer/sidebar.php */

        .table-wrapper { background: #fff; border-radius: 16px; padding: 24px; box-shadow: 0 4px 12px rgba(0,0,0,.03); border: 1px solid #f0f2f9; }

        .table-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }

        .table-header h3 { font-size: 18px; color: #1e1e2f; display: flex; align-items: center; gap: 8px; }

        table { width: 100%; border-collapse: collapse; text-align: left; font-size: 14px; }

        th { background: #f9faff; color: #7b8499; padding: 14px 16px; border-bottom: 2px solid #eef1f7; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: .5px; }

        td { padding: 14px 16px; border-bottom: 1px solid #f4f6fb; color: #2d3648; vertical-align: middle; }

        tr:last-child td { border-bottom: none; }

        tr:hover td { background: #fafbff; }

        .badge { padding: 4px 12px; border-radius: 50px; font-size: 12px; font-weight: 600; text-transform: capitalize; display: inline-block; }
        .badge-pending   { background: #fef3c7; color: #d97706; }
        .badge-confirmed { background: #dbeafe; color: #2563eb; }
        .badge-shipping  { background: #ede9fe; color: #8b5cf6; }
        .badge-completed { background: #d1fae5; color: #10b981; }
        .badge-cancelled { background: #fee2e2; color: #ef4444; }
        .badge-unpaid    { background: #fee2e2; color: #ef4444; }
        .badge-paid      { background: #d1fae5; color: #10b981; }
        .badge-refunded  { background: #fef3c7; color: #d97706; }

        .btn-view { padding: 6px 12px; background: #f1f5f9; color: #3d4a5e; border-radius: 8px; font-size: 12px; font-weight: 600; transition: .2s; display: inline-flex; align-items: center; gap: 4px; }

        .btn-view:hover { background: #e2e8f0; }
    </style>
</head>

<body>

    <!-- SIDEBAR (shared file: resources/views/customer/sidebar.php) -->
    <?php $active = 'orders'; require __DIR__ . '/sidebar.php'; ?>

    <!-- MAIN CONTENT -->
    <main class="main-content">

        <div class="top-bar">
            <div class="page-title">My Orders <span>/ My Orders</span></div>

            <div class="user-profile">
                <div class="avatar"><?= e($initial) ?></div>
                <div class="user-name"><?= e($name) ?></div>
            </div>
        </div>

        <div class="content-area">
            <div class="table-wrapper">
                <div class="table-header">
                    <h3><i class="fas fa-shopping-bag" style="color:#8200DC;"></i> Order History</h3>
                </div>

                <div style="overflow-x:auto;">
                    <table>
                        <thead>
                            <tr>
                                <th>Order Number</th>
                                <th>Date</th>
                                <th>Total Amount</th>
                                <th>Status</th>
                                <th>Payment</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php if (empty($orders)): ?>
                                <tr>
                                    <td colspan="6" style="text-align:center;padding:40px;color:#94a3b8;">
                                        <i class="fas fa-box-open"
                                           style="font-size:32px;margin-bottom:12px;display:block;color:#cbd5e1;"></i>
                                        You haven't placed any orders yet.
                                    </td>
                                </tr>
                            <?php else: ?>
                                <?php foreach ($orders as $order): ?>
                                    <?php
                                    $status        = $order['status'] ?? 'pending';
                                    $payStatus     = $order['payment_status'] ?? 'unpaid';
                                    ?>
                                    <tr>
                                        <td style="font-weight:600;color:#8200DC;">#<?= e($order['order_number']) ?></td>
                                        <td style="color:#64748b;"><?= date('M d, Y', strtotime($order['created_at'])) ?></td>
                                        <td style="font-weight:600;">$<?= number_format((float) $order['final_amount'], 2) ?></td>
                                        <td><span class="badge badge-<?= e($status) ?>"><?= e($status) ?></span></td>
                                        <td><span class="badge badge-<?= e($payStatus) ?>"><?= e($payStatus) ?></span></td>
                                        <td>
                                            <a href="<?= BASE_URL ?>/customer/order-detail?id=<?= (int) $order['id'] ?>"
                                               class="btn-view">
                                                <i class="fas fa-eye"></i> View
                                            </a>
                                        </td>
                                    </tr>
                                <?php endforeach; ?>
                            <?php endif; ?>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

    </main>

</body>

</html>

