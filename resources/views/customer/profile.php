<?php
// resources/views/customer/profile.php

$user      = $user ?? [];
$name      = $user['name'] ?? ($_SESSION['customer_name'] ?? 'Customer');
$email     = $user['email'] ?? '';
$phone     = $user['phone'] ?? '';
$address   = $user['address'] ?? '';
$avatar    = $user['avatar'] ?? null;
$initial   = strtoupper(substr($name, 0, 1));

$avatarUrl = $avatar ? BASE_URL . '/uploads/avatars/' . rawurlencode(basename($avatar)) : '';
?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Profile · Customer</title>

    <link rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">

    <style>
        /* Base, sidebar and top bar come from customer/sidebar.php */

        .inner { max-width: 786px; margin: 0 auto; display: flex; flex-direction: column; gap: 28px; }

        /* CARDS */
        .card { background: #fff; border: 1px solid #f0f2f9; border-radius: 18px; padding: 36px; box-shadow: 0 4px 12px rgba(0,0,0,.04); }

        .card h3 { font-size: 20px; color: #1e1e2f; margin-bottom: 20px; display: flex; align-items: center; gap: 10px; }

        .card h3 i { color: #8200DC; font-size: 18px; }

        /* PROFILE HEADER + PHOTO */
        .profile-head { display: flex; align-items: center; gap: 24px; padding-bottom: 28px; margin-bottom: 28px; border-bottom: 1px solid #eef1f7; flex-wrap: wrap; }

        .photo-wrap { position: relative; width: 90px; height: 90px; flex-shrink: 0; }

        .photo { width: 90px; height: 90px; border-radius: 50%; background: #8200DC; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 36px; font-weight: 700; overflow: hidden; }

        .photo img { width: 100%; height: 100%; object-fit: cover; display: block; }

        .photo-btn { position: absolute; right: -2px; bottom: -2px; width: 32px; height: 32px; border-radius: 50%; background: #fff; color: #8200DC; border: 2px solid #8200DC; display: grid; place-items: center; font-size: 13px; cursor: pointer; transition: .2s; }

        .photo-btn:hover { background: #8200DC; color: #fff; }

        .profile-head h2 { font-size: 24px; color: #1e1e2f; }

        .profile-head p { font-size: 14px; color: #7b8499; margin-top: 4px; }

        .photo-actions { margin-top: 10px; display: flex; flex-wrap: wrap; gap: 14px; align-items: center; font-size: 13px; color: #7b8499; }

        .btn-remove-photo { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; background: #fee2e2; color: #dc2626; border: none; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer; transition: .2s; }

        .btn-remove-photo:hover { background: #fecaca; }

        #avatar { display: none; }

        /* FORM */
        .form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }

        .form-group { display: flex; flex-direction: column; gap: 8px; }

        .form-group.full { grid-column: 1 / -1; }

        .form-group label { font-size: 14px; font-weight: 600; color: #3d4a5e; }

        .form-group input,
        .form-group textarea { width: 100%; padding: 13px 18px; border: 1px solid #e2e8f0; border-radius: 12px; font-size: 14px; color: #1e1e2f; background: #f9faff; outline: none; transition: .2s; }

        .form-group input:focus,
        .form-group textarea:focus { border-color: #8200DC; background: #fff; box-shadow: 0 0 0 3px rgba(130,0,220,.1); }

        .form-group input[readonly] { background: #eef1f7; color: #7b8499; cursor: not-allowed; }

        .form-group textarea { min-height: 90px; resize: vertical; line-height: 1.6; }

        .btn-save { margin-top: 24px; background: #8200DC; color: #fff; border: none; padding: 13px 22px; border-radius: 10px; font-size: 14px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 10px; transition: .2s; }

        .btn-save:hover { background: #6c00b8; transform: translateY(-1px); }

        /* ALERT */
        .alert { position: fixed; top: 96px; right: 32px; z-index: 100; max-width: 380px; padding: 14px 18px; border-radius: 12px; font-size: 14px; font-weight: 600; box-shadow: 0 10px 30px rgba(30,30,47,.18); animation: alertIn .3s ease; transition: opacity .4s, transform .4s; cursor: pointer; }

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

        @media (max-width: 600px) {
            .card { padding: 22px; }
            .form-grid { grid-template-columns: 1fr; }
            .page-title { font-size: 18px; }
            .page-title span { font-size: 12px; }
        }
    </style>
</head>

<body>

    <!-- SIDEBAR (shared file: resources/views/customer/sidebar.php) -->
    <?php
    $active           = 'profile';
    $sidebarName      = $name;       // show the profile name in the sidebar
    $sidebarAvatarUrl = $avatarUrl;  // show the profile photo in the sidebar
    require __DIR__ . '/sidebar.php';

    if (!function_exists('e')) {
        function e($value): string {
            return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
        }
    }
    ?>

    <!-- MAIN CONTENT -->
    <main class="main-content">

        <div class="top-bar">
            <div class="page-title">
                My Account
                <span>/ Profile Settings</span>
            </div>

            <div class="user-profile">
                <div class="avatar">
                    <?php if ($avatarUrl): ?>
                        <img src="<?= e($avatarUrl) ?>" alt="">
                    <?php else: ?>
                        <?= e($initial) ?>
                    <?php endif; ?>
                </div>
                <div class="user-name"><?= e($name) ?></div>
            </div>
        </div>

        <div class="content-area">

            <?php if (!empty($_SESSION['success'])): ?>
                <div class="alert alert-success" role="status">
                    <i class="fas fa-check-circle"></i>
                    <?= e($_SESSION['success']) ?>
                </div>
                <?php unset($_SESSION['success']); ?>
            <?php endif; ?>

            <?php if (!empty($_SESSION['error'])): ?>
                <div class="alert alert-error" role="alert">
                    <i class="fas fa-exclamation-circle"></i>
                    <?= e($_SESSION['error']) ?>
                </div>
                <?php unset($_SESSION['error']); ?>
            <?php endif; ?>

            <div class="inner">

                <!-- Remove-photo form (outside the main form on purpose) -->
                <form id="removeAvatarForm"
                      action="<?= BASE_URL ?>/customer/profile/remove-avatar"
                      method="POST" style="display:none;"></form>

                <!-- PROFILE FORM -->
                <div class="card">

                    <!-- enctype is REQUIRED for file upload -->
                    <form action="<?= BASE_URL ?>/customer/profile/update"
                          method="POST"
                          enctype="multipart/form-data">

                        <div class="profile-head">

                            <div class="photo-wrap">
                                <div class="photo" id="photoBox">
                                    <?php if ($avatarUrl): ?>
                                        <img src="<?= e($avatarUrl) ?>" alt="Profile photo" id="photoImg">
                                    <?php else: ?>
                                        <span id="photoInitial"><?= e($initial) ?></span>
                                    <?php endif; ?>
                                </div>

                                <label for="avatar" class="photo-btn" title="Change photo">
                                    <i class="fas fa-camera"></i>
                                </label>

                                <input type="file" id="avatar" name="avatar"
                                       accept="image/jpeg,image/png,image/webp">
                            </div>

                            <div>
                                <h2><?= e($name) ?></h2>
                                <p><i class="fas fa-envelope"></i> <?= e($email) ?></p>

                                <div class="photo-actions">
                                    <span>JPG, PNG or WEBP. Max 2 MB.</span>

                                    <?php if ($avatarUrl): ?>
                                        <button type="submit"
                                                form="removeAvatarForm"
                                                class="btn-remove-photo"
                                                onclick="return confirm('Remove your profile photo?');">
                                            <i class="fas fa-trash"></i> Remove photo
                                        </button>
                                    <?php endif; ?>
                                </div>
                            </div>

                        </div>

                        <div class="form-grid">

                            <div class="form-group">
                                <label for="name">Full Name</label>
                                <input type="text" id="name" name="name"
                                       value="<?= e($name) ?>" required maxlength="255">
                            </div>

                            <div class="form-group">
                                <label for="email">Email Address</label>
                                <input type="email" id="email" name="email"
                                       value="<?= e($email) ?>" required maxlength="255">
                            </div>

                            <div class="form-group">
                                <label for="phone">Phone Number</label>
                                <input type="text" id="phone" name="phone"
                                       value="<?= e($phone) ?>" maxlength="30">
                            </div>

                            <div class="form-group">
                                <label>Account Status</label>
                                <input type="text" value="Active" readonly>
                            </div>

                            <div class="form-group full">
                                <label for="address">Address</label>
                                <textarea id="address" name="address"><?= e($address) ?></textarea>
                            </div>

                        </div>

                        <button type="submit" class="btn-save">
                            <i class="fas fa-save"></i>
                            Save Changes
                        </button>

                    </form>

                </div>

                <!-- CHANGE PASSWORD -->
                <div class="card">

                    <h3><i class="fas fa-lock"></i> Change Password</h3>

                    <form action="<?= BASE_URL ?>/customer/profile/change-password" method="POST">

                        <div class="form-grid">

                            <div class="form-group full">
                                <label for="current_password">Current Password</label>
                                <input type="password" id="current_password" name="current_password"
                                       placeholder="Enter current password" required>
                            </div>

                            <div class="form-group">
                                <label for="new_password">New Password</label>
                                <input type="password" id="new_password" name="new_password"
                                       placeholder="At least 6 characters" minlength="6" required>
                            </div>

                            <div class="form-group">
                                <label for="confirm_password">Confirm New Password</label>
                                <input type="password" id="confirm_password" name="confirm_password"
                                       placeholder="Repeat new password" minlength="6" required>
                            </div>

                        </div>

                        <button type="submit" class="btn-save">
                            <i class="fas fa-key"></i>
                            Update Password
                        </button>

                    </form>

                </div>

            </div>

        </div>

    </main>

    <script>

        // Alert messages
        document.querySelectorAll('.alert').forEach(function(el) {

            var t = setTimeout(close, 4000);

            el.addEventListener('click', close);

            function close() {
                clearTimeout(t);
                el.classList.add('hide');
                setTimeout(function() { el.remove(); }, 400);
            }

        });

        // Live preview of the chosen photo
        var input = document.getElementById('avatar');
        var box = document.getElementById('photoBox');

        input.addEventListener('change', function() {

            var file = input.files[0];
            if (!file) return;

            if (file.size > 2 * 1024 * 1024) {
                alert('Photo is too large. Maximum size is 2 MB.');
                input.value = '';
                return;
            }

            var reader = new FileReader();

            reader.onload = function(e) {
                box.innerHTML = '<img src="' + e.target.result + '" alt="Preview">';
            };

            reader.readAsDataURL(file);
        });

    </script>

</body>
</html>


