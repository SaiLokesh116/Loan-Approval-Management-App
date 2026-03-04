sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("project6.controller.LoanDetail", {

        _sIndex: null,

        onInit: function () {

            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("LoanDetail")
                .attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {

            // Get index from route
            this._sIndex = oEvent.getParameter("arguments").index;

            // Get data from localStorage
            var aLoans = JSON.parse(localStorage.getItem("loanData")) || [];

            var oSelectedLoan = aLoans[this._sIndex];

            if (oSelectedLoan) {
                var oModel = new JSONModel(oSelectedLoan);
                this.getView().setModel(oModel);
            }
        },

        onApprove: function () {

            var aLoans = JSON.parse(localStorage.getItem("loanData")) || [];

            if (aLoans[this._sIndex]) {
                aLoans[this._sIndex].status = "Approved";
                localStorage.setItem("loanData", JSON.stringify(aLoans));
            }

            MessageToast.show("Loan Approved Successfully");

            this._refreshModel(aLoans);
        },

        onReject: function () {

            var aLoans = JSON.parse(localStorage.getItem("loanData")) || [];

            if (aLoans[this._sIndex]) {
                aLoans[this._sIndex].status = "Rejected";
                localStorage.setItem("loanData", JSON.stringify(aLoans));
            }

            MessageToast.show("Loan Rejected");

            this._refreshModel(aLoans);
        },

        _refreshModel: function (aLoans) {

            var oUpdatedLoan = aLoans[this._sIndex];
            var oModel = new JSONModel(oUpdatedLoan);
            this.getView().setModel(oModel);
        },

        onBack: function () {
            this.getOwnerComponent().getRouter().navTo("Admin");
        }

    });
});