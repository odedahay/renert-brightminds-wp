<?php
/**
 * Writing program page template.
 */
defined('ABSPATH') || exit;

get_header();

$about_programs = array(
    array(
        'slug' => 'math-program',
        'color' => 'blue',
        'icon' => 'calculator-line.svg',
        'title' => __('Math', 'calgarybrightminds-theme'),
        'description' => __('Build a strong understanding of key math concepts, improve problem-solving skills, and gain confidence at every level.', 'calgarybrightminds-theme'),
        'label' => __('Explore Math', 'calgarybrightminds-theme'),
    ),
    array(
        'slug' => 'writing-program',
        'color' => 'green',
        'icon' => 'file-edit-line.svg',
        'title' => __('Writing', 'calgarybrightminds-theme'),
        'description' => __('Develop clear, confident, and effective writing skills through personalized instruction and practical practice.', 'calgarybrightminds-theme'),
        'label' => __('Explore Writing', 'calgarybrightminds-theme'),
    ),
);
?>
<main id="primary" class="about-page">
    <?php while (have_posts()) : the_post(); ?>
        <section class="about-hero about-hero--writing" aria-labelledby="writing-hero-title">
            <div class="about-hero__inner">
                <div class="about-hero__content">
                    <nav class="about-hero__breadcrumb" aria-label="<?php esc_attr_e('Breadcrumb', 'calgarybrightminds-theme'); ?>">
                        <ol class="about-hero__breadcrumb-list">
                            <li><a class="about-hero__home" href="<?php echo esc_url(home_url('/')); ?>"><?php esc_html_e('Home', 'calgarybrightminds-theme'); ?></a></li>
                            <li class="about-hero__current">
                                <span class="about-hero__separator" aria-hidden="true">›</span>
                                <a class="about-hero__home" href="<?php echo esc_url(home_url('/about-us/')); ?>"><?php esc_html_e('About Us', 'calgarybrightminds-theme'); ?></a>
                            </li>
                            <li class="about-hero__current">
                                <span class="about-hero__separator" aria-hidden="true">›</span>
                                <span aria-current="page"><?php esc_html_e('Writing', 'calgarybrightminds-theme'); ?></span>
                            </li>
                        </ol>
                    </nav>
                    <h1 class="about-hero__title" id="writing-hero-title">
                        <?php esc_html_e('Writing Program For Kids', 'calgarybrightminds-theme'); ?>
                    </h1>
                </div>

                <img class="about-hero__artwork" src="<?php echo esc_url(get_theme_file_uri('/assets/images/writing-hero-artwork.png')); ?>" width="709" height="366" alt="">
            </div>
        </section>

        <section class="who-we-are who-we-are--program who-we-are--writing" aria-labelledby="writing-program-title">
            <div class="who-we-are__inner">
                <header class="who-we-are__content">
                    <h2 class="section-title who-we-are__title" id="writing-program-title">
                        <?php esc_html_e('About the Program', 'calgarybrightminds-theme'); ?>
                    </h2>
                    <a class="button who-we-are__back" href="<?php echo esc_url(home_url('/about-us/')); ?>">
                        <?php esc_html_e('Back to About Us', 'calgarybrightminds-theme'); ?>
                    </a>
                </header>

                <article id="post-<?php echo absint(get_the_ID()); ?>" <?php post_class('who-we-are__copy'); ?>>
                    <?php the_content(); ?>

                    <?php if (!post_password_required()) : ?>
                        <?php wp_link_pages(array(
                            'before' => '<nav class="page-links" aria-label="' . esc_attr__('Page sections', 'calgarybrightminds-theme') . '">',
                            'after' => '</nav>',
                        )); ?>
                    <?php endif; ?>
                </article>
            </div>
        </section>

        <section class="contact-team" aria-labelledby="contact-team-title">
            <div class="contact-team__inner">
                <div class="contact-team__content">
                    <h2 class="section-title contact-team__title" id="contact-team-title"><?php esc_html_e('Contact Our Team', 'calgarybrightminds-theme'); ?></h2>
                    <p class="contact-team__copy"><?php esc_html_e('Learn how Renert Bright Minds can support your child’s learning journey.', 'calgarybrightminds-theme'); ?></p>
                </div>
                <a class="button button--primary contact-team__button" href="<?php echo esc_url(home_url('/contact/')); ?>"><?php esc_html_e('Contact Us', 'calgarybrightminds-theme'); ?></a>
            </div>
        </section>
    <?php endwhile; ?>
</main>
<?php get_footer(); ?>
