// ==UserScript==
// @name            AutoClick Box + AutoClick Point VKPlay
// @name:ru         Автокликер Боксов и Баллов канала VKPlay
// @namespace       https://openuserjs.org/scripts/sx007/AutoClick_Box_+_AutoClick_Point_VKPlay
// @version         0.2.2
// @author          sx007 (Хлибец Иван)
// @description     The script helps to automatically accept VKPlay Box and Point channel
// @description:ru  Скрипт помогает автоматически принимать (получать) VKPlay Бокс и Баллов канала
// @homepage        https://openuserjs.org/scripts/sx007/
// @icon            https://static.vkplay.live/static/favicon.png?v=
// @updateURL       https://github.com/sx007/AutoClick_Box_-_AutoClick_Point_VKPlay/raw/refs/heads/main/AutoClick_Box_+_AutoClick_Point_VKPlay.user.js
// @downloadURL     https://github.com/sx007/AutoClick_Box_-_AutoClick_Point_VKPlay/raw/refs/heads/main/AutoClick_Box_+_AutoClick_Point_VKPlay.user.js
// @supportURL      https://github.com/sx007/AutoClick_Box_-_AutoClick_Point_VKPlay/issues
// @match           https://vkplay.live/*
// @match           *://*.vkplay.live/*
// @match           *://vkplay.live/*
// @match           https://live.vkplay.ru/*
// @match           *://*.vkplay.ru/*
// @match           *://vkplay.ru/*
// @match           https://live.vkvideo.ru/*
// @match           *://*.vkvideo.ru/*
// @match           *://vkvideo.ru/*
// @run-at          document-end
// @grant           none
// @license         MIT
// @copyright       2025, sx007 (https://github.com/sx007)
// ==/UserScript==

(function () {
    'use strict';
    function pressButton() {
		let dateN = new Date();
		var AutoDrop = document.querySelectorAll('button[class*="DropBox_root_"]');
        var AutoPoint = document.querySelectorAll('button[class*="PointActions_buttonBonus_"]');
        var AutoCloseBoxInfo = document.querySelectorAll('div[class*="DropReceived_root_"] button[class*="DropReceived_submitButton"]');
		//AutoDrop
        if (AutoDrop.length >= 1) {
            AutoDrop[0].click();
            console.log(dateN, "Box get!");
		}
        //AutoPoint
        if (AutoPoint.length >= 1) {
            AutoPoint[0].click();
            console.log(dateN, "Point get!");
		}
        //AutoCloseBoxInfo
        if (AutoCloseBoxInfo.length >= 1) {
            AutoCloseBoxInfo[0].click();
            console.log(dateN, "Alert Box close!");
		}
		timeClick();
    }
    function timeClick() {
		setTimeout(function () {
		pressButton();
		}, Math.random() * 1870 + 7600);
    }
    timeClick();
})();
