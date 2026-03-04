sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("project6.controller.Admin", {

        onInit: function () {
            this.loadLoanData();
        },

        loadLoanData: function () {

            // Get data from localStorage
            var loanData = JSON.parse(localStorage.getItem("loanApplications")) || [];

            // Create JSON Model
            var oModel = new JSONModel({
                loans: loanData
            });

            this.getView().setModel(oModel);
        },

        onRefresh: function () {
            this.loadLoanData();
            MessageToast.show("Loan data refreshed");
        },
        onItemPress: function (oEvent) {

    var selectedItem = oEvent.getParameter("listItem");
    var context = selectedItem.getBindingContext();
    var selectedData = context.getObject();

    localStorage.setItem("selectedLoan", JSON.stringify(selectedData));

    this.getOwnerComponent().getRouter().navTo("LoanDetail");
},

        onLogout: function () {
            localStorage.removeItem("loggedInUser");
            this.getOwnerComponent().getRouter().navTo("RouteView1");
        }

    });
});