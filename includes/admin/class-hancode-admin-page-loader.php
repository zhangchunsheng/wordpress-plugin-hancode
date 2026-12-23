<?php
/**
 * Class used to load admin pages allowing child classes
 *  to replace or add pages by changing the classes used.
 *
 * @package Hancode
 */

/**
 * Class Hancode admin page loader.
 */
class Hancode_Admin_Page_Loader {

	/**
	 * Array of admin pages to load.
	 *
	 * @var array
	 */
	public $pages = array();

	/**
	 * Slugs of pages that should not be visible in the submenu.
	 *
	 * @var array
	 */
	public $hidden_pages = array();

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->require_files();

		$this->hooks();
	}

	/**
	 * Hooks.
	 *
	 * @return void
	 */
	public function hooks() {
		add_action( 'admin_menu', array( $this, 'register_admin_menu' ), 9 );
		add_filter( 'plugin_action_links_' . HANCODE_PLUGIN_BASENAME, array( $this, 'add_plugin_action_links' ) );

		// Hide submenus.
		add_filter( 'parent_file', array( $this, 'hide_menus' ), 1020 );

		// Save Screen options.
		add_filter( 'set-screen-option', array( $this, 'screen_options_set' ), 10, 3 );
		add_filter( 'set_screen_option_hancode_snippets_per_page', array( $this, 'screen_options_set' ), 10, 3 );
	}

	/**
	 * Load required files for the admin pages.
	 *
	 * @return void
	 */
	public function require_files() {
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/trait-hancode-wpconsent-notice.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-headers-footers.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-code-snippets.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-snippet-manager.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-library.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-generator.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-tools.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-settings.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-click.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-plugin-promo.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-wpconsent.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-duplicator.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-search-replace.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-wp-mail-smtp.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-uncanny-automator.php';
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/pages/class-hancode-admin-page-live-preview.php';
	}

	/**
	 * Load the pages classes allowing child classes to replace.
	 *
	 * @return void
	 */
	public function prepare_pages() {

		if ( $this->is_headers_footers_mode() ) {
			$this->pages['headers_footers'] = 'Hancode_Admin_Page_Headers_Footers';

			return;
		}

		$this->pages['code_snippets']   = 'Hancode_Admin_Page_Code_Snippets';
		$this->pages['snippet_manager'] = 'Hancode_Admin_Page_Snippet_Manager';
		$this->pages['headers_footers'] = 'Hancode_Admin_Page_Headers_Footers';
		$this->pages['library']         = 'Hancode_Admin_Page_Library';
		$this->pages['generator']       = 'Hancode_Admin_Page_Generator';
		$this->pages['wpconsent']       = 'Hancode_Admin_Page_WPConsent';
		$this->pages['duplicator']      = 'Hancode_Admin_Page_Duplicator';
		$this->pages['search-replace']  = 'Hancode_Admin_Page_Search_Replace';
		$this->pages['wp-mail-smtp']    = 'Hancode_Admin_Page_WP_Mail_SMTP';
		$this->pages['automator']       = 'Hancode_Admin_Page_Uncanny_Automator';
		$this->pages['tools']           = 'Hancode_Admin_Page_Tools';
		$this->pages['settings']        = 'Hancode_Admin_Page_Settings';
		$this->pages['click']           = 'Hancode_Admin_Page_Click';
		$this->pages['live_preview']    = 'Hancode_Admin_Page_Live_Preview';
	}

	/**
	 * Load the pages using their specific classes.
	 *
	 * @return void
	 */
	public function load_pages() {

		$this->prepare_pages();

		do_action( 'hancode_before_admin_pages_loaded', $this->pages );

		foreach ( $this->pages as $slug => $page_class ) {
			if ( ! class_exists( $page_class ) ) {
				continue;
			}
			/**
			 * @var Hancode_Admin_Page $new_page
			 */
			$this->pages[ $slug ] = new $page_class();
			if ( $this->pages[ $slug ]->hide_menu ) {
				$this->hidden_pages[] = $this->pages[ $slug ]->page_slug;
			}
		}
	}

	/**
	 * Add the main menu item used for all the other admin pages.
	 *
	 * @return void
	 */
	public function add_main_menu_item() {
		$svg         = get_hancode_icon( 'logo', 36, 34, '-10 -6 80 80' );
		$hancode_icon = 'data:image/svg+xml;base64,' . base64_encode( $svg ); // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_encode

		add_menu_page(
			__( '彭城汉码', 'hancode' ),
			__( '彭城汉码', 'hancode' ),
			'hancode_edit_snippets',
			'hancode',
			array(
				$this,
				'admin_menu_page',
			),
			$hancode_icon,
			'81.45687234432916'
		);
	}

	/**
	 * Handler for registering the admin menu & loading pages.
	 *
	 * @return void
	 */
	public function register_admin_menu() {
		if ( ! $this->is_headers_footers_mode() ) {
			$this->add_main_menu_item();
		}

		$this->load_pages();
	}

	/**
	 * Check if the site is in headers & footers only mode.
	 *
	 * @return mixed
	 */
	public function is_headers_footers_mode() {
		return hancode()->settings->get_option( 'headers_footers_mode' );
	}

	/**
	 * Generic handler for the hancode pages.
	 *
	 * @return void
	 */
	public function admin_menu_page() {
		do_action( 'hancode_admin_page' );
	}

	/**
	 * Add a link to the code snippets list in the plugins list view.
	 *
	 * @param array $links The links specific to our plugin.
	 *
	 * @return array
	 */
	public function add_plugin_action_links( $links ) {
		$url  = add_query_arg(
			array(
				'page' => 'hancode',
			),
			admin_url( 'admin.php' )
		);
		$text = esc_html__( 'Code Snippets', 'hancode' );
		if ( hancode()->settings->get_option( 'headers_footers_mode' ) ) {
			$url  = add_query_arg(
				array(
					'page' => 'hancode-headers-footers',
				),
				admin_url( 'options-general.php' )
			);
			$text = esc_html__( 'Settings', 'hancode' );
		}
		$custom = array();

		$custom['settings'] = sprintf(
			'<a href="%1$s">%2$s</a>',
			$url,
			$text
		);

		return array_merge( $custom, $links );
	}

	/**
	 * Hide menu items for pages that should be hidden.
	 * We're using the parent_file filter to improve compatibility with admin-menu-editor.
	 *
	 * @param string $parent_file The parent file.
	 *
	 * @return string
	 */
	public function hide_menus( $parent_file ) {

		foreach ( $this->hidden_pages as $page ) {
			remove_submenu_page( 'hancode', $page );
		}

		return $parent_file;
	}


	/**
	 * Set the per page option for the snippets list screen.
	 *
	 * @param $status
	 * @param $option
	 * @param $value
	 *
	 * @return mixed
	 */
	public function screen_options_set( $status, $option, $value ) {

		if ( isset( $_POST['hancode_screen_order_by'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			$order_by = sanitize_text_field( wp_unslash( $_POST['hancode_screen_order_by'] ) ); // phpcs:ignore WordPress.Security.NonceVerification
			update_user_option( get_current_user_id(), 'hancode_snippets_order_by', $order_by );
		}

		if ( isset( $_POST['hancode_screen_order'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
			$order_by = sanitize_text_field( wp_unslash( $_POST['hancode_screen_order'] ) ); // phpcs:ignore WordPress.Security.NonceVerification
			update_user_option( get_current_user_id(), 'hancode_snippets_order', $order_by );
		}

		if ( 'hancode_snippets_per_page' === $option ) {
			return absint( $value );
		}

		return $status;
	}
}
