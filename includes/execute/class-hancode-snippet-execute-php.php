<?php
/**
 * Execute php snippets and return their output.
 *
 * @package hancode
 */

/**
 * Hancode_Snippet_Execute_PHP class.
 */
class Hancode_Snippet_Execute_PHP extends Hancode_Snippet_Execute_Type {

	/**
	 * The snippet type, PHP for this one.
	 *
	 * @var string
	 */
	public $type = 'php';

	/**
	 * Grab snippet code and return its output.
	 *
	 * @return string
	 */
	protected function prepare_snippet_output() {
		$code = $this->get_snippet_code();
		// If we're doing the activation, unslash the code similar to how it will be unslashed before saving in wp_insert_post.
		if ( hancode()->execute->is_doing_activation() && hancode()->execute->is_activation_code_slashed() ) {
			$code = wp_unslash( $code );
		}

		return hancode()->execute->safe_execute_php( $code, $this->snippet );
	}
}
