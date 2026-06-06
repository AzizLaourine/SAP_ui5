sap.ui.define(
	[
		"./BaseController",
		"sap/m/MessageBox",
		"sap/m/MessageToast",
		"sap/m/MessagePopover",
		"sap/m/MessageItem",
		"sap/ui/model/json/JSONModel",
	],
	function (
		BaseController,
		MessageBox,
		MessageToast,
		MessagePopover,
		MessageItem,
		JSONModel,
	) {
		"use strict";
		return BaseController.extend("com.uit.mla.tp1.controller.Main", {
			onInit: function () {
				this._initMessagePopover();

				const oModel = new JSONModel({
					// ── Formulaire avancé (3b.1) ─────────────────────
					form: {
						city: "Paris",
						quantity: 1,
						notes: "",
					},

					// ── Données de validation (3b.2) ─────────────────
					validation: {
						firstName: "",
						lastName: "",
						email: "",
						phone: "",
					},




					// ── Table avec tri interactif (3b.4) ─────────────
					sortableProducts: [
						{
							name: "Laptop Pro 15",
							ref: "LP-15",
							category: "Informatique",
							price: 1299.99,
							stock: 23,
						},
						{
							name: "Wireless Mouse",
							ref: "WM-01",
							category: "Accessoires",
							price: 29.99,
							stock: 120,
						},
						{
							name: "Mechanical KB",
							ref: "KB-MX",
							category: "Accessoires",
							price: 149.9,
							stock: 8,
						},
						{
							name: '4K Monitor 27"',
							ref: "MON-4K",
							category: "Écrans",
							price: 649.0,
							stock: 15,
						},
						{
							name: "USB-C Hub 7-en-1",
							ref: "HUB-7C",
							category: "Accessoires",
							price: 49.9,
							stock: 6,
						},
						{
							name: "Webcam HD 1080p",
							ref: "CAM-HD",
							category: "Périphériques",
							price: 89.0,
							stock: 0,
						},
						{
							name: "SSD Externe 1To",
							ref: "SSD-EXT",
							category: "Stockage",
							price: 119.99,
							stock: 34,
						},
					],



				});
				this.getView().setModel(oModel);

				
			},
			sayHello: function () {
				MessageBox.show("Hello World!");
			},
			onFieldChange: function (oEvent) {
				const oInput = oEvent.getSource();
				const sValue = oEvent.getParameter("value") || "";

				if (!sValue.trim()) {
					oInput.setValueState("Error");
					oInput.setValueStateText("Champ obligatoire");
				} else {
					oInput.setValueState("None");
					oInput.setValueStateText("");
				}
			},
			onResetValidation: function () {
				const aFields = ["valFirstName", "valLastName", "valEmail", "valPhone"];

				aFields.forEach((sId) => {
					const oInput = this.byId(sId);
					if (oInput) {
						oInput.setValue("");
						oInput.setValueState("None");
						oInput.setValueStateText("");
					}
				});
				MessageToast.show("Formulaire réinitialisé.");
			},
			onOpenMessagePopover: function (oEvent) {
				this._oMessagePopover.toggle(oEvent.getSource());
			},

			// ════════════════════════════════════════════════════
			// 3b.5 — FEEDBACK & MESSAGEPOPOVER
			// ════════════════════════════════════════════════════

			/**
			 * _initMessagePopover — Crée le MessagePopover (une seule fois)
			 * Le MessagePopover liste tous les messages/erreurs en un seul endroit.
			 * Il s'ouvre au clic sur le bouton dans la Toolbar.
			 */
			_initMessagePopover: function () {
				this._oMessagePopover = new MessagePopover({
					items: {
						path: "/messages",
						template: new MessageItem({
							title: "{title}",
							description: "{description}",
							type: "{type}",
							subtitle: "{subtitle}",
						}),
					},
					activeTitlePress: function () {
						MessageToast.show("Navigation vers le champ concerné");
					},
				});

				// Lier le MessagePopover à la vue pour qu'il hérite du modèle
				this.getView().addDependent(this._oMessagePopover);
			},

			/**
			 * _updateMessages — Met à jour la liste des messages du popover
			 * @param {string[]} aErrors - Tableau de messages d'erreur
			 */
			_updateMessages: function (aErrors) {
				const oModel = this.getView().getModel();
				const aMessages = aErrors.map(function (sError) {
					return {
						title: sError,
						type: "Error",
						description: "Veuillez corriger ce champ pour continuer.",
						subtitle: "Validation",
					};
				});

				oModel.setProperty("/messages", aMessages);
				oModel.setProperty("/hasErrors", aMessages.length > 0);
				oModel.setProperty("/hasWarnings", false);
			},

			// ── Patterns MessageBox ──────────────────────────────
			onShowToast: function () {
				MessageToast.show("MessageToast — disparaît après 3 secondes.", {
					duration: 3000,
				});
			},

			onShowInfo: function () {
				MessageBox.information(
					"MessageBox.information — bloquant, nécessite une action.",
					{
						title: "Information",
					},
				);
			},

			onShowWarning: function () {
				MessageBox.warning(
					"MessageBox.warning — avertissement avant action critique.",
					{
						title: "Avertissement",
						actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
						onClose: function (sAction) {
							MessageToast.show("Vous avez choisi : " + sAction);
						},
					},
				);
			},

			onShowError: function () {
				MessageBox.error(
					"MessageBox.error — erreur bloquante, action impossible.",
					{
						title: "Erreur",
					},
				);
			},

			onShowConfirm: function () {
				MessageBox.confirm("Confirmer cette action ?", {
					title: "Confirmation",
					actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
					emphasizedAction: MessageBox.Action.OK,
					onClose: function (sAction) {
						if (sAction === MessageBox.Action.OK) {
							MessageToast.show("Action confirmée !");
						} else {
							MessageToast.show("Action annulée.");
						}
					},
				});
			},
			onValidateAndSave: function () {
				let bValid = true;
				const aErrors = [];

				const aRequired = [
					{ id: "valFirstName", label: "Prénom" },
					{ id: "valLastName", label: "Nom" },
					{ id: "valEmail", label: "Email" },
				];
				aRequired.forEach(
					function (oField) {
						const oInput = this.byId(oField.id);
						const sValue = oInput.getValue().trim();

						if (!sValue) {
							oInput.setValueState("Error");
							oInput.setValueStateText("Champ obligatoire");

							aErrors.push(oField.label + " : Champ obligatoire");
							bValid = false;
						}
					}.bind(this),
				);
				this._updateMessages(aErrors);
				if (bValid) {
					MessageBox.success("Saved successfully", {
						onClose: function () {
							this.onResetValidation();
						}.bind(this),
					});
				} else {
					this._oMessagePopover.openBy(this.byId("messagePopoverBtn"));
					MessageToast.show("Erreur dans le formulaire");
				}
			},
		});
	},
);
