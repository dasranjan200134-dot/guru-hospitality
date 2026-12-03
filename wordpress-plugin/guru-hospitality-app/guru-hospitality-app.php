<?php
/**
 * Plugin Name: Guru Hospitality App & WooCommerce Integration
 * Plugin URI:  https://guruhospitality.net/
 * Description: Embeds the Guru Hospitality React portal via [guru_hospitality_app], registers WordPress REST API form endpoints, persists submissions in WP Admin, and bridges WooCommerce Store API v1.
 * Version:     1.0.0
 * Author:      Guru Hospitality Inc.
 * Author URI:  https://guruhospitality.net/
 * Text Domain: guru-hospitality-app
 * Requires PHP: 7.4
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'GURU_HOSP_PLUGIN_VERSION', '1.0.0' );
define( 'GURU_HOSP_PLUGIN_DIR', plugin_dir_path( __FILE__ ) );
define( 'GURU_HOSP_PLUGIN_URL', plugin_dir_url( __FILE__ ) );

/**
 * 1. Register Custom Post Type to persist form inquiries in WordPress Admin.
 */
add_action( 'init', function () {
	register_post_type( 'guru_submission', array(
		'labels' => array(
			'name'          => __( 'Guru Submissions', 'guru-hospitality-app' ),
			'singular_name' => __( 'Guru Submission', 'guru-hospitality-app' ),
		),
		'public'       => false,
		'show_ui'      => true,
		'show_in_menu' => true,
		'menu_icon'    => 'dashicons-building',
		'supports'     => array( 'title', 'editor', 'custom-fields' ),
		'capabilities' => array(
			'create_posts' => 'do_not_allow',
		),
		'map_meta_cap' => true,
	) );
} );

/**
 * 2. Helper functions for validation, reference IDs, and persistence.
 */
function guru_hosp_create_reference( $prefix ) {
	$stamp = strtoupper( substr( base_convert( (string) time(), 10, 36 ), -5 ) );
	$rand  = strtoupper( wp_generate_password( 3, false, false ) );
	return $prefix . '-' . $stamp . '-' . $rand;
}

function guru_hosp_record_submission( $type_label, $reference_id, $email, $summary ) {
	$title = sprintf( '[%s] %s (%s)', $reference_id, $type_label, $email );
	$body  = wp_json_encode( $summary, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES );

	$post_id = wp_insert_post( array(
		'post_type'    => 'guru_submission',
		'post_status'  => 'publish',
		'post_title'   => sanitize_text_field( $title ),
		'post_content' => $body ? $body : '',
	) );

	if ( $post_id && ! is_wp_error( $post_id ) ) {
		update_post_meta( $post_id, '_guru_reference_id', sanitize_text_field( $reference_id ) );
		update_post_meta( $post_id, '_guru_submission_type', sanitize_text_field( $type_label ) );
		update_post_meta( $post_id, '_guru_contact_email', sanitize_email( $email ) );
	}

	// Notify site administrator asynchronously via WordPress wp_mail.
	$admin_email = get_option( 'admin_email' );
	if ( is_email( $admin_email ) ) {
		wp_mail(
			$admin_email,
			sprintf( '[Guru Hospitality] %s — %s', $type_label, $reference_id ),
			"A new portal submission was logged.\n\nReference: {$reference_id}\nType: {$type_label}\nEmail: {$email}\n\nDetails:\n{$body}"
		);
	}
}

/**
 * 3. Register WordPress REST API Endpoints (/wp-json/guru-hospitality/v1/*).
 */
add_action( 'rest_api_init', function () {
	$ns = 'guru-hospitality/v1';

	register_rest_route( $ns, '/health', array(
		'methods'             => 'GET',
		'permission_callback' => '__return_true',
		'callback'            => function () {
			return new WP_REST_Response( array(
				'status'      => 'ok',
				'service'     => 'guru-hospitality-wp',
				'woocommerce' => class_exists( 'WooCommerce' ),
			), 200 );
		},
	) );

	register_rest_route( $ns, '/employer-inquiry', array(
		'methods'             => 'POST',
		'permission_callback' => '__return_true',
		'callback'            => function ( WP_REST_Request $request ) {
			$params       = $request->get_json_params();
			$property     = sanitize_text_field( $params['propertyName'] ?? '' );
			$contact      = sanitize_text_field( $params['contactName'] ?? '' );
			$email        = sanitize_email( $params['email'] ?? '' );
			$phone        = sanitize_text_field( $params['phone'] ?? '' );
			$propertyType = sanitize_text_field( $params['propertyType'] ?? 'Hotel / Resort' );
			$location     = sanitize_text_field( $params['location'] ?? 'United States' );
			$rolesRaw     = is_array( $params['rolesNeeded'] ?? null ) ? $params['rolesNeeded'] : array();
			$roles        = array_values( array_filter( array_map( 'sanitize_text_field', $rolesRaw ) ) );
			$headcount    = max( 1, intval( $params['headcount'] ?? 1 ) );
			$timeline     = sanitize_text_field( $params['timeline'] ?? 'Immediate (2–4 weeks)' );
			$notes        = sanitize_textarea_field( $params['notes'] ?? '' );

			if ( strlen( $property ) < 2 || strlen( $contact ) < 2 ) {
				return new WP_REST_Response( array( 'error' => 'Please provide both your name and hotel or business name.' ), 400 );
			}
			if ( ! is_email( $email ) ) {
				return new WP_REST_Response( array( 'error' => 'Please enter a valid work email address.' ), 400 );
			}
			if ( strlen( $phone ) < 7 ) {
				return new WP_REST_Response( array( 'error' => 'Please enter a valid contact phone number.' ), 400 );
			}
			if ( empty( $roles ) ) {
				return new WP_REST_Response( array( 'error' => 'Select at least one hospitality role or service needed.' ), 400 );
			}

			$reference_id = guru_hosp_create_reference( 'GH-EMP' );
			$summary      = array(
				'propertyName' => $property,
				'contactName'  => $contact,
				'email'        => $email,
				'propertyType' => $propertyType,
				'location'     => $location ? $location : 'United States',
				'rolesNeeded'  => $roles,
				'headcount'    => $headcount,
				'timeline'     => $timeline,
				'notes'        => $notes,
			);

			guru_hosp_record_submission( 'Employer Inquiry', $reference_id, $email, $summary );

			return new WP_REST_Response( array(
				'referenceId' => $reference_id,
				'submittedAt' => gmdate( 'c' ),
				'summary'     => $summary,
			), 201 );
		},
	) );

	register_rest_route( $ns, '/candidate-apply', array(
		'methods'             => 'POST',
		'permission_callback' => '__return_true',
		'callback'            => function ( WP_REST_Request $request ) {
			$params   = $request->get_json_params();
			$fullName = sanitize_text_field( $params['fullName'] ?? '' );
			$email    = sanitize_email( $params['email'] ?? '' );
			$phone    = sanitize_text_field( $params['phone'] ?? '' );
			$origin   = sanitize_text_field( $params['countryOrigin'] ?? 'International' );
			$role     = sanitize_text_field( $params['targetRole'] ?? '' );
			$auth     = sanitize_text_field( $params['workAuthorization'] ?? '' );
			$exp      = sanitize_text_field( $params['yearsExperience'] ?? '1–3 years' );
			$reloc    = ! empty( $params['relocationReady'] );
			$notes    = sanitize_textarea_field( $params['notes'] ?? '' );

			if ( strlen( $fullName ) < 2 ) {
				return new WP_REST_Response( array( 'error' => 'Please enter your full legal name.' ), 400 );
			}
			if ( ! is_email( $email ) ) {
				return new WP_REST_Response( array( 'error' => 'Please enter a valid email address.' ), 400 );
			}
			if ( strlen( $phone ) < 7 ) {
				return new WP_REST_Response( array( 'error' => 'Please enter a valid phone or WhatsApp number.' ), 400 );
			}
			if ( strlen( $role ) < 2 || strlen( $auth ) < 2 ) {
				return new WP_REST_Response( array( 'error' => 'Please select a target hospitality role and authorization status.' ), 400 );
			}

			$reference_id = guru_hosp_create_reference( 'GH-CAN' );
			$summary      = array(
				'fullName'          => $fullName,
				'email'             => $email,
				'countryOrigin'     => $origin ? $origin : 'International',
				'targetRole'        => $role,
				'workAuthorization' => $auth,
				'yearsExperience'   => $exp,
				'relocationReady'   => $reloc,
				'notes'             => $notes,
			);

			guru_hosp_record_submission( 'Candidate Application', $reference_id, $email, $summary );

			return new WP_REST_Response( array(
				'referenceId' => $reference_id,
				'submittedAt' => gmdate( 'c' ),
				'summary'     => $summary,
			), 201 );
		},
	) );

	register_rest_route( $ns, '/contact', array(
		'methods'             => 'POST',
		'permission_callback' => '__return_true',
		'callback'            => function ( WP_REST_Request $request ) {
			$params   = $request->get_json_params();
			$fullName = sanitize_text_field( $params['fullName'] ?? '' );
			$email    = sanitize_email( $params['email'] ?? '' );
			$phone    = sanitize_text_field( $params['phone'] ?? '' );
			$topic    = sanitize_text_field( $params['topic'] ?? 'General Inquiry' );
			$message  = sanitize_textarea_field( $params['message'] ?? '' );

			if ( strlen( $fullName ) < 2 ) {
				return new WP_REST_Response( array( 'error' => 'Please provide your name.' ), 400 );
			}
			if ( ! is_email( $email ) ) {
				return new WP_REST_Response( array( 'error' => 'Please enter a valid email address.' ), 400 );
			}
			if ( strlen( $message ) < 10 ) {
				return new WP_REST_Response( array( 'error' => 'Please include a short message (at least 10 characters).' ), 400 );
			}

			$reference_id = guru_hosp_create_reference( 'GH-INQ' );
			$summary      = array(
				'fullName' => $fullName,
				'email'    => $email,
				'phone'    => $phone,
				'topic'    => $topic,
				'message'  => $message,
			);

			guru_hosp_record_submission( 'Contact Inquiry', $reference_id, $email, $summary );

			return new WP_REST_Response( array(
				'referenceId' => $reference_id,
				'submittedAt' => gmdate( 'c' ),
				'summary'     => $summary,
			), 201 );
		},
	) );

	register_rest_route( $ns, '/employee-support', array(
		'methods'             => 'POST',
		'permission_callback' => '__return_true',
		'callback'            => function ( WP_REST_Request $request ) {
			$params   = $request->get_json_params();
			$fullName = sanitize_text_field( $params['fullName'] ?? '' );
			$empId    = sanitize_text_field( $params['employeeId'] ?? '' );
			$email    = sanitize_email( $params['email'] ?? '' );
			$propLoc  = sanitize_text_field( $params['propertyLocation'] ?? '' );
			$reqType  = sanitize_text_field( $params['requestType'] ?? '' );
			$details  = sanitize_textarea_field( $params['details'] ?? '' );

			if ( strlen( $fullName ) < 2 ) {
				return new WP_REST_Response( array( 'error' => 'Please enter your full legal name.' ), 400 );
			}
			if ( ! is_email( $email ) ) {
				return new WP_REST_Response( array( 'error' => 'Please enter a valid email address.' ), 400 );
			}
			if ( strlen( $reqType ) < 2 ) {
				return new WP_REST_Response( array( 'error' => 'Please select an HR or logistics request type.' ), 400 );
			}

			$reference_id = guru_hosp_create_reference( 'GH-HR' );
			$summary      = array(
				'fullName'         => $fullName,
				'employeeId'       => $empId ? $empId : 'Onboarding / Pending ID',
				'email'            => $email,
				'propertyLocation' => $propLoc ? $propLoc : 'Assigned U.S. Property',
				'requestType'      => $reqType,
				'details'          => $details,
			);

			guru_hosp_record_submission( 'Employee HR Request', $reference_id, $email, $summary );

			return new WP_REST_Response( array(
				'referenceId' => $reference_id,
				'submittedAt' => gmdate( 'c' ),
				'summary'     => $summary,
			), 201 );
		},
	) );
} );

/**
 * 4. Add type="module" to Vite's bundled script tag.
 */
add_filter( 'script_loader_tag', function ( $tag, $handle, $src ) {
	if ( 'guru-hospitality-app-js' === $handle ) {
		return '<script type="module" src="' . esc_url( $src ) . '"></script>' . "\n";
	}
	return $tag;
}, 10, 3 );

/**
 * 5. Resolve built Vite JS/CSS assets from dist/.vite/manifest.json (or dist/assets fallback).
 */
function guru_hosp_enqueue_assets() {
	$dist_dir      = GURU_HOSP_PLUGIN_DIR . 'dist/';
	$dist_url      = GURU_HOSP_PLUGIN_URL . 'dist/';
	$manifest_path = $dist_dir . '.vite/manifest.json';

	$js_file   = '';
	$css_files = array();

	if ( file_exists( $manifest_path ) ) {
		$manifest = json_decode( file_get_contents( $manifest_path ), true );
		if ( is_array( $manifest ) && isset( $manifest['index.html'] ) ) {
			$entry = $manifest['index.html'];
			if ( ! empty( $entry['file'] ) ) {
				$js_file = $entry['file'];
			}
			if ( ! empty( $entry['css'] ) && is_array( $entry['css'] ) ) {
				$css_files = $entry['css'];
			}
		}
	}

	if ( empty( $js_file ) && is_dir( $dist_dir . 'assets' ) ) {
		foreach ( glob( $dist_dir . 'assets/*.js' ) ?: array() as $path ) {
			$js_file = 'assets/' . basename( $path );
			break;
		}
		foreach ( glob( $dist_dir . 'assets/*.css' ) ?: array() as $path ) {
			$css_files[] = 'assets/' . basename( $path );
		}
	}

	// Google Fonts for Cormorant Garamond & Plus Jakarta Sans.
	wp_enqueue_style(
		'guru-hospitality-fonts',
		'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
		array(),
		null
	);

	foreach ( $css_files as $idx => $css_rel ) {
		wp_enqueue_style(
			'guru-hospitality-app-css-' . $idx,
			$dist_url . ltrim( $css_rel, '/' ),
			array( 'guru-hospitality-fonts' ),
			GURU_HOSP_PLUGIN_VERSION
		);
	}

	if ( ! empty( $js_file ) ) {
		wp_enqueue_script(
			'guru-hospitality-app-js',
			$dist_url . ltrim( $js_file, '/' ),
			array(),
			GURU_HOSP_PLUGIN_VERSION,
			true
		);

		$wc_active = class_exists( 'WooCommerce' );
		$config    = array(
			'mode'              => 'wordpress',
			'apiBase'           => esc_url_raw( rest_url( 'guru-hospitality/v1' ) ),
			'wpNonce'           => wp_create_nonce( 'wp_rest' ),
			'pluginDistUrl'     => esc_url_raw( $dist_url ),
			'woocommerceActive' => $wc_active,
			'wcStoreApiBase'    => $wc_active ? esc_url_raw( rest_url( 'wc/store/v1' ) ) : '',
			'cartUrl'           => ( $wc_active && function_exists( 'wc_get_cart_url' ) ) ? esc_url_raw( wc_get_cart_url() ) : '',
			'checkoutUrl'       => ( $wc_active && function_exists( 'wc_get_checkout_url' ) ) ? esc_url_raw( wc_get_checkout_url() ) : '',
		);

		wp_add_inline_script(
			'guru-hospitality-app-js',
			'window.GURU_WP_CONFIG = ' . wp_json_encode( $config ) . ';',
			'before'
		);
	}
}

/**
 * 6. Register [guru_hospitality_app] Shortcode.
 */
add_shortcode( 'guru_hospitality_app', function ( $atts = array() ) {
	$atts = shortcode_atts( array(
		'route' => '',
	), $atts, 'guru_hospitality_app' );

	guru_hosp_enqueue_assets();

	$dist_exists = file_exists( GURU_HOSP_PLUGIN_DIR . 'dist/index.html' );
	if ( ! $dist_exists ) {
		return '<div style="padding:20px;border:1px solid #d4cec2;background:#f7f5f0;color:#0f1f38;font-family:sans-serif;">'
			. '<strong>Guru Hospitality Plugin:</strong> Run <code>npm run build</code> and copy the <code>dist/</code> folder into <code>wp-content/plugins/guru-hospitality-app/dist/</code>.'
			. '</div>';
	}

	$initial_route_script = '';
	if ( ! empty( $atts['route'] ) ) {
		$route_hash = '#/' . ltrim( sanitize_text_field( $atts['route'] ), '#/' );
		$initial_route_script = '<script>if(!window.location.hash){window.location.hash=' . wp_json_encode( $route_hash ) . ';}</script>';
	}

	return $initial_route_script . '<div id="guru-hospitality-root"></div>';
} );
