<?php
/**
 * Smart tags placeholder with upgrade UI removed.
 *
 * @package Hancode
 */

/**
 * Hancode_Smart_Tags_Lite class.
 */
class Hancode_Smart_Tags_Lite extends Hancode_Smart_Tags {

	/**
	 * UTM medium parameter retained for generator compatibility.
	 *
	 * @var string
	 */
	public $utm_medium = 'snippet-manager';

	/**
	 * UTM content parameter retained for generator compatibility.
	 *
	 * @var string
	 */
	public $utm_content = 'upgrade-cta';

	/**
	 * Do not render a picker for unavailable smart tags.
	 *
	 * @param string $target The target field ID.
	 * @param array  $predefined_tags Optional predefined tags.
	 *
	 * @return void
	 */
	public function smart_tags_picker( $target = '', $predefined_tags = array() ) {
	}
}
