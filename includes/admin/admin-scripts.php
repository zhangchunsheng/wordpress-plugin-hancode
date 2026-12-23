<?php
/**
 * Load scripts for the admin area.
 *
 * @package Hancode
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_enqueue_scripts', 'hancode_admin_scripts' );
add_filter( 'admin_body_class', 'hancode_admin_body_class' );

/**
 * Load admin scripts here.
 *
 * @return void
 */
function hancode_admin_scripts() {

	$current_screen = get_current_screen();

	if ( ! isset( $current_screen->id ) || false === strpos( $current_screen->id, 'hancode' ) ) {
		return;
	}

	$admin_asset_file = HANCODE_PLUGIN_PATH . 'build/admin.asset.php';

	if ( ! file_exists( $admin_asset_file ) ) {
		return;
	}

	$asset = require $admin_asset_file;

	wp_enqueue_style( 'hancode-admin-css', HANCODE_PLUGIN_URL . 'build/admin.css', null, $asset['version'] );

	wp_enqueue_script( 'hancode-admin-js', HANCODE_PLUGIN_URL . 'build/admin.js', $asset['dependencies'], $asset['version'], true );

	wp_localize_script(
		'hancode-admin-js',
		'hancode',
		apply_filters(
			'hancode_admin_js_data',
			array(
				'nonce'                    => wp_create_nonce( 'hancode_admin' ),
				'code_type_options'        => hancode()->execute->get_code_type_options(),
				'please_wait'              => __( 'Please wait.', 'hancode' ),
				'ok'                       => __( 'OK', 'hancode' ),
				'save_failed'              => __( 'The snippet could not be saved.', 'hancode' ),
				'live_preview_save_title'  => __( 'Save Snippet First', 'hancode' ),
				'live_preview_save_text'   => __( 'Please save your CSS snippet first before using Live Preview.', 'hancode' ),
				'live_preview_block_title' => __( 'Live Preview Unavailable', 'hancode' ),
				'live_preview_block_text'  => __( 'Live Preview can only be used for snippets with "Site Wide Header", "Site Wide Footer" and "Site Wide Body" insert locations.', 'hancode' ),
				'auth_needed_title_sync'   => __( 'Connect with Hancode Library to Sync Snippets', 'hancode' ),
				'auth_needed_text_sync'    => __( 'Before syncing your snippets, you must connect to Hancode Library, so we can securely access and update them.', 'hancode' ),
				'auth_needed_confirm'      => __( 'Connect with Hancode Library', 'hancode' ),
				'confirm_sync_title'       => __( 'Confirm Update', 'hancode' ),
				'confirm_sync_text'        => __( 'Updating this snippet will overwrite your current local changes with the latest version from the library.', 'hancode' ),
				'confirm_sync_button'      => __( 'Yes, Update Now', 'hancode' ),
				'cancel'                   => __( 'Cancel', 'hancode' ),
				'multisite'                => false,
				'connect_url'              => hancode()->library_auth->auth_url(),
				'your_version'             => __( 'Your version:', 'hancode' ),
				'library_version'          => __( 'Library version:', 'hancode' ),
				'old_version'              => __( 'Old version:', 'hancode' ),
				'new_version'              => __( 'New version:', 'hancode' ),
				'ok_button'                => __( 'OK', 'hancode' ),
			)
		)
	);

	// Dequeue debug bar console styles on Hancode pages.
	wp_dequeue_style( 'debug-bar-codemirror' );
	wp_dequeue_style( 'debug-bar-console' );
}

/**
 * Scripts needed outside the Hancode admin area (e.g. metabox).
 *
 * @param string $version The version of the scripts to load. Default is 'lite'.
 *
 * @return void
 */
function hancode_admin_scripts_global( $version = 'lite' ) {

	// Load "globally" but still only on certain screens.
	$current_screen = get_current_screen();

	$dont_load = ! isset( $current_screen->base ) || 'post' !== $current_screen->base;

	// Allow other plugins to modify the screens where the global scripts are loaded.
	if ( apply_filters( 'hancode_load_global_scripts', $dont_load ) ) {
		return;
	}

	$admin_asset_file = HANCODE_PLUGIN_PATH . "build/admin-global-{$version}.asset.php";

	if ( ! file_exists( $admin_asset_file ) ) {
		return;
	}

	$asset = require $admin_asset_file;

	wp_enqueue_style( 'hancode-admin-global-css', HANCODE_PLUGIN_URL . "build/admin-global-{$version}.css", null, $asset['version'] );

	wp_enqueue_script( 'hancode-admin-global-js', HANCODE_PLUGIN_URL . "build/admin-global-{$version}.js", $asset['dependencies'], $asset['version'], true );
}

/**
 * Add stable body class that doesn't change with the translation.
 *
 * @param string $classes The body classes.
 *
 * @return string
 */
function hancode_admin_body_class( $classes ) {

	$page_parent = get_admin_page_parent();

	if ( 'hancode' === $page_parent ) {
		$classes .= ' hancode-admin-page';

		if ( ! empty( hancode()->settings->get_option( 'dark_mode' ) ) ) {
			$classes .= ' hancode-dark-mode';
		}
	}

	return $classes;
}
