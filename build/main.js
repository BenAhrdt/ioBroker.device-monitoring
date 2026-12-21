"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var utils = __toESM(require("@iobroker/adapter-core"));
var import_dm_utils = require("@iobroker/dm-utils");
var import_cron_parser = require("cron-parser");
var schedule = __toESM(require("node-schedule"));
var import_evaluation = require("./lib/evaluation");
var import_configuration_backup = require("./lib/configuration-backup");
var import_message_templates = require("./lib/message-templates");
var import_reminders = require("./lib/reminders");
var import_notifications = require("./lib/notifications");
var import_update_history = require("./lib/update-history");
var import_state_suggestions = require("./lib/state-suggestions");
const recommendedTranslations = {
  "absolute change": {
    ru: "\u0410\u0431\u0441\u043E\u043B\u044E\u0442\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435",
    pt: "Altera\xE7\xE3o absoluta",
    nl: "Absolute wijziging",
    fr: "Variation absolue",
    it: "Variazione assoluta",
    es: "Cambio absoluto",
    pl: "Zmiana bezwzgl\u0119dna",
    uk: "\u0410\u0431\u0441\u043E\u043B\u044E\u0442\u043D\u0430 \u0437\u043C\u0456\u043D\u0430",
    "zh-cn": "\u7EDD\u5BF9\u53D8\u5316"
  },
  "Positive change value": {
    ru: "\u0412\u0435\u043B\u0438\u0447\u0438\u043D\u0430 \u043F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F",
    pt: "Valor da altera\xE7\xE3o positiva",
    nl: "Waarde van positieve wijziging",
    fr: "Valeur de la variation positive",
    it: "Valore della variazione positiva",
    es: "Valor del cambio positivo",
    pl: "Warto\u015B\u0107 zmiany dodatniej",
    uk: "\u0412\u0435\u043B\u0438\u0447\u0438\u043D\u0430 \u043F\u043E\u0437\u0438\u0442\u0438\u0432\u043D\u043E\u0457 \u0437\u043C\u0456\u043D\u0438",
    "zh-cn": "\u6B63\u5411\u53D8\u5316\u503C"
  },
  "Negative change value": {
    ru: "\u0412\u0435\u043B\u0438\u0447\u0438\u043D\u0430 \u043E\u0442\u0440\u0438\u0446\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F",
    pt: "Valor da altera\xE7\xE3o negativa",
    nl: "Waarde van negatieve wijziging",
    fr: "Valeur de la variation n\xE9gative",
    it: "Valore della variazione negativa",
    es: "Valor del cambio negativo",
    pl: "Warto\u015B\u0107 zmiany ujemnej",
    uk: "\u0412\u0435\u043B\u0438\u0447\u0438\u043D\u0430 \u043D\u0435\u0433\u0430\u0442\u0438\u0432\u043D\u043E\u0457 \u0437\u043C\u0456\u043D\u0438",
    "zh-cn": "\u8D1F\u5411\u53D8\u5316\u503C"
  },
  "Enter a non-negative value.": {
    ru: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0435\u043E\u0442\u0440\u0438\u0446\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435.",
    pt: "Introduza um valor n\xE3o negativo.",
    nl: "Voer een niet-negatieve waarde in.",
    fr: "Saisissez une valeur non n\xE9gative.",
    it: "Inserire un valore non negativo.",
    es: "Introduzca un valor no negativo.",
    pl: "Wprowad\u017A warto\u015B\u0107 nieujemn\u0105.",
    uk: "\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u043D\u0435\u0432\u0456\u0434\u2019\u0454\u043C\u043D\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F.",
    "zh-cn": "\u8BF7\u8F93\u5165\u975E\u8D1F\u503C\u3002"
  },
  "percentage change": {
    ru: "\u041F\u0440\u043E\u0446\u0435\u043D\u0442\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435",
    pt: "Altera\xE7\xE3o percentual",
    nl: "Procentuele wijziging",
    fr: "Variation en pourcentage",
    it: "Variazione percentuale",
    es: "Cambio porcentual",
    pl: "Zmiana procentowa",
    uk: "\u0412\u0456\u0434\u0441\u043E\u0442\u043A\u043E\u0432\u0430 \u0437\u043C\u0456\u043D\u0430",
    "zh-cn": "\u767E\u5206\u6BD4\u53D8\u5316"
  },
  "Positive change": {
    ru: "\u041F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435",
    pt: "Altera\xE7\xE3o positiva",
    nl: "Positieve wijziging",
    fr: "Variation positive",
    it: "Variazione positiva",
    es: "Cambio positivo",
    pl: "Zmiana dodatnia",
    uk: "\u041F\u043E\u0437\u0438\u0442\u0438\u0432\u043D\u0430 \u0437\u043C\u0456\u043D\u0430",
    "zh-cn": "\u6B63\u5411\u53D8\u5316"
  },
  "Negative change": {
    ru: "\u041E\u0442\u0440\u0438\u0446\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435",
    pt: "Altera\xE7\xE3o negativa",
    nl: "Negatieve wijziging",
    fr: "Variation n\xE9gative",
    it: "Variazione negativa",
    es: "Cambio negativo",
    pl: "Zmiana ujemna",
    uk: "\u041D\u0435\u0433\u0430\u0442\u0438\u0432\u043D\u0430 \u0437\u043C\u0456\u043D\u0430",
    "zh-cn": "\u8D1F\u5411\u53D8\u5316"
  },
  "Positive change (%)": {
    ru: "\u041F\u043E\u043B\u043E\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 (%)",
    pt: "Altera\xE7\xE3o positiva (%)",
    nl: "Positieve wijziging (%)",
    fr: "Variation positive (%)",
    it: "Variazione positiva (%)",
    es: "Cambio positivo (%)",
    pl: "Zmiana dodatnia (%)",
    uk: "\u041F\u043E\u0437\u0438\u0442\u0438\u0432\u043D\u0430 \u0437\u043C\u0456\u043D\u0430 (%)",
    "zh-cn": "\u6B63\u5411\u53D8\u5316 (%)"
  },
  "Negative change (%)": {
    ru: "\u041E\u0442\u0440\u0438\u0446\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 (%)",
    pt: "Altera\xE7\xE3o negativa (%)",
    nl: "Negatieve wijziging (%)",
    fr: "Variation n\xE9gative (%)",
    it: "Variazione negativa (%)",
    es: "Cambio negativo (%)",
    pl: "Zmiana ujemna (%)",
    uk: "\u041D\u0435\u0433\u0430\u0442\u0438\u0432\u043D\u0430 \u0437\u043C\u0456\u043D\u0430 (%)",
    "zh-cn": "\u8D1F\u5411\u53D8\u5316 (%)"
  },
  "Enter a non-negative percentage.": {
    ru: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0435\u043E\u0442\u0440\u0438\u0446\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u043F\u0440\u043E\u0446\u0435\u043D\u0442\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435.",
    pt: "Introduza uma percentagem n\xE3o negativa.",
    nl: "Voer een niet-negatief percentage in.",
    fr: "Saisissez un pourcentage non n\xE9gatif.",
    it: "Inserire una percentuale non negativa.",
    es: "Introduzca un porcentaje no negativo.",
    pl: "Wprowad\u017A nieujemn\u0105 warto\u015B\u0107 procentow\u0105.",
    uk: "\u0412\u0432\u0435\u0434\u0456\u0442\u044C \u043D\u0435\u0432\u0456\u0434\u2019\u0454\u043C\u043D\u0435 \u0432\u0456\u0434\u0441\u043E\u0442\u043A\u043E\u0432\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F.",
    "zh-cn": "\u8BF7\u8F93\u5165\u975E\u8D1F\u767E\u5206\u6BD4\u3002"
  },
  "Select at least one change direction.": {
    ru: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0445\u043E\u0442\u044F \u0431\u044B \u043E\u0434\u043D\u043E \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F.",
    pt: "Selecione pelo menos uma dire\xE7\xE3o de altera\xE7\xE3o.",
    nl: "Selecteer ten minste \xE9\xE9n wijzigingsrichting.",
    fr: "S\xE9lectionnez au moins une direction de variation.",
    it: "Selezionare almeno una direzione di variazione.",
    es: "Seleccione al menos una direcci\xF3n de cambio.",
    pl: "Wybierz co najmniej jeden kierunek zmiany.",
    uk: "\u0412\u0438\u0431\u0435\u0440\u0456\u0442\u044C \u043F\u0440\u0438\u043D\u0430\u0439\u043C\u043D\u0456 \u043E\u0434\u0438\u043D \u043D\u0430\u043F\u0440\u044F\u043C\u043E\u043A \u0437\u043C\u0456\u043D\u0438.",
    "zh-cn": "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u53D8\u5316\u65B9\u5411\u3002"
  },
  Warning: {
    ru: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435",
    pt: "Aviso",
    nl: "Waarschuwing",
    fr: "Avertissement",
    it: "Avviso",
    es: "Advertencia",
    pl: "Ostrze\u017Cenie",
    uk: "\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u0436\u0435\u043D\u043D\u044F",
    "zh-cn": "\u8B66\u544A"
  },
  Alarm: {
    ru: "\u0422\u0440\u0435\u0432\u043E\u0433\u0430",
    pt: "Alarme",
    nl: "Alarm",
    fr: "Alarme",
    it: "Allarme",
    es: "Alarma",
    pl: "Alarm",
    uk: "\u0422\u0440\u0438\u0432\u043E\u0433\u0430",
    "zh-cn": "\u62A5\u8B66"
  },
  Timeout: {
    ru: "\u0422\u0430\u0439\u043C-\u0430\u0443\u0442",
    pt: "Tempo limite",
    nl: "Time-out",
    fr: "D\xE9lai d'attente",
    it: "Timeout",
    es: "Tiempo de espera",
    pl: "Limit czasu",
    uk: "\u0427\u0430\u0441 \u043E\u0447\u0456\u043A\u0443\u0432\u0430\u043D\u043D\u044F",
    "zh-cn": "\u8D85\u65F6"
  },
  Recovered: {
    ru: "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E",
    pt: "Recuperado",
    nl: "Hersteld",
    fr: "R\xE9cup\xE9r\xE9",
    it: "Ripristinato",
    es: "Recuperado",
    pl: "Przywr\xF3cono",
    uk: "\u0412\u0456\u0434\u043D\u043E\u0432\u043B\u0435\u043D\u043E",
    "zh-cn": "\u5DF2\u6062\u590D"
  },
  "Invalid source": {
    ru: "\u041D\u0435\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A",
    pt: "Fonte inv\xE1lida",
    nl: "Ongeldige bron",
    fr: "Source invalide",
    it: "Sorgente non valida",
    es: "Fuente no v\xE1lida",
    pl: "Nieprawid\u0142owe \u017Ar\xF3d\u0142o",
    uk: "\u041D\u0435\u0434\u0456\u0439\u0441\u043D\u0435 \u0434\u0436\u0435\u0440\u0435\u043B\u043E",
    "zh-cn": "\u65E0\u6548\u6765\u6E90"
  },
  "Invalid value": {
    ru: "\u041D\u0435\u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
    pt: "Valor inv\xE1lido",
    nl: "Ongeldige waarde",
    fr: "Valeur invalide",
    it: "Valore non valido",
    es: "Valor no v\xE1lido",
    pl: "Nieprawid\u0142owa warto\u015B\u0107",
    uk: "\u041D\u0435\u0434\u0456\u0439\u0441\u043D\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F",
    "zh-cn": "\u65E0\u6548\u503C"
  },
  "Device information": {
    ru: "\u0418\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u043E\u0431 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435",
    pt: "Informa\xE7\xF5es do dispositivo",
    nl: "Apparaatinformatie",
    fr: "Informations sur l'appareil",
    it: "Informazioni dispositivo",
    es: "Informaci\xF3n del dispositivo",
    pl: "Informacje o urz\u0105dzeniu",
    uk: "\u0406\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0456\u044F \u043F\u0440\u043E \u043F\u0440\u0438\u0441\u0442\u0440\u0456\u0439",
    "zh-cn": "\u8BBE\u5907\u4FE1\u606F"
  },
  "Notification message": {
    ru: "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F",
    pt: "Mensagem de notifica\xE7\xE3o",
    nl: "Meldingsbericht",
    fr: "Message de notification",
    it: "Messaggio di notifica",
    es: "Mensaje de notificaci\xF3n",
    pl: "Wiadomo\u015B\u0107 powiadomienia",
    uk: "\u041F\u043E\u0432\u0456\u0434\u043E\u043C\u043B\u0435\u043D\u043D\u044F \u0441\u043F\u043E\u0432\u0456\u0449\u0435\u043D\u043D\u044F",
    "zh-cn": "\u901A\u77E5\u6D88\u606F"
  },
  Devices: {
    ru: "\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430",
    pt: "Dispositivos",
    nl: "Apparaten",
    fr: "Appareils",
    it: "Dispositivi",
    es: "Dispositivos",
    pl: "Urz\u0105dzenia",
    uk: "\u041F\u0440\u0438\u0441\u0442\u0440\u043E\u0457",
    "zh-cn": "\u8BBE\u5907"
  },
  "Card color": {
    ru: "\u0426\u0432\u0435\u0442 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",
    pt: "Cor do cart\xE3o",
    nl: "Kaartkleur",
    fr: "Couleur de la carte",
    it: "Colore della scheda",
    es: "Color de tarjeta",
    pl: "Kolor karty",
    uk: "\u041A\u043E\u043B\u0456\u0440 \u043A\u0430\u0440\u0442\u043A\u0438",
    "zh-cn": "\u5361\u7247\u989C\u8272"
  },
  "Card icon": {
    ru: "\u0417\u043D\u0430\u0447\u043E\u043A \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438",
    pt: "\xCDcone do cart\xE3o",
    nl: "Kaartpictogram",
    fr: "Ic\xF4ne de la carte",
    it: "Icona della scheda",
    es: "Icono de tarjeta",
    pl: "Ikona karty",
    uk: "\u0417\u043D\u0430\u0447\u043E\u043A \u043A\u0430\u0440\u0442\u043A\u0438",
    "zh-cn": "\u5361\u7247\u56FE\u6807"
  },
  "Device Manager data": {
    ru: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0434\u0438\u0441\u043F\u0435\u0442\u0447\u0435\u0440\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432",
    pt: "Dados do Device Manager",
    nl: "Device Manager-gegevens",
    fr: "Donn\xE9es de Device Manager",
    it: "Dati di Device Manager",
    es: "Datos del Device Manager",
    pl: "Dane Device Managera",
    uk: "\u0414\u0430\u043D\u0456 Device Manager",
    "zh-cn": "Device Manager \u6570\u636E"
  },
  "Device card details": {
    ru: "\u0421\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043E \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430",
    pt: "Detalhes do cart\xE3o do dispositivo",
    nl: "Details van apparaatkaart",
    fr: "D\xE9tails de la carte de l'appareil",
    it: "Dettagli della scheda dispositivo",
    es: "Detalles de la tarjeta del dispositivo",
    pl: "Szczeg\xF3\u0142y karty urz\u0105dzenia",
    uk: "\u0414\u0435\u0442\u0430\u043B\u0456 \u043A\u0430\u0440\u0442\u043A\u0438 \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u044E",
    "zh-cn": "\u8BBE\u5907\u5361\u7247\u8BE6\u60C5"
  },
  "Current value": {
    ru: "\u0422\u0435\u043A\u0443\u0449\u0435\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
    pt: "Valor atual",
    nl: "Huidige waarde",
    fr: "Valeur actuelle",
    it: "Valore corrente",
    es: "Valor actual",
    pl: "Bie\u017C\u0105ca warto\u015B\u0107",
    uk: "\u041F\u043E\u0442\u043E\u0447\u043D\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F",
    "zh-cn": "\u5F53\u524D\u503C"
  },
  Status: {
    ru: "\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435",
    pt: "Status",
    nl: "Status",
    fr: "\xC9tat",
    it: "Stato",
    es: "Estado",
    pl: "Stan",
    uk: "\u0421\u0442\u0430\u043D",
    "zh-cn": "\u72B6\u6001"
  },
  "Update timeout": {
    ru: "\u0422\u0430\u0439\u043C-\u0430\u0443\u0442 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
    pt: "Tempo limite de atualiza\xE7\xE3o",
    nl: "Update-time-out",
    fr: "D\xE9lai d\u2019attente de mise \xE0 jour",
    it: "Timeout aggiornamento",
    es: "Tiempo de espera de actualizaci\xF3n",
    pl: "Limit czasu aktualizacji",
    uk: "\u0427\u0430\u0441 \u043E\u0447\u0456\u043A\u0443\u0432\u0430\u043D\u043D\u044F \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F",
    "zh-cn": "\u66F4\u65B0\u8D85\u65F6"
  },
  "Source state": {
    ru: "\u0418\u0441\u0445\u043E\u0434\u043D\u043E\u0435 \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435",
    pt: "Estado de origem",
    nl: "Bronstate",
    fr: "\xC9tat source",
    it: "Stato sorgente",
    es: "Estado de origen",
    pl: "Stan \u017Ar\xF3d\u0142owy",
    uk: "\u0421\u0442\u0430\u043D \u0434\u0436\u0435\u0440\u0435\u043B\u0430",
    "zh-cn": "\u6765\u6E90\u72B6\u6001"
  },
  Remark: {
    ru: "\u041F\u0440\u0438\u043C\u0435\u0447\u0430\u043D\u0438\u0435",
    pt: "Observa\xE7\xE3o",
    nl: "Opmerking",
    fr: "Remarque",
    it: "Nota",
    es: "Observaci\xF3n",
    pl: "Uwaga",
    uk: "\u041F\u0440\u0438\u043C\u0456\u0442\u043A\u0430",
    "zh-cn": "\u5907\u6CE8"
  },
  "Notification levels": {
    ru: "\u0423\u0440\u043E\u0432\u043D\u0438 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439",
    pt: "N\xEDveis de notifica\xE7\xE3o",
    nl: "Meldingsniveaus",
    fr: "Niveaux de notification",
    it: "Livelli di notifica",
    es: "Niveles de notificaci\xF3n",
    pl: "Poziomy powiadomie\u0144",
    uk: "\u0420\u0456\u0432\u043D\u0456 \u0441\u043F\u043E\u0432\u0456\u0449\u0435\u043D\u044C",
    "zh-cn": "\u901A\u77E5\u7EA7\u522B"
  },
  "Monitoring data": {
    ru: "\u0414\u0430\u043D\u043D\u044B\u0435 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433\u0430",
    pt: "Dados de monitoramento",
    nl: "Monitoringgegevens",
    fr: "Donn\xE9es de surveillance",
    it: "Dati di monitoraggio",
    es: "Datos de monitorizaci\xF3n",
    pl: "Dane monitorowania",
    uk: "\u0414\u0430\u043D\u0456 \u043C\u043E\u043D\u0456\u0442\u043E\u0440\u0438\u043D\u0433\u0443",
    "zh-cn": "\u76D1\u63A7\u6570\u636E"
  },
  "Last update": {
    ru: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435",
    pt: "\xDAltima atualiza\xE7\xE3o",
    nl: "Laatste update",
    fr: "Derni\xE8re mise \xE0 jour",
    it: "Ultimo aggiornamento",
    es: "\xDAltima actualizaci\xF3n",
    pl: "Ostatnia aktualizacja",
    uk: "\u041E\u0441\u0442\u0430\u043D\u043D\u0454 \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F",
    "zh-cn": "\u4E0A\u6B21\u66F4\u65B0"
  },
  "Previous update": {
    ru: "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435",
    pt: "Atualiza\xE7\xE3o anterior",
    nl: "Vorige update",
    fr: "Mise \xE0 jour pr\xE9c\xE9dente",
    it: "Aggiornamento precedente",
    es: "Actualizaci\xF3n anterior",
    pl: "Poprzednia aktualizacja",
    uk: "\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u043D\u0454 \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F",
    "zh-cn": "\u4E0A\u6B21\u66F4\u65B0\u4E4B\u524D"
  },
  "Update interval": {
    ru: "\u0418\u043D\u0442\u0435\u0440\u0432\u0430\u043B \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
    pt: "Intervalo de atualiza\xE7\xE3o",
    nl: "Update-interval",
    fr: "Intervalle de mise \xE0 jour",
    it: "Intervallo di aggiornamento",
    es: "Intervalo de actualizaci\xF3n",
    pl: "Interwa\u0142 aktualizacji",
    uk: "\u0406\u043D\u0442\u0435\u0440\u0432\u0430\u043B \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F",
    "zh-cn": "\u66F4\u65B0\u95F4\u9694"
  },
  "Average update interval": {
    ru: "\u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u0438\u043D\u0442\u0435\u0440\u0432\u0430\u043B \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
    pt: "Intervalo m\xE9dio de atualiza\xE7\xE3o",
    nl: "Gemiddeld update-interval",
    fr: "Intervalle moyen de mise \xE0 jour",
    it: "Intervallo medio di aggiornamento",
    es: "Intervalo medio de actualizaci\xF3n",
    pl: "\u015Aredni interwa\u0142 aktualizacji",
    uk: "\u0421\u0435\u0440\u0435\u0434\u043D\u0456\u0439 \u0456\u043D\u0442\u0435\u0440\u0432\u0430\u043B \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F",
    "zh-cn": "\u5E73\u5747\u66F4\u65B0\u95F4\u9694"
  },
  "Average value": {
    ru: "\u0421\u0440\u0435\u0434\u043D\u0435\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
    pt: "Valor m\xE9dio",
    nl: "Gemiddelde waarde",
    fr: "Valeur moyenne",
    it: "Valore medio",
    es: "Valor medio",
    pl: "\u015Arednia warto\u015B\u0107",
    uk: "\u0421\u0435\u0440\u0435\u0434\u043D\u0454 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F",
    "zh-cn": "\u5E73\u5747\u503C"
  },
  "Last update timestamps": {
    ru: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 \u043C\u0435\u0442\u043A\u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F",
    pt: "\xDAltimos carimbos de data/hora de atualiza\xE7\xE3o",
    nl: "Laatste update-tijdstempels",
    fr: "Derniers horodatages de mise \xE0 jour",
    it: "Ultimi timestamp di aggiornamento",
    es: "\xDAltimas marcas de tiempo de actualizaci\xF3n",
    pl: "Ostatnie znaczniki czasu aktualizacji",
    uk: "\u041E\u0441\u0442\u0430\u043D\u043D\u0456 \u0447\u0430\u0441\u043E\u0432\u0456 \u043F\u043E\u0437\u043D\u0430\u0447\u043A\u0438 \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F",
    "zh-cn": "\u4E0A\u6B21\u66F4\u65B0\u65F6\u95F4\u6233"
  },
  "Last numeric values": {
    ru: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0447\u0438\u0441\u043B\u043E\u0432\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F",
    pt: "\xDAltimos valores num\xE9ricos",
    nl: "Laatste numerieke waarden",
    fr: "Derni\xE8res valeurs num\xE9riques",
    it: "Ultimi valori numerici",
    es: "\xDAltimos valores num\xE9ricos",
    pl: "Ostatnie warto\u015Bci liczbowe",
    uk: "\u041E\u0441\u0442\u0430\u043D\u043D\u0456 \u0447\u0438\u0441\u043B\u043E\u0432\u0456 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F",
    "zh-cn": "\u6700\u8FD1\u6570\u503C"
  },
  "Monitoring details": {
    ru: "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433\u0430",
    pt: "Detalhes do monitoramento",
    nl: "Monitoringdetails",
    fr: "D\xE9tails de la surveillance",
    it: "Dettagli monitoraggio",
    es: "Detalles de monitorizaci\xF3n",
    pl: "Szczeg\xF3\u0142y monitorowania",
    uk: "\u0414\u0435\u0442\u0430\u043B\u0456 \u043C\u043E\u043D\u0456\u0442\u043E\u0440\u0438\u043D\u0433\u0443",
    "zh-cn": "\u76D1\u63A7\u8BE6\u60C5"
  }
};
const t = (en, de) => ({ en, de, ...recommendedTranslations[en] || {} });
const schemaValidationError = (english, _german) => english;
const COLORS = {
  invalid: "#6d4c41",
  invalidValue: "#ef6c00",
  timeout: "#1976d2",
  alarm: "#c62828",
  warning: "#d6a500",
  ok: "#3f7d45",
  unknown: "#607d8b"
};
const svgIcon = (content) => `data:image/svg+xml,${encodeURIComponent(content)}`;
const STATUS_ICONS = {
  invalid: svgIcon(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#6d4c41"/><path d="M8.2 8.2l7.6 7.6M9.2 14.8l-1.4 1.4a2.8 2.8 0 01-4-4l2.4-2.4a2.8 2.8 0 014 0M14.8 9.2l1.4-1.4a2.8 2.8 0 014 4l-2.4 2.4a2.8 2.8 0 01-4 0" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round"/></svg>'
  ),
  invalidValue: svgIcon(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ef6c00"/><path d="M12 6.4l6.1 10.7H5.9L12 6.4z" fill="white"/><path d="M12 9.3v4.2" stroke="#b44f00" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="15.6" r="1" fill="#b44f00"/></svg>'
  ),
  timeout: svgIcon(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1976d2"/><circle cx="12" cy="12" r="5.7" fill="none" stroke="white" stroke-width="1.8"/><path d="M12 8.4v4l2.8 1.7" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  ),
  ok: svgIcon(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#2e9d38"/><path d="M7 12.5l3.1 3.1L17.5 8" fill="none" stroke="white" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  ),
  warning: svgIcon(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#e6a700"/><path d="M12 6.4l6.1 10.7H5.9L12 6.4z" fill="white"/><path d="M12 9.3v4.2" stroke="#b77900" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="15.6" r="1" fill="#b77900"/></svg>'
  ),
  alarm: svgIcon(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#d62828"/><path d="M12 6.8v7" stroke="white" stroke-width="2.5" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.35" fill="white"/></svg>'
  ),
  unknown: svgIcon(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#607d8b"/><path d="M9.5 9a2.7 2.7 0 115 1.4c-.8 1.2-2.5 1.4-2.5 3" fill="none" stroke="white" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17" r="1.2" fill="white"/></svg>'
  )
};
const LEGACY_RUNTIME_STATE_IDS = [
  "value",
  "status",
  "display",
  "warning",
  "alarm",
  "updateTimeout",
  "lastUpdate",
  "previousUpdate",
  "updateInterval",
  "lastUpdateDisplay",
  "previousUpdateDisplay",
  "updateIntervalDisplay",
  "averageUpdateInterval",
  "averageUpdateIntervalDisplay",
  "updateHistory",
  "updateHistorySource"
];
const OBSOLETE_DIRECT_STATE_IDS = [
  "display",
  "lastUpdate",
  "previousUpdate",
  "updateInterval",
  "lastUpdateDisplay",
  "previousUpdateDisplay",
  "updateIntervalDisplay",
  "averageUpdateInterval",
  "averageUpdateIntervalDisplay",
  "updateHistory",
  "updateHistorySource",
  "details"
];
const OBSOLETE_DATA_STATE_IDS = ["value", "status", "warning", "alarm", "updateTimeout"];
const DEVICE_CARD_DETAILS_ID = "__card_details";
const NOTIFICATION_LEVEL_STATE_NAMES = {
  warning: t("Warning", "Warnung"),
  alarm: t("Alarm", "Alarm"),
  timeout: t("Timeout", "Timeout"),
  recovered: t("Recovered", "Wiederhergestellt"),
  invalid: t("Invalid source", "Ung\xFCltige Quelle"),
  invalidValue: t("Invalid value", "Ung\xFCltiger Wert")
};
function isNotificationLevelValue(value) {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 && value <= 4;
}
const DEFAULT_INVALID_RESPONSE_TIME_SECONDS = 10;
function translated(en, de, ru, pt, nl, fr, it, es, pl, uk, zhCn) {
  return { en, de, ru, pt, nl, fr, it, es, pl, uk, "zh-cn": zhCn };
}
const DEFAULT_NOTIFICATION_COLLECTION_PERIOD_NAME = translated(
  "Notification pause",
  "Benachrichtigungspause",
  "\u041F\u0430\u0443\u0437\u0430 \u0443\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u0439",
  "Pausa de notifica\xE7\xF5es",
  "Meldingspauze",
  "Pause des notifications",
  "Pausa delle notifiche",
  "Pausa de notificaciones",
  "Przerwa w powiadomieniach",
  "\u041F\u0430\u0443\u0437\u0430 \u0441\u043F\u043E\u0432\u0456\u0449\u0435\u043D\u044C",
  "\u901A\u77E5\u6682\u505C"
);
const DEFAULT_MESSAGE_TEMPLATES = {
  warning: translated(
    "State {{state}} on device {{device}} violated its configured warning condition ({{warningLimits}}) with {{value}} {{unit}}. ({{remark}}){{warningResponseTime}}{{changeFrom}}",
    "Der State {{state}} vom Ger\xE4t {{device}} hat mit {{value}} {{unit}} die konfigurierte Warngrenze ({{warningLimits}}) verletzt ({{remark}}){{warningResponseTime}}{{changeFrom}}",
    "\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 {{state}} \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 {{device}} \u043D\u0430\u0440\u0443\u0448\u0438\u043B\u043E \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u043E\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u0435 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u044F ({{warningLimits}}): {{value}} {{unit}}. ({{remark}}){{warningResponseTime}}{{changeFrom}}",
    "O estado {{state}} no dispositivo {{device}} violou a condi\xE7\xE3o de aviso configurada ({{warningLimits}}): {{value}} {{unit}}. ({{remark}}){{warningResponseTime}}{{changeFrom}}",
    "Status {{state}} op apparaat {{device}} heeft de geconfigureerde waarschuwingsvoorwaarde ({{warningLimits}}) overschreden: {{value}} {{unit}}. ({{remark}}){{warningResponseTime}}{{changeFrom}}",
    "L'\xE9tat {{state}} de l'appareil {{device}} a enfreint la condition d'avertissement configur\xE9e ({{warningLimits}}) : {{value}} {{unit}}. ({{remark}}){{warningResponseTime}}{{changeFrom}}",
    "Lo stato {{state}} sul dispositivo {{device}} ha violato la condizione di avviso configurata ({{warningLimits}}): {{value}} {{unit}}. ({{remark}}){{warningResponseTime}}{{changeFrom}}",
    "El estado {{state}} del dispositivo {{device}} incumpli\xF3 la condici\xF3n de advertencia configurada ({{warningLimits}}): {{value}} {{unit}}. ({{remark}}){{warningResponseTime}}{{changeFrom}}",
    "Stan {{state}} na urz\u0105dzeniu {{device}} naruszy\u0142 skonfigurowany warunek ostrzegawczy ({{warningLimits}}): {{value}} {{unit}}. ({{remark}}){{warningResponseTime}}{{changeFrom}}",
    "\u0421\u0442\u0430\u043D {{state}} \u043D\u0430 \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u0457 {{device}} \u043F\u043E\u0440\u0443\u0448\u0438\u0432 \u043D\u0430\u043B\u0430\u0448\u0442\u043E\u0432\u0430\u043D\u0443 \u0443\u043C\u043E\u0432\u0443 \u043F\u043E\u043F\u0435\u0440\u0435\u0434\u0436\u0435\u043D\u043D\u044F ({{warningLimits}}): {{value}} {{unit}}. ({{remark}}){{warningResponseTime}}{{changeFrom}}",
    "\u8BBE\u5907 {{device}} \u7684\u72B6\u6001 {{state}} \u8FDD\u53CD\u4E86\u914D\u7F6E\u7684\u8B66\u544A\u6761\u4EF6\uFF08{{warningLimits}}\uFF09\uFF1A{{value}} {{unit}}\u3002\uFF08{{remark}}\uFF09{{warningResponseTime}}{{changeFrom}}"
  ),
  alarm: translated(
    "State {{state}} on device {{device}} violated its configured alarm condition ({{alarmLimits}}) with {{value}} {{unit}}. ({{remark}}){{alarmResponseTime}}{{changeFrom}}",
    "Der State {{state}} vom Ger\xE4t {{device}} hat mit {{value}} {{unit}} die konfigurierte Alarmgrenze ({{alarmLimits}}) verletzt ({{remark}}){{alarmResponseTime}}{{changeFrom}}",
    "\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 {{state}} \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 {{device}} \u043D\u0430\u0440\u0443\u0448\u0438\u043B\u043E \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u043E\u0435 \u0443\u0441\u043B\u043E\u0432\u0438\u0435 \u0442\u0440\u0435\u0432\u043E\u0433\u0438 ({{alarmLimits}}): {{value}} {{unit}}. ({{remark}}){{alarmResponseTime}}{{changeFrom}}",
    "O estado {{state}} no dispositivo {{device}} violou a condi\xE7\xE3o de alarme configurada ({{alarmLimits}}): {{value}} {{unit}}. ({{remark}}){{alarmResponseTime}}{{changeFrom}}",
    "Status {{state}} op apparaat {{device}} heeft de geconfigureerde alarmvoorwaarde ({{alarmLimits}}) overschreden: {{value}} {{unit}}. ({{remark}}){{alarmResponseTime}}{{changeFrom}}",
    "L'\xE9tat {{state}} de l'appareil {{device}} a enfreint la condition d'alarme configur\xE9e ({{alarmLimits}}) : {{value}} {{unit}}. ({{remark}}){{alarmResponseTime}}{{changeFrom}}",
    "Lo stato {{state}} sul dispositivo {{device}} ha violato la condizione di allarme configurata ({{alarmLimits}}): {{value}} {{unit}}. ({{remark}}){{alarmResponseTime}}{{changeFrom}}",
    "El estado {{state}} del dispositivo {{device}} incumpli\xF3 la condici\xF3n de alarma configurada ({{alarmLimits}}): {{value}} {{unit}}. ({{remark}}){{alarmResponseTime}}{{changeFrom}}",
    "Stan {{state}} na urz\u0105dzeniu {{device}} naruszy\u0142 skonfigurowany warunek alarmowy ({{alarmLimits}}): {{value}} {{unit}}. ({{remark}}){{alarmResponseTime}}{{changeFrom}}",
    "\u0421\u0442\u0430\u043D {{state}} \u043D\u0430 \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u0457 {{device}} \u043F\u043E\u0440\u0443\u0448\u0438\u0432 \u043D\u0430\u043B\u0430\u0448\u0442\u043E\u0432\u0430\u043D\u0443 \u0443\u043C\u043E\u0432\u0443 \u0442\u0440\u0438\u0432\u043E\u0433\u0438 ({{alarmLimits}}): {{value}} {{unit}}. ({{remark}}){{alarmResponseTime}}{{changeFrom}}",
    "\u8BBE\u5907 {{device}} \u7684\u72B6\u6001 {{state}} \u8FDD\u53CD\u4E86\u914D\u7F6E\u7684\u62A5\u8B66\u6761\u4EF6\uFF08{{alarmLimits}}\uFF09\uFF1A{{value}} {{unit}}\u3002\uFF08{{remark}}\uFF09{{alarmResponseTime}}{{changeFrom}}"
  ),
  timeout: translated(
    "State {{state}} on device {{device}} has not reported for at least {{timeoutMinutes}} minutes. Last update: {{lastUpdate}} ({{remark}})",
    "Der State {{state}} vom Ger\xE4t {{device}} hat sich mindestens {{timeoutMinutes}} Minuten nicht gemeldet. Letzte Aktualisierung: {{lastUpdate}} ({{remark}})",
    "\u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 {{state}} \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 {{device}} \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0432\u0430\u043B\u043E \u0434\u0430\u043D\u043D\u044B\u0435 \u043D\u0435 \u043C\u0435\u043D\u0435\u0435 {{timeoutMinutes}} \u043C\u0438\u043D\u0443\u0442. \u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435: {{lastUpdate}} ({{remark}})",
    "O estado {{state}} no dispositivo {{device}} n\xE3o \xE9 atualizado h\xE1 pelo menos {{timeoutMinutes}} minutos. \xDAltima atualiza\xE7\xE3o: {{lastUpdate}} ({{remark}})",
    "Status {{state}} op apparaat {{device}} heeft al minstens {{timeoutMinutes}} minuten geen update gemeld. Laatste update: {{lastUpdate}} ({{remark}})",
    "L'\xE9tat {{state}} de l'appareil {{device}} n'a rien signal\xE9 depuis au moins {{timeoutMinutes}} minutes. Derni\xE8re mise \xE0 jour : {{lastUpdate}} ({{remark}})",
    "Lo stato {{state}} sul dispositivo {{device}} non invia dati da almeno {{timeoutMinutes}} minuti. Ultimo aggiornamento: {{lastUpdate}} ({{remark}})",
    "El estado {{state}} del dispositivo {{device}} no ha informado durante al menos {{timeoutMinutes}} minutos. \xDAltima actualizaci\xF3n: {{lastUpdate}} ({{remark}})",
    "Stan {{state}} na urz\u0105dzeniu {{device}} nie zg\u0142asza danych od co najmniej {{timeoutMinutes}} minut. Ostatnia aktualizacja: {{lastUpdate}} ({{remark}})",
    "\u0421\u0442\u0430\u043D {{state}} \u043D\u0430 \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u0457 {{device}} \u043D\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0432\u0430\u0432 \u0434\u0430\u043D\u0456 \u0449\u043E\u043D\u0430\u0439\u043C\u0435\u043D\u0448\u0435 {{timeoutMinutes}} \u0445\u0432\u0438\u043B\u0438\u043D. \u041E\u0441\u0442\u0430\u043D\u043D\u0454 \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F: {{lastUpdate}} ({{remark}})",
    "\u8BBE\u5907 {{device}} \u7684\u72B6\u6001 {{state}} \u81F3\u5C11 {{timeoutMinutes}} \u5206\u949F\u672A\u4E0A\u62A5\u3002\u6700\u8FD1\u66F4\u65B0\uFF1A{{lastUpdate}}\uFF08{{remark}}\uFF09"
  ),
  invalidSource: translated(
    "Invalid or deleted source for {{device}} / {{state}}: {{sourceId}} ({{remark}}){{invalidResponseTime}}",
    "Ung\xFCltige oder gel\xF6schte Quelle bei {{device}} / {{state}}: {{sourceId}} ({{remark}}){{invalidResponseTime}}",
    "\u041D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0439 \u0438\u043B\u0438 \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u044B\u0439 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0434\u043B\u044F {{device}} / {{state}}: {{sourceId}} ({{remark}}){{invalidResponseTime}}",
    "Fonte inv\xE1lida ou eliminada para {{device}} / {{state}}: {{sourceId}} ({{remark}}){{invalidResponseTime}}",
    "Ongeldige of verwijderde bron voor {{device}} / {{state}}: {{sourceId}} ({{remark}}){{invalidResponseTime}}",
    "Source invalide ou supprim\xE9e pour {{device}} / {{state}} : {{sourceId}} ({{remark}}){{invalidResponseTime}}",
    "Sorgente non valida o eliminata per {{device}} / {{state}}: {{sourceId}} ({{remark}}){{invalidResponseTime}}",
    "Fuente no v\xE1lida o eliminada para {{device}} / {{state}}: {{sourceId}} ({{remark}}){{invalidResponseTime}}",
    "Nieprawid\u0142owe lub usuni\u0119te \u017Ar\xF3d\u0142o dla {{device}} / {{state}}: {{sourceId}} ({{remark}}){{invalidResponseTime}}",
    "\u041D\u0435\u0434\u0456\u0439\u0441\u043D\u0435 \u0430\u0431\u043E \u0432\u0438\u0434\u0430\u043B\u0435\u043D\u0435 \u0434\u0436\u0435\u0440\u0435\u043B\u043E \u0434\u043B\u044F {{device}} / {{state}}: {{sourceId}} ({{remark}}){{invalidResponseTime}}",
    "{{device}} / {{state}} \u7684\u6765\u6E90\u65E0\u6548\u6216\u5DF2\u5220\u9664\uFF1A{{sourceId}}\uFF08{{remark}}\uFF09{{invalidResponseTime}}"
  ),
  invalidValue: translated(
    "Invalid value at device: {{device}} / {{state}}: {{sourceId}} ({{sourceId}}) ({{remark}}){{invalidResponseTime}}",
    "Ung\xFCltiger Wert bei Ger\xE4t: {{device}} / {{state}}: {{sourceId}} ({{sourceId}}) ({{remark}}){{invalidResponseTime}}",
    "\u041E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u043E \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435 \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 {{device}} / {{state}}: {{sourceId}} ({{sourceId}}) ({{remark}}){{invalidResponseTime}}",
    "Valor inv\xE1lido detetado no dispositivo {{device}} / {{state}}: {{sourceId}} ({{sourceId}}) ({{remark}}){{invalidResponseTime}}",
    "Ongeldige waarde gedetecteerd op apparaat {{device}} / {{state}}: {{sourceId}} ({{sourceId}}) ({{remark}}){{invalidResponseTime}}",
    "Valeur invalide d\xE9tect\xE9e sur l\u2019appareil {{device}} / {{state}} : {{sourceId}} ({{sourceId}}) ({{remark}}){{invalidResponseTime}}",
    "Valore non valido rilevato sul dispositivo {{device}} / {{state}}: {{sourceId}} ({{sourceId}}) ({{remark}}){{invalidResponseTime}}",
    "Valor no v\xE1lido detectado en el dispositivo {{device}} / {{state}}: {{sourceId}} ({{sourceId}}) ({{remark}}){{invalidResponseTime}}",
    "Wykryto nieprawid\u0142ow\u0105 warto\u015B\u0107 na urz\u0105dzeniu {{device}} / {{state}}: {{sourceId}} ({{sourceId}}) ({{remark}}){{invalidResponseTime}}",
    "\u041D\u0430 \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u0457 {{device}} / {{state}} \u0432\u0438\u044F\u0432\u043B\u0435\u043D\u043E \u043D\u0435\u0434\u0456\u0439\u0441\u043D\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F: {{sourceId}} ({{sourceId}}) ({{remark}}){{invalidResponseTime}}",
    "\u5728\u8BBE\u5907 {{device}} / {{state}} \u4E2D\u68C0\u6D4B\u5230\u65E0\u6548\u503C\uFF1A{{sourceId}}\uFF08{{sourceId}}\uFF09\uFF08{{remark}}\uFF09{{invalidResponseTime}}"
  ),
  recovered: translated(
    "The limit violation at {{device}} / {{state}} is cleared: {{value}} {{unit}} ({{remark}})",
    "Der State {{state}} vom Ger\xE4t {{device}} ist nach einer Grenzwertverletzung wieder in Ordnung: {{value}} {{unit}} ({{remark}})",
    "\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u043B\u0438\u043C\u0438\u0442\u0430 \u0434\u043B\u044F {{device}} / {{state}} \u0443\u0441\u0442\u0440\u0430\u043D\u0435\u043D\u043E: {{value}} {{unit}} ({{remark}})",
    "A viola\xE7\xE3o do limite em {{device}} / {{state}} foi resolvida: {{value}} {{unit}} ({{remark}})",
    "De limietoverschrijding bij {{device}} / {{state}} is verholpen: {{value}} {{unit}} ({{remark}})",
    "Le d\xE9passement de limite pour {{device}} / {{state}} est r\xE9solu : {{value}} {{unit}} ({{remark}})",
    "La violazione del limite su {{device}} / {{state}} \xE8 stata risolta: {{value}} {{unit}} ({{remark}})",
    "La infracci\xF3n del l\xEDmite en {{device}} / {{state}} se ha resuelto: {{value}} {{unit}} ({{remark}})",
    "Naruszenie limitu na {{device}} / {{state}} zosta\u0142o usuni\u0119te: {{value}} {{unit}} ({{remark}})",
    "\u041F\u043E\u0440\u0443\u0448\u0435\u043D\u043D\u044F \u043B\u0456\u043C\u0456\u0442\u0443 \u0434\u043B\u044F {{device}} / {{state}} \u0443\u0441\u0443\u043D\u0443\u0442\u043E: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} \u7684\u8D85\u9650\u95EE\u9898\u5DF2\u6062\u590D\uFF1A{{value}} {{unit}}\uFF08{{remark}}\uFF09"
  ),
  timeoutRecovered: translated(
    "{{device}} / {{state}} is reporting again after the update timeout: {{value}} {{unit}} ({{remark}})",
    "Der State {{state}} vom Ger\xE4t {{device}} meldet sich nach dem Timeout wieder: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} \u0441\u043D\u043E\u0432\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u043F\u043E\u0441\u043B\u0435 \u0442\u0430\u0439\u043C-\u0430\u0443\u0442\u0430 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} voltou a comunicar ap\xF3s o tempo limite de atualiza\xE7\xE3o: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} rapporteert weer na de update-time-out: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} signale \xE0 nouveau apr\xE8s le d\xE9lai de mise \xE0 jour : {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} invia nuovamente dati dopo il timeout di aggiornamento: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} vuelve a informar despu\xE9s del tiempo de espera de actualizaci\xF3n: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} ponownie zg\u0142asza dane po przekroczeniu limitu czasu aktualizacji: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} \u0437\u043D\u043E\u0432\u0443 \u043F\u0435\u0440\u0435\u0434\u0430\u0454 \u0434\u0430\u043D\u0456 \u043F\u0456\u0441\u043B\u044F \u0442\u0430\u0439\u043C-\u0430\u0443\u0442\u0443 \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} \u5728\u66F4\u65B0\u8D85\u65F6\u540E\u518D\u6B21\u4E0A\u62A5\uFF1A{{value}} {{unit}}\uFF08{{remark}}\uFF09"
  ),
  invalidRecovered: translated(
    "{{device}} / {{state}} is providing valid data again: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} liefert wieder g\xFCltige Daten: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} \u0441\u043D\u043E\u0432\u0430 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} voltou a fornecer dados v\xE1lidos: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} levert weer geldige gegevens: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} fournit \xE0 nouveau des donn\xE9es valides : {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} fornisce nuovamente dati validi: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} vuelve a proporcionar datos v\xE1lidos: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} ponownie dostarcza prawid\u0142owe dane: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} \u0437\u043D\u043E\u0432\u0443 \u043F\u0435\u0440\u0435\u0434\u0430\u0454 \u0434\u0456\u0439\u0441\u043D\u0456 \u0434\u0430\u043D\u0456: {{value}} {{unit}} ({{remark}})",
    "{{device}} / {{state}} \u518D\u6B21\u63D0\u4F9B\u6709\u6548\u6570\u636E\uFF1A{{value}} {{unit}}\uFF08{{remark}}\uFF09"
  )
};
const DEFAULT_NOTIFICATION_TITLE_TEMPLATES = {
  warning: translated(
    "Warning: {{device}} - {{state}}",
    "Warnung: {{device}} - {{state}}",
    "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435: {{device}} - {{state}}",
    "Aviso: {{device}} - {{state}}",
    "Waarschuwing: {{device}} - {{state}}",
    "Avertissement : {{device}} - {{state}}",
    "Avviso: {{device}} - {{state}}",
    "Advertencia: {{device}} - {{state}}",
    "Ostrze\u017Cenie: {{device}} - {{state}}",
    "\u041F\u043E\u043F\u0435\u0440\u0435\u0434\u0436\u0435\u043D\u043D\u044F: {{device}} - {{state}}",
    "\u8B66\u544A\uFF1A{{device}} - {{state}}"
  ),
  alarm: translated(
    "Alarm: {{device}} - {{state}}",
    "Alarm: {{device}} - {{state}}",
    "\u0422\u0440\u0435\u0432\u043E\u0433\u0430: {{device}} - {{state}}",
    "Alarme: {{device}} - {{state}}",
    "Alarm: {{device}} - {{state}}",
    "Alarme : {{device}} - {{state}}",
    "Allarme: {{device}} - {{state}}",
    "Alarma: {{device}} - {{state}}",
    "Alarm: {{device}} - {{state}}",
    "\u0422\u0440\u0438\u0432\u043E\u0433\u0430: {{device}} - {{state}}",
    "\u62A5\u8B66\uFF1A{{device}} - {{state}}"
  ),
  timeout: translated(
    "Update timeout: {{device}} - {{state}}",
    "Aktualisierungs-Timeout: {{device}} - {{state}}",
    "\u0422\u0430\u0439\u043C-\u0430\u0443\u0442 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F: {{device}} - {{state}}",
    "Tempo limite de atualiza\xE7\xE3o: {{device}} - {{state}}",
    "Updatetime-out: {{device}} - {{state}}",
    "D\xE9lai de mise \xE0 jour : {{device}} - {{state}}",
    "Timeout di aggiornamento: {{device}} - {{state}}",
    "Tiempo de espera de actualizaci\xF3n: {{device}} - {{state}}",
    "Limit czasu aktualizacji: {{device}} - {{state}}",
    "\u0422\u0430\u0439\u043C-\u0430\u0443\u0442 \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F: {{device}} - {{state}}",
    "\u66F4\u65B0\u8D85\u65F6\uFF1A{{device}} - {{state}}"
  ),
  invalidSource: translated(
    "Invalid or deleted source: {{device}} - {{state}}",
    "Ung\xFCltige oder gel\xF6schte Quelle: {{device}} - {{state}}",
    "\u041D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0439 \u0438\u043B\u0438 \u0443\u0434\u0430\u043B\u0451\u043D\u043D\u044B\u0439 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A: {{device}} - {{state}}",
    "Fonte inv\xE1lida ou eliminada: {{device}} - {{state}}",
    "Ongeldige of verwijderde bron: {{device}} - {{state}}",
    "Source invalide ou supprim\xE9e : {{device}} - {{state}}",
    "Sorgente non valida o eliminata: {{device}} - {{state}}",
    "Fuente no v\xE1lida o eliminada: {{device}} - {{state}}",
    "Nieprawid\u0142owe lub usuni\u0119te \u017Ar\xF3d\u0142o: {{device}} - {{state}}",
    "\u041D\u0435\u0434\u0456\u0439\u0441\u043D\u0435 \u0430\u0431\u043E \u0432\u0438\u0434\u0430\u043B\u0435\u043D\u0435 \u0434\u0436\u0435\u0440\u0435\u043B\u043E: {{device}} - {{state}}",
    "\u6765\u6E90\u65E0\u6548\u6216\u5DF2\u5220\u9664\uFF1A{{device}} - {{state}}"
  ),
  invalidValue: translated(
    "Invalid value detected",
    "Ung\xFCltiger Wert erkannt",
    "\u041E\u0431\u043D\u0430\u0440\u0443\u0436\u0435\u043D\u043E \u043D\u0435\u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u043E\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
    "Valor inv\xE1lido detetado",
    "Ongeldige waarde gedetecteerd",
    "Valeur invalide d\xE9tect\xE9e",
    "Valore non valido rilevato",
    "Valor no v\xE1lido detectado",
    "Wykryto nieprawid\u0142ow\u0105 warto\u015B\u0107",
    "\u0412\u0438\u044F\u0432\u043B\u0435\u043D\u043E \u043D\u0435\u0434\u0456\u0439\u0441\u043D\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u043D\u044F",
    "\u68C0\u6D4B\u5230\u65E0\u6548\u503C"
  ),
  recovered: translated(
    "Limit violation cleared: {{device}} - {{state}}",
    "Grenzwertverletzung behoben: {{device}} - {{state}}",
    "\u041D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u0435 \u043B\u0438\u043C\u0438\u0442\u0430 \u0443\u0441\u0442\u0440\u0430\u043D\u0435\u043D\u043E: {{device}} - {{state}}",
    "Viola\xE7\xE3o do limite resolvida: {{device}} - {{state}}",
    "Limietoverschrijding verholpen: {{device}} - {{state}}",
    "D\xE9passement de limite r\xE9solu : {{device}} - {{state}}",
    "Violazione del limite risolta: {{device}} - {{state}}",
    "Infracci\xF3n del l\xEDmite resuelta: {{device}} - {{state}}",
    "Naruszenie limitu usuni\u0119te: {{device}} - {{state}}",
    "\u041F\u043E\u0440\u0443\u0448\u0435\u043D\u043D\u044F \u043B\u0456\u043C\u0456\u0442\u0443 \u0443\u0441\u0443\u043D\u0443\u0442\u043E: {{device}} - {{state}}",
    "\u8D85\u9650\u95EE\u9898\u5DF2\u6062\u590D\uFF1A{{device}} - {{state}}"
  ),
  timeoutRecovered: translated(
    "Update timeout ended: {{device}} - {{state}}",
    "Aktualisierungs-Timeout beendet: {{device}} - {{state}}",
    "\u0422\u0430\u0439\u043C-\u0430\u0443\u0442 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D: {{device}} - {{state}}",
    "Tempo limite de atualiza\xE7\xE3o terminado: {{device}} - {{state}}",
    "Updatetime-out be\xEBindigd: {{device}} - {{state}}",
    "D\xE9lai de mise \xE0 jour termin\xE9 : {{device}} - {{state}}",
    "Timeout di aggiornamento terminato: {{device}} - {{state}}",
    "Tiempo de espera de actualizaci\xF3n finalizado: {{device}} - {{state}}",
    "Limit czasu aktualizacji zako\u0144czony: {{device}} - {{state}}",
    "\u0422\u0430\u0439\u043C-\u0430\u0443\u0442 \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E: {{device}} - {{state}}",
    "\u66F4\u65B0\u8D85\u65F6\u7ED3\u675F\uFF1A{{device}} - {{state}}"
  ),
  invalidRecovered: translated(
    "Valid data received again: {{device}} - {{state}}",
    "G\xFCltige Daten empfangen: {{device}} - {{state}}",
    "\u0421\u043D\u043E\u0432\u0430 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u044B \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435: {{device}} - {{state}}",
    "Dados v\xE1lidos recebidos novamente: {{device}} - {{state}}",
    "Weer geldige gegevens ontvangen: {{device}} - {{state}}",
    "Donn\xE9es valides re\xE7ues \xE0 nouveau : {{device}} - {{state}}",
    "Dati validi ricevuti nuovamente: {{device}} - {{state}}",
    "Datos v\xE1lidos recibidos de nuevo: {{device}} - {{state}}",
    "Ponownie odebrano prawid\u0142owe dane: {{device}} - {{state}}",
    "\u0417\u043D\u043E\u0432\u0443 \u043E\u0442\u0440\u0438\u043C\u0430\u043D\u043E \u0434\u0456\u0439\u0441\u043D\u0456 \u0434\u0430\u043D\u0456: {{device}} - {{state}}",
    "\u518D\u6B21\u6536\u5230\u6709\u6548\u6570\u636E\uFF1A{{device}} - {{state}}"
  )
};
const SUPPORTED_LANGUAGES = [
  "en",
  "de",
  "ru",
  "pt",
  "nl",
  "fr",
  "it",
  "es",
  "pl",
  "uk",
  "zh-cn"
];
function isSupportedLanguage(value) {
  return typeof value === "string" && SUPPORTED_LANGUAGES.includes(value);
}
function translatedTextValues(value) {
  if (typeof value === "string") {
    return value.trim() ? [value] : [];
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return [];
  }
  return Object.values(value).filter((entry) => typeof entry === "string" && !!entry.trim());
}
function translatedText(value, language) {
  if (typeof value === "string") {
    return value.trim() || void 0;
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return void 0;
  }
  const values = value;
  for (const candidate of [language, "en", "de", ...SUPPORTED_LANGUAGES]) {
    if (typeof values[candidate] === "string" && values[candidate].trim()) {
      return values[candidate].trim();
    }
  }
  return void 0;
}
function isBuiltInTemplateValue(value, defaults, legacyValues) {
  const configuredValues = translatedTextValues(value);
  if (!configuredValues.length) {
    return true;
  }
  const knownValues = /* @__PURE__ */ new Set([...translatedTextValues(defaults), ...legacyValues || []]);
  return configuredValues.every((entry) => knownValues.has(entry));
}
const LEGACY_DEFAULT_MESSAGE_TEMPLATES = {
  warning: [
    "Warnung bei {{device}} / {{state}}: {{value}} {{unit}}",
    "Warning at {{device}} / {{state}}: {{value}} {{unit}}",
    "Warnung bei {{device}} / {{state}}: {{value}} {{unit}} (Grenze: {{warningLimits}})",
    "Warning at {{device}} / {{state}}: {{value}} {{unit}} (limit: {{warningLimits}})",
    "Der State {{state}} vom Ger\xE4t {{device}} hat mit {{value}} {{unit}} die konfigurierte Warngrenze ({{warningLimits}}) verletzt ({{remark}})",
    "State {{state}} on device {{device}} violated its configured warning condition ({{warningLimits}}) with {{value}} {{unit}}. ({{remark}})",
    "Der State {{state}} vom Ger\xE4t {{device}} hat mit {{value}} {{unit}} die konfigurierte Warngrenze ({{warningLimits}}) verletzt ({{remark}}){{warningResponseTime}}",
    "State {{state}} on device {{device}} violated its configured warning condition ({{warningLimits}}) with {{value}} {{unit}}. ({{remark}}){{warningResponseTime}}",
    "Der State {{state}} vom Ger\xE4t {{device}} hat mit {{value}} {{unit}} die konfigurierte Warngrenze ({{warningLimits}}) verletzt ({{remark}}) {{warningResponseTime}}",
    "State {{state}} on device {{device}} violated its configured warning condition ({{warningLimits}}) with {{value}} {{unit}}. ({{remark}}) {{warningResponseTime}}",
    "Der State {{state}} vom Ger\xE4t {{device}} hat mit {{value}} {{unit}} die konfigurierte Warngrenze ({{warningLimits}}) verletzt ({{remark}}){{changeFrom}} {{warningResponseTime}}",
    "State {{state}} on device {{device}} violated its configured warning condition ({{warningLimits}}) with {{value}} {{unit}}. ({{remark}}){{changeFrom}} {{warningResponseTime}}"
  ],
  alarm: [
    "Alarm bei {{device}} / {{state}}: {{value}} {{unit}}",
    "Alarm at {{device}} / {{state}}: {{value}} {{unit}}",
    "Alarm bei {{device}} / {{state}}: {{value}} {{unit}} (Grenze: {{alarmLimits}})",
    "Alarm at {{device}} / {{state}}: {{value}} {{unit}} (limit: {{alarmLimits}})",
    "Der State {{state}} vom Ger\xE4t {{device}} hat mit {{value}} {{unit}} die konfigurierte Alarmgrenze ({{alarmLimits}}) verletzt ({{remark}})",
    "State {{state}} on device {{device}} violated its configured alarm condition ({{alarmLimits}}) with {{value}} {{unit}}. ({{remark}})",
    "Der State {{state}} vom Ger\xE4t {{device}} hat mit {{value}} {{unit}} die konfigurierte Alarmgrenze ({{alarmLimits}}) verletzt ({{remark}}){{alarmResponseTime}}",
    "State {{state}} on device {{device}} violated its configured alarm condition ({{alarmLimits}}) with {{value}} {{unit}}. ({{remark}}){{alarmResponseTime}}",
    "Der State {{state}} vom Ger\xE4t {{device}} hat mit {{value}} {{unit}} die konfigurierte Alarmgrenze ({{alarmLimits}}) verletzt ({{remark}}) {{alarmResponseTime}}",
    "State {{state}} on device {{device}} violated its configured alarm condition ({{alarmLimits}}) with {{value}} {{unit}}. ({{remark}}) {{alarmResponseTime}}",
    "Der State {{state}} vom Ger\xE4t {{device}} hat mit {{value}} {{unit}} die konfigurierte Alarmgrenze ({{alarmLimits}}) verletzt ({{remark}}){{changeFrom}} {{alarmResponseTime}}",
    "State {{state}} on device {{device}} violated its configured alarm condition ({{alarmLimits}}) with {{value}} {{unit}}. ({{remark}}){{changeFrom}} {{alarmResponseTime}}"
  ],
  timeout: [
    "Keine Aktualisierung bei {{device}} / {{state}} seit {{timeoutMinutes}} Minuten. Letzter Wert: {{value}} {{unit}} (letzte Aktualisierung: {{lastUpdate}})",
    "No update at {{device}} / {{state}} for {{timeoutMinutes}} minutes. Last value: {{value}} {{unit}} (last update: {{lastUpdate}})"
  ],
  invalidSource: [
    "Ung\xFCltige oder gel\xF6schte Quelle bei {{device}} / {{state}}: {{sourceId}}",
    "Invalid or deleted source for {{device}} / {{state}}: {{sourceId}}",
    "Ung\xFCltige oder gel\xF6schte Quelle bei {{device}} / {{state}}: {{sourceId}} ({{remark}})",
    "Invalid or deleted source for {{device}} / {{state}}: {{sourceId}} ({{remark}})",
    "Ung\xFCltige oder gel\xF6schte Quelle bei {{device}} / {{state}}: {{sourceId}} ({{remark}}){{invalidResponseTime}}",
    "Invalid or deleted source for {{device}} / {{state}}: {{sourceId}} ({{remark}}){{invalidResponseTime}}"
  ],
  invalidValue: [
    "Ung\xFCltiger Wert bei Ger\xE4t: {{device}} / {{state}}: {{sourceId}} ({{sourceId}}) ({{remark}})",
    "Invalid value at device: {{device}} / {{state}}: {{sourceId}} ({{sourceId}}) ({{remark}})"
  ],
  recovered: [
    "{{device}} / {{state}} ist wieder in Ordnung: {{value}} {{unit}}",
    "{{device}} / {{state}} is back to normal: {{value}} {{unit}}"
  ]
};
const LEGACY_DEFAULT_NOTIFICATION_TITLE_TEMPLATES = {
  warning: ["Warnung: {{device}} / {{state}}"],
  alarm: ["Alarm: {{device}} / {{state}}"],
  timeout: ["Aktualisierungs-Timeout: {{device}} / {{state}}"],
  invalidSource: ["Ung\xFCltige oder gel\xF6schte Quelle: {{device}} / {{state}}"],
  recovered: ["Ger\xE4t wieder in Ordnung: {{device}} / {{state}}"]
};
function renderMessageTemplate(template, values) {
  var _a;
  const remark = ((_a = values.remark) == null ? void 0 : _a.trim()) || "";
  const templateWithoutEmptyRemark = remark ? template : template.replace(/[ \t]*\(\s*\{\{\s*remark\s*\}\}\s*\)/g, "");
  return templateWithoutEmptyRemark.replace(/\{\{\s*([a-zA-Z][a-zA-Z0-9_]*)\s*\}\}/g, (placeholder, key) => {
    var _a2;
    return (_a2 = values[key]) != null ? _a2 : placeholder;
  }).replace(/[ \t]{2,}/g, " ").trim();
}
function safeId(value, fallback) {
  return value.trim().toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9_-]+/g, "_").replace(/^_+|_+$/g, "") || fallback;
}
function uniqueId(base, used) {
  let id = base;
  let i = 2;
  while (used.has(id)) {
    id = `${base}_${i++}`;
  }
  return id;
}
function timestampDisplay(timestamp) {
  const date = new Date(timestamp);
  const pad = (value, length = 2) => String(value).padStart(length, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.${pad(date.getMilliseconds(), 3)}`;
}
function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const supportedSourceType = (value) => {
  if (value === "number") {
    return "number";
  }
  if (value === "boolean" || value === "bool") {
    return "boolean";
  }
  return void 0;
};
class DeviceMonitoringManagement extends import_dm_utils.DeviceManagement {
  constructor(adapter) {
    super(adapter, true);
  }
  async refreshCards() {
    await this.sendCommandToGui({ command: "all" });
  }
  safeActionHandler(actionId, handler) {
    return async (...args) => {
      try {
        return await handler(...args);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        this.log.error(`Device Manager action ${actionId} failed: ${message}`);
        return {
          error: {
            code: 500,
            message
          }
        };
      }
    };
  }
  getInstanceInfo() {
    return {
      apiVersion: "v3",
      communicationStateId: "info.deviceManager",
      actions: [
        {
          id: "addDevice",
          icon: "add",
          title: t("+ Add device", "+ Ger\xE4t hinzuf\xFCgen"),
          variant: "contained",
          style: { backgroundColor: "#455a64", color: "#fff" },
          handler: this.safeActionHandler("addDevice", async (context) => {
            const data = await context.showForm(deviceForm(), {
              title: t("Add device", "Ger\xE4t hinzuf\xFCgen"),
              data: { name: "" },
              buttons: ["apply", "cancel"]
            });
            if (!(data == null ? void 0 : data.name)) {
              return { refresh: false };
            }
            await this.adapter.addDevice(String(data.name));
            return { refresh: true };
          })
        },
        {
          id: "addStatesByFilter",
          icon: "search",
          title: t("Search and add states", "States suchen & hinzuf\xFCgen"),
          variant: "contained",
          style: { backgroundColor: "#455a64", color: "#fff", marginLeft: "8px" },
          handler: this.safeActionHandler("addStatesByFilter", async (context) => {
            var _a, _b;
            const candidates = await this.adapter.getStateCandidates();
            const filter = await context.showForm(stateSearchForm(candidates), {
              title: t("Search states", "States suchen"),
              data: { role: "", roleCustom: "", name: "", id: "", type: "", includeExisting: false },
              buttons: ["apply", "cancel"]
            });
            if (!filter) {
              return { refresh: false };
            }
            const matching = filterStateCandidates(candidates, filter);
            if (!matching.length) {
              await context.showMessage(
                t(
                  "No states match the selected filters.",
                  "Keine States entsprechen den gesetzten Filtern."
                )
              );
              return { refresh: false };
            }
            const deviceConfigurations = this.adapter.getDeviceConfigurations();
            const devices = deviceConfigurations.map(({ id, name }) => ({ id, name }));
            const functionTemplates = this.adapter.getFunctionTemplates();
            const selectedRole = typeof filter.roleCustom === "string" && filter.roleCustom.trim() ? filter.roleCustom : typeof filter.role === "string" ? filter.role : "";
            const defaultData = defaultBulkStateForm(matching, functionTemplates, selectedRole);
            const selectionToken = this.adapter.createBulkSelectionSession(defaultData);
            let data;
            try {
              data = await context.showForm(
                bulkStateForm(
                  matching,
                  devices,
                  deviceConfigurations,
                  functionTemplates,
                  this.adapter.getFunctionNames(),
                  selectionToken
                ),
                {
                  title: t("Select states to add", "States zum Hinzuf\xFCgen ausw\xE4hlen"),
                  data: defaultData,
                  buttons: ["apply", "cancel"],
                  applyDisabledRule: bulkStateDisabledRule(this.adapter.getDeviceConfigurations())
                }
              );
            } finally {
              this.adapter.removeBulkSelectionSession(selectionToken);
            }
            if (!data) {
              return { refresh: false };
            }
            const rows = Array.isArray(data.states) ? data.states : [];
            const targetText = (value) => {
              var _a2;
              if (typeof value === "string") {
                return value.trim();
              }
              if (value && typeof value === "object") {
                const option = value;
                const optionValue = (_a2 = option.value) != null ? _a2 : option.label;
                return typeof optionValue === "string" ? optionValue.trim() : "";
              }
              return "";
            };
            const selectedTypes = rows.filter((row) => (row == null ? void 0 : row.selected) === true).map((row) => String(row.type || ""));
            const mixedSelection = selectedTypes.includes("number") && selectedTypes.includes("boolean");
            const selected = rows.filter((row) => (row == null ? void 0 : row.selected) === true).map((row, index) => ({
              row,
              candidate: matching.find((candidate) => candidate.id === String(row.sourceId || "").trim()) || matching[index]
            })).filter(({ candidate }) => !!candidate).map(({ row, candidate }) => {
              const typeSettings = candidate.type === "boolean" ? {
                warning: mixedSelection ? data.booleanWarning || data.warning : data.warning,
                alarm: mixedSelection ? data.booleanAlarm || data.alarm : data.alarm
              } : {
                warning: mixedSelection ? data.numberWarning || data.warning : data.warning,
                alarm: mixedSelection ? data.numberAlarm || data.alarm : data.alarm
              };
              return {
                ...data,
                ...typeSettings,
                name: String(row.name || candidate.name).trim(),
                remark: String(row.remark || "").trim(),
                sourceId: candidate.id,
                sourceType: candidate.type,
                targetDevice: row.targetDevice
              };
            });
            if (!selected.length) {
              await context.showMessage(
                t("Select at least one state.", "Bitte mindestens einen State ausw\xE4hlen.")
              );
              return { refresh: false };
            }
            const selectedWithoutTarget = selected.filter((entry) => !targetText(entry.targetDevice));
            if (selectedWithoutTarget.length) {
              await context.showMessage(
                t(
                  "Choose a target device for every selected state.",
                  "Bitte f\xFCr jeden ausgew\xE4hlten State ein Zielger\xE4t ausw\xE4hlen oder eingeben."
                )
              );
              return { refresh: false };
            }
            const targetGroups = /* @__PURE__ */ new Map();
            for (const entry of selected) {
              const target = targetText(entry.targetDevice);
              const existing = devices.find((device) => device.id === target) || devices.find((device) => device.name.trim().toLowerCase() === target.toLowerCase());
              const key = existing ? `id:${existing.id}` : `new:${target.toLowerCase()}`;
              const group = targetGroups.get(key) || { target, targetId: existing == null ? void 0 : existing.id, entries: [] };
              group.entries.push(entry);
              targetGroups.set(key, group);
            }
            const conflictMessagesEnglish = [];
            const conflictMessagesGerman = [];
            for (const group of targetGroups.values()) {
              const names = group.entries.map((entry) => String(entry.name).trim().toLocaleLowerCase());
              const displayTarget = ((_a = devices.find((device) => device.id === group.targetId)) == null ? void 0 : _a.name) || group.target;
              const existingNames = new Set(
                (group.targetId ? ((_b = this.adapter.getDeviceConfiguration(group.targetId)) == null ? void 0 : _b.states) || [] : []).map((state) => state.name.trim().toLocaleLowerCase())
              );
              const duplicateNames = [
                ...new Set(
                  names.filter(Boolean).filter((name, index) => names.indexOf(name) !== index)
                )
              ];
              for (const name of duplicateNames) {
                conflictMessagesEnglish.push(
                  `${name} \u2013 multiple times in target device ${displayTarget}`
                );
                conflictMessagesGerman.push(`${name} \u2013 mehrfach im Zielger\xE4t ${displayTarget}`);
              }
              for (const name of names.filter(Boolean).filter((name2) => existingNames.has(name2))) {
                conflictMessagesEnglish.push(
                  `${name} \u2013 already present in target device ${displayTarget}`
                );
                conflictMessagesGerman.push(
                  `${name} \u2013 bereits vorhanden im Zielger\xE4t ${displayTarget}`
                );
              }
              if (names.some((name) => !name)) {
                conflictMessagesEnglish.push(
                  `(empty) \u2013 display name missing in target device ${displayTarget}`
                );
                conflictMessagesGerman.push(`(leer) \u2013 Anzeigename fehlt im Zielger\xE4t ${displayTarget}`);
              }
            }
            if (conflictMessagesEnglish.length) {
              await context.showMessage(
                t(
                  `Resolve these display-name conflicts before adding:
${conflictMessagesEnglish.join("\n")}`,
                  `Bitte l\xF6se diese Anzeigenamen-Konflikte vor dem Hinzuf\xFCgen:
${conflictMessagesGerman.join("\n")}`
                )
              );
              return { refresh: false };
            }
            for (const group of targetGroups.values()) {
              if (!group.targetId) {
                group.targetId = await this.adapter.addDevice(group.target);
              }
              await this.adapter.addWatchedStates(group.targetId, group.entries);
            }
            const targetIds = [...targetGroups.values()].map((group) => group.targetId).filter((targetId2) => !!targetId2);
            const hasNewDevice = [...targetGroups.values()].some(
              (group) => !devices.some((device) => device.id === group.targetId)
            );
            if (hasNewDevice || targetIds.length !== 1) {
              return { refresh: "devices" };
            }
            const targetId = targetIds[0];
            if (!targetId) {
              throw new Error("The target device could not be resolved");
            }
            const update = this.updatedDeviceInfo(targetId);
            await this.sendCommandToGui({ command: "infoUpdate", deviceId: targetId, info: update });
            return { update };
          })
        }
      ]
    };
  }
  async loadDevices(context) {
    const devices = await this.adapter.getDevicesWithStatus();
    context.setTotalDevices(devices.length);
    for (const entry of devices) {
      context.addDevice(this.deviceInfo(entry.device));
    }
  }
  deviceInfo(device) {
    const actions = [
      {
        id: "addState",
        icon: "add",
        description: t("Add monitored state", "\xDCberwachungs-State hinzuf\xFCgen"),
        handler: this.safeActionHandler("addState", async (_id, context) => {
          const sourceTypes = await this.adapter.getValidSourceTypes();
          const validSourceIds = Object.keys(sourceTypes);
          const data = await context.showForm(
            stateForm(
              this.adapter.getFunctionTemplates(),
              this.adapter.getFunctionNames(),
              device.states,
              void 0
            ),
            {
              title: t("Add monitored state", "\xDCberwachungs-State hinzuf\xFCgen"),
              data: defaultStateForm(validSourceIds, sourceTypes),
              buttons: ["apply", "cancel"],
              applyDisabledRule: addStateDisabledRule(device.states)
            }
          );
          if (!(data == null ? void 0 : data.sourceId) || !(data == null ? void 0 : data.name)) {
            return { refresh: "none" };
          }
          await this.adapter.addWatchedState(device.id, data);
          const update = this.updatedDeviceInfo(device.id);
          await this.sendCommandToGui({ command: "infoUpdate", deviceId: device.id, info: update });
          return { update };
        })
      }
    ];
    if (device.states.length) {
      actions.push({
        id: "editStates",
        icon: "settings",
        timeout: 12e4,
        description: t("Edit monitored states", "\xDCberwachungs-States bearbeiten"),
        handler: this.safeActionHandler("editStates", async (_deviceId, context) => {
          const sourceTypes = await this.adapter.getValidSourceTypes();
          const validSourceIds = Object.keys(sourceTypes);
          const formData = {
            _validSourceIds: validSourceIds,
            _sourceTypes: sourceTypes,
            ...Object.fromEntries(
              device.states.map((watched) => [
                watched.id,
                {
                  ...watched,
                  warning: {
                    ...watched.warning,
                    booleanValue: watched.warning.booleanValue === false ? "false" : "true"
                  },
                  alarm: {
                    ...watched.alarm,
                    booleanValue: watched.alarm.booleanValue === false ? "false" : "true"
                  }
                }
              ])
            )
          };
          const data = await context.showForm(
            statesForm(device.states, this.adapter.getFunctionTemplates(), this.adapter.getFunctionNames()),
            {
              title: t("Edit monitored states", "\xDCberwachungs-States bearbeiten"),
              data: formData,
              buttons: ["apply", "cancel"],
              applyDisabledRule: editStatesDisabledRule(device.states)
            }
          );
          if (!data) {
            return { refresh: "none" };
          }
          await this.adapter.replaceWatchedStates(device.id, data);
          return { update: this.updatedDeviceInfo(device.id) };
        })
      });
    }
    actions.push(
      {
        id: "rename",
        icon: "edit",
        description: t("Rename device", "Ger\xE4t umbenennen"),
        handler: this.safeActionHandler("rename", async (_id, context) => {
          const data = await context.showForm(deviceForm(), {
            title: t("Rename device", "Ger\xE4t umbenennen"),
            data: { name: device.name },
            buttons: ["apply", "cancel"]
          });
          if (!(data == null ? void 0 : data.name)) {
            return { refresh: "none" };
          }
          await this.adapter.renameDevice(device.id, String(data.name));
          return { refresh: "devices" };
        })
      },
      {
        id: "delete",
        icon: "delete",
        color: "secondary",
        description: t("Delete device", "Ger\xE4t l\xF6schen"),
        confirmation: t("Delete this device?", "Dieses Ger\xE4t l\xF6schen?"),
        handler: this.safeActionHandler("delete", async () => {
          await this.adapter.removeDevice(device.id);
          return { refresh: "devices" };
        })
      }
    );
    return {
      id: device.id,
      name: device.name,
      icon: { stateId: `${this.adapter.namespace}.devices.${device.id}.icon` },
      backgroundColor: { stateId: `${this.adapter.namespace}.devices.${device.id}.color` },
      customInfo: {
        id: device.id,
        schema: {
          type: "panel",
          style: { marginTop: "-56px" },
          items: {
            _cardDetails: {
              type: "state",
              oid: `devices.${device.id}.${DEVICE_CARD_DETAILS_ID}.details`,
              control: "html",
              label: "",
              newLine: true,
              xs: 12
            }
          }
        }
      },
      actions
    };
  }
  updatedDeviceInfo(deviceId) {
    const device = this.adapter.getDeviceConfiguration(deviceId);
    return device ? this.deviceInfo(device) : { id: deviceId, name: deviceId };
  }
}
function deviceForm() {
  return {
    type: "panel",
    items: { name: { type: "text", label: t("Device name", "Ger\xE4tename"), newLine: true, xs: 12 } }
  };
}
function defaultLimit(mode) {
  return {
    enabled: false,
    mode,
    booleanValue: true,
    positiveChangeEnabled: true,
    negativeChangeEnabled: false
  };
}
function defaultFormLimit(mode) {
  return { ...defaultLimit(mode), booleanValue: "true" };
}
function templateFormLimit(limit) {
  return {
    ...defaultFormLimit(limit.mode),
    ...limit,
    booleanValue: limit.booleanValue === false ? "false" : "true"
  };
}
function defaultStateForm(validSourceIds, sourceTypes) {
  return {
    name: "",
    sourceId: "",
    remark: "",
    _validSourceIds: validSourceIds,
    _sourceTypes: sourceTypes,
    function: "",
    _saveAsTemplate: false,
    _applyFunctionTemplate: false,
    warning: defaultFormLimit("outside"),
    alarm: defaultFormLimit("outside"),
    staleWarning: { enabled: false, minutes: 60 }
  };
}
function stateSearchForm(candidates) {
  const roles = [...new Set(candidates.map((candidate) => candidate.role).filter(Boolean))].sort();
  const types = [
    .../* @__PURE__ */ new Set(["number", "boolean", ...candidates.map((candidate) => candidate.type).filter(Boolean)])
  ].sort();
  return {
    type: "panel",
    items: {
      role: {
        type: "select",
        label: t("Existing role", "Vorhandene Rolle"),
        options: [
          { value: "", label: t("All roles", "Alle Rollen") },
          ...roles.map((value) => ({ value, label: value }))
        ],
        noTranslation: true,
        newLine: true,
        xs: 12,
        help: t(
          "Select a role from the list or use the custom field below.",
          "Rolle aus der Liste w\xE4hlen oder das freie Feld darunter verwenden."
        )
      },
      roleCustom: {
        type: "text",
        label: t("Custom role or role search text", "Eigene Rolle oder Rollen-Suchtext"),
        newLine: true,
        xs: 12,
        help: t("Example: value.battery", "Beispiel: value.battery"),
        placeholder: "value.battery"
      },
      name: {
        type: "text",
        label: t("Name contains", "Name enth\xE4lt"),
        xs: 12
      },
      id: {
        type: "text",
        label: t("State ID contains", "State-ID enth\xE4lt"),
        xs: 12
      },
      type: {
        type: "select",
        label: t("Data type", "Datentyp"),
        options: [
          { value: "", label: t("All types", "Alle Datentypen") },
          ...types.map((value) => ({ value, label: value === "boolean" ? "boolean / bool" : value }))
        ],
        noTranslation: true,
        xs: 12
      },
      includeExisting: {
        type: "checkbox",
        label: t("Include already monitored states", "Bereits \xFCberwachte States einschlie\xDFen"),
        newLine: true,
        xs: 12
      }
    }
  };
}
function filterStateCandidates(candidates, filter) {
  const textValue = (value) => {
    if (typeof value === "string") {
      return value;
    }
    if (value && typeof value === "object") {
      const option = value;
      return typeof option.value === "string" ? option.value : typeof option.label === "string" ? option.label : "";
    }
    return "";
  };
  const includes = (value, search) => {
    const normalizedSearch = textValue(search).trim().toLocaleLowerCase();
    return !normalizedSearch || value.toLocaleLowerCase().includes(normalizedSearch);
  };
  const selectedRole = textValue(filter.roleCustom).trim() || textValue(filter.role).trim();
  const selectedType = textValue(filter.type).trim();
  return candidates.filter(
    (candidate) => includes(candidate.role, selectedRole) && includes(candidate.name, filter.name) && includes(candidate.id, filter.id) && (!selectedType || candidate.type === selectedType) && (filter.includeExisting === true || !candidate.alreadyAdded)
  );
}
function defaultBulkStateForm(candidates, functionTemplates, selectedRole = "") {
  const suggestedFunctions = candidates.map((candidate) => (0, import_evaluation.defaultFunctionForRole)(candidate.role));
  const explicitlySuggestedFunction = (0, import_evaluation.defaultFunctionForRole)(selectedRole);
  const defaultFunction = explicitlySuggestedFunction || (suggestedFunctions.length > 0 && suggestedFunctions.every((name) => name === suggestedFunctions[0]) ? suggestedFunctions[0] : "");
  const defaultTemplate = defaultFunction ? functionTemplates[defaultFunction] : void 0;
  return {
    states: candidates.map((candidate) => ({
      selected: !candidate.alreadyAdded,
      name: candidate.name,
      remark: "",
      sourceId: candidate.id,
      role: candidate.role || "\u2014",
      type: candidate.type || "\u2014",
      targetDevice: candidate.suggestedTargetDevice,
      _validation: ""
    })),
    function: defaultFunction,
    _saveAsTemplate: false,
    _applyFunctionTemplate: false,
    warning: defaultTemplate ? templateFormLimit(defaultTemplate.warning) : defaultFormLimit("outside"),
    alarm: defaultTemplate ? templateFormLimit(defaultTemplate.alarm) : defaultFormLimit("outside"),
    numberWarning: defaultFormLimit("outside"),
    numberAlarm: defaultFormLimit("outside"),
    booleanWarning: defaultFormLimit("outside"),
    booleanAlarm: defaultFormLimit("outside"),
    staleWarning: defaultTemplate ? { ...defaultTemplate.staleWarning } : { enabled: false, minutes: 60 }
  };
}
function bulkStateForm(candidates, devices, deviceConfigurations, functionTemplates, functionNames, selectionToken) {
  const hasSelectedNumber = "Array.isArray(data.states) && data.states.some(row => row && row.selected === true && String(row.type || '') === 'number')";
  const hasSelectedBoolean = "Array.isArray(data.states) && data.states.some(row => row && row.selected === true && String(row.type || '') === 'boolean')";
  const mixedSource = `(${hasSelectedNumber}) && (${hasSelectedBoolean})`;
  const numberOnlySource = `(${hasSelectedNumber}) && !(${hasSelectedBoolean})`;
  const booleanOnlySource = `(${hasSelectedBoolean}) && !(${hasSelectedNumber})`;
  const selectionHiddenDependsOn = [{ attr: "states" }];
  const validationExpression = bulkStateValidationExpression(deviceConfigurations);
  const validationHiddenDependency = {
    attr: "_validation",
    hidden: `!(${validationExpression})`
  };
  const settings = stateForm(
    functionTemplates,
    functionNames,
    [],
    void 0,
    "number",
    booleanOnlySource,
    numberOnlySource,
    mixedSource,
    selectionHiddenDependsOn
  ).items;
  delete settings.name;
  delete settings.sourceId;
  settings.function.hidden = mixedSource;
  settings.function.hiddenDependsOn = selectionHiddenDependsOn;
  settings._saveAsTemplate.hidden = mixedSource;
  settings._saveAsTemplate.hiddenDependsOn = selectionHiddenDependsOn;
  settings._applyFunctionTemplate.hidden = mixedSource;
  settings._applyFunctionTemplate.hiddenDependsOn = selectionHiddenDependsOn;
  const mixedSettings = {
    mixedSettingsHeader: {
      type: "staticText",
      text: t(
        "Different state types selected: configure numeric and boolean states separately.",
        "Unterschiedliche State-Typen ausgew\xE4hlt: Zahlen- und Boolean-States getrennt konfigurieren."
      ),
      newLine: true,
      xs: 12,
      hidden: `!(${mixedSource})`,
      hiddenDependsOn: selectionHiddenDependsOn,
      style: { fontWeight: 700, marginTop: "8px" }
    },
    ...bulkTypeLimitFields("number", "warning", mixedSource, selectionHiddenDependsOn),
    ...bulkTypeLimitFields("number", "alarm", mixedSource, selectionHiddenDependsOn),
    ...bulkTypeLimitFields("boolean", "warning", mixedSource, selectionHiddenDependsOn),
    ...bulkTypeLimitFields("boolean", "alarm", mixedSource, selectionHiddenDependsOn)
  };
  const orderedSettings = {};
  for (const [name, item] of Object.entries(settings)) {
    if (name === "staleWarningHeader") {
      Object.assign(orderedSettings, mixedSettings);
    }
    orderedSettings[name] = item;
  }
  for (const name of Object.keys(settings)) {
    delete settings[name];
  }
  Object.assign(settings, orderedSettings);
  const selectionJsonData = (action) => `{"token":${JSON.stringify(selectionToken)},"action":${JSON.stringify(action)},"form":\${JSON.stringify(data)}}`;
  return {
    type: "panel",
    items: {
      selectAll: {
        type: "sendto",
        label: t("Select all", "Alle ausw\xE4hlen"),
        xs: 6,
        newLine: true,
        command: "bulkStateSelection",
        jsonData: selectionJsonData("all"),
        variant: "contained",
        useNative: true
      },
      clearSelection: {
        type: "sendto",
        label: t("Clear selection", "Auswahl aufheben"),
        xs: 6,
        command: "bulkStateSelection",
        jsonData: selectionJsonData("none"),
        variant: "outlined",
        icon: "delete",
        useNative: true
      },
      statesHeader: {
        type: "staticText",
        text: t(
          `Select states, target devices, display names and remarks (${candidates.length} matches)`,
          `States, Zielger\xE4te, Anzeigenamen und Bemerkungen anpassen (${candidates.length} Treffer)`
        ),
        help: t(
          "All eligible results are selected initially. Existing names and source device/channel names are suggested when possible; existing source groups keep their target device. Display-name conflicts are listed after clicking Apply.",
          "Alle geeigneten Treffer sind zun\xE4chst ausgew\xE4hlt. Vorhandene Namen sowie Ger\xE4te-/Channelnamen werden m\xF6glichst vorgeschlagen; bestehende Quellgruppen behalten ihr Zielger\xE4t. Anzeigenamen-Konflikte werden nach Klick auf OK aufgelistet."
        ),
        newLine: true,
        xs: 12,
        style: { fontWeight: 700, marginTop: "8px" }
      },
      validationHint: {
        type: "staticText",
        text: t(
          "OK remains disabled while a selected state has no target device, an empty display name, or a duplicate display name in the target device. The affected states are listed below.",
          "OK bleibt deaktiviert, solange einem ausgew\xE4hlten State ein Zielger\xE4t oder ein Anzeigename fehlt oder der Anzeigename im Zielger\xE4t doppelt ist. Die betroffenen States werden darunter aufgef\xFChrt."
        ),
        icon: "info",
        newLine: true,
        xs: 12,
        style: { color: "#6d4c41", marginBottom: "8px" }
      },
      states: {
        type: "table",
        items: [
          {
            type: "checkbox",
            attr: "selected",
            title: t("Add", "Hinzuf\xFCgen"),
            width: "8%",
            hiddenDependsOn: [validationHiddenDependency]
          },
          {
            type: "text",
            attr: "name",
            title: t("Display name", "Anzeigename"),
            width: "17%",
            hiddenDependsOn: [validationHiddenDependency]
          },
          {
            type: "text",
            attr: "sourceId",
            title: "State-ID",
            disabled: true,
            width: "25%"
          },
          {
            type: "text",
            attr: "remark",
            title: t("Remark", "Bemerkung"),
            width: "16%"
          },
          {
            type: "autocomplete",
            attr: "targetDevice",
            title: t("Target device", "Zielger\xE4t"),
            options: devices.map((device) => ({ value: device.id, label: device.name })),
            freeSolo: true,
            noTranslation: true,
            width: "20%",
            hiddenDependsOn: [validationHiddenDependency]
          },
          {
            type: "text",
            attr: "role",
            title: t("Role", "Rolle"),
            disabled: true,
            width: "8%"
          },
          {
            type: "text",
            attr: "type",
            title: t("Type", "Typ"),
            disabled: true,
            width: "6%"
          },
          {
            type: "staticText",
            attr: "_validation",
            title: t("Hint", "Hinweis"),
            text: {
              func: {
                en: bulkStateValidationTextExpression(validationExpression, [
                  "Target device is missing.",
                  "Display name is missing.",
                  "Display name is already used in this target device.",
                  "Display name is selected more than once in this target device."
                ]),
                de: bulkStateValidationTextExpression(validationExpression, [
                  "Zielger\xE4t fehlt.",
                  "Anzeigename fehlt.",
                  "Anzeigename ist im Zielger\xE4t bereits vorhanden.",
                  "Anzeigename wird in dieser Auswahl mehrfach verwendet."
                ])
              }
            },
            hidden: `!(${validationExpression})`,
            hiddenDependsOn: [{ attr: "selected" }, { attr: "name" }, { attr: "targetDevice" }],
            newLine: true,
            xs: 12,
            style: { color: "#c62828", marginBottom: "4px" }
          }
        ],
        noDelete: true,
        compact: true,
        useCardFor: ["xs", "sm"],
        newLine: true,
        xs: 12
      },
      ...settings
    }
  };
}
function bulkStateValidationExpression(devices) {
  const existingNames = Object.fromEntries(
    devices.map((device) => [device.id, device.states.map((state) => state.name.trim().toLocaleLowerCase())])
  );
  const targetAliases = Object.fromEntries(
    devices.flatMap((device) => [
      [device.id.toLocaleLowerCase(), device.id],
      [device.name.trim().toLocaleLowerCase(), device.id]
    ])
  );
  return `(() => { const selected = data && (data.selected === true || data.selected === 'true' || data.selected === 1); if (!selected) return ''; const text = value => typeof value === 'string' ? value.trim() : (value && typeof value === 'object' ? String(value.value || value.label || value.id || value.name || '').trim() : ''); const target = text(data.targetDevice).toLocaleLowerCase(); const name = String(data.name || '').trim().toLocaleLowerCase(); if (!target) return 'missingTarget'; if (!name) return 'emptyName'; const existingNames = ${JSON.stringify(existingNames)}; const targetAliases = ${JSON.stringify(targetAliases)}; const targetKey = targetAliases[target] || 'new:' + target; const rows = typeof globalData !== 'undefined' && Array.isArray(globalData.states) ? globalData.states : []; const currentIndex = typeof arrayIndex === 'number' ? arrayIndex : -1; const currentSourceId = String(data.sourceId || '').trim(); const duplicate = rows.some((row, index) => row && index !== currentIndex && String(row.sourceId || '').trim() !== currentSourceId && (row.selected === true || row.selected === 'true' || row.selected === 1) && String(row.name || '').trim().toLocaleLowerCase() === name && (targetAliases[text(row.targetDevice).toLocaleLowerCase()] || 'new:' + text(row.targetDevice).toLocaleLowerCase()) === targetKey); if ((existingNames[targetKey] || []).includes(name)) return 'existingName'; return duplicate ? 'duplicateName' : ''; })()`;
}
function bulkStateValidationTextExpression(validationExpression, messages) {
  return `\${(() => { const issue = ${validationExpression}; return issue === 'missingTarget' ? ${JSON.stringify(messages[0])} : issue === 'emptyName' ? ${JSON.stringify(messages[1])} : issue === 'existingName' ? ${JSON.stringify(messages[2])} : issue === 'duplicateName' ? ${JSON.stringify(messages[3])} : ''; })()}`;
}
function bulkStateDisabledRule(devices) {
  const existingNames = Object.fromEntries(
    devices.map((device) => [device.id, device.states.map((state) => state.name.trim().toLocaleLowerCase())])
  );
  const targetAliases = Object.fromEntries(
    devices.flatMap((device) => [
      [device.id.toLocaleLowerCase(), device.id],
      [device.name.trim().toLocaleLowerCase(), device.id]
    ])
  );
  return `(() => { const rows = Array.isArray(data.states) ? data.states.filter(row => row && (row.selected === true || row.selected === 'true' || row.selected === 1)) : []; const existingNames = ${JSON.stringify(existingNames)}; const targetAliases = ${JSON.stringify(targetAliases)}; const text = value => typeof value === 'string' ? value.trim() : (value && typeof value === 'object' ? String(value.value || value.label || '').trim() : ''); const groups = {}; for (const row of rows) { const target = text(row.targetDevice).toLocaleLowerCase(); const name = String(row.name || '').trim().toLocaleLowerCase(); if (!target || !name) return true; const key = targetAliases[target] || 'new:' + target; groups[key] ||= { names: [], existing: existingNames[key] || [] }; groups[key].names.push(name); } return !rows.length || Object.values(groups).some(group => group.names.some((name, index) => group.names.indexOf(name) !== index) || group.names.some(name => group.existing.includes(name))); })()`;
}
function stateForm(functionTemplates, functionNames, states, stateId, sourceTypeExpression, booleanSourceExpression, numericSourceExpression, mixedSourceExpression, hiddenDependsOn) {
  const functions = [.../* @__PURE__ */ new Set([...functionNames, ...Object.keys(functionTemplates)])].sort();
  const key = (path) => stateId ? `${stateId}.${path}` : path;
  const data = (path) => stateId ? `data[${JSON.stringify(stateId)}].${path}` : `data.${path}`;
  const selectedSourceType = sourceTypeExpression || `data._sourceTypes[String(${data("sourceId")} || '').trim()] || ''`;
  const mixedSource = mixedSourceExpression || `(${selectedSourceType}) === 'mixed'`;
  const booleanSource = booleanSourceExpression || `(${selectedSourceType}) === 'boolean'`;
  const numericSource = numericSourceExpression || `(${selectedSourceType}) === 'number'`;
  const gateSettingsUntilValidSource = !stateId && !sourceTypeExpression;
  const validSource = `Array.isArray(data._validSourceIds) && data._validSourceIds.includes(String(${data("sourceId")} || '').trim())`;
  const hideUntilValidSource = gateSettingsUntilValidSource ? `!(${validSource})` : void 0;
  const combineHidden = (condition) => hideUntilValidSource ? condition ? `${hideUntilValidSource} || (${condition})` : hideUntilValidSource : condition;
  const visibilityDependencies = hiddenDependsOn ? { hiddenDependsOn } : {};
  const existingNames = JSON.stringify(states.map((state) => state.name.trim().toLowerCase()));
  const otherStateIds = JSON.stringify(states.filter((state) => state.id !== stateId).map((state) => state.id));
  const nameValidator = stateId ? `return (${data("_delete")} || (() => { const name = String(${data("name")} || '').trim().toLowerCase(); return !!name && !${otherStateIds}.some(id => !data[id]?._delete && String(data[id]?.name || '').trim().toLowerCase() === name); })())` : `return (() => { const name = String(${data("name")} || '').trim().toLowerCase(); return !!name && !${existingNames}.includes(name); })()`;
  const sourceValidator = `return (${stateId ? `${data("_delete")} || ` : ""}(Array.isArray(data._validSourceIds) && data._validSourceIds.includes(String(${data("sourceId")} || '').trim())))`;
  const templates = JSON.stringify(functionTemplates);
  const templateValue = (path) => ({
    calculateFunc: path.endsWith("booleanValue") ? `(${templates}[${data("function")}] ? ((${templates}[${data("function")}].${path} === false || ${templates}[${data("function")}].${path} === 'false') ? 'false' : 'true') : ${data(path)})` : `(${templates}[${data("function")}] ? ${templates}[${data("function")}].${path} : ${data(path)})`,
    ignoreOwnChanges: true
  });
  const sectionHeader = (text, backgroundColor) => ({
    type: "staticText",
    text,
    newLine: true,
    xs: 12,
    style: {
      backgroundColor,
      color: "#fff",
      fontWeight: 700,
      borderRadius: "4px",
      padding: "8px"
    }
  });
  const limits = (prefix, label, color) => ({
    [key(`${prefix}Header`)]: {
      ...sectionHeader(label, color),
      hidden: combineHidden(mixedSource),
      ...visibilityDependencies
    },
    [key(`${prefix}.enabled`)]: {
      type: "checkbox",
      label: t("Enabled", "Aktiviert"),
      newLine: true,
      xs: 4,
      hidden: combineHidden(mixedSource),
      ...visibilityDependencies
    },
    [key(`${prefix}.mode`)]: {
      type: "select",
      label: t("Violation when value is \u2026", "Verletzung, wenn der Wert \u2026"),
      xs: 8,
      options: [
        { value: "below", label: t("below the limit", "unter dem Grenzwert liegt") },
        { value: "above", label: t("above the limit", "\xFCber dem Grenzwert liegt") },
        { value: "outside", label: t("outside the allowed range", "au\xDFerhalb des erlaubten Bereichs liegt") },
        { value: "inside", label: t("inside the forbidden range", "im verbotenen Bereich liegt") },
        { value: "percentage", label: t("percentage change", "prozentuale \xC4nderung") },
        { value: "absolute", label: t("absolute change", "absolute \xC4nderung") }
      ],
      hidden: combineHidden(`${data(`${prefix}.enabled`)} !== true || !(${numericSource}) || (${mixedSource})`),
      ...visibilityDependencies
    },
    [key(`${prefix}.positiveChangeEnabled`)]: {
      type: "checkbox",
      label: t("Positive change", "Positive \xC4nderung"),
      newLine: true,
      xs: 4,
      disabled: `(${data(`${prefix}.mode`)} === 'percentage' || ${data(`${prefix}.mode`)} === 'absolute') && ${data(`${prefix}.negativeChangeEnabled`)} !== true`,
      validator: `return (${data(`${prefix}.mode`)} !== 'percentage' && ${data(`${prefix}.mode`)} !== 'absolute') || ${data(`${prefix}.positiveChangeEnabled`)} === true || ${data(`${prefix}.negativeChangeEnabled`)} === true`,
      validatorErrorText: schemaValidationError(
        "Select at least one change direction.",
        "Bitte mindestens eine \xC4nderungsrichtung ausw\xE4hlen."
      ),
      validatorNoSaveOnError: true,
      hidden: combineHidden(
        `${data(`${prefix}.enabled`)} !== true || !(${numericSource}) || (${mixedSource}) || (${data(`${prefix}.mode`)} !== 'percentage' && ${data(`${prefix}.mode`)} !== 'absolute')`
      ),
      ...visibilityDependencies
    },
    [key(`${prefix}.positiveChangePercent`)]: {
      type: "text",
      label: t("Positive change (%)", "Positive \xC4nderung (%)"),
      help: t("Enter a non-negative percentage.", "Einen nicht-negativen Prozentwert eingeben."),
      validator: `return ${data(`${prefix}.mode`)} !== 'percentage' || ${data(`${prefix}.positiveChangeEnabled`)} !== true || (() => { const value = String(${data(`${prefix}.positiveChangePercent`)} ?? '').trim(); const parsed = Number(value.replace(',', '.')); return value !== '' && Number.isFinite(parsed) && parsed >= 0; })()`,
      validatorErrorText: schemaValidationError(
        "Enter a non-negative percentage.",
        "Einen nicht-negativen Prozentwert eingeben."
      ),
      validatorNoSaveOnError: true,
      xs: 8,
      hidden: combineHidden(
        `${data(`${prefix}.enabled`)} !== true || !(${numericSource}) || (${mixedSource}) || ${data(`${prefix}.mode`)} !== 'percentage' || ${data(`${prefix}.positiveChangeEnabled`)} !== true`
      ),
      ...visibilityDependencies
    },
    [key(`${prefix}.positiveChangeValue`)]: {
      type: "text",
      label: t("Positive change value", "Wert der positiven \xC4nderung"),
      help: t("Enter a non-negative value.", "Einen nicht-negativen Wert eingeben."),
      validator: `return ${data(`${prefix}.mode`)} !== 'absolute' || ${data(`${prefix}.positiveChangeEnabled`)} !== true || (() => { const value = String(${data(`${prefix}.positiveChangeValue`)} ?? '').trim(); const parsed = Number(value.replace(',', '.')); return value !== '' && Number.isFinite(parsed) && parsed >= 0; })()`,
      validatorErrorText: schemaValidationError(
        "Enter a non-negative value.",
        "Bitte einen nicht-negativen Wert eingeben."
      ),
      validatorNoSaveOnError: true,
      xs: 8,
      hidden: combineHidden(
        `${data(`${prefix}.enabled`)} !== true || !(${numericSource}) || (${mixedSource}) || ${data(`${prefix}.mode`)} !== 'absolute' || ${data(`${prefix}.positiveChangeEnabled`)} !== true`
      ),
      ...visibilityDependencies
    },
    [key(`${prefix}.negativeChangeEnabled`)]: {
      type: "checkbox",
      label: t("Negative change", "Negative \xC4nderung"),
      newLine: true,
      xs: 4,
      disabled: `(${data(`${prefix}.mode`)} === 'percentage' || ${data(`${prefix}.mode`)} === 'absolute') && ${data(`${prefix}.positiveChangeEnabled`)} !== true`,
      validator: `return (${data(`${prefix}.mode`)} !== 'percentage' && ${data(`${prefix}.mode`)} !== 'absolute') || ${data(`${prefix}.positiveChangeEnabled`)} === true || ${data(`${prefix}.negativeChangeEnabled`)} === true`,
      validatorErrorText: schemaValidationError(
        "Select at least one change direction.",
        "Bitte mindestens eine \xC4nderungsrichtung ausw\xE4hlen."
      ),
      validatorNoSaveOnError: true,
      hidden: combineHidden(
        `${data(`${prefix}.enabled`)} !== true || !(${numericSource}) || (${mixedSource}) || (${data(`${prefix}.mode`)} !== 'percentage' && ${data(`${prefix}.mode`)} !== 'absolute')`
      ),
      ...visibilityDependencies
    },
    [key(`${prefix}.negativeChangeValue`)]: {
      type: "text",
      label: t("Negative change value", "Wert der negativen \xC4nderung"),
      help: t("Enter a non-negative value.", "Einen nicht-negativen Wert eingeben."),
      validator: `return ${data(`${prefix}.mode`)} !== 'absolute' || ${data(`${prefix}.negativeChangeEnabled`)} !== true || (() => { const value = String(${data(`${prefix}.negativeChangeValue`)} ?? '').trim(); const parsed = Number(value.replace(',', '.')); return value !== '' && Number.isFinite(parsed) && parsed >= 0; })()`,
      validatorErrorText: schemaValidationError(
        "Enter a non-negative value.",
        "Bitte einen nicht-negativen Wert eingeben."
      ),
      validatorNoSaveOnError: true,
      xs: 8,
      hidden: combineHidden(
        `${data(`${prefix}.enabled`)} !== true || !(${numericSource}) || (${mixedSource}) || ${data(`${prefix}.mode`)} !== 'absolute' || ${data(`${prefix}.negativeChangeEnabled`)} !== true`
      ),
      ...visibilityDependencies
    },
    [key(`${prefix}.negativeChangePercent`)]: {
      type: "text",
      label: t("Negative change (%)", "Negative \xC4nderung (%)"),
      help: t("Enter a non-negative percentage.", "Einen nicht-negativen Prozentwert eingeben."),
      validator: `return ${data(`${prefix}.mode`)} !== 'percentage' || ${data(`${prefix}.negativeChangeEnabled`)} !== true || (() => { const value = String(${data(`${prefix}.negativeChangePercent`)} ?? '').trim(); const parsed = Number(value.replace(',', '.')); return value !== '' && Number.isFinite(parsed) && parsed >= 0; })()`,
      validatorErrorText: schemaValidationError(
        "Enter a non-negative percentage.",
        "Einen nicht-negativen Prozentwert eingeben."
      ),
      validatorNoSaveOnError: true,
      xs: 8,
      hidden: combineHidden(
        `${data(`${prefix}.enabled`)} !== true || !(${numericSource}) || (${mixedSource}) || ${data(`${prefix}.mode`)} !== 'percentage' || ${data(`${prefix}.negativeChangeEnabled`)} !== true`
      ),
      ...visibilityDependencies
    },
    [key(`${prefix}.booleanValue`)]: {
      type: "select",
      label: t("Violation when value is \u2026", "Verletzung, wenn der Wert \u2026"),
      options: [
        { value: "true", label: "true" },
        { value: "false", label: "false" }
      ],
      newLine: true,
      xs: 8,
      hidden: combineHidden(`${data(`${prefix}.enabled`)} !== true || !(${booleanSource}) || (${mixedSource})`),
      ...visibilityDependencies
    },
    [key(`${prefix}.min`)]: {
      type: "text",
      label: t("Lower limit", "Untergrenze"),
      help: t(
        "Decimal values are supported, for example 9.5 or 9,5.",
        "Dezimalwerte sind m\xF6glich, zum Beispiel 9,5."
      ),
      validator: `return (() => { const value = String(${data(`${prefix}.min`)} ?? '').trim(); return !value || Number.isFinite(Number(value.replace(',', '.'))); })()`,
      validatorErrorText: schemaValidationError(
        "Enter a valid number; use a point or comma for decimals.",
        "Bitte eine g\xFCltige Zahl eingeben; Dezimalstellen k\xF6nnen mit Punkt oder Komma eingegeben werden."
      ),
      validatorNoSaveOnError: true,
      newLine: true,
      xs: 6,
      hidden: combineHidden(
        `${data(`${prefix}.enabled`)} !== true || !(${numericSource}) || (${mixedSource}) || ${data(`${prefix}.mode`)} === 'above' || ${data(`${prefix}.mode`)} === 'percentage' || ${data(`${prefix}.mode`)} === 'absolute'`
      ),
      ...visibilityDependencies
    },
    [key(`${prefix}.max`)]: {
      type: "text",
      label: t("Upper limit", "Obergrenze"),
      help: t(
        "Decimal values are supported, for example 9.5 or 9,5.",
        "Dezimalwerte sind m\xF6glich, zum Beispiel 9,5."
      ),
      validator: `return (() => { const value = String(${data(`${prefix}.max`)} ?? '').trim(); return !value || Number.isFinite(Number(value.replace(',', '.'))); })()`,
      validatorErrorText: schemaValidationError(
        "Enter a valid number; use a point or comma for decimals.",
        "Bitte eine g\xFCltige Zahl eingeben; Dezimalstellen k\xF6nnen mit Punkt oder Komma eingegeben werden."
      ),
      validatorNoSaveOnError: true,
      xs: 6,
      hidden: combineHidden(
        `${data(`${prefix}.enabled`)} !== true || !(${numericSource}) || (${mixedSource}) || ${data(`${prefix}.mode`)} === 'below' || ${data(`${prefix}.mode`)} === 'percentage' || ${data(`${prefix}.mode`)} === 'absolute'`
      ),
      ...visibilityDependencies
    },
    [key(`${prefix}.responseDelayMinutes`)]: {
      type: "number",
      label: t("Response time in minutes (optional)", "Ansprechzeit in Minuten (optional)"),
      help: t(
        "Leave empty to activate the limit immediately; otherwise activate it only after this many minutes.",
        "Leer lassen, damit der Grenzwert sofort aktiv wird; andernfalls erst nach dieser Dauer aktivieren."
      ),
      min: 1,
      step: 1,
      xs: 12,
      hidden: combineHidden(`${data(`${prefix}.enabled`)} !== true || (${mixedSource})`),
      ...visibilityDependencies
    }
  });
  return {
    type: "panel",
    items: {
      ...!stateId ? {
        [key("name")]: {
          type: "text",
          label: t("Name", "Name"),
          newLine: true,
          xs: 12,
          validator: nameValidator,
          validatorErrorText: schemaValidationError(
            "Name is required and must be unique within the device",
            "Der Name ist erforderlich und muss innerhalb des Ger\xE4ts eindeutig sein"
          ),
          validatorNoSaveOnError: true
        }
      } : {},
      [key("sourceId")]: {
        type: "objectId",
        label: t("ioBroker state", "ioBroker-State"),
        newLine: true,
        xs: 12,
        customFilter: { type: "state", common: { type: ["number", "boolean"] } },
        validator: sourceValidator,
        validatorErrorText: schemaValidationError(
          "Please select an existing number or boolean ioBroker state",
          "Bitte einen vorhandenen ioBroker-State vom Typ Zahl oder Boolean ausw\xE4hlen"
        ),
        validatorNoSaveOnError: true
      },
      ...!sourceTypeExpression ? {
        [key("remark")]: {
          type: "text",
          label: t("Remark", "Bemerkung"),
          help: t(
            "Optional note available as the {{remark}} notification-template placeholder.",
            "Optionale Bemerkung, die als Platzhalter {{remark}} in Benachrichtigungsvorlagen verwendet werden kann."
          ),
          hidden: hideUntilValidSource,
          newLine: true,
          xs: 12
        }
      } : {},
      [key("function")]: {
        type: "autocomplete",
        label: t("Function", "Funktion"),
        options: functions,
        freeSolo: true,
        onChangeDependsOn: [
          ...[
            "warning.enabled",
            "warning.mode",
            "warning.booleanValue",
            "warning.min",
            "warning.max",
            "alarm.enabled",
            "alarm.mode",
            "alarm.booleanValue",
            "alarm.min",
            "alarm.max",
            "warning.positiveChangeEnabled",
            "warning.negativeChangeEnabled",
            "warning.positiveChangePercent",
            "warning.negativeChangePercent",
            "warning.positiveChangeValue",
            "warning.negativeChangeValue",
            "alarm.positiveChangeEnabled",
            "alarm.negativeChangeEnabled",
            "alarm.positiveChangePercent",
            "alarm.negativeChangePercent",
            "alarm.positiveChangeValue",
            "alarm.negativeChangeValue",
            "warning.responseDelayMinutes",
            "alarm.responseDelayMinutes",
            "staleWarning.enabled",
            "staleWarning.minutes"
          ].map((path) => ({ attr: key(path), onChange: templateValue(path) }))
        ],
        help: functions.length ? t(`Existing functions: ${functions.join(", ")}`, `Vorhandene Funktionen: ${functions.join(", ")}`) : void 0,
        hidden: hideUntilValidSource,
        newLine: true,
        xs: 12
      },
      [key("_saveAsTemplate")]: {
        type: "checkbox",
        label: t(
          "Save or update this selection as function template",
          "Diese Auswahl als Funktionsvorlage speichern oder aktualisieren"
        ),
        hidden: hideUntilValidSource,
        newLine: true,
        xs: 12
      },
      [key("_applyFunctionTemplate")]: {
        type: "checkbox",
        label: t(
          "Apply this function template to all monitored states using this function",
          "Diese Funktionsvorlage auf alle \xDCberwachungs-States mit dieser Funktion anwenden"
        ),
        help: t(
          "Only use this when the settings should replace individual adjustments of all states using this function.",
          "Nur aktivieren, wenn die Einstellungen individuelle Anpassungen aller States mit dieser Funktion ersetzen sollen."
        ),
        hidden: combineHidden(`${data("_saveAsTemplate")} !== true`),
        newLine: true,
        xs: 12
      },
      ...limits("warning", t("Warning limits", "Warngrenzen"), "#d6a500"),
      ...limits("alarm", t("Alarm limits", "Alarmgrenzen"), "#c62828"),
      [key("staleWarningHeader")]: {
        ...sectionHeader(t("Update timeout", "Aktualisierungs-Timeout"), "#1976d2"),
        hidden: hideUntilValidSource
      },
      [key("staleWarning.enabled")]: {
        type: "checkbox",
        label: t("Warn if the state is not updated", "Warnen, wenn der State nicht aktualisiert wird"),
        hidden: hideUntilValidSource,
        newLine: true,
        xs: 12
      },
      [key("staleWarning.minutes")]: {
        type: "number",
        label: t("Timeout in minutes", "Zeitlimit in Minuten"),
        min: 1,
        step: 1,
        newLine: true,
        xs: 12,
        hidden: combineHidden(`${data("staleWarning.enabled")} !== true`)
      }
    }
  };
}
function addStateDisabledRule(states) {
  const existingNames = JSON.stringify(states.map((state) => state.name.trim().toLowerCase()));
  return `!String(data.name || '').trim() || ${existingNames}.includes(String(data.name || '').trim().toLowerCase()) || !Array.isArray(data._validSourceIds) || !data._validSourceIds.includes(String(data.sourceId || '').trim())`;
}
function bulkTypeLimitFields(type, prefix, visible, hiddenDependsOn) {
  const visibilityDependencies = hiddenDependsOn ? { hiddenDependsOn } : {};
  const root = `${type}${prefix[0].toUpperCase()}${prefix.slice(1)}`;
  const color = prefix === "warning" ? "#d6a500" : "#c62828";
  const header = type === "number" ? prefix === "warning" ? t("Numeric warning limits", "Numerische Warngrenzen") : t("Numeric alarm limits", "Numerische Alarmgrenzen") : prefix === "warning" ? t("Boolean warning settings", "Boolesche Warneinstellungen") : t("Boolean alarm settings", "Boolesche Alarmeinstellungen");
  const fields = {
    [`${root}Header`]: {
      type: "staticText",
      text: header,
      newLine: true,
      xs: 12,
      hidden: `!(${visible})`,
      ...visibilityDependencies,
      style: {
        backgroundColor: color,
        color: "#fff",
        fontWeight: 700,
        borderRadius: "4px",
        padding: "8px"
      }
    },
    [`${root}.enabled`]: {
      type: "checkbox",
      label: t("Enabled", "Aktiviert"),
      newLine: true,
      xs: 4,
      hidden: `!(${visible})`,
      ...visibilityDependencies
    }
  };
  if (type === "number") {
    fields[`${root}.mode`] = {
      type: "select",
      label: t("Violation when value is \u2026", "Verletzung, wenn der Wert \u2026"),
      xs: 8,
      options: [
        { value: "below", label: t("below the limit", "unter dem Grenzwert liegt") },
        { value: "above", label: t("above the limit", "\xFCber dem Grenzwert liegt") },
        { value: "outside", label: t("outside the allowed range", "au\xDFerhalb des erlaubten Bereichs liegt") },
        { value: "inside", label: t("inside the forbidden range", "innerhalb des verbotenen Bereichs liegt") },
        { value: "percentage", label: t("percentage change", "prozentuale \xC4nderung") },
        { value: "absolute", label: t("absolute change", "absolute \xC4nderung") }
      ],
      hidden: `!(${visible}) || data.${root}.enabled !== true`,
      ...visibilityDependencies
    };
    fields[`${root}.positiveChangeEnabled`] = {
      type: "checkbox",
      label: t("Positive change", "Positive \xC4nderung"),
      newLine: true,
      xs: 4,
      disabled: `(data.${root}.mode === 'percentage' || data.${root}.mode === 'absolute') && data.${root}.negativeChangeEnabled !== true`,
      validator: `return (data.${root}.mode !== 'percentage' && data.${root}.mode !== 'absolute') || data.${root}.positiveChangeEnabled === true || data.${root}.negativeChangeEnabled === true`,
      validatorErrorText: schemaValidationError(
        "Select at least one change direction.",
        "Bitte mindestens eine \xC4nderungsrichtung ausw\xE4hlen."
      ),
      validatorNoSaveOnError: true,
      hidden: `!(${visible}) || data.${root}.enabled !== true || (data.${root}.mode !== 'percentage' && data.${root}.mode !== 'absolute')`,
      ...visibilityDependencies
    };
    fields[`${root}.positiveChangePercent`] = {
      type: "text",
      label: t("Positive change (%)", "Positive \xC4nderung (%)"),
      help: t("Enter a non-negative percentage.", "Einen nicht-negativen Prozentwert eingeben."),
      validator: `return data.${root}.mode !== 'percentage' || data.${root}.positiveChangeEnabled !== true || (() => { const value = String(data.${root}.positiveChangePercent ?? '').trim(); const parsed = Number(value.replace(',', '.')); return value !== '' && Number.isFinite(parsed) && parsed >= 0; })()`,
      validatorErrorText: schemaValidationError(
        "Enter a non-negative percentage.",
        "Einen nicht-negativen Prozentwert eingeben."
      ),
      validatorNoSaveOnError: true,
      xs: 8,
      hidden: `!(${visible}) || data.${root}.enabled !== true || data.${root}.mode !== 'percentage' || data.${root}.positiveChangeEnabled !== true`,
      ...visibilityDependencies
    };
    fields[`${root}.positiveChangeValue`] = {
      type: "text",
      label: t("Positive change value", "Wert der positiven \xC4nderung"),
      help: t("Enter a non-negative value.", "Einen nicht-negativen Wert eingeben."),
      validator: `return data.${root}.mode !== 'absolute' || data.${root}.positiveChangeEnabled !== true || (() => { const value = String(data.${root}.positiveChangeValue ?? '').trim(); const parsed = Number(value.replace(',', '.')); return value !== '' && Number.isFinite(parsed) && parsed >= 0; })()`,
      validatorErrorText: schemaValidationError(
        "Enter a non-negative value.",
        "Bitte einen nicht-negativen Wert eingeben."
      ),
      validatorNoSaveOnError: true,
      xs: 8,
      hidden: `!(${visible}) || data.${root}.enabled !== true || data.${root}.mode !== 'absolute' || data.${root}.positiveChangeEnabled !== true`,
      ...visibilityDependencies
    };
    fields[`${root}.negativeChangeEnabled`] = {
      type: "checkbox",
      label: t("Negative change", "Negative \xC4nderung"),
      newLine: true,
      xs: 4,
      disabled: `(data.${root}.mode === 'percentage' || data.${root}.mode === 'absolute') && data.${root}.positiveChangeEnabled !== true`,
      validator: `return (data.${root}.mode !== 'percentage' && data.${root}.mode !== 'absolute') || data.${root}.positiveChangeEnabled === true || data.${root}.negativeChangeEnabled === true`,
      validatorErrorText: schemaValidationError(
        "Select at least one change direction.",
        "Bitte mindestens eine \xC4nderungsrichtung ausw\xE4hlen."
      ),
      validatorNoSaveOnError: true,
      hidden: `!(${visible}) || data.${root}.enabled !== true || (data.${root}.mode !== 'percentage' && data.${root}.mode !== 'absolute')`,
      ...visibilityDependencies
    };
    fields[`${root}.negativeChangeValue`] = {
      type: "text",
      label: t("Negative change value", "Wert der negativen \xC4nderung"),
      help: t("Enter a non-negative value.", "Einen nicht-negativen Wert eingeben."),
      validator: `return data.${root}.mode !== 'absolute' || data.${root}.negativeChangeEnabled !== true || (() => { const value = String(data.${root}.negativeChangeValue ?? '').trim(); const parsed = Number(value.replace(',', '.')); return value !== '' && Number.isFinite(parsed) && parsed >= 0; })()`,
      validatorErrorText: schemaValidationError(
        "Enter a non-negative value.",
        "Bitte einen nicht-negativen Wert eingeben."
      ),
      validatorNoSaveOnError: true,
      xs: 8,
      hidden: `!(${visible}) || data.${root}.enabled !== true || data.${root}.mode !== 'absolute' || data.${root}.negativeChangeEnabled !== true`,
      ...visibilityDependencies
    };
    fields[`${root}.negativeChangePercent`] = {
      type: "text",
      label: t("Negative change (%)", "Negative \xC4nderung (%)"),
      help: t("Enter a non-negative percentage.", "Einen nicht-negativen Prozentwert eingeben."),
      validator: `return data.${root}.mode !== 'percentage' || data.${root}.negativeChangeEnabled !== true || (() => { const value = String(data.${root}.negativeChangePercent ?? '').trim(); const parsed = Number(value.replace(',', '.')); return value !== '' && Number.isFinite(parsed) && parsed >= 0; })()`,
      validatorErrorText: schemaValidationError(
        "Enter a non-negative percentage.",
        "Einen nicht-negativen Prozentwert eingeben."
      ),
      validatorNoSaveOnError: true,
      xs: 8,
      hidden: `!(${visible}) || data.${root}.enabled !== true || data.${root}.mode !== 'percentage' || data.${root}.negativeChangeEnabled !== true`,
      ...visibilityDependencies
    };
    fields[`${root}.min`] = {
      type: "text",
      label: t("Lower limit", "Untergrenze"),
      help: t(
        "Decimal values are supported, for example 9.5 or 9,5.",
        "Dezimalwerte sind m\xF6glich, zum Beispiel 9,5."
      ),
      validator: `return (() => { const value = String(data.${root}.min ?? '').trim(); return !value || Number.isFinite(Number(value.replace(',', '.'))); })()`,
      validatorErrorText: schemaValidationError(
        "Enter a valid number; use a point or comma for decimals.",
        "Bitte eine g\xFCltige Zahl eingeben; Dezimalstellen k\xF6nnen mit Punkt oder Komma eingegeben werden."
      ),
      validatorNoSaveOnError: true,
      newLine: true,
      xs: 6,
      hidden: `!(${visible}) || data.${root}.enabled !== true || data.${root}.mode === 'above' || data.${root}.mode === 'percentage' || data.${root}.mode === 'absolute'`,
      ...visibilityDependencies
    };
    fields[`${root}.max`] = {
      type: "text",
      label: t("Upper limit", "Obergrenze"),
      help: t(
        "Decimal values are supported, for example 9.5 or 9,5.",
        "Dezimalwerte sind m\xF6glich, zum Beispiel 9,5."
      ),
      validator: `return (() => { const value = String(data.${root}.max ?? '').trim(); return !value || Number.isFinite(Number(value.replace(',', '.'))); })()`,
      validatorErrorText: schemaValidationError(
        "Enter a valid number; use a point or comma for decimals.",
        "Bitte eine g\xFCltige Zahl eingeben; Dezimalstellen k\xF6nnen mit Punkt oder Komma eingegeben werden."
      ),
      validatorNoSaveOnError: true,
      xs: 6,
      hidden: `!(${visible}) || data.${root}.enabled !== true || data.${root}.mode === 'below' || data.${root}.mode === 'percentage' || data.${root}.mode === 'absolute'`,
      ...visibilityDependencies
    };
  } else {
    fields[`${root}.booleanValue`] = {
      type: "select",
      label: t("Violation when value is \u2026", "Verletzung, wenn der Wert \u2026"),
      options: [
        { value: "true", label: "true" },
        { value: "false", label: "false" }
      ],
      newLine: true,
      xs: 8,
      hidden: `!(${visible}) || data.${root}.enabled !== true`,
      ...visibilityDependencies
    };
  }
  fields[`${root}.responseDelayMinutes`] = {
    type: "number",
    label: t("Response time in minutes (optional)", "Ansprechzeit in Minuten (optional)"),
    help: t(
      "Leave empty to activate the limit immediately; otherwise activate it only after this many minutes.",
      "Leer lassen, damit der Grenzwert sofort aktiv wird; andernfalls erst nach dieser Dauer aktivieren."
    ),
    min: 1,
    step: 1,
    xs: 12,
    hidden: `!(${visible}) || data.${root}.enabled !== true`,
    ...visibilityDependencies
  };
  return fields;
}
function editStatesDisabledRule(states) {
  const stateIds = JSON.stringify(states.map((state) => state.id));
  return `(() => { const ids = ${stateIds}; return !Array.isArray(data._validSourceIds) || ids.some(id => { const state = data[id]; if (!state || state._delete) return false; const name = String(state.name || '').trim().toLowerCase(); return !name || !data._validSourceIds.includes(String(state.sourceId || '').trim()) || ids.some(otherId => otherId !== id && !data[otherId]?._delete && String(data[otherId]?.name || '').trim().toLowerCase() === name); }); })()`;
}
function statesForm(states, functionTemplates, functionNames) {
  return {
    type: "tabs",
    items: Object.fromEntries(
      states.map((watched) => {
        const form = stateForm(functionTemplates, functionNames, states, watched.id);
        form.items[`${watched.id}._delete`] = {
          type: "checkbox",
          label: t("Delete this monitored state", "Diesen \xDCberwachungs-State l\xF6schen"),
          newLine: true,
          xs: 12
        };
        return [watched.id, { ...form, label: watched.name }];
      })
    )
  };
}
class DeviceMonitoring extends utils.Adapter {
  devices = [];
  functionTemplates = (0, import_evaluation.createDefaultFunctionTemplates)();
  nextDeviceNumber = 1;
  subscribed = /* @__PURE__ */ new Set();
  notificationLevelSubscriptions = /* @__PURE__ */ new Set();
  invalidSources = /* @__PURE__ */ new Set();
  sourceUnits = /* @__PURE__ */ new Map();
  sourceStates = /* @__PURE__ */ new Map();
  monitoringDataCache = /* @__PURE__ */ new Map();
  deviceInfoCache = /* @__PURE__ */ new Map();
  updateHistoryQueues = /* @__PURE__ */ new Map();
  lastSourceUpdates = /* @__PURE__ */ new Map();
  notificationStatuses = /* @__PURE__ */ new Map();
  notificationLastSent = /* @__PURE__ */ new Map();
  limitActivationStates = /* @__PURE__ */ new Map();
  limitActivationTimers = /* @__PURE__ */ new Map();
  bufferedNotificationEvents = [];
  messageWriteQueue = Promise.resolve();
  cardDetails = /* @__PURE__ */ new Map();
  cardDetailsQueues = /* @__PURE__ */ new Map();
  legacyRuntimeStatesRemoved = false;
  resetUpdateHistories = /* @__PURE__ */ new Set();
  displayLanguage = "en";
  invalidValueNotificationsEnabledByMigration = false;
  deviceManagement;
  sortRefreshTimer;
  staleCheckTimer;
  configurationBackupTimer;
  summaryReminderJob;
  notificationCollectionJobs = [];
  notificationCollectionEndTimer;
  notificationCollectionUntil = 0;
  notificationCollectionStartedAt = 0;
  notificationCollectionSummaryEnabledForActive = true;
  notificationCollectionStateWriteQueue = Promise.resolve();
  bulkSelectionSessions = /* @__PURE__ */ new Map();
  unloading = false;
  pendingEventOperations = /* @__PURE__ */ new Set();
  constructor(options = {}) {
    super({ ...options, name: "device-monitoring" });
    this.on("ready", () => this.trackEventOperation("startup", () => this.onReady()));
    this.on(
      "stateChange",
      (id, state) => this.trackEventOperation(`state change for ${id}`, () => this.onStateChange(id, state))
    );
    this.on(
      "objectChange",
      (id, object) => this.trackEventOperation(`object change for ${id}`, () => this.onObjectChange(id, object))
    );
    this.on(
      "message",
      (message) => this.trackEventOperation(`message ${message.command}`, () => this.onMessage(message))
    );
    this.on("unload", (callback) => {
      this.unloading = true;
      if (this.sortRefreshTimer) {
        this.clearInterval(this.sortRefreshTimer);
      }
      if (this.staleCheckTimer) {
        this.clearInterval(this.staleCheckTimer);
      }
      if (this.configurationBackupTimer) {
        this.clearTimeout(this.configurationBackupTimer);
      }
      if (this.summaryReminderJob) {
        this.summaryReminderJob.cancel();
        this.summaryReminderJob = void 0;
      }
      for (const job of this.notificationCollectionJobs) {
        job.cancel();
      }
      this.notificationCollectionJobs = [];
      if (this.notificationCollectionEndTimer) {
        this.clearTimeout(this.notificationCollectionEndTimer);
        this.notificationCollectionEndTimer = void 0;
      }
      for (const timer of this.limitActivationTimers.values()) {
        this.clearTimeout(timer);
      }
      this.limitActivationTimers.clear();
      const pendingOperations = [...this.pendingEventOperations];
      if (!pendingOperations.length) {
        callback();
        return;
      }
      let callbackCalled = false;
      const finish = () => {
        if (callbackCalled) {
          return;
        }
        callbackCalled = true;
        callback();
      };
      const timeout = this.setTimeout(finish, 5e3);
      void Promise.allSettled(pendingOperations).then(() => {
        this.clearTimeout(timeout);
        finish();
      });
    });
  }
  trackEventOperation(operation, task) {
    if (this.unloading) {
      return;
    }
    let promise;
    try {
      promise = task();
    } catch (error) {
      if (!this.unloading) {
        this.log.error(`${operation} failed: ${String(error)}`);
      }
      return;
    }
    this.pendingEventOperations.add(promise);
    void promise.catch((error) => {
      if (!this.unloading) {
        this.log.error(`${operation} failed: ${String(error)}`);
      }
    }).finally(() => this.pendingEventOperations.delete(promise));
  }
  async onReady() {
    var _a;
    if (this.unloading) {
      return;
    }
    const systemConfig = await this.getForeignObjectAsync("system.config");
    const configuredLanguage = (_a = systemConfig == null ? void 0 : systemConfig.common) == null ? void 0 : _a.language;
    this.displayLanguage = isSupportedLanguage(configuredLanguage) ? configuredLanguage : "en";
    await this.migrateNotificationTemplateDefaults();
    this.deviceManagement = new DeviceMonitoringManagement(this);
    const legacyDevices = this.normalizeDevices(this.config.devices);
    this.devices = legacyDevices.length ? legacyDevices : await this.loadDevicesFromObjects();
    if (!legacyDevices.length && !this.devices.length) {
      if (await this.restoreDeviceConfigurationBackup(false)) {
        this.log.info("Restored the device configuration from the instance backup");
      }
    }
    await this.ensureState("info.deviceInfo", t("Device information", "Ger\xE4teinformationen"), "string", "json");
    await this.ensureState(
      "info.message",
      t("Notification message", "Benachrichtigungsnachricht"),
      "string",
      "json"
    );
    await this.ensureState(
      "info.notificationCollection",
      t("Notification quiet period state", "Status der Benachrichtigungspause"),
      "string",
      "json",
      void 0,
      true
    );
    await this.clearLegacyMessageState();
    await this.rebuildObjects();
    await this.restoreNotificationCollection();
    if (legacyDevices.length) {
      await this.removeLegacyDeviceConfig();
    }
    await this.refreshSubscriptions();
    this.scheduleNotificationCollection();
    await this.restoreMissedNotificationCollection();
    await this.updateAll();
    await this.setState("info.connection", true, true);
    this.sortRefreshTimer = this.setInterval(() => {
      this.trackEventOperation(
        "refreshing device manager cards",
        () => {
          var _a2;
          return ((_a2 = this.deviceManagement) == null ? void 0 : _a2.refreshCards()) || Promise.resolve();
        }
      );
    }, 1e4);
    this.staleCheckTimer = this.setInterval(() => {
      this.trackEventOperation("updating monitoring data", () => this.updateAll());
    }, 6e4);
    this.scheduleSummaryReminder();
    this.scheduleConfigurationBackup();
  }
  async clearLegacyMessageState() {
    const state = await this.getStateAsync("info.message");
    if (typeof (state == null ? void 0 : state.val) !== "string") {
      return;
    }
    try {
      const parsed = JSON.parse(state.val);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed) && !("messages" in parsed)) {
        return;
      }
    } catch {
    }
    await this.setStateChangedAsync("info.message", { val: "{}", ack: true });
  }
  async migrateNotificationTemplateDefaults() {
    const instanceId = `system.adapter.${this.namespace}`;
    const instanceObject = await this.getForeignObjectAsync(instanceId);
    if (!instanceObject) {
      return;
    }
    const native = { ...instanceObject.native };
    const configKeys = {
      warning: { message: "warningMessageTemplate", title: "warningTitleTemplate" },
      alarm: { message: "alarmMessageTemplate", title: "alarmTitleTemplate" },
      timeout: { message: "timeoutMessageTemplate", title: "timeoutTitleTemplate" },
      invalidSource: { message: "invalidSourceMessageTemplate", title: "invalidSourceTitleTemplate" },
      invalidValue: { message: "invalidValueMessageTemplate", title: "invalidValueTitleTemplate" },
      recovered: { message: "recoveredMessageTemplate", title: "recoveredTitleTemplate" },
      timeoutRecovered: {
        message: "timeoutRecoveredMessageTemplate",
        title: "timeoutRecoveredTitleTemplate"
      },
      invalidRecovered: {
        message: "invalidRecoveredMessageTemplate",
        title: "invalidRecoveredTitleTemplate"
      }
    };
    let changed = false;
    const configuredEnabledNotifications = native.enabledNotifications;
    const legacyDefaultEnabledNotifications = [
      "deviceWarning",
      "deviceAlarm",
      "deviceTimeout",
      "invalidSource",
      "deviceRecovered"
    ];
    if (Array.isArray(configuredEnabledNotifications) && legacyDefaultEnabledNotifications.every((category) => configuredEnabledNotifications.includes(category)) && !configuredEnabledNotifications.includes("invalidValue")) {
      const migratedEnabledNotifications = [
        ...configuredEnabledNotifications,
        "invalidValue"
      ];
      native.enabledNotifications = migratedEnabledNotifications;
      this.invalidValueNotificationsEnabledByMigration = true;
      changed = true;
    }
    for (const type of Object.keys(configKeys)) {
      const { message, title } = configKeys[type];
      const configuredMessage = native[message];
      if (isBuiltInTemplateValue(
        configuredMessage,
        DEFAULT_MESSAGE_TEMPLATES[type],
        LEGACY_DEFAULT_MESSAGE_TEMPLATES[type]
      )) {
        const localizedDefault = translatedText(DEFAULT_MESSAGE_TEMPLATES[type], this.displayLanguage);
        if (configuredMessage !== localizedDefault) {
          native[message] = localizedDefault;
          changed = true;
        }
      }
      const configuredTitle = native[title];
      if (isBuiltInTemplateValue(
        configuredTitle,
        DEFAULT_NOTIFICATION_TITLE_TEMPLATES[type],
        LEGACY_DEFAULT_NOTIFICATION_TITLE_TEMPLATES[type]
      )) {
        const localizedDefault = translatedText(
          DEFAULT_NOTIFICATION_TITLE_TEMPLATES[type],
          this.displayLanguage
        );
        if (configuredTitle !== localizedDefault) {
          native[title] = localizedDefault;
          changed = true;
        }
      }
    }
    if (Array.isArray(native.notificationCollectionPeriods)) {
      const usedPeriodNames = /* @__PURE__ */ new Set();
      let periodsChanged = false;
      native.notificationCollectionPeriods = native.notificationCollectionPeriods.map((period) => {
        if (!period || typeof period !== "object" || Array.isArray(period)) {
          return period;
        }
        const configuredName = translatedText(period.name, this.displayLanguage);
        const isDefaultName = isBuiltInTemplateValue(period.name, DEFAULT_NOTIFICATION_COLLECTION_PERIOD_NAME, [
          "Quiet period",
          "Benachrichtigungspause",
          "Quiet period 1",
          "Benachrichtigungspause 1"
        ]);
        const baseName = configuredName || translatedText(DEFAULT_NOTIFICATION_COLLECTION_PERIOD_NAME, this.displayLanguage);
        let resolvedName = baseName;
        let suffix = 2;
        while (usedPeriodNames.has(resolvedName.toLowerCase())) {
          resolvedName = `${baseName} (${suffix++})`;
        }
        usedPeriodNames.add(resolvedName.toLowerCase());
        const nextPeriod = { ...period };
        if (isDefaultName) {
          if (period.name !== resolvedName) {
            nextPeriod.name = resolvedName;
            periodsChanged = true;
          }
        } else if (resolvedName !== baseName && period.name !== resolvedName) {
          nextPeriod.name = resolvedName;
          periodsChanged = true;
        }
        return nextPeriod;
      });
      if (periodsChanged) {
        changed = true;
      }
    } else {
      const legacyCron = typeof native.notificationCollectionCron === "string" ? native.notificationCollectionCron.trim() : "";
      const legacyDuration = Number(native.notificationCollectionDurationMinutes);
      if (legacyCron && Number.isFinite(legacyDuration) && legacyDuration > 0) {
        native.notificationCollectionPeriods = [
          {
            cron: legacyCron,
            durationMinutes: legacyDuration,
            summaryEnabled: native.notificationCollectionSummaryEnabled !== false
          }
        ];
        changed = true;
      }
    }
    if (changed) {
      await this.setForeignObjectAsync(instanceId, { ...instanceObject, native });
    }
  }
  async onMessage(message) {
    var _a;
    if (this.unloading) {
      return;
    }
    if (message.command === "bulkStateSelection") {
      try {
        const request = typeof message.message === "string" ? JSON.parse(message.message) : message.message || {};
        const token = typeof request.token === "string" ? request.token : "";
        const action = request.action === "none" ? "none" : "all";
        const result = this.applyBulkSelection(token, action, request.form);
        this.sendTo(message.from, message.command, result, message.callback);
      } catch (error) {
        this.sendTo(message.from, message.command, { error: String(error) }, message.callback);
      }
      return;
    }
    if (message.command === "backupDeviceConfiguration") {
      try {
        const updated = await this.backupDeviceConfiguration();
        this.sendTo(
          message.from,
          message.command,
          { result: updated ? "backupUpdated" : "backupCurrent" },
          message.callback
        );
      } catch (error) {
        this.sendTo(message.from, message.command, { error: String(error) }, message.callback);
      }
      return;
    }
    if (message.command === "restoreDeviceConfiguration") {
      try {
        const restored = await this.restoreDeviceConfigurationBackup(true);
        this.sendTo(
          message.from,
          message.command,
          { result: restored ? "backupRestored" : "backupMissing" },
          message.callback
        );
      } catch (error) {
        this.sendTo(message.from, message.command, { error: String(error) }, message.callback);
      }
      return;
    }
    if (!((_a = message.command) == null ? void 0 : _a.startsWith("dm:"))) {
      this.log.debug(`Unhandled command: ${message.command}`);
    }
  }
  async onStateChange(id, state) {
    if (this.unloading) {
      return;
    }
    if (!state) {
      return;
    }
    this.sourceStates.set(id, state);
    const notificationLevelStateId = this.getNotificationLevelStateRelativeId(id);
    if (notificationLevelStateId) {
      if (state.ack === false && isNotificationLevelValue(state.val)) {
        await this.setStateAsync(notificationLevelStateId, { val: state.val, ack: true });
      }
      return;
    }
    const affectedDevices = /* @__PURE__ */ new Set();
    for (const device of this.devices) {
      for (const watched of device.states) {
        if (watched.sourceId === id) {
          await this.updateValue(device, watched, state);
          affectedDevices.add(device.id);
        }
      }
    }
    for (const deviceId of affectedDevices) {
      const device = this.devices.find((entry) => entry.id === deviceId);
      if (device) {
        await this.updateDeviceSummary(device);
      }
    }
    if (affectedDevices.size) {
      await this.updateDeviceInfo(affectedDevices);
    }
  }
  getNotificationLevelStateRelativeId(id) {
    const namespacePrefix = `${this.namespace}.`;
    const relativeId = id.startsWith(namespacePrefix) ? id.slice(namespacePrefix.length) : id;
    for (const device of this.devices) {
      for (const watched of device.states) {
        const prefix = `devices.${device.id}.${watched.id}.level.`;
        if (!relativeId.startsWith(prefix)) {
          continue;
        }
        const levelId = relativeId.slice(prefix.length);
        if (Object.prototype.hasOwnProperty.call(NOTIFICATION_LEVEL_STATE_NAMES, levelId)) {
          return relativeId;
        }
      }
    }
    return void 0;
  }
  async onObjectChange(id, object) {
    var _a, _b;
    if (this.unloading) {
      return;
    }
    if (!this.subscribed.has(id)) {
      return;
    }
    if (object) {
      this.invalidSources.delete(id);
      this.sourceUnits.set(
        id,
        object.type === "state" && typeof ((_a = object.common) == null ? void 0 : _a.unit) === "string" ? object.common.unit : ""
      );
    } else {
      this.invalidSources.add(id);
      this.sourceUnits.delete(id);
    }
    const affectedDevices = /* @__PURE__ */ new Set();
    for (const device of this.devices) {
      for (const watched of device.states) {
        if (watched.sourceId === id) {
          const sourceType = await this.getSourceType(id);
          await this.ensureState(
            `devices.${device.id}.${watched.id}.value`,
            t("Current value", "Aktueller Wert"),
            sourceType,
            sourceType === "boolean" ? "sensor" : "value",
            await this.getSourceUnit(id)
          );
          const state = await this.getForeignStateAsync(id);
          this.sourceStates.set(id, state || null);
          await this.updateValue(device, watched, state);
          affectedDevices.add(device.id);
        }
      }
    }
    for (const deviceId of affectedDevices) {
      const device = this.devices.find((entry) => entry.id === deviceId);
      if (device) {
        await this.updateDeviceSummary(device);
      }
    }
    if (affectedDevices.size) {
      await this.updateDeviceInfo(affectedDevices);
      await ((_b = this.deviceManagement) == null ? void 0 : _b.refreshCards());
    }
  }
  getFunctionTemplates() {
    return JSON.parse(JSON.stringify(this.functionTemplates));
  }
  localize(en, de) {
    return this.displayLanguage === "de" ? de : en;
  }
  getFunctionNames() {
    return [...new Set(this.devices.flatMap((device) => device.states.map((state) => state.function)).filter(Boolean))];
  }
  getDeviceConfigurations() {
    return this.devices.map((device) => ({
      ...device,
      states: device.states.map((state) => ({
        ...state,
        warning: { ...state.warning },
        alarm: { ...state.alarm },
        staleWarning: { ...state.staleWarning }
      }))
    }));
  }
  getDeviceOptions() {
    return this.devices.map((device) => ({ id: device.id, name: device.name }));
  }
  createBulkSelectionSession(data) {
    const token = `bulk_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    this.bulkSelectionSessions.set(token, JSON.parse(JSON.stringify(data)));
    this.setTimeout(() => this.bulkSelectionSessions.delete(token), 10 * 60 * 1e3);
    return token;
  }
  removeBulkSelectionSession(token) {
    this.bulkSelectionSessions.delete(token);
  }
  applyBulkSelection(token, action, form) {
    const session = this.bulkSelectionSessions.get(token);
    if (!session) {
      throw new Error("The bulk selection session has expired");
    }
    const current = form && typeof form === "object" ? JSON.parse(JSON.stringify(form)) : session;
    current.states = Array.isArray(current.states) ? current.states.map((row) => ({ ...row, selected: action === "all" })) : [];
    this.bulkSelectionSessions.set(token, current);
    return { native: current };
  }
  async getStateCandidates() {
    const [stateObjects, channelObjects, deviceObjects] = await Promise.all([
      this.getForeignObjectsAsync("*", "state"),
      this.getForeignObjectsAsync("*", "channel"),
      this.getForeignObjectsAsync("*", "device")
    ]);
    const objects = {
      ...deviceObjects,
      ...channelObjects,
      ...stateObjects
    };
    const monitoredSources = (0, import_state_suggestions.monitoredSourceSuggestions)(this.devices, objects);
    return Object.entries(objects).filter(([, object]) => {
      var _a;
      return object.type === "state" && !!supportedSourceType((_a = object.common) == null ? void 0 : _a.type);
    }).map(([id, object]) => {
      var _a, _b, _c, _d;
      const fallback = id.split(".").pop() || id;
      return {
        id,
        name: (0, import_state_suggestions.suggestStateName)(id, (_b = (_a = object.common) == null ? void 0 : _a.name) != null ? _b : fallback, monitoredSources),
        type: supportedSourceType((_c = object.common) == null ? void 0 : _c.type) || "",
        role: typeof ((_d = object.common) == null ? void 0 : _d.role) === "string" ? object.common.role : "",
        alreadyAdded: monitoredSources.some((source) => source.sourceId === id),
        suggestedTargetDevice: (0, import_state_suggestions.suggestTargetDevice)(id, objects, monitoredSources, this.devices)
      };
    }).sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
  }
  getDeviceConfiguration(deviceId) {
    return this.devices.find((device) => device.id === deviceId);
  }
  async getDevicesWithStatus() {
    const rank = {
      invalid: 0,
      invalidValue: 1,
      timeout: 2,
      alarm: 3,
      warning: 4,
      unknown: 5,
      ok: 6
    };
    const result = await Promise.all(
      this.devices.map(async (device) => ({ device, status: await this.getDeviceStatus(device) }))
    );
    return result.sort((a, b) => rank[a.status] - rank[b.status] || a.device.name.localeCompare(b.device.name));
  }
  async addDevice(name) {
    const used = new Set(this.devices.map((device) => device.id));
    let id;
    do {
      id = `device_${String(this.nextDeviceNumber++).padStart(3, "0")}`;
    } while (used.has(id));
    await this.saveDevices([...this.devices, { id, name: name.trim(), states: [] }]);
    return id;
  }
  async renameDevice(id, name) {
    await this.saveDevices(this.devices.map((d) => d.id === id ? { ...d, name: name.trim() } : d));
  }
  async removeDevice(id) {
    await this.saveDevices(this.devices.filter((d) => d.id !== id));
  }
  async addWatchedState(deviceId, data) {
    const device = this.devices.find((d) => d.id === deviceId);
    if (!device) {
      return;
    }
    const previousDevices = structuredClone(this.devices);
    const usedIds = /* @__PURE__ */ new Set([DEVICE_CARD_DETAILS_ID, ...device.states.map((s) => s.id)]);
    const id = uniqueId(safeId(String(data.name), "state"), usedIds);
    this.saveFunctionTemplate(data);
    await this.saveDevices(
      this.devices.map(
        (d) => d.id === deviceId ? { ...d, states: [...d.states, this.normalizeState(data, id)] } : d
      ),
      false,
      previousDevices
    );
  }
  async addWatchedStates(deviceId, entries) {
    const device = this.devices.find((d) => d.id === deviceId);
    if (!device || !entries.length) {
      return;
    }
    const previousDevices = structuredClone(this.devices);
    const usedIds = /* @__PURE__ */ new Set([DEVICE_CARD_DETAILS_ID, ...device.states.map((state) => state.id)]);
    const states = entries.map((entry) => {
      const id = uniqueId(safeId(String(entry.name), "state"), usedIds);
      usedIds.add(id);
      this.saveFunctionTemplate(entry);
      return this.normalizeState(entry, id);
    });
    await this.saveDevices(
      this.devices.map(
        (current) => current.id === deviceId ? { ...current, states: [...current.states, ...states] } : current
      ),
      false,
      previousDevices
    );
  }
  async updateWatchedState(deviceId, stateId, data) {
    const previousDevices = structuredClone(this.devices);
    this.saveFunctionTemplate(data);
    await this.saveDevices(
      this.devices.map(
        (d) => d.id === deviceId ? {
          ...d,
          states: d.states.map(
            (state) => state.id === stateId ? this.normalizeState(data, stateId) : state
          )
        } : d
      ),
      true,
      previousDevices
    );
  }
  async replaceWatchedStates(deviceId, data) {
    const device = this.devices.find((entry) => entry.id === deviceId);
    if (!device) {
      return;
    }
    const previousDevices = structuredClone(this.devices);
    for (const watched of device.states) {
      this.saveFunctionTemplate(data[watched.id]);
    }
    const states = device.states.filter((watched) => {
      var _a;
      return !((_a = data[watched.id]) == null ? void 0 : _a._delete);
    }).map((watched) => {
      const submitted = data[watched.id];
      return this.normalizeState(
        {
          ...watched,
          ...submitted && typeof submitted === "object" ? submitted : {},
          name: watched.name
        },
        watched.id
      );
    });
    await this.saveDevices(
      this.devices.map((entry) => entry.id === deviceId ? { ...entry, states } : entry),
      false,
      previousDevices
    );
  }
  async removeWatchedState(deviceId, stateId) {
    await this.saveDevices(
      this.devices.map((d) => d.id === deviceId ? { ...d, states: d.states.filter((s) => s.id !== stateId) } : d)
    );
  }
  normalizeState(data, id) {
    var _a, _b;
    const limit = (input, fallback) => {
      const responseDelayMinutes = (0, import_evaluation.parseFiniteNumber)(input == null ? void 0 : input.responseDelayMinutes);
      const positiveChangeEnabled = (input == null ? void 0 : input.positiveChangeEnabled) === true;
      const negativeChangeEnabled = (input == null ? void 0 : input.negativeChangeEnabled) === true;
      return {
        enabled: (input == null ? void 0 : input.enabled) === true,
        mode: ["below", "above", "outside", "inside", "percentage", "absolute"].includes(input == null ? void 0 : input.mode) ? input.mode : fallback,
        booleanValue: (input == null ? void 0 : input.booleanValue) === false || (input == null ? void 0 : input.booleanValue) === "false" ? false : true,
        min: (0, import_evaluation.parseFiniteNumber)(input == null ? void 0 : input.min),
        max: (0, import_evaluation.parseFiniteNumber)(input == null ? void 0 : input.max),
        positiveChangeEnabled: positiveChangeEnabled || !negativeChangeEnabled,
        negativeChangeEnabled,
        positiveChangePercent: (0, import_evaluation.parsePercentage)(input == null ? void 0 : input.positiveChangePercent),
        negativeChangePercent: (0, import_evaluation.parsePercentage)(input == null ? void 0 : input.negativeChangePercent),
        positiveChangeValue: (0, import_evaluation.parseAbsoluteChange)(input == null ? void 0 : input.positiveChangeValue),
        negativeChangeValue: (0, import_evaluation.parseAbsoluteChange)(input == null ? void 0 : input.negativeChangeValue),
        responseDelayMinutes: responseDelayMinutes !== void 0 && responseDelayMinutes > 0 ? responseDelayMinutes : void 0
      };
    };
    const staleWarningMinutes = (0, import_evaluation.parseFiniteNumber)((_a = data.staleWarning) == null ? void 0 : _a.minutes);
    return {
      id,
      name: String(data.name || id).trim(),
      sourceId: String(data.sourceId || "").trim(),
      remark: String(data.remark || "").trim(),
      function: (0, import_evaluation.migrateStandardFunctionName)(String(data.function || "").trim()),
      warning: limit(data.warning, "outside"),
      alarm: limit(data.alarm, "outside"),
      staleWarning: {
        enabled: ((_b = data.staleWarning) == null ? void 0 : _b.enabled) === true,
        minutes: staleWarningMinutes !== void 0 && staleWarningMinutes > 0 ? staleWarningMinutes : 60
      }
    };
  }
  saveFunctionTemplate(data) {
    const functionName = (0, import_evaluation.migrateStandardFunctionName)(String((data == null ? void 0 : data.function) || "").trim());
    if (!functionName) {
      return;
    }
    let template = this.functionTemplates[functionName];
    if ((data == null ? void 0 : data._saveAsTemplate) === true) {
      template = (0, import_evaluation.createFunctionTemplate)(this.normalizeState(data, "template"));
      this.functionTemplates[functionName] = template;
    }
    if ((data == null ? void 0 : data._applyFunctionTemplate) === true && template) {
      for (const device of this.devices) {
        for (const watched of device.states) {
          if (watched.function === functionName) {
            Object.assign(watched, (0, import_evaluation.applyFunctionTemplate)(watched, template));
          }
        }
      }
    }
  }
  normalizeDevices(value) {
    if (!Array.isArray(value)) {
      return [];
    }
    const used = /* @__PURE__ */ new Set();
    return value.filter((item) => item && typeof item === "object").map((item, i) => {
      const configuredId = String(item.id || "");
      const match = /^device_(\d+)$/.exec(configuredId);
      let number = match && Number(match[1]) > 0 ? Number(match[1]) : this.nextDeviceNumber;
      let id = `device_${String(number).padStart(3, "0")}`;
      while (used.has(id)) {
        number = this.nextDeviceNumber;
        id = `device_${String(number).padStart(3, "0")}`;
        this.nextDeviceNumber++;
      }
      used.add(id);
      this.nextDeviceNumber = Math.max(this.nextDeviceNumber, number + 1);
      return {
        id,
        name: String(item.name || `Device ${i + 1}`),
        states: Array.isArray(item.states) ? item.states.map(
          (s, j) => this.normalizeState(s, safeId(String(s.id || s.name || ""), `state_${j + 1}`))
        ) : []
      };
    });
  }
  configurationRequiresFullObjectRebuild(previousDevices, nextDevices) {
    const previousById = new Map(previousDevices.map((device) => [device.id, device]));
    for (const device of nextDevices) {
      const previous = previousById.get(device.id);
      if (!previous) {
        return true;
      }
      const previousStates = new Map(previous.states.map((state) => [state.id, state]));
      for (const state of device.states) {
        const previousState = previousStates.get(state.id);
        if (!previousState || state.sourceId !== previousState.sourceId) {
          return true;
        }
      }
    }
    return false;
  }
  async synchronizeChangedObjects(previousDevices, nextDevices) {
    const previousById = new Map(previousDevices.map((device) => [device.id, device]));
    const nextById = new Map(nextDevices.map((device) => [device.id, device]));
    for (const previous of previousDevices) {
      if (!nextById.has(previous.id)) {
        await this.delObjectAsync(`devices.${previous.id}`, { recursive: true });
      }
    }
    for (const device of nextDevices) {
      const previous = previousById.get(device.id);
      if (!previous) {
        continue;
      }
      if (previous.name !== device.name) {
        await this.setObjectAsync(`devices.${device.id}`, {
          type: "device",
          common: { name: device.name },
          native: {}
        });
      }
      const previousStates = new Map(previous.states.map((state) => [state.id, state]));
      const nextStates = new Map(device.states.map((state) => [state.id, state]));
      for (const previousState of previous.states) {
        if (!nextStates.has(previousState.id)) {
          await this.delObjectAsync(`devices.${device.id}.${previousState.id}`, { recursive: true });
        }
      }
      for (const state of device.states) {
        const previousState = previousStates.get(state.id);
        if (previousState && (previousState.name !== state.name || previousState.function !== state.function)) {
          await this.setObjectAsync(`devices.${device.id}.${state.id}`, {
            type: "channel",
            common: { name: state.name },
            native: { sourceId: state.sourceId, function: state.function }
          });
        }
      }
    }
  }
  async saveDevices(devices, refreshCards = true, previousDevices = this.devices) {
    var _a;
    this.devices = devices;
    const activeLimitKeys = new Set(
      devices.flatMap((device) => device.states.map((watched) => `${device.id}.${watched.id}`))
    );
    for (const [key, timer] of this.limitActivationTimers) {
      if (!activeLimitKeys.has(key)) {
        this.clearTimeout(timer);
        this.limitActivationTimers.delete(key);
      }
    }
    for (const key of this.limitActivationStates.keys()) {
      if (!activeLimitKeys.has(key)) {
        this.limitActivationStates.delete(key);
      }
    }
    for (const key of this.lastSourceUpdates.keys()) {
      if (!activeLimitKeys.has(key)) {
        this.lastSourceUpdates.delete(key);
      }
    }
    for (const key of this.monitoringDataCache.keys()) {
      if (!activeLimitKeys.has(key)) {
        this.monitoringDataCache.delete(key);
      }
    }
    const activeCardDetails = new Set(
      devices.flatMap((device) => device.states.map((watched) => `${device.id}.${watched.id}`))
    );
    for (const key of this.cardDetails.keys()) {
      if (!activeCardDetails.has(key)) {
        this.cardDetails.delete(key);
      }
    }
    if (this.configurationRequiresFullObjectRebuild(previousDevices, devices)) {
      await this.rebuildObjects();
    } else {
      await this.persistConfiguration();
      await this.synchronizeChangedObjects(previousDevices, devices);
    }
    await this.removeLegacyDeviceConfig();
    await this.refreshSubscriptions();
    const previousById = new Map(previousDevices.map((device) => [device.id, device]));
    const affectedDeviceIds = /* @__PURE__ */ new Set();
    const affectedStateKeys = /* @__PURE__ */ new Set();
    for (const device of devices) {
      const previous = previousById.get(device.id);
      if (!previous) {
        affectedDeviceIds.add(device.id);
        for (const state of device.states) {
          affectedStateKeys.add(`${device.id}.${state.id}`);
        }
        continue;
      }
      if (previous.name !== device.name) {
        affectedDeviceIds.add(device.id);
      }
      const previousStates = new Map(previous.states.map((state) => [state.id, state]));
      for (const state of device.states) {
        const previousState = previousStates.get(state.id);
        if (!previousState || JSON.stringify(previousState) !== JSON.stringify(state)) {
          affectedDeviceIds.add(device.id);
          affectedStateKeys.add(`${device.id}.${state.id}`);
        }
      }
    }
    for (const previous of previousDevices) {
      if (!devices.some((device) => device.id === previous.id)) {
        affectedDeviceIds.add(previous.id);
        for (const state of previous.states) {
          affectedStateKeys.add(`${previous.id}.${state.id}`);
        }
      }
    }
    await this.updateAll(affectedDeviceIds, affectedStateKeys);
    if (refreshCards) {
      await ((_a = this.deviceManagement) == null ? void 0 : _a.refreshCards());
    }
    this.scheduleConfigurationBackup();
  }
  scheduleConfigurationBackup() {
    var _a;
    if (this.configurationBackupTimer) {
      this.clearTimeout(this.configurationBackupTimer);
      this.configurationBackupTimer = void 0;
    }
    const minutes = Number((_a = this.config.configurationBackupDelayMinutes) != null ? _a : 60);
    if (!Number.isFinite(minutes) || minutes <= 0) {
      return;
    }
    this.configurationBackupTimer = this.setTimeout(
      () => {
        this.configurationBackupTimer = void 0;
        void this.backupDeviceConfiguration().catch(
          (error) => this.log.error(`Could not back up device configuration: ${String(error)}`)
        );
      },
      Math.min(minutes, 35791) * 6e4
    );
  }
  async backupDeviceConfiguration() {
    const devicesFolder = await this.getObjectAsync("devices");
    if (!(devicesFolder == null ? void 0 : devicesFolder.native)) {
      throw new Error("The devices folder does not exist");
    }
    const instanceId = `system.adapter.${this.namespace}`;
    const instanceObject = await this.getForeignObjectAsync(instanceId);
    if (!instanceObject) {
      throw new Error(`The instance object ${instanceId} does not exist`);
    }
    if (!(0, import_configuration_backup.configurationBackupNeedsUpdate)(devicesFolder.native, instanceObject.native.deviceConfigurationBackup)) {
      return false;
    }
    instanceObject.native.deviceConfigurationBackup = structuredClone(devicesFolder.native);
    await this.setForeignObjectAsync(instanceId, instanceObject);
    this.log.info("Updated the device configuration backup in the instance object");
    return true;
  }
  async restoreDeviceConfigurationBackup(rebuild) {
    var _a;
    const instanceId = `system.adapter.${this.namespace}`;
    const instanceObject = await this.getForeignObjectAsync(instanceId);
    const backup = instanceObject == null ? void 0 : instanceObject.native.deviceConfigurationBackup;
    if (!backup || typeof backup !== "object" || Array.isArray(backup)) {
      return false;
    }
    this.nextDeviceNumber = typeof backup.nextDeviceNumber === "number" && backup.nextDeviceNumber > 0 ? Math.floor(backup.nextDeviceNumber) : 1;
    const devices = this.normalizeDevices(backup.devices);
    if (!devices.length) {
      return false;
    }
    this.functionTemplates = {
      ...(0, import_evaluation.createDefaultFunctionTemplates)(),
      ...(0, import_evaluation.migrateStandardFunctionTemplates)(this.normalizeFunctionTemplates(backup.functionTemplates))
    };
    this.devices = devices;
    if (rebuild) {
      await this.rebuildObjects();
      await this.refreshSubscriptions();
      await this.updateAll();
      await ((_a = this.deviceManagement) == null ? void 0 : _a.refreshCards());
      this.scheduleConfigurationBackup();
    }
    return true;
  }
  async rebuildObjects() {
    var _a;
    await this.persistConfiguration();
    const expected = /* @__PURE__ */ new Set();
    for (const device of this.devices) {
      expected.add(device.id);
      expected.add(`${device.id}.color`);
      expected.add(`${device.id}.icon`);
      expected.add(`${device.id}.${DEVICE_CARD_DETAILS_ID}`);
      await this.setObjectAsync(`devices.${device.id}`, {
        type: "device",
        common: { name: device.name },
        native: {}
      });
      await this.ensureState(`devices.${device.id}.color`, t("Card color", "Kachelfarbe"), "string", "text");
      await this.ensureState(`devices.${device.id}.icon`, t("Card icon", "Kachelsymbol"), "string", "text");
      await this.setObjectAsync(`devices.${device.id}.${DEVICE_CARD_DETAILS_ID}`, {
        type: "channel",
        common: { name: t("Device Manager data", "Device-Manager-Daten"), expert: true },
        native: {}
      });
      await this.ensureState(
        `devices.${device.id}.${DEVICE_CARD_DETAILS_ID}.details`,
        t("Device card details", "Kacheldetails"),
        "string",
        "html",
        void 0,
        true
      );
      for (const watched of device.states) {
        expected.add(`${device.id}.${watched.id}`);
        const base = `devices.${device.id}.${watched.id}`;
        const existingChannel = await this.getObjectAsync(base);
        if ((existingChannel == null ? void 0 : existingChannel.type) === "channel" && typeof ((_a = existingChannel.native) == null ? void 0 : _a.sourceId) === "string" && existingChannel.native.sourceId !== watched.sourceId) {
          this.resetUpdateHistories.add(base);
        }
        await this.setObjectAsync(base, {
          type: "channel",
          common: { name: watched.name },
          native: { sourceId: watched.sourceId, function: watched.function }
        });
        const unit = await this.getSourceUnit(watched.sourceId);
        const sourceType = await this.getSourceType(watched.sourceId);
        await this.ensureState(
          `${base}.value`,
          t("Current value", "Aktueller Wert"),
          sourceType,
          sourceType === "boolean" ? "sensor" : "value",
          unit
        );
        await this.ensureState(`${base}.status`, t("Status", "Status"), "string", "text");
        await this.ensureState(`${base}.warning`, t("Warning", "Warnung"), "boolean", "indicator");
        await this.ensureState(`${base}.alarm`, t("Alarm", "Alarm"), "boolean", "indicator.alarm");
        await this.ensureState(
          `${base}.updateTimeout`,
          t("Update timeout", "Aktualisierungs-Timeout"),
          "boolean",
          "indicator.maintenance"
        );
        await this.ensureState(`${base}.sourceId`, t("Source state", "Quell-State"), "string", "text");
        await this.ensureState(`${base}.remark`, t("Remark", "Bemerkung"), "string", "text");
        await this.setObjectAsync(`${base}.level`, {
          type: "channel",
          common: { name: t("Notification levels", "Meldungs-Level") },
          native: {}
        });
        for (const [levelId, levelName] of Object.entries(NOTIFICATION_LEVEL_STATE_NAMES)) {
          await this.ensureNotificationLevelState(`${base}.level.${levelId}`, levelName);
        }
        await this.setObjectAsync(`${base}.data`, {
          type: "channel",
          common: { name: t("Monitoring data", "\xDCberwachungsdaten"), expert: true },
          native: {}
        });
        await this.ensureState(
          `${base}.data.lastUpdate`,
          t("Last update", "Letzte Aktualisierung"),
          "number",
          "value.time",
          void 0,
          true
        );
        await this.ensureState(
          `${base}.data.previousUpdate`,
          t("Previous update", "Vorherige Aktualisierung"),
          "number",
          "value.time",
          void 0,
          true
        );
        await this.ensureState(
          `${base}.data.updateInterval`,
          t("Update interval", "Aktualisierungsintervall"),
          "number",
          "value.interval",
          "ms",
          true
        );
        await this.ensureState(
          `${base}.data.averageUpdateInterval`,
          t("Average update interval", "Durchschnittliches Aktualisierungsintervall"),
          "number",
          "value.interval",
          "ms",
          true
        );
        await this.ensureState(
          `${base}.data.averageValue`,
          t("Average value", "Durchschnittlicher Wert"),
          "number",
          "value",
          unit,
          true
        );
        await this.ensureState(
          `${base}.data.updateHistory`,
          t("Last update timestamps", "Letzte Aktualisierungszeitstempel"),
          "string",
          "json",
          void 0,
          true
        );
        await this.ensureState(
          `${base}.data.valueHistory`,
          t("Last numeric values", "Letzte numerische Werte"),
          "string",
          "json",
          void 0,
          true
        );
        await this.ensureState(
          `${base}.data.limitViolation`,
          t("Limit response state", "Status der Grenzwert-Ansprechzeit"),
          "string",
          "json",
          void 0,
          true
        );
        await this.ensureState(
          `${base}.data.details`,
          t("Monitoring details", "\xDCberwachungsdetails"),
          "string",
          "html",
          void 0,
          true
        );
      }
    }
    const objects = await this.getAdapterObjectsAsync();
    for (const id of Object.keys(objects)) {
      const fullId = id.startsWith(`${this.namespace}.`) ? id : `${this.namespace}.${id}`;
      if (!fullId.startsWith(`${this.namespace}.devices.`)) {
        continue;
      }
      const relative = fullId.slice(`${this.namespace}.devices.`.length);
      if (!relative) {
        continue;
      }
      const parts = relative.split(".");
      const key = parts.length === 1 ? parts[0] : `${parts[0]}.${parts[1]}`;
      if (!expected.has(key)) {
        await this.delObjectAsync(`devices.${key}`, { recursive: true });
      }
    }
  }
  async persistConfiguration() {
    await this.setObjectAsync("devices", {
      type: "folder",
      common: { name: t("Devices", "Ger\xE4te") },
      native: {
        devices: this.devices,
        nextDeviceNumber: this.nextDeviceNumber,
        functionTemplates: this.functionTemplates
      }
    });
  }
  async loadDevicesFromObjects() {
    var _a, _b, _c;
    const folder = await this.getObjectAsync("devices");
    if (typeof ((_a = folder == null ? void 0 : folder.native) == null ? void 0 : _a.nextDeviceNumber) === "number" && folder.native.nextDeviceNumber > 0) {
      this.nextDeviceNumber = Math.floor(folder.native.nextDeviceNumber);
    }
    this.functionTemplates = {
      ...(0, import_evaluation.createDefaultFunctionTemplates)(),
      ...(0, import_evaluation.migrateStandardFunctionTemplates)(this.normalizeFunctionTemplates((_b = folder == null ? void 0 : folder.native) == null ? void 0 : _b.functionTemplates))
    };
    return this.normalizeDevices((_c = folder == null ? void 0 : folder.native) == null ? void 0 : _c.devices);
  }
  normalizeFunctionTemplates(value) {
    var _a, _b;
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return {};
    }
    const templates = {};
    for (const [name, template] of Object.entries(value)) {
      const functionName = name.trim();
      if (!functionName || !template || typeof template !== "object") {
        continue;
      }
      const mode = (input) => ["below", "above", "outside", "inside", "percentage", "absolute"].includes(String(input)) ? input : "outside";
      const normalizeLimit = (input) => {
        const positiveChangeEnabled = (input == null ? void 0 : input.positiveChangeEnabled) === true;
        const negativeChangeEnabled = (input == null ? void 0 : input.negativeChangeEnabled) === true;
        const responseDelayMinutes = (0, import_evaluation.parseFiniteNumber)(input == null ? void 0 : input.responseDelayMinutes);
        return {
          enabled: (input == null ? void 0 : input.enabled) === true,
          mode: mode(input == null ? void 0 : input.mode),
          booleanValue: (input == null ? void 0 : input.booleanValue) === false || (input == null ? void 0 : input.booleanValue) === "false" ? false : true,
          min: (0, import_evaluation.parseFiniteNumber)(input == null ? void 0 : input.min),
          max: (0, import_evaluation.parseFiniteNumber)(input == null ? void 0 : input.max),
          positiveChangeEnabled: positiveChangeEnabled || !negativeChangeEnabled,
          negativeChangeEnabled,
          positiveChangePercent: (0, import_evaluation.parsePercentage)(input == null ? void 0 : input.positiveChangePercent),
          negativeChangePercent: (0, import_evaluation.parsePercentage)(input == null ? void 0 : input.negativeChangePercent),
          positiveChangeValue: (0, import_evaluation.parseAbsoluteChange)(input == null ? void 0 : input.positiveChangeValue),
          negativeChangeValue: (0, import_evaluation.parseAbsoluteChange)(input == null ? void 0 : input.negativeChangeValue),
          responseDelayMinutes: responseDelayMinutes !== void 0 && responseDelayMinutes > 0 ? responseDelayMinutes : void 0
        };
      };
      templates[functionName] = {
        warning: normalizeLimit(template.warning),
        alarm: normalizeLimit(template.alarm),
        staleWarning: {
          enabled: ((_a = template.staleWarning) == null ? void 0 : _a.enabled) === true,
          minutes: (0, import_evaluation.parseFiniteNumber)((_b = template.staleWarning) == null ? void 0 : _b.minutes) || 60
        }
      };
    }
    return templates;
  }
  async removeLegacyDeviceConfig() {
    const instanceId = `system.adapter.${this.namespace}`;
    const object = await this.getForeignObjectAsync(instanceId);
    if (!object || !Object.prototype.hasOwnProperty.call(object.native, "devices")) {
      return;
    }
    const { devices: _devices, ...native } = object.native;
    await this.setForeignObjectAsync(instanceId, { ...object, native });
  }
  async ensureState(id, name, type, role, unit, expert = false) {
    await this.setObjectAsync(id, {
      type: "state",
      common: {
        name,
        type,
        role,
        read: true,
        write: false,
        ...unit ? { unit } : {},
        ...expert ? { expert: true } : {}
      },
      native: {}
    });
  }
  async ensureNotificationLevelState(id, name) {
    await this.setObjectAsync(id, {
      type: "state",
      common: {
        name,
        type: "number",
        role: "level",
        read: true,
        write: true,
        states: {
          0: this.localize("Standard", "Standard"),
          1: this.localize("Disabled", "Deaktiviert"),
          2: "Info",
          3: this.localize("Warning", "Warnung"),
          4: "Alarm"
        },
        def: 0
      },
      native: {}
    });
    const current = await this.getStateAsync(id);
    if (!isNotificationLevelValue(current == null ? void 0 : current.val)) {
      await this.setStateAsync(id, 0, true);
    } else if (current.ack === false) {
      await this.setStateAsync(id, { val: current.val, ack: true });
    }
  }
  async refreshSubscriptions() {
    const previousSubscribed = this.subscribed;
    const nextSubscribed = new Set(this.devices.flatMap((d) => d.states.map((s) => s.sourceId)).filter(Boolean));
    const previousNotificationLevelSubscriptions = this.notificationLevelSubscriptions;
    const nextNotificationLevelSubscriptions = new Set(
      this.devices.flatMap(
        (device) => device.states.flatMap(
          (watched) => Object.keys(NOTIFICATION_LEVEL_STATE_NAMES).map(
            (levelId) => `devices.${device.id}.${watched.id}.level.${levelId}`
          )
        )
      )
    );
    for (const id of previousSubscribed) {
      if (!nextSubscribed.has(id)) {
        this.unsubscribeForeignStates(id);
        this.unsubscribeForeignObjects(id);
        this.sourceStates.delete(id);
        this.sourceUnits.delete(id);
        this.invalidSources.delete(id);
      }
    }
    for (const id of nextSubscribed) {
      if (previousSubscribed.has(id)) {
        continue;
      }
      this.subscribeForeignStates(id);
      this.subscribeForeignObjects(id);
    }
    for (const id of previousNotificationLevelSubscriptions) {
      if (!nextNotificationLevelSubscriptions.has(id)) {
        this.unsubscribeStates(id);
      }
    }
    for (const id of nextNotificationLevelSubscriptions) {
      if (previousNotificationLevelSubscriptions.has(id)) {
        continue;
      }
      this.subscribeStates(id);
    }
    this.subscribed = nextSubscribed;
    this.notificationLevelSubscriptions = nextNotificationLevelSubscriptions;
    await this.refreshSourceValidity(new Set([...nextSubscribed].filter((id) => !previousSubscribed.has(id))));
  }
  async getValidSourceTypes() {
    const objects = await this.getForeignObjectsAsync("*", "state");
    return Object.fromEntries(
      Object.entries(objects).map(([id, object]) => {
        var _a;
        return [id, supportedSourceType((_a = object.common) == null ? void 0 : _a.type)];
      }).filter((entry) => !!entry[1])
    );
  }
  async getValidSourceIds() {
    return Object.keys(await this.getValidSourceTypes());
  }
  async refreshSourceValidity(sourceIds = this.subscribed) {
    await Promise.all(
      [...sourceIds].map(async (id) => {
        var _a;
        this.invalidSources.delete(id);
        this.sourceUnits.delete(id);
        const object = await this.getForeignObjectAsync(id);
        if (object) {
          this.sourceUnits.set(
            id,
            object.type === "state" && typeof ((_a = object.common) == null ? void 0 : _a.unit) === "string" ? object.common.unit : ""
          );
        } else {
          this.invalidSources.add(id);
        }
      })
    );
  }
  async getCurrentSourceState(sourceId) {
    if (this.sourceStates.has(sourceId)) {
      return this.sourceStates.get(sourceId) || null;
    }
    const state = await this.getForeignStateAsync(sourceId);
    this.sourceStates.set(sourceId, state || null);
    return state || null;
  }
  parseLimitActivationState(value) {
    if (typeof value !== "string" || !value.trim()) {
      return void 0;
    }
    try {
      const parsed = JSON.parse(value);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return void 0;
      }
      const parseSince = (input) => input === null ? null : typeof input === "number" && Number.isFinite(input) && input > 0 ? input : void 0;
      const warningSince = parseSince(parsed.warningSince);
      const alarmSince = parseSince(parsed.alarmSince);
      const invalidSince = parseSince(parsed.invalidSince);
      if (warningSince === void 0 || alarmSince === void 0) {
        return void 0;
      }
      return {
        warningSince,
        alarmSince,
        ...typeof parsed.warningSignature === "string" ? { warningSignature: parsed.warningSignature } : {},
        ...typeof parsed.alarmSignature === "string" ? { alarmSignature: parsed.alarmSignature } : {},
        ...typeof parsed.warningPercentageViolation === "boolean" ? { warningPercentageViolation: parsed.warningPercentageViolation } : {},
        ...typeof parsed.alarmPercentageViolation === "boolean" ? { alarmPercentageViolation: parsed.alarmPercentageViolation } : {},
        ...typeof parsed.warningPreviousValue === "number" && Number.isFinite(parsed.warningPreviousValue) ? { warningPreviousValue: parsed.warningPreviousValue } : {},
        ...typeof parsed.alarmPreviousValue === "number" && Number.isFinite(parsed.alarmPreviousValue) ? { alarmPreviousValue: parsed.alarmPreviousValue } : {},
        ...invalidSince !== void 0 ? { invalidSince } : {},
        ...parsed.invalidSignature === "invalidSource" || parsed.invalidSignature === "invalidValue" ? { invalidSignature: parsed.invalidSignature } : {}
      };
    } catch {
      return void 0;
    }
  }
  async getSourceUnit(sourceId) {
    var _a;
    if (this.sourceUnits.has(sourceId)) {
      return this.sourceUnits.get(sourceId) || "";
    }
    const object = await this.getForeignObjectAsync(sourceId);
    const unit = (object == null ? void 0 : object.type) === "state" && typeof ((_a = object.common) == null ? void 0 : _a.unit) === "string" ? object.common.unit : "";
    this.sourceUnits.set(sourceId, unit);
    return unit;
  }
  async getSourceType(sourceId) {
    var _a;
    const object = await this.getForeignObjectAsync(sourceId);
    return supportedSourceType((_a = object == null ? void 0 : object.common) == null ? void 0 : _a.type) || "number";
  }
  async readMonitoringData(base, sourceId) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    const cached = this.monitoringDataCache.get(base);
    if (cached) {
      return cached;
    }
    const [
      currentValue,
      bundledValue,
      status,
      bundledStatus,
      warning,
      bundledWarning,
      alarm,
      bundledAlarm,
      updateTimeout,
      bundledUpdateTimeout,
      source,
      lastUpdate,
      previousUpdate,
      updateInterval,
      average,
      history,
      valueHistory,
      limitViolation
    ] = await Promise.all([
      this.getStateAsync(`${base}.value`),
      this.getStateAsync(`${base}.data.value`),
      this.getStateAsync(`${base}.status`),
      this.getStateAsync(`${base}.data.status`),
      this.getStateAsync(`${base}.warning`),
      this.getStateAsync(`${base}.data.warning`),
      this.getStateAsync(`${base}.alarm`),
      this.getStateAsync(`${base}.data.alarm`),
      this.getStateAsync(`${base}.updateTimeout`),
      this.getStateAsync(`${base}.data.updateTimeout`),
      this.getStateAsync(`${base}.sourceId`),
      this.getStateAsync(`${base}.data.lastUpdate`),
      this.getStateAsync(`${base}.data.previousUpdate`),
      this.getStateAsync(`${base}.data.updateInterval`),
      this.getStateAsync(`${base}.data.averageUpdateInterval`),
      this.getStateAsync(`${base}.data.updateHistory`),
      this.getStateAsync(`${base}.data.valueHistory`),
      this.getStateAsync(`${base}.data.limitViolation`)
    ]);
    if (status || bundledStatus) {
      const data2 = {
        sourceId: typeof (source == null ? void 0 : source.val) === "string" ? source.val : sourceId,
        value: (_a = currentValue == null ? void 0 : currentValue.val) != null ? _a : bundledValue == null ? void 0 : bundledValue.val,
        status: typeof ((_b = status != null ? status : bundledStatus) == null ? void 0 : _b.val) === "string" ? (_c = status != null ? status : bundledStatus) == null ? void 0 : _c.val : void 0,
        warning: typeof ((_d = warning != null ? warning : bundledWarning) == null ? void 0 : _d.val) === "boolean" ? Boolean((_e = warning != null ? warning : bundledWarning) == null ? void 0 : _e.val) : void 0,
        alarm: typeof ((_f = alarm != null ? alarm : bundledAlarm) == null ? void 0 : _f.val) === "boolean" ? Boolean((_g = alarm != null ? alarm : bundledAlarm) == null ? void 0 : _g.val) : void 0,
        updateTimeout: typeof ((_h = updateTimeout != null ? updateTimeout : bundledUpdateTimeout) == null ? void 0 : _h.val) === "boolean" ? Boolean((_i = updateTimeout != null ? updateTimeout : bundledUpdateTimeout) == null ? void 0 : _i.val) : void 0,
        lastUpdate: typeof (lastUpdate == null ? void 0 : lastUpdate.val) === "number" ? lastUpdate.val : void 0,
        previousUpdate: typeof (previousUpdate == null ? void 0 : previousUpdate.val) === "number" ? previousUpdate.val : void 0,
        updateInterval: typeof (updateInterval == null ? void 0 : updateInterval.val) === "number" ? updateInterval.val : void 0,
        averageUpdateInterval: typeof (average == null ? void 0 : average.val) === "number" ? average.val : void 0,
        updateHistory: (0, import_update_history.parseUpdateHistory)(history == null ? void 0 : history.val),
        valueHistory: (0, import_update_history.parseValueHistory)(valueHistory == null ? void 0 : valueHistory.val),
        limitViolation: this.parseLimitActivationState(limitViolation == null ? void 0 : limitViolation.val)
      };
      this.monitoringDataCache.set(base, data2);
      return data2;
    }
    const legacy = await Promise.all(LEGACY_RUNTIME_STATE_IDS.map((id) => this.getStateAsync(`${base}.${id}`)));
    const value = (id) => {
      var _a2;
      return (_a2 = legacy[LEGACY_RUNTIME_STATE_IDS.indexOf(id)]) == null ? void 0 : _a2.val;
    };
    const data = {
      sourceId: typeof value("updateHistorySource") === "string" ? String(value("updateHistorySource")) : void 0,
      value: value("value"),
      status: typeof value("status") === "string" ? value("status") : void 0,
      warning: typeof value("warning") === "boolean" ? Boolean(value("warning")) : void 0,
      alarm: typeof value("alarm") === "boolean" ? Boolean(value("alarm")) : void 0,
      updateTimeout: typeof value("updateTimeout") === "boolean" ? Boolean(value("updateTimeout")) : void 0,
      lastUpdate: typeof value("lastUpdate") === "number" ? Number(value("lastUpdate")) : void 0,
      previousUpdate: typeof value("previousUpdate") === "number" ? Number(value("previousUpdate")) : void 0,
      updateInterval: typeof value("updateInterval") === "number" ? Number(value("updateInterval")) : void 0,
      averageUpdateInterval: typeof value("averageUpdateInterval") === "number" ? Number(value("averageUpdateInterval")) : void 0,
      updateHistory: (0, import_update_history.parseUpdateHistory)(value("updateHistory")),
      valueHistory: []
    };
    this.monitoringDataCache.set(base, data);
    return data;
  }
  async removeLegacyRuntimeStates() {
    if (this.legacyRuntimeStatesRemoved) {
      return;
    }
    const objects = await this.getAdapterObjectsAsync();
    for (const device of this.devices) {
      for (const watched of device.states) {
        const base = `devices.${device.id}.${watched.id}`;
        for (const id of OBSOLETE_DIRECT_STATE_IDS) {
          const relativeId = `${base}.${id}`;
          const fullId = `${this.namespace}.${relativeId}`;
          if (objects[fullId] || objects[relativeId]) {
            await this.delObjectAsync(relativeId);
          }
        }
        for (const id of OBSOLETE_DATA_STATE_IDS) {
          const relativeId = `${base}.data.${id}`;
          const fullId = `${this.namespace}.${relativeId}`;
          if (objects[fullId] || objects[relativeId]) {
            await this.delObjectAsync(relativeId);
          }
        }
      }
    }
    this.legacyRuntimeStatesRemoved = true;
  }
  async updateAll(affectedDeviceIds, affectedStateKeys) {
    const devices = affectedDeviceIds === void 0 ? this.devices : this.devices.filter((device) => affectedDeviceIds.has(device.id));
    for (const device of devices) {
      const states = affectedStateKeys === void 0 ? device.states : device.states.filter((watched) => affectedStateKeys.has(`${device.id}.${watched.id}`));
      for (const watched of states) {
        const state = affectedDeviceIds === void 0 ? await this.getForeignStateAsync(watched.sourceId) : await this.getCurrentSourceState(watched.sourceId);
        this.sourceStates.set(watched.sourceId, state || null);
        await this.updateValue(device, watched, state, true);
      }
      await this.updateDeviceSummary(device);
      await this.updateDeviceCardDetails(device);
    }
    await this.updateDeviceInfo(affectedDeviceIds);
    if (affectedDeviceIds === void 0) {
      await this.removeLegacyRuntimeStates();
    }
  }
  scheduleSummaryReminder() {
    if (this.summaryReminderJob) {
      this.summaryReminderJob.cancel();
      this.summaryReminderJob = void 0;
    }
    if (this.config.summaryReminderEnabled !== true) {
      return;
    }
    const cron = typeof this.config.summaryReminderCron === "string" ? this.config.summaryReminderCron.trim() : "";
    if (!cron) {
      this.log.warn("Summary reminders are enabled, but no cron schedule is configured");
      return;
    }
    try {
      this.summaryReminderJob = schedule.scheduleJob("device-monitoring-summary-reminder", cron, () => {
        void this.sendSummaryReminder();
      });
    } catch (error) {
      this.log.warn(`Could not schedule summary reminders for cron expression "${cron}": ${String(error)}`);
    }
  }
  async sendSummaryReminder() {
    var _a;
    try {
      if (this.notificationCollectionUntil > Date.now()) {
        return;
      }
      await this.refreshSourceValidity();
      const items = [];
      for (const device of this.devices) {
        for (const watched of device.states) {
          const sourceState = await this.getForeignStateAsync(watched.sourceId);
          const updateTimeout = (0, import_evaluation.isUpdateTimedOut)(sourceState, watched.staleWarning);
          const status = this.getWatchedStatus(
            watched,
            sourceState,
            updateTimeout,
            `${device.id}.${watched.id}`
          );
          if (status === "ok") {
            continue;
          }
          items.push({
            deviceName: device.name,
            stateName: watched.name,
            status,
            sourceId: watched.sourceId,
            value: (_a = sourceState == null ? void 0 : sourceState.val) != null ? _a : null,
            unit: await this.getSourceUnit(watched.sourceId),
            lastUpdate: typeof (sourceState == null ? void 0 : sourceState.ts) === "number" ? sourceState.ts : null
          });
        }
      }
      const summary = (0, import_reminders.createSummaryReminderMessage)(items, this.displayLanguage === "de" ? "de" : "en");
      if (!summary) {
        return;
      }
      const category = (0, import_reminders.summaryCategoryForItems)(items);
      const messageEvent = {
        type: "summary",
        summaryKind: "current",
        category,
        title: summary.title,
        message: summary.message
      };
      await this.deliverMessageEvent(messageEvent, "summary reminder");
    } catch (error) {
      this.log.warn(`Could not create summary reminder: ${String(error)}`);
    }
  }
  getNotificationCollectionPeriods() {
    const configuredPeriods = this.config.notificationCollectionPeriods;
    if (Array.isArray(configuredPeriods)) {
      const usedPeriodNames = /* @__PURE__ */ new Set();
      return configuredPeriods.flatMap((period) => {
        if (!period || typeof period !== "object") {
          return [];
        }
        const name = translatedText(period.name, this.displayLanguage) || translatedText(DEFAULT_NOTIFICATION_COLLECTION_PERIOD_NAME, this.displayLanguage);
        const cron2 = typeof period.cron === "string" ? period.cron.trim() : "";
        const durationMinutes2 = Number(period.durationMinutes);
        const normalizedName = name.toLowerCase();
        if (!name || usedPeriodNames.has(normalizedName) || !cron2 || !Number.isFinite(durationMinutes2) || durationMinutes2 <= 0) {
          return [];
        }
        usedPeriodNames.add(normalizedName);
        return [
          {
            name,
            cron: cron2,
            durationMinutes: durationMinutes2,
            summaryEnabled: period.summaryEnabled !== false
          }
        ];
      });
    }
    const cron = typeof this.config.notificationCollectionCron === "string" ? this.config.notificationCollectionCron.trim() : "";
    const durationMinutes = Number(this.config.notificationCollectionDurationMinutes);
    if (!cron || !Number.isFinite(durationMinutes) || durationMinutes <= 0) {
      return [];
    }
    return [
      {
        name: translatedText(DEFAULT_NOTIFICATION_COLLECTION_PERIOD_NAME, this.displayLanguage),
        cron,
        durationMinutes,
        summaryEnabled: this.config.notificationCollectionSummaryEnabled !== false
      }
    ];
  }
  cancelNotificationCollectionJobs() {
    for (const job of this.notificationCollectionJobs) {
      job.cancel();
    }
    this.notificationCollectionJobs = [];
  }
  scheduleNotificationCollection() {
    this.cancelNotificationCollectionJobs();
    if (this.config.notificationCollectionEnabled !== true) {
      return;
    }
    const periods = this.getNotificationCollectionPeriods();
    if (!periods.length) {
      this.log.warn("Notification collection is enabled, but no valid quiet period is configured");
      return;
    }
    periods.forEach((period, index) => {
      try {
        const job = schedule.scheduleJob(
          `device-monitoring-notification-collection-${index}`,
          period.cron,
          () => {
            void this.startNotificationCollection(
              period.durationMinutes,
              Date.now(),
              period.summaryEnabled
            ).catch((error) => {
              this.log.warn(`Could not start notification collection: ${String(error)}`);
            });
          }
        );
        this.notificationCollectionJobs.push(job);
      } catch (error) {
        this.log.warn(
          `Could not schedule notification collection for cron expression "${period.cron}": ${String(error)}`
        );
      }
    });
  }
  async startNotificationCollection(durationMinutes, startedAt = Date.now(), summaryEnabled = true) {
    const now = Date.now();
    const endedAt = startedAt + durationMinutes * 6e4;
    if (endedAt <= now) {
      return;
    }
    if (this.notificationCollectionUntil > now) {
      const extendsPeriod = endedAt > this.notificationCollectionUntil;
      const enablesSummary = summaryEnabled && !this.notificationCollectionSummaryEnabledForActive;
      if (!extendsPeriod && !enablesSummary) {
        return;
      }
      this.notificationCollectionUntil = Math.max(this.notificationCollectionUntil, endedAt);
      this.notificationCollectionSummaryEnabledForActive || (this.notificationCollectionSummaryEnabledForActive = summaryEnabled);
      this.scheduleNotificationCollectionEndTimer(this.notificationCollectionUntil - now);
      await this.persistNotificationCollection();
      return;
    }
    if (this.notificationCollectionEndTimer) {
      this.clearTimeout(this.notificationCollectionEndTimer);
      this.notificationCollectionEndTimer = void 0;
    }
    this.bufferedNotificationEvents = [];
    this.notificationCollectionStartedAt = startedAt;
    this.notificationCollectionUntil = endedAt;
    this.notificationCollectionSummaryEnabledForActive = summaryEnabled;
    this.scheduleNotificationCollectionEndTimer(endedAt - now);
    await this.persistNotificationCollection();
  }
  scheduleNotificationCollectionEndTimer(delay) {
    if (this.notificationCollectionEndTimer) {
      this.clearTimeout(this.notificationCollectionEndTimer);
    }
    this.notificationCollectionEndTimer = this.setTimeout(
      () => {
        this.notificationCollectionEndTimer = void 0;
        void this.finishNotificationCollection().catch((error) => {
          this.log.warn(`Could not finish notification collection: ${String(error)}`);
        });
      },
      Math.max(1, delay)
    );
  }
  async restoreMissedNotificationCollection() {
    if (this.config.notificationCollectionEnabled !== true) {
      return;
    }
    const periods = this.getNotificationCollectionPeriods();
    if (!periods.length) {
      return;
    }
    const now = Date.now();
    for (const period of periods) {
      try {
        const previousInvocation = import_cron_parser.CronExpressionParser.parse(period.cron, { currentDate: new Date(now + 1) }).prev().toDate().getTime();
        if (previousInvocation <= now && now < previousInvocation + period.durationMinutes * 6e4) {
          await this.startNotificationCollection(
            period.durationMinutes,
            previousInvocation,
            period.summaryEnabled
          );
        }
      } catch (error) {
        this.log.warn(
          `Could not restore a missed notification collection for cron expression "${period.cron}": ${String(error)}`
        );
      }
    }
  }
  async restoreNotificationCollection() {
    var _a;
    const state = await this.getStateAsync("info.notificationCollection");
    if (this.config.notificationCollectionEnabled !== true) {
      this.notificationCollectionStartedAt = 0;
      this.notificationCollectionUntil = 0;
      this.notificationCollectionSummaryEnabledForActive = true;
      this.bufferedNotificationEvents = [];
      if ((state == null ? void 0 : state.val) && state.val !== "{}") {
        await this.persistNotificationCollection();
      }
      return false;
    }
    const persisted = this.parsePersistedNotificationCollection((_a = state == null ? void 0 : state.val) != null ? _a : null);
    if (!persisted) {
      if ((state == null ? void 0 : state.val) && state.val !== "{}") {
        await this.persistNotificationCollection();
      }
      return false;
    }
    this.notificationCollectionStartedAt = persisted.startedAt;
    this.notificationCollectionUntil = persisted.endedAt;
    this.notificationCollectionSummaryEnabledForActive = persisted.summaryEnabled;
    const summaryEnabled = this.notificationCollectionSummaryEnabledForActive;
    this.bufferedNotificationEvents = summaryEnabled ? persisted.events : [];
    if (!summaryEnabled && persisted.events.length) {
      await this.persistNotificationCollection();
    }
    const remaining = persisted.endedAt - Date.now();
    if (remaining <= 0) {
      await this.finishNotificationCollection();
      return true;
    }
    this.scheduleNotificationCollectionEndTimer(remaining);
    return true;
  }
  parsePersistedNotificationCollection(value) {
    if (typeof value !== "string" || !value.trim() || value === "{}") {
      return void 0;
    }
    try {
      const parsed = JSON.parse(value);
      const { startedAt, endedAt, events: rawEvents, summaryEnabled: persistedSummaryEnabled } = parsed;
      if (typeof startedAt !== "number" || !Number.isFinite(startedAt) || typeof endedAt !== "number" || !Number.isFinite(endedAt) || endedAt <= startedAt || !Array.isArray(rawEvents)) {
        return void 0;
      }
      const events = rawEvents.filter((event) => {
        if (!event || typeof event !== "object") {
          return false;
        }
        const candidate = event;
        return typeof candidate.category === "string" && ["info", "warnung", "alarm"].includes(candidate.category) && typeof candidate.deviceName === "string" && typeof candidate.stateName === "string" && typeof candidate.title === "string" && typeof candidate.message === "string" && typeof candidate.triggeredAt === "number";
      });
      return { startedAt, endedAt, events, summaryEnabled: persistedSummaryEnabled !== false };
    } catch {
      return void 0;
    }
  }
  async persistNotificationCollection() {
    const value = this.notificationCollectionUntil > Date.now() ? JSON.stringify({
      startedAt: this.notificationCollectionStartedAt,
      endedAt: this.notificationCollectionUntil,
      events: this.bufferedNotificationEvents,
      summaryEnabled: this.notificationCollectionSummaryEnabledForActive
    }) : "{}";
    const write = this.notificationCollectionStateWriteQueue.catch(() => void 0).then(async () => {
      await this.setStateChangedAsync("info.notificationCollection", { val: value, ack: true });
    });
    this.notificationCollectionStateWriteQueue = write;
    try {
      await write;
    } catch (error) {
      this.log.warn(`Could not persist notification collection state: ${String(error)}`);
    }
  }
  async finishNotificationCollection() {
    const startedAt = this.notificationCollectionStartedAt;
    const endedAt = Date.now();
    const events = this.bufferedNotificationEvents;
    const summaryEnabled = this.notificationCollectionSummaryEnabledForActive;
    this.bufferedNotificationEvents = [];
    this.notificationCollectionStartedAt = 0;
    this.notificationCollectionUntil = 0;
    this.notificationCollectionSummaryEnabledForActive = true;
    await this.persistNotificationCollection();
    if (!summaryEnabled) {
      return;
    }
    const summary = (0, import_reminders.createNotificationCollectionSummaryMessage)(
      events,
      this.displayLanguage === "de" ? "de" : "en",
      startedAt,
      endedAt
    );
    if (!summary) {
      return;
    }
    const category = (0, import_notifications.highestNotificationCategory)(events.map((event) => event.category));
    const messageEvent = {
      type: "summary",
      summaryKind: "collected",
      category,
      title: summary.title,
      message: summary.message
    };
    await this.deliverMessageEvent(messageEvent, "notification collection summary");
  }
  async publishMessageEvent(event) {
    if (this.notificationCollectionUntil > Date.now()) {
      if (this.notificationCollectionSummaryEnabledForActive) {
        this.bufferedNotificationEvents.push(event);
        await this.persistNotificationCollection();
      }
      return;
    }
    await this.deliverMessageEvent(event, "notification");
  }
  async deliverMessageEvent(event, context) {
    try {
      await this.queueMessageEvent(event);
    } catch (error) {
      this.log.warn(`Could not write ${context} message state: ${String(error)}`);
    }
    if (this.config.sendNotificationsViaNotify === false) {
      return;
    }
    try {
      const notificationText = event.title ? `${event.title}
${event.message}` : event.message;
      await this.registerNotification("device-monitoring", event.category, notificationText);
    } catch (error) {
      this.log.warn(`Could not register ${context} ${event.category}: ${String(error)}`);
    }
  }
  async queueMessageEvent(event) {
    const write = this.messageWriteQueue.catch(() => void 0).then(async () => {
      await this.setStateChangedAsync("info.message", {
        val: JSON.stringify(event),
        ack: true
      });
    });
    this.messageWriteQueue = write;
    await write;
  }
  async updateDeviceInfo(affectedDeviceIds) {
    const devices = await Promise.all(
      this.devices.map(async (device) => {
        const shouldUpdate = affectedDeviceIds === void 0 || affectedDeviceIds.has(device.id) || !this.deviceInfoCache.has(device.id);
        if (shouldUpdate) {
          const states = await Promise.all(
            device.states.map(async (watched) => {
              const sourceState = await this.getCurrentSourceState(watched.sourceId);
              const updateTimeout = (0, import_evaluation.isUpdateTimedOut)(sourceState, watched.staleWarning);
              const status = this.getWatchedStatus(
                watched,
                sourceState,
                updateTimeout,
                `${device.id}.${watched.id}`
              );
              return {
                id: watched.id,
                name: watched.name,
                sourceId: watched.sourceId,
                function: watched.function,
                sourceValid: status !== "invalid",
                status,
                warning: status === "warning",
                alarm: status === "alarm",
                updateTimeout
              };
            })
          );
          this.deviceInfoCache.set(device.id, {
            id: device.id,
            name: device.name,
            status: await this.getDeviceStatus(device),
            states
          });
        }
        return this.deviceInfoCache.get(device.id);
      })
    );
    const activeDeviceIds = new Set(this.devices.map((device) => device.id));
    for (const deviceId of this.deviceInfoCache.keys()) {
      if (!activeDeviceIds.has(deviceId)) {
        this.deviceInfoCache.delete(deviceId);
      }
    }
    await this.setStateChangedAsync("info.deviceInfo", {
      val: JSON.stringify({ devices }),
      ack: true
    });
  }
  async getDeviceStatus(device) {
    const rank = {
      invalid: 0,
      invalidValue: 1,
      timeout: 2,
      alarm: 3,
      warning: 4,
      unknown: 5,
      ok: 6
    };
    let status = "ok";
    for (const watched of device.states) {
      const state = await this.getCurrentSourceState(watched.sourceId);
      const current = this.getWatchedStatus(watched, state, void 0, `${device.id}.${watched.id}`);
      if (rank[current] < rank[status]) {
        status = current;
      }
    }
    return status;
  }
  limitSignature(limit) {
    return JSON.stringify({
      enabled: limit.enabled,
      mode: limit.mode,
      booleanValue: limit.booleanValue,
      min: limit.min,
      max: limit.max,
      positiveChangeEnabled: limit.mode === "percentage" || limit.mode === "absolute" ? limit.positiveChangeEnabled : void 0,
      negativeChangeEnabled: limit.mode === "percentage" || limit.mode === "absolute" ? limit.negativeChangeEnabled : void 0,
      positiveChangePercent: limit.mode === "percentage" ? limit.positiveChangePercent : void 0,
      negativeChangePercent: limit.mode === "percentage" ? limit.negativeChangePercent : void 0,
      positiveChangeValue: limit.mode === "absolute" ? limit.positiveChangeValue : void 0,
      negativeChangeValue: limit.mode === "absolute" ? limit.negativeChangeValue : void 0,
      responseDelayMinutes: limit.responseDelayMinutes
    });
  }
  getInvalidResponseTimeSeconds() {
    const config = this.config;
    const configured = (0, import_evaluation.parseFiniteNumber)(config.invalidResponseTimeSeconds);
    return configured !== void 0 && configured >= 0 ? configured : DEFAULT_INVALID_RESPONSE_TIME_SECONDS;
  }
  isInvalidResponseActive(activation, signature, now = Date.now()) {
    const delay = this.getInvalidResponseTimeSeconds();
    if (delay <= 0) {
      return true;
    }
    return (activation == null ? void 0 : activation.invalidSignature) === signature && typeof activation.invalidSince === "number" && Number.isFinite(activation.invalidSince) && now - activation.invalidSince >= delay * 1e3;
  }
  scheduleLimitActivation(device, watched, key, activation, now = Date.now()) {
    const previousTimer = this.limitActivationTimers.get(key);
    if (previousTimer) {
      this.clearTimeout(previousTimer);
      this.limitActivationTimers.delete(key);
    }
    const dueTimes = [
      { since: activation.warningSince, delay: watched.warning.responseDelayMinutes },
      { since: activation.alarmSince, delay: watched.alarm.responseDelayMinutes }
    ].filter(
      (entry) => typeof entry.since === "number" && Number.isFinite(entry.since) && typeof entry.delay === "number" && Number.isFinite(entry.delay) && entry.delay > 0
    ).map((entry) => entry.since + entry.delay * 6e4).filter((dueAt2) => dueAt2 > now).sort((a, b) => a - b);
    if (activation.invalidSignature && typeof activation.invalidSince === "number") {
      const invalidDelay = this.getInvalidResponseTimeSeconds();
      if (invalidDelay > 0) {
        dueTimes.push(activation.invalidSince + invalidDelay * 1e3);
      }
    }
    dueTimes.sort((a, b) => a - b);
    const dueAt = dueTimes[0];
    if (dueAt === void 0) {
      return;
    }
    const timer = this.setTimeout(
      () => {
        this.limitActivationTimers.delete(key);
        void this.refreshLimitActivation(device.id, watched.id).catch(
          (error) => this.log.warn(`Could not activate delayed limit for ${key}: ${String(error)}`)
        );
      },
      Math.min(Math.max(1, dueAt - now), 2147483647)
    );
    if (timer) {
      this.limitActivationTimers.set(key, timer);
    }
  }
  async refreshLimitActivation(deviceId, stateId) {
    const device = this.devices.find((entry) => entry.id === deviceId);
    const watched = device == null ? void 0 : device.states.find((entry) => entry.id === stateId);
    if (!device || !watched) {
      return;
    }
    const sourceState = await this.getForeignStateAsync(watched.sourceId);
    this.sourceStates.set(watched.sourceId, sourceState || null);
    await this.updateValue(device, watched, sourceState);
    await this.updateDeviceSummary(device);
    await this.updateDeviceInfo(/* @__PURE__ */ new Set([device.id]));
  }
  updateLimitActivationState(key, watched, value, sourceState, previousData, sameSource, sourceChanged, now = Date.now()) {
    var _a;
    const previous = sameSource ? this.limitActivationStates.get(key) || previousData.limitViolation : void 0;
    const warningSignature = this.limitSignature(watched.warning);
    const alarmSignature = this.limitSignature(watched.alarm);
    const previousValue = sameSource && typeof previousData.value === "number" && Number.isFinite(previousData.value) ? previousData.value : void 0;
    const invalidSignature = this.invalidSources.has(watched.sourceId) ? "invalidSource" : (typeof value !== "number" || !Number.isFinite(value)) && typeof value !== "boolean" ? "invalidValue" : void 0;
    const sourceTimestamp = typeof (sourceState == null ? void 0 : sourceState.ts) === "number" && Number.isFinite(sourceState.ts) && sourceState.ts > 0 && sourceState.ts <= now ? sourceState.ts : now;
    const since = (violated, previousSince, previousSignature, currentSignature) => {
      if (!violated) {
        return null;
      }
      if (!sameSource || previousSignature !== void 0 && previousSignature !== currentSignature) {
        return now;
      }
      return previousSince != null ? previousSince : sourceTimestamp;
    };
    const evaluateChange = (limit, previousViolation, previousChangeValue, previousSignature, currentSignature) => {
      if (limit.mode !== "percentage" && limit.mode !== "absolute") {
        return { violation: false };
      }
      if (!sourceChanged || previousSignature !== void 0 && previousSignature !== currentSignature) {
        return previousSignature === currentSignature && previousViolation === true ? { violation: true, previousValue: previousChangeValue } : { violation: false };
      }
      const violation = (0, import_evaluation.evaluateLimit)(value, limit, previousValue);
      return violation && previousValue !== void 0 ? { violation: true, previousValue } : { violation: false };
    };
    const warningChange = evaluateChange(
      watched.warning,
      previous == null ? void 0 : previous.warningPercentageViolation,
      previous == null ? void 0 : previous.warningPreviousValue,
      previous == null ? void 0 : previous.warningSignature,
      warningSignature
    );
    const alarmChange = evaluateChange(
      watched.alarm,
      previous == null ? void 0 : previous.alarmPercentageViolation,
      previous == null ? void 0 : previous.alarmPreviousValue,
      previous == null ? void 0 : previous.alarmSignature,
      alarmSignature
    );
    const warningViolation = watched.warning.mode === "percentage" || watched.warning.mode === "absolute" ? warningChange.violation : (0, import_evaluation.evaluateLimit)(value, watched.warning, previousValue);
    const alarmViolation = watched.alarm.mode === "percentage" || watched.alarm.mode === "absolute" ? alarmChange.violation : (0, import_evaluation.evaluateLimit)(value, watched.alarm, previousValue);
    return {
      warningSince: since(warningViolation, previous == null ? void 0 : previous.warningSince, previous == null ? void 0 : previous.warningSignature, warningSignature),
      alarmSince: since(alarmViolation, previous == null ? void 0 : previous.alarmSince, previous == null ? void 0 : previous.alarmSignature, alarmSignature),
      warningSignature,
      alarmSignature,
      warningPercentageViolation: warningChange.violation,
      alarmPercentageViolation: alarmChange.violation,
      warningPreviousValue: warningChange.previousValue,
      alarmPreviousValue: alarmChange.previousValue,
      invalidSince: invalidSignature === void 0 ? null : !sameSource || (previous == null ? void 0 : previous.invalidSignature) !== invalidSignature ? now : (_a = previous == null ? void 0 : previous.invalidSince) != null ? _a : now,
      ...invalidSignature ? { invalidSignature } : {}
    };
  }
  getWatchedStatus(watched, state, updateTimeout = (0, import_evaluation.isUpdateTimedOut)(state, watched.staleWarning), key, activation) {
    var _a, _b;
    const currentActivation = activation != null ? activation : key ? this.limitActivationStates.get(key) : void 0;
    const currentValue = (_a = state == null ? void 0 : state.val) != null ? _a : null;
    const invalidValue = currentValue === null || (typeof currentValue !== "number" || !Number.isFinite(currentValue)) && typeof currentValue !== "boolean";
    const invalidSignature = this.invalidSources.has(watched.sourceId) ? "invalidSource" : invalidValue ? "invalidValue" : void 0;
    const invalidActive = invalidSignature ? this.isInvalidResponseActive(currentActivation, invalidSignature) : false;
    if (invalidSignature === "invalidSource") {
      return invalidActive ? "invalid" : updateTimeout ? "timeout" : "ok";
    }
    const status = (0, import_evaluation.getWatchStatus)(
      (_b = state == null ? void 0 : state.val) != null ? _b : null,
      watched.warning,
      watched.alarm,
      updateTimeout,
      currentActivation
    );
    return status === "invalidValue" && !invalidActive ? "ok" : status;
  }
  async updateDeviceSummary(device) {
    const status = await this.getDeviceStatus(device);
    await Promise.all([
      this.setStateChangedAsync(`devices.${device.id}.color`, { val: COLORS[status], ack: true }),
      this.setStateChangedAsync(`devices.${device.id}.icon`, { val: STATUS_ICONS[status], ack: true })
    ]);
  }
  async updateDeviceCardDetails(device) {
    var _a;
    const previous = (_a = this.cardDetailsQueues.get(device.id)) != null ? _a : Promise.resolve();
    const current = previous.catch(() => void 0).then(async () => {
      const details = (await Promise.all(
        device.states.map(async (watched) => {
          const key = `${device.id}.${watched.id}`;
          if (!this.cardDetails.has(key)) {
            const persisted = await this.getStateAsync(`${device.id}.${watched.id}.data.details`);
            if (typeof (persisted == null ? void 0 : persisted.val) === "string") {
              this.cardDetails.set(key, persisted.val);
            }
          }
          return this.cardDetails.get(key) || "";
        })
      )).filter(Boolean).join("");
      await this.setStateChangedAsync(`devices.${device.id}.${DEVICE_CARD_DETAILS_ID}.details`, {
        val: details,
        ack: true
      });
    });
    this.cardDetailsQueues.set(device.id, current);
    try {
      await current;
    } finally {
      if (this.cardDetailsQueues.get(device.id) === current) {
        this.cardDetailsQueues.delete(device.id);
      }
    }
  }
  async updateDetailsDisplay(device, watched, status, display, unit, data) {
    const base = `devices.${device.id}.${watched.id}`;
    const tooltip = [];
    if (watched.warning.enabled) {
      tooltip.push(
        `${this.localize("Warning condition:", "Warnbedingung:")} ${this.formatLimitDescription(watched.warning, data.value, unit)}`
      );
      if (watched.warning.responseDelayMinutes && watched.warning.responseDelayMinutes > 0) {
        tooltip.push(
          `${this.localize("Warning response time:", "Warnungs-Ansprechzeit:")} ${watched.warning.responseDelayMinutes} min`
        );
      }
    }
    if (watched.alarm.enabled) {
      tooltip.push(
        `${this.localize("Alarm condition:", "Alarmbedingung:")} ${this.formatLimitDescription(watched.alarm, data.value, unit)}`
      );
      if (watched.alarm.responseDelayMinutes && watched.alarm.responseDelayMinutes > 0) {
        tooltip.push(
          `${this.localize("Alarm response time:", "Alarm-Ansprechzeit:")} ${watched.alarm.responseDelayMinutes} min`
        );
      }
    }
    if (watched.staleWarning.enabled) {
      tooltip.push(`Timeout: ${watched.staleWarning.minutes} min`);
    }
    const lastTimestamp = data.lastUpdate === null ? "-" : timestampDisplay(data.lastUpdate);
    const previousTimestamp = data.previousUpdate === null ? "-" : timestampDisplay(data.previousUpdate);
    const updateInterval = data.updateInterval === null ? "-" : (0, import_update_history.intervalDisplay)(data.updateInterval);
    const averageUpdateInterval = data.averageUpdateInterval === null ? "-" : (0, import_update_history.intervalDisplay)(data.averageUpdateInterval);
    const averageValue = data.averageValue === null || data.updateTimeout || typeof data.value !== "number" || !Number.isFinite(data.value) ? "" : ` \xD8: ${String(Number(data.averageValue.toFixed(2)))}${unit ? ` ${unit}` : ""}`;
    const intervalLabel = this.localize("Last interval:", "Letztes Intervall:");
    const title = tooltip.length ? ` title="${escapeHtml(tooltip.join("\n"))}"` : "";
    const details = `<div${title} style="width:268px;max-width:none;box-sizing:border-box;text-align:center;line-height:1.2;margin:4px 0 10px"><img src="${STATUS_ICONS[status]}" style="display:block;width:24px;height:24px;margin:0 auto 3px"><div style="color:${COLORS[status]}">${escapeHtml(display)}${escapeHtml(averageValue)}</div><div>${escapeHtml(this.localize("Previous:", "Vorletzter:"))} ${escapeHtml(previousTimestamp)}</div><div>${escapeHtml(this.localize("Last:", "Letzter:"))} ${escapeHtml(lastTimestamp)}</div><div style="white-space:nowrap">${escapeHtml(intervalLabel)} ${escapeHtml(updateInterval)} &nbsp;\xD8: ${escapeHtml(averageUpdateInterval)}</div></div>`;
    await this.setStateChangedAsync(`${base}.data.details`, { val: details, ack: true });
    this.cardDetails.set(`${device.id}.${watched.id}`, details);
    await this.updateDeviceCardDetails(device);
  }
  async updateValue(device, watched, sourceState, forceRefresh = false) {
    var _a;
    const key = `${device.id}.${watched.id}`;
    const previous = (_a = this.updateHistoryQueues.get(key)) != null ? _a : Promise.resolve();
    const current = previous.catch(() => void 0).then(() => this.updateValueNow(device, watched, sourceState, forceRefresh));
    this.updateHistoryQueues.set(key, current);
    try {
      await current;
    } finally {
      if (this.updateHistoryQueues.get(key) === current) {
        this.updateHistoryQueues.delete(key);
      }
    }
  }
  async updateValueNow(device, watched, sourceState, forceRefresh) {
    var _a, _b, _c, _d;
    const key = `${device.id}.${watched.id}`;
    const base = `devices.${device.id}.${watched.id}`;
    const value = (_a = sourceState == null ? void 0 : sourceState.val) != null ? _a : null;
    const previousData = await this.readMonitoringData(base, watched.sourceId);
    const sourceUpdate = sourceState && typeof sourceState.ts === "number" && Number.isFinite(sourceState.ts) && sourceState.ts > 0 ? {
      value: sourceState.val,
      ack: sourceState.ack,
      timestamp: sourceState.ts,
      ...typeof sourceState.lc === "number" && Number.isFinite(sourceState.lc) ? { lastChangedTimestamp: sourceState.lc } : {},
      sourceId: watched.sourceId
    } : void 0;
    const previousSourceUpdate = this.lastSourceUpdates.get(key);
    const duplicateSourceUpdate = sourceUpdate ? (0, import_update_history.isAcknowledgementDuplicate)(
      (previousSourceUpdate == null ? void 0 : previousSourceUpdate.sourceId) === watched.sourceId ? previousSourceUpdate : void 0,
      sourceUpdate
    ) || previousData.sourceId === watched.sourceId && (0, import_update_history.isPersistedSameValueDuplicate)(
      {
        value: previousData.value,
        timestamp: previousData.lastUpdate === null ? void 0 : previousData.lastUpdate
      },
      sourceUpdate
    ) : false;
    if (sourceUpdate) {
      this.lastSourceUpdates.set(key, sourceUpdate);
    }
    if (duplicateSourceUpdate && !forceRefresh) {
      return;
    }
    const recordSourceUpdate = !duplicateSourceUpdate;
    await this.setStateChangedAsync(`${base}.value`, { val: value, ack: true });
    const sameSource = !this.resetUpdateHistories.has(base) && previousData.sourceId === watched.sourceId;
    let updateHistory = sameSource ? (0, import_update_history.parseUpdateHistory)(previousData.updateHistory) : [];
    if (sameSource && !updateHistory.length) {
      updateHistory = [previousData.previousUpdate, previousData.lastUpdate].filter((entry) => typeof entry === "number" && Number.isFinite(entry) && entry > 0).sort((a, b) => a - b);
    }
    const timestamp = sourceUpdate == null ? void 0 : sourceUpdate.timestamp;
    const lastTimestamp = updateHistory.at(-1);
    if (typeof timestamp === "number" && Number.isFinite(timestamp) && timestamp > 0 && recordSourceUpdate && (lastTimestamp === void 0 || timestamp > lastTimestamp)) {
      updateHistory = [...updateHistory, timestamp].slice(-import_update_history.UPDATE_HISTORY_SIZE);
    }
    let valueHistory = sameSource ? (0, import_update_history.parseValueHistory)(previousData.valueHistory) : [];
    if (value !== null && typeof value !== "number") {
      valueHistory = [];
    }
    if (typeof timestamp === "number" && Number.isFinite(timestamp) && timestamp > 0) {
      const lastValueTimestamp = (_b = valueHistory.at(-1)) == null ? void 0 : _b.timestamp;
      if (typeof value === "number" && Number.isFinite(value) && recordSourceUpdate && (lastValueTimestamp === void 0 || timestamp > lastValueTimestamp)) {
        valueHistory = [...valueHistory, { timestamp, value }].slice(-import_update_history.UPDATE_HISTORY_SIZE);
      }
    }
    const lastUpdate = (_c = updateHistory.at(-1)) != null ? _c : null;
    const previousUpdate = (_d = updateHistory.at(-2)) != null ? _d : null;
    const updateInterval = lastUpdate === null || previousUpdate === null ? null : lastUpdate - previousUpdate;
    const averageUpdateInterval = (0, import_update_history.averageInterval)(updateHistory);
    const updateTimedOut = (0, import_evaluation.isUpdateTimedOut)(sourceState, watched.staleWarning);
    const sourceChanged = !sameSource || !Object.is(value, previousData.value) || typeof timestamp === "number" && Number.isFinite(timestamp) && typeof previousData.lastUpdate === "number" && Number.isFinite(previousData.lastUpdate) && !duplicateSourceUpdate && timestamp > previousData.lastUpdate;
    const averageValue = (0, import_update_history.timeWeightedAverage)(
      valueHistory,
      watched.staleWarning.enabled ? watched.staleWarning.minutes * 6e4 : void 0
    );
    const limitViolation = this.updateLimitActivationState(
      key,
      watched,
      value,
      sourceState,
      previousData,
      sameSource,
      sourceChanged
    );
    this.limitActivationStates.set(key, limitViolation);
    this.scheduleLimitActivation(device, watched, key, limitViolation);
    const status = this.getWatchedStatus(watched, sourceState, updateTimedOut, key, limitViolation);
    const underlyingStatus = this.getWatchedStatus(watched, sourceState, false, key, limitViolation);
    const unit = await this.getSourceUnit(watched.sourceId);
    const display = status === "invalid" ? `${watched.name}: \u26A0 ${watched.sourceId}` : `${watched.name}: ${value === null ? "\u2014" : `${String(value)}${unit ? ` ${unit}` : ""}`}`;
    const data = {
      sourceId: watched.sourceId,
      value,
      unit,
      status,
      warning: status === "warning",
      alarm: status === "alarm",
      updateTimeout: updateTimedOut,
      lastUpdate,
      previousUpdate,
      updateInterval,
      averageUpdateInterval,
      updateHistory,
      averageValue,
      valueHistory,
      limitViolation
    };
    const stateWrites = [
      this.setStateChangedAsync(`${base}.status`, { val: data.status, ack: true }),
      this.setStateChangedAsync(`${base}.warning`, { val: data.warning, ack: true }),
      this.setStateChangedAsync(`${base}.alarm`, { val: data.alarm, ack: true }),
      this.setStateChangedAsync(`${base}.updateTimeout`, { val: data.updateTimeout, ack: true }),
      this.setStateChangedAsync(`${base}.data.lastUpdate`, { val: data.lastUpdate, ack: true }),
      this.setStateChangedAsync(`${base}.data.previousUpdate`, { val: data.previousUpdate, ack: true }),
      this.setStateChangedAsync(`${base}.data.updateInterval`, { val: data.updateInterval, ack: true }),
      this.setStateChangedAsync(`${base}.data.averageUpdateInterval`, {
        val: data.averageUpdateInterval,
        ack: true
      }),
      this.setStateChangedAsync(`${base}.data.averageValue`, { val: data.averageValue, ack: true }),
      this.setStateChangedAsync(`${base}.data.updateHistory`, {
        val: JSON.stringify(data.updateHistory),
        ack: true
      }),
      this.setStateChangedAsync(`${base}.data.valueHistory`, {
        val: JSON.stringify(data.valueHistory),
        ack: true
      }),
      this.setStateChangedAsync(`${base}.data.limitViolation`, {
        val: JSON.stringify(limitViolation),
        ack: true
      })
    ];
    if (forceRefresh || !sameSource || previousData.sourceId !== watched.sourceId) {
      stateWrites.push(
        this.setStateChangedAsync(`${base}.sourceId`, { val: data.sourceId, ack: true }),
        this.setStateChangedAsync(`${base}.remark`, { val: watched.remark || "", ack: true })
      );
    }
    await Promise.all(stateWrites);
    this.monitoringDataCache.set(base, data);
    this.resetUpdateHistories.delete(base);
    await this.notifyStatusTransition(
      device,
      watched,
      status,
      underlyingStatus,
      data,
      previousData,
      sourceState,
      sameSource
    );
    await this.updateDetailsDisplay(device, watched, status, display, unit, data);
  }
  getRestartNotificationSnapshot(watched, current, previousData, sourceState, sameSource) {
    var _a, _b, _c;
    const previousStatus = previousData.status;
    if (!sameSource || !previousStatus || previousStatus === current.status) {
      return void 0;
    }
    const sourceChangedWhileStopped = typeof (sourceState == null ? void 0 : sourceState.ts) === "number" && Number.isFinite(sourceState.ts) && typeof previousData.lastUpdate === "number" && Number.isFinite(previousData.lastUpdate) && sourceState.ts > previousData.lastUpdate;
    const delayedLimitCompletedWhileStopped = previousStatus === "ok" && (current.status === "warning" || current.status === "alarm") && [
      { since: (_a = previousData.limitViolation) == null ? void 0 : _a.warningSince, delay: watched.warning.responseDelayMinutes },
      { since: (_b = previousData.limitViolation) == null ? void 0 : _b.alarmSince, delay: watched.alarm.responseDelayMinutes }
    ].some(
      (entry) => typeof entry.since === "number" && Number.isFinite(entry.since) && typeof entry.delay === "number" && Number.isFinite(entry.delay) && entry.delay > 0 && entry.since + entry.delay * 6e4 <= Date.now()
    );
    const invalidCompletedWhileStopped = previousStatus === "ok" && (current.status === "invalid" || current.status === "invalidValue") && typeof ((_c = previousData.limitViolation) == null ? void 0 : _c.invalidSince) === "number" && (this.getInvalidResponseTimeSeconds() <= 0 || previousData.limitViolation.invalidSince + this.getInvalidResponseTimeSeconds() * 1e3 <= Date.now());
    if (!sourceChangedWhileStopped && !delayedLimitCompletedWhileStopped && !invalidCompletedWhileStopped) {
      return void 0;
    }
    return {
      status: previousStatus,
      underlyingStatus: previousStatus,
      timedOut: previousStatus === "timeout"
    };
  }
  async notifyStatusTransition(device, watched, status, underlyingStatus, data, previousData, sourceState, sameSource = false) {
    const key = `${device.id}.${watched.id}`;
    const current = {
      status,
      underlyingStatus,
      timedOut: status === "timeout"
    };
    const previous = this.notificationStatuses.get(key);
    this.notificationStatuses.set(key, current);
    const transitionSource = previous || this.getRestartNotificationSnapshot(watched, current, previousData || {}, sourceState, sameSource);
    if (!transitionSource) {
      return;
    }
    const transitions = (0, import_notifications.notificationTransitionsForSnapshots)(transitionSource, current);
    for (const transition of transitions) {
      await this.publishStatusTransition(
        device,
        watched,
        key,
        data,
        transition.category,
        transition.recoveryCause,
        previousData
      );
    }
  }
  getNotificationPreviousValue(watched, category, data, previousData) {
    var _a, _b;
    const limit = category === "deviceWarning" ? watched.warning : category === "deviceAlarm" ? watched.alarm : void 0;
    if (!limit || limit.mode !== "percentage" && limit.mode !== "absolute") {
      return void 0;
    }
    const storedValue = category === "deviceWarning" ? (_a = data.limitViolation) == null ? void 0 : _a.warningPreviousValue : (_b = data.limitViolation) == null ? void 0 : _b.alarmPreviousValue;
    if (typeof storedValue === "number" && Number.isFinite(storedValue)) {
      return storedValue;
    }
    return typeof (previousData == null ? void 0 : previousData.value) === "number" && Number.isFinite(previousData.value) ? previousData.value : void 0;
  }
  async publishStatusTransition(device, watched, key, data, category, recoveryCause, previousData) {
    var _a, _b;
    if (!this.isNotificationEnabled(category)) {
      return;
    }
    if (category === "deviceTimeout" && !watched.staleWarning.enabled) {
      return;
    }
    const base = `devices.${device.id}.${watched.id}`;
    const levelStateId = (0, import_notifications.notificationLevelStateForCategory)(category);
    const configuredLevel = await this.getStateAsync(`${base}.level.${levelStateId}`);
    const outputCategory = (0, import_notifications.notificationCategoryForLevel)(
      configuredLevel == null ? void 0 : configuredLevel.val,
      (0, import_notifications.notificationCategoryForEvent)(category)
    );
    if (!outputCategory) {
      return;
    }
    const templateType = this.getMessageTemplateType(category, recoveryCause);
    const now = Date.now();
    const previousValue = this.getNotificationPreviousValue(watched, category, data, previousData);
    const previousValueText = previousValue === void 0 ? "" : String(previousValue);
    const changeFrom = previousValue === void 0 ? "" : this.localize(
      ` (previous value: ${previousValueText}${data.unit ? ` ${data.unit}` : ""})`,
      ` (vorheriger Wert: ${previousValueText}${data.unit ? ` ${data.unit}` : ""})`
    );
    const messageValues = {
      device: device.name,
      state: watched.name,
      sourceId: watched.sourceId,
      function: watched.function,
      value: data.value === null ? "\u2014" : String(data.value),
      unit: data.unit,
      previousValue: previousValueText,
      changeFrom,
      remark: ((_a = watched.remark) == null ? void 0 : _a.trim()) || "",
      warningLimits: this.formatLimitDescription(watched.warning, data.value, data.unit),
      alarmLimits: this.formatLimitDescription(watched.alarm, data.value, data.unit),
      warningResponseTime: (0, import_message_templates.formatResponseTimeSuffix)(watched.warning.responseDelayMinutes, this.displayLanguage),
      alarmResponseTime: (0, import_message_templates.formatResponseTimeSuffix)(watched.alarm.responseDelayMinutes, this.displayLanguage),
      invalidResponseTime: (0, import_message_templates.formatInvalidResponseTimeSuffix)(
        this.getInvalidResponseTimeSeconds(),
        this.displayLanguage
      ),
      timeoutMinutes: String(watched.staleWarning.minutes),
      lastUpdate: data.lastUpdate === null ? "\u2014" : timestampDisplay(data.lastUpdate),
      triggeredAt: timestampDisplay(now)
    };
    const messageText = renderMessageTemplate(this.getMessageTemplate(templateType), messageValues);
    const notificationTitle = renderMessageTemplate(this.getNotificationTitleTemplate(templateType), messageValues);
    const notificationKey = `${key}|${outputCategory}|${notificationTitle}|${messageText}`;
    const lastSent = this.notificationLastSent.get(notificationKey);
    if (lastSent !== void 0 && now - lastSent < 1e4) {
      return;
    }
    this.notificationLastSent.set(notificationKey, now);
    const messageEvent = {
      type: templateType,
      category: outputCategory,
      title: notificationTitle,
      deviceId: device.id,
      deviceName: device.name,
      stateId: watched.id,
      stateName: watched.name,
      function: watched.function,
      sourceId: watched.sourceId,
      remark: ((_b = watched.remark) == null ? void 0 : _b.trim()) || "",
      value: data.value,
      unit: data.unit,
      triggeredAt: now,
      lastUpdate: data.lastUpdate,
      ...previousValue !== void 0 ? { previousValue } : {},
      ...category === "deviceTimeout" ? { timeoutMinutes: watched.staleWarning.minutes } : {},
      message: messageText
    };
    await this.publishMessageEvent(messageEvent);
  }
  getMessageTemplateType(category, recoveryCause) {
    if (category === "deviceRecovered") {
      switch (recoveryCause) {
        case "timeout":
          return "timeoutRecovered";
        case "invalid":
          return "invalidRecovered";
        default:
          return "recovered";
      }
    }
    const templateTypes = {
      deviceWarning: "warning",
      deviceAlarm: "alarm",
      deviceTimeout: "timeout",
      invalidSource: "invalidSource",
      invalidValue: "invalidValue"
    };
    return templateTypes[category];
  }
  formatLimitDescription(limit, value, unit) {
    if (!limit.enabled) {
      return this.localize("disabled", "deaktiviert");
    }
    if (typeof value === "boolean") {
      return limit.booleanValue === void 0 ? "\u2014" : String(limit.booleanValue);
    }
    if (typeof value !== "number" && limit.min === void 0 && limit.max === void 0) {
      return "\u2014";
    }
    const suffix = unit ? ` ${unit}` : "";
    const min = limit.min === void 0 ? "\u2014" : `${limit.min}${suffix}`;
    const max = limit.max === void 0 ? "\u2014" : `${limit.max}${suffix}`;
    switch (limit.mode) {
      case "below":
        return this.localize(`below ${min}`, `kleiner als ${min}`);
      case "above":
        return this.localize(`above ${max}`, `gr\xF6\xDFer als ${max}`);
      case "outside":
        return this.localize(`outside ${min} - ${max}`, `au\xDFerhalb ${min} - ${max}`);
      case "inside":
        return this.localize(`inside ${min} - ${max}`, `innerhalb ${min} - ${max}`);
      case "percentage": {
        const directions = [];
        if (limit.positiveChangeEnabled && limit.positiveChangePercent !== void 0) {
          directions.push(`+${limit.positiveChangePercent}%`);
        }
        if (limit.negativeChangeEnabled && limit.negativeChangePercent !== void 0) {
          directions.push(`-${limit.negativeChangePercent}%`);
        }
        return directions.length ? this.localize(
          `change by ${directions.join(" or ")} relative to the previous value`,
          `\xC4nderung um ${directions.join(" oder ")} relativ zum vorherigen Wert`
        ) : this.localize("percentage change", "prozentuale \xC4nderung");
      }
      case "absolute": {
        const directions = [];
        if (limit.positiveChangeEnabled && limit.positiveChangeValue !== void 0) {
          directions.push(`+${limit.positiveChangeValue}${suffix}`);
        }
        if (limit.negativeChangeEnabled && limit.negativeChangeValue !== void 0) {
          directions.push(`-${limit.negativeChangeValue}${suffix}`);
        }
        return directions.length ? this.localize(
          `change by ${directions.join(" or ")} relative to the previous value`,
          `\xC4nderung um ${directions.join(" oder ")} relativ zum vorherigen Wert`
        ) : this.localize("absolute change", "absolute \xC4nderung");
      }
    }
    return "\u2014";
  }
  getMessageTemplate(type) {
    const configKeys = {
      warning: "warningMessageTemplate",
      alarm: "alarmMessageTemplate",
      timeout: "timeoutMessageTemplate",
      invalidSource: "invalidSourceMessageTemplate",
      invalidValue: "invalidValueMessageTemplate",
      recovered: "recoveredMessageTemplate",
      timeoutRecovered: "timeoutRecoveredMessageTemplate",
      invalidRecovered: "invalidRecoveredMessageTemplate"
    };
    const configKey = configKeys[type];
    const configured = this.config[configKey];
    const configuredText = translatedText(configured, this.displayLanguage);
    return configuredText && !isBuiltInTemplateValue(configured, DEFAULT_MESSAGE_TEMPLATES[type], LEGACY_DEFAULT_MESSAGE_TEMPLATES[type]) ? configuredText : translatedText(DEFAULT_MESSAGE_TEMPLATES[type], this.displayLanguage) || DEFAULT_MESSAGE_TEMPLATES[type].en;
  }
  getNotificationTitleTemplate(type) {
    const configKeys = {
      warning: "warningTitleTemplate",
      alarm: "alarmTitleTemplate",
      timeout: "timeoutTitleTemplate",
      invalidSource: "invalidSourceTitleTemplate",
      invalidValue: "invalidValueTitleTemplate",
      recovered: "recoveredTitleTemplate",
      timeoutRecovered: "timeoutRecoveredTitleTemplate",
      invalidRecovered: "invalidRecoveredTitleTemplate"
    };
    const configKey = configKeys[type];
    const configured = this.config[configKey];
    const configuredText = translatedText(configured, this.displayLanguage);
    return configuredText && !isBuiltInTemplateValue(
      configured,
      DEFAULT_NOTIFICATION_TITLE_TEMPLATES[type],
      LEGACY_DEFAULT_NOTIFICATION_TITLE_TEMPLATES[type]
    ) ? configuredText : translatedText(DEFAULT_NOTIFICATION_TITLE_TEMPLATES[type], this.displayLanguage) || DEFAULT_NOTIFICATION_TITLE_TEMPLATES[type].en;
  }
  isNotificationEnabled(category) {
    if (category === "invalidValue" && this.invalidValueNotificationsEnabledByMigration) {
      return true;
    }
    const configured = this.config.enabledNotifications;
    return !Array.isArray(configured) || configured.includes(category);
  }
}
if (require.main !== module) {
  module.exports = (options) => new DeviceMonitoring(options);
} else {
  new DeviceMonitoring();
}
//# sourceMappingURL=main.js.map
