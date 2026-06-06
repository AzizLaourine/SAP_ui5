sap.ui.define(function () {
	"use strict";

	return {
		name: "QUnit test suite for the UI5 Application: com.uit.mla.tp1",
		defaults: {
			page: "ui5://test-resources/com/uit/mla/tp1/Test.qunit.html?testsuite={suite}&test={name}",
			qunit: {
				version: 2
			},
			sinon: {
				version: 1
			},
			ui5: {
				language: "EN",
				theme: "sap_horizon"
			},
			coverage: {
				only: "com/uit/mla/tp1/",
				never: "test-resources/com/uit/mla/tp1/"
			},
			loader: {
				paths: {
					"com/uit/mla/tp1": "../"
				}
			}
		},
		tests: {
			"unit/unitTests": {
				title: "Unit tests for com.uit.mla.tp1"
			},
			"integration/opaTests": {
				title: "Integration tests for com.uit.mla.tp1"
			}
		}
	};
});
