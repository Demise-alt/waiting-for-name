import Common "../types/common";
import JourneyTypes "../types/journeys";
import NotifTypes "../types/notifications";
import PrefTypes "../types/preferences";
import JourneysLib "../lib/journeys";
import NotifLib "../lib/notifications";
import PrefsLib "../lib/preferences";
import List "mo:core/List";
import Map "mo:core/Map";

mixin (
  journeys : List.List<JourneyTypes.Journey>,
  notifications : List.List<NotifTypes.Notification>,
  prefsMap : Map.Map<Common.UserId, PrefTypes.UserPrefs>,
  counters : Common.Counters,
) {
  public shared ({ caller }) func createJourney(
    routeId : Common.RouteId,
    scheduledAt : Common.Timestamp,
  ) : async Common.JourneyId {
    let id = JourneysLib.createJourney(journeys, counters.nextJourneyId, caller, routeId, scheduledAt);
    counters.nextJourneyId += 1;
    id;
  };

  public query ({ caller }) func getMyJourneys() : async [JourneyTypes.Journey] {
    JourneysLib.getJourneysByUser(journeys, caller);
  };

  public shared ({ caller }) func markJourneyComplete(
    journeyId : Common.JourneyId
  ) : async Bool {
    let completed = JourneysLib.markJourneyComplete(journeys, journeyId, caller);
    if (completed) {
      // Auto-log JourneyReminder notification
      let prefs = PrefsLib.getPrefs(prefsMap, caller);
      let locale : Common.Language = switch (prefs) {
        case (?p) { p.language };
        case null { #EN };
      };
      ignore NotifLib.logNotification(
        notifications,
        counters.nextNotifId,
        caller,
        #JourneyReminder,
        "Your journey has been completed.",
        locale,
      );
      counters.nextNotifId += 1;
    };
    completed;
  };

  public query ({ caller }) func getJourneyById(journeyId : Common.JourneyId) : async ?JourneyTypes.Journey {
    JourneysLib.getJourneyById(journeys, journeyId);
  };
};
