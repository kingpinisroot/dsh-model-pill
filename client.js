window.__ModuleLoader__.load({
  id: 'dsh-model-pill',
  factory(require) {
    const React = require('react');
    const ns = 'dsh-model-pill';
    const dictionaries = {"de":{"label":"Ausgewähltes Modell"},"en":{"label":"Selected model"},"es":{"label":"Modelo seleccionado"},"fr":{"label":"Modèle sélectionné"},"ja":{"label":"選択中のモデル"},"pt":{"label":"Modelo selecionado"},"ru":{"label":"Выбранная модель"},"zh":{"label":"所选模型"}};
    const style = {
      display: 'inline-block', minWidth: 0, maxWidth: '100%', boxSizing: 'border-box',
      padding: '1px 8px', borderRadius: 'var(--dsw-radius-sm)',
      color: 'var(--dsw-alias-label-secondary)', background: 'var(--dsw-alias-interactive-bg-hover)',
      fontSize: 'calc(var(--dsh-content-font-size-secondary, 13px) - 1px)',
      lineHeight: 'calc(20px + var(--dsh-content-font-delta-secondary, 0px))',
      overflowWrap: 'anywhere', whiteSpace: 'normal',
    };

    function ModelPill({ useDirectory, t }) {
      const current = useDirectory(state =>
        state.status === 'ready' || state.status === 'selecting' ? state.current : null);
      if (!current) return null;
      const reading = current.provider + ' / ' + current.model;
      return React.createElement('span', { style, title: t('label') + ' · ' + reading }, reading);
    }

    return {
      inject: ['slots', 'locale', 'modelDirectories'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(ns, dictionaries));
        const dock = 'conversation.composer.dock';
        ctx.slots.inject(dock, () => ctx.slots.register({
          name: dock, id: ns, order: 3, locale: ns,
          inject: sessionId => ({ hooks: { directory: ctx.modelDirectories.directoryFor(sessionId).store } }),
        }, ModelPill));
      },
    };
  },
});
