import Common "common";

module {
  public type NotificationType = {
    #BookingConfirm;
    #Cancellation;
    #ScheduleChange;
    #JourneyReminder;
    #Promo;
  };

  public type DeliveryStatus = { #pending; #delivered; #failed };

  public type Notification = {
    id : Common.NotificationId;
    userId : Common.UserId;
    notifType : NotificationType;
    message : Text;
    timestamp : Common.Timestamp;
    isRead : Bool;
    locale : Common.Language;
    deliveryStatus : DeliveryStatus;
  };
};
