sap.ui.define([
    "./BaseController",
    "sap/ui/core/Fragment",
    "sap/ui/export/Spreadsheet",
    "sap/ui/model/json/JSONModel"
], (BaseController, Fragment, Spreadsheet, JSONModel) => {
    "use strict";

    let FileObject;
    const mFileUploader = { "FileName": "", "FileContent": "", "MIMEType": "" };

    return BaseController.extend("zcantu.zcareqmasscrt.controller.PurchaseRequisitionMass", {
        onInit() {
            this._initViewModel();
        },

        _initViewModel: function () {
            let oViewModel = {
                busy: false
            }

            this.setModel(new JSONModel(oViewModel), "viewModel")
        },

        async CreateDialogMessage() {
            this.DialogMessage ??= await this.loadFragment({ name: "zcantu.zcareqmasscrt.fragment.Message" });
        },

        onDownloadTemplate: function () {
            let that, aCols, oSettings, oSheet, collectionRecord;

            that = this;
            aCols = that._createColumnTeplate();
            collectionRecord = that._buildModelTemplate();

            oSettings = {
                workbook: { columns: aCols },
                dataSource: collectionRecord,
                fileName: that._getResourceBundle().getText('templateName'),
                worker: false
            };

            oSheet = new Spreadsheet(oSettings);
            oSheet.build().finally(function () {
                oSheet.destroy();
            });

        },

        onCreateReqMass: function () {
            const that = this;
            const oView = this.getView();
            const oModel = new sap.ui.model.odata.v2.ODataModel("/sap/opu/odata/sap/ZGWCA_REQUISITION_CREATE_MASS_SRV/");

            if (!mFileUploader.FileName) {
                sap.m.MessageBox.error(that._getResourceBundle().getText("ErrorUpload"));
                return;
            }

            const sKeyPath = oModel.createKey("/RequisitionCreateSet", {
                IFileName: mFileUploader.FileName,
                IFileContent: mFileUploader.FileContent,
                IMimeType: mFileUploader.MIMEType
            });

            oModel.read(sKeyPath, {
                success: function (oData) {
                    oView.byId("MessageViewDialogId").addItem(new sap.m.MessageItem({
                        title: oData.EReturn.Message,
                        type: sap.ui.core.MessageType.Success,
                        description: oData.EReturn.Message,
                        subtitle: oData.EReturn.Message
                    }));
                    oView.byId("MessageDialogId").open();
                },
                error: function (oError) {
                    oView.byId("MessageViewDialogId").addItem(new sap.m.MessageItem({
                        title: oError.responseText,
                        type: sap.ui.core.MessageType.Error,
                        description: oError.responseText,
                        subtitle: oError.responseText
                    }));
                    oView.byId("MessageDialogId").open();
                }
            });
        },

        onUpload: function (oEvent) {
            
            let that = this;
            let oView = this.getView();
            let oModel = new sap.ui.model.odata.v2.ODataModel("/sap/opu/odata/sap/ZGWCA_REQUISITION_CREATE_MASS_SRV/");

            if (mFileUploader.FileName === "") {
                sap.m.MessageBox.error(that._getResourceBundle().getText('ErrorUpload'));
                return;
            };

            this.CreateDialogMessage();

            const oFilterFileName = new sap.ui.model.Filter("IFileName", sap.ui.model.FilterOperator.EQ, mFileUploader.FileName);
            const oFilterFileContent = new sap.ui.model.Filter("IFileContent", sap.ui.model.FilterOperator.EQ, mFileUploader.FileContent);
            const oFilterMIMEType = new sap.ui.model.Filter("IMimeType", sap.ui.model.FilterOperator.EQ, mFileUploader.MIMEType);
            const aFilterFileUpload = new sap.ui.model.Filter({
                filters: [oFilterFileName, oFilterFileContent, oFilterMIMEType],
                and: true
            });

            oModel.read("/FileUploadSet", {
                filters: [aFilterFileUpload],
                success: function (oResult) {
                    that._buildModelTables(oResult.results);
                    that._buildRowsTables();
                },
                error: function (oError) {
                    oView.byId("MessageViewDialogId").addItem(new sap.m.MessageItem({
                        title: that._getResourceBundle().getText('MessageErrorTitle'),
                        type: sap.ui.core.MessageType.error,
                        description: jQuery.parseXML(oError.responseText).querySelector("message").textContent,
                        subtitle: jQuery.parseXML(oError.responseText).querySelector("message").textContent
                    }));
                    oView.byId("MessageDialogId").open();
                }
            });
        },

        onHandleChange: function (oEvent) {
            this.byId("FileUploader").upload();
            FileObject = oEvent.getParameters("files").files[0];
        },

        onFilenameLengthExceed: function (oEvent) {
            sap.m.MessageBox.error(this._getResourceBundle().getText("MaximumFilenameLength"));
        },

        onHandleComplete: function () {

            const that = this;
            const oFileUpload = this.byId("FileUploader");
            const FileName = oFileUpload.getValue();

            this.byId('ButtonCreateRequisitionMass').setEnabled(false);
            this.getView().byId('TableUpload').setModel();
            this.getView().byId('TableUpload').bindRows("/");
            this.getView().byId('TableUpload').setShowOverlay(false);

            if (FileObject) {
                const reader = that._newFileReader();
                reader.onload = function (e) {
                    const oBase64 = e.target.result; 
                    mFileUploader.FileName = FileName;
                    mFileUploader.FileContent = oBase64.split(",")[1];         
                    mFileUploader.MIMEType = oBase64.split(";")[0].substring(5);
                    sap.m.MessageToast.show(that._getResourceBundle().getText("UploadSuccess"));
                };
                reader.readAsDataURL(FileObject);
            }

          this.getView().getModel("viewModel").setProperty("/busy", false)
        },

        onMessageBeginButton: function () {
            this.byId("MessageDialogId").close();
        },
    });
});