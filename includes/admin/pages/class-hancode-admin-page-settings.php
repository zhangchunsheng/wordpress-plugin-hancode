<?php
/**
 * Settings admin page.
 *
 * @package Hancode
 */

/**
 * Class for the Settings admin page.
 */
class Hancode_Admin_Page_Settings extends Hancode_Admin_Page {

	/**
	 * The page slug to be used when adding the submenu.
	 *
	 * @var string
	 */
	public $page_slug = 'hancode-settings';

	/**
	 * The action used for the nonce.
	 *
	 * @var string
	 */
	protected $action = 'hancode-settings';

	/**
	 * The nonce name field.
	 *
	 * @var string
	 */
	protected $nonce_name = 'hancode-settings_nonce';

	/**
	 * The view to be loaded by default.
	 *
	 * @var string
	 */
	public $view = 'general';

	/**
	 * The capability required to view this page.
	 *
	 * @var string
	 */
	protected $capability = 'hancode_manage_settings';

	/**
	 * Call this just to set the page title translatable.
	 */
	public function __construct() {
		$this->page_title = __( '彭城汉码设置', 'hancode' );
		$this->menu_title = __( 'Settings', 'hancode' );
		parent::__construct();
	}

	/**
	 * Setup page-specific views.
	 *
	 * @return void
	 */
	protected function setup_views() {
		$this->views = array(
			'general' => __( 'General Settings', 'hancode' ),
			'errors'  => __( 'Error Handling', 'hancode' ),
		);
	}

	/**
	 * Register hook on admin init just for this page.
	 *
	 * @return void
	 */
	public function page_hooks() {
		$this->process_message();
		add_action( 'admin_init', array( $this, 'submit_listener' ) );
	}

	/**
	 * Handle the message after the settings are saved with a redirect.
	 *
	 * @return void
	 */
	public function process_message() {
		if ( isset( $_GET['message'] ) && 1 === absint( $_GET['message'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			$this->set_success_message( __( 'Settings Saved.', 'hancode' ) );
		}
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
	 * The Settings page output.
	 *
	 * @return void
	 */
	public function output_content() {
		if ( method_exists( $this, 'output_view_' . $this->view ) ) {
			call_user_func( array( $this, 'output_view_' . $this->view ) );
		}
	}

	/**
	 * The Settings page output.
	 *
	 * @return void
	 */
	public function output_view_general() {
		$header_and_footers = hancode()->settings->get_option( 'headers_footers_mode' );
		$usage_tracking     = hancode()->settings->get_option( 'usage_tracking' );

		$description = __( 'This allows you to disable all Code Snippets functionality and have a single "Headers & Footers" item under the settings menu.', 'hancode' );

		$description .= '<br />';
		$description .= sprintf(
		// Translators: Placeholders make the text bold.
			__( '%1$sNOTE:%2$s Please use this setting with caution. It will disable all custom snippets that you add using the new snippet management interface.', 'hancode' ),
			'<strong>',
			'</strong>'
		);

		$this->metabox_row(
			__( 'Headers & Footers mode', 'hancode' ),
			$this->get_checkbox_toggle(
				$header_and_footers,
				'headers_footers_mode',
				$description
			),
			'headers_footers_mode'
		);

		$this->common_settings();

		$this->metabox_row(
			__( 'Allow Usage Tracking', 'hancode' ),
			$this->get_checkbox_toggle(
				$usage_tracking,
				'usage_tracking',
				esc_html__( 'By allowing us to track usage data, we can better help you, as we will know which WordPress configurations, themes, and plugins we should test.', 'hancode' ) . ' ' . esc_html__( 'It also includes counts of your snippets and scripts, the features they use, and the WordPress hooks and known services your custom code uses, never the code itself.', 'hancode' )
			),
			'usage_tracking'
		);

		$this->uninstall_setting();

		wp_nonce_field( $this->action, $this->nonce_name );

		?>
		<button class="hancode-button" type="submit">
			<?php esc_html_e( 'Save Changes', 'hancode' ); ?>
		</button>
		<?php
	}

	/**
	 * Output the uninstall setting.
	 *
	 * @return void
	 */
	public function uninstall_setting() {
		$uninstall_description = esc_html__( 'Remove ALL Hancode data upon plugin deletion.', 'hancode' );

		$uninstall_description .= '<br />';
		$uninstall_description .= sprintf(
			'<strong style="color: #DF2A35">%s</strong>',
			esc_html__( 'All Hancode snippets & scripts will be unrecoverable.', 'hancode' )
		);

		$this->metabox_row(
			__( 'Delete All Data on Uninstall', 'hancode' ),
			$this->get_checkbox_toggle(
				hancode()->settings->get_option( 'uninstall_data', false ),
				'hancode-uninstall-data',
				$uninstall_description,
				1
			),
			'hancode-admin-bar-info'
		);
	}

	/**
	 * Move common settings to a separate method so we can use it in other versions of this page.
	 *
	 * @return void
	 */
	public function common_settings() {
		$this->metabox_row(
			__( 'Hancode Library Connection', 'hancode' ),
			$this->get_library_connection_input()
		);

		$this->metabox_row(
			__( 'Editor Height', 'hancode' ),
			$this->get_editor_height_input(),
			'hancode-editor-height'
		);

		$this->metabox_row(
			__( 'Dark Mode', 'hancode' ),
			$this->get_checkbox_toggle(
				hancode()->settings->get_option( 'dark_mode' ),
				'hancode-dark-mode',
				esc_html__( 'Enable Dark Mode across Hancode.', 'hancode' ),
				1
			),
			'hancode-dark-mode'
		);

		$this->metabox_row(
			__( 'Admin Bar Info', 'hancode' ),
			$this->get_checkbox_toggle(
				hancode()->settings->get_option( 'admin_bar_info', true ),
				'hancode-admin-bar-info',
				esc_html__( 'Enable the admin bar menu that shows info about which snippets & scripts are loaded on the current page.', 'hancode' ),
				1
			),
			'hancode-admin-bar-info'
		);

		$this->metabox_row(
			__( 'AI & Automation Access', 'hancode' ),
			$this->get_checkbox_toggle(
				hancode()->settings->get_option( 'abilities_write_enabled' ),
				'hancode-abilities-write',
				esc_html__( 'Let AI assistants and automation tools connected through the WordPress Abilities API create and edit snippets and header & footer code. Read-only access to snippets, error logs and settings is always on, even when this is off. Tools can only do what the connected user is allowed to do.', 'hancode' ),
				1
			),
			'hancode-abilities-write'
		);
	}

	/**
	 * Output the PHP load as file setting upsell for lite users.
	 *
	 * @return void
	 */
	public function php_load_as_file_setting_upsell() {
		$description = esc_html__( 'When enabled, all active PHP, HTML, and Universal snippets will be loaded from files instead of the database. Files are stored in ', 'hancode' );

		// Show site-specific path in multisite.
		if ( function_exists( 'is_multisite' ) && is_multisite() && function_exists( 'get_current_blog_id' ) ) {
			$blog_id = get_current_blog_id();
			if ( $blog_id > 0 ) {
				$file_path = str_replace( ABSPATH, '', WP_CONTENT_DIR . '/hancode/snippets/site-' . absint( $blog_id ) . '/' );
			} else {
				$file_path = str_replace( ABSPATH, '', WP_CONTENT_DIR . '/hancode/snippets/' );
			}
		} else {
			$file_path = str_replace( ABSPATH, '', WP_CONTENT_DIR . '/hancode/snippets/' );
		}

		$description .= '<code>' . esc_html( $file_path ) . '</code>';

		if ( is_multisite() ) {
			$description .= ' <strong>' . esc_html__( 'Note: In multisite networks, each site has its own file directory to prevent cross-site conflicts.', 'hancode' ) . '</strong>';
		}

		$this->metabox_row(
			__( 'Load PHP Snippets as Files', 'hancode' ),
			$this->get_checkbox_toggle(
				false,
				'hancode-php-load-as-file',
				$description
			),
			'hancode-php-load-as-file',
			'',
			'',
			'',
			true
		);
	}

	/**
	 * Get an input to connect or disconnect from the snippet library.
	 *
	 * @return string
	 */
	public function get_library_connection_input() {
		$button_classes = array(
			'hancode-button',
		);
		$button_text    = __( 'Connect to the Hancode Library', 'hancode' );
		if ( Hancode()->library_auth->has_auth() ) {
			$button_classes[] = 'hancode-delete-auth';
			$button_text      = __( 'Disconnect from the Hancode Library', 'hancode' );
		} else {
			$button_classes[] = 'hancode-start-auth';
		}

		return sprintf(
			'<button type="button" class="%1$s">%2$s</button>',
			esc_attr( implode( ' ', $button_classes ) ),
			esc_html( $button_text )
		);
	}

	/**
	 * For this page we output a menu.
	 *
	 * @return void
	 */
	public function output_header_bottom() {
		?>
		<div class="hancode-column">
			<ul class="hancode-admin-tabs">
				<?php
				foreach ( $this->views as $slug => $label ) {
					if ( 'importer' === $slug ) {
						continue;
					}
					$class = $this->view === $slug ? 'active' : '';
					?>
					<li>
						<a href="<?php echo esc_url( $this->get_view_link( $slug ) ); ?>" class="<?php echo esc_attr( $class ); ?>"><?php echo esc_html( $label ); ?></a>
					</li>
				<?php } ?>
			</ul>
		</div>
		<div class="hancode-column">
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

		if ( 'errors' === $this->view ) {
			$settings = array(
				'error_logging' => isset( $_POST['hancode-error-logging'] ),
			);
		} else {
			$settings = array(
				'headers_footers_mode'    => isset( $_POST['headers_footers_mode'] ),
				'editor_height_auto'      => isset( $_POST['editor_height_auto'] ),
				'editor_height'           => isset( $_POST['editor_height'] ) ? absint( $_POST['editor_height'] ) : 300,
				'usage_tracking'          => isset( $_POST['usage_tracking'] ),
				'admin_bar_info'          => isset( $_POST['hancode-admin-bar-info'] ),
				'dark_mode'               => isset( $_POST['hancode-dark-mode'] ),
				'abilities_write_enabled' => isset( $_POST['hancode-abilities-write'] ),
				'uninstall_data'          => isset( $_POST['hancode-uninstall-data'] ),
			);
		}

		$settings = $this->before_save( $settings );

		hancode()->settings->bulk_update_options( $settings );

		if ( isset( $settings['headers_footers_mode'] ) && true === $settings['headers_footers_mode'] ) {
			wp_safe_redirect(
				add_query_arg(
					array(
						'page'    => 'hancode-headers-footers',
						'message' => 1,
					),
					admin_url( 'options-general.php' )
				)
			);
			exit;
		}

		wp_safe_redirect(
			add_query_arg(
				array(
					'message' => 1,
				),
				$this->get_page_action_url()
			)
		);
		exit;
	}

	/**
	 * Give child classes a chance to update the settings object before saving.
	 *
	 * @param array $settings The settings to be saved.
	 *
	 * @return array
	 */
	public function before_save( $settings ) {
		return $settings;
	}

	/**
	 * Allow users to change the code editor height.
	 *
	 * @return string
	 */
	public function get_editor_height_input() {
		$editor_auto_height = boolval( hancode()->settings->get_option( 'editor_height_auto' ) );
		$editor_height      = hancode()->settings->get_option( 'editor_height', 300 );

		$html = sprintf(
			'<input type="number" min="100" value="%1$d" id="hancode-editor-height" name="editor_height" %2$s />',
			absint( $editor_height ),
			disabled( $editor_auto_height, true, false )
		);

		$html .= $this->get_checkbox_toggle(
			$editor_auto_height,
			'editor_height_auto'
		);
		$html .= '<label for="editor_height_auto">' . __( 'Auto height', 'hancode' ) . '</label>';

		$html .= '<p class="description">';
		$html .= esc_html__( 'Set the editor height in pixels or enable auto-grow so the code editor automatically grows in height with the code.', 'hancode' );
		$html .= '</p>';

		return $html;
	}

	

	

	

	/**
	 * Output the form for the access management tab.
	 *
	 * @return void
	 */
	public function output_view_errors() {

		$this->error_view_fields();

		wp_nonce_field( $this->action, $this->nonce_name );

		?>
		<button class="hancode-button" type="submit">
			<?php esc_html_e( 'Save Changes', 'hancode' ); ?>
		</button>
		<?php

	}

	/**
	 * The error handling tab fields.
	 *
	 * @return void
	 */
	public function error_view_fields() {
		$this->error_logging_field();
	}

	/**
	 * The fields used for email settings.
	 *
	 * @return void
	 */
	public function error_emails_fields() {
		$this->metabox_row(
			__( 'Error Notifications', 'hancode' ),
			$this->get_checkbox_toggle(
				hancode()->settings->get_option( 'emails_errors' ),
				'hancode-emails-errors',
				sprintf(
				// Translators: %1$s: opening anchor tag, %2$s: closing anchor tag. Link to docs about error notifications.
					esc_html__( 'Send email notifications when snippets throw errors? %1$sLearn more%2$s', 'hancode' ),
					'<a href="' . esc_url( hancode_utm_url( 'https://wpcode.com/docs/error-notifications/', 'settings', 'errors', 'errornotifications' ) ) . '" target="_blank" rel="noopener noreferrer">',
					'</a>'
				),
				1
			),
			'hancode-error-notifications'
		);

		$this->metabox_row(
			__( 'Send To', 'hancode' ),
			$this->get_input_text(
				'hancode-emails-errors-addresses',
				hancode()->settings->get_option( 'emails_errors_addresses', get_option( 'admin_email' ) ),
				__( 'Enter a comma separated list of email addresses to receive error notifications. Defaults to the admin email address.', 'hancode' ),
				true
			),
			'hancode-emails-errors-addresses'
		);

		$preview_url = add_query_arg(
			array(
				'hancode_email_template' => 'error',
				'hancode_email_preview'  => '1',
			),
			admin_url()
		);

		$this->metabox_row(
			'',
			'<a href="' . esc_url( $preview_url ) . '" class="hancode-button hancode-button-secondary" target="_blank" rel="noopener noreferrer">' . esc_html__( 'Preview Email', 'hancode' ) . '</a>',
			'hancode-emails-errors-preview'
		);

		$this->metabox_row(
			__( 'Deactivation Notifications', 'hancode' ),
			$this->get_checkbox_toggle(
				hancode()->settings->get_option( 'emails_deactivated' ),
				'hancode-emails-deactivated',
				sprintf(
				// Translators: %1$s: opening anchor tag, %2$s: closing anchor tag. Link to docs about error notifications.
					esc_html__( 'Send an email when a snippet gets automatically deactivated? %1$sLearn more%2$s', 'hancode' ),
					'<a href="' . esc_url( hancode_utm_url( 'https://wpcode.com/docs/error-notifications/', 'settings', 'errors', 'deactivated' ) ) . '" target="_blank" rel="noopener noreferrer">',
					'</a>'
				),
				1
			),
			'hancode-emails-deactivated'
		);

		$this->metabox_row(
			__( 'Send To', 'hancode' ),
			$this->get_input_text(
				'hancode-emails-deactivated-addresses',
				hancode()->settings->get_option( 'emails_deactivated_addresses', get_option( 'admin_email' ) ),
				__( 'Enter a comma separated list of email addresses to receive deactivation notifications. Defaults to the admin email address.', 'hancode' ),
				true
			),
			'hancode-emails-deactivated-addresses'
		);

		$preview_url = add_query_arg(
			array(
				'hancode_email_template' => 'deactivated',
				'hancode_email_preview'  => '1',
			),
			admin_url()
		);

		$this->metabox_row(
			'',
			'<a href="' . esc_url( $preview_url ) . '" class="hancode-button hancode-button-secondary" target="_blank" rel="noopener noreferrer">' . esc_html__( 'Preview Email', 'hancode' ) . '</a>',
			'hancode-emails-deactivated-preview'
		);
	}

	/**
	 * The error logging field.
	 *
	 * @return void
	 */
	public function error_logging_field() {
		$this->metabox_row(
			__( 'Error Logging', 'hancode' ),
			$this->get_checkbox_toggle(
				hancode()->settings->get_option( 'error_logging' ),
				'hancode-error-logging',
				sprintf(
				// Translators: %1$s: opening anchor tag, %2$s: closing anchor tag.
					esc_html__( 'Log errors thrown by snippets? %1$sView Logs%2$s', 'hancode' ),
					'<a href="' . esc_url( admin_url( 'admin.php?page=hancode-tools&view=logs' ) ) . '">',
					'</a>'
				),
				1
			),
			'hancode-error-logging'
		);
	}

	/**
	 * The access management tab content.
	 *
	 * @return void
	 */
	public function access_view_content() {
		?>
		<h2><?php esc_html_e( 'Access Control', 'hancode' ); ?></h2>
		<p>
			<?php
			printf(
			// Translators: %1$s - Opening anchor tag. %2$s - Closing anchor tag.
				esc_html__( 'Select the user roles that are allowed to manage different types of snippets or parts of Hancode. By default, all permissions are provided only to administrator users. Please see our %1$sAccess Control documentation%2$s for more details.', 'hancode' ),
				'<a href="' . esc_url( hancode_utm_url( 'https://wpcode.com/docs/access-control/', 'settings-access-controls', 'access-controls-documentation' ) ) . '" target="_blank" rel="noopener noreferrer">',
				'</a>'
			);
			?>
		</p>
		<hr/>
		<?php
		$capabilities = $this->get_capabilites();

		foreach ( $capabilities as $capability => $capability_data ) {
			$selected_roles = hancode()->settings->get_option( $capability, array() );
			$this->metabox_row(
				$capability_data['label'],
				$this->get_roles_dropdown( $selected_roles, 'hancode_capability_' . $capability ) .
				'<p class="description">' . esc_html( $capability_data['description'] ) . '</p>'
			);
		}

		$this->php_setting();

		?>
		<button class="hancode-button" type="submit">
			<?php esc_html_e( 'Save Changes', 'hancode' ); ?>
		</button>
		<?php
	}

	

	/**
	 * Output the PHP disable setting.
	 *
	 * @return void
	 */
	public function php_setting() {
		?>
		<h2><?php esc_html_e( 'PHP Snippets', 'hancode' ); ?></h2>
		<?php
		$this->metabox_row(
			esc_html__( 'Disable PHP snippets', 'hancode' ),
			$this->get_checkbox_toggle(
				boolval( hancode()->settings->get_option( 'completely_disable_php' ) ),
				'completely_disable_php',
				esc_html__( 'This option will completely disable PHP snippets execution and the option to edit or add new PHP snippets.', 'hancode' )
			),
			'hancode_disable_php'
		);
	}

	/**
	 * Get the custom capabilities.
	 *
	 * @return array[]
	 */
	public function get_capabilites() {
		return hancode_custom_capabilities();
	}

	/**
	 * Get a dropdown with the user roles.
	 *
	 * @param array  $selected The roles that are selected.
	 * @param string $name The name of the select.
	 * @param string $id The ID of the select, defaults to the name.
	 *
	 * @return string
	 */
	public function get_roles_dropdown( $selected, $name, $id = '' ) {
		if ( empty( $id ) ) {
			$id = $name;
		}
		$user_roles = wp_roles()->roles;
		$dropdown   = '<select name="' . esc_attr( $name ) . '[]" id="' . esc_attr( $id ) . '" class="hancode-select2" multiple>';
		foreach ( $user_roles as $key => $user_role ) {
			if ( ! isset( $user_role['name'] ) ) {
				continue;
			}
			$check_role = is_multisite() ? 'superadmin' : 'administrator';
			if ( $check_role === $key ) {
				continue;
			}
			$dropdown .= '<option value="' . esc_attr( $key ) . '" ' . selected( in_array( $key, $selected, true ), true, false ) . '>' . esc_html( $user_role['name'] ) . '</option>';
		}
		$dropdown .= '</select>';

		return $dropdown;
	}

	/**
	 * Display a notice to suggest installing WP Mail SMTP.
	 *
	 * @return void
	 */
	public function wp_mail_smtp_notice() {
		if ( function_exists( 'wp_mail_smtp' ) ) {
			return;
		}
		$dismissed_notices = get_option( 'hancode_admin_notices', array() );
		$slug              = 'emailsmtp';
		$smtp_url          = add_query_arg(
			array(
				'type' => 'term',
				's'    => 'wp mail smtp',
				'tab'  => 'search',
			),
			admin_url( 'plugin-install.php' )
		);
		if ( ! isset( $dismissed_notices[ $slug ] ) || empty( $dismissed_notices[ $slug ]['dismissed'] ) ) {
			?>
			<div class="notice hancode-notice notice-global is-dismissible" id="hancode-notice-global-<?php echo esc_attr( $slug ); ?>">
				<h3><?php echo esc_html__( 'Make Sure Important Emails Reach Your Inbox', 'hancode' ); ?></h3>
				<p>
					<?php
					printf(
					// Translators: %1$s: opening anchor tag, %2$s: closing anchor tag.
						esc_html__( 'Solve common email deliverability issues for good. %1$sGet WP Mail SMTP%2$s!', 'hancode' ),
						'<a href="' . esc_url( $smtp_url ) . '">',
						'</a>'
					);
					?>
				</p>
			</div>
		<?php
			hancode()->notice->enqueues();
		}
	}
}
