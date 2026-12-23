<?php
/**
 * Class to auto-insert snippets site-wide.
 *
 * @package hancode
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Hancode_Auto_Insert_Single.
 */
class Hancode_Auto_Insert_Everywhere extends Hancode_Auto_Insert_Type {

	/**
	 * The type unique name (slug).
	 *
	 * @var string
	 */
	public $name = 'everywhere';

	/**
	 * The category of this type.
	 *
	 * @var string
	 */
	public $category = 'global';

	/**
	 * This should is only available for PHP scripts.
	 *
	 * @var string
	 */
	public $code_type = 'php';

	/**
	 * Load the available options and labels.
	 *
	 * @return void
	 */
	public function init() {
		$this->locations = array(
			'everywhere'    => array(),
			'frontend_only' => array(),
			'admin_only'    => array(),
			'frontend_cl'   => array(),
			'on_demand'     => array(),
		);
	}

	/**
	 * Load the label.
	 *
	 * @return void
	 */
	public function load_label() {
		$this->label = __( 'PHP Snippets Only', 'hancode' );
	}

	/**
	 * Load the available locations.
	 *
	 * @return void
	 */
	public function load_locations() {
		$this->locations = array(
			'everywhere'    => array(
				'label'       => esc_html__( 'Run Everywhere', 'hancode' ),
				'description' => esc_html__( 'Snippet gets executed everywhere on your website.', 'hancode' ),
			),
			'frontend_only' => array(
				'label'       => esc_html__( 'Frontend Only', 'hancode' ),
				'description' => esc_html__( 'Snippet gets executed only in the frontend of the website.', 'hancode' ),
			),
			'admin_only'    => array(
				'label'       => esc_html__( 'Admin Only', 'hancode' ),
				'description' => esc_html__( 'The snippet only gets executed in the wp-admin area.', 'hancode' ),
			),
			'frontend_cl'   => array(
				'label'       => esc_html__( 'Frontend Conditional Logic', 'hancode' ),
				'description' => esc_html__( 'Ideal for running the snippet later with conditional logic rules in the frontend.', 'hancode' ),
			),
			'on_demand'     => array(
				'label'       => esc_html__( 'On Demand', 'hancode' ),
				'description' => esc_html__( 'Execute this snippet on demand or programmatically just when you need it.', 'hancode' ),
			),
		);
	}

	/**
	 * Execute snippets.
	 *
	 * @return void
	 */
	public function run_snippets() {
		$snippets       = $this->get_snippets_for_location( 'everywhere' );
		$line_reference = array();
		$code           = array();
		$last_line      = 0;
		$last_snippet   = null;

		if ( is_admin() ) {
			$snippets = array_merge( $snippets, $this->get_snippets_for_location( 'admin_only' ) );
		}

		// Merge all the code into 1, so we can track on which line the error occurs, if any.
		foreach ( $snippets as $snippet ) {
			// Use the Hancode_Snippet_Execute_Type filters here for compatibility with class even though we're skipping it for these particular locations.
			$snippet_code = apply_filters( 'hancode_snippet_output_php', $snippet->get_code(), $snippet );
			$snippet_code = apply_filters( 'hancode_snippet_output', $snippet_code, $snippet );
			// Let's see how many lines the code has.
			$lines = substr_count( $snippet_code, PHP_EOL );
			// Let's keep a record of the start and end line of each snippet.
			$last_line ++;
			$line_reference[ $snippet->get_id() ] = array(
				'start' => $last_line,
				'end'   => $last_line + $lines,
			);
			$last_line                            = $last_line + $lines;
			$code[]                               = $snippet_code;
			$last_snippet                         = $snippet;
		}
		if ( ! empty( $code ) ) {
			// Implode all the code and execute it.
			$code = implode( PHP_EOL, $code );
			// Execute the code.
			hancode()->execute->safe_execute_php( $code, $last_snippet, $line_reference );
		}

		if ( ! is_admin() ) {
			$snippets = $this->get_snippets_for_location( 'frontend_only' );
			foreach ( $snippets as $snippet ) {
				hancode()->execute->get_snippet_output( $snippet );
			}
		}
	}

	/**
	 * Execute snippets on the init hook to allow using more Conditional Logic options.
	 *
	 * @return void
	 */
	public function run_init_snippets() {
		$snippets = $this->get_snippets_for_location( 'frontend_cl' );
		foreach ( $snippets as $snippet ) {
			hancode()->execute->get_snippet_output( $snippet );
		}
	}

	/**
	 * Override the default hook and short-circuit any other conditions
	 * checks as these snippets will run everywhere.
	 *
	 * @return void
	 */
	protected function add_start_hook() {
		add_action( 'plugins_loaded', array( $this, 'run_snippets' ), 5 );
		add_action( 'wp', array( $this, 'run_init_snippets' ) );
	}
}

new Hancode_Auto_Insert_Everywhere();
