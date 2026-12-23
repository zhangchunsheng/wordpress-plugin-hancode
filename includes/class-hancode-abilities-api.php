<?php
/**
 * WordPress Abilities API Integration for Hancode
 *
 * @package Hancode
 * @since 2.3.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Hancode_Abilities_API class.
 *
 * Registers abilities for WordPress 6.9+ Abilities API. Read-only abilities
 * let AI and automation tools query Hancode data safely. Abilities that
 * create or change snippets and site-wide code are opt-in and only
 * registered when the "AI & Automation Access" setting is enabled.
 */
class Hancode_Abilities_API {

	/**
	 * Constructor.
	 */
	public function __construct() {
		add_action( 'wp_abilities_api_categories_init', array( $this, 'register_categories' ) );
		add_action( 'wp_abilities_api_init', array( $this, 'register_abilities' ) );
		add_filter( 'wp_register_ability_args', array( $this, 'expose_to_mcp' ), 10, 2 );
	}

	/**
	 * Mark Hancode abilities public for MCP by default.
	 *
	 * The MCP Adapter only lists and runs abilities whose meta.mcp.public is true.
	 * An ability can still opt out by setting the flag itself.
	 *
	 * @param array  $args Ability registration arguments.
	 * @param string $name Ability name.
	 *
	 * @return array
	 */
	public function expose_to_mcp( $args, $name ) {
		if ( 0 === strpos( $name, 'hancode/' ) && ! isset( $args['meta']['mcp']['public'] ) ) {
			$args['meta']['mcp']['public'] = true;
		}

		return $args;
	}

	/**
	 * Whether the opt-in write abilities are enabled.
	 *
	 * @return bool
	 */
	public static function write_enabled() {
		/**
		 * Filters whether the write abilities are enabled.
		 *
		 * @param bool $enabled Whether the "AI & Automation Access" setting is on.
		 */
		return (bool) apply_filters( 'hancode_abilities_write_enabled', (bool) hancode()->settings->get_option( 'abilities_write_enabled', false ) );
	}

	/**
	 * Whether Hancode is running in Headers & Footers (simple) mode.
	 *
	 * @return bool
	 */
	public static function is_simple_mode() {
		return (bool) hancode()->settings->get_option( 'headers_footers_mode' );
	}

	/**
	 * Whether to register the Hancode abilities and categories in this request.
	 *
	 * @return bool
	 */
	public static function should_register() {
		/**
		 * Filters whether the Hancode abilities and their categories are registered, and so listed, in this request.
		 *
		 * @param bool $register Whether to register them.
		 */
		return (bool) apply_filters( 'hancode_register_abilities', true );
	}

	/**
	 * Register Hancode categories for the Abilities API.
	 *
	 * @return void
	 */
	public function register_categories() {
		if ( ! self::should_register() ) {
			return;
		}

		// Hancode Diagnostics category.
		wp_register_ability_category(
			'hancode-diagnostics',
			array(
				'label'       => __( 'Hancode Diagnostics', 'hancode' ),
				'description' => __( 'Abilities for checking snippet health', 'hancode' ),
			)
		);

		// Hancode Library category.
		wp_register_ability_category(
			'hancode-library',
			array(
				'label'       => __( 'Hancode Library', 'hancode' ),
				'description' => __( 'Abilities for searching pre-built templates', 'hancode' ),
			)
		);

		// Hancode Insights category.
		wp_register_ability_category(
			'hancode-insights',
			array(
				'label'       => __( 'Hancode Insights', 'hancode' ),
				'description' => __( 'Abilities for reading current snippet configurations', 'hancode' ),
			)
		);

		// Hancode Management category (opt-in write abilities).
		if ( self::write_enabled() ) {
			wp_register_ability_category(
				'hancode-management',
				array(
					'label'       => __( 'Hancode Management', 'hancode' ),
					'description' => __( 'Abilities for creating and changing snippets and site-wide code', 'hancode' ),
				)
			);
		}
	}

	/**
	 * Register all abilities.
	 *
	 * @return void
	 */
	public function register_abilities() {
		if ( ! self::should_register() ) {
			return;
		}

		// 1. List snippets.
		$this->register_list_snippets_ability();

		// 2. Detect snippet errors.
		$this->register_detect_snippet_errors_ability();

		// 3. Get error logs.
		$this->register_get_error_logs_ability();

		// 4. Search library.
		$this->register_search_library_ability();

		// 5. Get settings.
		$this->register_get_settings_ability();

		// Opt-in write abilities.
		if ( ! self::write_enabled() ) {
			return;
		}

		if ( class_exists( 'Hancode_Abilities_Headers_Footers' ) ) {
			( new Hancode_Abilities_Headers_Footers() )->register();
		}

		if ( ! self::is_simple_mode() && class_exists( 'Hancode_Abilities_Snippets' ) ) {
			( new Hancode_Abilities_Snippets() )->register();
		}
	}

	/**
	 * Register ability to list snippets.
	 *
	 * @return void
	 */
	private function register_list_snippets_ability() {
		wp_register_ability(
			'hancode/list-snippets',
			array(
				'label'               => __( 'List Code Snippets', 'hancode' ),
				'description'         => __( 'Provides a summary of all snippets and their active/inactive status', 'hancode' ),
				'category'            => 'hancode-diagnostics',
				'meta'                => array(
					'annotations'  => array(
						'readonly'    => true,
						'destructive' => false,
						'idempotent'  => true,
					),
					'show_in_rest' => true,
				),
				'input_schema'        => array(
					'type'       => 'object',
					'properties' => array(
						'status'    => array(
							'type'        => 'string',
							'enum'        => array( 'all', 'active', 'inactive' ),
							'description' => __( 'Filter by snippet status', 'hancode' ),
							'default'     => 'all',
						),
						'code_type' => array(
							'type'        => 'string',
							'enum'        => array( 'php', 'js', 'css', 'html', 'text', 'universal', 'blocks', 'scss' ),
							'description' => __( 'Filter by code type', 'hancode' ),
						),
						'tag'       => array(
							'type'        => 'string',
							'description' => __( 'Filter by tag', 'hancode' ),
						),
					),
				),
				'output_schema'       => array(
					'type'  => 'array',
					'items' => array(
						'type'       => 'object',
						'properties' => array(
							'id'          => array( 'type' => 'integer' ),
							'title'       => array( 'type' => 'string' ),
							'code_type'   => array( 'type' => 'string' ),
							'location'    => array( 'type' => 'string' ),
							'active'      => array( 'type' => 'boolean' ),
							'tags'        => array( 'type' => 'array' ),
							'has_error'   => array( 'type' => 'boolean' ),
							'last_update' => array( 'type' => 'string' ),
						),
					),
				),
				'execute_callback'    => array( $this, 'execute_list_snippets' ),
				'permission_callback' => array( $this, 'check_read_permission' ),
			)
		);
	}

	/**
	 * Register ability to detect snippet errors.
	 *
	 * @return void
	 */
	private function register_detect_snippet_errors_ability() {
		wp_register_ability(
			'hancode/detect-snippet-errors',
			array(
				'label'               => __( 'Detect Snippet Errors', 'hancode' ),
				'description'         => __( 'Checks if Hancode\'s error handler has flagged any active snippets', 'hancode' ),
				'category'            => 'hancode-diagnostics',
				'meta'                => array(
					'annotations'  => array(
						'readonly'    => true,
						'destructive' => false,
						'idempotent'  => true,
					),
					'show_in_rest' => true,
				),
				'input_schema'        => array(
					'type'       => 'object',
					'properties' => array(
						'snippet_id' => array(
							'type'        => 'integer',
							'description' => __( 'Snippet ID to check', 'hancode' ),
						),
					),
					'required'   => array( 'snippet_id' ),
				),
				'output_schema'       => array(
					'type'       => 'object',
					'properties' => array(
						'has_error'     => array( 'type' => 'boolean' ),
						'error_message' => array( 'type' => 'string' ),
						'error_line'    => array( 'type' => 'integer' ),
						'error_time'    => array( 'type' => 'integer' ),
						'error_url'     => array( 'type' => 'string' ),
					),
				),
				'execute_callback'    => array( $this, 'execute_detect_snippet_errors' ),
				'permission_callback' => array( $this, 'check_read_permission' ),
			)
		);
	}

	/**
	 * Register ability to get error logs.
	 *
	 * @return void
	 */
	private function register_get_error_logs_ability() {
		wp_register_ability(
			'hancode/get-error-logs',
			array(
				'label'               => __( 'Get Error Logs', 'hancode' ),
				'description'         => __( 'Provides the stack trace of recent snippet-related failures', 'hancode' ),
				'category'            => 'hancode-diagnostics',
				'meta'                => array(
					'annotations'  => array(
						'readonly'    => true,
						'destructive' => false,
						'idempotent'  => true,
					),
					'show_in_rest' => true,
				),
				'output_schema'       => array(
					'type'       => 'object',
					'properties' => array(
						'snippets_affected' => array( 'type' => 'integer' ),
						'log_files'         => array( 'type' => 'array' ),
					),
				),
				'execute_callback'    => array( $this, 'execute_get_error_logs' ),
				'permission_callback' => array( $this, 'check_admin_permission' ),
			)
		);
	}

	/**
	 * Register ability to search library.
	 *
	 * @return void
	 */
	private function register_search_library_ability() {
		wp_register_ability(
			'hancode/search-library',
			array(
				'label'               => __( 'Search Hancode Library', 'hancode' ),
				'description'         => __( 'Queries the Hancode Cloud Library for snippets matching a keyword', 'hancode' ),
				'category'            => 'hancode-library',
				'meta'                => array(
					'annotations'  => array(
						'readonly'    => true,
						'destructive' => false,
						'idempotent'  => true,
					),
					'show_in_rest' => true,
				),
				'input_schema'        => array(
					'type'       => 'object',
					'properties' => array(
						'keyword' => array(
							'type'        => 'string',
							'description' => __( 'Search keyword', 'hancode' ),
						),
					),
					'required'   => array( 'keyword' ),
				),
				'output_schema'       => array(
					'type'  => 'array',
					'items' => array(
						'type'       => 'object',
						'properties' => array(
							'id'          => array( 'type' => 'string' ),
							'title'       => array( 'type' => 'string' ),
							'description' => array( 'type' => 'string' ),
							'category'    => array( 'type' => 'string' ),
							'tags'        => array( 'type' => 'array' ),
						),
					),
				),
				'execute_callback'    => array( $this, 'execute_search_library' ),
				'permission_callback' => array( $this, 'check_read_permission' ),
			)
		);
	}

	/**
	 * Register ability to get settings.
	 *
	 * @return void
	 */
	private function register_get_settings_ability() {
		wp_register_ability(
			'hancode/get-settings',
			array(
				'label'               => __( 'Get Hancode Settings', 'hancode' ),
				'description'         => __( 'Reads global settings (e.g., "Safe Mode" status)', 'hancode' ),
				'category'            => 'hancode-insights',
				'meta'                => array(
					'annotations'  => array(
						'readonly'    => true,
						'destructive' => false,
						'idempotent'  => true,
					),
					'show_in_rest' => true,
				),
				'output_schema'       => array(
					'type'       => 'object',
					'properties' => array(
						'version'          => array( 'type' => 'string' ),
						'error_logging'    => array( 'type' => 'boolean' ),
						'safe_mode_active' => array( 'type' => 'boolean' ),
					),
				),
				'execute_callback'    => array( $this, 'execute_get_settings' ),
				'permission_callback' => array( $this, 'check_admin_permission' ),
			)
		);
	}

	// ========================================
	// PERMISSION CALLBACKS
	// ========================================

	/**
	 * Check if user has permission to read Hancode data.
	 *
	 * @return bool
	 */
	public function check_read_permission() {
		return current_user_can( 'hancode_edit_snippets' );
	}

	/**
	 * Check if user has admin permission.
	 *
	 * @return bool
	 */
	public function check_admin_permission() {
		/**
		 * Filters whether the current user may run the Hancode admin abilities.
		 *
		 * @param bool $allowed Whether the user can manage options.
		 */
		return (bool) apply_filters( 'hancode_abilities_admin_permission', current_user_can( 'manage_options' ) );
	}

	// ========================================
	// EXECUTION METHODS
	// ========================================

	/**
	 * Execute list snippets.
	 *
	 * @param array $input Input parameters.
	 *
	 * @return array
	 */
	public function execute_list_snippets( $input ) {
		$args = array(
			'post_type'      => 'hancode',
			'posts_per_page' => - 1,
			'post_status'    => array( 'publish', 'draft' ),
		);

		// Apply status filter.
		if ( ! empty( $input['status'] ) && 'all' !== $input['status'] ) {
			$args['post_status'] = 'active' === $input['status'] ? 'publish' : 'draft';
		}

		// Apply code type filter.
		if ( ! empty( $input['code_type'] ) ) {
			$args['tax_query'] = array(
				array(
					'taxonomy' => 'hancode_type',
					'field'    => 'slug',
					'terms'    => sanitize_text_field( $input['code_type'] ),
				),
			);
		}

		// Apply tag filter.
		if ( ! empty( $input['tag'] ) ) {
			if ( ! isset( $args['tax_query'] ) ) {
				$args['tax_query'] = array();
			}
			$args['tax_query'][] = array(
				'taxonomy' => 'hancode_tags',
				'field'    => 'slug',
				'terms'    => sanitize_text_field( $input['tag'] ),
			);
		}

		$snippets = get_posts( $args );
		$result   = array();

		foreach ( $snippets as $post ) {
			$snippet    = new Hancode_Snippet( $post->ID );
			$last_error = $snippet->get_last_error();

			$result[] = array(
				'id'          => $snippet->get_id(),
				'title'       => $snippet->get_title(),
				'code_type'   => $snippet->get_code_type(),
				'location'    => $snippet->get_location(),
				'active'      => $snippet->is_active(),
				'tags'        => $snippet->get_tags(),
				'has_error'   => ! empty( $last_error ),
				'last_update' => get_the_modified_date( 'c', $post ),
				// IMPORTANT: Do NOT include 'code' field for security.
			);
		}

		return $result;
	}

	/**
	 * Execute detect snippet errors.
	 *
	 * @param array $input Input parameters.
	 *
	 * @return array|WP_Error
	 */
	public function execute_detect_snippet_errors( $input ) {
		$snippet_id = absint( $input['snippet_id'] );
		$snippet    = new Hancode_Snippet( $snippet_id );

		if ( ! $snippet->get_id() ) {
			return new WP_Error(
				'snippet_not_found',
				__( 'Snippet not found', 'hancode' ),
				array( 'status' => 404 )
			);
		}

		$last_error = $snippet->get_last_error();

		return array(
			'has_error'     => ! empty( $last_error ),
			'error_message' => ! empty( $last_error['message'] ) ? $last_error['message'] : '',
			'error_line'    => ! empty( $last_error['error_line'] ) ? (int) $last_error['error_line'] : 0,
			'error_time'    => ! empty( $last_error['time'] ) ? (int) $last_error['time'] : 0,
			'error_url'     => ! empty( $last_error['url'] ) ? esc_url( $last_error['url'] ) : '',
		);
	}

	/**
	 * Execute get error logs.
	 *
	 * @param array|null $input Input parameters (optional, not used).
	 *
	 * @return array
	 */
	public function execute_get_error_logs( $input = null ) {
		$logs = hancode()->logger->get_logs();

		return array(
			'snippets_affected' => hancode()->error->get_error_count(),
			'log_files'         => $logs,
		);
	}

	/**
	 * Load the library classes when they are not available yet (they are not loaded outside the admin).
	 *
	 * @return void
	 */
	public static function ensure_library_loaded() {
		if ( isset( hancode()->library ) && is_object( hancode()->library ) ) {
			return;
		}
		if ( ! class_exists( 'Hancode_File_Cache' ) ) {
			require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-file-cache.php';
		}
		if ( ! class_exists( 'Hancode_Library' ) ) {
			require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-library.php';
		}
		if ( ! class_exists( 'Hancode_Library_Auth' ) ) {
			require_once HANCODE_PLUGIN_PATH . 'includes/class-hancode-library-auth.php';
		}
		hancode()->file_cache   = new Hancode_File_Cache();
		hancode()->library      = new Hancode_Library();
		hancode()->library_auth = new Hancode_Library_Auth();
	}

	/**
	 * Execute search library.
	 *
	 * @param array $input Input parameters.
	 *
	 * @return array|WP_Error
	 */
	public function execute_search_library( $input ) {
		$keyword = sanitize_text_field( $input['keyword'] );

		self::ensure_library_loaded();

		// Use the library's search method.
		if ( method_exists( hancode()->library, 'search_snippets' ) ) {
			$results = hancode()->library->search_snippets( $keyword );
		} else {
			$data         = hancode()->library->get_data();
			$all_snippets = $data['snippets'];
			$results      = array();

			foreach ( $all_snippets as $snippet ) {
				if (
					stripos( $snippet['title'], $keyword ) !== false ||
					( isset( $snippet['note'] ) && stripos( $snippet['note'], $keyword ) !== false )
				) {
					$results[] = $snippet;
				}
			}
		}

		// Format results for output.
		$formatted_results = array();
		foreach ( $results as $snippet ) {
			$formatted_results[] = array(
				'id'          => isset( $snippet['library_id'] ) ? (string) $snippet['library_id'] : ( isset( $snippet['id'] ) ? (string) $snippet['id'] : '' ),
				'title'       => isset( $snippet['title'] ) ? $snippet['title'] : '',
				'description' => isset( $snippet['note'] ) ? $snippet['note'] : '',
				'category'    => isset( $snippet['categories'][0] ) ? $snippet['categories'][0] : '',
				'tags'        => isset( $snippet['tags'] ) ? $snippet['tags'] : array(),
			);
		}

		return $formatted_results;
	}

	/**
	 * Execute get settings.
	 *
	 * @param array|null $input Input parameters (optional, not used).
	 *
	 * @return array
	 */
	public function execute_get_settings( $input = null ) {
		return array(
			'version'          => HANCODE_VERSION,
			'error_logging'    => hancode()->logger->is_enabled(),
			'safe_mode_active' => $this->is_safe_mode_active(),
		);
	}

	/**
	 * Check if Hancode Safe Mode is currently active.
	 *
	 * Safe Mode in Hancode is a per-request feature activated via the 'hancode-safe-mode'
	 * query parameter. When active, all snippet execution is disabled for that request.
	 * It's primarily used for debugging when a snippet causes issues.
	 *
	 * @return bool
	 */
	private function is_safe_mode_active() {
		// Safe Mode is determined by the presence of the query param and user capability.
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended
		if ( ! isset( $_GET['hancode-safe-mode'] ) ) {
			return false;
		}

		// Only authenticated users with proper capability can use safe mode.
		return current_user_can( 'hancode_activate_snippets' );
	}
}

new Hancode_Abilities_API();
