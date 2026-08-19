import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Principal "mo:core/Principal";
import OQL "mo:caffeineai-oql";
import Expose "mo:caffeineai-oql/Expose";
import TextValue "mo:caffeineai-oql/TextValue";

actor {
  let accessControlState : AccessControl.AccessControlState;
  include MixinAuthorization(accessControlState, null);

  // OQL — expose the access-control user-role map as a queryable entity for
  // the Data Intelligence agent. The Map key (Principal) is the row identity,
  // so we use manual mode over .entries() and promote both sides as payload
  // columns. `.controllerOnly()` keeps it private to users while still
  // readable by the agent (which calls as the controller).
  include Expose({
    entities = [
      OQL.Entity.build(
        OQL.Entity.controllerOnly(
          OQL.Entity.payload(
            OQL.Entity.payload(
              OQL.Entity.sample(
                OQL.Entity.manual<(Principal, AccessControl.UserRole)>(
                  "userRole",
                  func() = accessControlState.userRoles.entries(),
                  "UserRoleRow",
                  "principal",
                ),
                (Principal.fromText("aaaaa-aa"), #user),
              ),
              "principal",
              func((p, _)) = p.toText(),
            ),
            "role",
            func((_, r)) = switch (r) { case (#admin) "admin"; case (#user) "user"; case (#guest) "guest" },
          ),
        ),
      ),
    ];
  });
};
