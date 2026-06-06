sap.ui.define([
	"./BaseController",
	"sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
], function (BaseController, JSONModel,MessageToast) {
	"use strict";

	return BaseController.extend("com.uit.mla.tp1.controller.App", {

onInit: function () {
			this.getView().addStyleClass(
				this.getOwnerComponent().getContentDensityClass()
			);
			console.log("init");
			const oModel = new JSONModel();
			oModel.setData({
				form:
					{
					quantity : 1
				},
				products: [
					{
						id: 1,
						name: "Laptop",
						quantity:5,
						price: 999
					},
					{
						id: 2,
						name: "Keyboard",
						quantity:50,
						price: 79
					}
				],
				count: 2
			});
			this._oBundle = this.getResourceBundle();
		    const sMsg = this._oBundle.getText("msgHello", ["Alice"]);
			console.log(sMsg);
			// affichier price champ mou3ayen
			this.getView().setModel(oModel,"oModel");
				const iPrice = oModel.getProperty("/products/0/price");
				console.log(iPrice);
				//2
				//oModel.getProperty("/items").map( variable => variable.price)
				//3
				//oModel.getProperty("/items").filter( variable => variable.price >30)
			const oModel2 = new JSONModel();
			oModel2.setData({
				user: {
					name: "aziz",
					email: "aziz@gmail.com",
					lastname:"laourine",
					age: 50
				}
			});
			
			this.getView().setModel(oModel2,"oModel2");

			const sEmail = oModel2.getProperty("/user/email");
            MessageToast.show(sEmail ? "Email : " + sEmail : "Email non renseigné");
			$(".sapMMessageToast").addClass("myMessageToast");
		},

		/*onPressButton:function(){
			 MessageToast.show("Hello world !" , {duration:3000});
			 $(".sapMMessageToast").addclass("sapMMessageToastRed");
		},*/


		onAfterRendering: function () {
			console.log("onAfterRendering");
			this.onGetUser();
		},

		onBeforeRendering: function () {
			console.log("onBeforeRendering");
		},
		onGetUser:function(){
			const  oModel2 = this.getView().getModel("oModel2");
			oModel2.setProperty("/user/name", "aziz");
			const  oUser = oModel2.getProperty("/user/name");
			console.log("User:",oUser);
		},
	});
});
