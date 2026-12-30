<?php

namespace Drupal\torneo_ai_harness\Controller;

use Drupal\Core\Controller\ControllerBase;
use Drupal\Core\Url;

/**
 * Builds the public AI Storyboard Studio landing page.
 */
final class StudioHomeController extends ControllerBase {

  /**
   * Returns the studio landing page.
   */
  public function build(): array {
    $account_url = Url::fromRoute('user.register')->toString();
    $login_url = Url::fromRoute('user.login')->toString();
    $studio_url = Url::fromRoute('entity.ai_image_studio_session.collection')->toString();

    return [
      '#theme' => 'torneo_ai_storyboard_home',
      '#account_url' => $account_url,
      '#login_url' => $login_url,
      '#studio_url' => $studio_url,
      '#attached' => [
        'library' => ['torneo_ai_harness/storyboard'],
      ],
      '#cache' => ['contexts' => ['user.roles']],
    ];
  }

}
