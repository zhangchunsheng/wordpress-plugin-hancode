<?php
/**
 * Pluggable functions for Hancode.
 *
 * @package Hancode
 * @since 2.1.9
 */

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'hancode_get_snippet' ) ) {
	/**
	 * Load a snippet by id, WP_Post or array.
	 *
	 * @param array|int|WP_Post $snippet Load a snippet by id, WP_Post or array.
	 *
	 * @return Hancode_Snippet
	 */
	function hancode_get_snippet( $snippet ) {
		return new Hancode_Snippet( $snippet );
	}
}

if ( ! function_exists( 'hancode_get_post_type' ) ) {
	/**
	 * Get the post type we use for snippets.
	 *
	 * @return string
	 */
	function hancode_get_post_type() {
		return 'hancode';
	}
}
