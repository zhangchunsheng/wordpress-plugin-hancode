<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Ask for some love.
 *
 *
 */
class Hancode_Review {

	/**
	 * Primary class constructor.
	 *
	 *
	 */
	public function __construct() {

		// Admin notice requesting review.
		add_action( 'admin_init', array( $this, 'review_request' ) );

		// Admin footer text.
		add_filter( 'admin_footer_text', array( $this, 'admin_footer' ), 1, 2 );
	}

	/**
	 * Add admin notices as needed for reviews.
	 */
	public function review_request() {

		// Only consider showing the review request to admin users.
		if ( ! is_super_admin() ) {
			return;
		}

		// Don't show notice to headers & footers mode users.
		if ( hancode()->settings->get_option( 'headers_footers_mode' ) ) {
			return;
		}

		// If this is a multisite and the user is a super admin let's see if they already dismissed this on other sites.
		if ( is_multisite() && is_super_admin() ) {
			$dismissed = get_user_meta( get_current_user_id(), 'hancode_dismissed_review_request', true );

			if ( ! empty( $dismissed ) ) {
				return;
			}
		}

		// Verify that we can do a check for reviews.
		$notices = get_option( 'hancode_admin_notices', array() );
		$time    = time();
		$load    = false;

		if ( empty( $notices['review_request'] ) ) {
			$notices['review_request'] = array(
				'time'      => $time,
				'dismissed' => false,
			);

			update_option( 'hancode_admin_notices', $notices );

			return;
		}

		// Check if it has been dismissed or not.
		if (
			( isset( $notices['review_request']['dismissed'] ) &&
			  ! $notices['review_request']['dismissed'] ) &&
			(
				isset( $notices['review_request']['time'] ) &&
				( ( $notices['review_request']['time'] + DAY_IN_SECONDS ) <= $time )
			)
		) {
			$load = true;
		}

		// If we cannot load, return early.
		if ( ! $load ) {
			return;
		}

		$this->review();
	}

	/**
	 * Maybe show Lite review request.
	 */
	public function review() {

		// Fetch when plugin was initially installed.
		$activated = get_option( 'ihaf_activated', array() );

		if ( ! empty( $activated['hancode'] ) ) {
			// Only continue if plugin has been installed for at least 14 days.
			if ( ( $activated['hancode'] + ( DAY_IN_SECONDS * 14 ) ) > time() ) {
				return;
			}
		} else {
			$activated['hancode'] = time();

			update_option( 'ihaf_activated', $activated );

			return;
		}

		// Only proceed with displaying if the user is using an active snippet.
		$snippet_count = wp_count_posts( 'hancode' );

		if ( empty( $snippet_count->publish ) ) {
			return;
		}

		$feedback_url = add_query_arg( array(
			'siteurl' => untrailingslashit( home_url() ),
			'plugin' => 'lite',
			'version' => HANCODE_VERSION,
		), 'https://wp-theme.luomor.com/plugin-feedback/' );
		$feedback_url = hancode_utm_url( $feedback_url, 'review-notice', 'feedback' );

		ob_start();

		// We have a candidate! Output a review message.
		?>
		<div class="hancode-review-step hancode-review-step-1">
			<p><?php esc_html_e( 'Are you enjoying Hancode?', 'hancode' ); ?></p>
			<p>
				<a href="#" class="hancode-review-switch-step" data-step="3"><?php esc_html_e( 'Yes', 'hancode' ); ?></a>&nbsp;&bull;&nbsp;<a href="#" class="hancode-review-switch-step" data-step="2"><?php esc_html_e( 'Not Really', 'hancode' ); ?></a>
			</p>
		</div>
		<div class="hancode-review-step hancode-review-step-2" style="display: none">
			<p><?php esc_html_e( 'We\'re sorry to hear you aren\'t enjoying Hancode. We would love a chance to improve. Could you take a minute and let us know what we can do better?', 'hancode' ); ?></p>
			<p>
				<a href="<?php echo esc_url( $feedback_url ); ?>" class="hancode-notice-dismiss" target="_blank"><?php esc_html_e( 'Give Feedback', 'hancode' ); ?></a>&nbsp;&bull;&nbsp;<a href="#" class="hancode-notice-dismiss" rel="noopener noreferrer"><?php esc_html_e( 'No thanks', 'hancode' ); ?></a>
			</p>
		</div>
		<div class="hancode-review-step hancode-review-step-3" style="display: none">
			<p><?php esc_html_e( 'That\'s awesome! Could you please do us a BIG favor and give it a 5-star rating on wp-theme.luomor.com to help us spread the word and boost our motivation?', 'hancode' ); ?></p>
			<p>
				<a href="https://wp-theme.luomor.com/" class="hancode-notice-dismiss hancode-review-out" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'Give Feedback', 'hancode' ); ?></a>&nbsp;&bull;&nbsp;<a href="#" class="hancode-notice-dismiss" rel="noopener noreferrer"><?php esc_html_e( 'No thanks', 'hancode' ); ?></a><br>
			</p>
		</div>
		<script type="text/javascript">
			jQuery(document).ready(function ($) {
				$(document).on('click', '.hancode-review-switch-step', function (e) {
					e.preventDefault();
					var target = $(this).attr('data-step');
					if (target) {
						var notice = $(this).closest('.hancode-review-notice');
						var review_step = notice.find('.hancode-review-step-' + target);
						if (review_step.length > 0) {
							notice.find('.hancode-review-step:visible').fadeOut(function () {
								review_step.fadeIn();
							});
						}
					}
				})
			});
		</script>
		<?php

		Hancode_Notice::info(
			ob_get_clean(),
			array(
				'dismiss' => Hancode_Notice::DISMISS_GLOBAL,
				'slug'    => 'review_request',
				'autop'   => false,
				'class'   => 'hancode-review-notice',
			)
		);
	}

	/**
	 * When user is on a Hancode related admin page, display footer text
	 * that graciously asks them to rate us.
	 *
	 * @param string $text Footer text.
	 *
	 * @return string
	 *
	 *
	 */
	public function admin_footer( $text ) {

		global $current_screen;

		if ( ! empty( $current_screen->id ) && strpos( $current_screen->id, 'hancode' ) !== false ) {
			$url  = 'https://wp-theme.luomor.com/';
			$text = sprintf(
				wp_kses( /* translators: $1$s - Hancode plugin name; $2$s - review link; $3$s - review link. */
					__( 'Please rate %1$s <a href="%2$s" target="_blank" rel="noopener noreferrer">&#9733;&#9733;&#9733;&#9733;&#9733;</a> on <a href="%3$s" target="_blank" rel="noopener">wp-theme.luomor.com</a> to help us spread the word. Thank you from the Hancode team!', 'hancode' ),
					array(
						'a' => array(
							'href'   => array(),
							'target' => array(),
							'rel'    => array(),
						),
					)
				),
				'<strong>Hancode</strong>',
				$url,
				$url
			);
		}

		return $text;
	}

}

new Hancode_Review();
