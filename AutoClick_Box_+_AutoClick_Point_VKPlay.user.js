// ==UserScript==
// @name            AutoClick Box + AutoClick Point VKPlay
// @name:ru         Автокликер Боксов и Баллов канала VKPlay
// @namespace       https://github.com/sx007/AutoClick_Box_-_AutoClick_Point_VKPlay
// @version         0.3.0
// @author          sx007 (Хлибец Иван)
// @description     The script helps to automatically accept VKPlay Box and Point channel
// @description:ru  Скрипт помогает автоматически принимать (получать) VKPlay Бокс и Баллов канала
// @homepage        https://github.com/sx007
// @icon            https://static.vkplay.live/static/favicon.png?v=
// @updateURL       https://github.com/sx007/AutoClick_Box_-_AutoClick_Point_VKPlay/raw/refs/heads/main/AutoClick_Box_+_AutoClick_Point_VKPlay.user.js
// @downloadURL     https://github.com/sx007/AutoClick_Box_-_AutoClick_Point_VKPlay/raw/refs/heads/main/AutoClick_Box_+_AutoClick_Point_VKPlay.user.js
// @supportURL      https://github.com/sx007/AutoClick_Box_-_AutoClick_Point_VKPlay/issues
// @match           *://vkplay.live/*
// @match           *://*.vkplay.live/*
// @match           *://vkplay.ru/*
// @match           *://*.vkplay.ru/*
// @match           *://vkvideo.ru/*
// @match           *://*.vkvideo.ru/*
// @run-at          document-end
// @grant           none
// @license         MIT
// @copyright       2026, sx007 (https://github.com/sx007)
// ==/UserScript==

(function() {
    'use strict';

    const configMutat = {
        childList: true,
        subtree: true
    };

    const log = (msg) => console.log(`[${new Date().toLocaleTimeString()}] ${msg}`);
    //Клик
    const safeClick = (button, successMsg, errorMsg) => {
        try {
            button.click();
            log(successMsg);
        } catch (err) {
            console.error(errorMsg, err);
        }
    };

    const checkAndClick = () => {
        //Сбор боксов
        document.querySelectorAll('button[class*="DropBox_root_"]').forEach(button => {
            if (!button.dataset.clicked) {
                button.dataset.clicked = "true";
                safeClick(
                    button,
                    "Box get! (Бокс получен)",
                    "Ошибка при клике на бокс:"
                );
            }
        });

        //Сбор бонусных баллов (AutoPoint)
        document.querySelectorAll('button[class*="PointActions_buttonBonus_"]').forEach(button => {
            if (button.offsetParent !== null && !button.dataset.cooldown) {
                button.dataset.cooldown = "true";
                setTimeout(() => { delete button.dataset.cooldown; }, 3000);

                safeClick(
                    button,
                    "Point get! (Бонусные баллы собраны)",
                    "Ошибка при клике на баллы:"
                );
            }
        });

        //Закрытие окна уведомления о получении дропа
        document.querySelectorAll('div[class*="DropReceived_root_"] button[class*="DropReceived_submitButton"]').forEach(button => {
            if (!button.dataset.clicked) {
                button.dataset.clicked = "true";
                setTimeout(() => {
                    if (button && document.body.contains(button)) {
                        safeClick(
                            button,
                            "Alert Box close! (Окно уведомления закрыто)",
                            "Ошибка при закрытии уведомления:"
                        );
                    }
                }, 1000);
            }
        });
    };


    const onMutate = (mutationsList) => {
        for (const mutation of mutationsList) {
            if (mutation.addedNodes.length > 0) {
                checkAndClick();
                break;
            }
        }
    };

    if (typeof MutationObserver !== 'undefined') {
        console.log("MutationObserver поддерживается браузером");
		//Проверяем сразу при загрузке страницы
        checkAndClick();
        const observer = new MutationObserver(onMutate);
        observer.observe(document.body, configMutat);
    }
})();
