sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/export/library"
], function (Controller, Library) {
    "use strict";

    return Controller.extend("zcantu.zcareqmasscrt.controller.BaseController", {
        EdmType: Library.EdmType,

        onInit: function () { },

        _newFileReader: function () { return new FileReader(); },

        _getModel: function (sName) { return this.getView().getModel(sName); },

        _getResourceBundle: function () {
            return this.getOwnerComponent().getModel("i18n").getResourceBundle();
        },

        _buildModelTables: function (oModelTableUpload) {
            let oTextTableUpload;

            const oModelCreate = new Array();

            oTextTableUpload = this._getResourceBundle().getText('IconTabTableUploadNew');

            // this.getView().byId("IconTableUpload").setText(oTextTableUpload + ' (' + oModelTableUpload.length + ')');

            oModelTableUpload.forEach(el => {
                if (el.Error !== "X") {
                    let parts = el.ReqCreate.split(";");

                    oModelCreate.push({
                        "Sequence": parts[0] || "",
                        "PurchasingDocType": parts[1] || "",
                        "AccountAssignmentCategory": parts[2] || "",
                        "Material": parts[3] || "",
                        "PurchaseReQuantity": parts[4] || "",
                        "Currence": parts[5] || "",
                        "Plant": parts[6] || "",
                        "PurchasingGroup": parts[7] || "",
                        "Requester": parts[8] || "",
                        "AccountNumber": parts[9] || "",
                        "NetValue": parts[10] || "",
                        "CostCenter": parts[11] || ""
                    })
                };
            });

            //this._getModel("CreateReqMass").setData(oModelTableUpload);
            this._getModel("TableUpload").setData(oModelCreate);
        },

        _buildRowsTables: function () {
            const oModelCreate = this._getModel("TableUpload").getData();

            if (oModelCreate.length > 0) { this.byId('ButtonCreateRequisitionMass').setEnabled(true); };

            this.getView().byId('TableUpload').setModel(this._getModel('TableUpload'));
            this.getView().byId('TableUpload').bindRows("/");
            this.getView().byId('TableUpload').setShowOverlay(false);
        },

        _buildModelTemplate: function () {
            let oModel = [];

            oModel.push({
                "Sequence": "1",
                "PurchasingDocType": "ZIMP",
                "AccountAssignmentCategory": "k",
                "Material": "16001058",
                "PurchaseReQuantity": "10",
                "Currence": "BRL",
                "Plant": "4201",
                "PurchasingGroup": "GCI",
                "Requester": "Importação",
                "AccountNumber": "1639060",
                "NetValue": "380.00",
                "CostCenter": "C420110011"
            });

            return oModel;
        },

        _createColumnTeplate: function () {
            const that = this;
            const aCols = [];

            aCols.push({
                label: that._getResourceBundle().getText('Sequence'),
                property: 'Sequence'
            });

            aCols.push({
                label: that._getResourceBundle().getText('PurchasingDocType'),
                property: 'PurchasingDocType'
            });

            aCols.push({
                label: that._getResourceBundle().getText('AccountAssignmentCategory'),
                property: 'AccountAssignmentCategory'
            });

            aCols.push({
                label: that._getResourceBundle().getText('Material'),
                property: 'Material'
            });

            aCols.push({
                label: that._getResourceBundle().getText('PurchaseReQuantity'),
                property: 'PurchaseReQuantity'
            });

            aCols.push({
                label: that._getResourceBundle().getText('Currence'),
                property: 'Currence'
            });

            aCols.push({
                label: that._getResourceBundle().getText('Plant'),
                property: 'Plant'
            });

            aCols.push({
                label: that._getResourceBundle().getText('PurchasingGroup'),
                property: 'PurchasingGroup'
            });

            aCols.push({
                label: that._getResourceBundle().getText('Requester'),
                property: 'Requester'
            });

            aCols.push({
                label: that._getResourceBundle().getText('AccountNumber'),
                property: 'AccountNumber'
            });

            aCols.push({
                label: that._getResourceBundle().getText('NetValue'),
                property: 'NetValue'
            });

            aCols.push({
                label: that._getResourceBundle().getText('CostCenter'),
                property: 'CostCenter'
            });

            return aCols;
        },
        
        setModel: function (oModel, sName) {
            return this.getView().setModel(oModel, sName);
        },

    });
});