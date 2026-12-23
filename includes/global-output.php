<?php
/**
 * Add hooks to output global scripts.
 *
 * @package Hancode
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'wp_head', 'hancode_global_frontend_header' );
add_action( 'wp_footer', 'hancode_global_frontend_footer' );
add_action( 'wp_body_open', 'hancode_global_frontend_body', 1 );

/**
 * Output the frontend head scripts.
 *
 * @return void
 */
function hancode_global_frontend_header() {
	// Filter to prevent specific header output.
	if ( apply_filters( 'disable_ihaf_header', false ) ) {
		return;
	}
	hancode_global_script_output( 'ihaf_insert_header' );
}

/**
 * Output the frontend footer scripts.
 *
 * @return void
 */
function hancode_global_frontend_footer() {
	// Filter to prevent specific footer output.
	if ( apply_filters( 'disable_ihaf_footer', false ) ) {
		return;
	}
	hancode_global_script_output( 'ihaf_insert_footer' );
}

/**
 * Output the frontend body scripts.
 *
 * @return void
 */
function hancode_global_frontend_body() {
	// Filter to prevent specific body output.
	if ( apply_filters( 'disable_ihaf_body', false ) ) {
		return;
	}
	hancode_global_script_output( 'ihaf_insert_body' );
}

/**
 * Normalize global script code, including legacy entity-encoded values.
 *
 * @param string $code Raw or entity-encoded script code.
 *
 * @return string
 */
function hancode_normalize_global_script( $code ) {
	$code = wp_unslash( $code );

	// Decode legacy values only when the whole code block was escaped. Raw code
	// may intentionally contain entities inside JavaScript strings or markup.
	if (
		false === strpos( $code, '<' ) &&
		(
			false !== stripos( $code, '&#60;' ) ||
			false !== stripos( $code, '&#x3c;' ) ||
			false !== stripos( $code, '&lt;' )
		)
	) {
		$code = html_entity_decode( $code, ENT_QUOTES, 'UTF-8' );
	}

	return $code;
}

/**
 * Output everything through this function to get a chance to apply some checks.
 *
 * @param string $option_name The option name to grab data from.
 *
 * @return void
 */
function hancode_global_script_output( $option_name ) {
	// Ignore admin, feed, robots or trackbacks.
	if ( is_admin() || is_feed() || is_robots() || is_trackback() ) {
		return;
	}
	// Filter to prevent any output.
	if ( apply_filters( 'disable_ihaf', false ) ) {
		return;
	}

	$code = get_option( $option_name );
	if ( empty( $code ) || empty( trim( $code ) ) ) {
		return;
	}

	echo hancode_normalize_global_script( $code );  // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
}
