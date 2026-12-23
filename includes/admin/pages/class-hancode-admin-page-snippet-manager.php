<?php
/**
 * Snippet manager page - add/edit snippets.
 *
 * @package Hancode
 */

/**
 * Hancode_Admin_Page_Snippet_Manager class.
 */
class Hancode_Admin_Page_Snippet_Manager extends Hancode_Admin_Page {


	/**
	 * The page slug to be used when adding the submenu.
	 *
	 * @var string
	 */
	public $page_slug = 'hancode-snippet-manager';
	/**
	 * The publish button text depending on the status.
	 *
	 * @var string
	 */
	public $publish_button_text;
	/**
	 * The header title text depending on the status.
	 *
	 * @var string
	 */
	public $header_title;
	/**
	 * The default code type for this page is HTML.
	 *
	 * @var string
	 */
	public $code_type = 'html';
	/**
	 * Whether the snippet is shown read-only (an active snippet the current user cannot activate).
	 *
	 * @var bool
	 */
	protected $is_read_only = false;
	/**
	 * The action for the nonce when the current page is submitted.
	 *
	 * @var string
	 */
	protected $action = 'hancode-save-snippet';

	/**
	 * The name of the nonce used for saving.
	 *
	 * @var string
	 */
	protected $nonce_name = 'hancode-save-snippet-nonce';
	/**
	 * The snippet id.
	 *
	 * @var int
	 */
	protected $snippet_id;
	/**
	 * The snippet instance.
	 *
	 * @var Hancode_Snippet
	 */
	protected $snippet;

	/**
	 * Whether the snippet is currently edited by someone else.
	 *
	 * @var bool
	 */
	protected $is_locked = false;

	/**
	 * The name of user who locked the snippet.
	 *
	 * @var string
	 */
	protected $locked_by;

	/**
	 * Constructor.
	 */
	public function __construct() {
		// Translators: This adds the name of the plugin "彭城汉码".
		$this->page_title = sprintf( __( 'Add %s Snippet', 'hancode' ), '彭城汉码' );
		$this->menu_title = sprintf( '+ %s', __( 'Add Snippet', 'hancode' ) );
		parent::__construct();
	}

	/**
	 * Load the snippet if we're editing one.
	 *
	 * @return void
	 */
	public function load_snippet() {
		if ( isset( $_GET['snippet_id'] ) ) {  // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			$snippet_post = get_post( absint( $_GET['snippet_id'] ) );  // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			if ( ! is_null( $snippet_post ) && $this->get_post_type() === $snippet_post->post_type ) {
				$this->snippet_id = $snippet_post->ID;
				$this->snippet    = hancode_get_snippet( $snippet_post );

				// Let's check if it's not already being edited by someone else.
				$snippet_locked = wp_check_post_lock( $this->snippet_id );
				if ( $snippet_locked ) {
					$locked_by = get_user_by( 'id', $snippet_locked );
					if ( $locked_by ) {
						$this->locked_by = $locked_by->display_name;
						$this->is_locked = true;
					}
				} else {
					wp_set_post_lock( $this->snippet_id );
				}
			}
		}
	}

	/**
	 * Page-specific hooks.
	 *
	 * @return void
	 */
	public function page_hooks() {
		$this->can_edit = current_user_can( 'hancode_edit_snippets' );
		// phpcs:disable WordPress.Security.NonceVerification.Recommended
		if ( isset( $_GET['snippet_id'] ) ) {
			$this->load_snippet();
			// Check if we need to sync the snippet.
			if ( isset( $_GET['sync'] ) && 'true' === $_GET['sync'] && isset( $this->snippet ) ) {
				$this->sync_snippet();
			}
			// If the post type does not match the page will act as an add new snippet page, the id will be ignored.
		} elseif ( ! isset( $_GET['custom'] ) ) {
			$this->show_library = apply_filters( 'hancode_add_snippet_show_library', true );
		}
		// phpcs:enable WordPress.Security.NonceVerification.Recommended
		$this->publish_button_text = __( 'Save Snippet', 'hancode' );
		$this->header_title        = __( 'Create Custom Snippet', 'hancode' );
		if ( isset( $this->snippet ) ) {
			$this->header_title        = __( 'Edit Snippet', 'hancode' );
			$this->publish_button_text = __( 'Update', 'hancode' );
		}
		if ( $this->show_library ) {
			$this->header_title = __( 'Add Snippet', 'hancode' );
		}
		// An active snippet can only be edited by a user who can activate snippets; everyone else
		// gets a read-only view (mirrors the Header & Footer page behavior).
		if ( isset( $this->snippet ) && $this->snippet->is_active() && ! current_user_can( 'hancode_activate_snippets', $this->snippet ) ) {
			$this->is_read_only = true;
		}
		/**
		 * Filter whether the editor is read-only for this snippet.
		 *
		 * @param bool                $is_read_only Whether the editor is read-only.
		 * @param Hancode_Snippet|null $snippet      The snippet being edited, null for a new one.
		 */
		$this->is_read_only = (bool) apply_filters( 'hancode_snippet_manager_is_read_only', $this->is_read_only, isset( $this->snippet ) ? $this->snippet : null );
		$this->process_message();
		add_action( 'admin_init', array( $this, 'check_status' ) );
		add_filter( 'submenu_file', array( $this, 'change_current_menu' ) );
		add_filter( 'admin_title', array( $this, 'change_page_title' ), 15, 2 );
		add_action( 'admin_init', array( $this, 'submit_listener' ) );
		add_action( 'admin_init', array( $this, 'set_code_type' ) );
		add_filter( 'hancode_admin_js_data', array( $this, 'add_conditional_rules_to_script' ) );
		add_filter( 'admin_body_class', array( $this, 'body_class_code_type' ) );
		add_filter( 'admin_body_class', array( $this, 'maybe_editor_height_auto' ) );
		add_filter( 'admin_body_class', array( $this, 'maybe_syntax_highlighting_disabled' ) );
		add_filter( 'admin_head', array( $this, 'maybe_editor_height' ) );
		add_action( 'hancode_admin_notices', array( $this, 'maybe_show_error_notice' ) );

		add_filter( 'user_can_richedit', '__return_true', 150 ); // Override other plugins that disable TinyMCE.
	}

	/**
	 * Make sure we can't edit a trashed snippet.
	 *
	 * @return void
	 */
	public function check_status() {
		if ( ! isset( $this->snippet ) ) {
			return;
		}
		$post_data = $this->snippet->get_post_data();
		if ( 'trash' === $post_data->post_status ) {
			wp_die( esc_html__( 'You cannot edit this snippet because it is in the Trash. Please restore it and try again.', 'hancode' ) );
		}
	}

	/**
	 * Process messages specific to this page.
	 *
	 * @return void
	 */
	public function process_message() {
		// phpcs:disable WordPress.Security.NonceVerification
		if ( ! isset( $_GET['message'] ) ) {
			if ( $this->is_read_only ) {
				/**
				 * Filter the message shown when the editor is read-only.
				 *
				 * @param string              $message The message.
				 * @param Hancode_Snippet|null $snippet The snippet being edited, null for a new one.
				 */
				$this->set_error_message( apply_filters( 'hancode_snippet_manager_read_only_message', __( 'This snippet is active, so it is read-only here. Please ask a user who can activate snippets to make changes.', 'hancode' ), isset( $this->snippet ) ? $this->snippet : null ) );
			} else {
				$snippet_types = array_keys( hancode()->execute->get_options() );
				if ( in_array( 'html', $snippet_types, true ) && ! current_user_can( 'unfiltered_html', 'hancode-editor' ) ) {
					$this->set_error_message( __( 'Sorry, you only have read-only access to this page. Ask your administrator for assistance editing.', 'hancode' ) );
				}
			}

			return;
		}

		$error_details = '';
		if ( isset( $_GET['error'] ) ) {
			$error_details = sanitize_text_field( wp_unslash( $_GET['error'] ) );
		}

		$messages = array(
			1 => __( 'Snippet updated.', 'hancode' ),
			2 => __( 'Snippet created & Saved.', 'hancode' ),
			3 => __( 'We encountered an error activating your snippet, please check the syntax and try again.', 'hancode' ),
			4 => __( 'Sorry, you are not allowed to change the status of the snippet.', 'hancode' ),
			5 => __( 'Snippet updated & executed.', 'hancode' ),
			6 => __( 'Your changes are saved but your snippet was deactivated due to an error, please check the syntax and try again.', 'hancode' ),
		);
		$message  = absint( $_GET['message'] );
		// phpcs:enable WordPress.Security.NonceVerification

		if ( ! isset( $messages[ $message ] ) ) {
			return;
		}

		if ( in_array( $message, array( 3, 6 ), true ) && ! empty( $error_details ) ) {
			$error_message = sprintf(
			/* translators: %s: Error message. */
				esc_html__( 'Error message: %s', 'hancode' ),
				'<code>' . $error_details . '</code>'
			);

			$messages[ $message ] .= ' ' . $error_message;
		}

		if ( $message > 2 && $message < 5 || 6 === $message ) {
			$this->set_error_message( $messages[ $message ] );
		} else {
			$this->set_success_message( $messages[ $message ] );
		}

		if ( in_array( $message, array( 1, 2 ), true ) ) {
			// The first time the user saves a snippet, if they did not activate it, highlight that and save a user meta to avoid the message from being displayed again.
			add_action( 'hancode_admin_notices', array( $this, 'maybe_show_saved_without_activation_notice' ), 5 );
		}
	}

	/**
	 * The first time a snippet is saved without being activated, show a notice to the user.
	 *
	 * @return void
	 */
	public function maybe_show_saved_without_activation_notice() {
		if ( ! isset( $this->snippet ) ) {
			return;
		}
		$snippet = $this->snippet;
		if ( ! $snippet->is_active() && ! get_user_meta( get_current_user_id(), 'hancode_snippet_activate_notice_shown', true ) ) {
			update_user_meta( get_current_user_id(), 'hancode_snippet_activate_notice_shown', true );
			?>
			<div class="notice-warning fade notice is-dismissible">
				<p><?php esc_html_e( 'Don\'t forget to activate your snippet using the toggle next to the "Update" button when you are ready to start using it.', 'hancode' ); ?></p>
			</div>
			<?php
		}
	}

	/**
	 * If we're editing a snippet, change the active submenu like WP does.
	 *
	 * @param null|string $submenu_file The submenu file.
	 *
	 * @return null|string
	 */
	public function change_current_menu( $submenu_file ) {
		if ( ! isset( $this->snippet_id ) ) {
			// Only change this for when editing a snippet.
			return $submenu_file;
		}

		return 'hancode';
	}

	/**
	 * Change the admin page title when editing a snippet.
	 *
	 * @param string $title The admin page title to be displayed.
	 * @param string $original_title The page title before adding the WP suffix.
	 *
	 * @return string
	 */
	public function change_page_title( $title, $original_title ) {
		if ( isset( $this->snippet ) ) {
			// If the snippet post is loaded (so we're editing) replace the original page title with our edit snippet one.
			// Translators: this changes the edit page title to show the snippet title.
			return str_replace( $original_title, sprintf( __( 'Edit snippet "%s"', 'hancode' ), $this->snippet->get_title() ), $title );
		}

		return $title;
	}

	/**
	 * The main page content.
	 *
	 * @return void
	 */
	public function output_content() {
		if ( $this->show_library ) {
			$this->show_snippet_library();
		} else {
			$this->show_snippet_editor();
		}
	}

	/**
	 * Show the snippet editor markup.
	 *
	 * @return void
	 */
	public function show_snippet_editor() {
		$this->field_title();
		$this->field_code_editor();
		$this->field_insert_options();
		$this->field_conditional_logic();
		$this->field_basic_info();
		$this->hidden_fields();
		wp_nonce_field( $this->action, $this->nonce_name );
	}

	/**
	 * Static items to be displayed in the library list when adding a new snippet.
	 *
	 * @param string $default_category The default category slug.
	 *
	 * @return array
	 */
	public function get_static_snippet_items( $default_category ) {
		return array(
			array(
				'library_id'    => 0,
				'title'         => esc_html__( 'Add Your Custom Code (New Snippet)', 'hancode' ),
				'note'          => esc_html__( 'Choose this blank snippet to start from scratch and paste any custom code or simply write your own.', 'hancode' ),
				'categories'    => array(
					$default_category,
				),
				'url'           => add_query_arg(
					array(
						'page'   => 'hancode-snippet-manager',
						'custom' => true,
					),
					$this->admin_url( 'admin.php' )
				),
				'extra_classes' => array( 'hancode-custom-snippet' ),
				'button_text'   => '+ ' . esc_html__( 'Add Custom Snippet', 'hancode' ),
			),
		);
	}

	/**
	 * Show the snippet library markup.
	 *
	 * @return void
	 */
	public function show_snippet_library() {
		$library_data     = hancode()->library->get_data();
		// Packs are their own taxonomy and never appear in the library
		// `categories` list, so no filtering is needed here.
		$categories       = $library_data['categories'];
		$snippets         = $library_data['snippets'];
		$default_category = isset( $categories[0]['slug'] ) ? $categories[0]['slug'] : '';

		$snippets = array_merge(
			$this->get_static_snippet_items( $default_category ),
			$snippets
		);

		$packs_view   = class_exists( 'Hancode_Packs_View' ) ? new Hancode_Packs_View() : null;
		$packs_active = $packs_view && $packs_view->is_active_tab();
		$tab_active     = $packs_active ? 'packs' : 'library';

		?>
		<div class="hancode-library-tab-navigation">
			<button class="hancode-library-tab-button <?php echo 'library' === $tab_active ? 'hancode-library-tab-button-active' : ''; ?>" data-tab="library" role="button">
				<?php esc_html_e( 'Snippet Library', 'hancode' ); ?>
			</button>
			<button class="hancode-library-tab-button" data-tab="generator" role="button">
				<?php esc_html_e( 'Snippet Generators', 'hancode' ); ?>
			</button>
			<?php if ( $packs_view ) : ?>
				<button class="hancode-library-tab-button <?php echo 'packs' === $tab_active ? 'hancode-library-tab-button-active' : ''; ?>" data-tab="packs" role="button">
					<?php esc_html_e( 'Snippet Packs', 'hancode' ); ?>
					<span class="hancode-tab-new-pill"><?php esc_html_e( 'NEW', 'hancode' ); ?></span>
				</button>
			<?php endif; ?>
			<button class="hancode-library-tab-button" data-tab="plugin-snippets" role="button">
				<?php esc_html_e( 'Plugin Snippets', 'hancode' ); ?>
			</button>
		</div>
		<div class="hancode-library-tabs">
			<div class="hancode-library-tab <?php echo 'library' === $tab_active ? 'hancode-library-tab-active' : ''; ?>" data-tab="library">
				<div class="hancode-add-snippet-description">
					<?php
					$custom_url = add_query_arg(
						array(
							'page'   => 'hancode-snippet-manager',
							'custom' => 1,
						),
						admin_url( 'admin.php' )
					);
					printf(
					// Translators: The placeholders add links to create a new custom snippet or the suggest-a-snippet form.
						esc_html__( 'To speed up the process you can select from one of our pre-made library, or you can start with a %1$sblank snippet%2$s and %1$screate your own%2$s. Have a suggestion for new snippet? %3$sWe’d love to hear it!%4$s', 'hancode' ),
						'<a href="' . esc_url( $custom_url ) . '">',
						'</a>',
						'<a href="' . esc_url( hancode_utm_url( 'https://wpcode.com/suggestions/?wpf78_8=Snippet Request', 'add-new', 'suggestions' ) ) . '" target="_blank">',
						'</a>'
					);
					?>
				</div>
				<?php $this->get_library_markup( $categories, $snippets ); ?>
			</div>
			<div class="hancode-library-tab" data-tab="generator">
				<?php $categories = hancode()->generator()->get_categories(); ?>
				<div class="hancode-add-snippet-description">
					<?php esc_html_e( 'Create custom snippets for your website easily by filling out a form. You can also use this form to update your snippets later, without having to write or edit any code.', 'hancode' ); ?>
				</div>
				<div class="hancode-items-metabox hancode-metabox">
					<?php $this->get_items_list_sidebar( $categories, __( 'All Generators', 'hancode' ), __( 'Search Generators', 'hancode' ) ); ?>
					<div class="hancode-items-list">
						<ul class="hancode-items-list-category">
							<?php
							$generators = hancode()->generator()->get_all_generators();
							foreach ( $generators as $generator ) {
								$url      = add_query_arg(
									array(
										'page'      => 'hancode-generator',
										'generator' => $generator->get_name(),
									),
									admin_url( 'admin.php' )
								);
								$button_1 = array(
									'tag'  => 'a',
									'url'  => $url,
									'text' => __( 'Generate', 'hancode' ),
								);
								$this->get_list_item( $generator->get_name(), $generator->get_title(), $generator->get_description(), $button_1, array(), $generator->get_categories() );
							}
							?>
						</ul>
					</div>
				</div>
			</div>
			<?php if ( $packs_view ) : ?>
				<div class="hancode-library-tab <?php echo 'packs' === $tab_active ? 'hancode-library-tab-active' : ''; ?>" data-tab="packs">
					<?php $packs_view->render_tab_content(); ?>
				</div>
			<?php endif; ?>
			<div class="hancode-library-tab" data-tab="plugin-snippets">
				<div class="hancode-add-snippet-description">
					<?php esc_html_e( 'Easily add code snippets that extend other plugins on your site from a library maintained by the plugin authors.', 'hancode' ); ?>
				</div>
				<?php
				$username_library    = hancode()->library->get_username_snippets();
				$username_categories = $username_library['categories'];
				$username_snippets   = $username_library['snippets'];
				if ( empty( $username_snippets ) ) {
					$library_plugins = Hancode_Suggested_Plugins::get_library_plugins();
					?>
					<div class="hancode-library-suggest-plugins hancode-metabox">
						<p class="hancode-suggestions-title"><?php esc_html_e( 'You don\'t have any plugins installed that extend the Hancode library, install any of the plugins below to start expanding the Hancode snippet library:', 'hancode' ); ?></p>
						<div class="hancode-plugin-suggestions">
							<?php foreach ( $library_plugins as $slug => $plugin ) { ?>
								<div class="hancode-plugin-suggestion-plugin">
									<div class="hancode-plugin-suggestion-plugin-icon">
										<img width="72" src="<?php echo esc_url( HANCODE_PLUGIN_URL . 'admin/images/' . $plugin['icon'] ); // phpcs:ignore PluginCheck.CodeAnalysis.ImageFunctions.NonEnqueuedImage ?>" alt="<?php echo esc_attr( $plugin['name'] ); ?>"/>
									</div>
									<div class="hancode-plugin-suggesion-plugin-text">
										<h3><?php echo esc_html( $plugin['name'] ); ?></h3>
										<p><?php echo esc_html( $plugin['description'] ); ?></p>
										<button type=" button" class="hancode-button hancode-button-secondary hancode-button-install-plugin" data-slug="<?php echo esc_attr( $slug ); ?>"><?php esc_html_e( 'Install Plugin', 'hancode' ); ?></button>
									</div>
								</div>
							<?php } ?>
						</div>
					</div>
					<?php
				} else {
					$this->get_library_markup( $username_categories, $username_snippets );
				}
				?>
			</div>
		</div>
		<?php
		$this->library_preview_modal_content();
		$this->library_connect_banner_template();
	}

	/**
	 * Output the snippet title field.
	 *
	 * @return void
	 */
	public function field_title() {
		$value = isset( $this->snippet ) ? $this->snippet->get_title() : '';
		?>
		<div class="hancode-input-title">
			<input type="text" class="widefat hancode-input-text" value="<?php echo esc_attr( $value ); ?>" name="hancode_snippet_title" placeholder="<?php esc_attr_e( 'Add title for snippet', 'hancode' ); ?>"/>
		</div>
		<?php
	}

	/**
	 * The main code editor field.
	 *
	 * @return void
	 */
	public function field_code_editor() {
		$value = isset( $this->snippet ) ? $this->snippet->get_code() : '';
		?>
		<div class="hancode-code-textarea" data-code-type="<?php echo esc_attr( $this->code_type ); ?>">
			<div class="hancode-flex">
				<div class="hancode-column">
					<h2>
						<label for="hancode_snippet_code"><?php esc_html_e( 'Code Preview', 'hancode' ); ?></label>
					</h2>
				</div>
				<div class="hancode-column">
					<?php $this->field_code_type(); ?>
				</div>
			</div>
			<textarea name="hancode_snippet_code" id="hancode_snippet_code" class="widefat" rows="8"><?php echo esc_textarea( $value ); ?></textarea>
			<?php
			wp_editor(
				$value,
				'hancode_snippet_text',
				array(
					'wpautop'        => false,
					'default_editor' => 'tinymce',
					'tinymce'        => array(
						'height' => 330,
					),
				)
			);
			?>
		</div>
		<div class="hancode-resize-handle"></div>
		<?php
	}

	/**
	 * Snippet type field.
	 *
	 * @return void
	 */
	public function field_code_type() {
		$snippet_types = hancode()->execute->get_options();
		?>
		<div class="hancode-input-select" id="hancode_snippet_type-holder">
			<label for="hancode_snippet_type"><?php esc_html_e( 'Code Type', 'hancode' ); ?></label>
			<select name="hancode_snippet_type" id="hancode_snippet_type">
				<?php
				foreach ( $snippet_types as $key => $label ) {
					$class = hancode()->execute->is_type_pro( $key ) ? 'hancode-pro' : '';
					?>
					<option value="<?php echo esc_attr( $key ); ?>" <?php selected( $this->code_type, $key ); ?> class="<?php echo esc_attr( $class ); ?>">
						<?php echo esc_html( $label ); ?>
					</option>
				<?php } ?>
			</select>
		</div>
		<div class="hancode-code-type-picker-backdrop" id="hancode-code-type-picker-backdrop"></div>
		<div class="hancode-code-type-picker">
			<div class="hancode-code-type-picker-header">
				<h2><?php esc_html_e( 'Select the code type for your snippet:', 'hancode' ); ?></h2>
				<button type="button" class="hancode-button-just-icon" id="hancode-close-code-type-picker">
					<?php hancode_icon( 'close', 19, 19 ); ?>
				</button>
			</div>
			<div class="hancode-code-types-list" id="hancode-code-type-list">
				<?php
				$code_types = hancode()->execute->get_code_types();
				foreach ( $code_types as $key => $code_type ) {
					$class = 'hancode-code-type';
					if ( $key === $this->code_type ) {
						$class .= ' hancode-code-type-selected';
					}
					?>
					<div class="<?php echo esc_attr( $class ); ?>" data-code-type="<?php echo esc_attr( $key ); ?>">
						<div class="hancode-code-type-image">

						</div>
						<h3><?php echo esc_html( $code_type['label'] ); ?></h3>
						<p class="hancode-code-type-desc">
							<?php echo wp_kses_post( $code_type['description'] ); ?>
						</p>
					</div>
					<?php
				}
				?>
			</div>
		</div>
		<?php
	}

	/**
	 * The insert options - using a metabox-style layout to output the options.
	 *
	 * @return void
	 */
	public function field_insert_options() {
		$title           = __( 'Insertion', 'hancode' );
		$insert_toggle   = $this->get_input_insert_toggle();
		$shortcode_field = $this->get_input_shortcode();
		// Build the field markup here.
		ob_start();
		?>
		<p><?php esc_html_e( 'Choose "Auto Insert" if you want the snippet to be automatically executed in one of the locations available. In "Shortcode" mode, the snippet will only be executed where the shortcode is inserted.', 'hancode' ); ?></p>
		<div class="hancode-separator"></div>
		<div class="hancode-metabox-form">
			<?php $this->metabox_row( __( 'Insert Method', 'hancode' ), $insert_toggle ); ?>
			<div class="hancode-auto-insert-form-fields" data-show-if-id="#hancode_auto_insert" data-show-if-value="1">
				<?php $this->metabox_row( __( 'Location', 'hancode' ), $this->get_selected_auto_insert_location() ); ?>
			</div>
			<div class="hancode-shortcode-form-fields" data-show-if-id="#hancode_auto_insert" data-show-if-value="0">
				<?php
				$this->metabox_row( __( 'Shortcode', 'hancode' ), $shortcode_field, 'hancode_shortcode' );
				$this->get_input_row_shortcode_attributes();
				$this->get_shortcode_locations();
				?>
			</div>
		</div>
		<?php $this->get_input_auto_insert_options(); ?>
		<?php
		$content = ob_get_clean();

		$this->metabox(
			$title,
			$content,
			__( 'Your snippet can be either automatically executed or only used as a shortcode. When using the "Auto Insert" option you can choose the location where your snippet will be placed automatically.', 'hancode' )
		);
	}

	/**
	 * Get all the descriptions for the insert number input with conditional rules.
	 *
	 * @return string
	 */
	public function get_insert_number_descriptions() {
		$descriptions = array(
			'before_paragraph'    => __( 'before paragraph number', 'hancode' ),
			'after_paragraph'     => __( 'after paragraph number', 'hancode' ),
			'archive_before_post' => __( 'before post number', 'hancode' ),
			'archive_after_post'  => __( 'after post number', 'hancode' ),
			'after_words'         => __( 'minimum number of words', 'hancode' ),
			'every_words'         => __( 'number of words', 'hancode' ),
		);
		$markup       = '';
		foreach ( $descriptions as $value => $description ) {
			$markup .= sprintf( '<div class="hancode-location-extra-input-description" data-show-if-id="[name=\'hancode_auto_insert_location\']" data-show-if-value="%1$s" style="display:none;">%2$s</div>', $value, esc_html( $description ) );
		}

		return $markup;
	}

	/**
	 * Get the input insert toggle markup.
	 *
	 * @return string
	 */
	public function get_input_insert_toggle() {
		ob_start();
		?>
		<div class="hancode-button-toggle">
			<button class="hancode-button hancode-button-large hancode-button-secondary <?php echo esc_attr( $this->get_active_toggle_class( 1 ) ); ?>" type="button" value="1">
				<?php hancode_icon( 'auto', 18, 23 ); ?>
				<span><?php esc_html_e( 'Auto&nbsp;Insert', 'hancode' ); ?></span>
			</button>
			<button class="hancode-button hancode-button-large hancode-button-secondary <?php echo esc_attr( $this->get_active_toggle_class( 0 ) ); ?>" type="button" value="0">
				<?php hancode_icon( 'shortcode', 24, 17 ); ?>
				<span><?php esc_html_e( 'Shortcode', 'hancode' ); ?></span>
			</button>
			<input type="hidden" name="hancode_auto_insert" class="hancode-button-toggle-input" id="hancode_auto_insert" value="<?php echo absint( $this->get_auto_insert_value() ); ?>"/>
		</div>
		<?php
		return ob_get_clean();
	}

	/**
	 * Get the active toggle class based on the auto-insert value.
	 *
	 * @param string|int $value The value of the button.
	 *
	 * @return string
	 */
	private function get_active_toggle_class( $value ) {
		$current_value = $this->get_auto_insert_value();
		if ( absint( $value ) !== $current_value ) {
			return 'hancode-button-secondary-inactive';
		}

		return '';
	}

	/**
	 * Get the auto-insert value consistently.
	 *
	 * @return int
	 */
	private function get_auto_insert_value() {
		return isset( $this->snippet ) ? $this->snippet->get_auto_insert() : 1;
	}

	/**
	 * Get the markup for the conditional logic picker.
	 *
	 * @return void
	 */
	public function get_conditional_logic_dropdown() {
		$options = hancode()->conditional_logic->get_all_admin_options();

		$categories = array(
			array(
				'slug' => 'who',
				'name' => __( 'Who (visitor)', 'hancode' ),
			),
			array(
				'slug' => 'where',
				'name' => __( 'Where (page)', 'hancode' ),
			),
			array(
				'slug' => 'ecommerce',
				'name' => __( 'eCommerce', 'hancode' ),
			),
			array(
				'slug' => 'advanced',
				'name' => __( 'Advanced', 'hancode' ),
			),
		);

		?>
		<div class="hancode-items-metabox hancode-items-metabox-inside hancode-hidden" id="hancode_cl_picker">
			<?php
			$this->get_items_list_sidebar(
				$categories,
				'',
				__( 'Search Options', 'hancode' ),
				'*'
			);
			?>
			<div class="hancode-items-list">
				<ul class="hancode-items-list-category">
					<?php
					foreach ( $options as $opt_group ) {
						foreach ( $opt_group['options'] as $key => $option ) {
							$style_class = 'hancode-list-item hancode-list-item-location';
							if ( ! empty( $option['upgrade'] ) ) {
								$style_class .= ' hancode-list-item-disabled';
							}
							?>
							<li class="<?php echo esc_attr( $style_class ); ?>" data-id="<?php echo esc_attr( $key ); ?>" data-categories='<?php echo wp_json_encode( array( $opt_group['category'] ) ); ?>'>
								<label>
										<span class="hancode-list-item-title" title="<?php echo esc_attr( $option['label'] ); ?>" data-selected-label="<?php esc_attr_e( 'Selected', 'hancode' ); ?>">
											<span class="hancode-keywords">
											</span>
											<?php echo esc_html( $option['label'] ); ?>
										</span>
									<span class="hancode-list-item-actions">
											<span class="hancode-list-item-description">
											<?php echo esc_html( $option['description'] ); ?>
											</span>
										</span>
									<input type="radio" class="hancode-radio-cl-option" name="hancode-radio-cl-option" value="<?php echo esc_attr( $key ); ?>" <?php checked( $key, '' ); ?> <?php disabled( isset( $option['disabled'] ) && $option['disabled'], true, false ); ?> />
								</label>
							</li>
						<?php } ?>
					<?php } ?>
				</ul>
			</div>
		</div>
		<?php
	}

	/**
	 * Renders the dropdown with the auto-insert options.
	 * This uses the auto-insert class that loads all the available types.
	 * Each type has some specific options.
	 *
	 * @return void
	 * @see Hancode_Auto_Insert
	 */
	public function get_input_auto_insert_options() {

		$code_type        = $this->code_type;
		$current_location = $this->get_current_snippet_location();

		$locations_by_category = hancode()->auto_insert->get_type_categories();
		// Let's find the active category from the selected location.
		$active_category = 'global';
		foreach ( $locations_by_category as $category_key => $category_data ) {
			/**
			 * @var Hancode_Auto_Insert_Type $type
			 */
			foreach ( $category_data['types'] as $type ) {
				$locations = $type->get_locations();
				if ( array_key_exists( $current_location, $locations ) ) {
					$active_category = $category_key;
					break 2;
				}
			}
		}

		?>
		<div class="hancode-items-metabox hancode-items-metabox-inside" id="hancode_auto_insert_location">
			<?php
			$this->get_items_list_sidebar(
				hancode()->auto_insert->get_type_categories_for_sidebar(),
				'',
				__( 'Search locations', 'hancode' ),
				$active_category
			);
			?>
			<div class="hancode-items-list">
				<ul class="hancode-items-list-category">
					<?php
					$index          = 0;
					$selected_label = __( 'Selected', 'hancode' );
					foreach ( $locations_by_category as $category_key => $category_data ) {
						$style = '';
						if ( $category_key !== $active_category ) {
							$style = 'display:none;';
						}
						foreach ( $category_data['types'] as $type ) {
							$locations  = $type->get_locations();
							$label_pill = '';
							if ( ! empty( $type->label_pill ) ) {
								$label_pill = $type->label_pill;
							}
							?>
							<li class="hancode-list-item hancode-list-item-separator" data-index="<?php echo absint( $index ); ?>" data-categories='<?php echo wp_json_encode( array( $category_key ) ); ?>' style="<?php echo esc_attr( $style ); ?>" data-code-type="<?php echo esc_attr( $type->code_type ); ?>">
								<?php echo esc_html( $type->get_label() ); ?>
								<?php if ( ! empty( $label_pill ) ) : ?>
									<span class="hancode-list-item-pill hancode-list-item-pill-light"><?php echo esc_html( $label_pill ); ?></span>
								<?php endif; ?>
							</li>
							<?php
							++$index;

							foreach ( $locations as $location_slug => $location ) {
								$description    = '';
								$style_class    = 'hancode-list-item hancode-list-item-location';
								$label          = $location;
								$extra_data     = '';
								$input_disabled = false;
								$tabindex       = 'tabindex="0"';
								if ( isset( $location['label'] ) ) {
									$label       = $location['label'];
									$description = $location['description'];
								}
								if ( 'all' !== $type->code_type && $type->code_type !== $code_type ) {
									$style_class .= ' hancode-list-item-disabled';
									$tabindex     = '';

									$input_disabled = true;
								}
								if ( ! empty( $type->upgrade_title ) ) {
									$extra_data = ' data-upgrade-title="' . esc_attr( $type->upgrade_title ) . '"';
								}
								if ( ! empty( $type->upgrade_text ) ) {
									$extra_data .= ' data-upgrade-text="' . esc_attr( $type->upgrade_text ) . '"';
								}
								if ( ! empty( $type->upgrade_link ) ) {
									$extra_data .= ' data-upgrade-link="' . esc_attr( $type->upgrade_link ) . '"';
								}
								if ( ! empty( $type->upgrade_button ) ) {
									$extra_data .= ' data-upgrade-button="' . esc_attr( $type->upgrade_button ) . '"';
								}
								if ( $location_slug === $current_location ) {
									$style_class .= ' hancode-list-item-selected';
								}
								?>
								<li class="<?php echo esc_attr( $style_class ); ?>" data-index="<?php echo absint( $index ); ?>" data-id="<?php echo esc_attr( $location_slug ); ?>" data-categories='<?php echo wp_json_encode( array( $category_key ) ); ?>' data-code-type="<?php echo esc_attr( $type->code_type ); ?>" style="<?php echo esc_attr( $style ); ?>" <?php echo $tabindex; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
									<label <?php echo $extra_data; // phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
										<span class="hancode-list-item-title" title="<?php echo esc_attr( $label ); ?>" data-selected-label="<?php echo esc_attr( $selected_label ); ?>">
											<span class="hancode-keywords">
												<?php
												// Output the type label to improve search results without displaying the text to the user.
												echo esc_html( $type->label );
												?>
											</span>
											<?php echo esc_html( $label ); ?>
										</span>
										<span class="hancode-list-item-actions">
											<span class="hancode-list-item-description">
											<?php echo esc_html( $description ); ?>
											</span>
										</span>
										<input type="radio" name="hancode_auto_insert_location" value="<?php echo esc_attr( $location_slug ); ?>" <?php checked( $location_slug, $current_location ); ?> <?php disabled( $input_disabled ); ?> />
									</label>
								</li>
								<?php
								++$index;
							}
						}
					}
					?>
				</ul>
			</div>
		</div>
		<?php
	}

	/**
	 * Get the selected auto insert location.
	 *
	 * @return string
	 */
	public function get_selected_auto_insert_location() {
		$current_location = $this->get_current_snippet_location();
		$location_extra   = isset( $this->snippet ) ? $this->snippet->get_location_extra() : '';

		// Show a faux select box with the current location.
		$location_label = hancode()->auto_insert->get_location_label( $current_location );

		if ( '' === $location_label ) {
			$location_label = __( 'None', 'hancode' );
		}

		$markup = '<input type="hidden" name="hancode_auto_insert_location_extra" id="hancode_auto_insert_location_extra" value="' . esc_attr( $location_extra ) . '" />';

		$markup .= '<div class="hancode-faux-select" id="hancode-selected-location-display" tabindex="0"><span>' . esc_html( $location_label ) . '</span></div>';
		$markup .= '<div class="hancode-extra-location-fields">';
		$markup .= '<div class="hancode-extra-location-input" data-show-if-id="[name=\'hancode_auto_insert_location\']" data-show-if-value="' . implode( ',', hancode_get_auto_insert_locations_with_number() ) . '">';
		$markup .= $this->get_insert_number_descriptions();
		$markup .= $this->get_input_number(
			'hancode_auto_insert_number',
			$this->get_auto_insert_number_value(),
			'',
			1
		);
		$markup .= '</div>';

		/**
		 * Filter the markup for the location display inputs.
		 * This is used to add the number input for auto insert locations.
		 *
		 * @param string               $markup The markup to display.
		 * @param Hancode_Snippet|false $snippet The snippet object.
		 * @param Hancode_Admin_Page    $this The admin page object.
		 */
		$markup = apply_filters( 'hancode_location_display_inputs', $markup, isset( $this->snippet ) ? $this->snippet : false, $this );

		$markup .= '</div>';// End hancode-extra-location-fields.

		return $markup;
	}

	/**
	 * Grab the current snippet location.
	 *
	 * @return mixed|string
	 */
	public function get_current_snippet_location() {
		$current_location = 'site_wide_header';
		if ( ! isset( $this->snippet_id ) ) {
			return $current_location;
		}

		$location = $this->snippet->get_location();

		// If location is empty (e.g. cleared when switching to shortcode mode), fall back to default
		// so the radio button stays in sync with the display label.
		if ( empty( $location ) ) {
			return $current_location;
		}

		return $location;
	}

	/**
	 * Get the shortcode field.
	 *
	 * @return string
	 */
	public function get_input_shortcode() {
		$shortcode = __( 'Please save the snippet first', 'hancode' );
		if ( isset( $this->snippet_id ) ) {
			$shortcode  = sprintf( '[hancode id="%d"]', $this->snippet_id );
			$attributes = $this->snippet->get_shortcode_attributes();
			if ( ! empty( $attributes ) ) {
				$attributes_string = implode( '="" ', $attributes );
				$shortcode         = str_replace( ']', ' ' . $attributes_string . '=""]', $shortcode );
			}
		}
		$input  = sprintf(
			'<input type="text" value=\'%1$s\' id="hancode-shortcode" class="hancode-input-text" readonly />',
			$shortcode
		);
		$button = hancode_get_copy_target_button( 'hancode-shortcode' );

		return sprintf( '<div class="hancode-input-with-button">%1$s %2$s</div>', $input, $button );
	}

	/**
	 * Generic input number function.
	 *
	 * @param string     $id The id of the input field.
	 * @param string|int $value The value of the input.
	 * @param string     $description The description to display under the field.
	 * @param int        $min The minimum value.
	 *
	 * @return string
	 */
	public function get_input_number( $id, $value = '', $description = '', $min = 0 ) {
		$input = '<input type="number" class="hancode-input-number" id="' . esc_attr( $id ) . '" name="' . esc_attr( $id ) . '" value="' . esc_attr( $value ) . '" min="' . absint( $min ) . '" />';
		if ( ! empty( $description ) ) {
			$input .= '<p>' . $description . '</p>';
		}

		return $input;
	}

	/**
	 * Get a simple textarea field.
	 *
	 * @param string $id The id of the input field.
	 * @param string $value The value of the input.
	 * @param string $description The description to display under the field.
	 *
	 * @return string
	 */
	public function get_input_textarea( $id, $value = '', $description = '' ) {
		ob_start();
		echo '<div class="hancode-input-textarea">';
		wp_editor(
			wp_kses_post( $value ),
			$id,
			array(
				'media_buttons' => false,
				'textarea_rows' => 3,
				'teeny'         => true,
				'quicktags'     => false,
				'tinymce'       => array(
					'toolbar1' => 'bold,italic,underline,bullist,numlist,link',
					'toolbar2' => '',
					'toolbar3' => '',
				),
			)
		);
		echo '</div>';

		if ( ! empty( $description ) ) {
			echo '<p>' . esc_html( $description ) . '</p>';
		}

		return ob_get_clean();
	}

	/**
	 * Get the auto-insert value consistently.
	 *
	 * @return int
	 */
	private function get_auto_insert_number_value() {
		return isset( $this->snippet ) ? $this->snippet->get_auto_insert_number() : 1;
	}

	/**
	 * Markup for the basic info metabox.
	 *
	 * @return void
	 */
	public function field_basic_info() {
		$priority = isset( $this->snippet ) ? $this->snippet->get_priority() : 10;
		$note     = isset( $this->snippet ) ? $this->snippet->get_note() : '';

		ob_start();
		$this->metabox_row( __( 'Tag', 'hancode' ), $this->get_input_tag_picker() );
		$this->metabox_row( __( 'Priority', 'hancode' ), $this->get_input_number( 'hancode_priority', $priority ), 'hancode_priority' );
		$this->metabox_row( __( 'Note', 'hancode' ), $this->get_input_textarea( 'hancode_note', $note ), 'hancode_note' );

		$this->metabox(
			__( 'Basic info', 'hancode' ),
			ob_get_clean(),
			__( 'Tags: Use tags to make it easier to group similar snippets together. <br />Priority: A lower priority will result in the snippet being executed before others with a higher priority. <br />Note: Add a private note related to this snippet.', 'hancode' )
		);
	}

	/**
	 * The conditional logic field.
	 *
	 * @return void
	 */
	public function field_conditional_logic() {
		$enable_logic = isset( $this->snippet ) && $this->snippet->conditional_rules_enabled();

		$content = '<p>' . __( 'Using conditional logic you can limit the pages where you want the snippet to be auto-inserted.', 'hancode' ) . '</p>';

		$content .= '<div class="hancode-separator"></div>';
		ob_start();
		$this->metabox_row( __( 'Enable Logic', 'hancode' ), $this->get_checkbox_toggle( $enable_logic, 'hancode_conditional_logic_enable' ), 'hancode_conditional_logic_enable' );
		$this->metabox_row( __( 'Conditions', 'hancode' ), $this->get_conditional_logic_input(), 'hancode_contional_logic_conditions', '#hancode_conditional_logic_enable', '1' );

		$content .= ob_get_clean();

		$this->metabox(
			__( 'Smart Conditional Logic', 'hancode' ),
			$content,
			__( 'Enable logic to add rules and limit where your snippets are inserted automatically. Use multiple groups for different sets of rules.', 'hancode' )
		);

		$this->get_conditional_logic_dropdown();
	}

	/**
	 * Get the tag picker markup.
	 *
	 * @return string
	 */
	public function get_input_tag_picker() {
		$tags        = isset( $this->snippet ) ? $this->snippet->get_tags() : array();
		$tags_string = isset( $this->snippet ) ? implode( ',', $this->snippet->get_tags() ) : '';
		$markup      = '<select multiple="multiple" class="hancode-tags-picker" data-target="#hancode-tags">';
		foreach ( $tags as $tag ) {
			$markup .= '<option value="' . esc_attr( $tag ) . '" selected="selected">' . esc_html( $tag ) . '</option>';
		}
		$markup .= '</select>';
		$markup .= '<input type="hidden" name="hancode_tags" id="hancode-tags" value="' . esc_attr( $tags_string ) . '" />';

		return $markup;
	}

	/**
	 * Get the link to the generator page for the current snippet.
	 *
	 * @return string
	 */
	public function get_input_generator() {
		$generator = $this->snippet->get_generator();

		return sprintf(
			'<a href="%1$s" class="hancode-button hancode-button-secondary">%2$s</a>',
			add_query_arg(
				array(
					'generator' => $generator,
					'page'      => 'hancode-generator',
					'snippet'   => $this->snippet->get_id(),
				),
				admin_url( 'admin.php' )
			),
			esc_html__( 'Update Generated Snippet', 'hancode' )
		);
	}

	/**
	 * The hidden fields needed to identify the form submission.
	 *
	 * @return void
	 */
	public function hidden_fields() {
		if ( ! isset( $this->snippet_id ) ) {
			return;
		}
		?>
		<input type="hidden" name="id" value="<?php echo esc_attr( $this->snippet_id ); ?>"/>
		<?php
	}

	/**
	 * Output of the page wrapped in a form.
	 *
	 * @return void
	 */
	public function output() {
		if ( $this->show_library ) {
			// Don't wrap with form when showing library.
			parent::output();

			return;
		}
		?>
		<form action="<?php echo esc_url( $this->get_page_action_url() ); ?>" method="post" id="hancode-snippet-manager-form" autocomplete="off">
			<?php parent::output(); ?>
		</form>
		<?php
	}

	/**
	 * The bottom of the header part.
	 *
	 * @return void
	 */
	public function output_header_bottom() {
		?>
		<div class="hancode-column">
			<h1><?php echo esc_html( $this->header_title ); ?></h1>
		</div>
		<?php
		// If we're displaying the libray screen, return early and hide right-side buttons.
		if ( $this->show_library ) {
			return;
		}
		?>
		<div class="hancode-column">
			<?php $this->header_buttons(); ?>
		</div>
		<?php
	}

	/**
	 * Add header buttons on the right side of the header.
	 *
	 * @return void
	 */
	public function header_buttons() {
		$active = isset( $this->snippet ) && $this->snippet->is_active();
		?>
		<span class="hancode-status-toggle" data-show-if-id="[name='hancode_auto_insert_location']" data-hide-if-value="on_demand">
		<label class="hancode-status-text" for="hancode_active">
			<span class="screen-reader-text">
				<?php esc_html_e( 'Snippet Status:', 'hancode' ); ?>
			</span>
			<span data-show-if-id="#hancode_active" data-show-if-value="1" style="display: none">
				<?php esc_html_e( 'Active', 'hancode' ); ?>
			</span>
			<span data-show-if-id="#hancode_active" data-show-if-value="0" style="display:none;">
				<?php esc_html_e( 'Inactive', 'hancode' ); ?>
			</span>
		</label>
		<?php echo $this->get_checkbox_toggle( $active, 'hancode_active' ); ?>
		</span>
		<button
				class="hancode-button hancode-button-secondary hancode-button-execute-now"
				id="hancode_execute_now"
				data-show-if-id="[name='hancode_auto_insert_location']"
				data-show-if-value="on_demand"
				type="submit"
				name="execute_now"
				<?php disabled( $this->is_read_only ); ?>
				value="execute_now" style="display:none;">
			<?php esc_html_e( 'Execute Snippet Now', 'hancode' ); ?>
		</button>
		<?php
		if ( isset( $this->snippet ) && $this->snippet->is_generated() ) {
			echo $this->get_input_generator();
		}

		// Check if snippet has updates and add sync button if needed.
		$update_info = $this->snippet_has_update();
		$has_auth    = hancode()->library_auth->has_auth() ? 1 : 0;
		if ( $update_info ) {
			$current_url     = add_query_arg(
				array(
					'page'       => 'hancode-snippet-manager',
					'snippet_id' => $this->snippet->get_id(),
					'sync'       => 'true',
					'_wpnonce'   => wp_create_nonce( 'hancode_sync_snippet' ),
				),
				admin_url( 'admin.php' )
			);
			$current_version = isset( $update_info['current_version'] ) ? $update_info['current_version'] : '';
			$latest_version  = isset( $update_info['latest_version'] ) ? $update_info['latest_version'] : '';
			?>
			<a href="<?php echo esc_url( $current_url ); ?>" data-has-auth="<?php echo $has_auth; ?>" data-current-version="<?php echo esc_attr( $current_version ); ?>" data-latest-version="<?php echo esc_attr( $latest_version ); ?>" class="hancode-sync-button sync-snippet">
				<?php esc_html_e( 'Update Available', 'hancode' ); ?>
			</a>
			<?php
		}

		do_action( 'hancode_header_buttons', $this->snippet );
		$this->live_preview_button();
		$this->update_button();
	}

	/**
	 * The Update snippet button.
	 *
	 * @return void
	 */
	public function update_button() {
		?>
		<button class="hancode-button" type="submit" value="publish" name="button" <?php disabled( $this->is_read_only ); ?>><?php echo esc_html( $this->publish_button_text ); ?></button>
		<?php
	}

	/**
	 * The Live Preview button for CSS and SCSS snippets.
	 *
	 * @return void
	 */
	public function live_preview_button() {
		$is_new_snippet      = ! isset( $this->snippet_id );
		$supported_types     = array( 'css', 'scss' );

		// For existing snippets, only show for CSS and SCSS snippets.
		if ( ! $is_new_snippet && ! in_array( $this->snippet->get_code_type(), $supported_types, true ) ) {
			return;
		}

		// Determine current location and allowed site-wide locations for JS to validate before launching preview.
		$location            = $is_new_snippet ? 'site_wide_header' : $this->snippet->get_location();
		$supported_locations = array( 'site_wide_header', 'site_wide_footer', 'site_wide_body' );

		// Build the live preview URL.
		$preview_url = add_query_arg(
			array(
				'page'       => 'hancode-live-preview',
				'snippet_id' => $is_new_snippet ? 0 : $this->snippet_id,
				'_wpnonce'   => wp_create_nonce( 'hancode-live-preview' ),
			),
			admin_url( 'admin.php' )
		);

		// Store current CSS in transient before opening preview (only for existing snippets).
		if ( ! $is_new_snippet ) {
			$this->store_css_for_preview();
		}
		?>
		<a href="<?php echo esc_url( $preview_url ); ?>" class="hancode-button hancode-button-secondary hancode-live-preview-button" id="hancode-live-preview-button" data-current-location="<?php echo esc_attr( $location ); ?>" data-allowed-locations="<?php echo esc_attr( implode( ',', $supported_locations ) ); ?>" data-is-new="<?php echo $is_new_snippet ? '1' : '0'; ?>" data-show-if-id="#hancode_snippet_type" data-show-if-value="<?php echo esc_attr( implode( ',', $supported_types ) ); ?>">
			<?php hancode_icon( 'eye', 15, 10, "0 0 17 10" ); ?>
			<?php esc_html_e( 'Live Preview', 'hancode' ); ?>
		</a>
		<?php
	}

	/**
	 * Store the current CSS/SCSS in a transient for preview.
	 *
	 * @return void
	 */
	private function store_css_for_preview() {
		if ( ! isset( $this->snippet ) ) {
			return;
		}

		$user_id   = get_current_user_id();
		$code_type = $this->snippet->get_code_type();

		// For SCSS, store in the source transient. The compiled CSS will be generated client-side.
		if ( 'scss' === $code_type ) {
			$transient_key = "hancode_preview_scss_source_{$user_id}_{$this->snippet_id}";
		} else {
			$transient_key = "hancode_preview_css_{$user_id}_{$this->snippet_id}";
		}

		// Store the current code for 1 hour.
		set_transient( $transient_key, $this->snippet->get_code(), HOUR_IN_SECONDS );
	}

	

	/**
	 * Handle a form submit here.
	 *
	 * @return void
	 */
	public function submit_listener() {
		if ( ! isset( $_REQUEST[ $this->nonce_name ] ) || ! wp_verify_nonce( sanitize_key( $_REQUEST[ $this->nonce_name ] ), $this->action ) ) {
			// Nonce is missing, so we're not even going to try.
			return;
		}
		if ( ! $this->can_edit ) {
			return;
		}
		// Active snippets are read-only for users who cannot activate; do not process the save.
		// Hancode_Snippet::save() enforces this too, as a backstop for any other entry point.
		if ( $this->is_read_only ) {
			return;
		}
		$code_type    = isset( $_POST['hancode_snippet_type'] ) ? sanitize_text_field( wp_unslash( $_POST['hancode_snippet_type'] ) ) : 'html';
		$snippet_code = isset( $_POST['hancode_snippet_code'] ) ? $_POST['hancode_snippet_code'] : '';  // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.MissingUnslash, WordPress.Security.ValidatedSanitizedInput.InputNotSanitized

		// Bind the submitted code type to the user's tier and require object-level edit on an existing snippet.
		$submitted_id = empty( $_REQUEST['id'] ) ? 0 : absint( $_REQUEST['id'] );
		if ( ! Hancode_Snippet_Input::can_edit( $code_type, $submitted_id ) ) {
			wp_die( esc_html__( 'Sorry, you are not allowed to edit snippets of this type.', 'hancode' ), '', array( 'response' => 403 ) );
		}

		$snippet_code = Hancode_Snippet_Input::prepare_code( $snippet_code, $code_type );

		$tags = array();

		if ( isset( $_POST['hancode_tags'] ) ) {
			$tags = trim( sanitize_text_field( wp_unslash( $_POST['hancode_tags'] ) ) );
			if ( ! empty( $tags ) ) {
				$tags = explode( ',', $tags );
			}
		}

		$rules = isset( $_POST['hancode_cl_rules'] ) ? json_decode( sanitize_textarea_field( wp_unslash( $_POST['hancode_cl_rules'] ) ), true ) : array();
		// save() unslashes the rules, so slash the decoded values to keep their backslashes.
		$rules = wp_slash( $rules );

		if ( isset( $_POST['hancode_shortcode_attributes'] ) ) {
			$attributes = array_map( 'sanitize_key', wp_unslash( $_POST['hancode_shortcode_attributes'] ) );
		} else {
			$attributes = array();
		}
		$active      = isset( $_REQUEST['hancode_active'] );
		$location    = isset( $_POST['hancode_auto_insert_location'] ) ? sanitize_text_field( wp_unslash( $_POST['hancode_auto_insert_location'] ) ) : '';
		$execute_now = isset( $_POST['execute_now'] ) && 'execute_now' === $_POST['execute_now'] && 'on_demand' === $location;

		if ( $execute_now ) {
			// If we are executing now we should never save the snippet as active.
			$active = false;
		}
		$snippet_id        = empty( $_REQUEST['id'] ) ? 0 : absint( $_REQUEST['id'] );
		$previous_snippet  = hancode_get_snippet( $snippet_id );
		$previously_active = $previous_snippet->is_active();

		$snippet = hancode_get_snippet(
			array(
				'id'                   => $snippet_id,
				// save() unslashes the title, note and location extra, so slash them again after sanitizing.
				'title'                => isset( $_POST['hancode_snippet_title'] ) ? wp_slash( sanitize_text_field( wp_unslash( $_POST['hancode_snippet_title'] ) ) ) : '',
				'code'                 => $snippet_code,
				'active'               => $active,
				'code_type'            => $code_type,
				'location'             => $location,
				'insert_number'        => isset( $_POST['hancode_auto_insert_number'] ) ? absint( $_POST['hancode_auto_insert_number'] ) : 0,
				'auto_insert'          => isset( $_POST['hancode_auto_insert'] ) ? absint( $_POST['hancode_auto_insert'] ) : 0,
				'tags'                 => $tags,
				'use_rules'            => isset( $_POST['hancode_conditional_logic_enable'] ),
				'rules'                => $rules,
				'priority'             => isset( $_POST['hancode_priority'] ) ? intval( $_POST['hancode_priority'] ) : 10,
				'note'                 => isset( $_POST['hancode_note'] ) ? wp_slash( wp_kses_post( wp_unslash( $_POST['hancode_note'] ) ) ) : '',
				'location_extra'       => isset( $_POST['hancode_auto_insert_location_extra'] ) ? wp_slash( sanitize_text_field( wp_unslash( $_POST['hancode_auto_insert_location_extra'] ) ) ) : '',
				'shortcode_attributes' => $attributes,
			)
		);

		if ( empty( $snippet->title ) ) {
			$snippet->title = $snippet->get_untitled_title();
		}

		$message_number = 1;
		$active_wanted  = $snippet->active;

		if ( 0 === $snippet->id ) {
			// If it's a new snippet display a different message.
			$message_number = 2;
		}

		$this->add_extra_snippet_data( $snippet );

		// The posted code is slashed; the activation check must unslash it before running it.
		hancode()->execute->set_activation_code_slashed( true );
		$id = $snippet->save();
		hancode()->execute->set_activation_code_slashed( false );

		// Save the last used code type.
		update_user_meta( get_current_user_id(), 'hancode_default_code_type', $code_type );

		if ( $active_wanted !== $snippet->is_active() ) {
			// If the snippet failed to change status display an error message.
			$message_number = 3;
			// If the current user is not allowed to change snippet status, display a different message.
			if ( ! current_user_can( 'hancode_activate_snippets' ) ) { //phpcs:ignore
				$message_number = 4;
			}

			if ( $previously_active ) {
				$message_number = 6;
			}
		}

		// Only run on-demand execution if the user can activate this snippet's code type.
		if ( $execute_now && ! current_user_can( 'hancode_activate_snippets', $snippet ) ) {
			$execute_now = false;
		}

		// Now that we saved the data, let's execute the snippet if needed. A refused save runs nothing.
		if ( $execute_now && $id ) {
			// The on-demand code is the posted, still-slashed value; mark it so the run unslashes it like the activation check.
			hancode()->execute->doing_activation();
			// The rules were slashed for save(), so check them as typed.
			$snippet->load_from_array( array( 'rules' => wp_unslash( $snippet->get_conditional_rules() ) ) );
			hancode()->execute->set_activation_code_slashed( true );
			$snippet->execute( apply_filters( 'hancode_on_demand_ignore_conditional_logic', false ) );
			hancode()->execute->set_activation_code_slashed( false );
			$message_number = 5;
		}

		if ( $id ) {
			wp_safe_redirect( $this->get_after_save_redirect_url( $id, $message_number ) );
			exit;
		}
	}

	/**
	 * Get the URL to redirect to after a snippet is saved.
	 *
	 * @param int $snippet_id The snippet id that was just saved.
	 * @param int $message_number The message number to display.
	 *
	 * @return string
	 */
	protected function get_after_save_redirect_url( $snippet_id, $message_number = 1 ) {
		return add_query_arg(
			array(
				'snippet_id' => $snippet_id,
				'message'    => $message_number,
				'error'      => hancode()->error->get_last_error_message(),
			),
			$this->get_page_action_url()
		);
	}

	/**
	 * Load page-specific scripts.
	 *
	 * @return void
	 */
	public function page_scripts() {
		if ( $this->show_library ) {
			// Packs tab assets — only needed when the library/tabs view is shown.
			// dashicons is auto-enqueued in WP admin; no extra icon font load.
			wp_enqueue_style(
				'hancode-packs',
				HANCODE_PLUGIN_URL . 'assets/css/admin-packs.css',
				array(),
				HANCODE_VERSION
			);
			wp_enqueue_script(
				'hancode-packs',
				HANCODE_PLUGIN_URL . 'assets/js/admin/packs.js',
				array(),
				HANCODE_VERSION,
				true
			);
			return;
		}

		$editor = new Hancode_Code_Editor( $this->code_type );
		$editor->load_hint_scripts();
		$editor->set_setting( 'autoCloseTags', true );
		$editor->set_setting( 'matchTags', array( 'bothTags' => true ) );
		if ( $this->is_read_only ) {
			$editor->set_setting( 'readOnly', 'nocursor' );
		}

		$editor->register_editor( 'hancode_snippet_code' );
		$editor->init_editor();
	}

	/**
	 * Get the snippet type based on the context.
	 *
	 * @return void
	 */
	public function set_code_type() {
		if ( isset( $this->snippet ) ) {
			$this->code_type = $this->snippet->get_code_type();
		} else {
			$user_code_type = get_user_meta( get_current_user_id(), 'hancode_default_code_type', true );
			if ( ! empty( $user_code_type ) ) {
				$this->code_type = $user_code_type;
			}
			$this->code_type = apply_filters( 'hancode_default_code_type', $this->code_type );
			$snippet_types   = hancode()->execute->get_options();
			// If the selected code type is not in the available types, change the selected type to the first available type.
			if ( ! isset( $snippet_types[ $this->code_type ] ) ) {
				$this->code_type = key( $snippet_types );
			}
		}
	}

	/**
	 * Get the conditional logic options input markup.
	 *
	 * @return string
	 */
	public function get_conditional_logic_input() {

		$conditional_rules = isset( $this->snippet ) ? wp_json_encode( $this->snippet->get_conditional_rules() ) : '';

		$markup = $this->get_conditional_select_show_hide();

		$markup .= sprintf( '<div id="hancode-conditions-holder">%s</div>', $this->build_conditional_rules_form() );
		$markup .= sprintf( '<button type="button" class="hancode-button" id="hancode-cl-add-group">%s</button>', __( '+ Add new group', 'hancode' ) );
		$markup .= sprintf( '<script type="text/template" id="hancode-conditions-group-markup">%s</script>', $this->get_conditions_group_markup() );
		$markup .= sprintf( '<script type="text/template" id="hancode-conditions-group-row-markup">%s</script>', $this->get_conditions_group_row_markup() );
		$markup .= sprintf( '<input type="hidden" name="hancode_cl_rules" id="hancode-cl-rules" value="%s" />', esc_attr( $conditional_rules ) );

		return $markup;
	}

	/**
	 * Markup for the show/hide select input.
	 *
	 * @return string
	 */
	public function get_conditional_select_show_hide() {
		$rules    = isset( $this->snippet ) ? $this->snippet->get_conditional_rules() : array();
		$selected = empty( $rules ) ? 'show' : $rules['show'];
		$options  = array(
			'show' => __( 'Show', 'hancode' ),
			'hide' => __( 'Hide', 'hancode' ),
		);

		$markup = '<div class="hancode-inline-select">';

		$markup .= '<select id="hancode-cl-show-hide">';
		foreach ( $options as $value => $label ) {
			$markup .= sprintf(
				'<option value="%1$s" %2$s>%3$s</option>',
				esc_attr( $value ),
				selected( $value, $selected, false ),
				esc_html( $label )
			);
		}
		$markup .= '</select>';
		$markup .= '<label for="hancode-cl-show-hide">';
		$markup .= sprintf( '<span>%s</span>', __( 'This code snippet if', 'hancode' ) );
		$markup .= '</label>';
		$markup .= '</div>';

		return $markup;
	}

	/**
	 * Build back the form markup from the stored conditions.
	 *
	 * @return string|void
	 */
	public function build_conditional_rules_form() {
		if ( ! isset( $this->snippet ) ) {
			return;
		}
		$options = hancode()->conditional_logic->get_all_admin_options();
		$rules   = $this->snippet->get_conditional_rules();
		if ( empty( $rules ) || empty( $rules['groups'] ) ) {
			return;
		}
		$form_groups = array();
		foreach ( $rules['groups'] as $group_rows ) {
			$rows = array();
			foreach ( $group_rows as $row ) {
				$type_options = $options[ $row['type'] ];
				$value_option = $type_options['options'][ $row['option'] ];

				// Construct the meta array.
				$meta = array(
					'post' => isset( $row['meta_key'] ) ? $row['meta_key'] : '',
					'user' => isset( $row['user_meta_key'] ) ? $row['user_meta_key'] : '',
				);

				$rows[] = $this->get_conditions_group_row_markup(
					$row['option'],
					$row['relation'],
					$this->get_input_markup_by_type( $value_option, $row['value'] ),
					$meta
				);
			}

			$form_groups[] = $this->get_conditions_group_markup( implode( '', $rows ) );
		}

		return implode( '', $form_groups );
	}

	/**
	 * Process the type options and return the input markup.
	 *
	 * @param array  $data The data with the settings/options.
	 * @param string $value The value currently selected.
	 *
	 * @return string
	 */
	private function get_input_markup_by_type( $data, $value ) {
		$markup = '';
		switch ( $data['type'] ) {
			case 'select':
				$multiple = isset( $data['multiple'] ) && $data['multiple'] ? 'multiple' : '';
				$class    = isset( $data['multiple'] ) && $data['multiple'] ? 'hancode-select2' : '';
				$markup   = '<select class=' . esc_attr( $class ) . '  ' . $multiple . '>';
				if ( empty( $value ) ) {
					$value = false;
				}
				$selected = ! is_array( $value ) ? array( $value ) : $value;
				foreach ( $data['options'] as $option ) {
					$markup .= '<option value="' . esc_attr( $option['value'] ) . '" ' . selected( in_array( $option['value'], $selected, true ), true, false ) . ' ' . disabled( isset( $option['disabled'] ) && $option['disabled'], true, false ) . '>' . esc_html( $option['label'] ) . '</option>';
				}
				$markup .= '</select>';
				break;
			case 'text':
				$markup = sprintf( '<input type="text" class="hancode-input-text" value="%s" />', esc_attr( $value ) );
				break;
			case 'time':
				$markup = sprintf( '<input type="text" class="hancode-input-text hancode-input-time" value="%s" />', esc_attr( $value ) );
				break;
			case 'date':
				$value  = ! empty( $value ) ? date_i18n( 'Y-m-d', strtotime( $value ) ) : '';
				$markup = sprintf( '<input type="text" class="hancode-input-text hancode-input-date" value="%s" />', esc_attr( $value ) );
				break;
			case 'datetime':
				$value  = ! empty( $value ) ? date_i18n( 'Y-m-d H:i', strtotime( $value ) ) : '';
				$markup = sprintf( '<input type="text" class="hancode-input-text hancode-input-datetime" value="%s" />', esc_attr( $value ) );
				break;
			case 'ajax':
				$options  = isset( $data['labels_callback'] ) ? $data['labels_callback']( $value ) : array();
				$multiple = isset( $data['multiple'] ) && $data['multiple'] ? 'multiple' : '';
				$markup   = '<select class="hancode-select2-ajax" data-action="' . esc_attr( $data['options'] ) . '" ' . $multiple . '>';
				foreach ( $options as $option ) {
					$markup .= '<option value="' . esc_attr( $option['value'] ) . '" ' . selected( true, true, false ) . '>' . esc_html( $option['label'] ) . '</option>';
				}
				$markup .= '</select>';
				break;
		}

		return $markup;
	}

	/**
	 * Build the markup for an empty conditional logic group.
	 *
	 * @param string $rows Optional, already-built rows markup.
	 *
	 * @return string
	 */
	private function get_conditions_group_markup( $rows = '' ) {
		$markup = '<div class="hancode-cl-group">';

		$markup .= $this->get_conditions_group_or_markup();
		$markup .= '<div class="hancode-cl-group-rules">' . $rows . '</div>';
		$markup .= sprintf(
			'<button class="hancode-button hancode-cl-add-row" type="button" title="%2$s">%1$s</button>',
			_x( 'AND', 'Conditional logic add another "and" rules row.', 'hancode' ),
			esc_attr__( 'Add another "AND" rules row.', 'hancode' )
		);
		$markup .= '</div>';

		return $markup;
	}

	/**
	 * Build the markup for a conditional logic row. All parameters are optional and if
	 * left empty it will return the template to be used in JS.
	 *
	 * @param string $type The value for the type input.
	 * @param string $relation The value for the relation field.
	 * @param string $value The value selected for this row.
	 * @param array  $meta Optional, meta data for user or post meta.
	 *
	 * @return string
	 */
	private function get_conditions_group_row_markup( $type = '', $relation = '', $value = '', $meta = array() ) {
		$options = hancode()->conditional_logic->get_all_admin_options();

		$markup = '<div class="hancode-cl-rules-row">';

		$markup .= '<div class="hancode-cl-rules-row-options">';
		$markup .= '<span class="hancode-cl-rule-type-container">';
		$markup .= '<select class="hancode-cl-rule-type">';
		foreach ( $options as $opt_group ) {
			$markup .= '<optgroup label="' . esc_attr( $opt_group['label'] ) . '" data-type="' . esc_attr( $opt_group['name'] ) . '">';
			foreach ( $opt_group['options'] as $key => $option ) {
				$data_attrs = '';
				if ( isset( $option['upgrade'] ) && is_array( $option['upgrade'] ) ) {
					if ( isset( $option['upgrade']['title'] ) ) {
						$data_attrs = 'data-upgrade-title= "' . esc_attr( $option['upgrade']['title'] ) . '"';
					}
					if ( isset( $option['upgrade']['text'] ) ) {
						$data_attrs .= ' data-upgrade-text="' . esc_attr( $option['upgrade']['text'] ) . '"';
					}
					if ( isset( $option['upgrade']['link'] ) ) {
						$data_attrs .= ' data-upgrade-link="' . esc_attr( $option['upgrade']['link'] ) . '"';
					}
					if ( isset( $option['upgrade']['button'] ) ) {
						$data_attrs .= ' data-upgrade-button="' . esc_attr( $option['upgrade']['button'] ) . '"';
					}
				}
				$markup .= '<option value="' . esc_attr( $key ) . '" ' . selected( $type, $key, false ) . ' ' . disabled( isset( $option['disabled'] ) && $option['disabled'], true, false ) . $data_attrs . '>' . esc_html( $option['label'] ) . '</option>';
			}
			$markup .= '</optgroup>';
		}
		$markup .= '</select>';
		$markup .= '</span>'; // hancode-cl-rule-type-container.

		// Display the appropriate input based on the type.
		if ( 'user_meta' === $type || 'post_meta' === $type ) {
			$meta_key = '';
			if ( 'post_meta' === $type && isset( $meta['post'] ) ) {
				$meta_key   = $meta['post'];
				$identifier = 'hancode-cl-rule-meta-key';
			} elseif ( 'user_meta' === $type && isset( $meta['user'] ) ) {
				$meta_key   = $meta['user'];
				$identifier = 'hancode-cl-rule-user-meta-key';
			}

			$markup .= '<div class="' . $identifier . '-container">';
			$markup .= '<input type="text" class="' . $identifier . ' hancode-input-text" name="' . $identifier . '" placeholder="Enter Meta Key" value="' . esc_attr( $meta_key ) . '">';
			$markup .= '</div>';
		}

		$markup .= $this->get_conditions_relation_select( $relation );
		$markup .= '<div class="hancode-cl-rule-value">' . $value . '</div>';
		$markup .= '</div>'; // rules-row-options.
		$markup .= '<button class="hancode-button-just-icon hancode-cl-remove-row" type="button" title="' . esc_attr__( 'Remove Row', 'hancode' ) . '">' . get_hancode_icon( 'remove' ) . '</button>';
		$markup .= '</div>'; // rules-row.

		return $markup;
	}

	/**
	 * Get the markup for the relation field.
	 *
	 * @param string $relation Optional selected relation.
	 *
	 * @return string
	 */
	private function get_conditions_relation_select( $relation = '' ) {
		$options = hancode_get_conditions_relation_labels();
		$markup  = '<select class="hancode-cl-rule-relation">';
		foreach ( $options as $value => $label ) {
			$markup .= '<option value="' . esc_attr( $value ) . '" ' . selected( $relation, $value, false ) . '>' . esc_html( $label ) . '</option>';
		}
		$markup .= '</select>';

		return $markup;
	}

	/**
	 * The markup for the "or" displayed between groups.
	 *
	 * @return string
	 */
	private function get_conditions_group_or_markup() {
		$markup = '<div class="hancode-cl-group-or">';

		$markup .= '<div class="hancode-cl-group-or-line"></div>';
		$markup .= '<div class="hancode-cl-group-or-text">' . _x( 'OR', 'Conditional logic "or" another rule', 'hancode' ) . '</div>';
		$markup .= '</div>';

		return $markup;
	}

	/**
	 * Add conditions to the admin script when on this page.
	 *
	 * @param array $data The localized data used in wp_localize_script.
	 *
	 * @return array
	 * @see hancode_admin_scripts
	 */
	public function add_conditional_rules_to_script( $data ) {
		if ( ! isset( $data['conditions'] ) ) {
			$data['conditions'] = hancode()->conditional_logic->get_all_admin_options( true );
		}

		$data['snippet_id']             = isset( $this->snippet_id ) ? $this->snippet_id : 0;
		$data['shortcode_attributes']   = __( 'Shortcode Attributes', 'hancode' );
		$data['php_cl_location_notice'] = sprintf(
		// Translators: %1$s Opening anchor tag. %2$s Closing anchor tag.
			__( 'For better results using conditional logic with PHP snippets we automatically switched the auto-insert location to "Frontend Conditional Logic" that runs later. If you want to run the snippet earlier please switch back to "Run Everywhere" but note not all conditional logic options will be available. %1$sRead more%2$s', 'hancode' ),
			'<a href="' . hancode_utm_url( 'https://wpcode.com/docs/conditional-logic-php-snippets/', 'snippet-editor', 'php-conditional-logic' ) . '" target="_blank">',
			'</a>'
		);

		$error_line = 0;
		if ( isset( $this->snippet ) ) {
			$last_error = $this->snippet->get_last_error();
			if ( ! empty( $last_error['error_line'] ) ) {
				$error_line = $last_error['error_line'];
			}
		}

		$data['cl_labels']          = hancode_get_conditions_relation_labels();
		$data['cl_labels_custom']   = $this->get_conditional_logic_operators_custom_labels();
		$data['error_line']         = $error_line;
		$data['error_line_message'] = esc_html__( 'The snippet has been recently deactivated due to an error on this line', 'hancode' );
		$data['is_locked']          = $this->is_locked;
		$data['locked_by']          = $this->locked_by;
		// Translators: The name of the user that is currently editing the snippet is appended at the end.
		$data['edited']           = esc_html__( 'This snippet is currently being edited by ', 'hancode' );


		// Live preview save prompt strings.
		$data['live_preview_save_title']  = esc_html__( 'Save Snippet First', 'hancode' );
		$data['live_preview_save_text']   = esc_html__( 'Please save your CSS snippet first before using Live Preview. This will allow you to preview your changes in real-time.', 'hancode' );
		$data['live_preview_save_button'] = esc_html__( 'Save Snippet', 'hancode' );
		$data['cancel']                   = esc_html__( 'Cancel', 'hancode' );

		return $data;
	}

	/**
	 * Add a body class specific to the code type of the current snippet.
	 *
	 * @param string $body_class The body class.
	 *
	 * @return string
	 */
	public function body_class_code_type( $body_class ) {
		$body_class .= ' hancode-code-type-' . $this->code_type;

		if ( empty( $this->snippet ) ) {
			$body_class .= ' hancode-new-snippet';
		}

		return $body_class;
	}

	/**
	 * If the editor should grow with the code, add a body class.
	 *
	 * @param string $body_class The body class.
	 *
	 * @return string
	 */
	public function maybe_editor_height_auto( $body_class ) {
		$height_auto = hancode()->settings->get_option( 'editor_height_auto' );
		if ( false !== $height_auto ) {
			$body_class .= ' hancode-editor-auto ';
		}

		return $body_class;
	}

	/**
	 * If the current user has syntax_highlighting disabled add a body class.
	 *
	 * @param string $body_class The body class.
	 *
	 * @return string
	 */
	public function maybe_syntax_highlighting_disabled( $body_class ) {
		$user = wp_get_current_user();

		if ( ! isset( $user->syntax_highlighting ) || 'false' === $user->syntax_highlighting || ! function_exists( 'wp_enqueue_code_editor' ) ) {
			$body_class .= ' hancode-syntax-highlighting-disabled ';
		}

		return $body_class;
	}

	/**
	 * If we have a custom height set, output the styles to change that.
	 * Also, check if the auto-height is set.
	 *
	 * @return void
	 */
	public function maybe_editor_height() {
		// Let's check if the auto-height is not enabled.
		$height_auto = hancode()->settings->get_option( 'editor_height_auto' );
		if ( false !== $height_auto ) {
			return;
		}

		$height = hancode()->settings->get_option( 'editor_height' );
		if ( ! $height ) {
			return;
		}

		echo '<style>.CodeMirror {height: ' . absint( $height ) . 'px;}</style>';
	}

	

	/**
	 * Method used to output the markup for the shortcode attributes input.
	 *
	 * @return void
	 */
	public function get_input_row_shortcode_attributes() {
		$button = sprintf(
			'<button class="hancode-button hancode-button-icon hancode-button-secondary" id="hancode_add_attribute" type="button"><span>%1$s</span> %2$s</button>',
			get_hancode_icon( 'plus', 16, 16, '0 96 960 960' ),
			__( 'Add&nbsp;Attribute', 'hancode' )
		);
		$input  = sprintf(
			'<div class="hancode-input-with-button"><input type="text" id="hancode-shortcode-attribute-name" placeholder="%1$s" class="hancode-input-text" />%2$s</div>',
			__( 'Attribute name', 'hancode' ),
			$button
		);

		$input .= $this->help_icon(
			sprintf(
			// Translators: %1$s is the opening <code> tag, %2$s is the closing </code> tag.
				__( 'Use this field to define the attribute name for your shortcode and click Add Attribute. Attributes added here will be available to use as smart tags and as variables inside snippets. E.g. an attribute named "keyword" will be available in a PHP snippet as %1$s$keyword%2$s. %3$sLearn more%4$s.', 'hancode' ),
				'<code>',
				'</code>',
				'<a href="' . hancode_utm_url( 'https://wpcode.com/docs/shortcode-attributes/', 'snippet-editor', 'shortcode-attributes' ) . '" target="_blank">',
				'</a>'
			),
			false
		);

		$input .= '<div id="hancode-shortcode-attributes-list" class="hancode-shortcode-attributes-list">';
		$input .= $this->get_shortcode_attributes_list();
		$input .= '<script type="text/template" id="hancode_shortcode_attribute_list_item_template">' . $this->get_shortcode_attribute_list_item() . '</script>';
		$input .= '</div>';

		$this->metabox_row(
			__( 'Shortcode Attributes', 'hancode' ),
			$input,
			'hancode-shortcode-attribute-name',
			'',
			''
		);
	}

	/**
	 * Get the markup of the shortcode attributes list.
	 *
	 * @return string|void
	 */
	public function get_shortcode_attributes_list() {
		if ( ! isset( $this->snippet ) ) {
			return '<ul></ul>';
		}
		$attributes = $this->snippet->get_shortcode_attributes();
		if ( empty( $attributes ) ) {
			return '<ul></ul>';
		}
		$output = '<ul>';
		foreach ( $attributes as $attribute ) {
			$output .= sprintf(
				$this->get_shortcode_attribute_list_item(),
				esc_html( $attribute )
			);
		}
		$output .= '</ul>';

		return $output;
	}

	/**
	 * Get the markup of the shortcode attribute list item.
	 *
	 * @return string
	 */
	public function get_shortcode_attribute_list_item() {
		return sprintf(
			'<li><span class="hancode-shortcode-attribute-name">%1$s</span><button class="hancode-shortcode-attribute-remove hancode-button-just-icon">%2$s</button><input name="hancode_shortcode_attributes[]" class="hancode-shortcode-attribute-item-input" value="%1$s" type="hidden" /></li>',
			'%1$s',
			get_hancode_icon( 'trash' )
		);
	}

	

	

	

	

	

	

	/**
	 * Get the markup of the schedule main dates inputs.
	 *
	 * @param string $id The id of the input.
	 * @param string $value The value of the input.
	 * @param string $label The label of the input.
	 * @param string $placeholder The placeholder of the input.
	 * @param string $clear_text The text of the clear button.
	 * @param bool   $readonly If the input should be readonly.
	 *
	 * @return string
	 */
	public function get_input_datetime( $id, $value = '', $label = '', $placeholder = '', $clear_text = '', $readonly = false ) {

		$markup = '';
		if ( $label ) {
			$markup .= sprintf(
				'<div class="hancode-input-row-label screen-reader-text">
					<label for="%1$s">%2$s</label>
				</div>',
				esc_attr( $id ),
				esc_html( $label )
			);
		}
		$markup .= '<div class="hancode-input-row-input">';
		$markup .= sprintf(
			'<input type="text" class="hancode-input-text hancode-input-datetime" id="%1$s" name="%1$s" value="%2$s" placeholder="%3$s" %4$s />',
			esc_attr( $id ),
			esc_attr( $value ),
			esc_attr( $placeholder ),
			$readonly ? 'readonly' : ''
		);
		if ( ! empty( $clear_text ) ) {
			$markup .= sprintf(
				'<button type="button" class="hancode-input-button hancode-input-button-clear" title="%1$s" style="%3$s">%2$s</button>',
				esc_attr( $clear_text ),
				get_hancode_icon( 'close', 16, 16 ),
				! empty( $value ) ? '' : 'display:none;'
			);
		}
		$markup .= '</div>';

		return $markup;
	}

	/**
	 * Add extra snippet data.
	 *
	 * @param Hancode_Snippet $snippet Snippet about to be saved, passed by reference.
	 *
	 * @return void
	 */
	public function add_extra_snippet_data( &$snippet ) {
	}

	/**
	 * Markup for shortcode locations
	 *
	 * @return void
	 */
	public function get_shortcode_locations() {
		$button = sprintf(
			'<button class="hancode-button hancode-button-secondary" id="hancode-find-locations" type="button">
				<span>%s</span>
			</button>',
			__( 'Find Where This Shortcode Is Used', 'hancode' )
		);

		$help = $this->help_icon(
			__( 'Click to search for any posts or pages where this shortcode is being used.', 'hancode' ),
			false
		);

		$input  = '<div id="hancode-shortcode-locations-list" class="hancode-shortcode-locations-list">';
		$input .= '<div class="hancode-button-row">' . $button . $help . '</div>';
		$input .= '<div id="hancode-locations-list"></div>';
		$input .= '</div>';

		$this->metabox_row(
			__( 'Locations Used', 'hancode' ),
			$input,
			'hancode-shortcode-locations',
			'',
			''
		);
	}

	

	

	

	/**
	 * Get a styled radio input with an icon.
	 *
	 * @param string $icon Icon to use for label, @see get_hancode_icon.
	 * @param string $label The text of the label to display.
	 * @param string $value The value of the radio input.
	 * @param string $name The input name (for PHP).
	 * @param bool   $checked Whether the input is checked or not.
	 * @param string $id Unique id for the input, by default name + value will be used.
	 * @param bool   $disabled Whether the input should be disabled.
	 *
	 * @return string
	 */
	public function get_radio_field_icon( $icon = '', $label = '', $value = '', $name = '', $checked = false, $id = '', $disabled = false ) {

		$id    = empty( $id ) ? $name . '-' . $value : $id;
		$html  = '<div class="hancode-input-radio">';
		$html .= sprintf(
			'<input type="radio" name="%1$s" id="%2$s" value="%3$s" %4$s %5$s />',
			esc_attr( $name ),
			esc_attr( $id ),
			esc_attr( $value ),
			checked( $checked, true, false ),
			disabled( $disabled, true, false )
		);
		$html .= sprintf(
			'<label for="%1$s"><span class="hancode-input-radio-icon">%2$s</span><span class="hancode-input-radio-label">%3$s</span></label>',
			esc_attr( $id ),
			get_hancode_icon( $icon, 48, 48 ),
			wp_kses_post( $label )
		);
		$html .= '</div>';

		return $html;
	}

	

	/**
	 * Display a notice if the snippet loaded for editing triggered an error.
	 *
	 * @return void
	 */
	public function maybe_show_error_notice() {
		if ( ! isset( $this->snippet ) ) {
			return;
		}
		if ( $this->is_locked ) {
			?>
			<div class="notice-warning fade notice is-dismissible">
				<p>
					<?php
					// Translators: The placeholder gets replaced with the display name of the user currently editing the snippet.
					printf( esc_html__( 'Notice: %1$s is also editing this snippet. Please be aware that your changes could be overwritten.', 'hancode' ), esc_html( $this->locked_by ) );
					?>
				</p>
			</div>
			<?php
		}
		$last_error = $this->snippet->get_last_error();
		if ( empty( $last_error ) ) {
			return;
		}
		$error_line      = isset( $last_error['error_line'] ) ? $last_error['error_line'] : false;
		$time            = $last_error['time'];
		$logging_enabled = hancode()->settings->get_option( 'error_logging' );
		if ( $logging_enabled ) {
			$button_text = esc_html__( 'View Error Logs', 'hancode' );
			$button_url  = add_query_arg(
				array(
					'page' => 'hancode-tools',
					'view' => 'logs',
				),
				admin_url( 'admin.php' )
			);
		} else {
			$button_text = esc_html__( 'Enable Error Logging', 'hancode' );
			$button_url  = add_query_arg(
				array(
					'page' => 'hancode-settings',
					'view' => 'errors',
				),
				admin_url( 'admin.php' )
			);
		}
		?>
		<div class="info fade notice is-dismissible">
			<?php if ( 'deactivated' === $last_error['wpc_type'] ) { ?>
				<p>
					<?php
					printf(
					// Translators: The placeholder gets replaced with the time passed since the snippet was deactivated.
						esc_html__( 'This snippet was automatically deactivated due to an error at %1$s on %2$s (%3$s ago).', 'hancode' ),
						gmdate( 'H:i:s', $last_error['time'] ),
						gmdate( 'Y-m-d', $last_error['time'] ),
						human_time_diff( $last_error['time'] )
					);
					?>
				</p>
			<?php } else { ?>
				<p>
					<?php
					printf(
					// Translators: The placeholder gets replaced with the time passed since the snippet was deactivated.
						esc_html__( 'This snippet first threw an error at %1$s on %2$s (%3$s ago).', 'hancode' ),
						gmdate( 'H:i:s', $time ),
						gmdate( 'Y-m-d', $time ),
						human_time_diff( $time )
					);
					?>
				</p>
			<?php } ?>
			<p>
				<?php
				// Display the error message after a label.
				printf( '<strong>%s</strong>', esc_html__( 'Error message:', 'hancode' ) );
				?>
			</p>
			<pre class="hancode-error-preview"><?php echo esc_html( hancode()->error->get_error_message_short( $last_error['message'] ) ); ?></pre>
			<?php if ( $error_line ) { ?>
				<p>
					<?php
					printf(
					// Translators: The placeholders make the text bold and add the line number.
						esc_html__( 'The error occurred on %1$sline %3$d%2$s of this snippet\'s code (highlighted below).', 'hancode' ),
						'<strong>',
						'</strong>',
						absint( $error_line )
					);
					?>
				</p>
			<?php } ?>

			<?php if ( ! empty( $last_error['url'] ) ) { ?>
				<p>
					<?php
					printf(
					// Translators: The placeholder is replaced with the URL where the error happened.
						esc_html__( 'The error was triggered at the following URL: %1$s', 'hancode' ),
						'<a href=' . esc_url( $last_error['url'] ) . ' target="_blank" rel="noopener noreferrer">' . esc_url( $last_error['url'] ) . '</a>'
					);
					?>
				</p>
			<?php } ?>
			<p>
				<?php
				if ( $logging_enabled ) {
					printf(
					// Translators: The placeholders are for the link to the error logs.
						esc_html__( 'You can %1$sview the error log%2$s to get more details about the error that caused this. The error will also be in a snippet-specific log whose name starts with snippet-%3$d (the id of this snippet).', 'hancode' ),
						'<a href="' . esc_url( $button_url ) . '">',
						'</a>',
						absint( $this->snippet->get_id() )
					);
				} else {
					esc_html_e( 'You can enable error logging to get more details about the error that caused this.', 'hancode' );
				}
				?>
			</p>
			<p>
				<?php esc_html_e( 'This message will disappear when the snippet is updated.', 'hancode' ); ?>
			</p>
			<p>
				<a href="<?php echo esc_url( $button_url ); ?>" class="button button-primary">
					<?php echo esc_html( $button_text ); ?>
				</a>
				<a href="<?php echo esc_url( hancode_utm_url( 'https://wpcode.com/docs/how-to-debug-php-errors-in-wpcode/', 'snippet-error-notice', 'edit-snippet' ) ); ?>" class="button button-secondary" target="_blank" rel="noopener noreferrer">
					<?php esc_html_e( 'Learn More', 'hancode' ); ?>
				</a>
			</p>
		</div>
		<?php
	}

	/**
	 * Sync the snippet with the library version.
	 *
	 * @return void
	 */
	protected function sync_snippet() {
		if ( ! isset( $this->snippet ) || ! current_user_can( 'hancode_edit_snippets' ) ) { //phpcs:ignore
			return;
		}
		if ( ! isset( $_GET['_wpnonce'] ) || ! wp_verify_nonce( sanitize_key( $_GET['_wpnonce'] ), 'hancode_sync_snippet' ) ) {
			return;
		}

		$snippet_id = $this->snippet->get_id();
		$library_id = hancode()->library->get_snippet_library_id( $snippet_id );

		if ( empty( $library_id ) ) {
			return;
		}

		$result = hancode()->library->update_snippet_from_library( $snippet_id, $library_id );

		if ( ! $result ) {
			$this->set_error_message( __( 'Failed to update snippet from library.', 'hancode' ) );
			return;
		}

		// Reload the snippet to get the updated version.
		$this->snippet = hancode_get_snippet( $snippet_id );

		$this->set_success_message( __( 'Snippet successfully updated from library.', 'hancode' ) );
	}

	/**
	 * Check if the current snippet has an update available.
	 *
	 * @return bool|array False if no update, array with version info if update available.
	 */
	private function snippet_has_update() {
		if ( ! isset( $this->snippet ) ) {
			return false;
		}

		$snippet_id = $this->snippet->get_id();
		$library_id = hancode()->library->get_snippet_library_id( $snippet_id );

		if ( ! empty( $library_id ) ) {
			return hancode()->library->check_snippet_update( $snippet_id, $library_id );
		}

		return false;
	}

	/**
	 * Get a list of custom conditional logic operators for the conditional logic builder.
	 *
	 * @return array
	 */
	public function get_conditional_logic_operators_custom_labels() {
		$options = hancode()->conditional_logic->get_all_admin_options();

		$labels = array();

		foreach ( $options as $option ) {
			foreach ( $option['options'] as $key => $opt_group ) {
				if ( ! empty( $opt_group['operator_labels'] ) ) {
					$labels[ $key ] = $opt_group['operator_labels'];
				}
				if ( ! empty( $opt_group['placeholder'] ) ) {
					if ( ! isset( $labels[ $key ] ) ) {
						$labels[ $key ] = array();
					}
					$labels[ $key ]['placeholder'] = $opt_group['placeholder'];
				}
			}
		}

		return $labels;
	}

	
}
