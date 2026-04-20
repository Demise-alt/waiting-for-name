import Common "../types/common";
import Types "../types/notifications";
import NotifLib "../lib/notifications";
import List "mo:core/List";

mixin (
  notifications : List.List<Types.Notification>,
  counters : Common.Counters,
) {
  public shared ({ caller }) func logNotification(
    userId : Common.UserId,
    notifType : Types.NotificationType,
    message : Text,
    locale : Common.Language,
  ) : async Common.NotificationId {
    let id = NotifLib.logNotification(notifications, counters.nextNotifId, userId, notifType, message, locale);
    counters.nextNotifId += 1;
    id;
  };

  public query ({ caller }) func getMyNotifications() : async [Types.Notification] {
    NotifLib.getByUser(notifications, caller);
  };

  public shared ({ caller }) func markNotificationRead(
    notifId : Common.NotificationId
  ) : async Bool {
    NotifLib.markAsRead(notifications, notifId, caller);
  };

  public shared ({ caller }) func clearReadNotifications() : async () {
    NotifLib.clearRead(notifications, caller);
  };

  public query ({ caller }) func filterNotificationsByType(
    notifType : Types.NotificationType
  ) : async [Types.Notification] {
    NotifLib.filterByType(notifications, caller, notifType);
  };
};
