import Swal from "sweetalert2";

const BRAND_PRIMARY = "#457A4C";
const BRAND_DANGER = "#dc2626";
const BRAND_MUTED = "#6b7280";

export const AppAlert = {
  // Generic success alert
  success: (title: string, text?: string) => {
    return Swal.fire({
      icon: "success",
      title,
      text,
      background: "#ffffff",
      color: "#000000",
      iconColor: BRAND_PRIMARY,
      timer: 3000,
      timerProgressBar: true,
      showConfirmButton: false,
    });
  },

  // Generic error alert
  error: (title: string, text?: string) => {
    return Swal.fire({
      icon: "error",
      title,
      text,
      background: "#ffffff",
      color: "#000000",
      showConfirmButton: true,
      confirmButtonText: "Okay",
      confirmButtonColor: BRAND_PRIMARY,
    });
  },

  // Confirmation alert for deletes
  confirmDelete: async (itemName: string = "this item") => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: `You are about to delete ${itemName}. This action cannot be undone.`,
      icon: "warning",
      background: "#ffffff",
      color: "#000000",
      showCancelButton: true,
      confirmButtonColor: BRAND_DANGER,
      cancelButtonColor: BRAND_MUTED,
      confirmButtonText: "Yes, delete it!",
    });
    return result.isConfirmed;
  },

  // Confirmation alert for banning/blocking a user
  confirmBan: async (userName: string = "this user") => {
    const result = await Swal.fire({
      title: "Ban User?",
      text: `You are about to ban ${userName}. They will no longer be able to access the platform.`,
      icon: "warning",
      background: "#ffffff",
      color: "#000000",
      showCancelButton: true,
      confirmButtonColor: BRAND_DANGER,
      cancelButtonColor: BRAND_MUTED,
      confirmButtonText: "Yes, Ban User",
      cancelButtonText: "Cancel",
    });
    return result.isConfirmed;
  },

  // Confirmation alert for unbanning/unblocking a user
  confirmUnban: async (userName: string = "this user") => {
    const result = await Swal.fire({
      title: "Unban User?",
      text: `You are about to unban ${userName}. They will regain access to the platform.`,
      icon: "question",
      background: "#ffffff",
      color: "#000000",
      iconColor: BRAND_PRIMARY,
      showCancelButton: true,
      confirmButtonColor: BRAND_PRIMARY,
      cancelButtonColor: BRAND_MUTED,
      confirmButtonText: "Yes, Unban User",
      cancelButtonText: "Cancel",
    });
    return result.isConfirmed;
  },

  // Confirmation alert for updating data
  updateAnyData: async (itemName: string = "this item") => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: `You are about to update ${itemName}. This action cannot be undone.`,
      icon: "warning",
      background: "#ffffff",
      color: "#000000",
      showCancelButton: true,
      confirmButtonColor: BRAND_PRIMARY,
      cancelButtonColor: BRAND_MUTED,
      confirmButtonText: "Yes, update it!",
    });
    return result.isConfirmed;
  },

  // Confirmation alert for cancelling an item/booking
  updateCancel: async (itemName: string = "this item") => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: `You are about to cancel ${itemName}. This action cannot be undone.`,
      icon: "warning",
      background: "#ffffff",
      color: "#000000",
      showCancelButton: true,
      confirmButtonColor: BRAND_DANGER,
      cancelButtonColor: BRAND_MUTED,
      confirmButtonText: "Yes, cancel it!",
    });
    return result.isConfirmed;
  },

  // Confirmation for saving changes
  confirmSaveChanges: async () => {
    const result = await Swal.fire({
      title: "Do you want to save the changes?",
      background: "#ffffff",
      color: "#000000",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Save",
      denyButtonText: "Don't save",
      confirmButtonColor: BRAND_PRIMARY,
      denyButtonColor: BRAND_DANGER,
    });

    if (result.isDenied) {
      Swal.fire({
        title: "Changes are not saved",
        icon: "info",
        background: "#ffffff",
        color: "#000000",
        iconColor: BRAND_PRIMARY,
        confirmButtonColor: BRAND_PRIMARY,
      });
    }

    return result;
  },

  // Loading alert while an async action is running
  loadingAlert: (title: string = "Processing...") => {
    return Swal.fire({
      title,
      html: "Please wait...",
      background: "#ffffff",
      color: "#000000",
      allowEscapeKey: false,
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });
  },

  // Close active loading alert
  closeLoading: () => {
    Swal.close();
  },
};
