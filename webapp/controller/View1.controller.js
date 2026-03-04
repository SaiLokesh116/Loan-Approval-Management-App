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

        // ================= INIT =================
        onInit: function () {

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
            alignItems: "Center",          // 👈 Horizontal Center
            justifyContent: "Center",      // 👈 Vertical Center
            width: "100%",
            items: [

                new Button({
                    text: "Admin",
                    width: "150px",         // 👈 Same width for both
                    class: "sapUiSmallMarginBottom",
                    press: function () {
                        oRoleDialog.close();
                        that._openSignUpForm("Admin");
                    }
                }),

                new Button({
                    text: "User",
                    width: "150px",
                    press: function () {
                        oRoleDialog.close();
                        that._openSignUpForm("User");
                    }
                })
            ]
        }),
        endButton: new Button({
            text: "Cancel",
            press: function () {
                oRoleDialog.close();
            }
        })
    });

    oRoleDialog.open();
},

        // ================= SIGN UP FORM =================
        _openSignUpForm: function (sRole) {

            var that = this;

            var oName = new Input();
            var oMail = new Input();
            var oPass = new Input({ type: "Password" });

            var oDialog = new Dialog({
                title: sRole + " Sign Up",
                contentWidth: "400px",
                textalign:"center",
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

                        var sName = oName.getValue();
                        var sMail = oMail.getValue();
                        var sPass = oPass.getValue();

                        // -------- FIELD VALIDATION --------
                        if (!sName || !sMail || !sPass) {
                            MessageToast.show("All fields are mandatory!");
                            return;
                        }

                        var oModel = that.getView().getModel();
                        var aUsers = oModel.getProperty("/users");

                        // -------- DUPLICATE CHECK --------
                        var bExists = aUsers.some(function (u) {
                            return u.mail === sMail;
                        });

                        if (bExists) {
                            MessageToast.show("Email already registered!");
                            return;
                        }

                        // -------- SAVE USER --------
                        var oNewUser = {
                            role: sRole,
                            name: sName,
                            mail: sMail,
                            password: sPass
                        };

                        aUsers.push(oNewUser);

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

                        var sMail = oMail.getValue();
                        var sPass = oPass.getValue();

                        if (!sMail || !sPass) {
                            MessageToast.show("Enter Mail & Password");
                            return;
                        }

                        var aUsers = that.getView().getModel().getProperty("/users");

                        var oUser = aUsers.find(function (u) {
                            return u.mail === sMail &&
                                   u.password === sPass;
                        });

                        if (oUser) {

                            MessageToast.show("Login Successful");

                            // -------- SESSION STORE --------
                            localStorage.setItem("loggedInUser", JSON.stringify(oUser));

                            // -------- SESSION MODEL --------
                            var oSessionModel = new JSONModel(oUser);
                            that.getOwnerComponent().setModel(oSessionModel, "session");

                            oDialog.close();

                            // -------- ROLE BASED NAVIGATION --------
                            if (oUser.role === "Admin") {
                                that.getOwnerComponent().getRouter().navTo("RouteAdmin");
                            } else {
                                that.getOwnerComponent().getRouter().navTo("RouteUser");
                            }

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