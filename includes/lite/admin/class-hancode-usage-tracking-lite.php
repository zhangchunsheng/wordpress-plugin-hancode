<?php
/**
 * Hancode Usage Tracking Lite
 *
 * @package Hancode
 * @since 2.0.10
 */

/**
 * Class Hancode_Usage_Tracking_Lite
 */
class Hancode_Usage_Tracking_Lite extends Hancode_Usage_Tracking {

	/**
	 * Get the type for the request.
	 *
	 * @return string The plugin type.
	 * @since 2.0.10
	 */
	public function get_type() {
		return 'lite';
	}

	/**
	 * Is the usage tracking enabled?
	 *
	 * @return bool
	 */
	public function is_enabled() {
		return boolval( hancode()->settings->get_option( 'usage_tracking' ) );
	}
}
