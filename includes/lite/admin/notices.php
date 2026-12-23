<?php
/**
 * Lite-specific admin notices.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'admin_init', 'hancode_maybe_add_library_connect_notice' );

/**
 * Show a prompt to connect to the Hancode Library to get access to more snippets.
 *
 * @return void
 */
function hancode_maybe_add_library_connect_notice() {
	if ( ! isset( $_GET['page'] ) || 0 !== strpos( $_GET['page'], 'hancode' ) ) {  // phpcs:ignore WordPress.Security.NonceVerification.Recommended, WordPress.Security.ValidatedSanitizedInput.InputNotSanitized, WordPress.Security.ValidatedSanitizedInput.MissingUnslash
		return;
	}
	if ( ! isset( hancode()->library_auth ) || hancode()->library_auth->has_auth() ) {
		return;
	}
	if ( hancode()->settings->get_option( 'headers_footers_mode' ) ) {
		return;
	}

	$settings_url = add_query_arg(
		array(
			'page' => 'hancode-settings',
		),
		admin_url( 'admin.php' )
	);

	$snippets_count = hancode()->library->get_snippets_count();
	$more           = $snippets_count > 0 ? $snippets_count : __( 'more', 'hancode' );

	Hancode_Notice::info(
		sprintf(
			__( '%5$s%1$sConnect to the Hancode Library%2$s to get access to %3$s%6$s FREE snippets%4$s!', 'hancode' ),
			'<a href="' . $settings_url . '" class="hancode-start-auth">',
			'</a>',
			'<strong>',
			'</strong>',
			'<span class="hancode-icon-new">&nbsp;NEW!</span>',
			$more
		),
		array(
			'dismiss' => Hancode_Notice::DISMISS_GLOBAL,
			'slug'    => 'hancode-library-connect-lite',
		)
	);
}
