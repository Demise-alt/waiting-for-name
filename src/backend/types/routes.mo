import Common "common";

module {
  public type Waypoint = { lat : Float; lng : Float; name : Text };

  public type SavedRoute = {
    id : Common.SavedRouteId;
    userId : Common.UserId;
    name : Text;
    startLocation : Text;
    destination : Text;
    waypoints : [Waypoint];
    createdAt : Common.Timestamp;
  };

  public type BusRoute = {
    id : Common.RouteId;
    name : Text;
    description : Text;
    origin : Text;
    destination : Text;
    averageRating : Float;
    totalRatings : Nat;
  };

  public type Review = {
    id : Common.ReviewId;
    routeId : Common.RouteId;
    userId : Common.UserId;
    journeyId : Common.JourneyId;
    rating : Nat;
    text : Text;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
    reportCount : Nat;
    isHidden : Bool;
  };
};
