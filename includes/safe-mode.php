<?php
/**
 * Safe mode query var logic.
 *
 * @package Hancode
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'plugins_loaded', 'hancode_maybe_enable_safe_mode' );
add_filter( 'hancode_do_auto_insert', 'hancode_maybe_prevent_execution' );

/**
 * Simple check to see if we should be adding safe-mode logic.
 *
 * @return void
 */
function hancode_maybe_enable_safe_mode() {
	if ( ! isset( $_GET['hancode-safe-mode'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		return;
	}

	// Only modify URLs if the user has the capability to manage snippets.
	if ( current_user_can( 'hancode_activate_snippets' ) ) {
		// If we're in safe mode, let's make sure all URLs keep the param until we are safe to get out.
		add_filter( 'home_url', 'hancode_keep_safe_mode' );
		add_filter( 'admin_url', 'hancode_keep_safe_mode' );
		// The admin menu doesn't offer a hook to change all the menu links so we do it with JS.
		add_action( 'admin_footer', 'hancode_keep_safe_mode_admin_menu' );
		// Show a notice informing the user we're in safe mode and offer a way to get out.
		add_action( 'admin_notices', 'hancode_safe_mode_notice' );
		add_action( 'hancode_admin_notices', 'hancode_safe_mode_notice' );
	}
}

/**
 * Make sure the URL keeps the safe mode variable.
 *
 * @param string $url The home or admin base URL.
 *
 * @return string
 */
function hancode_keep_safe_mode( $url ) {
	return add_query_arg( 'hancode-safe-mode', 1, $url );
}

/**
 * Force safe mode to all URLs displayed in the admin so we can keep navigating
 * using safe mode as there's no hook in WP to change the main admin menu.
 *
 * @return void
 */
function hancode_keep_safe_mode_admin_menu() {
	// There's no reliable way to filter all the admin menu links so we have to force them via JS.
	// There's also a notice being added to allow users to "exit" safe mode.
	?>
	<script type="text/javascript">
		[...document.querySelectorAll( 'a:not(.hancode-safe-mode)' )].forEach( e => {
			const url = new URL( e.href );
			url.searchParams.set( 'hancode-safe-mode', '1' );
			e.href = url.toString();
		} );
	</script>
	<?php
}

/**
 * Show a notice informing the user we're in safe mode and offer a way to get out.
 *
 * @return void
 */
function hancode_safe_mode_notice() {
	?>
	<div class="notice notice-warning">
		<p><?php esc_html_e( 'Hancode is in Safe Mode which means no snippets are getting executed. Please disable any snippets that have caused errors and when done click the button below to exit safe mode.', 'hancode' ); ?></p>
		<p><?php esc_html_e( 'The link will open in a new window so if you are still encountering issues you safely can return to this tab and make further adjustments', 'hancode' ); ?></p>
		<p>
			<a class="button button-secondary hancode-safe-mode" href="<?php echo esc_url( remove_query_arg( 'hancode-safe-mode' ) ); ?>" target="_blank"><?php esc_html_e( 'Exit safe mode', 'hancode' ); ?></a>
		</p>
	</div>
	<?php
}

/**
 * Let's check if the current user can manage snippets before
 * allowing them to see the site with snippets disabled.
 *
 * @param bool $execute Execute snippets or not.
 *
 * @return mixed
 */
function hancode_maybe_prevent_execution( $execute ) {
	if ( ! isset( $_GET['hancode-safe-mode'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		return $execute;
	}

	if ( current_user_can( 'hancode_activate_snippets' ) ) {
		return false;
	}

	return $execute;
}
