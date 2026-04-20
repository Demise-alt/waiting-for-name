import Common "../types/common";
import Types "../types/routes";
import RoutesLib "../lib/routes";
import List "mo:core/List";
import Map "mo:core/Map";

mixin (
  savedRoutes : List.List<Types.SavedRoute>,
  busRoutes : Map.Map<Common.RouteId, Types.BusRoute>,
  reviews : List.List<Types.Review>,
  counters : Common.Counters,
) {
  public shared ({ caller }) func saveRoute(
    name : Text,
    startLocation : Text,
    destination : Text,
    waypoints : [Types.Waypoint],
  ) : async { #ok : Common.SavedRouteId; #err : Text } {
    if (waypoints.size() > 5) {
      return #err("Maximum 5 waypoints allowed");
    };
    let id = RoutesLib.saveRoute(savedRoutes, counters.nextSavedRouteId, caller, name, startLocation, destination, waypoints);
    counters.nextSavedRouteId += 1;
    #ok(id);
  };

  public query ({ caller }) func getMySavedRoutes() : async [Types.SavedRoute] {
    RoutesLib.getSavedRoutesByUser(savedRoutes, caller);
  };

  public shared ({ caller }) func deleteSavedRoute(
    routeId : Common.SavedRouteId
  ) : async Bool {
    RoutesLib.deleteSavedRoute(savedRoutes, routeId, caller);
  };

  public query ({ caller }) func getSavedRouteById(
    routeId : Common.SavedRouteId
  ) : async ?Types.SavedRoute {
    RoutesLib.getSavedRouteById(savedRoutes, routeId, caller);
  };

  public query func listBusRoutes() : async [Types.BusRoute] {
    RoutesLib.listBusRoutes(busRoutes);
  };

  public query func getBusRoute(routeId : Common.RouteId) : async ?Types.BusRoute {
    RoutesLib.getBusRoute(busRoutes, routeId);
  };

  public shared ({ caller }) func submitReview(
    routeId : Common.RouteId,
    journeyId : Common.JourneyId,
    rating : Nat,
    text : Text,
  ) : async { #ok : Common.ReviewId; #err : Text } {
    let result = RoutesLib.submitReview(reviews, busRoutes, counters.nextReviewId, caller, routeId, journeyId, rating, text);
    switch (result) {
      case (#ok(_)) { counters.nextReviewId += 1 };
      case (#err(_)) {};
    };
    result;
  };

  public query func getReviewsByRoute(routeId : Common.RouteId) : async [Types.Review] {
    RoutesLib.getReviewsByRoute(reviews, routeId);
  };

  public shared ({ caller }) func editReview(
    reviewId : Common.ReviewId,
    newRating : Nat,
    newText : Text,
  ) : async { #ok; #err : Text } {
    RoutesLib.editReview(reviews, reviewId, caller, newRating, newText);
  };

  public shared ({ caller }) func reportReview(reviewId : Common.ReviewId) : async Bool {
    let found = RoutesLib.reportReview(reviews, reviewId, caller);
    if (found) {
      // Determine routeId for the review to recalculate
      switch (reviews.find(func(r) { r.id == reviewId })) {
        case (?r) { RoutesLib.recalcAverageRating(reviews, busRoutes, r.routeId) };
        case null {};
      };
    };
    found;
  };
};
