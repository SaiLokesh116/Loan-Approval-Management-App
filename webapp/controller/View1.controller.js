sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/Dialog",
    "sap/m/Button",
    "sap/m/VBox",
    "sap/m/Label",
    "sap/m/Input",
    "sap/m/MessageToast"
], function (Controller, JSONModel, Dialog, Button, VBox, Label, Input, MessageToast) {
    "use strict";

    return Controller.extend("project6.controller.View1", {

        onInit: function () {

            // Load users from localStorage
            var aUsers = JSON.parse(localStorage.getItem("users")) || [];

            var oModel = new JSONModel({
                users: aUsers
            });

            this.getView().setModel(oModel);
        },

        // ================= SIGN UP =================
        onSignUpPress: function () {

            var that = this;

            var oRoleDialog = new Dialog({
                title: "Select Role",
                content: new VBox({
                    items: [

                        new Button({
                            text: "Admin",
                            press: function () {
                                oRoleDialog.close();
                                that._openSignUpForm("Admin");
                            }
                        }),

                        new Button({
                            text: "User",
                            press: function () {
                                oRoleDialog.close();
                                that._openSignUpForm("User");
                            }
                        })
                    ]
                })
            });

            oRoleDialog.open();
        },

        _openSignUpForm: function (sRole) {

            var that = this;

            var oName = new Input();
            var oMail = new Input();
            var oPass = new Input({ type: "Password" });

            var oDialog = new Dialog({
                title: sRole + " Sign Up",
                contentWidth: "400px",
                content: new VBox({
                    items: [

                        new Label({ text: "Name" }),
                        oName,

                        new Label({ text: "Mail ID" }),
                        oMail,

                        new Label({ text: "Password" }),
                        oPass
                    ]
                }),

                beginButton: new Button({
                    text: "Register",
                    type: "Emphasized",
                    press: function () {

                        var oModel = that.getView().getModel();
                        var aUsers = oModel.getProperty("/users");

                        aUsers.push({
                            role: sRole,
                            name: oName.getValue(),
                            mail: oMail.getValue(),
                            password: oPass.getValue()
                        });

                        oModel.setProperty("/users", aUsers);

                        localStorage.setItem("users", JSON.stringify(aUsers));

                        MessageToast.show("Registered Successfully");

                        oDialog.close();
                    }
                }),

                endButton: new Button({
                    text: "Cancel",
                    press: function () {
                        oDialog.close();
                    }
                })
            });

            oDialog.open();
        },

        // ================= LOGIN =================
        onLoginPress: function () {

            var that = this;

            var oMail = new Input();
            var oPass = new Input({ type: "Password" });

            var oDialog = new Dialog({
                title: "Login",
                contentWidth: "400px",
                content: new VBox({
                    items: [

                        new Label({ text: "Mail ID" }),
                        oMail,

                        new Label({ text: "Password" }),
                        oPass
                    ]
                }),

                beginButton: new Button({
                    text: "Login",
                    type: "Emphasized",
                    press: function () {

                        var aUsers = that.getView().getModel().getProperty("/users");

                        var bFound = aUsers.find(function (u) {
                            return u.mail === oMail.getValue() &&
                                   u.password === oPass.getValue();
                        });

                        if (bFound) {

                            MessageToast.show("Login Successful");

                            oDialog.close();

                            that.getOwnerComponent()
                                .getRouter()
                                .navTo("RouteWelcome");

                        } else {
                            MessageToast.show("Invalid Credentials");
                        }
                    }
                }),

                endButton: new Button({
                    text: "Cancel",
                    press: function () {
                        oDialog.close();
                    }
                })
            });

            oDialog.open();
        }

    });
});