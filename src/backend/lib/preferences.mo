import Common "../types/common";
import Types "../types/preferences";
import Map "mo:core/Map";

module {
  public func savePrefs(
    prefsMap : Map.Map<Common.UserId, Types.UserPrefs>,
    prefs : Types.UserPrefs,
  ) {
    prefsMap.add(prefs.userId, prefs);
  };

  public func getPrefs(
    prefsMap : Map.Map<Common.UserId, Types.UserPrefs>,
    userId : Common.UserId,
  ) : ?Types.UserPrefs {
    prefsMap.get(userId);
  };
};
