sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, JSONModel, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("project6.controller.User", {

        onInit: function () {
            var oModel = new JSONModel({
                loggedUser: localStorage.getItem("loggedInUser") || "User",
                loanType: "",
                loanAmount: "",
                emiAmount: "",
                fullName: "",
                creditScore: "",
                contactNumber: "",
                bankAccount: "",
                bankIFSC: "",
                bankBranch: ""
            });

            this.getView().setModel(oModel);
        },

        onNewLoanPress: function () {
            this.byId("loanSection").setVisible(true);
        },

        onAmountChange: function (oEvent) {
            var amount = parseFloat(oEvent.getParameter("value")) || 0;
            var emi = amount > 0 ? (amount / 12).toFixed(2) : "";
            this.getView().getModel().setProperty("/emiAmount", emi);
        },

        onSubmitLoan: function () {

            var oModel = this.getView().getModel();

            var loanData = {
                fullName: oModel.getProperty("/fullName"),
                creditScore: oModel.getProperty("/creditScore"),
                contactNumber: oModel.getProperty("/contactNumber"),
                bankAccount: oModel.getProperty("/bankAccount"),
                bankIFSC: oModel.getProperty("/bankIFSC"),
                bankBranch: oModel.getProperty("/bankBranch"),
                loanType: oModel.getProperty("/loanType"),
                loanAmount: oModel.getProperty("/loanAmount"),
                emiAmount: oModel.getProperty("/emiAmount"),
                submittedBy: oModel.getProperty("/loggedUser"),
                submittedDate: new Date().toLocaleString()
            };

            // Validation
            for (var key in loanData) {
                if (!loanData[key]) {
                    MessageToast.show("Please fill all required fields");
                    return;
                }
            }

            // Get existing loans from localStorage
            var existingLoans = JSON.parse(localStorage.getItem("loanApplications")) || [];

            // Add new loan
            existingLoans.push(loanData);

            // Save back to localStorage
            localStorage.setItem("loanApplications", JSON.stringify(existingLoans));

            // Success Popup with Tick
            MessageBox.success("Your loan form has been submitted successfully!", {
                title: "Success",
                actions: [MessageBox.Action.OK],
                onClose: function () {
                    // Clear form after success
                    oModel.setProperty("/fullName", "");
                    oModel.setProperty("/creditScore", "");
                    oModel.setProperty("/contactNumber", "");
                    oModel.setProperty("/bankAccount", "");
                    oModel.setProperty("/bankIFSC", "");
                    oModel.setProperty("/bankBranch", "");
                    oModel.setProperty("/loanType", "");
                    oModel.setProperty("/loanAmount", "");
                    oModel.setProperty("/emiAmount", "");
                }
            });
        },

        onCancelLoan: function () {
            this.byId("loanSection").setVisible(false);

            var oModel = this.getView().getModel();
            oModel.setProperty("/fullName", "");
            oModel.setProperty("/creditScore", "");
            oModel.setProperty("/contactNumber", "");
            oModel.setProperty("/bankAccount", "");
            oModel.setProperty("/bankIFSC", "");
            oModel.setProperty("/bankBranch", "");
            oModel.setProperty("/loanType", "");
            oModel.setProperty("/loanAmount", "");
            oModel.setProperty("/emiAmount", "");
        },

        onLogout: function () {
            localStorage.removeItem("loggedInUser");
            this.getOwnerComponent().getRouter().navTo("RouteView1");
        }

    });
});