import Common "../types/common";
import Types "../types/preferences";
import PrefsLib "../lib/preferences";
import Map "mo:core/Map";

mixin (
  prefsMap : Map.Map<Common.UserId, Types.UserPrefs>,
) {
  public shared ({ caller }) func savePrefs(prefs : Types.UserPrefs) : async () {
    PrefsLib.savePrefs(prefsMap, { prefs with userId = caller });
  };

  public query ({ caller }) func getMyPrefs() : async ?Types.UserPrefs {
    PrefsLib.getPrefs(prefsMap, caller);
  };
};
