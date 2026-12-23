<?php
/**
 * Class that handles conditional logic related to users.
 *
 * @package Hancode
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * The Hancode_Conditional_User class.
 */
class Hancode_Conditional_User extends Hancode_Conditional_Type {

	/**
	 * The type unique name (slug).
	 *
	 * @var string
	 */
	public $name = 'user';

	/**
	 * The category of this type.
	 *
	 * @var string
	 */
	public $category = 'who';

	/**
	 * Set the translatable label.
	 *
	 * @return void
	 */
	protected function set_label() {
		$this->label = __( 'User', 'hancode' );
	}

	/**
	 * Load evaluation-only options (without translations) for frontend use.
	 * This method is called when translations are not yet loaded to avoid WP 6.7 notices.
	 *
	 * @return void
	 */
	public function load_evaluation_options() {
		$this->options = array(
			'logged_in' => array(
				'callback' => 'is_user_logged_in',
			),
			'user_role' => array(
				'callback' => array( $this, 'get_user_role' ),
			),
		);
	}

	/**
	 * Set the type options for the admin mainly.
	 *
	 * @return void
	 */
	public function load_type_options() {
		$this->options = array(
			'logged_in' => array(
				'label'       => __( 'Logged-in', 'hancode' ),
				'description' => __( 'Check if your site visitor is logged in.', 'hancode' ),
				'type'        => 'select',
				'options'     => array(
					array(
						'label' => __( 'True', 'hancode' ),
						'value' => true,
					),
					array(
						'label' => __( 'False', 'hancode' ),
						'value' => false,
					),
				),
				'callback'    => 'is_user_logged_in',
			),
			'user_role' => array(
				'label'       => __( 'User Role', 'hancode' ),
				'description' => __( 'Target a specific user role.', 'hancode' ),
				'type'        => 'select',
				'options'     => $this->get_options_user_roles(),
				'callback'    => array( $this, 'get_user_role' ),
			),
		);
	}

	/**
	 * Get a list of options for user roles.
	 *
	 * @return array
	 */
	protected function get_options_user_roles() {
		$user_roles = wp_roles()->roles;
		$options    = array();
		foreach ( $user_roles as $key => $role ) {
			$options[] = array(
				'label' => $role['name'],
				'value' => $key,
			);
		}

		return $options;
	}

	/**
	 * Get an array of user roles for the current user.
	 *
	 * @return string[]
	 */
	public function get_user_role() {
		$user = wp_get_current_user();

		return $user->roles;
	}
}

new Hancode_Conditional_User();
