# Internationalization (i18n) Implementation

This project uses `react-i18next` for multi-language support.

## Supported Languages

- 🇬🇧 English (en) - Default
- 🇮🇳 Hindi (hi)
- 🇩🇪 German (de)
- 🇫🇷 French (fr)
- 🇯🇵 Japanese (ja)

## How to Use

### In Components

```jsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();
  
  return <h1>{t('header.companyName')}</h1>;
}
```

### Change Language

```jsx
import { useTranslation } from 'react-i18next';

function LanguageSwitcher() {
  const { i18n } = useTranslation();
  
  const changeLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('language', langCode);
  };
  
  return (
    <button onClick={() => changeLanguage('hi')}>
      Switch to Hindi
    </button>
  );
}
```

## Adding New Translations

1. Open the appropriate language file in `src/i18n/locales/`
2. Add your translation key following the existing structure
3. Use the translation key in your component with `t('your.key')`

## Language Persistence

The selected language is automatically saved to `localStorage` and restored on page reload.
