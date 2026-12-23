<?php
/**
 * Plugin Name: 彭城汉码
 * Plugin URI: https://github.com/zhangchunsheng/wordpress-plugin-hancode
 * Version: 0.0.1
 * Requires at least: 5.0
 * Requires PHP: 7.0
 * Tested up to: 7.2
 * Author: 彭城汉码
 * Author URI: https://github.com/zhangchunsheng
 * Description: 彭城汉码（Hancode）是一款 WordPress 代码管理插件，支持页眉页脚脚本、PHP/HTML/JavaScript/CSS 代码片段、条件逻辑、自动插入、代码生成器及导入导出。
 * License: GPLv2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 *
 * Text Domain:         hancode
 * Domain Path:         /languages
 *
 * Based on Pengcheng 0.0.1.
 *
 * @package Hancode
 */

/*
	Copyright 2026 彭城汉码

	This program is free software; you can redistribute it and/or modify
	it under the terms of the GNU General Public License, version 2, as
	published by the Free Software Foundation.

	This program is distributed in the hope that it will be useful,
	but WITHOUT ANY WARRANTY; without even the implied warranty of
	MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
	GNU General Public License for more details.

	You should have received a copy of the GNU General Public License
	along with this program; if not, write to the Free Software
	Foundation, Inc., 51 Franklin St, Fifth Floor, Boston, MA  02110-1301  USA
*/

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Don't allow multiple versions to be active.
if ( function_exists( 'Hancode' ) ) {

	if ( ! function_exists( 'hancode_just_activated' ) ) {
		/**
		 * Store temporarily that Hancode was activated.
		 * This is needed because WP does a redirect after activation and
		 * we need to preserve this state to know whether user activated Hancode or not.
		 */
		function hancode_just_activated() {

			set_transient( 'hancode_just_activated', true );
		}
	}
	add_action( 'activate_' . plugin_basename( __FILE__ ), 'hancode_just_activated' );

	if ( ! function_exists( 'hancode_just_deactivated' ) ) {
		/**
		 * Store temporarily that Hancode was deactivated.
		 * Convert temporary "activated" value to a global variable,
		 * so it is available through the request. Remove from the storage.
		 */
		function hancode_just_deactivated() {

			global $hancode_just_activated, $hancode_just_deactivated;

			$hancode_just_activated   = (bool) get_transient( 'hancode_just_activated' );
			$hancode_just_deactivated = true;

			delete_transient( 'hancode_just_activated' );
		}
	}
	add_action( 'deactivate_' . plugin_basename( __FILE__ ), 'hancode_just_deactivated' );

	if ( ! function_exists( 'hancode_deactivate' ) ) {
		/**
		 * Deactivate Hancode if another Hancode version is already activated.
		 */
		function hancode_deactivate() {

			$plugin = plugin_basename( __FILE__ );

			deactivate_plugins( $plugin );

			do_action( 'hancode_plugin_deactivated', $plugin );
		}
	}
	add_action( 'admin_init', 'hancode_deactivate' );

	if ( ! function_exists( 'hancode_conflict_notice' ) ) {
		/**
		 * Display the notice after deactivation when another version is still active.
		 */
		function hancode_conflict_notice() {

			global $hancode_just_activated, $hancode_just_deactivated;

			if (
				empty( $hancode_just_activated ) ||
				empty( $hancode_just_deactivated )
			) {
				return;
			}

			printf(
				'<div class="notice notice-warning">
					<p>%1$s</p>
					<p>%2$s</p>
				</div>',
				esc_html__( '注意！', 'hancode' ),
				esc_html__( '站点已启用彭城汉码的其他版本。为避免重复执行代码，当前版本已自动停用。请先停用其他版本，再重新启用当前版本。', 'hancode' )
			);

			if ( isset( $_GET['activate'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
				unset( $_GET['activate'] ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			}

			unset( $hancode_just_activated, $hancode_just_deactivated );
		}
	}
	add_action( 'admin_notices', 'hancode_conflict_notice' );

	// Do not process the plugin code further.
	return;
}

/**
 * Main Hancode Class
 */
class Hancode {

	/**
	 * Holds the instance of the plugin.
	 *
	 * @since 2.0.0
	 *
	 * @var Hancode The one true Hancode
	 */
	private static $instance;

	/**
	 * Plugin version.
	 *
	 * @since 2.0.0
	 *
	 * @var string
	 */
	public $version = '';

	/**
	 * The auto-insert instance.
	 *
	 * @var Hancode_Auto_Insert
	 */
	public $auto_insert;

	/**
	 * The snippet execution instance.
	 *
	 * @var Hancode_Snippet_Execute
	 */
	public $execute;

	/**
	 * The error handling instance.
	 *
	 * @var Hancode_Error
	 */
	public $error;

	/**
	 * The conditional logic instance.
	 *
	 * @var Hancode_Conditional_Logic
	 */
	public $conditional_logic;

	/**
	 * The conditional logic instance.
	 *
	 * @var Hancode_Snippet_Cache
	 */
	public $cache;

	/**
	 * The snippet library.
	 *
	 * @var Hancode_Library
	 */
	public $library;

	/**
	 * The Snippet Generator.
	 *
	 * @var Hancode_Generator
	 */
	public $generator;

	/**
	 * The plugin settings.
	 *
	 * @var Hancode_Settings
	 */
	public $settings;

	/**
	 * The plugin importers.
	 *
	 * @var Hancode_Importers
	 */
	public $importers;
	/**
	 * The file cache class.
	 *
	 * @var Hancode_File_Cache
	 */
	public $file_cache;

	/**
	 * The notifications instance (admin-only).
	 *
	 * @var Hancode_Notifications
	 */
	public $notifications;

	/**
	 * The admin page loader.
	 *
	 * @var Hancode_Admin_Page_Loader
	 */
	public $admin_page_loader;

	/**
	 * The rotating cross-promo submenu slot.
	 *
	 * @var Hancode_Promo_Rotation
	 */
	public $promo_rotation;

	/**
	 * The library auth instance.
	 *
	 * @var Hancode_Library_Auth
	 */
	public $library_auth;

	/**
	 * The admin notices instance.
	 *
	 * @var Hancode_Notice
	 */
	public $notice;

	/**
	 * Instance for logging errors.
	 *
	 * @var Hancode_File_Logger
	 */
	public $logger;

	/**
	 * Load the smart tags.
	 *
	 * @var Hancode_Smart_Tags
	 */
	public $smart_tags;

	/**
	 * Main instance of Hancode.
	 *
	 * @return Hancode
	 * @since 2.0.0
	 */
	public static function instance() {
		if ( ! isset( self::$instance ) && ! ( self::$instance instanceof Hancode ) ) {
			self::$instance = new Hancode();
		}

		return self::$instance;
	}

	/**
	 * Constructor.
	 */
	private function __construct() {
		$this->setup_constants();
		$this->includes();
		add_action( 'plugins_loaded', array( $this, 'load_components' ), - 1 );
	}

	/**
	 * Set up global constants.
	 *
	 * @return void
	 */
	private function setup_constants() {

		define( 'HANCODE_FILE', __FILE__ );

		$plugin_headers = get_file_data( HANCODE_FILE, array( 'version' => 'Version' ) );

		define( 'HANCODE_VERSION', $plugin_headers['version'] );
		define( 'HANCODE_PLUGIN_BASENAME', plugin_basename( HANCODE_FILE ) );
		define( 'HANCODE_PLUGIN_URL', plugin_dir_url( HANCODE_FILE ) );
		define( 'HANCODE_PLUGIN_PATH', plugin_dir_path( HANCODE_FILE ) );

		$this->version = HANCODE_VERSION;
	}

	/**
	 * Require the files needed for the plugin.
	 *
	 * @return void
	 */
	private function includes() {
		// Load the safe mode logic first.
		require_once HANCODE_PLUGIN_PATH . 'includes/safe-mode.php';
		// Plugin helper functions.
		require_once HANCODE_PLUGIN_PATH . 'includes/helpers.php';
		// Functions for global headers & footers output.
		require_once HANCODE_PLUGIN_PATH . 'includes/global-output.php';
		// Use the old class name for backwards compatibility.
		require_once HANCODE_PLUGIN_PATH . 'includes/legacy.php';
		// Add backwards compatibility for older versions of PHP or WP.
		require_once HANCODE_PLUGIN_PATH . 'includes/compat.php';
		// Register code snippets post type.
		require_once HANCODE_PLUGIN_PATH . 'includes/post-type.php';
		// The snippet class.
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-snippet.php';
		// Auto-insert options.
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-auto-insert.php';
		// Execute snippets.
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-snippet-execute.php';
		// Handle PHP errors.
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-error.php';
		// [hancode] shortcode.
		require_once HANCODE_PLUGIN_PATH . 'includes/shortcode.php';
		// Conditional logic.
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-conditional-logic.php';
		// Snippet Cache.
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-snippet-cache.php';
		// Settings class.
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-settings.php';
		// Custom capabilities.
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-capabilities.php';
		// Map capabilities for backwards compatibility.
		require_once HANCODE_PLUGIN_PATH . 'includes/capabilities.php';
		// Install routines.
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-install.php';
		// Logging class.
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-file-logger.php';
		// Smart tags class.
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-smart-tags.php';
		// Admin bar info class.
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-admin-bar-info.php';
		// Preview frame handler for live CSS preview.
		require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-preview-frame.php';
		// Shared snippet input preparation.
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-snippet-input.php';
		// Shared guards for write abilities.
		require_once HANCODE_PLUGIN_PATH . 'includes/abilities/trait-hancode-abilities-guards.php';
		// Snippet write abilities.
		require_once HANCODE_PLUGIN_PATH . 'includes/abilities/class-hancode-abilities-snippets.php';
		// Header and footer write abilities.
		require_once HANCODE_PLUGIN_PATH . 'includes/abilities/class-hancode-abilities-headers-footers.php';
		// Abilities API Integration (WordPress 6.9+).
		require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-abilities-api.php';

		if ( is_admin() || ( defined( 'DOING_CRON' ) && DOING_CRON ) ) {
			require_once HANCODE_PLUGIN_PATH . 'includes/icons.php'; // This is not needed in the frontend atm.
			// Code Editor class.
			require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-code-editor.php';
			require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-admin-page-loader.php';
			require_once HANCODE_PLUGIN_PATH . 'includes/admin/admin-scripts.php';
			require_once HANCODE_PLUGIN_PATH . 'includes/admin/admin-ajax-handlers.php';
			// Always used just in the backend.
			require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-generator.php';
			// Snippet Library.
			require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-library.php';
			// Authentication for the library site.
			require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-library-auth.php';
			// Packs feature.
			require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-packs.php';
			require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-packs-view.php';
			// Importers.
			require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-importers.php';
			// File cache.
			require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-file-cache.php';
			// The docs.
			require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-docs.php';
			// Notifications class.
			require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-notifications.php';
			// Metabox class.
			require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-metabox-snippets.php';
			// Metabox class.
			require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-admin-notice.php';
			// Ask for some love.
			require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-review.php';
			// Suggest free plugins.
			require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-suggested-plugins.php';
			require_once HANCODE_PLUGIN_PATH . 'includes/admin/class-hancode-promo-rotation.php';
		}

		// Load lite-specific files.
		require_once HANCODE_PLUGIN_PATH . 'includes/lite/loader.php';
	}

	/**
	 * Load the Generator on demand.
	 *
	 * @return Hancode_Generator
	 */
	public function generator() {
		if ( ! isset( $this->generator ) ) {
			$this->generator = new Hancode_Generator();
		}
		return $this->generator;
	}

	/**
	 * Load components in the main plugin instance.
	 *
	 * @return void
	 */
	public function load_components() {
		$this->auto_insert       = new Hancode_Auto_Insert();
		$this->execute           = new Hancode_Snippet_Execute();
		$this->error             = new Hancode_Error();
		$this->conditional_logic = new Hancode_Conditional_Logic();
		$this->cache             = new Hancode_Snippet_Cache();
		$this->settings          = new Hancode_Settings();
		$this->logger            = new Hancode_File_Logger();

		if ( is_admin() || ( defined( 'DOING_CRON' ) && DOING_CRON ) ) {
			$this->file_cache        = new Hancode_File_Cache();
			$this->library           = new Hancode_Library();
			$this->library_auth      = new Hancode_Library_Auth();
			$this->importers         = new Hancode_Importers();
			$this->notifications     = new Hancode_Notifications();
			$this->promo_rotation    = new Hancode_Promo_Rotation();
			$this->admin_page_loader = new Hancode_Admin_Page_Loader_Lite();
			$this->notice            = new Hancode_Notice();
			$this->smart_tags        = new Hancode_Smart_Tags_Lite();
			// Usage tracking class.
			new Hancode_Usage_Tracking_Lite();
			// Suggested plugins.
			new Hancode_Suggested_Plugins();
		}

		new Hancode_Admin_Bar_Info();

		do_action( 'hancode_loaded' );

		// Load the pluggable functions late to allow plugins to hook in.
		require_once HANCODE_PLUGIN_PATH . 'includes/pluggable.php';
	}
}

require_once dirname( __FILE__ ) . '/includes/ihaf.php';

Hancode();
