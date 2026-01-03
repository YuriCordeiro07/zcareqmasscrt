/*global QUnit*/

sap.ui.define([
	"zcantu/zcareqmasscrt/controller/PurchaseRequisitionMass.controller"
], function (Controller) {
	"use strict";

	QUnit.module("PurchaseRequisitionMass Controller");

	QUnit.test("I should test the PurchaseRequisitionMass controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
