import Common "../types/common";
import Types "../types/notifications";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  public func logNotification(
    notifications : List.List<Types.Notification>,
    nextId : Nat,
    userId : Common.UserId,
    notifType : Types.NotificationType,
    message : Text,
    locale : Common.Language,
  ) : Nat {
    let notif : Types.Notification = {
      id = nextId;
      userId;
      notifType;
      message;
      timestamp = Time.now();
      isRead = false;
      locale;
      deliveryStatus = #delivered;
    };
    notifications.add(notif);
    nextId;
  };

  public func getByUser(
    notifications : List.List<Types.Notification>,
    userId : Common.UserId,
  ) : [Types.Notification] {
    notifications.filter(func(n) { Principal.equal(n.userId, userId) }).toArray();
  };

  public func markAsRead(
    notifications : List.List<Types.Notification>,
    notifId : Common.NotificationId,
    caller : Common.UserId,
  ) : Bool {
    var found = false;
    notifications.mapInPlace(func(n) {
      if (n.id == notifId and Principal.equal(n.userId, caller)) {
        found := true;
        { n with isRead = true };
      } else { n };
    });
    found;
  };

  public func clearRead(
    notifications : List.List<Types.Notification>,
    caller : Common.UserId,
  ) {
    let kept = notifications.filter(func(n) {
      not (Principal.equal(n.userId, caller) and n.isRead)
    });
    notifications.clear();
    notifications.append(kept);
  };

  public func filterByType(
    notifications : List.List<Types.Notification>,
    userId : Common.UserId,
    notifType : Types.NotificationType,
  ) : [Types.Notification] {
    notifications.filter(func(n) {
      Principal.equal(n.userId, userId) and n.notifType == notifType
    }).toArray();
  };
};
