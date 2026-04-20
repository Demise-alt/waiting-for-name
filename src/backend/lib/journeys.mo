import Common "../types/common";
import Types "../types/journeys";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  public func createJourney(
    journeys : List.List<Types.Journey>,
    nextId : Nat,
    userId : Common.UserId,
    routeId : Common.RouteId,
    scheduledAt : Common.Timestamp,
  ) : Nat {
    let journey : Types.Journey = {
      id = nextId;
      userId;
      routeId;
      status = #pending;
      scheduledAt;
      completedAt = null;
    };
    journeys.add(journey);
    nextId;
  };

  public func getJourneysByUser(
    journeys : List.List<Types.Journey>,
    userId : Common.UserId,
  ) : [Types.Journey] {
    journeys.filter(func(j) { Principal.equal(j.userId, userId) }).toArray();
  };

  public func markJourneyComplete(
    journeys : List.List<Types.Journey>,
    journeyId : Common.JourneyId,
    caller : Common.UserId,
  ) : Bool {
    var found = false;
    journeys.mapInPlace(func(j) {
      if (j.id == journeyId and Principal.equal(j.userId, caller)) {
        found := true;
        { j with status = #completed; completedAt = ?Time.now() };
      } else { j };
    });
    found;
  };

  public func getJourneyById(
    journeys : List.List<Types.Journey>,
    journeyId : Common.JourneyId,
  ) : ?Types.Journey {
    journeys.find(func(j) { j.id == journeyId });
  };
};
