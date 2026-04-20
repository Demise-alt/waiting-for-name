import Common "common";

module {
  public type JourneyStatus = { #pending; #ongoing; #completed };

  public type Journey = {
    id : Common.JourneyId;
    userId : Common.UserId;
    routeId : Common.RouteId;
    status : JourneyStatus;
    scheduledAt : Common.Timestamp;
    completedAt : ?Common.Timestamp;
  };
};
