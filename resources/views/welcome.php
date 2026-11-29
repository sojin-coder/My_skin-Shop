<?php
// resources/views/welcome.php  (My Dashboard)
$userName = $_SESSION['customer_name'] ?? 'Customer';
$initial  = function_exists('mb_substr')
    ? mb_strtoupper(mb_substr($userName, 0, 1, 'UTF-8'), 'UTF-8')
    : strtoupper(substr($userName, 0, 1));
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Main Dashboard · Menu</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        /* Base, sidebar and top bar come from customer/sidebar.php */

        .inner { display: flex; flex-direction: column; gap: 24px; }

        /* ========== STATS ========== */
        .stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }

        .stat-card { background: #fff; border-radius: 24px; padding: 22px 24px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 8px 20px -8px rgba(0,0,0,.06); border: 1px solid #f0f2f9; }

        a.stat-card { color: inherit; cursor: pointer; transition: transform .15s, box-shadow .15s; }

        a.stat-card:hover { transform: translateY(-3px); box-shadow: 0 12px 24px -8px rgba(130,0,220,.2); }

        .stat-left h3 { font-size: 14px; font-weight: 500; color: #7b8499; letter-spacing: .3px; margin-bottom: 8px; }

        .stat-number { font-size: 34px; font-weight: 700; color: #1e1e2f; line-height: 1.2; letter-spacing: -.5px; }

        .stat-icon { width: 56px; height: 56px; background: #f2f0ff; border-radius: 20px; display: flex; align-items: center; justify-content: center; color: #8200DC; font-size: 26px; }

        /* ========== TABLE ========== */
        .table-container { background: #fff; border-radius: 28px; padding: 8px; box-shadow: 0 8px 24px -12px rgba(0,0,0,.1); border: 1px solid #f0f2f9; display: flex; flex-direction: column; overflow: hidden; }

        .table-header { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; padding: 20px 24px 0; }

        .table-header h2 { font-size: 18px; font-weight: 600; color: #8200DC; display: flex; align-items: center; gap: 8px; }

        .table-header h2 i { color: #8200DC; font-size: 18px; }

        .table-responsive { width: 100%; overflow-x: auto; }

        .table-responsive::-webkit-scrollbar { height: 8px; }
        .table-responsive::-webkit-scrollbar-track { background: #f9faff; border-radius: 10px; }
        .table-responsive::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }

        .table-container table { width: 100%; min-width: 700px; border-collapse: separate; border-spacing: 0; font-size: 14px; margin-top: 10px; }

        .table-container thead th { background: #f9faff; color: #7b8499; text-align: left; padding: 16px 20px; font-weight: 600; font-size: 12px; text-transform: uppercase; letter-spacing: .5px; border-bottom: 1px solid #eef1f7; border-top: 1px solid #eef1f7; white-space: nowrap; }

        .table-container tbody td { padding: 16px 20px; border-bottom: 1px solid #f4f6fb; color: #2d3648; font-weight: 500; vertical-align: middle; }

        .table-container tbody tr:last-child td { border-bottom: none; }

        .table-container tbody tr:hover { background: #fafbff; }

        .btn-view { display: inline-block; padding: 6px 12px; color: #fff; background: #10b981; border-radius: 10px; font-size: 12px; font-weight: 500; transition: background .15s; text-align: center; }

        .btn-view:hover { background: #0d9b6c; }

        .badge { padding: 4px 10px; border-radius: 50px; font-size: 12px; font-weight: 600; display: inline-block; }
        .badge-pending    { background: #fef3c7; color: #b45309; }
        .badge-processing { background: #dbeafe; color: #2563eb; }
        .badge-shipped    { background: #e0e7ff; color: #4338ca; }
        .badge-delivered,
        .badge-completed  { background: #d1fae5; color: #0f8a62; }
        .badge-cancelled  { background: #fee2e2; color: #dc2626; }

        /* ========== SETTINGS PREVIEW ========== */
        .settings-preview { display: flex; justify-content: space-between; background: #fff; border-radius: 20px; padding: 18px 28px; border: 1px solid #f0f2f9; align-items: center; flex-wrap: wrap; gap: 12px; }

        .settings-preview span { font-weight: 500; color: #3d4a5e; font-size: 14px; display: flex; align-items: center; gap: 10px; }

        .settings-preview span i { color: #6c5ce7; }

        .settings-preview .right { display: flex; gap: 24px; flex-wrap: wrap; }

        .settings-preview .right span { font-weight: 400; color: #7b8499; }

        @media (max-width: 1100px) {
            .stats-row { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 600px) {
            .stats-row { grid-template-columns: 1fr; }
        }
    </style>
</head>

<body>

    <!-- SIDEBAR (shared file: resources/views/customer/sidebar.php) -->
    <?php $active = 'dashboard'; require __DIR__ . '/customer/sidebar.php'; ?>

    <!-- MAIN CONTENT -->
    <main class="main-content">

        <div class="top-bar">
            <div class="page-title">Main Dashboard <span>/ Overview</span></div>

            <div class="user-profile">
                <div class="avatar"><?= htmlspecialchars($initial) ?></div>
                <div class="user-name"><?= htmlspecialchars($userName) ?></div>
            </div>
        </div>

        <div class="content-area">
            <div class="inner">

                <!-- Stats cards (clickable) -->
                <div class="stats-row">

                    <a href="<?= BASE_URL ?>/customer/orders" class="stat-card">
                        <div class="stat-left">
                            <h3>Total Orders</h3>
                            <div class="stat-number"><?= $totalOrders ?? 0 ?></div>
                        </div>
                        <div class="stat-icon"><i class="fas fa-shopping-bag"></i></div>
                    </a>

                    <a href="<?= BASE_URL ?>/customer/wishlist" class="stat-card">
                        <div class="stat-left">
                            <h3>Wishlist Items</h3>
                            <div class="stat-number"><?= $wishlistCount ?? 0 ?></div>
                        </div>
                        <div class="stat-icon" style="background:#fee2e2;color:#ef4444;"><i class="fas fa-heart"></i></div>
                    </a>

                    <a href="<?= BASE_URL ?>/customer/feedbacks" class="stat-card">
                        <div class="stat-left">
                            <h3>My Feedbacks</h3>
                            <div class="stat-number"><?= $feedbackCount ?? 0 ?></div>
                        </div>
                        <div class="stat-icon" style="background:#fef3c7;color:#f59e0b;"><i class="fas fa-comments"></i></div>
                    </a>

                </div>

                <!-- Recent orders -->
                <div class="table-container">
                    <div class="table-header">
                        <h2><i class="fas fa-history"></i> Recent Orders</h2>
                        <a href="<?= BASE_URL ?>/customer/orders" style="color:#8200DC;font-weight:600;font-size:14px;">View All →</a>
                    </div>

                    <div class="table-responsive">
                        <table>
                            <thead>
                                <tr>
                                    <th>Order Number</th>
                                    <th>Date</th>
                                    <th>Total Amount</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php if (empty($recentOrders)): ?>
                                    <tr>
                                        <td colspan="5" style="text-align:center;padding:40px;color:#94a3b8;">
                                            <i class="fas fa-box-open" style="font-size:24px;margin-bottom:10px;display:block;color:#cbd5e1;"></i>
                                            You haven't placed any orders yet.
                                        </td>
                                    </tr>
                                <?php else: ?>
                                    <?php foreach ($recentOrders as $order): ?>
                                        <tr>
                                            <td><strong style="color:#8200DC;">#<?= htmlspecialchars($order['order_number']) ?></strong></td>
                                            <td style="color:#64748b;"><?= date('M d, Y', strtotime($order['created_at'])) ?></td>
                                            <td style="font-weight:600;">$<?= number_format((float) $order['final_amount'], 2) ?></td>
                                            <td>
                                                <?php $status = $order['status'] ?? 'pending'; ?>
                                                <span class="badge badge-<?= htmlspecialchars($status) ?>"><?= htmlspecialchars(ucfirst($status)) ?></span>
                                            </td>
                                            <td>
                                                <a href="<?= BASE_URL ?>/customer/order-detail?id=<?= (int) $order['id'] ?>" class="btn-view">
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

                <!-- Settings preview -->
                <div class="settings-preview">
                    <span><i class="fas fa-sliders-h"></i> Main Dashboard</span>
                    <div class="right">
                        <span>Date: <?= date('d/m/Y') ?></span>
                        <span><i class="fas fa-palette"></i> Theme: Light</span>
                        <span><i class="fas fa-language"></i> EN</span>
                        <span><i class="fas fa-globe"></i> Website online</span>
                    </div>
                </div>

            </div>
        </div>
    </main>

</body>

</html>

