import List "mo:core/List";
import Map "mo:core/Map";

import NotifTypes "types/notifications";
import RouteTypes "types/routes";
import PrefTypes "types/preferences";
import JourneyTypes "types/journeys";
import CommonTypes "types/common";

import NotifMixin "mixins/notifications-api";
import RoutesMixin "mixins/routes-api";
import PrefsMixin "mixins/preferences-api";
import JourneysMixin "mixins/journeys-api";

actor {
  // Shared mutable counters
  let counters : CommonTypes.Counters = {
    var nextNotifId = 0;
    var nextSavedRouteId = 0;
    var nextReviewId = 0;
    var nextJourneyId = 0;
  };

  // Notifications state
  let notifications = List.empty<NotifTypes.Notification>();

  // Saved routes state
  let savedRoutes = List.empty<RouteTypes.SavedRoute>();

  // Bus routes state
  let busRoutes = Map.empty<CommonTypes.RouteId, RouteTypes.BusRoute>();

  // Reviews state
  let reviews = List.empty<RouteTypes.Review>();

  // Preferences state
  let prefsMap = Map.empty<CommonTypes.UserId, PrefTypes.UserPrefs>();

  // Journeys state
  let journeys = List.empty<JourneyTypes.Journey>();

  include NotifMixin(notifications, counters);
  include RoutesMixin(savedRoutes, busRoutes, reviews, counters);
  include PrefsMixin(prefsMap);
  include JourneysMixin(journeys, notifications, prefsMap, counters);
};
