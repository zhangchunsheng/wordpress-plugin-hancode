<?php
/**
 * Admin page for handling 1-click install of public snippets in the Hancode library.
 *
 * @package Hancode
 */

/**
 * Class for the 1-Click admin page.
 */
class Hancode_Admin_Page_Click extends Hancode_Admin_Page {

	/**
	 * The page slug to be used when adding the submenu.
	 *
	 * @var string
	 */
	public $page_slug = 'hancode-click';

	/**
	 * The action used for the nonce.
	 *
	 * @var string
	 */
	protected $action = 'hancode-click';

	/**
	 * The nonce name field.
	 *
	 * @var string
	 */
	protected $nonce_name = 'hancode-click_nonce';

	/**
	 * Hide this page in the menu.
	 *
	 * @var bool
	 */
	public $hide_menu = true;

	/**
	 * Call this just to set the page title translatable.
	 */
	public function __construct() {
		$this->page_title = __( '1-Click', 'hancode' );
		parent::__construct();
	}

	/**
	 * Register hook on admin init just for this page.
	 *
	 * @return void
	 */
	public function page_hooks() {
		add_action( 'admin_init', array( $this, 'submit_listener' ) );
	}

	/**
	 * Override to hide default header on this page.
	 *
	 * @return void
	 */
	public function output_header() {

	}

	/**
	 * Wrap this page in a form tag.
	 *
	 * @return void
	 */
	public function output() {
		?>
		<form action="<?php echo esc_url( $this->get_page_action_url() ); ?>" method="post">
			<?php parent::output(); ?>
		</form>
		<?php
	}

	/**
	 * The page output.
	 *
	 * @return void
	 */
	public function output_content() {
		?>
		<div class="hancode-modal-area">
			<div class="hancode-modal-header">
				<?php $this->logo_image(); ?>
			</div>
			<?php
			$snippet_hash = get_transient( 'hancode_deploy_snippet_id' );
			// Let's see if we're in the middle of a fresh installation from the library.
			if ( isset( $_GET['message'] ) && 'hancode-deploy' === $_GET['message'] ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
				if ( ! hancode()->library_auth->has_auth() ) {
					?>
					<h3><?php esc_html_e( 'Connect your site to the Hancode Library', 'hancode' ); ?></h3>
					<p><?php esc_html_e( 'You\'re almost there! To finish installing the snippet, you need to connect your site to your account on the Hancode Library. This will allow you to install snippets directly to your site in the future.', 'hancode' ); ?></p>
					<p><?php esc_html_e( 'You\'ll also get access to tens of free expert-curated snippets that can be installed with 1-click from inside the plugin.', 'hancode' ); ?></p>
					<div class="hancode-buttons-row">
						<button class="hancode-button hancode-button-large hancode-start-auth">
							<?php esc_html_e( 'Connect to Library', 'hancode' ); ?>
						</button>
					</div>
					<?php
				} else {
					// The site is connected to the library but it must mean it's connected to another account in which case they should connect to their own account.
					?>
					<h3><?php esc_html_e( 'Your site is already connected to the  Hancode Library using another account', 'hancode' ); ?></h3>
					<p>
						<?php esc_html_e( 'In order to continue installing the snippet from the Hancode library you have to either login to the Library with the same account used to connect this site to the Hancode library initially or disconnect this site from the Hancode library and connect using your own account.', 'hancode' ); ?>
					</p>
					<div class="hancode-buttons-row">
						<button class="hancode-button hancode-delete-auth">
							<?php esc_html_e( 'Disconnect Site From Library', 'hancode' ); ?>
						</button>
						<a class="hancode-button" href="<?php echo esc_url( hancode()->library_auth->library_url ); ?>/account">
							<?php esc_html_e( 'Login with another user on the Hancode Library', 'hancode' ); ?>
						</a>
					</div>
					<?php
				}
			} elseif ( false !== $snippet_hash && hancode()->library_auth->has_auth() && ! isset( $_GET['snippet'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
				// We have a snippet hash so let's continue the snippet install process.
				$snippet_url = hancode()->library_auth->library_url . '/snippet/' . $snippet_hash . '/?deploy=1';
				?>
				<h3><?php esc_html_e( 'Congratulations, your site is now connected!', 'hancode' ); ?></h3>
				<p><?php esc_html_e( 'Your site is now connected to the Hancode Library and you can install snippets directly from the library. Please click the button below to resume installing the snippet you were viewing.', 'hancode' ); ?></p>
				<div class="hancode-buttons-row">
					<a href="<?php echo esc_url( $snippet_url ); ?>" class="hancode-button hancode-button-large">
						<?php esc_html_e( 'Resume Snippet Installation', 'hancode' ); ?>
					</a>
				</div>
				<?php
				delete_transient( 'hancode_deploy_snippet_id' );
			} elseif ( ! hancode()->library_auth->has_auth() ) { // Let's make sure the site is authenticated with the library.
				?>
				<h3><?php esc_html_e( 'Your site is not connected to the Hancode library.', 'hancode' ); ?></h3>
				<p><?php esc_html_e( 'Connect now to enable installing public snippets from the Hancode library with 1-click and also get access to tens of expert-curated snippets that you can install from inside the plugin.', 'hancode' ); ?></p>
				<div class="hancode-buttons-row">
					<button class="hancode-button hancode-button-large hancode-start-auth">
						<?php esc_html_e( 'Connect to Library', 'hancode' ); ?>
					</button>
				</div>
				<?php
				// Let's check that we have a snippet hash to load.
			} elseif ( empty( $_GET['snippet'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
				?>
				<div class="notice notice-error">
					<p><?php esc_html_e( 'No snippet provided.', 'hancode' ); ?></p>
				</div>
				<?php
				// Let's check that the site is authenticated.
			} elseif ( empty( $_GET['auth'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
				?>
				<div class="notice notice-error">
					<p><?php esc_html_e( 'Missing authentication token, please click the link in the Hancode Library again.', 'hancode' ); ?></p>
				</div>
				<?php
			} else {
				// Let's make sure they don't get redirect again if they reached this point.
				delete_transient( 'hancode_deploy_snippet_id' );
				// Let's attempt to load the snippet data from the library.
				$auth            = sanitize_key( $_GET['auth'] ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
				$snippet_hash    = sanitize_key( $_GET['snippet'] ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
				$snippet_request = hancode()->library->get_public_snippet( $snippet_hash, $auth );

				if ( ! isset( $snippet_request['status'] ) || 'success' !== $snippet_request['status'] ) {
					// We have an error. Let's default to a generic message.
					$error = __( 'We encountered an error loading your snippet, please try again in a few minutes', 'hancode' );
					if ( isset( $snippet_request['message'] ) ) {
						// If there is a message, let's use that instead.
						$error = sprintf(
						/* translators: %s: The error message from the API. */
							__( 'We encountered the following error loading your snippet: %s', 'hancode' ),
							$snippet_request['message']
						);
					}
					$go_back_url = hancode()->library_auth->library_url . '/snippet/' . $snippet_hash;

					?>
					<div class="notice notice-error">
						<p><?php echo esc_html( $error ); ?></p>
					</div>
					<div class="hancode-buttons-row">
						<a href="<?php echo esc_url( $go_back_url ); ?>" class="hancode-button"><?php esc_html_e( 'Go back to the library', 'hancode' ); ?></a>
					</div>
					<?php
				} else {
					$snippet       = $snippet_request['data'];
					$snippet_types = hancode()->execute->get_options();
					// Let's show a preview of the snippet and ask the user to confirm.
					?>
					<h1><?php esc_html_e( 'Library Snippet Preview', 'hancode' ); ?></h1>
					<p><?php esc_html_e( 'Please review the snippet below and confirm that you would like to install it.', 'hancode' ); ?></p>
					<h3>
						<?php
						// Translators: %s: The snippet name.
						printf( esc_html__( 'Snippet title: %s', 'hancode' ), esc_html( $snippet['title'] ) );
						?>
					</h3>
					<div class="hancode-code-textarea">
						<div class="hancode-flex">
							<div class="hancode-column">
								<h3><?php esc_html_e( 'Code preview', 'hancode' ); ?></h3>
							</div>
							<div class="hancode-column">
								<div class="hancode-input-select">
									<label for="hancode_snippet_type"><?php esc_html_e( 'Code Type', 'hancode' ); ?></label>
									<select disabled>
										<?php
										foreach ( $snippet_types as $key => $label ) {
											if ( $key !== $snippet['code_type'] ) {
												continue;
											}
											?>
											<option selected><?php echo esc_html( $label ); ?></option>
											<?php
										}
										?>
									</select>
								</div>
							</div>
						</div>
						<textarea id="hancode-code-preview"><?php echo esc_textarea( $snippet['code'] ); ?></textarea>
					</div>
					<div class="hancode-buttons-row">
						<input type="hidden" name="snippet" value="<?php echo esc_attr( $snippet['cloud_id'] ); ?>">
						<input type="hidden" name="auth" value="<?php echo esc_attr( $auth ); ?>">
						<button class="hancode-button hancode-button-large"><?php esc_html_e( 'Confirm & Install Snippet', 'hancode' ); ?></button>
					</div>
					<?php

					$editor = new Hancode_Code_Editor( esc_js( $snippet['code_type'] ) );
					$editor->set_setting( 'readOnly', 'nocursor' );
					$editor->register_editor( 'hancode-code-preview' );
					$editor->init_editor();
				}

				wp_nonce_field( $this->action, $this->nonce_name );
			}
			?>
		</div>
		<?php
	}

	/**
	 * For this page we output a title and the save button.
	 *
	 * @return void
	 */
	public function output_header_bottom() {
		?>
		<div class="hancode-column">
			<h1><?php esc_html_e( 'Confirm Snippet Installation', 'hancode' ); ?></h1>
		</div>
		<?php
	}

	/**
	 * If the form is submitted attempt to save the values.
	 *
	 * @return void
	 */
	public function submit_listener() {
		if ( ! isset( $_REQUEST[ $this->nonce_name ] ) || ! wp_verify_nonce( sanitize_key( $_REQUEST[ $this->nonce_name ] ), $this->action ) ) {
			// Nonce is missing, so we're not even going to try.
			return;
		}

		if ( ! current_user_can( 'hancode_edit_snippets' ) ) {
			// Should not be able to load this page at all without that permission but let's check anyway.
			return;
		}

		$snippet_hash = isset( $_REQUEST['snippet'] ) ? sanitize_key( $_REQUEST['snippet'] ) : false;
		$auth         = isset( $_REQUEST['auth'] ) ? sanitize_key( $_REQUEST['auth'] ) : false;
		// Let's load the data reliably again - it's saved in a transient so it should be fast.
		$snippet_data = hancode()->library->get_public_snippet( $snippet_hash, $auth );

		// You should not be able to submit this form if the hash is invalid but let's check anyway.
		if ( ! isset( $snippet_data['status'] ) || 'success' !== $snippet_data['status'] ) {
			// This should not happen if you did not manually change the hash, so we can just return.
			return;
		}

		// Drop cloud_id so we don't write My Library meta for a public-library install.
		if ( isset( $snippet_data['data'] ) && is_array( $snippet_data['data'] ) ) {
			unset( $snippet_data['data']['cloud_id'] );
		}

		// Let's create a new snippet.
		$snippet = new Hancode_Snippet( $snippet_data['data'] );
		// Let's save the snippet.
		if ( $snippet->save() ) {
			// If successfully saved let's redirect to the edit screen.
			wp_safe_redirect(
				add_query_arg(
					array(
						'page'       => 'hancode-snippet-manager',
						'snippet_id' => $snippet->get_id(),
					),
					admin_url( 'admin.php' )
				)
			);
			exit;
		}
	}
}
