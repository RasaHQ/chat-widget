import { FunctionalComponent, h } from '@stencil/core';

import { configStore } from '../store/config-store';

type MessengerProps = {
  isOpen: boolean;
  isFullScreen: boolean;
  toggleFullScreenMode: () => void;
  closeMessenger: () => void;
  hasFeedback?: boolean;
  isFeedbackDismissing?: boolean;
};

export const Messenger: FunctionalComponent<MessengerProps> = (
  { isOpen, isFullScreen, toggleFullScreenMode, closeMessenger, hasFeedback, isFeedbackDismissing },
  children
) => {
  const Icon = isFullScreen ? 'rasa-icon-arrows-contract' : 'rasa-icon-arrows-expand';

  return (
    <div class={{
      'messenger': true,
      'messenger--fullscreen': isFullScreen,
      'messenger--open': isOpen,
      'messenger--with-feedback': hasFeedback,
      // Only present during the dismiss-down animation. The padding-bottom
      // transition is gated on this class so the popup's *entrance* (when
      // `--with-feedback` is added) makes room instantly, while the
      // *dismissal* slides smoothly in lock-step with the popup fade.
      'messenger--feedback-dismissing': isFeedbackDismissing,
    }}>
      <div class="messenger__header">
        <div>
          <rasa-text value={configStore().widgetTitle} disableParsing></rasa-text>
        </div>
        <div class="messenger__header__actions">
          {configStore().toggleFullScreen && <Icon onClick={toggleFullScreenMode} class="messenger__header__icon" size={20}></Icon>}
          <button type="button" class="messenger__header__close" aria-label="Close Chat" onClick={closeMessenger}>
            <rasa-icon-close-chat size={16} decorative />
          </button>
        </div>
      </div>
      <div class="messenger__content-wrapper">
        <div class="messenger__content">{children}</div>
      </div>
      <error-toast></error-toast>
      <rasa-chat-input></rasa-chat-input>
    </div>
  );
};
