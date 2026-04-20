import Common "common";

module {
  public type NotifPrefs = {
    bookingConfirm : Bool;
    cancellation : Bool;
    scheduleChange : Bool;
    journeyReminder : Bool;
    promo : Bool;
  };

  public type UserPrefs = {
    userId : Common.UserId;
    language : Common.Language;
    theme : Common.Theme;
    notifPrefs : NotifPrefs;
  };
};
