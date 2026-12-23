<?php
/**
 * Opt-in header and footer abilities: read and update the site-wide code.
 *
 * @package Hancode
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Hancode_Abilities_Headers_Footers.
 */
class Hancode_Abilities_Headers_Footers {

	use Hancode_Abilities_Guards;

	/**
	 * The sections, in the order the options are written. The revision hook runs when the body option
	 * is updated, so the body must come last.
	 *
	 * @var string[]
	 */
	private $sections = array( 'header', 'footer', 'body' );

	/**
	 * Register the header and footer abilities.
	 *
	 * @return void
	 */
	public function register() {
		$this->register_get_headers_footers_ability();
		$this->register_update_headers_footers_ability();
	}

	/**
	 * Output schema shared by both abilities.
	 *
	 * @return array
	 */
	private function code_properties() {
		return array(
			'header' => array( 'type' => 'string' ),
			'body'   => array( 'type' => 'string' ),
			'footer' => array( 'type' => 'string' ),
		);
	}

	/**
	 * Register ability to read the headers and footers.
	 *
	 * @return void
	 */
	private function register_get_headers_footers_ability() {
		wp_register_ability(
			'hancode/get-headers-footers',
			array(
				'label'               => __( 'Get Headers & Footers', 'hancode' ),
				'description'         => __( 'Returns the site-wide header, body and footer code', 'hancode' ),
				'category'            => 'hancode-management',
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
					'properties' => array_merge(
						$this->code_properties(),
						array(
							'body_supported' => array( 'type' => 'boolean' ),
							'testing_mode'   => array( 'type' => 'boolean' ),
						)
					),
				),
				'execute_callback'    => array( $this, 'execute_get_headers_footers' ),
				'permission_callback' => array( $this, 'check_permission' ),
			)
		);
	}

	/**
	 * Register ability to update the headers and footers.
	 *
	 * @return void
	 */
	private function register_update_headers_footers_ability() {
		wp_register_ability(
			'hancode/update-headers-footers',
			array(
				'label'               => __( 'Update Headers & Footers', 'hancode' ),
				'description'         => __( 'Adds to or replaces the site-wide header, body and footer code. At least one section is required', 'hancode' ),
				'category'            => 'hancode-management',
				'meta'                => array(
					'annotations'  => array(
						'readonly'    => false,
						'destructive' => true,
						'idempotent'  => false,
					),
					'show_in_rest' => true,
				),
				'input_schema'        => array(
					'type'       => 'object',
					'properties' => array(
						'header' => array(
							'type'        => 'string',
							'description' => __( 'Code for the header, printed in the head section', 'hancode' ),
						),
						'body'   => array(
							'type'        => 'string',
							'description' => __( 'Code printed right after the opening body tag', 'hancode' ),
						),
						'footer' => array(
							'type'        => 'string',
							'description' => __( 'Code for the footer, printed before the closing body tag', 'hancode' ),
						),
						'mode'   => array(
							'type'        => 'string',
							'enum'        => array( 'append', 'replace' ),
							'default'     => 'append',
							'description' => __( 'append adds the code on a new line after the existing code, replace overwrites it', 'hancode' ),
						),
					),
				),
				'output_schema'       => array(
					'type'       => 'object',
					'properties' => $this->code_properties(),
				),
				'execute_callback'    => array( $this, 'execute_update_headers_footers' ),
				'permission_callback' => array( $this, 'check_permission' ),
			)
		);
	}

	/**
	 * Check that the user can change the site-wide code, as the Headers & Footers page does.
	 *
	 * @return bool
	 */
	public function check_permission() {
		return current_user_can( 'unfiltered_html' ) && current_user_can( 'hancode_activate_snippets' );
	}

	/**
	 * Read a section as the admin page shows it (the options are stored slashed).
	 *
	 * @param string $section header, body or footer.
	 *
	 * @return string
	 */
	private function read_section( $section ) {
		return (string) wp_unslash( get_option( 'ihaf_insert_' . $section, '' ) );
	}

	/**
	 * Get all sections.
	 *
	 * @return array
	 */
	private function read_all() {
		return array(
			'header' => $this->read_section( 'header' ),
			'body'   => $this->read_section( 'body' ),
			'footer' => $this->read_section( 'footer' ),
		);
	}

	/**
	 * Execute get headers and footers.
	 *
	 * @param array|null $input Input parameters (not used).
	 *
	 * @return array
	 */
	public function execute_get_headers_footers( $input = null ) {
		return array_merge(
			$this->read_all(),
			array(
				'body_supported' => function_exists( 'wp_body_open' ),
				'testing_mode'   => hancode_testing_mode_enabled(),
			)
		);
	}

	/**
	 * Execute update headers and footers.
	 *
	 * @param array $input Input parameters.
	 *
	 * @return array|WP_Error
	 */
	public function execute_update_headers_footers( $input ) {
		$input    = is_array( $input ) ? $input : array();
		$provided = array();
		foreach ( $this->sections as $section ) {
			if ( isset( $input[ $section ] ) && is_string( $input[ $section ] ) ) {
				$provided[ $section ] = $input[ $section ];
			}
		}

		if ( empty( $provided ) ) {
			return new WP_Error(
				'hancode_missing_input',
				__( 'Provide at least one of header, body or footer.', 'hancode' ),
				array( 'status' => 400 )
			);
		}

		$testing_mode = $this->testing_mode_error();
		if ( $testing_mode ) {
			return $testing_mode;
		}

		// Remote-only mode: site code is managed from the Hancode Library, not changed locally.
		if ( class_exists( 'Hancode_Access' ) && method_exists( 'Hancode_Access', 'remote_only' ) && Hancode_Access::remote_only() ) {
			return new WP_Error(
				'hancode_forbidden',
				__( 'Code on this site is managed from the Hancode Library. Make your changes there and deploy them to this site.', 'hancode' ),
				array( 'status' => 403 )
			);
		}

		$append = ! isset( $input['mode'] ) || 'replace' !== $input['mode'];
		$values = $this->read_all();
		foreach ( $provided as $section => $code ) {
			if ( $append && '' !== trim( $values[ $section ] ) ) {
				$values[ $section ] .= "\n" . $code;
			} else {
				$values[ $section ] = $code;
			}
		}

		// Write every section, header and footer first and body last: the revision hook receives all
		// three values when the body option is updated. Sections that were not provided are written back as
		// they are stored, which WordPress skips when nothing changed.
		foreach ( $this->sections as $section ) {
			$option = 'ihaf_insert_' . $section;
			if ( isset( $provided[ $section ] ) ) {
				update_option( $option, wp_slash( $values[ $section ] ) );
			} else {
				update_option( $option, get_option( $option ) );
			}
		}

		/** This filter is documented in includes/admin/pages/class-hancode-admin-page-headers-footers.php */
		if ( apply_filters( 'hancode_clear_cache_on_global_save', true ) ) {
			hancode_clear_all_plugins_page_cache( 'global' );
		}

		return $this->read_all();
	}
}
