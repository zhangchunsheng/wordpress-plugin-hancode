<?php
/**
 * Load the remaining Lite-specific admin files.
 *
 * @package Hancode
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( is_admin() || ( defined( 'DOING_CRON' ) && DOING_CRON ) ) {
	require_once HANCODE_PLUGIN_PATH . 'includes/lite/admin/admin-scripts.php';
	require_once HANCODE_PLUGIN_PATH . 'includes/lite/admin/notices.php';
	require_once HANCODE_PLUGIN_PATH . 'includes/lite/admin/class-hancode-admin-page-loader-lite.php';
	require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-usage-tracking.php';
	require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-usage-tracking-purpose.php';
	require_once HANCODE_PLUGIN_PATH . 'includes/lite/admin/class-hancode-usage-tracking-lite.php';
	require_once HANCODE_PLUGIN_PATH . 'includes/lite/class-hancode-smart-tags-lite.php';
}
