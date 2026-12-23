<?php
/**
 * Map capabilites with backwards compatibility.
 *
 * @package Hancode
 */

// Prevent direct access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_filter( 'map_meta_cap', 'hancode_map_meta_cap', 10, 4 );

/**
 * Map capabilites with backwards compatibility.
 *
 * @param string[] $caps Primitive capabilities required of the user.
 * @param string   $cap Capability being checked.
 * @param int      $user_id The user ID.
 * @param array    $args Adds context to the capability check, typically
 *                          starting with an object ID.
 *
 * @return array
 */
function hancode_map_meta_cap( $caps, $cap, $user_id, $args ) {

	$custom_capabilities = array(
		'hancode_edit_php_snippets',
		'hancode_edit_html_snippets',
		'hancode_manage_conversion_pixels',
		'hancode_file_editor',
		'hancode_manage_settings',
	);

	if ( in_array( $cap, $custom_capabilities, true ) ) {
		return array( 'hancode_edit_snippets' );
	}

	return $caps;
}

/**
 * Get an array of the custom capabilities that Hancode uses.
 *
 * @return array[]
 */
function hancode_custom_capabilities() {
	return array(
		'hancode_edit_text_snippets'       => array(
			'label'       => __( 'Edit Text/Blocks Snippets', 'hancode' ),
			'description' => __( 'This enables users to edit just text & blocks snippets, no HTML code is allowed.', 'hancode' ),
		),
		'hancode_edit_html_snippets'       => array(
			'label'       => __( 'Edit HTML, JavaScript & CSS Snippets', 'hancode' ),
			'description' => __( 'This enables users to add and manage HTML, JavaScript & CSS snippets but also Text & Blocks snippets.', 'hancode' ),
		),
		'hancode_edit_php_snippets'        => array(
			'label'       => __( 'Edit PHP Snippets', 'hancode' ),
			'description' => __( 'This enables users to add and manage PHP snippets and all the other types of snippets.', 'hancode' ),
		),
		'hancode_manage_conversion_pixels' => array(
			'label'       => __( 'Manage Conversion Pixels Settings', 'hancode' ),
			'description' => __( 'This enables users to manage the conversion pixels settings.', 'hancode' ),
		),
		'hancode_file_editor'              => array(
			'label'       => __( 'Use the File Editor', 'hancode' ),
			'description' => __( 'This enables users to use the file editor.', 'hancode' ),
		),
	);
}

/**
 * Return just the keys to avoid a gettext call that causes an endless loop with TranslatePress.
 *
 * @return string[]
 */
function hancode_custom_capabilities_keys() {
	return array(
		'hancode_edit_text_snippets',
		'hancode_edit_html_snippets',
		'hancode_edit_php_snippets',
		'hancode_manage_conversion_pixels',
		'hancode_file_editor',
	);
}

/**
 * Whether the current user can change the Header & Footer code.
 *
 * The Header & Footer content is always live, so editing it, or restoring an older version, also
 * needs activation rights.
 *
 * @return bool
 */
function hancode_current_user_can_edit_header_footer() {
	return current_user_can( 'unfiltered_html', 'hancode-editor' ) && current_user_can( 'hancode_activate_snippets' );
}
