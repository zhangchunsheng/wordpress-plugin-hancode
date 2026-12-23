<?php
/**
 * Uninstall 彭城汉码 (Hancode).
 *
 * Remove:
 * - custom capabilities.
 *
 * @package Hancode
 */

// Exit if accessed directly.
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

// If the function already exists we shouldn't run the uninstall as another version of the plugin is active.
if ( function_exists( 'Hancode' ) ) {
	return;
}

require_once __DIR__ . '/hancode.php';

if ( class_exists( 'Hancode_Capabilities' ) ) {
	// Remove custom capabilities on uninstall.
	Hancode_Capabilities::uninstall();
}

if ( class_exists( 'Hancode_Notifications' ) ) {
	Hancode_Notifications::delete_notifications_data();
}

if ( function_exists( 'wp_unschedule_hook' ) ) {
	wp_unschedule_hook( 'hancode_usage_tracking_cron' );
}

delete_option( 'hancode_send_usage_last_run' );
delete_option( 'hancode_revisions_cleanup' );
delete_option( 'hancode_revisions_cache_salt' );
delete_option( 'hancode_usage_tracking_config' );

// Let's see if the uninstall_data option is set.
$settings = get_option( 'hancode_settings', array() );

if ( ! empty( $settings['uninstall_data'] ) ) {
	// Delete the revisions table.
	global $wpdb;
	$wpdb->query( "DROP TABLE IF EXISTS {$wpdb->prefix}hancode_revisions" );  // phpcs:ignore WordPress.DB.DirectDatabaseQuery, WordPress.DB.DirectDatabaseQuery.NoCaching, WordPress.DB.DirectDatabaseQuery.SchemaChange

	// Delete settings, ihaf data, plugin user meta, post meta and any transients we've left behind.
	// Escape _ with | instead of a backslash, so the patterns also match on servers with NO_BACKSLASH_ESCAPES.
	$hancode_prefixes = array(
		array( $wpdb->options, 'option_name', 'hancode_' ),
		array( $wpdb->options, 'option_name', 'ihaf_' ),
		array( $wpdb->usermeta, 'meta_key', 'hancode_' ),
		array( $wpdb->postmeta, 'meta_key', 'hancode_' ),
		array( $wpdb->postmeta, 'meta_key', '_hancode_' ),
		array( $wpdb->options, 'option_name', '_transient_hancode_' ),
		array( $wpdb->options, 'option_name', '_site_transient_hancode_' ),
		array( $wpdb->options, 'option_name', '_transient_timeout_hancode_' ),
		array( $wpdb->options, 'option_name', '_site_transient_timeout_hancode_' ),
		array( $wpdb->options, 'option_name', '_hancode_transient_' ),
	);
	foreach ( $hancode_prefixes as $hancode_prefix ) {
		list( $hancode_table, $hancode_column, $hancode_start ) = $hancode_prefix;
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$hancode_table} WHERE {$hancode_column} LIKE %s ESCAPE '|'", str_replace( '_', '|_', $hancode_start ) . '%' ) ); // phpcs:ignore WordPress.DB.DirectDatabaseQuery, WordPress.DB.DirectDatabaseQuery.NoCaching, WordPress.DB.PreparedSQL.InterpolatedNotPrepared
	}

	// Delete hancode post types.
	$hancode_posts = get_posts(
		array(
			'post_type'   => array( 'hancode', 'hancode-blocks' ),
			'post_status' => array( 'publish', 'draft', 'trash' ),
			'numberposts' => - 1,
			'fields'      => 'ids',
		)
	);

	if ( $hancode_posts ) {
		foreach ( $hancode_posts as $hancode_post ) {
			wp_delete_post( $hancode_post, true );
		}
	}

	if ( function_exists( 'hancode_register_taxonomies' ) ) {
		hancode_register_taxonomies();
	}

	// Delete all taxonomy terms.
	$hancode_taxonomies = array(
		'hancode_type',
		'hancode_location',
		'hancode_tags',
	);
	foreach ( $hancode_taxonomies as $hancode_taxonomy ) {
		$terms = get_terms(
			array(
				'taxonomy'   => $hancode_taxonomy,
				'hide_empty' => false,
				'fields'     => 'ids',
			)
		);
		if ( $terms ) {
			foreach ( $terms as $hancode_term ) {
				wp_delete_term( $hancode_term, $hancode_taxonomy );
			}
		}
	}


	global $wp_filesystem;
	// Remove uploaded files.
	$uploads_directory = wp_upload_dir();

	if ( empty( $uploads_directory['error'] ) ) {
		$wp_filesystem->rmdir( $uploads_directory['basedir'] . '/hancode/', true );
		$wp_filesystem->rmdir( $uploads_directory['basedir'] . '/hancode-logs/', true );
	}

	// Remove translation files.
	$languages_directory = defined( 'WP_LANG_DIR' ) ? trailingslashit( WP_LANG_DIR ) : trailingslashit( WP_CONTENT_DIR ) . 'languages/';
	$translations        = glob( wp_normalize_path( $languages_directory . 'plugins/hancode-*' ) );

	if ( ! empty( $translations ) ) {
		foreach ( $translations as $file ) {
			$wp_filesystem->delete( $file );
		}
	}
}
