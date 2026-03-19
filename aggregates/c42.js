const {
  aggregatePripominky,
  resolveStatus,
  applyCheckboxes
} = require('../utils/aggregateHelpers');
const { setIfEmpty } = require('../utils/helpers');

module.exports = function handleC42(body) {
  if (!body || typeof body !== 'object') return;

  const fields = [
    { key: 'c42_pouzitiKoncepcniReseni', label: 'Použití, koncepční řešení' },
    { key: 'c42_dimenzovani',            label: 'Dimenzování' },
    { key: 'c42_zapojeni',               label: 'Zapojení' },
    { key: 'c42_regulace',               label: 'Regulace' },
    { key: 'c42_provozniNastaveni',      label: 'Provozní nastavení' },
    { key: 'c42_tepelnaIzolace',         label: 'Tepelná izolace' },
    { key: 'c42_stavArmatur',            label: 'Stav armatur' },
    { key: 'c42_dalsi',                  label: 'Další' }
  ];

  const vaznyFields = [
    'c42_zjisteneRozporySPozadavkyPravnichPredpisu',
    'c42_zjisteneRozporySPokynyVyrobce',
    'c42_dalsiZjisteneVazneNedostatky'
  ];

  // Apply defaults BEFORE aggregation so they participate in status resolution
  setIfEmpty(body, 'c42_pouzitiKoncepcniReseni',                      'bez připomínek');
  setIfEmpty(body, 'c42_dimenzovani',                                 'bez připomínek');
  setIfEmpty(body, 'c42_zapojeni',                                    'bez připomínek');
  setIfEmpty(body, 'c42_regulace',                                    'bez připomínek');
  setIfEmpty(body, 'c42_provozniNastaveni',                           'bez připomínek');
  setIfEmpty(body, 'c42_tepelnaIzolace',                              'bez připomínek');
  setIfEmpty(body, 'c42_stavArmatur',                                 'bez připomínek');
  setIfEmpty(body, 'c42_zjisteneRozporySPozadavkyPravnichPredpisu',   'bez připomínek');
  setIfEmpty(body, 'c42_zjisteneRozporySPokynyVyrobce',               'bez připomínek');
  setIfEmpty(body, 'c42_dalsiZjisteneVazneNedostatky',                'bez připomínek');

  const combined = aggregatePripominky(body, fields);
  body.c42_vsechnyPripominky = combined || 'bez připomínek';

  const status = resolveStatus({ combined, vaznyFields, body });
  applyCheckboxes(body, 'c42', status);
};
