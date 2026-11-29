<?php
// resources/views/customer/settings.php
function e($value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

$name     = $_SESSION['customer_name'] ?? 'Customer';
$initial  = strtoupper(substr($name, 0, 1));

// Optional: pass $profile from the controller. Defaults are used if it is missing.
$profile  = $profile ?? [];
$skin     = $profile['skin_type'] ?? '';
$concerns = $profile['concerns'] ?? [];
$notify   = $profile['notify'] ?? ['order_updates' => 1, 'restock' => 1];
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Settings · Customer</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        /* Base, sidebar and top bar come from customer/sidebar.php */

        /* ========== Cards ========== */
        .settings-card { background: #fff; border-radius: 16px; padding: 32px; width: 100%; box-shadow: 0 4px 12px rgba(0,0,0,.05); border: 1px solid #f0f2f9; }

        .settings-header { display: flex; align-items: center; gap: 12px; margin-bottom: 24px; padding-bottom: 16px; border-bottom: 2px solid #f4f6fb; }

        .settings-header h3 { font-size: 20px; color: #1e1e2f; }

        .settings-header i { font-size: 24px; color: #8200DC; }

        .card-note { font-size: 14px; color: #64748b; margin: -8px 0 22px; }

        .form-group { margin-bottom: 18px; position: relative; }

        .form-group label,
        .group-title { display: block; font-size: 13px; font-weight: 600; color: #3d4a5e; margin-bottom: 8px; }

        .group-title .hint,
        .form-group label .hint { font-weight: 400; color: #7b8499; }

        .form-group input[type=text],
        .form-group input[type=password] { width: 100%; padding: 12px 16px; border: 2px solid #e2e8f0; border-radius: 10px; font-size: 14px; background: #f8fafc; outline: none; transition: .2s; }

        .form-group input:focus { border-color: #8200DC; background: #fff; box-shadow: 0 0 0 4px rgba(130,0,220,.1); }

        /* Skin chips */
        .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 22px; }

        .chip { position: relative; }

        .chip input { position: absolute; opacity: 0; pointer-events: none; }

        .chip span { display: inline-block; padding: 9px 16px; border: 2px solid #e2e8f0; border-radius: 99px; font-size: 14px; font-weight: 500; color: #3d4a5e; background: #f8fafc; cursor: pointer; transition: .2s; }

        .chip span:hover { border-color: #8200DC; }

        .chip input:checked + span { background: #8200DC; border-color: #8200DC; color: #fff; }

        .chip input:focus-visible + span { box-shadow: 0 0 0 4px rgba(130,0,220,.25); }

        /* Notification rows */
        .row { display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 14px 0; border-top: 1px solid #f0f2f9; }

        .row:first-of-type { border-top: 0; padding-top: 0; }

        .row b { display: block; font-size: 15px; color: #1e1e2f; }

        .row small { font-size: 13px; color: #7b8499; }

        .sw { position: relative; width: 46px; height: 26px; flex-shrink: 0; }

        .sw input { position: absolute; inset: 0; opacity: 0; cursor: pointer; z-index: 1; }

        .sw i { position: absolute; inset: 0; background: #d5dbe6; border-radius: 99px; transition: .2s; }

        .sw i::after { content: ""; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; background: #fff; border-radius: 50%; transition: .2s; }

        .sw input:checked + i { background: #8200DC; }

        .sw input:checked + i::after { transform: translateX(20px); }

        .sw input:focus-visible + i { box-shadow: 0 0 0 4px rgba(130,0,220,.25); }

        /* Buttons */
        .btn-save { padding: 12px 24px; border: none; border-radius: 10px; font-weight: 600; font-size: 14px; cursor: pointer; transition: .2s; background: #8200DC; color: #fff; }

        .btn-save:hover { background: #6a01b6; transform: translateY(-2px); }

        /* Two cards side by side */
        .cards-row { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; width: 100%; max-width: 1100px; margin: 0 auto; align-items: start; }

        @media (max-width: 1180px) {
            .cards-row { grid-template-columns: 1fr; max-width: 700px; }
        }

        /* Alerts: pop-up message, top right */
        .alert { position: fixed; top: 96px; right: 32px; z-index: 100; max-width: 380px; padding: 14px 18px; border-radius: 12px; font-size: 14px; font-weight: 600; box-shadow: 0 10px 30px rgba(30,30,47,.18); animation: alertIn .3s ease; transition: opacity .4s, transform .4s; }

        .alert.hide { opacity: 0; transform: translateY(-10px); }

        .alert-success { background: #d1fae5; color: #0f8a62; border: 1px solid #a7ecd0; }

        .alert-error { background: #fee2e2; color: #dc2626; border: 1px solid #fbc2c2; }

        @keyframes alertIn {
            from { opacity: 0; transform: translateY(-12px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @media (prefers-reduced-motion: reduce) {
            .alert { animation: none; transition: none; }
        }

        :focus-visible { outline: 3px solid rgba(130,0,220,.5); outline-offset: 2px; }

        @media (max-width: 860px) {
            .settings-card { padding: 22px; }
        }
    </style>
</head>

<body>

    <!-- SIDEBAR (shared file: resources/views/customer/sidebar.php) -->
    <?php $active = 'settings'; require __DIR__ . '/sidebar.php'; ?>

    <!-- MAIN CONTENT -->
    <main class="main-content">

        <div class="top-bar">
            <div class="page-title">Skin &amp; Preferences <span>/ Settings</span></div>

            <div class="user-profile">
                <div class="avatar"><?= e($initial) ?></div>
                <div class="user-name"><?= e($name) ?></div>
            </div>
        </div>

        <div class="content-area">

            <?php if (!empty($_SESSION['success'])): ?>
                <div class="alert alert-success"><i class="fas fa-check-circle"></i> <?= e($_SESSION['success']) ?></div>
                <?php unset($_SESSION['success']); ?>
            <?php endif; ?>

            <?php if (!empty($_SESSION['error'])): ?>
                <div class="alert alert-error"><i class="fas fa-exclamation-circle"></i> <?= e($_SESSION['error']) ?></div>
                <?php unset($_SESSION['error']); ?>
            <?php endif; ?>

            <div class="cards-row">

                <!-- Skin profile -->
                <div class="settings-card">
                    <div class="settings-header">
                        <i class="fas fa-spa"></i>
                        <h3>Skin Profile</h3>
                    </div>
                    <p class="card-note">We use this to suggest products that suit your skin.</p>

                    <form action="<?= BASE_URL ?>/customer/settings/update" method="POST" id="skinForm">
                        <input type="hidden" name="action" value="update_skin">

                        <div class="group-title">Skin type</div>
                        <div class="chips">
                            <?php foreach (['dry' => 'Dry', 'oily' => 'Oily', 'combination' => 'Combination', 'normal' => 'Normal', 'sensitive' => 'Sensitive'] as $v => $l): ?>
                                <label class="chip"><input type="radio" name="skin_type" value="<?= $v ?>" <?= $skin === $v ? 'checked' : '' ?>><span><?= $l ?></span></label>
                            <?php endforeach; ?>
                        </div>

                        <div class="group-title">What would you like to improve? <span class="hint">(pick any)</span></div>
                        <div class="chips">
                            <?php foreach (['acne' => 'Acne', 'dark-spots' => 'Dark spots', 'dryness' => 'Dryness', 'fine-lines' => 'Fine lines', 'redness' => 'Redness', 'dullness' => 'Dullness', 'pores' => 'Large pores'] as $v => $l): ?>
                                <label class="chip"><input type="checkbox" name="concerns[]" value="<?= $v ?>" <?= in_array($v, $concerns) ? 'checked' : '' ?>><span><?= $l ?></span></label>
                            <?php endforeach; ?>
                        </div>

                        <div class="form-group">
                            <label for="allergies">Ingredients to avoid <span class="hint">(optional)</span></label>
                            <input type="text" id="allergies" name="allergies" placeholder="e.g. fragrance, retinol" value="<?= e($profile['allergies'] ?? '') ?>">
                        </div>

                        <button type="submit" class="btn-save"><i class="fas fa-check"></i> Save Skin Profile</button>
                    </form>
                </div>

                <!-- Notifications -->
                <div class="settings-card">
                    <div class="settings-header">
                        <i class="fas fa-bell"></i>
                        <h3>Notifications</h3>
                    </div>

                    <form action="<?= BASE_URL ?>/customer/settings/update" method="POST" id="notifyForm">
                        <input type="hidden" name="action" value="update_notifications">
                        <?php
                        $opts = [
                            ['order_updates', 'Order updates', 'Confirmation, shipping and delivery.'],
                            ['restock', 'Wishlist back in stock', 'When a product you saved is available again.'],
                            ['offers', 'Offers and new arrivals', 'Occasional discounts and launches.'],
                            ['routine', 'Routine reminders', 'A nudge to reorder before you run out.'],
                        ];
                        foreach ($opts as [$optKey, $optTitle, $optDesc]): ?>
                            <div class="row">
                                <div><b><?= $optTitle ?></b><small><?= $optDesc ?></small></div>
                                <label class="sw">
                                    <input type="checkbox" name="<?= $optKey ?>" value="1" <?= !empty($notify[$optKey]) ? 'checked' : '' ?> aria-label="<?= $optTitle ?>">
                                    <i></i>
                                </label>
                            </div>
                        <?php endforeach; ?>
                        <div style="margin-top:20px;">
                            <button type="submit" class="btn-save"><i class="fas fa-check"></i> Save Notifications</button>
                        </div>
                    </form>
                </div>

            </div><!-- /cards-row -->

        </div>
    </main>

    <script>
        // Show a pop-up message
        function showAlert(text, type) {
            var d = document.createElement('div');
            d.className = 'alert alert-' + type;
            d.setAttribute('role', type === 'error' ? 'alert' : 'status');
            d.innerHTML = '<i class="fas fa-' + (type === 'error' ? 'exclamation-circle' : 'check-circle') + '"></i> ';
            d.appendChild(document.createTextNode(text));
            document.body.appendChild(d);
            autoHide(d);
        }

        // Fade a message out after 4 seconds (click it to close sooner)
        function autoHide(el) {
            var t = setTimeout(close, 4000);
            el.style.cursor = 'pointer';
            el.addEventListener('click', close);
            function close() {
                clearTimeout(t);
                el.classList.add('hide');
                setTimeout(function () { el.remove(); }, 400);
            }
        }

        // Messages sent from PHP (after saving)
        document.querySelectorAll('.alert').forEach(autoHide);

        // Skin profile: check before saving
        var skinForm = document.getElementById('skinForm');
        skinForm.addEventListener('submit', function (e) {
            var hasType     = skinForm.querySelector('input[name="skin_type"]:checked');
            var hasConcerns = skinForm.querySelector('input[name="concerns[]"]:checked');
            var hasAvoid    = skinForm.querySelector('input[name="allergies"]').value.trim() !== '';

            // Nothing selected -> stop and tell the customer to choose
            if (!hasType && !hasConcerns && !hasAvoid) {
                e.preventDefault();
                showAlert("You haven't selected anything yet. Please choose your skin type, what to improve, or ingredients to avoid, then save again.", 'error');
                return;
            }

            // Something selected -> send the form, show the success message after the page reloads
            try {
                sessionStorage.setItem('skinSaved', String(Date.now()));
            } catch (err) { }
        });

        // After reload: show "saved" (unless the server already sent its own message)
        try {
            var savedAt = sessionStorage.getItem('skinSaved');
            sessionStorage.removeItem('skinSaved');
            if (savedAt && Date.now() - Number(savedAt) < 10000 && !document.querySelector('.alert')) {
                showAlert('Your skin profile has been saved.', 'success');
            }
        } catch (err) { }

        // Notifications: check before saving
        var notifyForm = document.getElementById('notifyForm');
        notifyForm.addEventListener('submit', function (e) {
            if (!notifyForm.querySelector('input[type="checkbox"]:checked')) {
                e.preventDefault();
                showAlert("You haven't turned on any notifications. Please turn on at least one, then save again.", 'error');
                return;
            }
            try {
                sessionStorage.setItem('notifySaved', String(Date.now()));
            } catch (err) { }
        });

        // After reload: show "saved" (unless the server already sent its own message)
        try {
            var nAt = sessionStorage.getItem('notifySaved');
            sessionStorage.removeItem('notifySaved');
            if (nAt && Date.now() - Number(nAt) < 10000 && !document.querySelector('.alert')) {
                showAlert('Your notification settings have been saved.', 'success');
            }
        } catch (err) { }
    </script>
</body>

</html>


