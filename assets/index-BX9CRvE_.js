(function () {
  const c = document.createElement("link").relList;
  if (c && c.supports && c.supports("modulepreload")) return;
  for (const f of document.querySelectorAll('link[rel="modulepreload"]')) r(f);
  new MutationObserver((f) => {
    for (const d of f)
      if (d.type === "childList")
        for (const m of d.addedNodes)
          m.tagName === "LINK" && m.rel === "modulepreload" && r(m);
  }).observe(document, { childList: !0, subtree: !0 });
  function o(f) {
    const d = {};
    return (
      f.integrity && (d.integrity = f.integrity),
      f.referrerPolicy && (d.referrerPolicy = f.referrerPolicy),
      f.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : f.crossOrigin === "anonymous"
          ? (d.credentials = "omit")
          : (d.credentials = "same-origin"),
      d
    );
  }
  function r(f) {
    if (f.ep) return;
    f.ep = !0;
    const d = o(f);
    fetch(f.href, d);
  }
})();
var $o = { exports: {} },
  Lu = {};
var _h;
function f0() {
  if (_h) return Lu;
  _h = 1;
  var u = Symbol.for("react.transitional.element"),
    c = Symbol.for("react.fragment");
  function o(r, f, d) {
    var m = null;
    if (
      (d !== void 0 && (m = "" + d),
      f.key !== void 0 && (m = "" + f.key),
      "key" in f)
    ) {
      d = {};
      for (var y in f) y !== "key" && (d[y] = f[y]);
    } else d = f;
    return (
      (f = d.ref),
      { $$typeof: u, type: r, key: m, ref: f !== void 0 ? f : null, props: d }
    );
  }
  return ((Lu.Fragment = c), (Lu.jsx = o), (Lu.jsxs = o), Lu);
}
var Rh;
function s0() {
  return (Rh || ((Rh = 1), ($o.exports = f0())), $o.exports);
}
var X = s0(),
  Wo = { exports: {} },
  re = {};
var xh;
function d0() {
  if (xh) return re;
  xh = 1;
  var u = Symbol.for("react.transitional.element"),
    c = Symbol.for("react.portal"),
    o = Symbol.for("react.fragment"),
    r = Symbol.for("react.strict_mode"),
    f = Symbol.for("react.profiler"),
    d = Symbol.for("react.consumer"),
    m = Symbol.for("react.context"),
    y = Symbol.for("react.forward_ref"),
    g = Symbol.for("react.suspense"),
    p = Symbol.for("react.memo"),
    S = Symbol.for("react.lazy"),
    E = Symbol.for("react.activity"),
    q = Symbol.iterator;
  function V(b) {
    return b === null || typeof b != "object"
      ? null
      : ((b = (q && b[q]) || b["@@iterator"]),
        typeof b == "function" ? b : null);
  }
  var O = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    B = Object.assign,
    N = {};
  function K(b, L, G) {
    ((this.props = b),
      (this.context = L),
      (this.refs = N),
      (this.updater = G || O));
  }
  ((K.prototype.isReactComponent = {}),
    (K.prototype.setState = function (b, L) {
      if (typeof b != "object" && typeof b != "function" && b != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, b, L, "setState");
    }),
    (K.prototype.forceUpdate = function (b) {
      this.updater.enqueueForceUpdate(this, b, "forceUpdate");
    }));
  function le() {}
  le.prototype = K.prototype;
  function Z(b, L, G) {
    ((this.props = b),
      (this.context = L),
      (this.refs = N),
      (this.updater = G || O));
  }
  var ee = (Z.prototype = new le());
  ((ee.constructor = Z), B(ee, K.prototype), (ee.isPureReactComponent = !0));
  var ce = Array.isArray;
  function ne() {}
  var J = { H: null, A: null, T: null, S: null },
    ye = Object.prototype.hasOwnProperty;
  function Ze(b, L, G) {
    var k = G.ref;
    return {
      $$typeof: u,
      type: b,
      key: L,
      ref: k !== void 0 ? k : null,
      props: G,
    };
  }
  function vt(b, L) {
    return Ze(b.type, L, b.props);
  }
  function Re(b) {
    return typeof b == "object" && b !== null && b.$$typeof === u;
  }
  function we(b) {
    var L = { "=": "=0", ":": "=2" };
    return (
      "$" +
      b.replace(/[=:]/g, function (G) {
        return L[G];
      })
    );
  }
  var Ie = /\/+/g;
  function je(b, L) {
    return typeof b == "object" && b !== null && b.key != null
      ? we("" + b.key)
      : L.toString(36);
  }
  function Le(b) {
    switch (b.status) {
      case "fulfilled":
        return b.value;
      case "rejected":
        throw b.reason;
      default:
        switch (
          (typeof b.status == "string"
            ? b.then(ne, ne)
            : ((b.status = "pending"),
              b.then(
                function (L) {
                  b.status === "pending" &&
                    ((b.status = "fulfilled"), (b.value = L));
                },
                function (L) {
                  b.status === "pending" &&
                    ((b.status = "rejected"), (b.reason = L));
                },
              )),
          b.status)
        ) {
          case "fulfilled":
            return b.value;
          case "rejected":
            throw b.reason;
        }
    }
    throw b;
  }
  function U(b, L, G, k, $) {
    var oe = typeof b;
    (oe === "undefined" || oe === "boolean") && (b = null);
    var be = !1;
    if (b === null) be = !0;
    else
      switch (oe) {
        case "bigint":
        case "string":
        case "number":
          be = !0;
          break;
        case "object":
          switch (b.$$typeof) {
            case u:
            case c:
              be = !0;
              break;
            case S:
              return ((be = b._init), U(be(b._payload), L, G, k, $));
          }
      }
    if (be)
      return (
        ($ = $(b)),
        (be = k === "" ? "." + je(b, 0) : k),
        ce($)
          ? ((G = ""),
            be != null && (G = be.replace(Ie, "$&/") + "/"),
            U($, L, G, "", function (Tl) {
              return Tl;
            }))
          : $ != null &&
            (Re($) &&
              ($ = vt(
                $,
                G +
                  ($.key == null || (b && b.key === $.key)
                    ? ""
                    : ("" + $.key).replace(Ie, "$&/") + "/") +
                  be,
              )),
            L.push($)),
        1
      );
    be = 0;
    var qe = k === "" ? "." : k + ":";
    if (ce(b))
      for (var Ye = 0; Ye < b.length; Ye++)
        ((k = b[Ye]), (oe = qe + je(k, Ye)), (be += U(k, L, G, oe, $)));
    else if (((Ye = V(b)), typeof Ye == "function"))
      for (b = Ye.call(b), Ye = 0; !(k = b.next()).done; )
        ((k = k.value), (oe = qe + je(k, Ye++)), (be += U(k, L, G, oe, $)));
    else if (oe === "object") {
      if (typeof b.then == "function") return U(Le(b), L, G, k, $);
      throw (
        (L = String(b)),
        Error(
          "Objects are not valid as a React child (found: " +
            (L === "[object Object]"
              ? "object with keys {" + Object.keys(b).join(", ") + "}"
              : L) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return be;
  }
  function Q(b, L, G) {
    if (b == null) return b;
    var k = [],
      $ = 0;
    return (
      U(b, k, "", "", function (oe) {
        return L.call(G, oe, $++);
      }),
      k
    );
  }
  function te(b) {
    if (b._status === -1) {
      var L = b._result;
      ((L = L()),
        L.then(
          function (G) {
            (b._status === 0 || b._status === -1) &&
              ((b._status = 1), (b._result = G));
          },
          function (G) {
            (b._status === 0 || b._status === -1) &&
              ((b._status = 2), (b._result = G));
          },
        ),
        b._status === -1 && ((b._status = 0), (b._result = L)));
    }
    if (b._status === 1) return b._result.default;
    throw b._result;
  }
  var Ee =
      typeof reportError == "function"
        ? reportError
        : function (b) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var L = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof b == "object" &&
                  b !== null &&
                  typeof b.message == "string"
                    ? String(b.message)
                    : String(b),
                error: b,
              });
              if (!window.dispatchEvent(L)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", b);
              return;
            }
            console.error(b);
          },
    Te = {
      map: Q,
      forEach: function (b, L, G) {
        Q(
          b,
          function () {
            L.apply(this, arguments);
          },
          G,
        );
      },
      count: function (b) {
        var L = 0;
        return (
          Q(b, function () {
            L++;
          }),
          L
        );
      },
      toArray: function (b) {
        return (
          Q(b, function (L) {
            return L;
          }) || []
        );
      },
      only: function (b) {
        if (!Re(b))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return b;
      },
    };
  return (
    (re.Activity = E),
    (re.Children = Te),
    (re.Component = K),
    (re.Fragment = o),
    (re.Profiler = f),
    (re.PureComponent = Z),
    (re.StrictMode = r),
    (re.Suspense = g),
    (re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = J),
    (re.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (b) {
        return J.H.useMemoCache(b);
      },
    }),
    (re.cache = function (b) {
      return function () {
        return b.apply(null, arguments);
      };
    }),
    (re.cacheSignal = function () {
      return null;
    }),
    (re.cloneElement = function (b, L, G) {
      if (b == null)
        throw Error(
          "The argument must be a React element, but you passed " + b + ".",
        );
      var k = B({}, b.props),
        $ = b.key;
      if (L != null)
        for (oe in (L.key !== void 0 && ($ = "" + L.key), L))
          !ye.call(L, oe) ||
            oe === "key" ||
            oe === "__self" ||
            oe === "__source" ||
            (oe === "ref" && L.ref === void 0) ||
            (k[oe] = L[oe]);
      var oe = arguments.length - 2;
      if (oe === 1) k.children = G;
      else if (1 < oe) {
        for (var be = Array(oe), qe = 0; qe < oe; qe++)
          be[qe] = arguments[qe + 2];
        k.children = be;
      }
      return Ze(b.type, $, k);
    }),
    (re.createContext = function (b) {
      return (
        (b = {
          $$typeof: m,
          _currentValue: b,
          _currentValue2: b,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (b.Provider = b),
        (b.Consumer = { $$typeof: d, _context: b }),
        b
      );
    }),
    (re.createElement = function (b, L, G) {
      var k,
        $ = {},
        oe = null;
      if (L != null)
        for (k in (L.key !== void 0 && (oe = "" + L.key), L))
          ye.call(L, k) &&
            k !== "key" &&
            k !== "__self" &&
            k !== "__source" &&
            ($[k] = L[k]);
      var be = arguments.length - 2;
      if (be === 1) $.children = G;
      else if (1 < be) {
        for (var qe = Array(be), Ye = 0; Ye < be; Ye++)
          qe[Ye] = arguments[Ye + 2];
        $.children = qe;
      }
      if (b && b.defaultProps)
        for (k in ((be = b.defaultProps), be))
          $[k] === void 0 && ($[k] = be[k]);
      return Ze(b, oe, $);
    }),
    (re.createRef = function () {
      return { current: null };
    }),
    (re.forwardRef = function (b) {
      return { $$typeof: y, render: b };
    }),
    (re.isValidElement = Re),
    (re.lazy = function (b) {
      return { $$typeof: S, _payload: { _status: -1, _result: b }, _init: te };
    }),
    (re.memo = function (b, L) {
      return { $$typeof: p, type: b, compare: L === void 0 ? null : L };
    }),
    (re.startTransition = function (b) {
      var L = J.T,
        G = {};
      J.T = G;
      try {
        var k = b(),
          $ = J.S;
        ($ !== null && $(G, k),
          typeof k == "object" &&
            k !== null &&
            typeof k.then == "function" &&
            k.then(ne, Ee));
      } catch (oe) {
        Ee(oe);
      } finally {
        (L !== null && G.types !== null && (L.types = G.types), (J.T = L));
      }
    }),
    (re.unstable_useCacheRefresh = function () {
      return J.H.useCacheRefresh();
    }),
    (re.use = function (b) {
      return J.H.use(b);
    }),
    (re.useActionState = function (b, L, G) {
      return J.H.useActionState(b, L, G);
    }),
    (re.useCallback = function (b, L) {
      return J.H.useCallback(b, L);
    }),
    (re.useContext = function (b) {
      return J.H.useContext(b);
    }),
    (re.useDebugValue = function () {}),
    (re.useDeferredValue = function (b, L) {
      return J.H.useDeferredValue(b, L);
    }),
    (re.useEffect = function (b, L) {
      return J.H.useEffect(b, L);
    }),
    (re.useEffectEvent = function (b) {
      return J.H.useEffectEvent(b);
    }),
    (re.useId = function () {
      return J.H.useId();
    }),
    (re.useImperativeHandle = function (b, L, G) {
      return J.H.useImperativeHandle(b, L, G);
    }),
    (re.useInsertionEffect = function (b, L) {
      return J.H.useInsertionEffect(b, L);
    }),
    (re.useLayoutEffect = function (b, L) {
      return J.H.useLayoutEffect(b, L);
    }),
    (re.useMemo = function (b, L) {
      return J.H.useMemo(b, L);
    }),
    (re.useOptimistic = function (b, L) {
      return J.H.useOptimistic(b, L);
    }),
    (re.useReducer = function (b, L, G) {
      return J.H.useReducer(b, L, G);
    }),
    (re.useRef = function (b) {
      return J.H.useRef(b);
    }),
    (re.useState = function (b) {
      return J.H.useState(b);
    }),
    (re.useSyncExternalStore = function (b, L, G) {
      return J.H.useSyncExternalStore(b, L, G);
    }),
    (re.useTransition = function () {
      return J.H.useTransition();
    }),
    (re.version = "19.2.4"),
    re
  );
}
var Oh;
function Rf() {
  return (Oh || ((Oh = 1), (Wo.exports = d0())), Wo.exports);
}
var D = Rf(),
  Io = { exports: {} },
  Hu = {},
  Po = { exports: {} },
  ef = {};
var Ch;
function m0() {
  return (
    Ch ||
      ((Ch = 1),
      (function (u) {
        function c(U, Q) {
          var te = U.length;
          U.push(Q);
          e: for (; 0 < te; ) {
            var Ee = (te - 1) >>> 1,
              Te = U[Ee];
            if (0 < f(Te, Q)) ((U[Ee] = Q), (U[te] = Te), (te = Ee));
            else break e;
          }
        }
        function o(U) {
          return U.length === 0 ? null : U[0];
        }
        function r(U) {
          if (U.length === 0) return null;
          var Q = U[0],
            te = U.pop();
          if (te !== Q) {
            U[0] = te;
            e: for (var Ee = 0, Te = U.length, b = Te >>> 1; Ee < b; ) {
              var L = 2 * (Ee + 1) - 1,
                G = U[L],
                k = L + 1,
                $ = U[k];
              if (0 > f(G, te))
                k < Te && 0 > f($, G)
                  ? ((U[Ee] = $), (U[k] = te), (Ee = k))
                  : ((U[Ee] = G), (U[L] = te), (Ee = L));
              else if (k < Te && 0 > f($, te))
                ((U[Ee] = $), (U[k] = te), (Ee = k));
              else break e;
            }
          }
          return Q;
        }
        function f(U, Q) {
          var te = U.sortIndex - Q.sortIndex;
          return te !== 0 ? te : U.id - Q.id;
        }
        if (
          ((u.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var d = performance;
          u.unstable_now = function () {
            return d.now();
          };
        } else {
          var m = Date,
            y = m.now();
          u.unstable_now = function () {
            return m.now() - y;
          };
        }
        var g = [],
          p = [],
          S = 1,
          E = null,
          q = 3,
          V = !1,
          O = !1,
          B = !1,
          N = !1,
          K = typeof setTimeout == "function" ? setTimeout : null,
          le = typeof clearTimeout == "function" ? clearTimeout : null,
          Z = typeof setImmediate < "u" ? setImmediate : null;
        function ee(U) {
          for (var Q = o(p); Q !== null; ) {
            if (Q.callback === null) r(p);
            else if (Q.startTime <= U)
              (r(p), (Q.sortIndex = Q.expirationTime), c(g, Q));
            else break;
            Q = o(p);
          }
        }
        function ce(U) {
          if (((B = !1), ee(U), !O))
            if (o(g) !== null) ((O = !0), ne || ((ne = !0), we()));
            else {
              var Q = o(p);
              Q !== null && Le(ce, Q.startTime - U);
            }
        }
        var ne = !1,
          J = -1,
          ye = 5,
          Ze = -1;
        function vt() {
          return N ? !0 : !(u.unstable_now() - Ze < ye);
        }
        function Re() {
          if (((N = !1), ne)) {
            var U = u.unstable_now();
            Ze = U;
            var Q = !0;
            try {
              e: {
                ((O = !1), B && ((B = !1), le(J), (J = -1)), (V = !0));
                var te = q;
                try {
                  t: {
                    for (
                      ee(U), E = o(g);
                      E !== null && !(E.expirationTime > U && vt());
                    ) {
                      var Ee = E.callback;
                      if (typeof Ee == "function") {
                        ((E.callback = null), (q = E.priorityLevel));
                        var Te = Ee(E.expirationTime <= U);
                        if (((U = u.unstable_now()), typeof Te == "function")) {
                          ((E.callback = Te), ee(U), (Q = !0));
                          break t;
                        }
                        (E === o(g) && r(g), ee(U));
                      } else r(g);
                      E = o(g);
                    }
                    if (E !== null) Q = !0;
                    else {
                      var b = o(p);
                      (b !== null && Le(ce, b.startTime - U), (Q = !1));
                    }
                  }
                  break e;
                } finally {
                  ((E = null), (q = te), (V = !1));
                }
                Q = void 0;
              }
            } finally {
              Q ? we() : (ne = !1);
            }
          }
        }
        var we;
        if (typeof Z == "function")
          we = function () {
            Z(Re);
          };
        else if (typeof MessageChannel < "u") {
          var Ie = new MessageChannel(),
            je = Ie.port2;
          ((Ie.port1.onmessage = Re),
            (we = function () {
              je.postMessage(null);
            }));
        } else
          we = function () {
            K(Re, 0);
          };
        function Le(U, Q) {
          J = K(function () {
            U(u.unstable_now());
          }, Q);
        }
        ((u.unstable_IdlePriority = 5),
          (u.unstable_ImmediatePriority = 1),
          (u.unstable_LowPriority = 4),
          (u.unstable_NormalPriority = 3),
          (u.unstable_Profiling = null),
          (u.unstable_UserBlockingPriority = 2),
          (u.unstable_cancelCallback = function (U) {
            U.callback = null;
          }),
          (u.unstable_forceFrameRate = function (U) {
            0 > U || 125 < U
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (ye = 0 < U ? Math.floor(1e3 / U) : 5);
          }),
          (u.unstable_getCurrentPriorityLevel = function () {
            return q;
          }),
          (u.unstable_next = function (U) {
            switch (q) {
              case 1:
              case 2:
              case 3:
                var Q = 3;
                break;
              default:
                Q = q;
            }
            var te = q;
            q = Q;
            try {
              return U();
            } finally {
              q = te;
            }
          }),
          (u.unstable_requestPaint = function () {
            N = !0;
          }),
          (u.unstable_runWithPriority = function (U, Q) {
            switch (U) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                U = 3;
            }
            var te = q;
            q = U;
            try {
              return Q();
            } finally {
              q = te;
            }
          }),
          (u.unstable_scheduleCallback = function (U, Q, te) {
            var Ee = u.unstable_now();
            switch (
              (typeof te == "object" && te !== null
                ? ((te = te.delay),
                  (te = typeof te == "number" && 0 < te ? Ee + te : Ee))
                : (te = Ee),
              U)
            ) {
              case 1:
                var Te = -1;
                break;
              case 2:
                Te = 250;
                break;
              case 5:
                Te = 1073741823;
                break;
              case 4:
                Te = 1e4;
                break;
              default:
                Te = 5e3;
            }
            return (
              (Te = te + Te),
              (U = {
                id: S++,
                callback: Q,
                priorityLevel: U,
                startTime: te,
                expirationTime: Te,
                sortIndex: -1,
              }),
              te > Ee
                ? ((U.sortIndex = te),
                  c(p, U),
                  o(g) === null &&
                    U === o(p) &&
                    (B ? (le(J), (J = -1)) : (B = !0), Le(ce, te - Ee)))
                : ((U.sortIndex = Te),
                  c(g, U),
                  O || V || ((O = !0), ne || ((ne = !0), we()))),
              U
            );
          }),
          (u.unstable_shouldYield = vt),
          (u.unstable_wrapCallback = function (U) {
            var Q = q;
            return function () {
              var te = q;
              q = Q;
              try {
                return U.apply(this, arguments);
              } finally {
                q = te;
              }
            };
          }));
      })(ef)),
    ef
  );
}
var Nh;
function h0() {
  return (Nh || ((Nh = 1), (Po.exports = m0())), Po.exports);
}
var tf = { exports: {} },
  yt = {};
var Dh;
function p0() {
  if (Dh) return yt;
  Dh = 1;
  var u = Rf();
  function c(g) {
    var p = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        p += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return (
      "Minified React error #" +
      g +
      "; visit " +
      p +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function o() {}
  var r = {
      d: {
        f: o,
        r: function () {
          throw Error(c(522));
        },
        D: o,
        C: o,
        L: o,
        m: o,
        X: o,
        S: o,
        M: o,
      },
      p: 0,
      findDOMNode: null,
    },
    f = Symbol.for("react.portal");
  function d(g, p, S) {
    var E =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: E == null ? null : "" + E,
      children: g,
      containerInfo: p,
      implementation: S,
    };
  }
  var m = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(g, p) {
    if (g === "font") return "";
    if (typeof p == "string") return p === "use-credentials" ? p : "";
  }
  return (
    (yt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r),
    (yt.createPortal = function (g, p) {
      var S =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!p || (p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11))
        throw Error(c(299));
      return d(g, p, null, S);
    }),
    (yt.flushSync = function (g) {
      var p = m.T,
        S = r.p;
      try {
        if (((m.T = null), (r.p = 2), g)) return g();
      } finally {
        ((m.T = p), (r.p = S), r.d.f());
      }
    }),
    (yt.preconnect = function (g, p) {
      typeof g == "string" &&
        (p
          ? ((p = p.crossOrigin),
            (p =
              typeof p == "string"
                ? p === "use-credentials"
                  ? p
                  : ""
                : void 0))
          : (p = null),
        r.d.C(g, p));
    }),
    (yt.prefetchDNS = function (g) {
      typeof g == "string" && r.d.D(g);
    }),
    (yt.preinit = function (g, p) {
      if (typeof g == "string" && p && typeof p.as == "string") {
        var S = p.as,
          E = y(S, p.crossOrigin),
          q = typeof p.integrity == "string" ? p.integrity : void 0,
          V = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
        S === "style"
          ? r.d.S(g, typeof p.precedence == "string" ? p.precedence : void 0, {
              crossOrigin: E,
              integrity: q,
              fetchPriority: V,
            })
          : S === "script" &&
            r.d.X(g, {
              crossOrigin: E,
              integrity: q,
              fetchPriority: V,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
      }
    }),
    (yt.preinitModule = function (g, p) {
      if (typeof g == "string")
        if (typeof p == "object" && p !== null) {
          if (p.as == null || p.as === "script") {
            var S = y(p.as, p.crossOrigin);
            r.d.M(g, {
              crossOrigin: S,
              integrity: typeof p.integrity == "string" ? p.integrity : void 0,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
          }
        } else p == null && r.d.M(g);
    }),
    (yt.preload = function (g, p) {
      if (
        typeof g == "string" &&
        typeof p == "object" &&
        p !== null &&
        typeof p.as == "string"
      ) {
        var S = p.as,
          E = y(S, p.crossOrigin);
        r.d.L(g, S, {
          crossOrigin: E,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          type: typeof p.type == "string" ? p.type : void 0,
          fetchPriority:
            typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
          referrerPolicy:
            typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
          imageSrcSet:
            typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
          imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
          media: typeof p.media == "string" ? p.media : void 0,
        });
      }
    }),
    (yt.preloadModule = function (g, p) {
      if (typeof g == "string")
        if (p) {
          var S = y(p.as, p.crossOrigin);
          r.d.m(g, {
            as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
            crossOrigin: S,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          });
        } else r.d.m(g);
    }),
    (yt.requestFormReset = function (g) {
      r.d.r(g);
    }),
    (yt.unstable_batchedUpdates = function (g, p) {
      return g(p);
    }),
    (yt.useFormState = function (g, p, S) {
      return m.H.useFormState(g, p, S);
    }),
    (yt.useFormStatus = function () {
      return m.H.useHostTransitionStatus();
    }),
    (yt.version = "19.2.4"),
    yt
  );
}
var Mh;
function y0() {
  if (Mh) return tf.exports;
  Mh = 1;
  function u() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (c) {
        console.error(c);
      }
  }
  return (u(), (tf.exports = p0()), tf.exports);
}
var zh;
function g0() {
  if (zh) return Hu;
  zh = 1;
  var u = h0(),
    c = Rf(),
    o = y0();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function f(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function d(e) {
    var t = e,
      l = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do ((t = e), (t.flags & 4098) !== 0 && (l = t.return), (e = t.return));
      while (e);
    }
    return t.tag === 3 ? l : null;
  }
  function m(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function y(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (d(e) !== e) throw Error(r(188));
  }
  function p(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = d(e)), t === null)) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var l = e, n = t; ; ) {
      var a = l.return;
      if (a === null) break;
      var i = a.alternate;
      if (i === null) {
        if (((n = a.return), n !== null)) {
          l = n;
          continue;
        }
        break;
      }
      if (a.child === i.child) {
        for (i = a.child; i; ) {
          if (i === l) return (g(a), e);
          if (i === n) return (g(a), t);
          i = i.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== n.return) ((l = a), (n = i));
      else {
        for (var s = !1, h = a.child; h; ) {
          if (h === l) {
            ((s = !0), (l = a), (n = i));
            break;
          }
          if (h === n) {
            ((s = !0), (n = a), (l = i));
            break;
          }
          h = h.sibling;
        }
        if (!s) {
          for (h = i.child; h; ) {
            if (h === l) {
              ((s = !0), (l = i), (n = a));
              break;
            }
            if (h === n) {
              ((s = !0), (n = i), (l = a));
              break;
            }
            h = h.sibling;
          }
          if (!s) throw Error(r(189));
        }
      }
      if (l.alternate !== n) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? e : t;
  }
  function S(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (((t = S(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  var E = Object.assign,
    q = Symbol.for("react.element"),
    V = Symbol.for("react.transitional.element"),
    O = Symbol.for("react.portal"),
    B = Symbol.for("react.fragment"),
    N = Symbol.for("react.strict_mode"),
    K = Symbol.for("react.profiler"),
    le = Symbol.for("react.consumer"),
    Z = Symbol.for("react.context"),
    ee = Symbol.for("react.forward_ref"),
    ce = Symbol.for("react.suspense"),
    ne = Symbol.for("react.suspense_list"),
    J = Symbol.for("react.memo"),
    ye = Symbol.for("react.lazy"),
    Ze = Symbol.for("react.activity"),
    vt = Symbol.for("react.memo_cache_sentinel"),
    Re = Symbol.iterator;
  function we(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (Re && e[Re]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var Ie = Symbol.for("react.client.reference");
  function je(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ie ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case B:
        return "Fragment";
      case K:
        return "Profiler";
      case N:
        return "StrictMode";
      case ce:
        return "Suspense";
      case ne:
        return "SuspenseList";
      case Ze:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case O:
          return "Portal";
        case Z:
          return e.displayName || "Context";
        case le:
          return (e._context.displayName || "Context") + ".Consumer";
        case ee:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case J:
          return (
            (t = e.displayName || null),
            t !== null ? t : je(e.type) || "Memo"
          );
        case ye:
          ((t = e._payload), (e = e._init));
          try {
            return je(e(t));
          } catch {}
      }
    return null;
  }
  var Le = Array.isArray,
    U = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    Q = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    te = { pending: !1, data: null, method: null, action: null },
    Ee = [],
    Te = -1;
  function b(e) {
    return { current: e };
  }
  function L(e) {
    0 > Te || ((e.current = Ee[Te]), (Ee[Te] = null), Te--);
  }
  function G(e, t) {
    (Te++, (Ee[Te] = e.current), (e.current = t));
  }
  var k = b(null),
    $ = b(null),
    oe = b(null),
    be = b(null);
  function qe(e, t) {
    switch ((G(oe, t), G($, e), G(k, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Jm(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          ((t = Jm(t)), (e = km(t, e)));
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    (L(k), G(k, e));
  }
  function Ye() {
    (L(k), L($), L(oe));
  }
  function Tl(e) {
    e.memoizedState !== null && G(be, e);
    var t = k.current,
      l = km(t, e.type);
    t !== l && (G($, e), G(k, l));
  }
  function An(e) {
    ($.current === e && (L(k), L($)),
      be.current === e && (L(be), (Mu._currentValue = te)));
  }
  var Kn, Al;
  function Vt(e) {
    if (Kn === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        ((Kn = (t && t[1]) || ""),
          (Al =
            -1 <
            l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Kn +
      e +
      Al
    );
  }
  var cl = !1;
  function _n(e, t) {
    if (!e || cl) return "";
    cl = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var j = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(j.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(j, []);
                } catch (z) {
                  var C = z;
                }
                Reflect.construct(e, [], j);
              } else {
                try {
                  j.call();
                } catch (z) {
                  C = z;
                }
                e.call(j.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (z) {
                C = z;
              }
              (j = e()) &&
                typeof j.catch == "function" &&
                j.catch(function () {});
            }
          } catch (z) {
            if (z && C && typeof z.stack == "string") return [z.stack, C.stack];
          }
          return [null, null];
        },
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name",
      );
      a &&
        a.configurable &&
        Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var i = n.DetermineComponentFrameRoot(),
        s = i[0],
        h = i[1];
      if (s && h) {
        var v = s.split(`
`),
          x = h.split(`
`);
        for (
          a = n = 0;
          n < v.length && !v[n].includes("DetermineComponentFrameRoot");
        )
          n++;
        for (; a < x.length && !x[a].includes("DetermineComponentFrameRoot"); )
          a++;
        if (n === v.length || a === x.length)
          for (
            n = v.length - 1, a = x.length - 1;
            1 <= n && 0 <= a && v[n] !== x[a];
          )
            a--;
        for (; 1 <= n && 0 <= a; n--, a--)
          if (v[n] !== x[a]) {
            if (n !== 1 || a !== 1)
              do
                if ((n--, a--, 0 > a || v[n] !== x[a])) {
                  var w =
                    `
` + v[n].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      w.includes("<anonymous>") &&
                      (w = w.replace("<anonymous>", e.displayName)),
                    w
                  );
                }
              while (1 <= n && 0 <= a);
            break;
          }
      }
    } finally {
      ((cl = !1), (Error.prepareStackTrace = l));
    }
    return (l = e ? e.displayName || e.name : "") ? Vt(l) : "";
  }
  function La(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Vt(e.type);
      case 16:
        return Vt("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? Vt("Suspense Fallback")
          : Vt("Suspense");
      case 19:
        return Vt("SuspenseList");
      case 0:
      case 15:
        return _n(e.type, !1);
      case 11:
        return _n(e.type.render, !1);
      case 1:
        return _n(e.type, !0);
      case 31:
        return Vt("Activity");
      default:
        return "";
    }
  }
  function _l(e) {
    try {
      var t = "",
        l = null;
      do ((t += La(e, l)), (l = e), (e = e.return));
      while (e);
      return t;
    } catch (n) {
      return (
        `
Error generating stack: ` +
        n.message +
        `
` +
        n.stack
      );
    }
  }
  var Fl = Object.prototype.hasOwnProperty,
    $l = u.unstable_scheduleCallback,
    Jn = u.unstable_cancelCallback,
    Iu = u.unstable_shouldYield,
    Yc = u.unstable_requestPaint,
    ft = u.unstable_now,
    Rn = u.unstable_getCurrentPriorityLevel,
    Rl = u.unstable_ImmediatePriority,
    Ut = u.unstable_UserBlockingPriority,
    Wl = u.unstable_NormalPriority,
    Pu = u.unstable_LowPriority,
    Ha = u.unstable_IdlePriority,
    Ba = u.log,
    ei = u.unstable_setDisableYieldValue,
    hl = null,
    ct = null;
  function rt(e) {
    if (
      (typeof Ba == "function" && ei(e),
      ct && typeof ct.setStrictMode == "function")
    )
      try {
        ct.setStrictMode(hl, e);
      } catch {}
  }
  var Pe = Math.clz32 ? Math.clz32 : Gc,
    ja = Math.log,
    qa = Math.LN2;
  function Gc(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((ja(e) / qa) | 0)) | 0);
  }
  var xl = 256,
    Ol = 262144,
    kn = 4194304;
  function wt(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function Fn(e, t, l) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var a = 0,
      i = e.suspendedLanes,
      s = e.pingedLanes;
    e = e.warmLanes;
    var h = n & 134217727;
    return (
      h !== 0
        ? ((n = h & ~i),
          n !== 0
            ? (a = wt(n))
            : ((s &= h),
              s !== 0
                ? (a = wt(s))
                : l || ((l = h & ~e), l !== 0 && (a = wt(l)))))
        : ((h = n & ~i),
          h !== 0
            ? (a = wt(h))
            : s !== 0
              ? (a = wt(s))
              : l || ((l = n & ~e), l !== 0 && (a = wt(l)))),
      a === 0
        ? 0
        : t !== 0 &&
            t !== a &&
            (t & i) === 0 &&
            ((i = a & -a),
            (l = t & -t),
            i >= l || (i === 32 && (l & 4194048) !== 0))
          ? t
          : a
    );
  }
  function xn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Fe(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Cl() {
    var e = kn;
    return ((kn <<= 1), (kn & 62914560) === 0 && (kn = 4194304), e);
  }
  function Ya(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Il(e, t) {
    ((e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function Ga(e, t, l, n, a, i) {
    var s = e.pendingLanes;
    ((e.pendingLanes = l),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= l),
      (e.entangledLanes &= l),
      (e.errorRecoveryDisabledLanes &= l),
      (e.shellSuspendCounter = 0));
    var h = e.entanglements,
      v = e.expirationTimes,
      x = e.hiddenUpdates;
    for (l = s & ~l; 0 < l; ) {
      var w = 31 - Pe(l),
        j = 1 << w;
      ((h[w] = 0), (v[w] = -1));
      var C = x[w];
      if (C !== null)
        for (x[w] = null, w = 0; w < C.length; w++) {
          var z = C[w];
          z !== null && (z.lane &= -536870913);
        }
      l &= ~j;
    }
    (n !== 0 && Xa(e, n, 0),
      i !== 0 && a === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(s & ~t)));
  }
  function Xa(e, t, l) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var n = 31 - Pe(t);
    ((e.entangledLanes |= t),
      (e.entanglements[n] = e.entanglements[n] | 1073741824 | (l & 261930)));
  }
  function Qa(e, t) {
    var l = (e.entangledLanes |= t);
    for (e = e.entanglements; l; ) {
      var n = 31 - Pe(l),
        a = 1 << n;
      ((a & t) | (e[n] & t) && (e[n] |= t), (l &= ~a));
    }
  }
  function ti(e, t) {
    var l = t & -t;
    return (
      (l = (l & 42) !== 0 ? 1 : At(l)),
      (l & (e.suspendedLanes | t)) !== 0 ? 0 : l
    );
  }
  function At(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function rl(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function Va() {
    var e = Q.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : gh(e.type));
  }
  function Za(e, t) {
    var l = Q.p;
    try {
      return ((Q.p = e), t());
    } finally {
      Q.p = l;
    }
  }
  var Zt = Math.random().toString(36).slice(2),
    et = "__reactFiber$" + Zt,
    Ge = "__reactProps$" + Zt,
    Nl = "__reactContainer$" + Zt,
    $n = "__reactEvents$" + Zt,
    li = "__reactListeners$" + Zt,
    ni = "__reactHandles$" + Zt,
    ai = "__reactResources$" + Zt,
    I = "__reactMarker$" + Zt;
  function T(e) {
    (delete e[et], delete e[Ge], delete e[$n], delete e[li], delete e[ni]);
  }
  function Y(e) {
    var t = e[et];
    if (t) return t;
    for (var l = e.parentNode; l; ) {
      if ((t = l[Nl] || l[et])) {
        if (
          ((l = t.alternate),
          t.child !== null || (l !== null && l.child !== null))
        )
          for (e = th(e); e !== null; ) {
            if ((l = e[et])) return l;
            e = th(e);
          }
        return t;
      }
      ((e = l), (l = e.parentNode));
    }
    return null;
  }
  function F(e) {
    if ((e = e[et] || e[Nl])) {
      var t = e.tag;
      if (
        t === 5 ||
        t === 6 ||
        t === 13 ||
        t === 31 ||
        t === 26 ||
        t === 27 ||
        t === 3
      )
        return e;
    }
    return null;
  }
  function Oe(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Ke(e) {
    var t = e[ai];
    return (
      t ||
        (t = e[ai] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function de(e) {
    e[I] = !0;
  }
  var st = new Set(),
    Kt = {};
  function _t(e, t) {
    (pl(e, t), pl(e + "Capture", t));
  }
  function pl(e, t) {
    for (Kt[e] = t, e = 0; e < t.length; e++) st.add(t[e]);
  }
  var ut = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    Ka = {},
    Ja = {};
  function ly(e) {
    return Fl.call(Ja, e)
      ? !0
      : Fl.call(Ka, e)
        ? !1
        : ut.test(e)
          ? (Ja[e] = !0)
          : ((Ka[e] = !0), !1);
  }
  function ui(e, t, l) {
    if (ly(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var n = t.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, "" + l);
      }
  }
  function ii(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, "" + l);
    }
  }
  function Dl(e, t, l, n) {
    if (n === null) e.removeAttribute(l);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, "" + n);
    }
  }
  function Jt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function qf(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function ny(e, t, l) {
    var n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var a = n.get,
        i = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return a.call(this);
          },
          set: function (s) {
            ((l = "" + s), i.call(this, s));
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (s) {
            l = "" + s;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          },
        }
      );
    }
  }
  function Xc(e) {
    if (!e._valueTracker) {
      var t = qf(e) ? "checked" : "value";
      e._valueTracker = ny(e, t, "" + e[t]);
    }
  }
  function Yf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(),
      n = "";
    return (
      e && (n = qf(e) ? (e.checked ? "true" : "false") : e.value),
      (e = n),
      e !== l ? (t.setValue(e), !0) : !1
    );
  }
  function ci(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var ay = /[\n"\\]/g;
  function kt(e) {
    return e.replace(ay, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function Qc(e, t, l, n, a, i, s, h) {
    ((e.name = ""),
      s != null &&
      typeof s != "function" &&
      typeof s != "symbol" &&
      typeof s != "boolean"
        ? (e.type = s)
        : e.removeAttribute("type"),
      t != null
        ? s === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + Jt(t))
          : e.value !== "" + Jt(t) && (e.value = "" + Jt(t))
        : (s !== "submit" && s !== "reset") || e.removeAttribute("value"),
      t != null
        ? Vc(e, s, Jt(t))
        : l != null
          ? Vc(e, s, Jt(l))
          : n != null && e.removeAttribute("value"),
      a == null && i != null && (e.defaultChecked = !!i),
      a != null &&
        (e.checked = a && typeof a != "function" && typeof a != "symbol"),
      h != null &&
      typeof h != "function" &&
      typeof h != "symbol" &&
      typeof h != "boolean"
        ? (e.name = "" + Jt(h))
        : e.removeAttribute("name"));
  }
  function Gf(e, t, l, n, a, i, s, h) {
    if (
      (i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (e.type = i),
      t != null || l != null)
    ) {
      if (!((i !== "submit" && i !== "reset") || t != null)) {
        Xc(e);
        return;
      }
      ((l = l != null ? "" + Jt(l) : ""),
        (t = t != null ? "" + Jt(t) : l),
        h || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((n = n ?? a),
      (n = typeof n != "function" && typeof n != "symbol" && !!n),
      (e.checked = h ? e.checked : !!n),
      (e.defaultChecked = !!n),
      s != null &&
        typeof s != "function" &&
        typeof s != "symbol" &&
        typeof s != "boolean" &&
        (e.name = s),
      Xc(e));
  }
  function Vc(e, t, l) {
    (t === "number" && ci(e.ownerDocument) === e) ||
      e.defaultValue === "" + l ||
      (e.defaultValue = "" + l);
  }
  function Wn(e, t, l, n) {
    if (((e = e.options), t)) {
      t = {};
      for (var a = 0; a < l.length; a++) t["$" + l[a]] = !0;
      for (l = 0; l < e.length; l++)
        ((a = t.hasOwnProperty("$" + e[l].value)),
          e[l].selected !== a && (e[l].selected = a),
          a && n && (e[l].defaultSelected = !0));
    } else {
      for (l = "" + Jt(l), t = null, a = 0; a < e.length; a++) {
        if (e[a].value === l) {
          ((e[a].selected = !0), n && (e[a].defaultSelected = !0));
          return;
        }
        t !== null || e[a].disabled || (t = e[a]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Xf(e, t, l) {
    if (
      t != null &&
      ((t = "" + Jt(t)), t !== e.value && (e.value = t), l == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Jt(l) : "";
  }
  function Qf(e, t, l, n) {
    if (t == null) {
      if (n != null) {
        if (l != null) throw Error(r(92));
        if (Le(n)) {
          if (1 < n.length) throw Error(r(93));
          n = n[0];
        }
        l = n;
      }
      (l == null && (l = ""), (t = l));
    }
    ((l = Jt(t)),
      (e.defaultValue = l),
      (n = e.textContent),
      n === l && n !== "" && n !== null && (e.value = n),
      Xc(e));
  }
  function In(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var uy = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function Vf(e, t, l) {
    var n = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? n
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : n
        ? e.setProperty(t, l)
        : typeof l != "number" || l === 0 || uy.has(t)
          ? t === "float"
            ? (e.cssFloat = l)
            : (e[t] = ("" + l).trim())
          : (e[t] = l + "px");
  }
  function Zf(e, t, l) {
    if (t != null && typeof t != "object") throw Error(r(62));
    if (((e = e.style), l != null)) {
      for (var n in l)
        !l.hasOwnProperty(n) ||
          (t != null && t.hasOwnProperty(n)) ||
          (n.indexOf("--") === 0
            ? e.setProperty(n, "")
            : n === "float"
              ? (e.cssFloat = "")
              : (e[n] = ""));
      for (var a in t)
        ((n = t[a]), t.hasOwnProperty(a) && l[a] !== n && Vf(e, a, n));
    } else for (var i in t) t.hasOwnProperty(i) && Vf(e, i, t[i]);
  }
  function Zc(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var iy = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    cy =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ri(e) {
    return cy.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function Ml() {}
  var Kc = null;
  function Jc(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Pn = null,
    ea = null;
  function Kf(e) {
    var t = F(e);
    if (t && (e = t.stateNode)) {
      var l = e[Ge] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (Qc(
              e,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
            ),
            (t = l.name),
            l.type === "radio" && t != null)
          ) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + kt("" + t) + '"][type="radio"]',
              ),
                t = 0;
              t < l.length;
              t++
            ) {
              var n = l[t];
              if (n !== e && n.form === e.form) {
                var a = n[Ge] || null;
                if (!a) throw Error(r(90));
                Qc(
                  n,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name,
                );
              }
            }
            for (t = 0; t < l.length; t++)
              ((n = l[t]), n.form === e.form && Yf(n));
          }
          break e;
        case "textarea":
          Xf(e, l.value, l.defaultValue);
          break e;
        case "select":
          ((t = l.value), t != null && Wn(e, !!l.multiple, t, !1));
      }
    }
  }
  var kc = !1;
  function Jf(e, t, l) {
    if (kc) return e(t, l);
    kc = !0;
    try {
      var n = e(t);
      return n;
    } finally {
      if (
        ((kc = !1),
        (Pn !== null || ea !== null) &&
          (Fi(), Pn && ((t = Pn), (e = ea), (ea = Pn = null), Kf(t), e)))
      )
        for (t = 0; t < e.length; t++) Kf(e[t]);
    }
  }
  function ka(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var n = l[Ge] || null;
    if (n === null) return null;
    l = n[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((n = !n.disabled) ||
          ((e = e.type),
          (n = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !n));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function") throw Error(r(231, t, typeof l));
    return l;
  }
  var zl = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Fc = !1;
  if (zl)
    try {
      var Fa = {};
      (Object.defineProperty(Fa, "passive", {
        get: function () {
          Fc = !0;
        },
      }),
        window.addEventListener("test", Fa, Fa),
        window.removeEventListener("test", Fa, Fa));
    } catch {
      Fc = !1;
    }
  var Pl = null,
    $c = null,
    oi = null;
  function kf() {
    if (oi) return oi;
    var e,
      t = $c,
      l = t.length,
      n,
      a = "value" in Pl ? Pl.value : Pl.textContent,
      i = a.length;
    for (e = 0; e < l && t[e] === a[e]; e++);
    var s = l - e;
    for (n = 1; n <= s && t[l - n] === a[i - n]; n++);
    return (oi = a.slice(e, 1 < n ? 1 - n : void 0));
  }
  function fi(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function si() {
    return !0;
  }
  function Ff() {
    return !1;
  }
  function Rt(e) {
    function t(l, n, a, i, s) {
      ((this._reactName = l),
        (this._targetInst = a),
        (this.type = n),
        (this.nativeEvent = i),
        (this.target = s),
        (this.currentTarget = null));
      for (var h in e)
        e.hasOwnProperty(h) && ((l = e[h]), (this[h] = l ? l(i) : i[h]));
      return (
        (this.isDefaultPrevented = (
          i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
        )
          ? si
          : Ff),
        (this.isPropagationStopped = Ff),
        this
      );
    }
    return (
      E(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = si));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = si));
        },
        persist: function () {},
        isPersistent: si,
      }),
      t
    );
  }
  var On = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    di = Rt(On),
    $a = E({}, On, { view: 0, detail: 0 }),
    ry = Rt($a),
    Wc,
    Ic,
    Wa,
    mi = E({}, $a, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: er,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== Wa &&
              (Wa && e.type === "mousemove"
                ? ((Wc = e.screenX - Wa.screenX), (Ic = e.screenY - Wa.screenY))
                : (Ic = Wc = 0),
              (Wa = e)),
            Wc);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : Ic;
      },
    }),
    $f = Rt(mi),
    oy = E({}, mi, { dataTransfer: 0 }),
    fy = Rt(oy),
    sy = E({}, $a, { relatedTarget: 0 }),
    Pc = Rt(sy),
    dy = E({}, On, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    my = Rt(dy),
    hy = E({}, On, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    py = Rt(hy),
    yy = E({}, On, { data: 0 }),
    Wf = Rt(yy),
    gy = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    vy = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    by = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Sy(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = by[e])
        ? !!t[e]
        : !1;
  }
  function er() {
    return Sy;
  }
  var Ey = E({}, $a, {
      key: function (e) {
        if (e.key) {
          var t = gy[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = fi(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? vy[e.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: er,
      charCode: function (e) {
        return e.type === "keypress" ? fi(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? fi(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      },
    }),
    Ty = Rt(Ey),
    Ay = E({}, mi, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    If = Rt(Ay),
    _y = E({}, $a, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: er,
    }),
    Ry = Rt(_y),
    xy = E({}, On, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Oy = Rt(xy),
    Cy = E({}, mi, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
            ? -e.wheelDeltaX
            : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
            ? -e.wheelDeltaY
            : "wheelDelta" in e
              ? -e.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Ny = Rt(Cy),
    Dy = E({}, On, { newState: 0, oldState: 0 }),
    My = Rt(Dy),
    zy = [9, 13, 27, 32],
    tr = zl && "CompositionEvent" in window,
    Ia = null;
  zl && "documentMode" in document && (Ia = document.documentMode);
  var Uy = zl && "TextEvent" in window && !Ia,
    Pf = zl && (!tr || (Ia && 8 < Ia && 11 >= Ia)),
    es = " ",
    ts = !1;
  function ls(e, t) {
    switch (e) {
      case "keyup":
        return zy.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function ns(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var ta = !1;
  function wy(e, t) {
    switch (e) {
      case "compositionend":
        return ns(t);
      case "keypress":
        return t.which !== 32 ? null : ((ts = !0), es);
      case "textInput":
        return ((e = t.data), e === es && ts ? null : e);
      default:
        return null;
    }
  }
  function Ly(e, t) {
    if (ta)
      return e === "compositionend" || (!tr && ls(e, t))
        ? ((e = kf()), (oi = $c = Pl = null), (ta = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Pf && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Hy = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function as(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Hy[e.type] : t === "textarea";
  }
  function us(e, t, l, n) {
    (Pn ? (ea ? ea.push(n) : (ea = [n])) : (Pn = n),
      (t = lc(t, "onChange")),
      0 < t.length &&
        ((l = new di("onChange", "change", null, l, n)),
        e.push({ event: l, listeners: t })));
  }
  var Pa = null,
    eu = null;
  function By(e) {
    Gm(e, 0);
  }
  function hi(e) {
    var t = Oe(e);
    if (Yf(t)) return e;
  }
  function is(e, t) {
    if (e === "change") return t;
  }
  var cs = !1;
  if (zl) {
    var lr;
    if (zl) {
      var nr = "oninput" in document;
      if (!nr) {
        var rs = document.createElement("div");
        (rs.setAttribute("oninput", "return;"),
          (nr = typeof rs.oninput == "function"));
      }
      lr = nr;
    } else lr = !1;
    cs = lr && (!document.documentMode || 9 < document.documentMode);
  }
  function os() {
    Pa && (Pa.detachEvent("onpropertychange", fs), (eu = Pa = null));
  }
  function fs(e) {
    if (e.propertyName === "value" && hi(eu)) {
      var t = [];
      (us(t, eu, e, Jc(e)), Jf(By, t));
    }
  }
  function jy(e, t, l) {
    e === "focusin"
      ? (os(), (Pa = t), (eu = l), Pa.attachEvent("onpropertychange", fs))
      : e === "focusout" && os();
  }
  function qy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return hi(eu);
  }
  function Yy(e, t) {
    if (e === "click") return hi(t);
  }
  function Gy(e, t) {
    if (e === "input" || e === "change") return hi(t);
  }
  function Xy(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var Lt = typeof Object.is == "function" ? Object.is : Xy;
  function tu(e, t) {
    if (Lt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var l = Object.keys(e),
      n = Object.keys(t);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var a = l[n];
      if (!Fl.call(t, a) || !Lt(e[a], t[a])) return !1;
    }
    return !0;
  }
  function ss(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ds(e, t) {
    var l = ss(e);
    e = 0;
    for (var n; l; ) {
      if (l.nodeType === 3) {
        if (((n = e + l.textContent.length), e <= t && n >= t))
          return { node: l, offset: t - e };
        e = n;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = ss(l);
    }
  }
  function ms(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? ms(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function hs(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = ci(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = ci(e.document);
    }
    return t;
  }
  function ar(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  var Qy = zl && "documentMode" in document && 11 >= document.documentMode,
    la = null,
    ur = null,
    lu = null,
    ir = !1;
  function ps(e, t, l) {
    var n =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    ir ||
      la == null ||
      la !== ci(n) ||
      ((n = la),
      "selectionStart" in n && ar(n)
        ? (n = { start: n.selectionStart, end: n.selectionEnd })
        : ((n = (
            (n.ownerDocument && n.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (n = {
            anchorNode: n.anchorNode,
            anchorOffset: n.anchorOffset,
            focusNode: n.focusNode,
            focusOffset: n.focusOffset,
          })),
      (lu && tu(lu, n)) ||
        ((lu = n),
        (n = lc(ur, "onSelect")),
        0 < n.length &&
          ((t = new di("onSelect", "select", null, t, l)),
          e.push({ event: t, listeners: n }),
          (t.target = la))));
  }
  function Cn(e, t) {
    var l = {};
    return (
      (l[e.toLowerCase()] = t.toLowerCase()),
      (l["Webkit" + e] = "webkit" + t),
      (l["Moz" + e] = "moz" + t),
      l
    );
  }
  var na = {
      animationend: Cn("Animation", "AnimationEnd"),
      animationiteration: Cn("Animation", "AnimationIteration"),
      animationstart: Cn("Animation", "AnimationStart"),
      transitionrun: Cn("Transition", "TransitionRun"),
      transitionstart: Cn("Transition", "TransitionStart"),
      transitioncancel: Cn("Transition", "TransitionCancel"),
      transitionend: Cn("Transition", "TransitionEnd"),
    },
    cr = {},
    ys = {};
  zl &&
    ((ys = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete na.animationend.animation,
      delete na.animationiteration.animation,
      delete na.animationstart.animation),
    "TransitionEvent" in window || delete na.transitionend.transition);
  function Nn(e) {
    if (cr[e]) return cr[e];
    if (!na[e]) return e;
    var t = na[e],
      l;
    for (l in t) if (t.hasOwnProperty(l) && l in ys) return (cr[e] = t[l]);
    return e;
  }
  var gs = Nn("animationend"),
    vs = Nn("animationiteration"),
    bs = Nn("animationstart"),
    Vy = Nn("transitionrun"),
    Zy = Nn("transitionstart"),
    Ky = Nn("transitioncancel"),
    Ss = Nn("transitionend"),
    Es = new Map(),
    rr =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  rr.push("scrollEnd");
  function ol(e, t) {
    (Es.set(e, t), _t(t, [e]));
  }
  var pi =
      typeof reportError == "function"
        ? reportError
        : function (e) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var t = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof e == "object" &&
                  e !== null &&
                  typeof e.message == "string"
                    ? String(e.message)
                    : String(e),
                error: e,
              });
              if (!window.dispatchEvent(t)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", e);
              return;
            }
            console.error(e);
          },
    Ft = [],
    aa = 0,
    or = 0;
  function yi() {
    for (var e = aa, t = (or = aa = 0); t < e; ) {
      var l = Ft[t];
      Ft[t++] = null;
      var n = Ft[t];
      Ft[t++] = null;
      var a = Ft[t];
      Ft[t++] = null;
      var i = Ft[t];
      if (((Ft[t++] = null), n !== null && a !== null)) {
        var s = n.pending;
        (s === null ? (a.next = a) : ((a.next = s.next), (s.next = a)),
          (n.pending = a));
      }
      i !== 0 && Ts(l, a, i);
    }
  }
  function gi(e, t, l, n) {
    ((Ft[aa++] = e),
      (Ft[aa++] = t),
      (Ft[aa++] = l),
      (Ft[aa++] = n),
      (or |= n),
      (e.lanes |= n),
      (e = e.alternate),
      e !== null && (e.lanes |= n));
  }
  function fr(e, t, l, n) {
    return (gi(e, t, l, n), vi(e));
  }
  function Dn(e, t) {
    return (gi(e, null, null, t), vi(e));
  }
  function Ts(e, t, l) {
    e.lanes |= l;
    var n = e.alternate;
    n !== null && (n.lanes |= l);
    for (var a = !1, i = e.return; i !== null; )
      ((i.childLanes |= l),
        (n = i.alternate),
        n !== null && (n.childLanes |= l),
        i.tag === 22 &&
          ((e = i.stateNode), e === null || e._visibility & 1 || (a = !0)),
        (e = i),
        (i = i.return));
    return e.tag === 3
      ? ((i = e.stateNode),
        a &&
          t !== null &&
          ((a = 31 - Pe(l)),
          (e = i.hiddenUpdates),
          (n = e[a]),
          n === null ? (e[a] = [t]) : n.push(t),
          (t.lane = l | 536870912)),
        i)
      : null;
  }
  function vi(e) {
    if (50 < _u) throw ((_u = 0), (So = null), Error(r(185)));
    for (var t = e.return; t !== null; ) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var ua = {};
  function Jy(e, t, l, n) {
    ((this.tag = e),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = n),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function Ht(e, t, l, n) {
    return new Jy(e, t, l, n);
  }
  function sr(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function Ul(e, t) {
    var l = e.alternate;
    return (
      l === null
        ? ((l = Ht(e.tag, t, e.key, e.mode)),
          (l.elementType = e.elementType),
          (l.type = e.type),
          (l.stateNode = e.stateNode),
          (l.alternate = e),
          (e.alternate = l))
        : ((l.pendingProps = t),
          (l.type = e.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = e.flags & 65011712),
      (l.childLanes = e.childLanes),
      (l.lanes = e.lanes),
      (l.child = e.child),
      (l.memoizedProps = e.memoizedProps),
      (l.memoizedState = e.memoizedState),
      (l.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (l.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (l.sibling = e.sibling),
      (l.index = e.index),
      (l.ref = e.ref),
      (l.refCleanup = e.refCleanup),
      l
    );
  }
  function As(e, t) {
    e.flags &= 65011714;
    var l = e.alternate;
    return (
      l === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = l.childLanes),
          (e.lanes = l.lanes),
          (e.child = l.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = l.memoizedProps),
          (e.memoizedState = l.memoizedState),
          (e.updateQueue = l.updateQueue),
          (e.type = l.type),
          (t = l.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function bi(e, t, l, n, a, i) {
    var s = 0;
    if (((n = e), typeof e == "function")) sr(e) && (s = 1);
    else if (typeof e == "string")
      s = Ig(e, l, k.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (e) {
        case Ze:
          return (
            (e = Ht(31, l, t, a)),
            (e.elementType = Ze),
            (e.lanes = i),
            e
          );
        case B:
          return Mn(l.children, a, i, t);
        case N:
          ((s = 8), (a |= 24));
          break;
        case K:
          return (
            (e = Ht(12, l, t, a | 2)),
            (e.elementType = K),
            (e.lanes = i),
            e
          );
        case ce:
          return (
            (e = Ht(13, l, t, a)),
            (e.elementType = ce),
            (e.lanes = i),
            e
          );
        case ne:
          return (
            (e = Ht(19, l, t, a)),
            (e.elementType = ne),
            (e.lanes = i),
            e
          );
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Z:
                s = 10;
                break e;
              case le:
                s = 9;
                break e;
              case ee:
                s = 11;
                break e;
              case J:
                s = 14;
                break e;
              case ye:
                ((s = 16), (n = null));
                break e;
            }
          ((s = 29),
            (l = Error(r(130, e === null ? "null" : typeof e, ""))),
            (n = null));
      }
    return (
      (t = Ht(s, l, t, a)),
      (t.elementType = e),
      (t.type = n),
      (t.lanes = i),
      t
    );
  }
  function Mn(e, t, l, n) {
    return ((e = Ht(7, e, n, t)), (e.lanes = l), e);
  }
  function dr(e, t, l) {
    return ((e = Ht(6, e, null, t)), (e.lanes = l), e);
  }
  function _s(e) {
    var t = Ht(18, null, null, 0);
    return ((t.stateNode = e), t);
  }
  function mr(e, t, l) {
    return (
      (t = Ht(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = l),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  var Rs = new WeakMap();
  function $t(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Rs.get(e);
      return l !== void 0
        ? l
        : ((t = { value: e, source: t, stack: _l(t) }), Rs.set(e, t), t);
    }
    return { value: e, source: t, stack: _l(t) };
  }
  var ia = [],
    ca = 0,
    Si = null,
    nu = 0,
    Wt = [],
    It = 0,
    en = null,
    yl = 1,
    gl = "";
  function wl(e, t) {
    ((ia[ca++] = nu), (ia[ca++] = Si), (Si = e), (nu = t));
  }
  function xs(e, t, l) {
    ((Wt[It++] = yl), (Wt[It++] = gl), (Wt[It++] = en), (en = e));
    var n = yl;
    e = gl;
    var a = 32 - Pe(n) - 1;
    ((n &= ~(1 << a)), (l += 1));
    var i = 32 - Pe(t) + a;
    if (30 < i) {
      var s = a - (a % 5);
      ((i = (n & ((1 << s) - 1)).toString(32)),
        (n >>= s),
        (a -= s),
        (yl = (1 << (32 - Pe(t) + a)) | (l << a) | n),
        (gl = i + e));
    } else ((yl = (1 << i) | (l << a) | n), (gl = e));
  }
  function hr(e) {
    e.return !== null && (wl(e, 1), xs(e, 1, 0));
  }
  function pr(e) {
    for (; e === Si; )
      ((Si = ia[--ca]), (ia[ca] = null), (nu = ia[--ca]), (ia[ca] = null));
    for (; e === en; )
      ((en = Wt[--It]),
        (Wt[It] = null),
        (gl = Wt[--It]),
        (Wt[It] = null),
        (yl = Wt[--It]),
        (Wt[It] = null));
  }
  function Os(e, t) {
    ((Wt[It++] = yl),
      (Wt[It++] = gl),
      (Wt[It++] = en),
      (yl = t.id),
      (gl = t.overflow),
      (en = e));
  }
  var dt = null,
    He = null,
    Se = !1,
    tn = null,
    Pt = !1,
    yr = Error(r(519));
  function ln(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (au($t(t, e)), yr);
  }
  function Cs(e) {
    var t = e.stateNode,
      l = e.type,
      n = e.memoizedProps;
    switch (((t[et] = e), (t[Ge] = n), l)) {
      case "dialog":
        (pe("cancel", t), pe("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        pe("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < xu.length; l++) pe(xu[l], t);
        break;
      case "source":
        pe("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (pe("error", t), pe("load", t));
        break;
      case "details":
        pe("toggle", t);
        break;
      case "input":
        (pe("invalid", t),
          Gf(
            t,
            n.value,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name,
            !0,
          ));
        break;
      case "select":
        pe("invalid", t);
        break;
      case "textarea":
        (pe("invalid", t), Qf(t, n.value, n.defaultValue, n.children));
    }
    ((l = n.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      t.textContent === "" + l ||
      n.suppressHydrationWarning === !0 ||
      Zm(t.textContent, l)
        ? (n.popover != null && (pe("beforetoggle", t), pe("toggle", t)),
          n.onScroll != null && pe("scroll", t),
          n.onScrollEnd != null && pe("scrollend", t),
          n.onClick != null && (t.onclick = Ml),
          (t = !0))
        : (t = !1),
      t || ln(e, !0));
  }
  function Ns(e) {
    for (dt = e.return; dt; )
      switch (dt.tag) {
        case 5:
        case 31:
        case 13:
          Pt = !1;
          return;
        case 27:
        case 3:
          Pt = !0;
          return;
        default:
          dt = dt.return;
      }
  }
  function ra(e) {
    if (e !== dt) return !1;
    if (!Se) return (Ns(e), (Se = !0), !1);
    var t = e.tag,
      l;
    if (
      ((l = t !== 3 && t !== 27) &&
        ((l = t === 5) &&
          ((l = e.type),
          (l =
            !(l !== "form" && l !== "button") || Lo(e.type, e.memoizedProps))),
        (l = !l)),
      l && He && ln(e),
      Ns(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(r(317));
      He = eh(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(r(317));
      He = eh(e);
    } else
      t === 27
        ? ((t = He), gn(e.type) ? ((e = Yo), (Yo = null), (He = e)) : (He = t))
        : (He = dt ? tl(e.stateNode.nextSibling) : null);
    return !0;
  }
  function zn() {
    ((He = dt = null), (Se = !1));
  }
  function gr() {
    var e = tn;
    return (
      e !== null &&
        (Nt === null ? (Nt = e) : Nt.push.apply(Nt, e), (tn = null)),
      e
    );
  }
  function au(e) {
    tn === null ? (tn = [e]) : tn.push(e);
  }
  var vr = b(null),
    Un = null,
    Ll = null;
  function nn(e, t, l) {
    (G(vr, t._currentValue), (t._currentValue = l));
  }
  function Hl(e) {
    ((e._currentValue = vr.current), L(vr));
  }
  function br(e, t, l) {
    for (; e !== null; ) {
      var n = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), n !== null && (n.childLanes |= t))
          : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t),
        e === l)
      )
        break;
      e = e.return;
    }
  }
  function Sr(e, t, l, n) {
    var a = e.child;
    for (a !== null && (a.return = e); a !== null; ) {
      var i = a.dependencies;
      if (i !== null) {
        var s = a.child;
        i = i.firstContext;
        e: for (; i !== null; ) {
          var h = i;
          i = a;
          for (var v = 0; v < t.length; v++)
            if (h.context === t[v]) {
              ((i.lanes |= l),
                (h = i.alternate),
                h !== null && (h.lanes |= l),
                br(i.return, l, e),
                n || (s = null));
              break e;
            }
          i = h.next;
        }
      } else if (a.tag === 18) {
        if (((s = a.return), s === null)) throw Error(r(341));
        ((s.lanes |= l),
          (i = s.alternate),
          i !== null && (i.lanes |= l),
          br(s, l, e),
          (s = null));
      } else s = a.child;
      if (s !== null) s.return = a;
      else
        for (s = a; s !== null; ) {
          if (s === e) {
            s = null;
            break;
          }
          if (((a = s.sibling), a !== null)) {
            ((a.return = s.return), (s = a));
            break;
          }
          s = s.return;
        }
      a = s;
    }
  }
  function oa(e, t, l, n) {
    e = null;
    for (var a = t, i = !1; a !== null; ) {
      if (!i) {
        if ((a.flags & 524288) !== 0) i = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var s = a.alternate;
        if (s === null) throw Error(r(387));
        if (((s = s.memoizedProps), s !== null)) {
          var h = a.type;
          Lt(a.pendingProps.value, s.value) ||
            (e !== null ? e.push(h) : (e = [h]));
        }
      } else if (a === be.current) {
        if (((s = a.alternate), s === null)) throw Error(r(387));
        s.memoizedState.memoizedState !== a.memoizedState.memoizedState &&
          (e !== null ? e.push(Mu) : (e = [Mu]));
      }
      a = a.return;
    }
    (e !== null && Sr(t, e, l, n), (t.flags |= 262144));
  }
  function Ei(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Lt(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function wn(e) {
    ((Un = e),
      (Ll = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function mt(e) {
    return Ds(Un, e);
  }
  function Ti(e, t) {
    return (Un === null && wn(e), Ds(e, t));
  }
  function Ds(e, t) {
    var l = t._currentValue;
    if (((t = { context: t, memoizedValue: l, next: null }), Ll === null)) {
      if (e === null) throw Error(r(308));
      ((Ll = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288));
    } else Ll = Ll.next = t;
    return l;
  }
  var ky =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (l, n) {
                  e.push(n);
                },
              });
            this.abort = function () {
              ((t.aborted = !0),
                e.forEach(function (l) {
                  return l();
                }));
            };
          },
    Fy = u.unstable_scheduleCallback,
    $y = u.unstable_NormalPriority,
    tt = {
      $$typeof: Z,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function Er() {
    return { controller: new ky(), data: new Map(), refCount: 0 };
  }
  function uu(e) {
    (e.refCount--,
      e.refCount === 0 &&
        Fy($y, function () {
          e.controller.abort();
        }));
  }
  var iu = null,
    Tr = 0,
    fa = 0,
    sa = null;
  function Wy(e, t) {
    if (iu === null) {
      var l = (iu = []);
      ((Tr = 0),
        (fa = xo()),
        (sa = {
          status: "pending",
          value: void 0,
          then: function (n) {
            l.push(n);
          },
        }));
    }
    return (Tr++, t.then(Ms, Ms), t);
  }
  function Ms() {
    if (--Tr === 0 && iu !== null) {
      sa !== null && (sa.status = "fulfilled");
      var e = iu;
      ((iu = null), (fa = 0), (sa = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Iy(e, t) {
    var l = [],
      n = {
        status: "pending",
        value: null,
        reason: null,
        then: function (a) {
          l.push(a);
        },
      };
    return (
      e.then(
        function () {
          ((n.status = "fulfilled"), (n.value = t));
          for (var a = 0; a < l.length; a++) (0, l[a])(t);
        },
        function (a) {
          for (n.status = "rejected", n.reason = a, a = 0; a < l.length; a++)
            (0, l[a])(void 0);
        },
      ),
      n
    );
  }
  var zs = U.S;
  U.S = function (e, t) {
    ((pm = ft()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        Wy(e, t),
      zs !== null && zs(e, t));
  };
  var Ln = b(null);
  function Ar() {
    var e = Ln.current;
    return e !== null ? e : Ue.pooledCache;
  }
  function Ai(e, t) {
    t === null ? G(Ln, Ln.current) : G(Ln, t.pool);
  }
  function Us() {
    var e = Ar();
    return e === null ? null : { parent: tt._currentValue, pool: e };
  }
  var da = Error(r(460)),
    _r = Error(r(474)),
    _i = Error(r(542)),
    Ri = { then: function () {} };
  function ws(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function Ls(e, t, l) {
    switch (
      ((l = e[l]),
      l === void 0 ? e.push(t) : l !== t && (t.then(Ml, Ml), (t = l)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw ((e = t.reason), Bs(e), e);
      default:
        if (typeof t.status == "string") t.then(Ml, Ml);
        else {
          if (((e = Ue), e !== null && 100 < e.shellSuspendCounter))
            throw Error(r(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (n) {
                if (t.status === "pending") {
                  var a = t;
                  ((a.status = "fulfilled"), (a.value = n));
                }
              },
              function (n) {
                if (t.status === "pending") {
                  var a = t;
                  ((a.status = "rejected"), (a.reason = n));
                }
              },
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), Bs(e), e);
        }
        throw ((Bn = t), da);
    }
  }
  function Hn(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? ((Bn = l), da)
        : l;
    }
  }
  var Bn = null;
  function Hs() {
    if (Bn === null) throw Error(r(459));
    var e = Bn;
    return ((Bn = null), e);
  }
  function Bs(e) {
    if (e === da || e === _i) throw Error(r(483));
  }
  var ma = null,
    cu = 0;
  function xi(e) {
    var t = cu;
    return ((cu += 1), ma === null && (ma = []), Ls(ma, e, t));
  }
  function ru(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function Oi(e, t) {
    throw t.$$typeof === q
      ? Error(r(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          r(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e,
          ),
        ));
  }
  function js(e) {
    function t(_, A) {
      if (e) {
        var R = _.deletions;
        R === null ? ((_.deletions = [A]), (_.flags |= 16)) : R.push(A);
      }
    }
    function l(_, A) {
      if (!e) return null;
      for (; A !== null; ) (t(_, A), (A = A.sibling));
      return null;
    }
    function n(_) {
      for (var A = new Map(); _ !== null; )
        (_.key !== null ? A.set(_.key, _) : A.set(_.index, _), (_ = _.sibling));
      return A;
    }
    function a(_, A) {
      return ((_ = Ul(_, A)), (_.index = 0), (_.sibling = null), _);
    }
    function i(_, A, R) {
      return (
        (_.index = R),
        e
          ? ((R = _.alternate),
            R !== null
              ? ((R = R.index), R < A ? ((_.flags |= 67108866), A) : R)
              : ((_.flags |= 67108866), A))
          : ((_.flags |= 1048576), A)
      );
    }
    function s(_) {
      return (e && _.alternate === null && (_.flags |= 67108866), _);
    }
    function h(_, A, R, H) {
      return A === null || A.tag !== 6
        ? ((A = dr(R, _.mode, H)), (A.return = _), A)
        : ((A = a(A, R)), (A.return = _), A);
    }
    function v(_, A, R, H) {
      var ae = R.type;
      return ae === B
        ? w(_, A, R.props.children, H, R.key)
        : A !== null &&
            (A.elementType === ae ||
              (typeof ae == "object" &&
                ae !== null &&
                ae.$$typeof === ye &&
                Hn(ae) === A.type))
          ? ((A = a(A, R.props)), ru(A, R), (A.return = _), A)
          : ((A = bi(R.type, R.key, R.props, null, _.mode, H)),
            ru(A, R),
            (A.return = _),
            A);
    }
    function x(_, A, R, H) {
      return A === null ||
        A.tag !== 4 ||
        A.stateNode.containerInfo !== R.containerInfo ||
        A.stateNode.implementation !== R.implementation
        ? ((A = mr(R, _.mode, H)), (A.return = _), A)
        : ((A = a(A, R.children || [])), (A.return = _), A);
    }
    function w(_, A, R, H, ae) {
      return A === null || A.tag !== 7
        ? ((A = Mn(R, _.mode, H, ae)), (A.return = _), A)
        : ((A = a(A, R)), (A.return = _), A);
    }
    function j(_, A, R) {
      if (
        (typeof A == "string" && A !== "") ||
        typeof A == "number" ||
        typeof A == "bigint"
      )
        return ((A = dr("" + A, _.mode, R)), (A.return = _), A);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case V:
            return (
              (R = bi(A.type, A.key, A.props, null, _.mode, R)),
              ru(R, A),
              (R.return = _),
              R
            );
          case O:
            return ((A = mr(A, _.mode, R)), (A.return = _), A);
          case ye:
            return ((A = Hn(A)), j(_, A, R));
        }
        if (Le(A) || we(A))
          return ((A = Mn(A, _.mode, R, null)), (A.return = _), A);
        if (typeof A.then == "function") return j(_, xi(A), R);
        if (A.$$typeof === Z) return j(_, Ti(_, A), R);
        Oi(_, A);
      }
      return null;
    }
    function C(_, A, R, H) {
      var ae = A !== null ? A.key : null;
      if (
        (typeof R == "string" && R !== "") ||
        typeof R == "number" ||
        typeof R == "bigint"
      )
        return ae !== null ? null : h(_, A, "" + R, H);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case V:
            return R.key === ae ? v(_, A, R, H) : null;
          case O:
            return R.key === ae ? x(_, A, R, H) : null;
          case ye:
            return ((R = Hn(R)), C(_, A, R, H));
        }
        if (Le(R) || we(R)) return ae !== null ? null : w(_, A, R, H, null);
        if (typeof R.then == "function") return C(_, A, xi(R), H);
        if (R.$$typeof === Z) return C(_, A, Ti(_, R), H);
        Oi(_, R);
      }
      return null;
    }
    function z(_, A, R, H, ae) {
      if (
        (typeof H == "string" && H !== "") ||
        typeof H == "number" ||
        typeof H == "bigint"
      )
        return ((_ = _.get(R) || null), h(A, _, "" + H, ae));
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case V:
            return (
              (_ = _.get(H.key === null ? R : H.key) || null),
              v(A, _, H, ae)
            );
          case O:
            return (
              (_ = _.get(H.key === null ? R : H.key) || null),
              x(A, _, H, ae)
            );
          case ye:
            return ((H = Hn(H)), z(_, A, R, H, ae));
        }
        if (Le(H) || we(H))
          return ((_ = _.get(R) || null), w(A, _, H, ae, null));
        if (typeof H.then == "function") return z(_, A, R, xi(H), ae);
        if (H.$$typeof === Z) return z(_, A, R, Ti(A, H), ae);
        Oi(A, H);
      }
      return null;
    }
    function W(_, A, R, H) {
      for (
        var ae = null, Ae = null, P = A, se = (A = 0), ve = null;
        P !== null && se < R.length;
        se++
      ) {
        P.index > se ? ((ve = P), (P = null)) : (ve = P.sibling);
        var _e = C(_, P, R[se], H);
        if (_e === null) {
          P === null && (P = ve);
          break;
        }
        (e && P && _e.alternate === null && t(_, P),
          (A = i(_e, A, se)),
          Ae === null ? (ae = _e) : (Ae.sibling = _e),
          (Ae = _e),
          (P = ve));
      }
      if (se === R.length) return (l(_, P), Se && wl(_, se), ae);
      if (P === null) {
        for (; se < R.length; se++)
          ((P = j(_, R[se], H)),
            P !== null &&
              ((A = i(P, A, se)),
              Ae === null ? (ae = P) : (Ae.sibling = P),
              (Ae = P)));
        return (Se && wl(_, se), ae);
      }
      for (P = n(P); se < R.length; se++)
        ((ve = z(P, _, se, R[se], H)),
          ve !== null &&
            (e &&
              ve.alternate !== null &&
              P.delete(ve.key === null ? se : ve.key),
            (A = i(ve, A, se)),
            Ae === null ? (ae = ve) : (Ae.sibling = ve),
            (Ae = ve)));
      return (
        e &&
          P.forEach(function (Tn) {
            return t(_, Tn);
          }),
        Se && wl(_, se),
        ae
      );
    }
    function ue(_, A, R, H) {
      if (R == null) throw Error(r(151));
      for (
        var ae = null, Ae = null, P = A, se = (A = 0), ve = null, _e = R.next();
        P !== null && !_e.done;
        se++, _e = R.next()
      ) {
        P.index > se ? ((ve = P), (P = null)) : (ve = P.sibling);
        var Tn = C(_, P, _e.value, H);
        if (Tn === null) {
          P === null && (P = ve);
          break;
        }
        (e && P && Tn.alternate === null && t(_, P),
          (A = i(Tn, A, se)),
          Ae === null ? (ae = Tn) : (Ae.sibling = Tn),
          (Ae = Tn),
          (P = ve));
      }
      if (_e.done) return (l(_, P), Se && wl(_, se), ae);
      if (P === null) {
        for (; !_e.done; se++, _e = R.next())
          ((_e = j(_, _e.value, H)),
            _e !== null &&
              ((A = i(_e, A, se)),
              Ae === null ? (ae = _e) : (Ae.sibling = _e),
              (Ae = _e)));
        return (Se && wl(_, se), ae);
      }
      for (P = n(P); !_e.done; se++, _e = R.next())
        ((_e = z(P, _, se, _e.value, H)),
          _e !== null &&
            (e &&
              _e.alternate !== null &&
              P.delete(_e.key === null ? se : _e.key),
            (A = i(_e, A, se)),
            Ae === null ? (ae = _e) : (Ae.sibling = _e),
            (Ae = _e)));
      return (
        e &&
          P.forEach(function (o0) {
            return t(_, o0);
          }),
        Se && wl(_, se),
        ae
      );
    }
    function ze(_, A, R, H) {
      if (
        (typeof R == "object" &&
          R !== null &&
          R.type === B &&
          R.key === null &&
          (R = R.props.children),
        typeof R == "object" && R !== null)
      ) {
        switch (R.$$typeof) {
          case V:
            e: {
              for (var ae = R.key; A !== null; ) {
                if (A.key === ae) {
                  if (((ae = R.type), ae === B)) {
                    if (A.tag === 7) {
                      (l(_, A.sibling),
                        (H = a(A, R.props.children)),
                        (H.return = _),
                        (_ = H));
                      break e;
                    }
                  } else if (
                    A.elementType === ae ||
                    (typeof ae == "object" &&
                      ae !== null &&
                      ae.$$typeof === ye &&
                      Hn(ae) === A.type)
                  ) {
                    (l(_, A.sibling),
                      (H = a(A, R.props)),
                      ru(H, R),
                      (H.return = _),
                      (_ = H));
                    break e;
                  }
                  l(_, A);
                  break;
                } else t(_, A);
                A = A.sibling;
              }
              R.type === B
                ? ((H = Mn(R.props.children, _.mode, H, R.key)),
                  (H.return = _),
                  (_ = H))
                : ((H = bi(R.type, R.key, R.props, null, _.mode, H)),
                  ru(H, R),
                  (H.return = _),
                  (_ = H));
            }
            return s(_);
          case O:
            e: {
              for (ae = R.key; A !== null; ) {
                if (A.key === ae)
                  if (
                    A.tag === 4 &&
                    A.stateNode.containerInfo === R.containerInfo &&
                    A.stateNode.implementation === R.implementation
                  ) {
                    (l(_, A.sibling),
                      (H = a(A, R.children || [])),
                      (H.return = _),
                      (_ = H));
                    break e;
                  } else {
                    l(_, A);
                    break;
                  }
                else t(_, A);
                A = A.sibling;
              }
              ((H = mr(R, _.mode, H)), (H.return = _), (_ = H));
            }
            return s(_);
          case ye:
            return ((R = Hn(R)), ze(_, A, R, H));
        }
        if (Le(R)) return W(_, A, R, H);
        if (we(R)) {
          if (((ae = we(R)), typeof ae != "function")) throw Error(r(150));
          return ((R = ae.call(R)), ue(_, A, R, H));
        }
        if (typeof R.then == "function") return ze(_, A, xi(R), H);
        if (R.$$typeof === Z) return ze(_, A, Ti(_, R), H);
        Oi(_, R);
      }
      return (typeof R == "string" && R !== "") ||
        typeof R == "number" ||
        typeof R == "bigint"
        ? ((R = "" + R),
          A !== null && A.tag === 6
            ? (l(_, A.sibling), (H = a(A, R)), (H.return = _), (_ = H))
            : (l(_, A), (H = dr(R, _.mode, H)), (H.return = _), (_ = H)),
          s(_))
        : l(_, A);
    }
    return function (_, A, R, H) {
      try {
        cu = 0;
        var ae = ze(_, A, R, H);
        return ((ma = null), ae);
      } catch (P) {
        if (P === da || P === _i) throw P;
        var Ae = Ht(29, P, null, _.mode);
        return ((Ae.lanes = H), (Ae.return = _), Ae);
      }
    };
  }
  var jn = js(!0),
    qs = js(!1),
    an = !1;
  function Rr(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function xr(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null,
        }));
  }
  function un(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function cn(e, t, l) {
    var n = e.updateQueue;
    if (n === null) return null;
    if (((n = n.shared), (xe & 2) !== 0)) {
      var a = n.pending;
      return (
        a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
        (n.pending = t),
        (t = vi(e)),
        Ts(e, null, l),
        t
      );
    }
    return (gi(e, n, t, l), vi(e));
  }
  function ou(e, t, l) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (l & 4194048) !== 0))
    ) {
      var n = t.lanes;
      ((n &= e.pendingLanes), (l |= n), (t.lanes = l), Qa(e, l));
    }
  }
  function Or(e, t) {
    var l = e.updateQueue,
      n = e.alternate;
    if (n !== null && ((n = n.updateQueue), l === n)) {
      var a = null,
        i = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var s = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (i === null ? (a = i = s) : (i = i.next = s), (l = l.next));
        } while (l !== null);
        i === null ? (a = i = t) : (i = i.next = t);
      } else a = i = t;
      ((l = {
        baseState: n.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: i,
        shared: n.shared,
        callbacks: n.callbacks,
      }),
        (e.updateQueue = l));
      return;
    }
    ((e = l.lastBaseUpdate),
      e === null ? (l.firstBaseUpdate = t) : (e.next = t),
      (l.lastBaseUpdate = t));
  }
  var Cr = !1;
  function fu() {
    if (Cr) {
      var e = sa;
      if (e !== null) throw e;
    }
  }
  function su(e, t, l, n) {
    Cr = !1;
    var a = e.updateQueue;
    an = !1;
    var i = a.firstBaseUpdate,
      s = a.lastBaseUpdate,
      h = a.shared.pending;
    if (h !== null) {
      a.shared.pending = null;
      var v = h,
        x = v.next;
      ((v.next = null), s === null ? (i = x) : (s.next = x), (s = v));
      var w = e.alternate;
      w !== null &&
        ((w = w.updateQueue),
        (h = w.lastBaseUpdate),
        h !== s &&
          (h === null ? (w.firstBaseUpdate = x) : (h.next = x),
          (w.lastBaseUpdate = v)));
    }
    if (i !== null) {
      var j = a.baseState;
      ((s = 0), (w = x = v = null), (h = i));
      do {
        var C = h.lane & -536870913,
          z = C !== h.lane;
        if (z ? (ge & C) === C : (n & C) === C) {
          (C !== 0 && C === fa && (Cr = !0),
            w !== null &&
              (w = w.next =
                {
                  lane: 0,
                  tag: h.tag,
                  payload: h.payload,
                  callback: null,
                  next: null,
                }));
          e: {
            var W = e,
              ue = h;
            C = t;
            var ze = l;
            switch (ue.tag) {
              case 1:
                if (((W = ue.payload), typeof W == "function")) {
                  j = W.call(ze, j, C);
                  break e;
                }
                j = W;
                break e;
              case 3:
                W.flags = (W.flags & -65537) | 128;
              case 0:
                if (
                  ((W = ue.payload),
                  (C = typeof W == "function" ? W.call(ze, j, C) : W),
                  C == null)
                )
                  break e;
                j = E({}, j, C);
                break e;
              case 2:
                an = !0;
            }
          }
          ((C = h.callback),
            C !== null &&
              ((e.flags |= 64),
              z && (e.flags |= 8192),
              (z = a.callbacks),
              z === null ? (a.callbacks = [C]) : z.push(C)));
        } else
          ((z = {
            lane: C,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null,
          }),
            w === null ? ((x = w = z), (v = j)) : (w = w.next = z),
            (s |= C));
        if (((h = h.next), h === null)) {
          if (((h = a.shared.pending), h === null)) break;
          ((z = h),
            (h = z.next),
            (z.next = null),
            (a.lastBaseUpdate = z),
            (a.shared.pending = null));
        }
      } while (!0);
      (w === null && (v = j),
        (a.baseState = v),
        (a.firstBaseUpdate = x),
        (a.lastBaseUpdate = w),
        i === null && (a.shared.lanes = 0),
        (dn |= s),
        (e.lanes = s),
        (e.memoizedState = j));
    }
  }
  function Ys(e, t) {
    if (typeof e != "function") throw Error(r(191, e));
    e.call(t);
  }
  function Gs(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++) Ys(l[e], t);
  }
  var ha = b(null),
    Ci = b(0);
  function Xs(e, t) {
    ((e = Zl), G(Ci, e), G(ha, t), (Zl = e | t.baseLanes));
  }
  function Nr() {
    (G(Ci, Zl), G(ha, ha.current));
  }
  function Dr() {
    ((Zl = Ci.current), L(ha), L(Ci));
  }
  var Bt = b(null),
    el = null;
  function rn(e) {
    var t = e.alternate;
    (G($e, $e.current & 1),
      G(Bt, e),
      el === null &&
        (t === null || ha.current !== null || t.memoizedState !== null) &&
        (el = e));
  }
  function Mr(e) {
    (G($e, $e.current), G(Bt, e), el === null && (el = e));
  }
  function Qs(e) {
    e.tag === 22
      ? (G($e, $e.current), G(Bt, e), el === null && (el = e))
      : on();
  }
  function on() {
    (G($e, $e.current), G(Bt, Bt.current));
  }
  function jt(e) {
    (L(Bt), el === e && (el = null), L($e));
  }
  var $e = b(0);
  function Ni(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || jo(l) || qo(l)))
          return t;
      } else if (
        t.tag === 19 &&
        (t.memoizedProps.revealOrder === "forwards" ||
          t.memoizedProps.revealOrder === "backwards" ||
          t.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          t.memoizedProps.revealOrder === "together")
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var Bl = 0,
    fe = null,
    De = null,
    lt = null,
    Di = !1,
    pa = !1,
    qn = !1,
    Mi = 0,
    du = 0,
    ya = null,
    Py = 0;
  function Je() {
    throw Error(r(321));
  }
  function zr(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Lt(e[l], t[l])) return !1;
    return !0;
  }
  function Ur(e, t, l, n, a, i) {
    return (
      (Bl = i),
      (fe = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (U.H = e === null || e.memoizedState === null ? xd : kr),
      (qn = !1),
      (i = l(n, a)),
      (qn = !1),
      pa && (i = Zs(t, l, n, a)),
      Vs(e),
      i
    );
  }
  function Vs(e) {
    U.H = pu;
    var t = De !== null && De.next !== null;
    if (((Bl = 0), (lt = De = fe = null), (Di = !1), (du = 0), (ya = null), t))
      throw Error(r(300));
    e === null ||
      nt ||
      ((e = e.dependencies), e !== null && Ei(e) && (nt = !0));
  }
  function Zs(e, t, l, n) {
    fe = e;
    var a = 0;
    do {
      if ((pa && (ya = null), (du = 0), (pa = !1), 25 <= a))
        throw Error(r(301));
      if (((a += 1), (lt = De = null), e.updateQueue != null)) {
        var i = e.updateQueue;
        ((i.lastEffect = null),
          (i.events = null),
          (i.stores = null),
          i.memoCache != null && (i.memoCache.index = 0));
      }
      ((U.H = Od), (i = t(l, n)));
    } while (pa);
    return i;
  }
  function eg() {
    var e = U.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? mu(t) : t),
      (e = e.useState()[0]),
      (De !== null ? De.memoizedState : null) !== e && (fe.flags |= 1024),
      t
    );
  }
  function wr() {
    var e = Mi !== 0;
    return ((Mi = 0), e);
  }
  function Lr(e, t, l) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~l));
  }
  function Hr(e) {
    if (Di) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      Di = !1;
    }
    ((Bl = 0), (lt = De = fe = null), (pa = !1), (du = Mi = 0), (ya = null));
  }
  function bt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (lt === null ? (fe.memoizedState = lt = e) : (lt = lt.next = e), lt);
  }
  function We() {
    if (De === null) {
      var e = fe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = De.next;
    var t = lt === null ? fe.memoizedState : lt.next;
    if (t !== null) ((lt = t), (De = e));
    else {
      if (e === null)
        throw fe.alternate === null ? Error(r(467)) : Error(r(310));
      ((De = e),
        (e = {
          memoizedState: De.memoizedState,
          baseState: De.baseState,
          baseQueue: De.baseQueue,
          queue: De.queue,
          next: null,
        }),
        lt === null ? (fe.memoizedState = lt = e) : (lt = lt.next = e));
    }
    return lt;
  }
  function zi() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function mu(e) {
    var t = du;
    return (
      (du += 1),
      ya === null && (ya = []),
      (e = Ls(ya, e, t)),
      (t = fe),
      (lt === null ? t.memoizedState : lt.next) === null &&
        ((t = t.alternate),
        (U.H = t === null || t.memoizedState === null ? xd : kr)),
      e
    );
  }
  function Ui(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return mu(e);
      if (e.$$typeof === Z) return mt(e);
    }
    throw Error(r(438, String(e)));
  }
  function Br(e) {
    var t = null,
      l = fe.updateQueue;
    if ((l !== null && (t = l.memoCache), t == null)) {
      var n = fe.alternate;
      n !== null &&
        ((n = n.updateQueue),
        n !== null &&
          ((n = n.memoCache),
          n != null &&
            (t = {
              data: n.data.map(function (a) {
                return a.slice();
              }),
              index: 0,
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      l === null && ((l = zi()), (fe.updateQueue = l)),
      (l.memoCache = t),
      (l = t.data[t.index]),
      l === void 0)
    )
      for (l = t.data[t.index] = Array(e), n = 0; n < e; n++) l[n] = vt;
    return (t.index++, l);
  }
  function jl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function wi(e) {
    var t = We();
    return jr(t, De, e);
  }
  function jr(e, t, l) {
    var n = e.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = l;
    var a = e.baseQueue,
      i = n.pending;
    if (i !== null) {
      if (a !== null) {
        var s = a.next;
        ((a.next = i.next), (i.next = s));
      }
      ((t.baseQueue = a = i), (n.pending = null));
    }
    if (((i = e.baseState), a === null)) e.memoizedState = i;
    else {
      t = a.next;
      var h = (s = null),
        v = null,
        x = t,
        w = !1;
      do {
        var j = x.lane & -536870913;
        if (j !== x.lane ? (ge & j) === j : (Bl & j) === j) {
          var C = x.revertLane;
          if (C === 0)
            (v !== null &&
              (v = v.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: x.action,
                  hasEagerState: x.hasEagerState,
                  eagerState: x.eagerState,
                  next: null,
                }),
              j === fa && (w = !0));
          else if ((Bl & C) === C) {
            ((x = x.next), C === fa && (w = !0));
            continue;
          } else
            ((j = {
              lane: 0,
              revertLane: x.revertLane,
              gesture: null,
              action: x.action,
              hasEagerState: x.hasEagerState,
              eagerState: x.eagerState,
              next: null,
            }),
              v === null ? ((h = v = j), (s = i)) : (v = v.next = j),
              (fe.lanes |= C),
              (dn |= C));
          ((j = x.action),
            qn && l(i, j),
            (i = x.hasEagerState ? x.eagerState : l(i, j)));
        } else
          ((C = {
            lane: j,
            revertLane: x.revertLane,
            gesture: x.gesture,
            action: x.action,
            hasEagerState: x.hasEagerState,
            eagerState: x.eagerState,
            next: null,
          }),
            v === null ? ((h = v = C), (s = i)) : (v = v.next = C),
            (fe.lanes |= j),
            (dn |= j));
        x = x.next;
      } while (x !== null && x !== t);
      if (
        (v === null ? (s = i) : (v.next = h),
        !Lt(i, e.memoizedState) && ((nt = !0), w && ((l = sa), l !== null)))
      )
        throw l;
      ((e.memoizedState = i),
        (e.baseState = s),
        (e.baseQueue = v),
        (n.lastRenderedState = i));
    }
    return (a === null && (n.lanes = 0), [e.memoizedState, n.dispatch]);
  }
  function qr(e) {
    var t = We(),
      l = t.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = e;
    var n = l.dispatch,
      a = l.pending,
      i = t.memoizedState;
    if (a !== null) {
      l.pending = null;
      var s = (a = a.next);
      do ((i = e(i, s.action)), (s = s.next));
      while (s !== a);
      (Lt(i, t.memoizedState) || (nt = !0),
        (t.memoizedState = i),
        t.baseQueue === null && (t.baseState = i),
        (l.lastRenderedState = i));
    }
    return [i, n];
  }
  function Ks(e, t, l) {
    var n = fe,
      a = We(),
      i = Se;
    if (i) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = t();
    var s = !Lt((De || a).memoizedState, l);
    if (
      (s && ((a.memoizedState = l), (nt = !0)),
      (a = a.queue),
      Xr(Fs.bind(null, n, a, e), [e]),
      a.getSnapshot !== t || s || (lt !== null && lt.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        ga(9, { destroy: void 0 }, ks.bind(null, n, a, l, t), null),
        Ue === null)
      )
        throw Error(r(349));
      i || (Bl & 127) !== 0 || Js(n, t, l);
    }
    return l;
  }
  function Js(e, t, l) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: l }),
      (t = fe.updateQueue),
      t === null
        ? ((t = zi()), (fe.updateQueue = t), (t.stores = [e]))
        : ((l = t.stores), l === null ? (t.stores = [e]) : l.push(e)));
  }
  function ks(e, t, l, n) {
    ((t.value = l), (t.getSnapshot = n), $s(t) && Ws(e));
  }
  function Fs(e, t, l) {
    return l(function () {
      $s(t) && Ws(e);
    });
  }
  function $s(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Lt(e, l);
    } catch {
      return !0;
    }
  }
  function Ws(e) {
    var t = Dn(e, 2);
    t !== null && Dt(t, e, 2);
  }
  function Yr(e) {
    var t = bt();
    if (typeof e == "function") {
      var l = e;
      if (((e = l()), qn)) {
        rt(!0);
        try {
          l();
        } finally {
          rt(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: jl,
        lastRenderedState: e,
      }),
      t
    );
  }
  function Is(e, t, l, n) {
    return ((e.baseState = l), jr(e, De, typeof n == "function" ? n : jl));
  }
  function tg(e, t, l, n, a) {
    if (Bi(e)) throw Error(r(485));
    if (((e = t.action), e !== null)) {
      var i = {
        payload: a,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (s) {
          i.listeners.push(s);
        },
      };
      (U.T !== null ? l(!0) : (i.isTransition = !1),
        n(i),
        (l = t.pending),
        l === null
          ? ((i.next = t.pending = i), Ps(t, i))
          : ((i.next = l.next), (t.pending = l.next = i)));
    }
  }
  function Ps(e, t) {
    var l = t.action,
      n = t.payload,
      a = e.state;
    if (t.isTransition) {
      var i = U.T,
        s = {};
      U.T = s;
      try {
        var h = l(a, n),
          v = U.S;
        (v !== null && v(s, h), ed(e, t, h));
      } catch (x) {
        Gr(e, t, x);
      } finally {
        (i !== null && s.types !== null && (i.types = s.types), (U.T = i));
      }
    } else
      try {
        ((i = l(a, n)), ed(e, t, i));
      } catch (x) {
        Gr(e, t, x);
      }
  }
  function ed(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (n) {
            td(e, t, n);
          },
          function (n) {
            return Gr(e, t, n);
          },
        )
      : td(e, t, l);
  }
  function td(e, t, l) {
    ((t.status = "fulfilled"),
      (t.value = l),
      ld(t),
      (e.state = l),
      (t = e.pending),
      t !== null &&
        ((l = t.next),
        l === t ? (e.pending = null) : ((l = l.next), (t.next = l), Ps(e, l))));
  }
  function Gr(e, t, l) {
    var n = e.pending;
    if (((e.pending = null), n !== null)) {
      n = n.next;
      do ((t.status = "rejected"), (t.reason = l), ld(t), (t = t.next));
      while (t !== n);
    }
    e.action = null;
  }
  function ld(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function nd(e, t) {
    return t;
  }
  function ad(e, t) {
    if (Se) {
      var l = Ue.formState;
      if (l !== null) {
        e: {
          var n = fe;
          if (Se) {
            if (He) {
              t: {
                for (var a = He, i = Pt; a.nodeType !== 8; ) {
                  if (!i) {
                    a = null;
                    break t;
                  }
                  if (((a = tl(a.nextSibling)), a === null)) {
                    a = null;
                    break t;
                  }
                }
                ((i = a.data), (a = i === "F!" || i === "F" ? a : null));
              }
              if (a) {
                ((He = tl(a.nextSibling)), (n = a.data === "F!"));
                break e;
              }
            }
            ln(n);
          }
          n = !1;
        }
        n && (t = l[0]);
      }
    }
    return (
      (l = bt()),
      (l.memoizedState = l.baseState = t),
      (n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: nd,
        lastRenderedState: t,
      }),
      (l.queue = n),
      (l = Ad.bind(null, fe, n)),
      (n.dispatch = l),
      (n = Yr(!1)),
      (i = Jr.bind(null, fe, !1, n.queue)),
      (n = bt()),
      (a = { state: t, dispatch: null, action: e, pending: null }),
      (n.queue = a),
      (l = tg.bind(null, fe, a, i, l)),
      (a.dispatch = l),
      (n.memoizedState = e),
      [t, l, !1]
    );
  }
  function ud(e) {
    var t = We();
    return id(t, De, e);
  }
  function id(e, t, l) {
    if (
      ((t = jr(e, t, nd)[0]),
      (e = wi(jl)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var n = mu(t);
      } catch (s) {
        throw s === da ? _i : s;
      }
    else n = t;
    t = We();
    var a = t.queue,
      i = a.dispatch;
    return (
      l !== t.memoizedState &&
        ((fe.flags |= 2048),
        ga(9, { destroy: void 0 }, lg.bind(null, a, l), null)),
      [n, i, e]
    );
  }
  function lg(e, t) {
    e.action = t;
  }
  function cd(e) {
    var t = We(),
      l = De;
    if (l !== null) return id(t, l, e);
    (We(), (t = t.memoizedState), (l = We()));
    var n = l.queue.dispatch;
    return ((l.memoizedState = e), [t, n, !1]);
  }
  function ga(e, t, l, n) {
    return (
      (e = { tag: e, create: l, deps: n, inst: t, next: null }),
      (t = fe.updateQueue),
      t === null && ((t = zi()), (fe.updateQueue = t)),
      (l = t.lastEffect),
      l === null
        ? (t.lastEffect = e.next = e)
        : ((n = l.next), (l.next = e), (e.next = n), (t.lastEffect = e)),
      e
    );
  }
  function rd() {
    return We().memoizedState;
  }
  function Li(e, t, l, n) {
    var a = bt();
    ((fe.flags |= e),
      (a.memoizedState = ga(
        1 | t,
        { destroy: void 0 },
        l,
        n === void 0 ? null : n,
      )));
  }
  function Hi(e, t, l, n) {
    var a = We();
    n = n === void 0 ? null : n;
    var i = a.memoizedState.inst;
    De !== null && n !== null && zr(n, De.memoizedState.deps)
      ? (a.memoizedState = ga(t, i, l, n))
      : ((fe.flags |= e), (a.memoizedState = ga(1 | t, i, l, n)));
  }
  function od(e, t) {
    Li(8390656, 8, e, t);
  }
  function Xr(e, t) {
    Hi(2048, 8, e, t);
  }
  function ng(e) {
    fe.flags |= 4;
    var t = fe.updateQueue;
    if (t === null) ((t = zi()), (fe.updateQueue = t), (t.events = [e]));
    else {
      var l = t.events;
      l === null ? (t.events = [e]) : l.push(e);
    }
  }
  function fd(e) {
    var t = We().memoizedState;
    return (
      ng({ ref: t, nextImpl: e }),
      function () {
        if ((xe & 2) !== 0) throw Error(r(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function sd(e, t) {
    return Hi(4, 2, e, t);
  }
  function dd(e, t) {
    return Hi(4, 4, e, t);
  }
  function md(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function () {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function hd(e, t, l) {
    ((l = l != null ? l.concat([e]) : null), Hi(4, 4, md.bind(null, t, e), l));
  }
  function Qr() {}
  function pd(e, t) {
    var l = We();
    t = t === void 0 ? null : t;
    var n = l.memoizedState;
    return t !== null && zr(t, n[1]) ? n[0] : ((l.memoizedState = [e, t]), e);
  }
  function yd(e, t) {
    var l = We();
    t = t === void 0 ? null : t;
    var n = l.memoizedState;
    if (t !== null && zr(t, n[1])) return n[0];
    if (((n = e()), qn)) {
      rt(!0);
      try {
        e();
      } finally {
        rt(!1);
      }
    }
    return ((l.memoizedState = [n, t]), n);
  }
  function Vr(e, t, l) {
    return l === void 0 || ((Bl & 1073741824) !== 0 && (ge & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = l), (e = gm()), (fe.lanes |= e), (dn |= e), l);
  }
  function gd(e, t, l, n) {
    return Lt(l, t)
      ? l
      : ha.current !== null
        ? ((e = Vr(e, l, n)), Lt(e, t) || (nt = !0), e)
        : (Bl & 42) === 0 || ((Bl & 1073741824) !== 0 && (ge & 261930) === 0)
          ? ((nt = !0), (e.memoizedState = l))
          : ((e = gm()), (fe.lanes |= e), (dn |= e), t);
  }
  function vd(e, t, l, n, a) {
    var i = Q.p;
    Q.p = i !== 0 && 8 > i ? i : 8;
    var s = U.T,
      h = {};
    ((U.T = h), Jr(e, !1, t, l));
    try {
      var v = a(),
        x = U.S;
      if (
        (x !== null && x(h, v),
        v !== null && typeof v == "object" && typeof v.then == "function")
      ) {
        var w = Iy(v, n);
        hu(e, t, w, Gt(e));
      } else hu(e, t, n, Gt(e));
    } catch (j) {
      hu(e, t, { then: function () {}, status: "rejected", reason: j }, Gt());
    } finally {
      ((Q.p = i),
        s !== null && h.types !== null && (s.types = h.types),
        (U.T = s));
    }
  }
  function ag() {}
  function Zr(e, t, l, n) {
    if (e.tag !== 5) throw Error(r(476));
    var a = bd(e).queue;
    vd(
      e,
      a,
      t,
      te,
      l === null
        ? ag
        : function () {
            return (Sd(e), l(n));
          },
    );
  }
  function bd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: te,
      baseState: te,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: jl,
        lastRenderedState: te,
      },
      next: null,
    };
    var l = {};
    return (
      (t.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: jl,
          lastRenderedState: l,
        },
        next: null,
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function Sd(e) {
    var t = bd(e);
    (t.next === null && (t = e.alternate.memoizedState),
      hu(e, t.next.queue, {}, Gt()));
  }
  function Kr() {
    return mt(Mu);
  }
  function Ed() {
    return We().memoizedState;
  }
  function Td() {
    return We().memoizedState;
  }
  function ug(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Gt();
          e = un(l);
          var n = cn(t, e, l);
          (n !== null && (Dt(n, t, l), ou(n, t, l)),
            (t = { cache: Er() }),
            (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function ig(e, t, l) {
    var n = Gt();
    ((l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      Bi(e)
        ? _d(t, l)
        : ((l = fr(e, t, l, n)), l !== null && (Dt(l, e, n), Rd(l, t, n))));
  }
  function Ad(e, t, l) {
    var n = Gt();
    hu(e, t, l, n);
  }
  function hu(e, t, l, n) {
    var a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (Bi(e)) _d(t, a);
    else {
      var i = e.alternate;
      if (
        e.lanes === 0 &&
        (i === null || i.lanes === 0) &&
        ((i = t.lastRenderedReducer), i !== null)
      )
        try {
          var s = t.lastRenderedState,
            h = i(s, l);
          if (((a.hasEagerState = !0), (a.eagerState = h), Lt(h, s)))
            return (gi(e, t, a, 0), Ue === null && yi(), !1);
        } catch {}
      if (((l = fr(e, t, a, n)), l !== null))
        return (Dt(l, e, n), Rd(l, t, n), !0);
    }
    return !1;
  }
  function Jr(e, t, l, n) {
    if (
      ((n = {
        lane: 2,
        revertLane: xo(),
        gesture: null,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Bi(e))
    ) {
      if (t) throw Error(r(479));
    } else ((t = fr(e, l, n, 2)), t !== null && Dt(t, e, 2));
  }
  function Bi(e) {
    var t = e.alternate;
    return e === fe || (t !== null && t === fe);
  }
  function _d(e, t) {
    pa = Di = !0;
    var l = e.pending;
    (l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (e.pending = t));
  }
  function Rd(e, t, l) {
    if ((l & 4194048) !== 0) {
      var n = t.lanes;
      ((n &= e.pendingLanes), (l |= n), (t.lanes = l), Qa(e, l));
    }
  }
  var pu = {
    readContext: mt,
    use: Ui,
    useCallback: Je,
    useContext: Je,
    useEffect: Je,
    useImperativeHandle: Je,
    useLayoutEffect: Je,
    useInsertionEffect: Je,
    useMemo: Je,
    useReducer: Je,
    useRef: Je,
    useState: Je,
    useDebugValue: Je,
    useDeferredValue: Je,
    useTransition: Je,
    useSyncExternalStore: Je,
    useId: Je,
    useHostTransitionStatus: Je,
    useFormState: Je,
    useActionState: Je,
    useOptimistic: Je,
    useMemoCache: Je,
    useCacheRefresh: Je,
  };
  pu.useEffectEvent = Je;
  var xd = {
      readContext: mt,
      use: Ui,
      useCallback: function (e, t) {
        return ((bt().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: mt,
      useEffect: od,
      useImperativeHandle: function (e, t, l) {
        ((l = l != null ? l.concat([e]) : null),
          Li(4194308, 4, md.bind(null, t, e), l));
      },
      useLayoutEffect: function (e, t) {
        return Li(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        Li(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var l = bt();
        t = t === void 0 ? null : t;
        var n = e();
        if (qn) {
          rt(!0);
          try {
            e();
          } finally {
            rt(!1);
          }
        }
        return ((l.memoizedState = [n, t]), n);
      },
      useReducer: function (e, t, l) {
        var n = bt();
        if (l !== void 0) {
          var a = l(t);
          if (qn) {
            rt(!0);
            try {
              l(t);
            } finally {
              rt(!1);
            }
          }
        } else a = t;
        return (
          (n.memoizedState = n.baseState = a),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: a,
          }),
          (n.queue = e),
          (e = e.dispatch = ig.bind(null, fe, e)),
          [n.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = bt();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: function (e) {
        e = Yr(e);
        var t = e.queue,
          l = Ad.bind(null, fe, t);
        return ((t.dispatch = l), [e.memoizedState, l]);
      },
      useDebugValue: Qr,
      useDeferredValue: function (e, t) {
        var l = bt();
        return Vr(l, e, t);
      },
      useTransition: function () {
        var e = Yr(!1);
        return (
          (e = vd.bind(null, fe, e.queue, !0, !1)),
          (bt().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, l) {
        var n = fe,
          a = bt();
        if (Se) {
          if (l === void 0) throw Error(r(407));
          l = l();
        } else {
          if (((l = t()), Ue === null)) throw Error(r(349));
          (ge & 127) !== 0 || Js(n, t, l);
        }
        a.memoizedState = l;
        var i = { value: l, getSnapshot: t };
        return (
          (a.queue = i),
          od(Fs.bind(null, n, i, e), [e]),
          (n.flags |= 2048),
          ga(9, { destroy: void 0 }, ks.bind(null, n, i, l, t), null),
          l
        );
      },
      useId: function () {
        var e = bt(),
          t = Ue.identifierPrefix;
        if (Se) {
          var l = gl,
            n = yl;
          ((l = (n & ~(1 << (32 - Pe(n) - 1))).toString(32) + l),
            (t = "_" + t + "R_" + l),
            (l = Mi++),
            0 < l && (t += "H" + l.toString(32)),
            (t += "_"));
        } else ((l = Py++), (t = "_" + t + "r_" + l.toString(32) + "_"));
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: Kr,
      useFormState: ad,
      useActionState: ad,
      useOptimistic: function (e) {
        var t = bt();
        t.memoizedState = t.baseState = e;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (t.queue = l),
          (t = Jr.bind(null, fe, !0, l)),
          (l.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: Br,
      useCacheRefresh: function () {
        return (bt().memoizedState = ug.bind(null, fe));
      },
      useEffectEvent: function (e) {
        var t = bt(),
          l = { impl: e };
        return (
          (t.memoizedState = l),
          function () {
            if ((xe & 2) !== 0) throw Error(r(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    kr = {
      readContext: mt,
      use: Ui,
      useCallback: pd,
      useContext: mt,
      useEffect: Xr,
      useImperativeHandle: hd,
      useInsertionEffect: sd,
      useLayoutEffect: dd,
      useMemo: yd,
      useReducer: wi,
      useRef: rd,
      useState: function () {
        return wi(jl);
      },
      useDebugValue: Qr,
      useDeferredValue: function (e, t) {
        var l = We();
        return gd(l, De.memoizedState, e, t);
      },
      useTransition: function () {
        var e = wi(jl)[0],
          t = We().memoizedState;
        return [typeof e == "boolean" ? e : mu(e), t];
      },
      useSyncExternalStore: Ks,
      useId: Ed,
      useHostTransitionStatus: Kr,
      useFormState: ud,
      useActionState: ud,
      useOptimistic: function (e, t) {
        var l = We();
        return Is(l, De, e, t);
      },
      useMemoCache: Br,
      useCacheRefresh: Td,
    };
  kr.useEffectEvent = fd;
  var Od = {
    readContext: mt,
    use: Ui,
    useCallback: pd,
    useContext: mt,
    useEffect: Xr,
    useImperativeHandle: hd,
    useInsertionEffect: sd,
    useLayoutEffect: dd,
    useMemo: yd,
    useReducer: qr,
    useRef: rd,
    useState: function () {
      return qr(jl);
    },
    useDebugValue: Qr,
    useDeferredValue: function (e, t) {
      var l = We();
      return De === null ? Vr(l, e, t) : gd(l, De.memoizedState, e, t);
    },
    useTransition: function () {
      var e = qr(jl)[0],
        t = We().memoizedState;
      return [typeof e == "boolean" ? e : mu(e), t];
    },
    useSyncExternalStore: Ks,
    useId: Ed,
    useHostTransitionStatus: Kr,
    useFormState: cd,
    useActionState: cd,
    useOptimistic: function (e, t) {
      var l = We();
      return De !== null
        ? Is(l, De, e, t)
        : ((l.baseState = e), [e, l.queue.dispatch]);
    },
    useMemoCache: Br,
    useCacheRefresh: Td,
  };
  Od.useEffectEvent = fd;
  function Fr(e, t, l, n) {
    ((t = e.memoizedState),
      (l = l(n, t)),
      (l = l == null ? t : E({}, t, l)),
      (e.memoizedState = l),
      e.lanes === 0 && (e.updateQueue.baseState = l));
  }
  var $r = {
    enqueueSetState: function (e, t, l) {
      e = e._reactInternals;
      var n = Gt(),
        a = un(n);
      ((a.payload = t),
        l != null && (a.callback = l),
        (t = cn(e, a, n)),
        t !== null && (Dt(t, e, n), ou(t, e, n)));
    },
    enqueueReplaceState: function (e, t, l) {
      e = e._reactInternals;
      var n = Gt(),
        a = un(n);
      ((a.tag = 1),
        (a.payload = t),
        l != null && (a.callback = l),
        (t = cn(e, a, n)),
        t !== null && (Dt(t, e, n), ou(t, e, n)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var l = Gt(),
        n = un(l);
      ((n.tag = 2),
        t != null && (n.callback = t),
        (t = cn(e, n, l)),
        t !== null && (Dt(t, e, l), ou(t, e, l)));
    },
  };
  function Cd(e, t, l, n, a, i, s) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(n, i, s)
        : t.prototype && t.prototype.isPureReactComponent
          ? !tu(l, n) || !tu(a, i)
          : !0
    );
  }
  function Nd(e, t, l, n) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(l, n),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(l, n),
      t.state !== e && $r.enqueueReplaceState(t, t.state, null));
  }
  function Yn(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var n in t) n !== "ref" && (l[n] = t[n]);
    }
    if ((e = e.defaultProps)) {
      l === t && (l = E({}, l));
      for (var a in e) l[a] === void 0 && (l[a] = e[a]);
    }
    return l;
  }
  function Dd(e) {
    pi(e);
  }
  function Md(e) {
    console.error(e);
  }
  function zd(e) {
    pi(e);
  }
  function ji(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function Ud(e, t, l) {
    try {
      var n = e.onCaughtError;
      n(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null,
      });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function Wr(e, t, l) {
    return (
      (l = un(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        ji(e, t);
      }),
      l
    );
  }
  function wd(e) {
    return ((e = un(e)), (e.tag = 3), e);
  }
  function Ld(e, t, l, n) {
    var a = l.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var i = n.value;
      ((e.payload = function () {
        return a(i);
      }),
        (e.callback = function () {
          Ud(t, l, n);
        }));
    }
    var s = l.stateNode;
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (e.callback = function () {
        (Ud(t, l, n),
          typeof a != "function" &&
            (mn === null ? (mn = new Set([this])) : mn.add(this)));
        var h = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: h !== null ? h : "",
        });
      });
  }
  function cg(e, t, l, n, a) {
    if (
      ((l.flags |= 32768),
      n !== null && typeof n == "object" && typeof n.then == "function")
    ) {
      if (
        ((t = l.alternate),
        t !== null && oa(t, l, a, !0),
        (l = Bt.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
            return (
              el === null ? $i() : l.alternate === null && ke === 0 && (ke = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = a),
              n === Ri
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null ? (l.updateQueue = new Set([n])) : t.add(n),
                  Ao(e, n, a)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              n === Ri
                ? (l.flags |= 16384)
                : ((t = l.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([n]),
                      }),
                      (l.updateQueue = t))
                    : ((l = t.retryQueue),
                      l === null ? (t.retryQueue = new Set([n])) : l.add(n)),
                  Ao(e, n, a)),
              !1
            );
        }
        throw Error(r(435, l.tag));
      }
      return (Ao(e, n, a), $i(), !1);
    }
    if (Se)
      return (
        (t = Bt.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = a),
            n !== yr && ((e = Error(r(422), { cause: n })), au($t(e, l))))
          : (n !== yr && ((t = Error(r(423), { cause: n })), au($t(t, l))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (a &= -a),
            (e.lanes |= a),
            (n = $t(n, l)),
            (a = Wr(e.stateNode, n, a)),
            Or(e, a),
            ke !== 4 && (ke = 2)),
        !1
      );
    var i = Error(r(520), { cause: n });
    if (
      ((i = $t(i, l)),
      Au === null ? (Au = [i]) : Au.push(i),
      ke !== 4 && (ke = 2),
      t === null)
    )
      return !0;
    ((n = $t(n, l)), (l = t));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (e = a & -a),
            (l.lanes |= e),
            (e = Wr(l.stateNode, n, e)),
            Or(l, e),
            !1
          );
        case 1:
          if (
            ((t = l.type),
            (i = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (i !== null &&
                  typeof i.componentDidCatch == "function" &&
                  (mn === null || !mn.has(i)))))
          )
            return (
              (l.flags |= 65536),
              (a &= -a),
              (l.lanes |= a),
              (a = wd(a)),
              Ld(a, e, l, n),
              Or(l, a),
              !1
            );
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Ir = Error(r(461)),
    nt = !1;
  function ht(e, t, l, n) {
    t.child = e === null ? qs(t, null, l, n) : jn(t, e.child, l, n);
  }
  function Hd(e, t, l, n, a) {
    l = l.render;
    var i = t.ref;
    if ("ref" in n) {
      var s = {};
      for (var h in n) h !== "ref" && (s[h] = n[h]);
    } else s = n;
    return (
      wn(t),
      (n = Ur(e, t, l, s, i, a)),
      (h = wr()),
      e !== null && !nt
        ? (Lr(e, t, a), ql(e, t, a))
        : (Se && h && hr(t), (t.flags |= 1), ht(e, t, n, a), t.child)
    );
  }
  function Bd(e, t, l, n, a) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" &&
        !sr(i) &&
        i.defaultProps === void 0 &&
        l.compare === null
        ? ((t.tag = 15), (t.type = i), jd(e, t, i, n, a))
        : ((e = bi(l.type, null, n, t, t.mode, a)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((i = e.child), !io(e, a))) {
      var s = i.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : tu), l(s, n) && e.ref === t.ref)
      )
        return ql(e, t, a);
    }
    return (
      (t.flags |= 1),
      (e = Ul(i, n)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function jd(e, t, l, n, a) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (tu(i, n) && e.ref === t.ref)
        if (((nt = !1), (t.pendingProps = n = i), io(e, a)))
          (e.flags & 131072) !== 0 && (nt = !0);
        else return ((t.lanes = e.lanes), ql(e, t, a));
    }
    return Pr(e, t, l, n, a);
  }
  function qd(e, t, l, n) {
    var a = n.children,
      i = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      n.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((i = i !== null ? i.baseLanes | l : l), e !== null)) {
          for (n = t.child = e.child, a = 0; n !== null; )
            ((a = a | n.lanes | n.childLanes), (n = n.sibling));
          n = a & ~i;
        } else ((n = 0), (t.child = null));
        return Yd(e, t, i, l, n);
      }
      if ((l & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && Ai(t, i !== null ? i.cachePool : null),
          i !== null ? Xs(t, i) : Nr(),
          Qs(t));
      else
        return (
          (n = t.lanes = 536870912),
          Yd(e, t, i !== null ? i.baseLanes | l : l, l, n)
        );
    } else
      i !== null
        ? (Ai(t, i.cachePool), Xs(t, i), on(), (t.memoizedState = null))
        : (e !== null && Ai(t, null), Nr(), on());
    return (ht(e, t, a, l), t.child);
  }
  function yu(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      t.sibling
    );
  }
  function Yd(e, t, l, n, a) {
    var i = Ar();
    return (
      (i = i === null ? null : { parent: tt._currentValue, pool: i }),
      (t.memoizedState = { baseLanes: l, cachePool: i }),
      e !== null && Ai(t, null),
      Nr(),
      Qs(t),
      e !== null && oa(e, t, n, !0),
      (t.childLanes = a),
      null
    );
  }
  function qi(e, t) {
    return (
      (t = Gi({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function Gd(e, t, l) {
    return (
      jn(t, e.child, null, l),
      (e = qi(t, t.pendingProps)),
      (e.flags |= 2),
      jt(t),
      (t.memoizedState = null),
      e
    );
  }
  function rg(e, t, l) {
    var n = t.pendingProps,
      a = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (Se) {
        if (n.mode === "hidden")
          return ((e = qi(t, n)), (t.lanes = 536870912), yu(null, e));
        if (
          (Mr(t),
          (e = He)
            ? ((e = Pm(e, Pt)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: en !== null ? { id: yl, overflow: gl } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = _s(e)),
                (l.return = t),
                (t.child = l),
                (dt = t),
                (He = null)))
            : (e = null),
          e === null)
        )
          throw ln(t);
        return ((t.lanes = 536870912), null);
      }
      return qi(t, n);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var s = i.dehydrated;
      if ((Mr(t), a))
        if (t.flags & 256) ((t.flags &= -257), (t = Gd(e, t, l)));
        else if (t.memoizedState !== null)
          ((t.child = e.child), (t.flags |= 128), (t = null));
        else throw Error(r(558));
      else if (
        (nt || oa(e, t, l, !1), (a = (l & e.childLanes) !== 0), nt || a)
      ) {
        if (
          ((n = Ue),
          n !== null && ((s = ti(n, l)), s !== 0 && s !== i.retryLane))
        )
          throw ((i.retryLane = s), Dn(e, s), Dt(n, e, s), Ir);
        ($i(), (t = Gd(e, t, l)));
      } else
        ((e = i.treeContext),
          (He = tl(s.nextSibling)),
          (dt = t),
          (Se = !0),
          (tn = null),
          (Pt = !1),
          e !== null && Os(t, e),
          (t = qi(t, n)),
          (t.flags |= 4096));
      return t;
    }
    return (
      (e = Ul(e.child, { mode: n.mode, children: n.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function Yi(e, t) {
    var l = t.ref;
    if (l === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(r(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Pr(e, t, l, n, a) {
    return (
      wn(t),
      (l = Ur(e, t, l, n, void 0, a)),
      (n = wr()),
      e !== null && !nt
        ? (Lr(e, t, a), ql(e, t, a))
        : (Se && n && hr(t), (t.flags |= 1), ht(e, t, l, a), t.child)
    );
  }
  function Xd(e, t, l, n, a, i) {
    return (
      wn(t),
      (t.updateQueue = null),
      (l = Zs(t, n, l, a)),
      Vs(e),
      (n = wr()),
      e !== null && !nt
        ? (Lr(e, t, i), ql(e, t, i))
        : (Se && n && hr(t), (t.flags |= 1), ht(e, t, l, i), t.child)
    );
  }
  function Qd(e, t, l, n, a) {
    if ((wn(t), t.stateNode === null)) {
      var i = ua,
        s = l.contextType;
      (typeof s == "object" && s !== null && (i = mt(s)),
        (i = new l(n, i)),
        (t.memoizedState =
          i.state !== null && i.state !== void 0 ? i.state : null),
        (i.updater = $r),
        (t.stateNode = i),
        (i._reactInternals = t),
        (i = t.stateNode),
        (i.props = n),
        (i.state = t.memoizedState),
        (i.refs = {}),
        Rr(t),
        (s = l.contextType),
        (i.context = typeof s == "object" && s !== null ? mt(s) : ua),
        (i.state = t.memoizedState),
        (s = l.getDerivedStateFromProps),
        typeof s == "function" && (Fr(t, l, s, n), (i.state = t.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function" ||
          (typeof i.UNSAFE_componentWillMount != "function" &&
            typeof i.componentWillMount != "function") ||
          ((s = i.state),
          typeof i.componentWillMount == "function" && i.componentWillMount(),
          typeof i.UNSAFE_componentWillMount == "function" &&
            i.UNSAFE_componentWillMount(),
          s !== i.state && $r.enqueueReplaceState(i, i.state, null),
          su(t, n, i, a),
          fu(),
          (i.state = t.memoizedState)),
        typeof i.componentDidMount == "function" && (t.flags |= 4194308),
        (n = !0));
    } else if (e === null) {
      i = t.stateNode;
      var h = t.memoizedProps,
        v = Yn(l, h);
      i.props = v;
      var x = i.context,
        w = l.contextType;
      ((s = ua), typeof w == "object" && w !== null && (s = mt(w)));
      var j = l.getDerivedStateFromProps;
      ((w =
        typeof j == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function"),
        (h = t.pendingProps !== h),
        w ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((h || x !== s) && Nd(t, i, n, s)),
        (an = !1));
      var C = t.memoizedState;
      ((i.state = C),
        su(t, n, i, a),
        fu(),
        (x = t.memoizedState),
        h || C !== x || an
          ? (typeof j == "function" && (Fr(t, l, j, n), (x = t.memoizedState)),
            (v = an || Cd(t, l, v, n, C, x, s))
              ? (w ||
                  (typeof i.UNSAFE_componentWillMount != "function" &&
                    typeof i.componentWillMount != "function") ||
                  (typeof i.componentWillMount == "function" &&
                    i.componentWillMount(),
                  typeof i.UNSAFE_componentWillMount == "function" &&
                    i.UNSAFE_componentWillMount()),
                typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof i.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = n),
                (t.memoizedState = x)),
            (i.props = n),
            (i.state = x),
            (i.context = s),
            (n = v))
          : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
            (n = !1)));
    } else {
      ((i = t.stateNode),
        xr(e, t),
        (s = t.memoizedProps),
        (w = Yn(l, s)),
        (i.props = w),
        (j = t.pendingProps),
        (C = i.context),
        (x = l.contextType),
        (v = ua),
        typeof x == "object" && x !== null && (v = mt(x)),
        (h = l.getDerivedStateFromProps),
        (x =
          typeof h == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function") ||
          (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
            typeof i.componentWillReceiveProps != "function") ||
          ((s !== j || C !== v) && Nd(t, i, n, v)),
        (an = !1),
        (C = t.memoizedState),
        (i.state = C),
        su(t, n, i, a),
        fu());
      var z = t.memoizedState;
      s !== j ||
      C !== z ||
      an ||
      (e !== null && e.dependencies !== null && Ei(e.dependencies))
        ? (typeof h == "function" && (Fr(t, l, h, n), (z = t.memoizedState)),
          (w =
            an ||
            Cd(t, l, w, n, C, z, v) ||
            (e !== null && e.dependencies !== null && Ei(e.dependencies)))
            ? (x ||
                (typeof i.UNSAFE_componentWillUpdate != "function" &&
                  typeof i.componentWillUpdate != "function") ||
                (typeof i.componentWillUpdate == "function" &&
                  i.componentWillUpdate(n, z, v),
                typeof i.UNSAFE_componentWillUpdate == "function" &&
                  i.UNSAFE_componentWillUpdate(n, z, v)),
              typeof i.componentDidUpdate == "function" && (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof i.componentDidUpdate != "function" ||
                (s === e.memoizedProps && C === e.memoizedState) ||
                (t.flags |= 4),
              typeof i.getSnapshotBeforeUpdate != "function" ||
                (s === e.memoizedProps && C === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = n),
              (t.memoizedState = z)),
          (i.props = n),
          (i.state = z),
          (i.context = v),
          (n = w))
        : (typeof i.componentDidUpdate != "function" ||
            (s === e.memoizedProps && C === e.memoizedState) ||
            (t.flags |= 4),
          typeof i.getSnapshotBeforeUpdate != "function" ||
            (s === e.memoizedProps && C === e.memoizedState) ||
            (t.flags |= 1024),
          (n = !1));
    }
    return (
      (i = n),
      Yi(e, t),
      (n = (t.flags & 128) !== 0),
      i || n
        ? ((i = t.stateNode),
          (l =
            n && typeof l.getDerivedStateFromError != "function"
              ? null
              : i.render()),
          (t.flags |= 1),
          e !== null && n
            ? ((t.child = jn(t, e.child, null, a)),
              (t.child = jn(t, null, l, a)))
            : ht(e, t, l, a),
          (t.memoizedState = i.state),
          (e = t.child))
        : (e = ql(e, t, a)),
      e
    );
  }
  function Vd(e, t, l, n) {
    return (zn(), (t.flags |= 256), ht(e, t, l, n), t.child);
  }
  var eo = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function to(e) {
    return { baseLanes: e, cachePool: Us() };
  }
  function lo(e, t, l) {
    return ((e = e !== null ? e.childLanes & ~l : 0), t && (e |= Yt), e);
  }
  function Zd(e, t, l) {
    var n = t.pendingProps,
      a = !1,
      i = (t.flags & 128) !== 0,
      s;
    if (
      ((s = i) ||
        (s =
          e !== null && e.memoizedState === null ? !1 : ($e.current & 2) !== 0),
      s && ((a = !0), (t.flags &= -129)),
      (s = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (Se) {
        if (
          (a ? rn(t) : on(),
          (e = He)
            ? ((e = Pm(e, Pt)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: en !== null ? { id: yl, overflow: gl } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = _s(e)),
                (l.return = t),
                (t.child = l),
                (dt = t),
                (He = null)))
            : (e = null),
          e === null)
        )
          throw ln(t);
        return (qo(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      var h = n.children;
      return (
        (n = n.fallback),
        a
          ? (on(),
            (a = t.mode),
            (h = Gi({ mode: "hidden", children: h }, a)),
            (n = Mn(n, a, l, null)),
            (h.return = t),
            (n.return = t),
            (h.sibling = n),
            (t.child = h),
            (n = t.child),
            (n.memoizedState = to(l)),
            (n.childLanes = lo(e, s, l)),
            (t.memoizedState = eo),
            yu(null, n))
          : (rn(t), no(t, h))
      );
    }
    var v = e.memoizedState;
    if (v !== null && ((h = v.dehydrated), h !== null)) {
      if (i)
        t.flags & 256
          ? (rn(t), (t.flags &= -257), (t = ao(e, t, l)))
          : t.memoizedState !== null
            ? (on(), (t.child = e.child), (t.flags |= 128), (t = null))
            : (on(),
              (h = n.fallback),
              (a = t.mode),
              (n = Gi({ mode: "visible", children: n.children }, a)),
              (h = Mn(h, a, l, null)),
              (h.flags |= 2),
              (n.return = t),
              (h.return = t),
              (n.sibling = h),
              (t.child = n),
              jn(t, e.child, null, l),
              (n = t.child),
              (n.memoizedState = to(l)),
              (n.childLanes = lo(e, s, l)),
              (t.memoizedState = eo),
              (t = yu(null, n)));
      else if ((rn(t), qo(h))) {
        if (((s = h.nextSibling && h.nextSibling.dataset), s)) var x = s.dgst;
        ((s = x),
          (n = Error(r(419))),
          (n.stack = ""),
          (n.digest = s),
          au({ value: n, source: null, stack: null }),
          (t = ao(e, t, l)));
      } else if (
        (nt || oa(e, t, l, !1), (s = (l & e.childLanes) !== 0), nt || s)
      ) {
        if (
          ((s = Ue),
          s !== null && ((n = ti(s, l)), n !== 0 && n !== v.retryLane))
        )
          throw ((v.retryLane = n), Dn(e, n), Dt(s, e, n), Ir);
        (jo(h) || $i(), (t = ao(e, t, l)));
      } else
        jo(h)
          ? ((t.flags |= 192), (t.child = e.child), (t = null))
          : ((e = v.treeContext),
            (He = tl(h.nextSibling)),
            (dt = t),
            (Se = !0),
            (tn = null),
            (Pt = !1),
            e !== null && Os(t, e),
            (t = no(t, n.children)),
            (t.flags |= 4096));
      return t;
    }
    return a
      ? (on(),
        (h = n.fallback),
        (a = t.mode),
        (v = e.child),
        (x = v.sibling),
        (n = Ul(v, { mode: "hidden", children: n.children })),
        (n.subtreeFlags = v.subtreeFlags & 65011712),
        x !== null ? (h = Ul(x, h)) : ((h = Mn(h, a, l, null)), (h.flags |= 2)),
        (h.return = t),
        (n.return = t),
        (n.sibling = h),
        (t.child = n),
        yu(null, n),
        (n = t.child),
        (h = e.child.memoizedState),
        h === null
          ? (h = to(l))
          : ((a = h.cachePool),
            a !== null
              ? ((v = tt._currentValue),
                (a = a.parent !== v ? { parent: v, pool: v } : a))
              : (a = Us()),
            (h = { baseLanes: h.baseLanes | l, cachePool: a })),
        (n.memoizedState = h),
        (n.childLanes = lo(e, s, l)),
        (t.memoizedState = eo),
        yu(e.child, n))
      : (rn(t),
        (l = e.child),
        (e = l.sibling),
        (l = Ul(l, { mode: "visible", children: n.children })),
        (l.return = t),
        (l.sibling = null),
        e !== null &&
          ((s = t.deletions),
          s === null ? ((t.deletions = [e]), (t.flags |= 16)) : s.push(e)),
        (t.child = l),
        (t.memoizedState = null),
        l);
  }
  function no(e, t) {
    return (
      (t = Gi({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Gi(e, t) {
    return ((e = Ht(22, e, null, t)), (e.lanes = 0), e);
  }
  function ao(e, t, l) {
    return (
      jn(t, e.child, null, l),
      (e = no(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function Kd(e, t, l) {
    e.lanes |= t;
    var n = e.alternate;
    (n !== null && (n.lanes |= t), br(e.return, t, l));
  }
  function uo(e, t, l, n, a, i) {
    var s = e.memoizedState;
    s === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: n,
          tail: l,
          tailMode: a,
          treeForkCount: i,
        })
      : ((s.isBackwards = t),
        (s.rendering = null),
        (s.renderingStartTime = 0),
        (s.last = n),
        (s.tail = l),
        (s.tailMode = a),
        (s.treeForkCount = i));
  }
  function Jd(e, t, l) {
    var n = t.pendingProps,
      a = n.revealOrder,
      i = n.tail;
    n = n.children;
    var s = $e.current,
      h = (s & 2) !== 0;
    if (
      (h ? ((s = (s & 1) | 2), (t.flags |= 128)) : (s &= 1),
      G($e, s),
      ht(e, t, n, l),
      (n = Se ? nu : 0),
      !h && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Kd(e, l, t);
        else if (e.tag === 19) Kd(e, l, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    switch (a) {
      case "forwards":
        for (l = t.child, a = null; l !== null; )
          ((e = l.alternate),
            e !== null && Ni(e) === null && (a = l),
            (l = l.sibling));
        ((l = a),
          l === null
            ? ((a = t.child), (t.child = null))
            : ((a = l.sibling), (l.sibling = null)),
          uo(t, !1, a, l, i, n));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, a = t.child, t.child = null; a !== null; ) {
          if (((e = a.alternate), e !== null && Ni(e) === null)) {
            t.child = a;
            break;
          }
          ((e = a.sibling), (a.sibling = l), (l = a), (a = e));
        }
        uo(t, !0, l, null, i, n);
        break;
      case "together":
        uo(t, !1, null, null, void 0, n);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ql(e, t, l) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (dn |= t.lanes),
      (l & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((oa(e, t, l, !1), (l & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(r(153));
    if (t.child !== null) {
      for (
        e = t.child, l = Ul(e, e.pendingProps), t.child = l, l.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (l = l.sibling = Ul(e, e.pendingProps)),
          (l.return = t));
      l.sibling = null;
    }
    return t.child;
  }
  function io(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && Ei(e)));
  }
  function og(e, t, l) {
    switch (t.tag) {
      case 3:
        (qe(t, t.stateNode.containerInfo),
          nn(t, tt, e.memoizedState.cache),
          zn());
        break;
      case 27:
      case 5:
        Tl(t);
        break;
      case 4:
        qe(t, t.stateNode.containerInfo);
        break;
      case 10:
        nn(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), Mr(t), null);
        break;
      case 13:
        var n = t.memoizedState;
        if (n !== null)
          return n.dehydrated !== null
            ? (rn(t), (t.flags |= 128), null)
            : (l & t.child.childLanes) !== 0
              ? Zd(e, t, l)
              : (rn(t), (e = ql(e, t, l)), e !== null ? e.sibling : null);
        rn(t);
        break;
      case 19:
        var a = (e.flags & 128) !== 0;
        if (
          ((n = (l & t.childLanes) !== 0),
          n || (oa(e, t, l, !1), (n = (l & t.childLanes) !== 0)),
          a)
        ) {
          if (n) return Jd(e, t, l);
          t.flags |= 128;
        }
        if (
          ((a = t.memoizedState),
          a !== null &&
            ((a.rendering = null), (a.tail = null), (a.lastEffect = null)),
          G($e, $e.current),
          n)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), qd(e, t, l, t.pendingProps));
      case 24:
        nn(t, tt, e.memoizedState.cache);
    }
    return ql(e, t, l);
  }
  function kd(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) nt = !0;
      else {
        if (!io(e, l) && (t.flags & 128) === 0) return ((nt = !1), og(e, t, l));
        nt = (e.flags & 131072) !== 0;
      }
    else ((nt = !1), Se && (t.flags & 1048576) !== 0 && xs(t, nu, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var n = t.pendingProps;
          if (((e = Hn(t.elementType)), (t.type = e), typeof e == "function"))
            sr(e)
              ? ((n = Yn(e, n)), (t.tag = 1), (t = Qd(null, t, e, n, l)))
              : ((t.tag = 0), (t = Pr(null, t, e, n, l)));
          else {
            if (e != null) {
              var a = e.$$typeof;
              if (a === ee) {
                ((t.tag = 11), (t = Hd(null, t, e, n, l)));
                break e;
              } else if (a === J) {
                ((t.tag = 14), (t = Bd(null, t, e, n, l)));
                break e;
              }
            }
            throw ((t = je(e) || e), Error(r(306, t, "")));
          }
        }
        return t;
      case 0:
        return Pr(e, t, t.type, t.pendingProps, l);
      case 1:
        return ((n = t.type), (a = Yn(n, t.pendingProps)), Qd(e, t, n, a, l));
      case 3:
        e: {
          if ((qe(t, t.stateNode.containerInfo), e === null))
            throw Error(r(387));
          n = t.pendingProps;
          var i = t.memoizedState;
          ((a = i.element), xr(e, t), su(t, n, null, l));
          var s = t.memoizedState;
          if (
            ((n = s.cache),
            nn(t, tt, n),
            n !== i.cache && Sr(t, [tt], l, !0),
            fu(),
            (n = s.element),
            i.isDehydrated)
          )
            if (
              ((i = { element: n, isDehydrated: !1, cache: s.cache }),
              (t.updateQueue.baseState = i),
              (t.memoizedState = i),
              t.flags & 256)
            ) {
              t = Vd(e, t, n, l);
              break e;
            } else if (n !== a) {
              ((a = $t(Error(r(424)), t)), au(a), (t = Vd(e, t, n, l)));
              break e;
            } else
              for (
                e = t.stateNode.containerInfo,
                  e.nodeType === 9
                    ? (e = e.body)
                    : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                  He = tl(e.firstChild),
                  dt = t,
                  Se = !0,
                  tn = null,
                  Pt = !0,
                  l = qs(t, null, n, l),
                  t.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 4096), (l = l.sibling));
          else {
            if ((zn(), n === a)) {
              t = ql(e, t, l);
              break e;
            }
            ht(e, t, n, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          Yi(e, t),
          e === null
            ? (l = uh(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = l)
              : Se ||
                ((l = t.type),
                (e = t.pendingProps),
                (n = nc(oe.current).createElement(l)),
                (n[et] = t),
                (n[Ge] = e),
                pt(n, l, e),
                de(n),
                (t.stateNode = n))
            : (t.memoizedState = uh(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState,
              )),
          null
        );
      case 27:
        return (
          Tl(t),
          e === null &&
            Se &&
            ((n = t.stateNode = lh(t.type, t.pendingProps, oe.current)),
            (dt = t),
            (Pt = !0),
            (a = He),
            gn(t.type) ? ((Yo = a), (He = tl(n.firstChild))) : (He = a)),
          ht(e, t, t.pendingProps.children, l),
          Yi(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            Se &&
            ((a = n = He) &&
              ((n = qg(n, t.type, t.pendingProps, Pt)),
              n !== null
                ? ((t.stateNode = n),
                  (dt = t),
                  (He = tl(n.firstChild)),
                  (Pt = !1),
                  (a = !0))
                : (a = !1)),
            a || ln(t)),
          Tl(t),
          (a = t.type),
          (i = t.pendingProps),
          (s = e !== null ? e.memoizedProps : null),
          (n = i.children),
          Lo(a, i) ? (n = null) : s !== null && Lo(a, s) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((a = Ur(e, t, eg, null, null, l)), (Mu._currentValue = a)),
          Yi(e, t),
          ht(e, t, n, l),
          t.child
        );
      case 6:
        return (
          e === null &&
            Se &&
            ((e = l = He) &&
              ((l = Yg(l, t.pendingProps, Pt)),
              l !== null
                ? ((t.stateNode = l), (dt = t), (He = null), (e = !0))
                : (e = !1)),
            e || ln(t)),
          null
        );
      case 13:
        return Zd(e, t, l);
      case 4:
        return (
          qe(t, t.stateNode.containerInfo),
          (n = t.pendingProps),
          e === null ? (t.child = jn(t, null, n, l)) : ht(e, t, n, l),
          t.child
        );
      case 11:
        return Hd(e, t, t.type, t.pendingProps, l);
      case 7:
        return (ht(e, t, t.pendingProps, l), t.child);
      case 8:
        return (ht(e, t, t.pendingProps.children, l), t.child);
      case 12:
        return (ht(e, t, t.pendingProps.children, l), t.child);
      case 10:
        return (
          (n = t.pendingProps),
          nn(t, t.type, n.value),
          ht(e, t, n.children, l),
          t.child
        );
      case 9:
        return (
          (a = t.type._context),
          (n = t.pendingProps.children),
          wn(t),
          (a = mt(a)),
          (n = n(a)),
          (t.flags |= 1),
          ht(e, t, n, l),
          t.child
        );
      case 14:
        return Bd(e, t, t.type, t.pendingProps, l);
      case 15:
        return jd(e, t, t.type, t.pendingProps, l);
      case 19:
        return Jd(e, t, l);
      case 31:
        return rg(e, t, l);
      case 22:
        return qd(e, t, l, t.pendingProps);
      case 24:
        return (
          wn(t),
          (n = mt(tt)),
          e === null
            ? ((a = Ar()),
              a === null &&
                ((a = Ue),
                (i = Er()),
                (a.pooledCache = i),
                i.refCount++,
                i !== null && (a.pooledCacheLanes |= l),
                (a = i)),
              (t.memoizedState = { parent: n, cache: a }),
              Rr(t),
              nn(t, tt, a))
            : ((e.lanes & l) !== 0 && (xr(e, t), su(t, null, null, l), fu()),
              (a = e.memoizedState),
              (i = t.memoizedState),
              a.parent !== n
                ? ((a = { parent: n, cache: n }),
                  (t.memoizedState = a),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = a),
                  nn(t, tt, n))
                : ((n = i.cache),
                  nn(t, tt, n),
                  n !== a.cache && Sr(t, [tt], l, !0))),
          ht(e, t, t.pendingProps.children, l),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function Yl(e) {
    e.flags |= 4;
  }
  function co(e, t, l, n, a) {
    if (((t = (e.mode & 32) !== 0) && (t = !1), t)) {
      if (((e.flags |= 16777216), (a & 335544128) === a))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Em()) e.flags |= 8192;
        else throw ((Bn = Ri), _r);
    } else e.flags &= -16777217;
  }
  function Fd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !fh(t)))
      if (Em()) e.flags |= 8192;
      else throw ((Bn = Ri), _r);
  }
  function Xi(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? Cl() : 536870912), (e.lanes |= t), (Ea |= t)));
  }
  function gu(e, t) {
    if (!Se)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var l = null; t !== null; )
            (t.alternate !== null && (l = t), (t = t.sibling));
          l === null ? (e.tail = null) : (l.sibling = null);
          break;
        case "collapsed":
          l = e.tail;
          for (var n = null; l !== null; )
            (l.alternate !== null && (n = l), (l = l.sibling));
          n === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (n.sibling = null);
      }
  }
  function Be(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      l = 0,
      n = 0;
    if (t)
      for (var a = e.child; a !== null; )
        ((l |= a.lanes | a.childLanes),
          (n |= a.subtreeFlags & 65011712),
          (n |= a.flags & 65011712),
          (a.return = e),
          (a = a.sibling));
    else
      for (a = e.child; a !== null; )
        ((l |= a.lanes | a.childLanes),
          (n |= a.subtreeFlags),
          (n |= a.flags),
          (a.return = e),
          (a = a.sibling));
    return ((e.subtreeFlags |= n), (e.childLanes = l), t);
  }
  function fg(e, t, l) {
    var n = t.pendingProps;
    switch ((pr(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (Be(t), null);
      case 1:
        return (Be(t), null);
      case 3:
        return (
          (l = t.stateNode),
          (n = null),
          e !== null && (n = e.memoizedState.cache),
          t.memoizedState.cache !== n && (t.flags |= 2048),
          Hl(tt),
          Ye(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (e === null || e.child === null) &&
            (ra(t)
              ? Yl(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), gr())),
          Be(t),
          null
        );
      case 26:
        var a = t.type,
          i = t.memoizedState;
        return (
          e === null
            ? (Yl(t),
              i !== null ? (Be(t), Fd(t, i)) : (Be(t), co(t, a, null, n, l)))
            : i
              ? i !== e.memoizedState
                ? (Yl(t), Be(t), Fd(t, i))
                : (Be(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== n && Yl(t),
                Be(t),
                co(t, a, e, n, l)),
          null
        );
      case 27:
        if (
          (An(t),
          (l = oe.current),
          (a = t.type),
          e !== null && t.stateNode != null)
        )
          e.memoizedProps !== n && Yl(t);
        else {
          if (!n) {
            if (t.stateNode === null) throw Error(r(166));
            return (Be(t), null);
          }
          ((e = k.current),
            ra(t) ? Cs(t) : ((e = lh(a, n, l)), (t.stateNode = e), Yl(t)));
        }
        return (Be(t), null);
      case 5:
        if ((An(t), (a = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== n && Yl(t);
        else {
          if (!n) {
            if (t.stateNode === null) throw Error(r(166));
            return (Be(t), null);
          }
          if (((i = k.current), ra(t))) Cs(t);
          else {
            var s = nc(oe.current);
            switch (i) {
              case 1:
                i = s.createElementNS("http://www.w3.org/2000/svg", a);
                break;
              case 2:
                i = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
                break;
              default:
                switch (a) {
                  case "svg":
                    i = s.createElementNS("http://www.w3.org/2000/svg", a);
                    break;
                  case "math":
                    i = s.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a,
                    );
                    break;
                  case "script":
                    ((i = s.createElement("div")),
                      (i.innerHTML = "<script><\/script>"),
                      (i = i.removeChild(i.firstChild)));
                    break;
                  case "select":
                    ((i =
                      typeof n.is == "string"
                        ? s.createElement("select", { is: n.is })
                        : s.createElement("select")),
                      n.multiple
                        ? (i.multiple = !0)
                        : n.size && (i.size = n.size));
                    break;
                  default:
                    i =
                      typeof n.is == "string"
                        ? s.createElement(a, { is: n.is })
                        : s.createElement(a);
                }
            }
            ((i[et] = t), (i[Ge] = n));
            e: for (s = t.child; s !== null; ) {
              if (s.tag === 5 || s.tag === 6) i.appendChild(s.stateNode);
              else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
                ((s.child.return = s), (s = s.child));
                continue;
              }
              if (s === t) break e;
              for (; s.sibling === null; ) {
                if (s.return === null || s.return === t) break e;
                s = s.return;
              }
              ((s.sibling.return = s.return), (s = s.sibling));
            }
            t.stateNode = i;
            e: switch ((pt(i, a, n), a)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break e;
              case "img":
                n = !0;
                break e;
              default:
                n = !1;
            }
            n && Yl(t);
          }
        }
        return (
          Be(t),
          co(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, l),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== n && Yl(t);
        else {
          if (typeof n != "string" && t.stateNode === null) throw Error(r(166));
          if (((e = oe.current), ra(t))) {
            if (
              ((e = t.stateNode),
              (l = t.memoizedProps),
              (n = null),
              (a = dt),
              a !== null)
            )
              switch (a.tag) {
                case 27:
                case 5:
                  n = a.memoizedProps;
              }
            ((e[et] = t),
              (e = !!(
                e.nodeValue === l ||
                (n !== null && n.suppressHydrationWarning === !0) ||
                Zm(e.nodeValue, l)
              )),
              e || ln(t, !0));
          } else
            ((e = nc(e).createTextNode(n)), (e[et] = t), (t.stateNode = e));
        }
        return (Be(t), null);
      case 31:
        if (((l = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((n = ra(t)), l !== null)) {
            if (e === null) {
              if (!n) throw Error(r(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(r(557));
              e[et] = t;
            } else
              (zn(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Be(t), (e = !1));
          } else
            ((l = gr()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = l),
              (e = !0));
          if (!e) return t.flags & 256 ? (jt(t), t) : (jt(t), null);
          if ((t.flags & 128) !== 0) throw Error(r(558));
        }
        return (Be(t), null);
      case 13:
        if (
          ((n = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((a = ra(t)), n !== null && n.dehydrated !== null)) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (
                ((a = t.memoizedState),
                (a = a !== null ? a.dehydrated : null),
                !a)
              )
                throw Error(r(317));
              a[et] = t;
            } else
              (zn(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Be(t), (a = !1));
          } else
            ((a = gr()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = a),
              (a = !0));
          if (!a) return t.flags & 256 ? (jt(t), t) : (jt(t), null);
        }
        return (
          jt(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = l), t)
            : ((l = n !== null),
              (e = e !== null && e.memoizedState !== null),
              l &&
                ((n = t.child),
                (a = null),
                n.alternate !== null &&
                  n.alternate.memoizedState !== null &&
                  n.alternate.memoizedState.cachePool !== null &&
                  (a = n.alternate.memoizedState.cachePool.pool),
                (i = null),
                n.memoizedState !== null &&
                  n.memoizedState.cachePool !== null &&
                  (i = n.memoizedState.cachePool.pool),
                i !== a && (n.flags |= 2048)),
              l !== e && l && (t.child.flags |= 8192),
              Xi(t, t.updateQueue),
              Be(t),
              null)
        );
      case 4:
        return (Ye(), e === null && Do(t.stateNode.containerInfo), Be(t), null);
      case 10:
        return (Hl(t.type), Be(t), null);
      case 19:
        if ((L($e), (n = t.memoizedState), n === null)) return (Be(t), null);
        if (((a = (t.flags & 128) !== 0), (i = n.rendering), i === null))
          if (a) gu(n, !1);
          else {
            if (ke !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null; ) {
                if (((i = Ni(e)), i !== null)) {
                  for (
                    t.flags |= 128,
                      gu(n, !1),
                      e = i.updateQueue,
                      t.updateQueue = e,
                      Xi(t, e),
                      t.subtreeFlags = 0,
                      e = l,
                      l = t.child;
                    l !== null;
                  )
                    (As(l, e), (l = l.sibling));
                  return (
                    G($e, ($e.current & 1) | 2),
                    Se && wl(t, n.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            n.tail !== null &&
              ft() > Ji &&
              ((t.flags |= 128), (a = !0), gu(n, !1), (t.lanes = 4194304));
          }
        else {
          if (!a)
            if (((e = Ni(i)), e !== null)) {
              if (
                ((t.flags |= 128),
                (a = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                Xi(t, e),
                gu(n, !0),
                n.tail === null &&
                  n.tailMode === "hidden" &&
                  !i.alternate &&
                  !Se)
              )
                return (Be(t), null);
            } else
              2 * ft() - n.renderingStartTime > Ji &&
                l !== 536870912 &&
                ((t.flags |= 128), (a = !0), gu(n, !1), (t.lanes = 4194304));
          n.isBackwards
            ? ((i.sibling = t.child), (t.child = i))
            : ((e = n.last),
              e !== null ? (e.sibling = i) : (t.child = i),
              (n.last = i));
        }
        return n.tail !== null
          ? ((e = n.tail),
            (n.rendering = e),
            (n.tail = e.sibling),
            (n.renderingStartTime = ft()),
            (e.sibling = null),
            (l = $e.current),
            G($e, a ? (l & 1) | 2 : l & 1),
            Se && wl(t, n.treeForkCount),
            e)
          : (Be(t), null);
      case 22:
      case 23:
        return (
          jt(t),
          Dr(),
          (n = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== n && (t.flags |= 8192)
            : n && (t.flags |= 8192),
          n
            ? (l & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (Be(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Be(t),
          (l = t.updateQueue),
          l !== null && Xi(t, l.retryQueue),
          (l = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (l = e.memoizedState.cachePool.pool),
          (n = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (n = t.memoizedState.cachePool.pool),
          n !== l && (t.flags |= 2048),
          e !== null && L(Ln),
          null
        );
      case 24:
        return (
          (l = null),
          e !== null && (l = e.memoizedState.cache),
          t.memoizedState.cache !== l && (t.flags |= 2048),
          Hl(tt),
          Be(t),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(r(156, t.tag));
  }
  function sg(e, t) {
    switch ((pr(t), t.tag)) {
      case 1:
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Hl(tt),
          Ye(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (An(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((jt(t), t.alternate === null)) throw Error(r(340));
          zn();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          (jt(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(r(340));
          zn();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (L($e), null);
      case 4:
        return (Ye(), null);
      case 10:
        return (Hl(t.type), null);
      case 22:
      case 23:
        return (
          jt(t),
          Dr(),
          e !== null && L(Ln),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return (Hl(tt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function $d(e, t) {
    switch ((pr(t), t.tag)) {
      case 3:
        (Hl(tt), Ye());
        break;
      case 26:
      case 27:
      case 5:
        An(t);
        break;
      case 4:
        Ye();
        break;
      case 31:
        t.memoizedState !== null && jt(t);
        break;
      case 13:
        jt(t);
        break;
      case 19:
        L($e);
        break;
      case 10:
        Hl(t.type);
        break;
      case 22:
      case 23:
        (jt(t), Dr(), e !== null && L(Ln));
        break;
      case 24:
        Hl(tt);
    }
  }
  function vu(e, t) {
    try {
      var l = t.updateQueue,
        n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var a = n.next;
        l = a;
        do {
          if ((l.tag & e) === e) {
            n = void 0;
            var i = l.create,
              s = l.inst;
            ((n = i()), (s.destroy = n));
          }
          l = l.next;
        } while (l !== a);
      }
    } catch (h) {
      Ne(t, t.return, h);
    }
  }
  function fn(e, t, l) {
    try {
      var n = t.updateQueue,
        a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        n = i;
        do {
          if ((n.tag & e) === e) {
            var s = n.inst,
              h = s.destroy;
            if (h !== void 0) {
              ((s.destroy = void 0), (a = t));
              var v = l,
                x = h;
              try {
                x();
              } catch (w) {
                Ne(a, v, w);
              }
            }
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (w) {
      Ne(t, t.return, w);
    }
  }
  function Wd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Gs(t, l);
      } catch (n) {
        Ne(e, e.return, n);
      }
    }
  }
  function Id(e, t, l) {
    ((l.props = Yn(e.type, e.memoizedProps)), (l.state = e.memoizedState));
    try {
      l.componentWillUnmount();
    } catch (n) {
      Ne(e, t, n);
    }
  }
  function bu(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var n = e.stateNode;
            break;
          case 30:
            n = e.stateNode;
            break;
          default:
            n = e.stateNode;
        }
        typeof l == "function" ? (e.refCleanup = l(n)) : (l.current = n);
      }
    } catch (a) {
      Ne(e, t, a);
    }
  }
  function vl(e, t) {
    var l = e.ref,
      n = e.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (a) {
          Ne(e, t, a);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (a) {
          Ne(e, t, a);
        }
      else l.current = null;
  }
  function Pd(e) {
    var t = e.type,
      l = e.memoizedProps,
      n = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && n.focus();
          break e;
        case "img":
          l.src ? (n.src = l.src) : l.srcSet && (n.srcset = l.srcSet);
      }
    } catch (a) {
      Ne(e, e.return, a);
    }
  }
  function ro(e, t, l) {
    try {
      var n = e.stateNode;
      (Ug(n, e.type, l, t), (n[Ge] = t));
    } catch (a) {
      Ne(e, e.return, a);
    }
  }
  function em(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && gn(e.type)) ||
      e.tag === 4
    );
  }
  function oo(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || em(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && gn(e.type)) ||
          e.flags & 2 ||
          e.child === null ||
          e.tag === 4
        )
          continue e;
        ((e.child.return = e), (e = e.child));
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function fo(e, t, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((e = e.stateNode),
        t
          ? (l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l
            ).insertBefore(e, t)
          : ((t =
              l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                  ? l.ownerDocument.body
                  : l),
            t.appendChild(e),
            (l = l._reactRootContainer),
            l != null || t.onclick !== null || (t.onclick = Ml)));
    else if (
      n !== 4 &&
      (n === 27 && gn(e.type) && ((l = e.stateNode), (t = null)),
      (e = e.child),
      e !== null)
    )
      for (fo(e, t, l), e = e.sibling; e !== null; )
        (fo(e, t, l), (e = e.sibling));
  }
  function Qi(e, t, l) {
    var n = e.tag;
    if (n === 5 || n === 6)
      ((e = e.stateNode), t ? l.insertBefore(e, t) : l.appendChild(e));
    else if (
      n !== 4 &&
      (n === 27 && gn(e.type) && (l = e.stateNode), (e = e.child), e !== null)
    )
      for (Qi(e, t, l), e = e.sibling; e !== null; )
        (Qi(e, t, l), (e = e.sibling));
  }
  function tm(e) {
    var t = e.stateNode,
      l = e.memoizedProps;
    try {
      for (var n = e.type, a = t.attributes; a.length; )
        t.removeAttributeNode(a[0]);
      (pt(t, n, l), (t[et] = e), (t[Ge] = l));
    } catch (i) {
      Ne(e, e.return, i);
    }
  }
  var Gl = !1,
    at = !1,
    so = !1,
    lm = typeof WeakSet == "function" ? WeakSet : Set,
    ot = null;
  function dg(e, t) {
    if (((e = e.containerInfo), (Uo = fc), (e = hs(e)), ar(e))) {
      if ("selectionStart" in e)
        var l = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          l = ((l = e.ownerDocument) && l.defaultView) || window;
          var n = l.getSelection && l.getSelection();
          if (n && n.rangeCount !== 0) {
            l = n.anchorNode;
            var a = n.anchorOffset,
              i = n.focusNode;
            n = n.focusOffset;
            try {
              (l.nodeType, i.nodeType);
            } catch {
              l = null;
              break e;
            }
            var s = 0,
              h = -1,
              v = -1,
              x = 0,
              w = 0,
              j = e,
              C = null;
            t: for (;;) {
              for (
                var z;
                j !== l || (a !== 0 && j.nodeType !== 3) || (h = s + a),
                  j !== i || (n !== 0 && j.nodeType !== 3) || (v = s + n),
                  j.nodeType === 3 && (s += j.nodeValue.length),
                  (z = j.firstChild) !== null;
              )
                ((C = j), (j = z));
              for (;;) {
                if (j === e) break t;
                if (
                  (C === l && ++x === a && (h = s),
                  C === i && ++w === n && (v = s),
                  (z = j.nextSibling) !== null)
                )
                  break;
                ((j = C), (C = j.parentNode));
              }
              j = z;
            }
            l = h === -1 || v === -1 ? null : { start: h, end: v };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (
      wo = { focusedElem: e, selectionRange: l }, fc = !1, ot = t;
      ot !== null;
    )
      if (
        ((t = ot), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null)
      )
        ((e.return = t), (ot = e));
      else
        for (; ot !== null; ) {
          switch (((t = ot), (i = t.alternate), (e = t.flags), t.tag)) {
            case 0:
              if (
                (e & 4) !== 0 &&
                ((e = t.updateQueue),
                (e = e !== null ? e.events : null),
                e !== null)
              )
                for (l = 0; l < e.length; l++)
                  ((a = e[l]), (a.ref.impl = a.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && i !== null) {
                ((e = void 0),
                  (l = t),
                  (a = i.memoizedProps),
                  (i = i.memoizedState),
                  (n = l.stateNode));
                try {
                  var W = Yn(l.type, a);
                  ((e = n.getSnapshotBeforeUpdate(W, i)),
                    (n.__reactInternalSnapshotBeforeUpdate = e));
                } catch (ue) {
                  Ne(l, l.return, ue);
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (
                  ((e = t.stateNode.containerInfo), (l = e.nodeType), l === 9)
                )
                  Bo(e);
                else if (l === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      Bo(e);
                      break;
                    default:
                      e.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((e & 1024) !== 0) throw Error(r(163));
          }
          if (((e = t.sibling), e !== null)) {
            ((e.return = t.return), (ot = e));
            break;
          }
          ot = t.return;
        }
  }
  function nm(e, t, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (Ql(e, l), n & 4 && vu(5, l));
        break;
      case 1:
        if ((Ql(e, l), n & 4))
          if (((e = l.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (s) {
              Ne(l, l.return, s);
            }
          else {
            var a = Yn(l.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(a, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (s) {
              Ne(l, l.return, s);
            }
          }
        (n & 64 && Wd(l), n & 512 && bu(l, l.return));
        break;
      case 3:
        if ((Ql(e, l), n & 64 && ((e = l.updateQueue), e !== null))) {
          if (((t = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            Gs(e, t);
          } catch (s) {
            Ne(l, l.return, s);
          }
        }
        break;
      case 27:
        t === null && n & 4 && tm(l);
      case 26:
      case 5:
        (Ql(e, l), t === null && n & 4 && Pd(l), n & 512 && bu(l, l.return));
        break;
      case 12:
        Ql(e, l);
        break;
      case 31:
        (Ql(e, l), n & 4 && im(e, l));
        break;
      case 13:
        (Ql(e, l),
          n & 4 && cm(e, l),
          n & 64 &&
            ((e = l.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((l = Eg.bind(null, l)), Gg(e, l)))));
        break;
      case 22:
        if (((n = l.memoizedState !== null || Gl), !n)) {
          ((t = (t !== null && t.memoizedState !== null) || at), (a = Gl));
          var i = at;
          ((Gl = n),
            (at = t) && !i ? Vl(e, l, (l.subtreeFlags & 8772) !== 0) : Ql(e, l),
            (Gl = a),
            (at = i));
        }
        break;
      case 30:
        break;
      default:
        Ql(e, l);
    }
  }
  function am(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), am(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && T(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var Xe = null,
    xt = !1;
  function Xl(e, t, l) {
    for (l = l.child; l !== null; ) (um(e, t, l), (l = l.sibling));
  }
  function um(e, t, l) {
    if (ct && typeof ct.onCommitFiberUnmount == "function")
      try {
        ct.onCommitFiberUnmount(hl, l);
      } catch {}
    switch (l.tag) {
      case 26:
        (at || vl(l, t),
          Xl(e, t, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode && ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        at || vl(l, t);
        var n = Xe,
          a = xt;
        (gn(l.type) && ((Xe = l.stateNode), (xt = !1)),
          Xl(e, t, l),
          Cu(l.stateNode),
          (Xe = n),
          (xt = a));
        break;
      case 5:
        at || vl(l, t);
      case 6:
        if (
          ((n = Xe),
          (a = xt),
          (Xe = null),
          Xl(e, t, l),
          (Xe = n),
          (xt = a),
          Xe !== null)
        )
          if (xt)
            try {
              (Xe.nodeType === 9
                ? Xe.body
                : Xe.nodeName === "HTML"
                  ? Xe.ownerDocument.body
                  : Xe
              ).removeChild(l.stateNode);
            } catch (i) {
              Ne(l, t, i);
            }
          else
            try {
              Xe.removeChild(l.stateNode);
            } catch (i) {
              Ne(l, t, i);
            }
        break;
      case 18:
        Xe !== null &&
          (xt
            ? ((e = Xe),
              Wm(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                l.stateNode,
              ),
              Na(e))
            : Wm(Xe, l.stateNode));
        break;
      case 4:
        ((n = Xe),
          (a = xt),
          (Xe = l.stateNode.containerInfo),
          (xt = !0),
          Xl(e, t, l),
          (Xe = n),
          (xt = a));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (fn(2, l, t), at || fn(4, l, t), Xl(e, t, l));
        break;
      case 1:
        (at ||
          (vl(l, t),
          (n = l.stateNode),
          typeof n.componentWillUnmount == "function" && Id(l, t, n)),
          Xl(e, t, l));
        break;
      case 21:
        Xl(e, t, l);
        break;
      case 22:
        ((at = (n = at) || l.memoizedState !== null), Xl(e, t, l), (at = n));
        break;
      default:
        Xl(e, t, l);
    }
  }
  function im(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        Na(e);
      } catch (l) {
        Ne(t, t.return, l);
      }
    }
  }
  function cm(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        Na(e);
      } catch (l) {
        Ne(t, t.return, l);
      }
  }
  function mg(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new lm()), t);
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new lm()),
          t
        );
      default:
        throw Error(r(435, e.tag));
    }
  }
  function Vi(e, t) {
    var l = mg(e);
    t.forEach(function (n) {
      if (!l.has(n)) {
        l.add(n);
        var a = Tg.bind(null, e, n);
        n.then(a, a);
      }
    });
  }
  function Ot(e, t) {
    var l = t.deletions;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n],
          i = e,
          s = t,
          h = s;
        e: for (; h !== null; ) {
          switch (h.tag) {
            case 27:
              if (gn(h.type)) {
                ((Xe = h.stateNode), (xt = !1));
                break e;
              }
              break;
            case 5:
              ((Xe = h.stateNode), (xt = !1));
              break e;
            case 3:
            case 4:
              ((Xe = h.stateNode.containerInfo), (xt = !0));
              break e;
          }
          h = h.return;
        }
        if (Xe === null) throw Error(r(160));
        (um(i, s, a),
          (Xe = null),
          (xt = !1),
          (i = a.alternate),
          i !== null && (i.return = null),
          (a.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; ) (rm(t, e), (t = t.sibling));
  }
  var fl = null;
  function rm(e, t) {
    var l = e.alternate,
      n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (Ot(t, e),
          Ct(e),
          n & 4 && (fn(3, e, e.return), vu(3, e), fn(5, e, e.return)));
        break;
      case 1:
        (Ot(t, e),
          Ct(e),
          n & 512 && (at || l === null || vl(l, l.return)),
          n & 64 &&
            Gl &&
            ((e = e.updateQueue),
            e !== null &&
              ((n = e.callbacks),
              n !== null &&
                ((l = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = l === null ? n : l.concat(n))))));
        break;
      case 26:
        var a = fl;
        if (
          (Ot(t, e),
          Ct(e),
          n & 512 && (at || l === null || vl(l, l.return)),
          n & 4)
        ) {
          var i = l !== null ? l.memoizedState : null;
          if (((n = e.memoizedState), l === null))
            if (n === null)
              if (e.stateNode === null) {
                e: {
                  ((n = e.type),
                    (l = e.memoizedProps),
                    (a = a.ownerDocument || a));
                  t: switch (n) {
                    case "title":
                      ((i = a.getElementsByTagName("title")[0]),
                        (!i ||
                          i[I] ||
                          i[et] ||
                          i.namespaceURI === "http://www.w3.org/2000/svg" ||
                          i.hasAttribute("itemprop")) &&
                          ((i = a.createElement(n)),
                          a.head.insertBefore(
                            i,
                            a.querySelector("head > title"),
                          )),
                        pt(i, n, l),
                        (i[et] = e),
                        de(i),
                        (n = i));
                      break e;
                    case "link":
                      var s = rh("link", "href", a).get(n + (l.href || ""));
                      if (s) {
                        for (var h = 0; h < s.length; h++)
                          if (
                            ((i = s[h]),
                            i.getAttribute("href") ===
                              (l.href == null || l.href === ""
                                ? null
                                : l.href) &&
                              i.getAttribute("rel") ===
                                (l.rel == null ? null : l.rel) &&
                              i.getAttribute("title") ===
                                (l.title == null ? null : l.title) &&
                              i.getAttribute("crossorigin") ===
                                (l.crossOrigin == null ? null : l.crossOrigin))
                          ) {
                            s.splice(h, 1);
                            break t;
                          }
                      }
                      ((i = a.createElement(n)),
                        pt(i, n, l),
                        a.head.appendChild(i));
                      break;
                    case "meta":
                      if (
                        (s = rh("meta", "content", a).get(
                          n + (l.content || ""),
                        ))
                      ) {
                        for (h = 0; h < s.length; h++)
                          if (
                            ((i = s[h]),
                            i.getAttribute("content") ===
                              (l.content == null ? null : "" + l.content) &&
                              i.getAttribute("name") ===
                                (l.name == null ? null : l.name) &&
                              i.getAttribute("property") ===
                                (l.property == null ? null : l.property) &&
                              i.getAttribute("http-equiv") ===
                                (l.httpEquiv == null ? null : l.httpEquiv) &&
                              i.getAttribute("charset") ===
                                (l.charSet == null ? null : l.charSet))
                          ) {
                            s.splice(h, 1);
                            break t;
                          }
                      }
                      ((i = a.createElement(n)),
                        pt(i, n, l),
                        a.head.appendChild(i));
                      break;
                    default:
                      throw Error(r(468, n));
                  }
                  ((i[et] = e), de(i), (n = i));
                }
                e.stateNode = n;
              } else oh(a, e.type, e.stateNode);
            else e.stateNode = ch(a, n, e.memoizedProps);
          else
            i !== n
              ? (i === null
                  ? l.stateNode !== null &&
                    ((l = l.stateNode), l.parentNode.removeChild(l))
                  : i.count--,
                n === null
                  ? oh(a, e.type, e.stateNode)
                  : ch(a, n, e.memoizedProps))
              : n === null &&
                e.stateNode !== null &&
                ro(e, e.memoizedProps, l.memoizedProps);
        }
        break;
      case 27:
        (Ot(t, e),
          Ct(e),
          n & 512 && (at || l === null || vl(l, l.return)),
          l !== null && n & 4 && ro(e, e.memoizedProps, l.memoizedProps));
        break;
      case 5:
        if (
          (Ot(t, e),
          Ct(e),
          n & 512 && (at || l === null || vl(l, l.return)),
          e.flags & 32)
        ) {
          a = e.stateNode;
          try {
            In(a, "");
          } catch (W) {
            Ne(e, e.return, W);
          }
        }
        (n & 4 &&
          e.stateNode != null &&
          ((a = e.memoizedProps), ro(e, a, l !== null ? l.memoizedProps : a)),
          n & 1024 && (so = !0));
        break;
      case 6:
        if ((Ot(t, e), Ct(e), n & 4)) {
          if (e.stateNode === null) throw Error(r(162));
          ((n = e.memoizedProps), (l = e.stateNode));
          try {
            l.nodeValue = n;
          } catch (W) {
            Ne(e, e.return, W);
          }
        }
        break;
      case 3:
        if (
          ((ic = null),
          (a = fl),
          (fl = ac(t.containerInfo)),
          Ot(t, e),
          (fl = a),
          Ct(e),
          n & 4 && l !== null && l.memoizedState.isDehydrated)
        )
          try {
            Na(t.containerInfo);
          } catch (W) {
            Ne(e, e.return, W);
          }
        so && ((so = !1), om(e));
        break;
      case 4:
        ((n = fl),
          (fl = ac(e.stateNode.containerInfo)),
          Ot(t, e),
          Ct(e),
          (fl = n));
        break;
      case 12:
        (Ot(t, e), Ct(e));
        break;
      case 31:
        (Ot(t, e),
          Ct(e),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), Vi(e, n))));
        break;
      case 13:
        (Ot(t, e),
          Ct(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (l !== null && l.memoizedState !== null) &&
            (Ki = ft()),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), Vi(e, n))));
        break;
      case 22:
        a = e.memoizedState !== null;
        var v = l !== null && l.memoizedState !== null,
          x = Gl,
          w = at;
        if (
          ((Gl = x || a),
          (at = w || v),
          Ot(t, e),
          (at = w),
          (Gl = x),
          Ct(e),
          n & 8192)
        )
          e: for (
            t = e.stateNode,
              t._visibility = a ? t._visibility & -2 : t._visibility | 1,
              a && (l === null || v || Gl || at || Gn(e)),
              l = null,
              t = e;
            ;
          ) {
            if (t.tag === 5 || t.tag === 26) {
              if (l === null) {
                v = l = t;
                try {
                  if (((i = v.stateNode), a))
                    ((s = i.style),
                      typeof s.setProperty == "function"
                        ? s.setProperty("display", "none", "important")
                        : (s.display = "none"));
                  else {
                    h = v.stateNode;
                    var j = v.memoizedProps.style,
                      C =
                        j != null && j.hasOwnProperty("display")
                          ? j.display
                          : null;
                    h.style.display =
                      C == null || typeof C == "boolean" ? "" : ("" + C).trim();
                  }
                } catch (W) {
                  Ne(v, v.return, W);
                }
              }
            } else if (t.tag === 6) {
              if (l === null) {
                v = t;
                try {
                  v.stateNode.nodeValue = a ? "" : v.memoizedProps;
                } catch (W) {
                  Ne(v, v.return, W);
                }
              }
            } else if (t.tag === 18) {
              if (l === null) {
                v = t;
                try {
                  var z = v.stateNode;
                  a ? Im(z, !0) : Im(v.stateNode, !1);
                } catch (W) {
                  Ne(v, v.return, W);
                }
              }
            } else if (
              ((t.tag !== 22 && t.tag !== 23) ||
                t.memoizedState === null ||
                t === e) &&
              t.child !== null
            ) {
              ((t.child.return = t), (t = t.child));
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              (l === t && (l = null), (t = t.return));
            }
            (l === t && (l = null),
              (t.sibling.return = t.return),
              (t = t.sibling));
          }
        n & 4 &&
          ((n = e.updateQueue),
          n !== null &&
            ((l = n.retryQueue),
            l !== null && ((n.retryQueue = null), Vi(e, l))));
        break;
      case 19:
        (Ot(t, e),
          Ct(e),
          n & 4 &&
            ((n = e.updateQueue),
            n !== null && ((e.updateQueue = null), Vi(e, n))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (Ot(t, e), Ct(e));
    }
  }
  function Ct(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, n = e.return; n !== null; ) {
          if (em(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var a = l.stateNode,
              i = oo(e);
            Qi(e, i, a);
            break;
          case 5:
            var s = l.stateNode;
            l.flags & 32 && (In(s, ""), (l.flags &= -33));
            var h = oo(e);
            Qi(e, h, s);
            break;
          case 3:
          case 4:
            var v = l.stateNode.containerInfo,
              x = oo(e);
            fo(e, x, v);
            break;
          default:
            throw Error(r(161));
        }
      } catch (w) {
        Ne(e, e.return, w);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function om(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        (om(t),
          t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
          (e = e.sibling));
      }
  }
  function Ql(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; ) (nm(e, t.alternate, t), (t = t.sibling));
  }
  function Gn(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (fn(4, t, t.return), Gn(t));
          break;
        case 1:
          vl(t, t.return);
          var l = t.stateNode;
          (typeof l.componentWillUnmount == "function" && Id(t, t.return, l),
            Gn(t));
          break;
        case 27:
          Cu(t.stateNode);
        case 26:
        case 5:
          (vl(t, t.return), Gn(t));
          break;
        case 22:
          t.memoizedState === null && Gn(t);
          break;
        case 30:
          Gn(t);
          break;
        default:
          Gn(t);
      }
      e = e.sibling;
    }
  }
  function Vl(e, t, l) {
    for (l = l && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var n = t.alternate,
        a = e,
        i = t,
        s = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (Vl(a, i, l), vu(4, i));
          break;
        case 1:
          if (
            (Vl(a, i, l),
            (n = i),
            (a = n.stateNode),
            typeof a.componentDidMount == "function")
          )
            try {
              a.componentDidMount();
            } catch (x) {
              Ne(n, n.return, x);
            }
          if (((n = i), (a = n.updateQueue), a !== null)) {
            var h = n.stateNode;
            try {
              var v = a.shared.hiddenCallbacks;
              if (v !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < v.length; a++)
                  Ys(v[a], h);
            } catch (x) {
              Ne(n, n.return, x);
            }
          }
          (l && s & 64 && Wd(i), bu(i, i.return));
          break;
        case 27:
          tm(i);
        case 26:
        case 5:
          (Vl(a, i, l), l && n === null && s & 4 && Pd(i), bu(i, i.return));
          break;
        case 12:
          Vl(a, i, l);
          break;
        case 31:
          (Vl(a, i, l), l && s & 4 && im(a, i));
          break;
        case 13:
          (Vl(a, i, l), l && s & 4 && cm(a, i));
          break;
        case 22:
          (i.memoizedState === null && Vl(a, i, l), bu(i, i.return));
          break;
        case 30:
          break;
        default:
          Vl(a, i, l);
      }
      t = t.sibling;
    }
  }
  function mo(e, t) {
    var l = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (l = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== l && (e != null && e.refCount++, l != null && uu(l)));
  }
  function ho(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && uu(e)));
  }
  function sl(e, t, l, n) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) (fm(e, t, l, n), (t = t.sibling));
  }
  function fm(e, t, l, n) {
    var a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (sl(e, t, l, n), a & 2048 && vu(9, t));
        break;
      case 1:
        sl(e, t, l, n);
        break;
      case 3:
        (sl(e, t, l, n),
          a & 2048 &&
            ((e = null),
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== e && (t.refCount++, e != null && uu(e))));
        break;
      case 12:
        if (a & 2048) {
          (sl(e, t, l, n), (e = t.stateNode));
          try {
            var i = t.memoizedProps,
              s = i.id,
              h = i.onPostCommit;
            typeof h == "function" &&
              h(
                s,
                t.alternate === null ? "mount" : "update",
                e.passiveEffectDuration,
                -0,
              );
          } catch (v) {
            Ne(t, t.return, v);
          }
        } else sl(e, t, l, n);
        break;
      case 31:
        sl(e, t, l, n);
        break;
      case 13:
        sl(e, t, l, n);
        break;
      case 23:
        break;
      case 22:
        ((i = t.stateNode),
          (s = t.alternate),
          t.memoizedState !== null
            ? i._visibility & 2
              ? sl(e, t, l, n)
              : Su(e, t)
            : i._visibility & 2
              ? sl(e, t, l, n)
              : ((i._visibility |= 2),
                va(e, t, l, n, (t.subtreeFlags & 10256) !== 0 || !1)),
          a & 2048 && mo(s, t));
        break;
      case 24:
        (sl(e, t, l, n), a & 2048 && ho(t.alternate, t));
        break;
      default:
        sl(e, t, l, n);
    }
  }
  function va(e, t, l, n, a) {
    for (
      a = a && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var i = e,
        s = t,
        h = l,
        v = n,
        x = s.flags;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          (va(i, s, h, v, a), vu(8, s));
          break;
        case 23:
          break;
        case 22:
          var w = s.stateNode;
          (s.memoizedState !== null
            ? w._visibility & 2
              ? va(i, s, h, v, a)
              : Su(i, s)
            : ((w._visibility |= 2), va(i, s, h, v, a)),
            a && x & 2048 && mo(s.alternate, s));
          break;
        case 24:
          (va(i, s, h, v, a), a && x & 2048 && ho(s.alternate, s));
          break;
        default:
          va(i, s, h, v, a);
      }
      t = t.sibling;
    }
  }
  function Su(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e,
          n = t,
          a = n.flags;
        switch (n.tag) {
          case 22:
            (Su(l, n), a & 2048 && mo(n.alternate, n));
            break;
          case 24:
            (Su(l, n), a & 2048 && ho(n.alternate, n));
            break;
          default:
            Su(l, n);
        }
        t = t.sibling;
      }
  }
  var Eu = 8192;
  function ba(e, t, l) {
    if (e.subtreeFlags & Eu)
      for (e = e.child; e !== null; ) (sm(e, t, l), (e = e.sibling));
  }
  function sm(e, t, l) {
    switch (e.tag) {
      case 26:
        (ba(e, t, l),
          e.flags & Eu &&
            e.memoizedState !== null &&
            Pg(l, fl, e.memoizedState, e.memoizedProps));
        break;
      case 5:
        ba(e, t, l);
        break;
      case 3:
      case 4:
        var n = fl;
        ((fl = ac(e.stateNode.containerInfo)), ba(e, t, l), (fl = n));
        break;
      case 22:
        e.memoizedState === null &&
          ((n = e.alternate),
          n !== null && n.memoizedState !== null
            ? ((n = Eu), (Eu = 16777216), ba(e, t, l), (Eu = n))
            : ba(e, t, l));
        break;
      default:
        ba(e, t, l);
    }
  }
  function dm(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function Tu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var n = t[l];
          ((ot = n), hm(n, e));
        }
      dm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) (mm(e), (e = e.sibling));
  }
  function mm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Tu(e), e.flags & 2048 && fn(9, e, e.return));
        break;
      case 3:
        Tu(e);
        break;
      case 12:
        Tu(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), Zi(e))
          : Tu(e);
        break;
      default:
        Tu(e);
    }
  }
  function Zi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var n = t[l];
          ((ot = n), hm(n, e));
        }
      dm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          (fn(8, t, t.return), Zi(t));
          break;
        case 22:
          ((l = t.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), Zi(t)));
          break;
        default:
          Zi(t);
      }
      e = e.sibling;
    }
  }
  function hm(e, t) {
    for (; ot !== null; ) {
      var l = ot;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          fn(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          uu(l.memoizedState.cache);
      }
      if (((n = l.child), n !== null)) ((n.return = l), (ot = n));
      else
        e: for (l = e; ot !== null; ) {
          n = ot;
          var a = n.sibling,
            i = n.return;
          if ((am(n), n === l)) {
            ot = null;
            break e;
          }
          if (a !== null) {
            ((a.return = i), (ot = a));
            break e;
          }
          ot = i;
        }
    }
  }
  var hg = {
      getCacheForType: function (e) {
        var t = mt(tt),
          l = t.data.get(e);
        return (l === void 0 && ((l = e()), t.data.set(e, l)), l);
      },
      cacheSignal: function () {
        return mt(tt).controller.signal;
      },
    },
    pg = typeof WeakMap == "function" ? WeakMap : Map,
    xe = 0,
    Ue = null,
    he = null,
    ge = 0,
    Ce = 0,
    qt = null,
    sn = !1,
    Sa = !1,
    po = !1,
    Zl = 0,
    ke = 0,
    dn = 0,
    Xn = 0,
    yo = 0,
    Yt = 0,
    Ea = 0,
    Au = null,
    Nt = null,
    go = !1,
    Ki = 0,
    pm = 0,
    Ji = 1 / 0,
    ki = null,
    mn = null,
    it = 0,
    hn = null,
    Ta = null,
    Kl = 0,
    vo = 0,
    bo = null,
    ym = null,
    _u = 0,
    So = null;
  function Gt() {
    return (xe & 2) !== 0 && ge !== 0 ? ge & -ge : U.T !== null ? xo() : Va();
  }
  function gm() {
    if (Yt === 0)
      if ((ge & 536870912) === 0 || Se) {
        var e = Ol;
        ((Ol <<= 1), (Ol & 3932160) === 0 && (Ol = 262144), (Yt = e));
      } else Yt = 536870912;
    return ((e = Bt.current), e !== null && (e.flags |= 32), Yt);
  }
  function Dt(e, t, l) {
    (((e === Ue && (Ce === 2 || Ce === 9)) || e.cancelPendingCommit !== null) &&
      (Aa(e, 0), pn(e, ge, Yt, !1)),
      Il(e, l),
      ((xe & 2) === 0 || e !== Ue) &&
        (e === Ue &&
          ((xe & 2) === 0 && (Xn |= l), ke === 4 && pn(e, ge, Yt, !1)),
        bl(e)));
  }
  function vm(e, t, l) {
    if ((xe & 6) !== 0) throw Error(r(327));
    var n = (!l && (t & 127) === 0 && (t & e.expiredLanes) === 0) || xn(e, t),
      a = n ? vg(e, t) : To(e, t, !0),
      i = n;
    do {
      if (a === 0) {
        Sa && !n && pn(e, t, 0, !1);
        break;
      } else {
        if (((l = e.current.alternate), i && !yg(l))) {
          ((a = To(e, t, !1)), (i = !1));
          continue;
        }
        if (a === 2) {
          if (((i = t), e.errorRecoveryDisabledLanes & i)) var s = 0;
          else
            ((s = e.pendingLanes & -536870913),
              (s = s !== 0 ? s : s & 536870912 ? 536870912 : 0));
          if (s !== 0) {
            t = s;
            e: {
              var h = e;
              a = Au;
              var v = h.current.memoizedState.isDehydrated;
              if ((v && (Aa(h, s).flags |= 256), (s = To(h, s, !1)), s !== 2)) {
                if (po && !v) {
                  ((h.errorRecoveryDisabledLanes |= i), (Xn |= i), (a = 4));
                  break e;
                }
                ((i = Nt),
                  (Nt = a),
                  i !== null &&
                    (Nt === null ? (Nt = i) : Nt.push.apply(Nt, i)));
              }
              a = s;
            }
            if (((i = !1), a !== 2)) continue;
          }
        }
        if (a === 1) {
          (Aa(e, 0), pn(e, t, 0, !0));
          break;
        }
        e: {
          switch (((n = e), (i = a), i)) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              pn(n, t, Yt, !sn);
              break e;
            case 2:
              Nt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && ((a = Ki + 300 - ft()), 10 < a)) {
            if ((pn(n, t, Yt, !sn), Fn(n, 0, !0) !== 0)) break e;
            ((Kl = t),
              (n.timeoutHandle = Fm(
                bm.bind(
                  null,
                  n,
                  l,
                  Nt,
                  ki,
                  go,
                  t,
                  Yt,
                  Xn,
                  Ea,
                  sn,
                  i,
                  "Throttled",
                  -0,
                  0,
                ),
                a,
              )));
            break e;
          }
          bm(n, l, Nt, ki, go, t, Yt, Xn, Ea, sn, i, null, -0, 0);
        }
      }
      break;
    } while (!0);
    bl(e);
  }
  function bm(e, t, l, n, a, i, s, h, v, x, w, j, C, z) {
    if (
      ((e.timeoutHandle = -1),
      (j = t.subtreeFlags),
      j & 8192 || (j & 16785408) === 16785408)
    ) {
      ((j = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Ml,
      }),
        sm(t, i, j));
      var W =
        (i & 62914560) === i ? Ki - ft() : (i & 4194048) === i ? pm - ft() : 0;
      if (((W = e0(j, W)), W !== null)) {
        ((Kl = i),
          (e.cancelPendingCommit = W(
            Om.bind(null, e, t, i, l, n, a, s, h, v, w, j, null, C, z),
          )),
          pn(e, i, s, !x));
        return;
      }
    }
    Om(e, t, i, l, n, a, s, h, v);
  }
  function yg(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        t.flags & 16384 &&
        ((l = t.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var n = 0; n < l.length; n++) {
          var a = l[n],
            i = a.getSnapshot;
          a = a.value;
          try {
            if (!Lt(i(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = t.child), t.subtreeFlags & 16384 && l !== null))
        ((l.return = t), (t = l));
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function pn(e, t, l, n) {
    ((t &= ~yo),
      (t &= ~Xn),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      n && (e.warmLanes |= t),
      (n = e.expirationTimes));
    for (var a = t; 0 < a; ) {
      var i = 31 - Pe(a),
        s = 1 << i;
      ((n[i] = -1), (a &= ~s));
    }
    l !== 0 && Xa(e, l, t);
  }
  function Fi() {
    return (xe & 6) === 0 ? (Ru(0), !1) : !0;
  }
  function Eo() {
    if (he !== null) {
      if (Ce === 0) var e = he.return;
      else ((e = he), (Ll = Un = null), Hr(e), (ma = null), (cu = 0), (e = he));
      for (; e !== null; ) ($d(e.alternate, e), (e = e.return));
      he = null;
    }
  }
  function Aa(e, t) {
    var l = e.timeoutHandle;
    (l !== -1 && ((e.timeoutHandle = -1), Hg(l)),
      (l = e.cancelPendingCommit),
      l !== null && ((e.cancelPendingCommit = null), l()),
      (Kl = 0),
      Eo(),
      (Ue = e),
      (he = l = Ul(e.current, null)),
      (ge = t),
      (Ce = 0),
      (qt = null),
      (sn = !1),
      (Sa = xn(e, t)),
      (po = !1),
      (Ea = Yt = yo = Xn = dn = ke = 0),
      (Nt = Au = null),
      (go = !1),
      (t & 8) !== 0 && (t |= t & 32));
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Pe(n),
          i = 1 << a;
        ((t |= e[a]), (n &= ~i));
      }
    return ((Zl = t), yi(), l);
  }
  function Sm(e, t) {
    ((fe = null),
      (U.H = pu),
      t === da || t === _i
        ? ((t = Hs()), (Ce = 3))
        : t === _r
          ? ((t = Hs()), (Ce = 4))
          : (Ce =
              t === Ir
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (qt = t),
      he === null && ((ke = 1), ji(e, $t(t, e.current))));
  }
  function Em() {
    var e = Bt.current;
    return e === null
      ? !0
      : (ge & 4194048) === ge
        ? el === null
        : (ge & 62914560) === ge || (ge & 536870912) !== 0
          ? e === el
          : !1;
  }
  function Tm() {
    var e = U.H;
    return ((U.H = pu), e === null ? pu : e);
  }
  function Am() {
    var e = U.A;
    return ((U.A = hg), e);
  }
  function $i() {
    ((ke = 4),
      sn || ((ge & 4194048) !== ge && Bt.current !== null) || (Sa = !0),
      ((dn & 134217727) === 0 && (Xn & 134217727) === 0) ||
        Ue === null ||
        pn(Ue, ge, Yt, !1));
  }
  function To(e, t, l) {
    var n = xe;
    xe |= 2;
    var a = Tm(),
      i = Am();
    ((Ue !== e || ge !== t) && ((ki = null), Aa(e, t)), (t = !1));
    var s = ke;
    e: do
      try {
        if (Ce !== 0 && he !== null) {
          var h = he,
            v = qt;
          switch (Ce) {
            case 8:
              (Eo(), (s = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Bt.current === null && (t = !0);
              var x = Ce;
              if (((Ce = 0), (qt = null), _a(e, h, v, x), l && Sa)) {
                s = 0;
                break e;
              }
              break;
            default:
              ((x = Ce), (Ce = 0), (qt = null), _a(e, h, v, x));
          }
        }
        (gg(), (s = ke));
        break;
      } catch (w) {
        Sm(e, w);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (Ll = Un = null),
      (xe = n),
      (U.H = a),
      (U.A = i),
      he === null && ((Ue = null), (ge = 0), yi()),
      s
    );
  }
  function gg() {
    for (; he !== null; ) _m(he);
  }
  function vg(e, t) {
    var l = xe;
    xe |= 2;
    var n = Tm(),
      a = Am();
    Ue !== e || ge !== t
      ? ((ki = null), (Ji = ft() + 500), Aa(e, t))
      : (Sa = xn(e, t));
    e: do
      try {
        if (Ce !== 0 && he !== null) {
          t = he;
          var i = qt;
          t: switch (Ce) {
            case 1:
              ((Ce = 0), (qt = null), _a(e, t, i, 1));
              break;
            case 2:
            case 9:
              if (ws(i)) {
                ((Ce = 0), (qt = null), Rm(t));
                break;
              }
              ((t = function () {
                ((Ce !== 2 && Ce !== 9) || Ue !== e || (Ce = 7), bl(e));
              }),
                i.then(t, t));
              break e;
            case 3:
              Ce = 7;
              break e;
            case 4:
              Ce = 5;
              break e;
            case 7:
              ws(i)
                ? ((Ce = 0), (qt = null), Rm(t))
                : ((Ce = 0), (qt = null), _a(e, t, i, 7));
              break;
            case 5:
              var s = null;
              switch (he.tag) {
                case 26:
                  s = he.memoizedState;
                case 5:
                case 27:
                  var h = he;
                  if (s ? fh(s) : h.stateNode.complete) {
                    ((Ce = 0), (qt = null));
                    var v = h.sibling;
                    if (v !== null) he = v;
                    else {
                      var x = h.return;
                      x !== null ? ((he = x), Wi(x)) : (he = null);
                    }
                    break t;
                  }
              }
              ((Ce = 0), (qt = null), _a(e, t, i, 5));
              break;
            case 6:
              ((Ce = 0), (qt = null), _a(e, t, i, 6));
              break;
            case 8:
              (Eo(), (ke = 6));
              break e;
            default:
              throw Error(r(462));
          }
        }
        bg();
        break;
      } catch (w) {
        Sm(e, w);
      }
    while (!0);
    return (
      (Ll = Un = null),
      (U.H = n),
      (U.A = a),
      (xe = l),
      he !== null ? 0 : ((Ue = null), (ge = 0), yi(), ke)
    );
  }
  function bg() {
    for (; he !== null && !Iu(); ) _m(he);
  }
  function _m(e) {
    var t = kd(e.alternate, e, Zl);
    ((e.memoizedProps = e.pendingProps), t === null ? Wi(e) : (he = t));
  }
  function Rm(e) {
    var t = e,
      l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Xd(l, t, t.pendingProps, t.type, void 0, ge);
        break;
      case 11:
        t = Xd(l, t, t.pendingProps, t.type.render, t.ref, ge);
        break;
      case 5:
        Hr(t);
      default:
        ($d(l, t), (t = he = As(t, Zl)), (t = kd(l, t, Zl)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? Wi(e) : (he = t));
  }
  function _a(e, t, l, n) {
    ((Ll = Un = null), Hr(t), (ma = null), (cu = 0));
    var a = t.return;
    try {
      if (cg(e, a, t, l, ge)) {
        ((ke = 1), ji(e, $t(l, e.current)), (he = null));
        return;
      }
    } catch (i) {
      if (a !== null) throw ((he = a), i);
      ((ke = 1), ji(e, $t(l, e.current)), (he = null));
      return;
    }
    t.flags & 32768
      ? (Se || n === 1
          ? (e = !0)
          : Sa || (ge & 536870912) !== 0
            ? (e = !1)
            : ((sn = e = !0),
              (n === 2 || n === 9 || n === 3 || n === 6) &&
                ((n = Bt.current),
                n !== null && n.tag === 13 && (n.flags |= 16384))),
        xm(t, e))
      : Wi(t);
  }
  function Wi(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        xm(t, sn);
        return;
      }
      e = t.return;
      var l = fg(t.alternate, t, Zl);
      if (l !== null) {
        he = l;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        he = t;
        return;
      }
      he = t = e;
    } while (t !== null);
    ke === 0 && (ke = 5);
  }
  function xm(e, t) {
    do {
      var l = sg(e.alternate, e);
      if (l !== null) {
        ((l.flags &= 32767), (he = l));
        return;
      }
      if (
        ((l = e.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        he = e;
        return;
      }
      he = e = l;
    } while (e !== null);
    ((ke = 6), (he = null));
  }
  function Om(e, t, l, n, a, i, s, h, v) {
    e.cancelPendingCommit = null;
    do Ii();
    while (it !== 0);
    if ((xe & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      if (
        ((i = t.lanes | t.childLanes),
        (i |= or),
        Ga(e, l, i, s, h, v),
        e === Ue && ((he = Ue = null), (ge = 0)),
        (Ta = t),
        (hn = e),
        (Kl = l),
        (vo = i),
        (bo = a),
        (ym = n),
        (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
          ? ((e.callbackNode = null),
            (e.callbackPriority = 0),
            Ag(Wl, function () {
              return (zm(), null);
            }))
          : ((e.callbackNode = null), (e.callbackPriority = 0)),
        (n = (t.flags & 13878) !== 0),
        (t.subtreeFlags & 13878) !== 0 || n)
      ) {
        ((n = U.T), (U.T = null), (a = Q.p), (Q.p = 2), (s = xe), (xe |= 4));
        try {
          dg(e, t, l);
        } finally {
          ((xe = s), (Q.p = a), (U.T = n));
        }
      }
      ((it = 1), Cm(), Nm(), Dm());
    }
  }
  function Cm() {
    if (it === 1) {
      it = 0;
      var e = hn,
        t = Ta,
        l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        ((l = U.T), (U.T = null));
        var n = Q.p;
        Q.p = 2;
        var a = xe;
        xe |= 4;
        try {
          rm(t, e);
          var i = wo,
            s = hs(e.containerInfo),
            h = i.focusedElem,
            v = i.selectionRange;
          if (
            s !== h &&
            h &&
            h.ownerDocument &&
            ms(h.ownerDocument.documentElement, h)
          ) {
            if (v !== null && ar(h)) {
              var x = v.start,
                w = v.end;
              if ((w === void 0 && (w = x), "selectionStart" in h))
                ((h.selectionStart = x),
                  (h.selectionEnd = Math.min(w, h.value.length)));
              else {
                var j = h.ownerDocument || document,
                  C = (j && j.defaultView) || window;
                if (C.getSelection) {
                  var z = C.getSelection(),
                    W = h.textContent.length,
                    ue = Math.min(v.start, W),
                    ze = v.end === void 0 ? ue : Math.min(v.end, W);
                  !z.extend && ue > ze && ((s = ze), (ze = ue), (ue = s));
                  var _ = ds(h, ue),
                    A = ds(h, ze);
                  if (
                    _ &&
                    A &&
                    (z.rangeCount !== 1 ||
                      z.anchorNode !== _.node ||
                      z.anchorOffset !== _.offset ||
                      z.focusNode !== A.node ||
                      z.focusOffset !== A.offset)
                  ) {
                    var R = j.createRange();
                    (R.setStart(_.node, _.offset),
                      z.removeAllRanges(),
                      ue > ze
                        ? (z.addRange(R), z.extend(A.node, A.offset))
                        : (R.setEnd(A.node, A.offset), z.addRange(R)));
                  }
                }
              }
            }
            for (j = [], z = h; (z = z.parentNode); )
              z.nodeType === 1 &&
                j.push({ element: z, left: z.scrollLeft, top: z.scrollTop });
            for (
              typeof h.focus == "function" && h.focus(), h = 0;
              h < j.length;
              h++
            ) {
              var H = j[h];
              ((H.element.scrollLeft = H.left), (H.element.scrollTop = H.top));
            }
          }
          ((fc = !!Uo), (wo = Uo = null));
        } finally {
          ((xe = a), (Q.p = n), (U.T = l));
        }
      }
      ((e.current = t), (it = 2));
    }
  }
  function Nm() {
    if (it === 2) {
      it = 0;
      var e = hn,
        t = Ta,
        l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        ((l = U.T), (U.T = null));
        var n = Q.p;
        Q.p = 2;
        var a = xe;
        xe |= 4;
        try {
          nm(e, t.alternate, t);
        } finally {
          ((xe = a), (Q.p = n), (U.T = l));
        }
      }
      it = 3;
    }
  }
  function Dm() {
    if (it === 4 || it === 3) {
      ((it = 0), Yc());
      var e = hn,
        t = Ta,
        l = Kl,
        n = ym;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0
        ? (it = 5)
        : ((it = 0), (Ta = hn = null), Mm(e, e.pendingLanes));
      var a = e.pendingLanes;
      if (
        (a === 0 && (mn = null),
        rl(l),
        (t = t.stateNode),
        ct && typeof ct.onCommitFiberRoot == "function")
      )
        try {
          ct.onCommitFiberRoot(hl, t, void 0, (t.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        ((t = U.T), (a = Q.p), (Q.p = 2), (U.T = null));
        try {
          for (var i = e.onRecoverableError, s = 0; s < n.length; s++) {
            var h = n[s];
            i(h.value, { componentStack: h.stack });
          }
        } finally {
          ((U.T = t), (Q.p = a));
        }
      }
      ((Kl & 3) !== 0 && Ii(),
        bl(e),
        (a = e.pendingLanes),
        (l & 261930) !== 0 && (a & 42) !== 0
          ? e === So
            ? _u++
            : ((_u = 0), (So = e))
          : (_u = 0),
        Ru(0));
    }
  }
  function Mm(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), uu(t)));
  }
  function Ii() {
    return (Cm(), Nm(), Dm(), zm());
  }
  function zm() {
    if (it !== 5) return !1;
    var e = hn,
      t = vo;
    vo = 0;
    var l = rl(Kl),
      n = U.T,
      a = Q.p;
    try {
      ((Q.p = 32 > l ? 32 : l), (U.T = null), (l = bo), (bo = null));
      var i = hn,
        s = Kl;
      if (((it = 0), (Ta = hn = null), (Kl = 0), (xe & 6) !== 0))
        throw Error(r(331));
      var h = xe;
      if (
        ((xe |= 4),
        mm(i.current),
        fm(i, i.current, s, l),
        (xe = h),
        Ru(0, !1),
        ct && typeof ct.onPostCommitFiberRoot == "function")
      )
        try {
          ct.onPostCommitFiberRoot(hl, i);
        } catch {}
      return !0;
    } finally {
      ((Q.p = a), (U.T = n), Mm(e, t));
    }
  }
  function Um(e, t, l) {
    ((t = $t(l, t)),
      (t = Wr(e.stateNode, t, 2)),
      (e = cn(e, t, 2)),
      e !== null && (Il(e, 2), bl(e)));
  }
  function Ne(e, t, l) {
    if (e.tag === 3) Um(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Um(t, e, l);
          break;
        } else if (t.tag === 1) {
          var n = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof n.componentDidCatch == "function" &&
              (mn === null || !mn.has(n)))
          ) {
            ((e = $t(l, e)),
              (l = wd(2)),
              (n = cn(t, l, 2)),
              n !== null && (Ld(l, n, t, e), Il(n, 2), bl(n)));
            break;
          }
        }
        t = t.return;
      }
  }
  function Ao(e, t, l) {
    var n = e.pingCache;
    if (n === null) {
      n = e.pingCache = new pg();
      var a = new Set();
      n.set(t, a);
    } else ((a = n.get(t)), a === void 0 && ((a = new Set()), n.set(t, a)));
    a.has(l) ||
      ((po = !0), a.add(l), (e = Sg.bind(null, e, t, l)), t.then(e, e));
  }
  function Sg(e, t, l) {
    var n = e.pingCache;
    (n !== null && n.delete(t),
      (e.pingedLanes |= e.suspendedLanes & l),
      (e.warmLanes &= ~l),
      Ue === e &&
        (ge & l) === l &&
        (ke === 4 || (ke === 3 && (ge & 62914560) === ge && 300 > ft() - Ki)
          ? (xe & 2) === 0 && Aa(e, 0)
          : (yo |= l),
        Ea === ge && (Ea = 0)),
      bl(e));
  }
  function wm(e, t) {
    (t === 0 && (t = Cl()), (e = Dn(e, t)), e !== null && (Il(e, t), bl(e)));
  }
  function Eg(e) {
    var t = e.memoizedState,
      l = 0;
    (t !== null && (l = t.retryLane), wm(e, l));
  }
  function Tg(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var n = e.stateNode,
          a = e.memoizedState;
        a !== null && (l = a.retryLane);
        break;
      case 19:
        n = e.stateNode;
        break;
      case 22:
        n = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    (n !== null && n.delete(t), wm(e, l));
  }
  function Ag(e, t) {
    return $l(e, t);
  }
  var Pi = null,
    Ra = null,
    _o = !1,
    ec = !1,
    Ro = !1,
    yn = 0;
  function bl(e) {
    (e !== Ra &&
      e.next === null &&
      (Ra === null ? (Pi = Ra = e) : (Ra = Ra.next = e)),
      (ec = !0),
      _o || ((_o = !0), Rg()));
  }
  function Ru(e, t) {
    if (!Ro && ec) {
      Ro = !0;
      do
        for (var l = !1, n = Pi; n !== null; ) {
          if (e !== 0) {
            var a = n.pendingLanes;
            if (a === 0) var i = 0;
            else {
              var s = n.suspendedLanes,
                h = n.pingedLanes;
              ((i = (1 << (31 - Pe(42 | e) + 1)) - 1),
                (i &= a & ~(s & ~h)),
                (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0));
            }
            i !== 0 && ((l = !0), jm(n, i));
          } else
            ((i = ge),
              (i = Fn(
                n,
                n === Ue ? i : 0,
                n.cancelPendingCommit !== null || n.timeoutHandle !== -1,
              )),
              (i & 3) === 0 || xn(n, i) || ((l = !0), jm(n, i)));
          n = n.next;
        }
      while (l);
      Ro = !1;
    }
  }
  function _g() {
    Lm();
  }
  function Lm() {
    ec = _o = !1;
    var e = 0;
    yn !== 0 && Lg() && (e = yn);
    for (var t = ft(), l = null, n = Pi; n !== null; ) {
      var a = n.next,
        i = Hm(n, t);
      (i === 0
        ? ((n.next = null),
          l === null ? (Pi = a) : (l.next = a),
          a === null && (Ra = l))
        : ((l = n), (e !== 0 || (i & 3) !== 0) && (ec = !0)),
        (n = a));
    }
    ((it !== 0 && it !== 5) || Ru(e), yn !== 0 && (yn = 0));
  }
  function Hm(e, t) {
    for (
      var l = e.suspendedLanes,
        n = e.pingedLanes,
        a = e.expirationTimes,
        i = e.pendingLanes & -62914561;
      0 < i;
    ) {
      var s = 31 - Pe(i),
        h = 1 << s,
        v = a[s];
      (v === -1
        ? ((h & l) === 0 || (h & n) !== 0) && (a[s] = Fe(h, t))
        : v <= t && (e.expiredLanes |= h),
        (i &= ~h));
    }
    if (
      ((t = Ue),
      (l = ge),
      (l = Fn(
        e,
        e === t ? l : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      (n = e.callbackNode),
      l === 0 ||
        (e === t && (Ce === 2 || Ce === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        n !== null && n !== null && Jn(n),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((l & 3) === 0 || xn(e, l)) {
      if (((t = l & -l), t === e.callbackPriority)) return t;
      switch ((n !== null && Jn(n), rl(l))) {
        case 2:
        case 8:
          l = Ut;
          break;
        case 32:
          l = Wl;
          break;
        case 268435456:
          l = Ha;
          break;
        default:
          l = Wl;
      }
      return (
        (n = Bm.bind(null, e)),
        (l = $l(l, n)),
        (e.callbackPriority = t),
        (e.callbackNode = l),
        t
      );
    }
    return (
      n !== null && n !== null && Jn(n),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function Bm(e, t) {
    if (it !== 0 && it !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var l = e.callbackNode;
    if (Ii() && e.callbackNode !== l) return null;
    var n = ge;
    return (
      (n = Fn(
        e,
        e === Ue ? n : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1,
      )),
      n === 0
        ? null
        : (vm(e, n, t),
          Hm(e, ft()),
          e.callbackNode != null && e.callbackNode === l
            ? Bm.bind(null, e)
            : null)
    );
  }
  function jm(e, t) {
    if (Ii()) return null;
    vm(e, t, !0);
  }
  function Rg() {
    Bg(function () {
      (xe & 6) !== 0 ? $l(Rl, _g) : Lm();
    });
  }
  function xo() {
    if (yn === 0) {
      var e = fa;
      (e === 0 && ((e = xl), (xl <<= 1), (xl & 261888) === 0 && (xl = 256)),
        (yn = e));
    }
    return yn;
  }
  function qm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : ri("" + e);
  }
  function Ym(e, t) {
    var l = t.ownerDocument.createElement("input");
    return (
      (l.name = t.name),
      (l.value = t.value),
      e.id && l.setAttribute("form", e.id),
      t.parentNode.insertBefore(l, t),
      (e = new FormData(e)),
      l.parentNode.removeChild(l),
      e
    );
  }
  function xg(e, t, l, n, a) {
    if (t === "submit" && l && l.stateNode === a) {
      var i = qm((a[Ge] || null).action),
        s = n.submitter;
      s &&
        ((t = (t = s[Ge] || null)
          ? qm(t.formAction)
          : s.getAttribute("formAction")),
        t !== null && ((i = t), (s = null)));
      var h = new di("action", "action", null, n, a);
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (n.defaultPrevented) {
                if (yn !== 0) {
                  var v = s ? Ym(a, s) : new FormData(a);
                  Zr(
                    l,
                    { pending: !0, data: v, method: a.method, action: i },
                    null,
                    v,
                  );
                }
              } else
                typeof i == "function" &&
                  (h.preventDefault(),
                  (v = s ? Ym(a, s) : new FormData(a)),
                  Zr(
                    l,
                    { pending: !0, data: v, method: a.method, action: i },
                    i,
                    v,
                  ));
            },
            currentTarget: a,
          },
        ],
      });
    }
  }
  for (var Oo = 0; Oo < rr.length; Oo++) {
    var Co = rr[Oo],
      Og = Co.toLowerCase(),
      Cg = Co[0].toUpperCase() + Co.slice(1);
    ol(Og, "on" + Cg);
  }
  (ol(gs, "onAnimationEnd"),
    ol(vs, "onAnimationIteration"),
    ol(bs, "onAnimationStart"),
    ol("dblclick", "onDoubleClick"),
    ol("focusin", "onFocus"),
    ol("focusout", "onBlur"),
    ol(Vy, "onTransitionRun"),
    ol(Zy, "onTransitionStart"),
    ol(Ky, "onTransitionCancel"),
    ol(Ss, "onTransitionEnd"),
    pl("onMouseEnter", ["mouseout", "mouseover"]),
    pl("onMouseLeave", ["mouseout", "mouseover"]),
    pl("onPointerEnter", ["pointerout", "pointerover"]),
    pl("onPointerLeave", ["pointerout", "pointerover"]),
    _t(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    _t(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    _t("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    _t(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    _t(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    _t(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var xu =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Ng = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(xu),
    );
  function Gm(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var n = e[l],
        a = n.event;
      n = n.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var s = n.length - 1; 0 <= s; s--) {
            var h = n[s],
              v = h.instance,
              x = h.currentTarget;
            if (((h = h.listener), v !== i && a.isPropagationStopped()))
              break e;
            ((i = h), (a.currentTarget = x));
            try {
              i(a);
            } catch (w) {
              pi(w);
            }
            ((a.currentTarget = null), (i = v));
          }
        else
          for (s = 0; s < n.length; s++) {
            if (
              ((h = n[s]),
              (v = h.instance),
              (x = h.currentTarget),
              (h = h.listener),
              v !== i && a.isPropagationStopped())
            )
              break e;
            ((i = h), (a.currentTarget = x));
            try {
              i(a);
            } catch (w) {
              pi(w);
            }
            ((a.currentTarget = null), (i = v));
          }
      }
    }
  }
  function pe(e, t) {
    var l = t[$n];
    l === void 0 && (l = t[$n] = new Set());
    var n = e + "__bubble";
    l.has(n) || (Xm(t, e, 2, !1), l.add(n));
  }
  function No(e, t, l) {
    var n = 0;
    (t && (n |= 4), Xm(l, e, n, t));
  }
  var tc = "_reactListening" + Math.random().toString(36).slice(2);
  function Do(e) {
    if (!e[tc]) {
      ((e[tc] = !0),
        st.forEach(function (l) {
          l !== "selectionchange" && (Ng.has(l) || No(l, !1, e), No(l, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[tc] || ((t[tc] = !0), No("selectionchange", !1, t));
    }
  }
  function Xm(e, t, l, n) {
    switch (gh(t)) {
      case 2:
        var a = n0;
        break;
      case 8:
        a = a0;
        break;
      default:
        a = Zo;
    }
    ((l = a.bind(null, t, l, e)),
      (a = void 0),
      !Fc ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (a = !0),
      n
        ? a !== void 0
          ? e.addEventListener(t, l, { capture: !0, passive: a })
          : e.addEventListener(t, l, !0)
        : a !== void 0
          ? e.addEventListener(t, l, { passive: a })
          : e.addEventListener(t, l, !1));
  }
  function Mo(e, t, l, n, a) {
    var i = n;
    if ((t & 1) === 0 && (t & 2) === 0 && n !== null)
      e: for (;;) {
        if (n === null) return;
        var s = n.tag;
        if (s === 3 || s === 4) {
          var h = n.stateNode.containerInfo;
          if (h === a) break;
          if (s === 4)
            for (s = n.return; s !== null; ) {
              var v = s.tag;
              if ((v === 3 || v === 4) && s.stateNode.containerInfo === a)
                return;
              s = s.return;
            }
          for (; h !== null; ) {
            if (((s = Y(h)), s === null)) return;
            if (((v = s.tag), v === 5 || v === 6 || v === 26 || v === 27)) {
              n = i = s;
              continue e;
            }
            h = h.parentNode;
          }
        }
        n = n.return;
      }
    Jf(function () {
      var x = i,
        w = Jc(l),
        j = [];
      e: {
        var C = Es.get(e);
        if (C !== void 0) {
          var z = di,
            W = e;
          switch (e) {
            case "keypress":
              if (fi(l) === 0) break e;
            case "keydown":
            case "keyup":
              z = Ty;
              break;
            case "focusin":
              ((W = "focus"), (z = Pc));
              break;
            case "focusout":
              ((W = "blur"), (z = Pc));
              break;
            case "beforeblur":
            case "afterblur":
              z = Pc;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              z = $f;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              z = fy;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              z = Ry;
              break;
            case gs:
            case vs:
            case bs:
              z = my;
              break;
            case Ss:
              z = Oy;
              break;
            case "scroll":
            case "scrollend":
              z = ry;
              break;
            case "wheel":
              z = Ny;
              break;
            case "copy":
            case "cut":
            case "paste":
              z = py;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              z = If;
              break;
            case "toggle":
            case "beforetoggle":
              z = My;
          }
          var ue = (t & 4) !== 0,
            ze = !ue && (e === "scroll" || e === "scrollend"),
            _ = ue ? (C !== null ? C + "Capture" : null) : C;
          ue = [];
          for (var A = x, R; A !== null; ) {
            var H = A;
            if (
              ((R = H.stateNode),
              (H = H.tag),
              (H !== 5 && H !== 26 && H !== 27) ||
                R === null ||
                _ === null ||
                ((H = ka(A, _)), H != null && ue.push(Ou(A, H, R))),
              ze)
            )
              break;
            A = A.return;
          }
          0 < ue.length &&
            ((C = new z(C, W, null, l, w)),
            j.push({ event: C, listeners: ue }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((C = e === "mouseover" || e === "pointerover"),
            (z = e === "mouseout" || e === "pointerout"),
            C &&
              l !== Kc &&
              (W = l.relatedTarget || l.fromElement) &&
              (Y(W) || W[Nl]))
          )
            break e;
          if (
            (z || C) &&
            ((C =
              w.window === w
                ? w
                : (C = w.ownerDocument)
                  ? C.defaultView || C.parentWindow
                  : window),
            z
              ? ((W = l.relatedTarget || l.toElement),
                (z = x),
                (W = W ? Y(W) : null),
                W !== null &&
                  ((ze = d(W)),
                  (ue = W.tag),
                  W !== ze || (ue !== 5 && ue !== 27 && ue !== 6)) &&
                  (W = null))
              : ((z = null), (W = x)),
            z !== W)
          ) {
            if (
              ((ue = $f),
              (H = "onMouseLeave"),
              (_ = "onMouseEnter"),
              (A = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((ue = If),
                (H = "onPointerLeave"),
                (_ = "onPointerEnter"),
                (A = "pointer")),
              (ze = z == null ? C : Oe(z)),
              (R = W == null ? C : Oe(W)),
              (C = new ue(H, A + "leave", z, l, w)),
              (C.target = ze),
              (C.relatedTarget = R),
              (H = null),
              Y(w) === x &&
                ((ue = new ue(_, A + "enter", W, l, w)),
                (ue.target = R),
                (ue.relatedTarget = ze),
                (H = ue)),
              (ze = H),
              z && W)
            )
              t: {
                for (ue = Dg, _ = z, A = W, R = 0, H = _; H; H = ue(H)) R++;
                H = 0;
                for (var ae = A; ae; ae = ue(ae)) H++;
                for (; 0 < R - H; ) ((_ = ue(_)), R--);
                for (; 0 < H - R; ) ((A = ue(A)), H--);
                for (; R--; ) {
                  if (_ === A || (A !== null && _ === A.alternate)) {
                    ue = _;
                    break t;
                  }
                  ((_ = ue(_)), (A = ue(A)));
                }
                ue = null;
              }
            else ue = null;
            (z !== null && Qm(j, C, z, ue, !1),
              W !== null && ze !== null && Qm(j, ze, W, ue, !0));
          }
        }
        e: {
          if (
            ((C = x ? Oe(x) : window),
            (z = C.nodeName && C.nodeName.toLowerCase()),
            z === "select" || (z === "input" && C.type === "file"))
          )
            var Ae = is;
          else if (as(C))
            if (cs) Ae = Gy;
            else {
              Ae = qy;
              var P = jy;
            }
          else
            ((z = C.nodeName),
              !z ||
              z.toLowerCase() !== "input" ||
              (C.type !== "checkbox" && C.type !== "radio")
                ? x && Zc(x.elementType) && (Ae = is)
                : (Ae = Yy));
          if (Ae && (Ae = Ae(e, x))) {
            us(j, Ae, l, w);
            break e;
          }
          (P && P(e, C, x),
            e === "focusout" &&
              x &&
              C.type === "number" &&
              x.memoizedProps.value != null &&
              Vc(C, "number", C.value));
        }
        switch (((P = x ? Oe(x) : window), e)) {
          case "focusin":
            (as(P) || P.contentEditable === "true") &&
              ((la = P), (ur = x), (lu = null));
            break;
          case "focusout":
            lu = ur = la = null;
            break;
          case "mousedown":
            ir = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((ir = !1), ps(j, l, w));
            break;
          case "selectionchange":
            if (Qy) break;
          case "keydown":
          case "keyup":
            ps(j, l, w);
        }
        var se;
        if (tr)
          e: {
            switch (e) {
              case "compositionstart":
                var ve = "onCompositionStart";
                break e;
              case "compositionend":
                ve = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ve = "onCompositionUpdate";
                break e;
            }
            ve = void 0;
          }
        else
          ta
            ? ls(e, l) && (ve = "onCompositionEnd")
            : e === "keydown" &&
              l.keyCode === 229 &&
              (ve = "onCompositionStart");
        (ve &&
          (Pf &&
            l.locale !== "ko" &&
            (ta || ve !== "onCompositionStart"
              ? ve === "onCompositionEnd" && ta && (se = kf())
              : ((Pl = w),
                ($c = "value" in Pl ? Pl.value : Pl.textContent),
                (ta = !0))),
          (P = lc(x, ve)),
          0 < P.length &&
            ((ve = new Wf(ve, e, null, l, w)),
            j.push({ event: ve, listeners: P }),
            se
              ? (ve.data = se)
              : ((se = ns(l)), se !== null && (ve.data = se)))),
          (se = Uy ? wy(e, l) : Ly(e, l)) &&
            ((ve = lc(x, "onBeforeInput")),
            0 < ve.length &&
              ((P = new Wf("onBeforeInput", "beforeinput", null, l, w)),
              j.push({ event: P, listeners: ve }),
              (P.data = se))),
          xg(j, e, x, l, w));
      }
      Gm(j, t);
    });
  }
  function Ou(e, t, l) {
    return { instance: e, listener: t, currentTarget: l };
  }
  function lc(e, t) {
    for (var l = t + "Capture", n = []; e !== null; ) {
      var a = e,
        i = a.stateNode;
      if (
        ((a = a.tag),
        (a !== 5 && a !== 26 && a !== 27) ||
          i === null ||
          ((a = ka(e, l)),
          a != null && n.unshift(Ou(e, a, i)),
          (a = ka(e, t)),
          a != null && n.push(Ou(e, a, i))),
        e.tag === 3)
      )
        return n;
      e = e.return;
    }
    return [];
  }
  function Dg(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Qm(e, t, l, n, a) {
    for (var i = t._reactName, s = []; l !== null && l !== n; ) {
      var h = l,
        v = h.alternate,
        x = h.stateNode;
      if (((h = h.tag), v !== null && v === n)) break;
      ((h !== 5 && h !== 26 && h !== 27) ||
        x === null ||
        ((v = x),
        a
          ? ((x = ka(l, i)), x != null && s.unshift(Ou(l, x, v)))
          : a || ((x = ka(l, i)), x != null && s.push(Ou(l, x, v)))),
        (l = l.return));
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var Mg = /\r\n?/g,
    zg = /\u0000|\uFFFD/g;
  function Vm(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        Mg,
        `
`,
      )
      .replace(zg, "");
  }
  function Zm(e, t) {
    return ((t = Vm(t)), Vm(e) === t);
  }
  function Me(e, t, l, n, a, i) {
    switch (l) {
      case "children":
        typeof n == "string"
          ? t === "body" || (t === "textarea" && n === "") || In(e, n)
          : (typeof n == "number" || typeof n == "bigint") &&
            t !== "body" &&
            In(e, "" + n);
        break;
      case "className":
        ii(e, "class", n);
        break;
      case "tabIndex":
        ii(e, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ii(e, l, n);
        break;
      case "style":
        Zf(e, n, i);
        break;
      case "data":
        if (t !== "object") {
          ii(e, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "symbol" ||
          typeof n == "boolean"
        ) {
          e.removeAttribute(l);
          break;
        }
        ((n = ri("" + n)), e.setAttribute(l, n));
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof i == "function" &&
            (l === "formAction"
              ? (t !== "input" && Me(e, t, "name", a.name, a, null),
                Me(e, t, "formEncType", a.formEncType, a, null),
                Me(e, t, "formMethod", a.formMethod, a, null),
                Me(e, t, "formTarget", a.formTarget, a, null))
              : (Me(e, t, "encType", a.encType, a, null),
                Me(e, t, "method", a.method, a, null),
                Me(e, t, "target", a.target, a, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          e.removeAttribute(l);
          break;
        }
        ((n = ri("" + n)), e.setAttribute(l, n));
        break;
      case "onClick":
        n != null && (e.onclick = Ml);
        break;
      case "onScroll":
        n != null && pe("scroll", e);
        break;
      case "onScrollEnd":
        n != null && pe("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(r(61));
          if (((l = n.__html), l != null)) {
            if (a.children != null) throw Error(r(60));
            e.innerHTML = l;
          }
        }
        break;
      case "multiple":
        e.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        e.muted = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          n == null ||
          typeof n == "function" ||
          typeof n == "boolean" ||
          typeof n == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((l = ri("" + n)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        n != null && typeof n != "function" && typeof n != "symbol"
          ? e.setAttribute(l, "" + n)
          : e.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        n && typeof n != "function" && typeof n != "symbol"
          ? e.setAttribute(l, "")
          : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        n === !0
          ? e.setAttribute(l, "")
          : n !== !1 &&
              n != null &&
              typeof n != "function" &&
              typeof n != "symbol"
            ? e.setAttribute(l, n)
            : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        !isNaN(n) &&
        1 <= n
          ? e.setAttribute(l, n)
          : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n)
          ? e.removeAttribute(l)
          : e.setAttribute(l, n);
        break;
      case "popover":
        (pe("beforetoggle", e), pe("toggle", e), ui(e, "popover", n));
        break;
      case "xlinkActuate":
        Dl(e, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
        break;
      case "xlinkArcrole":
        Dl(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
        break;
      case "xlinkRole":
        Dl(e, "http://www.w3.org/1999/xlink", "xlink:role", n);
        break;
      case "xlinkShow":
        Dl(e, "http://www.w3.org/1999/xlink", "xlink:show", n);
        break;
      case "xlinkTitle":
        Dl(e, "http://www.w3.org/1999/xlink", "xlink:title", n);
        break;
      case "xlinkType":
        Dl(e, "http://www.w3.org/1999/xlink", "xlink:type", n);
        break;
      case "xmlBase":
        Dl(e, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
        break;
      case "xmlLang":
        Dl(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
        break;
      case "xmlSpace":
        Dl(e, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
        break;
      case "is":
        ui(e, "is", n);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")) &&
          ((l = iy.get(l) || l), ui(e, l, n));
    }
  }
  function zo(e, t, l, n, a, i) {
    switch (l) {
      case "style":
        Zf(e, n, i);
        break;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n)) throw Error(r(61));
          if (((l = n.__html), l != null)) {
            if (a.children != null) throw Error(r(60));
            e.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof n == "string"
          ? In(e, n)
          : (typeof n == "number" || typeof n == "bigint") && In(e, "" + n);
        break;
      case "onScroll":
        n != null && pe("scroll", e);
        break;
      case "onScrollEnd":
        n != null && pe("scrollend", e);
        break;
      case "onClick":
        n != null && (e.onclick = Ml);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!Kt.hasOwnProperty(l))
          e: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((a = l.endsWith("Capture")),
              (t = l.slice(2, a ? l.length - 7 : void 0)),
              (i = e[Ge] || null),
              (i = i != null ? i[l] : null),
              typeof i == "function" && e.removeEventListener(t, i, a),
              typeof n == "function")
            ) {
              (typeof i != "function" &&
                i !== null &&
                (l in e
                  ? (e[l] = null)
                  : e.hasAttribute(l) && e.removeAttribute(l)),
                e.addEventListener(t, n, a));
              break e;
            }
            l in e
              ? (e[l] = n)
              : n === !0
                ? e.setAttribute(l, "")
                : ui(e, l, n);
          }
    }
  }
  function pt(e, t, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (pe("error", e), pe("load", e));
        var n = !1,
          a = !1,
          i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var s = l[i];
            if (s != null)
              switch (i) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  Me(e, t, i, s, l, null);
              }
          }
        (a && Me(e, t, "srcSet", l.srcSet, l, null),
          n && Me(e, t, "src", l.src, l, null));
        return;
      case "input":
        pe("invalid", e);
        var h = (i = s = a = null),
          v = null,
          x = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var w = l[n];
            if (w != null)
              switch (n) {
                case "name":
                  a = w;
                  break;
                case "type":
                  s = w;
                  break;
                case "checked":
                  v = w;
                  break;
                case "defaultChecked":
                  x = w;
                  break;
                case "value":
                  i = w;
                  break;
                case "defaultValue":
                  h = w;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (w != null) throw Error(r(137, t));
                  break;
                default:
                  Me(e, t, n, w, l, null);
              }
          }
        Gf(e, i, h, v, x, s, a, !1);
        return;
      case "select":
        (pe("invalid", e), (n = s = i = null));
        for (a in l)
          if (l.hasOwnProperty(a) && ((h = l[a]), h != null))
            switch (a) {
              case "value":
                i = h;
                break;
              case "defaultValue":
                s = h;
                break;
              case "multiple":
                n = h;
              default:
                Me(e, t, a, h, l, null);
            }
        ((t = i),
          (l = s),
          (e.multiple = !!n),
          t != null ? Wn(e, !!n, t, !1) : l != null && Wn(e, !!n, l, !0));
        return;
      case "textarea":
        (pe("invalid", e), (i = a = n = null));
        for (s in l)
          if (l.hasOwnProperty(s) && ((h = l[s]), h != null))
            switch (s) {
              case "value":
                n = h;
                break;
              case "defaultValue":
                a = h;
                break;
              case "children":
                i = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(r(91));
                break;
              default:
                Me(e, t, s, h, l, null);
            }
        Qf(e, n, a, i);
        return;
      case "option":
        for (v in l)
          l.hasOwnProperty(v) &&
            ((n = l[v]), n != null) &&
            (v === "selected"
              ? (e.selected =
                  n && typeof n != "function" && typeof n != "symbol")
              : Me(e, t, v, n, l, null));
        return;
      case "dialog":
        (pe("beforetoggle", e),
          pe("toggle", e),
          pe("cancel", e),
          pe("close", e));
        break;
      case "iframe":
      case "object":
        pe("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < xu.length; n++) pe(xu[n], e);
        break;
      case "image":
        (pe("error", e), pe("load", e));
        break;
      case "details":
        pe("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (pe("error", e), pe("load", e));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (x in l)
          if (l.hasOwnProperty(x) && ((n = l[x]), n != null))
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Me(e, t, x, n, l, null);
            }
        return;
      default:
        if (Zc(t)) {
          for (w in l)
            l.hasOwnProperty(w) &&
              ((n = l[w]), n !== void 0 && zo(e, t, w, n, l, void 0));
          return;
        }
    }
    for (h in l)
      l.hasOwnProperty(h) && ((n = l[h]), n != null && Me(e, t, h, n, l, null));
  }
  function Ug(e, t, l, n) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var a = null,
          i = null,
          s = null,
          h = null,
          v = null,
          x = null,
          w = null;
        for (z in l) {
          var j = l[z];
          if (l.hasOwnProperty(z) && j != null)
            switch (z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                v = j;
              default:
                n.hasOwnProperty(z) || Me(e, t, z, null, n, j);
            }
        }
        for (var C in n) {
          var z = n[C];
          if (((j = l[C]), n.hasOwnProperty(C) && (z != null || j != null)))
            switch (C) {
              case "type":
                i = z;
                break;
              case "name":
                a = z;
                break;
              case "checked":
                x = z;
                break;
              case "defaultChecked":
                w = z;
                break;
              case "value":
                s = z;
                break;
              case "defaultValue":
                h = z;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null) throw Error(r(137, t));
                break;
              default:
                z !== j && Me(e, t, C, z, n, j);
            }
        }
        Qc(e, s, h, v, x, w, i, a);
        return;
      case "select":
        z = s = h = C = null;
        for (i in l)
          if (((v = l[i]), l.hasOwnProperty(i) && v != null))
            switch (i) {
              case "value":
                break;
              case "multiple":
                z = v;
              default:
                n.hasOwnProperty(i) || Me(e, t, i, null, n, v);
            }
        for (a in n)
          if (
            ((i = n[a]),
            (v = l[a]),
            n.hasOwnProperty(a) && (i != null || v != null))
          )
            switch (a) {
              case "value":
                C = i;
                break;
              case "defaultValue":
                h = i;
                break;
              case "multiple":
                s = i;
              default:
                i !== v && Me(e, t, a, i, n, v);
            }
        ((t = h),
          (l = s),
          (n = z),
          C != null
            ? Wn(e, !!l, C, !1)
            : !!n != !!l &&
              (t != null ? Wn(e, !!l, t, !0) : Wn(e, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        z = C = null;
        for (h in l)
          if (
            ((a = l[h]),
            l.hasOwnProperty(h) && a != null && !n.hasOwnProperty(h))
          )
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                Me(e, t, h, null, n, a);
            }
        for (s in n)
          if (
            ((a = n[s]),
            (i = l[s]),
            n.hasOwnProperty(s) && (a != null || i != null))
          )
            switch (s) {
              case "value":
                C = a;
                break;
              case "defaultValue":
                z = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(r(91));
                break;
              default:
                a !== i && Me(e, t, s, a, n, i);
            }
        Xf(e, C, z);
        return;
      case "option":
        for (var W in l)
          ((C = l[W]),
            l.hasOwnProperty(W) &&
              C != null &&
              !n.hasOwnProperty(W) &&
              (W === "selected" ? (e.selected = !1) : Me(e, t, W, null, n, C)));
        for (v in n)
          ((C = n[v]),
            (z = l[v]),
            n.hasOwnProperty(v) &&
              C !== z &&
              (C != null || z != null) &&
              (v === "selected"
                ? (e.selected =
                    C && typeof C != "function" && typeof C != "symbol")
                : Me(e, t, v, C, n, z)));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var ue in l)
          ((C = l[ue]),
            l.hasOwnProperty(ue) &&
              C != null &&
              !n.hasOwnProperty(ue) &&
              Me(e, t, ue, null, n, C));
        for (x in n)
          if (
            ((C = n[x]),
            (z = l[x]),
            n.hasOwnProperty(x) && C !== z && (C != null || z != null))
          )
            switch (x) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null) throw Error(r(137, t));
                break;
              default:
                Me(e, t, x, C, n, z);
            }
        return;
      default:
        if (Zc(t)) {
          for (var ze in l)
            ((C = l[ze]),
              l.hasOwnProperty(ze) &&
                C !== void 0 &&
                !n.hasOwnProperty(ze) &&
                zo(e, t, ze, void 0, n, C));
          for (w in n)
            ((C = n[w]),
              (z = l[w]),
              !n.hasOwnProperty(w) ||
                C === z ||
                (C === void 0 && z === void 0) ||
                zo(e, t, w, C, n, z));
          return;
        }
    }
    for (var _ in l)
      ((C = l[_]),
        l.hasOwnProperty(_) &&
          C != null &&
          !n.hasOwnProperty(_) &&
          Me(e, t, _, null, n, C));
    for (j in n)
      ((C = n[j]),
        (z = l[j]),
        !n.hasOwnProperty(j) ||
          C === z ||
          (C == null && z == null) ||
          Me(e, t, j, C, n, z));
  }
  function Km(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function wg() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, l = performance.getEntriesByType("resource"), n = 0;
        n < l.length;
        n++
      ) {
        var a = l[n],
          i = a.transferSize,
          s = a.initiatorType,
          h = a.duration;
        if (i && h && Km(s)) {
          for (s = 0, h = a.responseEnd, n += 1; n < l.length; n++) {
            var v = l[n],
              x = v.startTime;
            if (x > h) break;
            var w = v.transferSize,
              j = v.initiatorType;
            w &&
              Km(j) &&
              ((v = v.responseEnd), (s += w * (v < h ? 1 : (h - x) / (v - x))));
          }
          if ((--n, (t += (8 * (i + s)) / (a.duration / 1e3)), e++, 10 < e))
            break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection &&
      ((e = navigator.connection.downlink), typeof e == "number")
      ? e
      : 5;
  }
  var Uo = null,
    wo = null;
  function nc(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Jm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function km(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Lo(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      typeof t.children == "bigint" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Ho = null;
  function Lg() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === Ho
        ? !1
        : ((Ho = e), !0)
      : ((Ho = null), !1);
  }
  var Fm = typeof setTimeout == "function" ? setTimeout : void 0,
    Hg = typeof clearTimeout == "function" ? clearTimeout : void 0,
    $m = typeof Promise == "function" ? Promise : void 0,
    Bg =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof $m < "u"
          ? function (e) {
              return $m.resolve(null).then(e).catch(jg);
            }
          : Fm;
  function jg(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function gn(e) {
    return e === "head";
  }
  function Wm(e, t) {
    var l = t,
      n = 0;
    do {
      var a = l.nextSibling;
      if ((e.removeChild(l), a && a.nodeType === 8))
        if (((l = a.data), l === "/$" || l === "/&")) {
          if (n === 0) {
            (e.removeChild(a), Na(t));
            return;
          }
          n--;
        } else if (
          l === "$" ||
          l === "$?" ||
          l === "$~" ||
          l === "$!" ||
          l === "&"
        )
          n++;
        else if (l === "html") Cu(e.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = e.ownerDocument.head), Cu(l));
          for (var i = l.firstChild; i; ) {
            var s = i.nextSibling,
              h = i.nodeName;
            (i[I] ||
              h === "SCRIPT" ||
              h === "STYLE" ||
              (h === "LINK" && i.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(i),
              (i = s));
          }
        } else l === "body" && Cu(e.ownerDocument.body);
      l = a;
    } while (l);
    Na(t);
  }
  function Im(e, t) {
    var l = e;
    e = 0;
    do {
      var n = l.nextSibling;
      if (
        (l.nodeType === 1
          ? t
            ? ((l._stashedDisplay = l.style.display),
              (l.style.display = "none"))
            : ((l.style.display = l._stashedDisplay || ""),
              l.getAttribute("style") === "" && l.removeAttribute("style"))
          : l.nodeType === 3 &&
            (t
              ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
              : (l.nodeValue = l._stashedText || "")),
        n && n.nodeType === 8)
      )
        if (((l = n.data), l === "/$")) {
          if (e === 0) break;
          e--;
        } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || e++;
      l = n;
    } while (l);
  }
  function Bo(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (((t = t.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Bo(l), T(l));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function qg(e, t, l, n) {
    for (; e.nodeType === 1; ) {
      var a = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!n && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (n) {
        if (!e[I])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((i = e.getAttribute("rel")),
                i === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                i !== a.rel ||
                e.getAttribute("href") !==
                  (a.href == null || a.href === "" ? null : a.href) ||
                e.getAttribute("crossorigin") !==
                  (a.crossOrigin == null ? null : a.crossOrigin) ||
                e.getAttribute("title") !== (a.title == null ? null : a.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((i = e.getAttribute("src")),
                (i !== (a.src == null ? null : a.src) ||
                  e.getAttribute("type") !== (a.type == null ? null : a.type) ||
                  e.getAttribute("crossorigin") !==
                    (a.crossOrigin == null ? null : a.crossOrigin)) &&
                  i &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && e.getAttribute("name") === i) return e;
      } else return e;
      if (((e = tl(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function Yg(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !l) ||
        ((e = tl(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function Pm(e, t) {
    for (; e.nodeType !== 8; )
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = tl(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function jo(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function qo(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function Gg(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading") t();
    else {
      var n = function () {
        (t(), l.removeEventListener("DOMContentLoaded", n));
      };
      (l.addEventListener("DOMContentLoaded", n), (e._reactRetry = n));
    }
  }
  function tl(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (
          ((t = e.data),
          t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&" ||
            t === "F!" ||
            t === "F")
        )
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Yo = null;
  function eh(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0) return tl(e.nextSibling);
          t--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function th(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else (l !== "/$" && l !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function lh(e, t, l) {
    switch (((t = nc(l)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(r(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(r(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function Cu(e) {
    for (var t = e.attributes; t.length; ) e.removeAttributeNode(t[0]);
    T(e);
  }
  var ll = new Map(),
    nh = new Set();
  function ac(e) {
    return typeof e.getRootNode == "function"
      ? e.getRootNode()
      : e.nodeType === 9
        ? e
        : e.ownerDocument;
  }
  var Jl = Q.d;
  Q.d = { f: Xg, r: Qg, D: Vg, C: Zg, L: Kg, m: Jg, X: Fg, S: kg, M: $g };
  function Xg() {
    var e = Jl.f(),
      t = Fi();
    return e || t;
  }
  function Qg(e) {
    var t = F(e);
    t !== null && t.tag === 5 && t.type === "form" ? Sd(t) : Jl.r(e);
  }
  var xa = typeof document > "u" ? null : document;
  function ah(e, t, l) {
    var n = xa;
    if (n && typeof t == "string" && t) {
      var a = kt(t);
      ((a = 'link[rel="' + e + '"][href="' + a + '"]'),
        typeof l == "string" && (a += '[crossorigin="' + l + '"]'),
        nh.has(a) ||
          (nh.add(a),
          (e = { rel: e, crossOrigin: l, href: t }),
          n.querySelector(a) === null &&
            ((t = n.createElement("link")),
            pt(t, "link", e),
            de(t),
            n.head.appendChild(t))));
    }
  }
  function Vg(e) {
    (Jl.D(e), ah("dns-prefetch", e, null));
  }
  function Zg(e, t) {
    (Jl.C(e, t), ah("preconnect", e, t));
  }
  function Kg(e, t, l) {
    Jl.L(e, t, l);
    var n = xa;
    if (n && e && t) {
      var a = 'link[rel="preload"][as="' + kt(t) + '"]';
      t === "image" && l && l.imageSrcSet
        ? ((a += '[imagesrcset="' + kt(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (a += '[imagesizes="' + kt(l.imageSizes) + '"]'))
        : (a += '[href="' + kt(e) + '"]');
      var i = a;
      switch (t) {
        case "style":
          i = Oa(e);
          break;
        case "script":
          i = Ca(e);
      }
      ll.has(i) ||
        ((e = E(
          {
            rel: "preload",
            href: t === "image" && l && l.imageSrcSet ? void 0 : e,
            as: t,
          },
          l,
        )),
        ll.set(i, e),
        n.querySelector(a) !== null ||
          (t === "style" && n.querySelector(Nu(i))) ||
          (t === "script" && n.querySelector(Du(i))) ||
          ((t = n.createElement("link")),
          pt(t, "link", e),
          de(t),
          n.head.appendChild(t)));
    }
  }
  function Jg(e, t) {
    Jl.m(e, t);
    var l = xa;
    if (l && e) {
      var n = t && typeof t.as == "string" ? t.as : "script",
        a =
          'link[rel="modulepreload"][as="' + kt(n) + '"][href="' + kt(e) + '"]',
        i = a;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Ca(e);
      }
      if (
        !ll.has(i) &&
        ((e = E({ rel: "modulepreload", href: e }, t)),
        ll.set(i, e),
        l.querySelector(a) === null)
      ) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Du(i))) return;
        }
        ((n = l.createElement("link")),
          pt(n, "link", e),
          de(n),
          l.head.appendChild(n));
      }
    }
  }
  function kg(e, t, l) {
    Jl.S(e, t, l);
    var n = xa;
    if (n && e) {
      var a = Ke(n).hoistableStyles,
        i = Oa(e);
      t = t || "default";
      var s = a.get(i);
      if (!s) {
        var h = { loading: 0, preload: null };
        if ((s = n.querySelector(Nu(i)))) h.loading = 5;
        else {
          ((e = E({ rel: "stylesheet", href: e, "data-precedence": t }, l)),
            (l = ll.get(i)) && Go(e, l));
          var v = (s = n.createElement("link"));
          (de(v),
            pt(v, "link", e),
            (v._p = new Promise(function (x, w) {
              ((v.onload = x), (v.onerror = w));
            })),
            v.addEventListener("load", function () {
              h.loading |= 1;
            }),
            v.addEventListener("error", function () {
              h.loading |= 2;
            }),
            (h.loading |= 4),
            uc(s, t, n));
        }
        ((s = { type: "stylesheet", instance: s, count: 1, state: h }),
          a.set(i, s));
      }
    }
  }
  function Fg(e, t) {
    Jl.X(e, t);
    var l = xa;
    if (l && e) {
      var n = Ke(l).hoistableScripts,
        a = Ca(e),
        i = n.get(a);
      i ||
        ((i = l.querySelector(Du(a))),
        i ||
          ((e = E({ src: e, async: !0 }, t)),
          (t = ll.get(a)) && Xo(e, t),
          (i = l.createElement("script")),
          de(i),
          pt(i, "link", e),
          l.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        n.set(a, i));
    }
  }
  function $g(e, t) {
    Jl.M(e, t);
    var l = xa;
    if (l && e) {
      var n = Ke(l).hoistableScripts,
        a = Ca(e),
        i = n.get(a);
      i ||
        ((i = l.querySelector(Du(a))),
        i ||
          ((e = E({ src: e, async: !0, type: "module" }, t)),
          (t = ll.get(a)) && Xo(e, t),
          (i = l.createElement("script")),
          de(i),
          pt(i, "link", e),
          l.head.appendChild(i)),
        (i = { type: "script", instance: i, count: 1, state: null }),
        n.set(a, i));
    }
  }
  function uh(e, t, l, n) {
    var a = (a = oe.current) ? ac(a) : null;
    if (!a) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((t = Oa(l.href)),
            (l = Ke(a).hoistableStyles),
            (n = l.get(t)),
            n ||
              ((n = { type: "style", instance: null, count: 0, state: null }),
              l.set(t, n)),
            n)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          e = Oa(l.href);
          var i = Ke(a).hoistableStyles,
            s = i.get(e);
          if (
            (s ||
              ((a = a.ownerDocument || a),
              (s = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              i.set(e, s),
              (i = a.querySelector(Nu(e))) &&
                !i._p &&
                ((s.instance = i), (s.state.loading = 5)),
              ll.has(e) ||
                ((l = {
                  rel: "preload",
                  as: "style",
                  href: l.href,
                  crossOrigin: l.crossOrigin,
                  integrity: l.integrity,
                  media: l.media,
                  hrefLang: l.hrefLang,
                  referrerPolicy: l.referrerPolicy,
                }),
                ll.set(e, l),
                i || Wg(a, e, l, s.state))),
            t && n === null)
          )
            throw Error(r(528, ""));
          return s;
        }
        if (t && n !== null) throw Error(r(529, ""));
        return null;
      case "script":
        return (
          (t = l.async),
          (l = l.src),
          typeof l == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((t = Ca(l)),
              (l = Ke(a).hoistableScripts),
              (n = l.get(t)),
              n ||
                ((n = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                l.set(t, n)),
              n)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(r(444, e));
    }
  }
  function Oa(e) {
    return 'href="' + kt(e) + '"';
  }
  function Nu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function ih(e) {
    return E({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function Wg(e, t, l, n) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]")
      ? (n.loading = 1)
      : ((t = e.createElement("link")),
        (n.preload = t),
        t.addEventListener("load", function () {
          return (n.loading |= 1);
        }),
        t.addEventListener("error", function () {
          return (n.loading |= 2);
        }),
        pt(t, "link", l),
        de(t),
        e.head.appendChild(t));
  }
  function Ca(e) {
    return '[src="' + kt(e) + '"]';
  }
  function Du(e) {
    return "script[async]" + e;
  }
  function ch(e, t, l) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var n = e.querySelector('style[data-href~="' + kt(l.href) + '"]');
          if (n) return ((t.instance = n), de(n), n);
          var a = E({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (n = (e.ownerDocument || e).createElement("style")),
            de(n),
            pt(n, "style", a),
            uc(n, l.precedence, e),
            (t.instance = n)
          );
        case "stylesheet":
          a = Oa(l.href);
          var i = e.querySelector(Nu(a));
          if (i) return ((t.state.loading |= 4), (t.instance = i), de(i), i);
          ((n = ih(l)),
            (a = ll.get(a)) && Go(n, a),
            (i = (e.ownerDocument || e).createElement("link")),
            de(i));
          var s = i;
          return (
            (s._p = new Promise(function (h, v) {
              ((s.onload = h), (s.onerror = v));
            })),
            pt(i, "link", n),
            (t.state.loading |= 4),
            uc(i, l.precedence, e),
            (t.instance = i)
          );
        case "script":
          return (
            (i = Ca(l.src)),
            (a = e.querySelector(Du(i)))
              ? ((t.instance = a), de(a), a)
              : ((n = l),
                (a = ll.get(i)) && ((n = E({}, l)), Xo(n, a)),
                (e = e.ownerDocument || e),
                (a = e.createElement("script")),
                de(a),
                pt(a, "link", n),
                e.head.appendChild(a),
                (t.instance = a))
          );
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((n = t.instance), (t.state.loading |= 4), uc(n, l.precedence, e));
    return t.instance;
  }
  function uc(e, t, l) {
    for (
      var n = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        a = n.length ? n[n.length - 1] : null,
        i = a,
        s = 0;
      s < n.length;
      s++
    ) {
      var h = n[s];
      if (h.dataset.precedence === t) i = h;
      else if (i !== a) break;
    }
    i
      ? i.parentNode.insertBefore(e, i.nextSibling)
      : ((t = l.nodeType === 9 ? l.head : l), t.insertBefore(e, t.firstChild));
  }
  function Go(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function Xo(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var ic = null;
  function rh(e, t, l) {
    if (ic === null) {
      var n = new Map(),
        a = (ic = new Map());
      a.set(l, n);
    } else ((a = ic), (n = a.get(l)), n || ((n = new Map()), a.set(l, n)));
    if (n.has(e)) return n;
    for (
      n.set(e, null), l = l.getElementsByTagName(e), a = 0;
      a < l.length;
      a++
    ) {
      var i = l[a];
      if (
        !(
          i[I] ||
          i[et] ||
          (e === "link" && i.getAttribute("rel") === "stylesheet")
        ) &&
        i.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var s = i.getAttribute(t) || "";
        s = e + s;
        var h = n.get(s);
        h ? h.push(i) : n.set(s, [i]);
      }
    }
    return n;
  }
  function oh(e, t, l) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        l,
        t === "title" ? e.querySelector("head > title") : null,
      ));
  }
  function Ig(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof t.precedence != "string" ||
          typeof t.href != "string" ||
          t.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof t.rel != "string" ||
          typeof t.href != "string" ||
          t.href === "" ||
          t.onLoad ||
          t.onError
        )
          break;
        return t.rel === "stylesheet"
          ? ((e = t.disabled), typeof t.precedence == "string" && e == null)
          : !0;
      case "script":
        if (
          t.async &&
          typeof t.async != "function" &&
          typeof t.async != "symbol" &&
          !t.onLoad &&
          !t.onError &&
          t.src &&
          typeof t.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function fh(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Pg(e, t, l, n) {
    if (
      l.type === "stylesheet" &&
      (typeof n.media != "string" || matchMedia(n.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var a = Oa(n.href),
          i = t.querySelector(Nu(a));
        if (i) {
          ((t = i._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = cc.bind(e)), t.then(e, e)),
            (l.state.loading |= 4),
            (l.instance = i),
            de(i));
          return;
        }
        ((i = t.ownerDocument || t),
          (n = ih(n)),
          (a = ll.get(a)) && Go(n, a),
          (i = i.createElement("link")),
          de(i));
        var s = i;
        ((s._p = new Promise(function (h, v) {
          ((s.onload = h), (s.onerror = v));
        })),
          pt(i, "link", n),
          (l.instance = i));
      }
      (e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(l, t),
        (t = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (e.count++,
          (l = cc.bind(e)),
          t.addEventListener("load", l),
          t.addEventListener("error", l)));
    }
  }
  var Qo = 0;
  function e0(e, t) {
    return (
      e.stylesheets && e.count === 0 && oc(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (l) {
            var n = setTimeout(function () {
              if ((e.stylesheets && oc(e, e.stylesheets), e.unsuspend)) {
                var i = e.unsuspend;
                ((e.unsuspend = null), i());
              }
            }, 6e4 + t);
            0 < e.imgBytes && Qo === 0 && (Qo = 62500 * wg());
            var a = setTimeout(
              function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && oc(e, e.stylesheets), e.unsuspend))
                ) {
                  var i = e.unsuspend;
                  ((e.unsuspend = null), i());
                }
              },
              (e.imgBytes > Qo ? 50 : 800) + t,
            );
            return (
              (e.unsuspend = l),
              function () {
                ((e.unsuspend = null), clearTimeout(n), clearTimeout(a));
              }
            );
          }
        : null
    );
  }
  function cc() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) oc(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        ((this.unsuspend = null), e());
      }
    }
  }
  var rc = null;
  function oc(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (rc = new Map()),
        t.forEach(t0, e),
        (rc = null),
        cc.call(e)));
  }
  function t0(e, t) {
    if (!(t.state.loading & 4)) {
      var l = rc.get(e);
      if (l) var n = l.get(null);
      else {
        ((l = new Map()), rc.set(e, l));
        for (
          var a = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            i = 0;
          i < a.length;
          i++
        ) {
          var s = a[i];
          (s.nodeName === "LINK" || s.getAttribute("media") !== "not all") &&
            (l.set(s.dataset.precedence, s), (n = s));
        }
        n && l.set(null, n);
      }
      ((a = t.instance),
        (s = a.getAttribute("data-precedence")),
        (i = l.get(s) || n),
        i === n && l.set(null, a),
        l.set(s, a),
        this.count++,
        (n = cc.bind(this)),
        a.addEventListener("load", n),
        a.addEventListener("error", n),
        i
          ? i.parentNode.insertBefore(a, i.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(a, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var Mu = {
    $$typeof: Z,
    Provider: null,
    Consumer: null,
    _currentValue: te,
    _currentValue2: te,
    _threadCount: 0,
  };
  function l0(e, t, l, n, a, i, s, h, v) {
    ((this.tag = 1),
      (this.containerInfo = e),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = Ya(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Ya(0)),
      (this.hiddenUpdates = Ya(null)),
      (this.identifierPrefix = n),
      (this.onUncaughtError = a),
      (this.onCaughtError = i),
      (this.onRecoverableError = s),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = v),
      (this.incompleteTransitions = new Map()));
  }
  function sh(e, t, l, n, a, i, s, h, v, x, w, j) {
    return (
      (e = new l0(e, t, l, s, v, x, w, j, h)),
      (t = 1),
      i === !0 && (t |= 24),
      (i = Ht(3, null, null, t)),
      (e.current = i),
      (i.stateNode = e),
      (t = Er()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (i.memoizedState = { element: n, isDehydrated: l, cache: t }),
      Rr(i),
      e
    );
  }
  function dh(e) {
    return e ? ((e = ua), e) : ua;
  }
  function mh(e, t, l, n, a, i) {
    ((a = dh(a)),
      n.context === null ? (n.context = a) : (n.pendingContext = a),
      (n = un(t)),
      (n.payload = { element: l }),
      (i = i === void 0 ? null : i),
      i !== null && (n.callback = i),
      (l = cn(e, n, t)),
      l !== null && (Dt(l, e, t), ou(l, e, t)));
  }
  function hh(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Vo(e, t) {
    (hh(e, t), (e = e.alternate) && hh(e, t));
  }
  function ph(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Dn(e, 67108864);
      (t !== null && Dt(t, e, 67108864), Vo(e, 67108864));
    }
  }
  function yh(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Gt();
      t = At(t);
      var l = Dn(e, t);
      (l !== null && Dt(l, e, t), Vo(e, t));
    }
  }
  var fc = !0;
  function n0(e, t, l, n) {
    var a = U.T;
    U.T = null;
    var i = Q.p;
    try {
      ((Q.p = 2), Zo(e, t, l, n));
    } finally {
      ((Q.p = i), (U.T = a));
    }
  }
  function a0(e, t, l, n) {
    var a = U.T;
    U.T = null;
    var i = Q.p;
    try {
      ((Q.p = 8), Zo(e, t, l, n));
    } finally {
      ((Q.p = i), (U.T = a));
    }
  }
  function Zo(e, t, l, n) {
    if (fc) {
      var a = Ko(n);
      if (a === null) (Mo(e, t, n, sc, l), vh(e, n));
      else if (i0(a, e, t, l, n)) n.stopPropagation();
      else if ((vh(e, n), t & 4 && -1 < u0.indexOf(e))) {
        for (; a !== null; ) {
          var i = F(a);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (((i = i.stateNode), i.current.memoizedState.isDehydrated)) {
                  var s = wt(i.pendingLanes);
                  if (s !== 0) {
                    var h = i;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; s; ) {
                      var v = 1 << (31 - Pe(s));
                      ((h.entanglements[1] |= v), (s &= ~v));
                    }
                    (bl(i), (xe & 6) === 0 && ((Ji = ft() + 500), Ru(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((h = Dn(i, 2)), h !== null && Dt(h, i, 2), Fi(), Vo(i, 2));
            }
          if (((i = Ko(n)), i === null && Mo(e, t, n, sc, l), i === a)) break;
          a = i;
        }
        a !== null && n.stopPropagation();
      } else Mo(e, t, n, null, l);
    }
  }
  function Ko(e) {
    return ((e = Jc(e)), Jo(e));
  }
  var sc = null;
  function Jo(e) {
    if (((sc = null), (e = Y(e)), e !== null)) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (((e = m(t)), e !== null)) return e;
          e = null;
        } else if (l === 31) {
          if (((e = y(t)), e !== null)) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((sc = e), null);
  }
  function gh(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Rn()) {
          case Rl:
            return 2;
          case Ut:
            return 8;
          case Wl:
          case Pu:
            return 32;
          case Ha:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var ko = !1,
    vn = null,
    bn = null,
    Sn = null,
    zu = new Map(),
    Uu = new Map(),
    En = [],
    u0 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function vh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        vn = null;
        break;
      case "dragenter":
      case "dragleave":
        bn = null;
        break;
      case "mouseover":
      case "mouseout":
        Sn = null;
        break;
      case "pointerover":
      case "pointerout":
        zu.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Uu.delete(t.pointerId);
    }
  }
  function wu(e, t, l, n, a, i) {
    return e === null || e.nativeEvent !== i
      ? ((e = {
          blockedOn: t,
          domEventName: l,
          eventSystemFlags: n,
          nativeEvent: i,
          targetContainers: [a],
        }),
        t !== null && ((t = F(t)), t !== null && ph(t)),
        e)
      : ((e.eventSystemFlags |= n),
        (t = e.targetContainers),
        a !== null && t.indexOf(a) === -1 && t.push(a),
        e);
  }
  function i0(e, t, l, n, a) {
    switch (t) {
      case "focusin":
        return ((vn = wu(vn, e, t, l, n, a)), !0);
      case "dragenter":
        return ((bn = wu(bn, e, t, l, n, a)), !0);
      case "mouseover":
        return ((Sn = wu(Sn, e, t, l, n, a)), !0);
      case "pointerover":
        var i = a.pointerId;
        return (zu.set(i, wu(zu.get(i) || null, e, t, l, n, a)), !0);
      case "gotpointercapture":
        return (
          (i = a.pointerId),
          Uu.set(i, wu(Uu.get(i) || null, e, t, l, n, a)),
          !0
        );
    }
    return !1;
  }
  function bh(e) {
    var t = Y(e.target);
    if (t !== null) {
      var l = d(t);
      if (l !== null) {
        if (((t = l.tag), t === 13)) {
          if (((t = m(l)), t !== null)) {
            ((e.blockedOn = t),
              Za(e.priority, function () {
                yh(l);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = y(l)), t !== null)) {
            ((e.blockedOn = t),
              Za(e.priority, function () {
                yh(l);
              }));
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function dc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Ko(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var n = new l.constructor(l.type, l);
        ((Kc = n), l.target.dispatchEvent(n), (Kc = null));
      } else return ((t = F(l)), t !== null && ph(t), (e.blockedOn = l), !1);
      t.shift();
    }
    return !0;
  }
  function Sh(e, t, l) {
    dc(e) && l.delete(t);
  }
  function c0() {
    ((ko = !1),
      vn !== null && dc(vn) && (vn = null),
      bn !== null && dc(bn) && (bn = null),
      Sn !== null && dc(Sn) && (Sn = null),
      zu.forEach(Sh),
      Uu.forEach(Sh));
  }
  function mc(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      ko ||
        ((ko = !0),
        u.unstable_scheduleCallback(u.unstable_NormalPriority, c0)));
  }
  var hc = null;
  function Eh(e) {
    hc !== e &&
      ((hc = e),
      u.unstable_scheduleCallback(u.unstable_NormalPriority, function () {
        hc === e && (hc = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t],
            n = e[t + 1],
            a = e[t + 2];
          if (typeof n != "function") {
            if (Jo(n || l) === null) continue;
            break;
          }
          var i = F(l);
          i !== null &&
            (e.splice(t, 3),
            (t -= 3),
            Zr(i, { pending: !0, data: a, method: l.method, action: n }, n, a));
        }
      }));
  }
  function Na(e) {
    function t(v) {
      return mc(v, e);
    }
    (vn !== null && mc(vn, e),
      bn !== null && mc(bn, e),
      Sn !== null && mc(Sn, e),
      zu.forEach(t),
      Uu.forEach(t));
    for (var l = 0; l < En.length; l++) {
      var n = En[l];
      n.blockedOn === e && (n.blockedOn = null);
    }
    for (; 0 < En.length && ((l = En[0]), l.blockedOn === null); )
      (bh(l), l.blockedOn === null && En.shift());
    if (((l = (e.ownerDocument || e).$$reactFormReplay), l != null))
      for (n = 0; n < l.length; n += 3) {
        var a = l[n],
          i = l[n + 1],
          s = a[Ge] || null;
        if (typeof i == "function") s || Eh(l);
        else if (s) {
          var h = null;
          if (i && i.hasAttribute("formAction")) {
            if (((a = i), (s = i[Ge] || null))) h = s.formAction;
            else if (Jo(a) !== null) continue;
          } else h = s.action;
          (typeof h == "function" ? (l[n + 1] = h) : (l.splice(n, 3), (n -= 3)),
            Eh(l));
        }
      }
  }
  function Th() {
    function e(i) {
      i.canIntercept &&
        i.info === "react-transition" &&
        i.intercept({
          handler: function () {
            return new Promise(function (s) {
              return (a = s);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function t() {
      (a !== null && (a(), (a = null)), n || setTimeout(l, 20));
    }
    function l() {
      if (!n && !navigation.transition) {
        var i = navigation.currentEntry;
        i &&
          i.url != null &&
          navigation.navigate(i.url, {
            state: i.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var n = !1,
        a = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(l, 100),
        function () {
          ((n = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            a !== null && (a(), (a = null)));
        }
      );
    }
  }
  function Fo(e) {
    this._internalRoot = e;
  }
  ((pc.prototype.render = Fo.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(r(409));
      var l = t.current,
        n = Gt();
      mh(l, n, e, t, null, null);
    }),
    (pc.prototype.unmount = Fo.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (mh(e.current, 2, null, e, null, null), Fi(), (t[Nl] = null));
        }
      }));
  function pc(e) {
    this._internalRoot = e;
  }
  pc.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = Va();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < En.length && t !== 0 && t < En[l].priority; l++);
      (En.splice(l, 0, e), l === 0 && bh(e));
    }
  };
  var Ah = c.version;
  if (Ah !== "19.2.4") throw Error(r(527, Ah, "19.2.4"));
  Q.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(r(188))
        : ((e = Object.keys(e).join(",")), Error(r(268, e)));
    return (
      (e = p(t)),
      (e = e !== null ? S(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var r0 = {
    bundleType: 0,
    version: "19.2.4",
    rendererPackageName: "react-dom",
    currentDispatcherRef: U,
    reconcilerVersion: "19.2.4",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var yc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!yc.isDisabled && yc.supportsFiber)
      try {
        ((hl = yc.inject(r0)), (ct = yc));
      } catch {}
  }
  return (
    (Hu.createRoot = function (e, t) {
      if (!f(e)) throw Error(r(299));
      var l = !1,
        n = "",
        a = Dd,
        i = Md,
        s = zd;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (l = !0),
          t.identifierPrefix !== void 0 && (n = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (a = t.onUncaughtError),
          t.onCaughtError !== void 0 && (i = t.onCaughtError),
          t.onRecoverableError !== void 0 && (s = t.onRecoverableError)),
        (t = sh(e, 1, !1, null, null, l, n, null, a, i, s, Th)),
        (e[Nl] = t.current),
        Do(e),
        new Fo(t)
      );
    }),
    (Hu.hydrateRoot = function (e, t, l) {
      if (!f(e)) throw Error(r(299));
      var n = !1,
        a = "",
        i = Dd,
        s = Md,
        h = zd,
        v = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (n = !0),
          l.identifierPrefix !== void 0 && (a = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (i = l.onUncaughtError),
          l.onCaughtError !== void 0 && (s = l.onCaughtError),
          l.onRecoverableError !== void 0 && (h = l.onRecoverableError),
          l.formState !== void 0 && (v = l.formState)),
        (t = sh(e, 1, !0, t, l ?? null, n, a, v, i, s, h, Th)),
        (t.context = dh(null)),
        (l = t.current),
        (n = Gt()),
        (n = At(n)),
        (a = un(n)),
        (a.callback = null),
        cn(l, a, n),
        (l = n),
        (t.current.lanes = l),
        Il(t, l),
        bl(t),
        (e[Nl] = t.current),
        Do(e),
        new pc(t)
      );
    }),
    (Hu.version = "19.2.4"),
    Hu
  );
}
var Uh;
function v0() {
  if (Uh) return Io.exports;
  Uh = 1;
  function u() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (c) {
        console.error(c);
      }
  }
  return (u(), (Io.exports = g0()), Io.exports);
}
var b0 = v0();
var wh = "popstate";
function Lh(u) {
  return (
    typeof u == "object" &&
    u != null &&
    "pathname" in u &&
    "search" in u &&
    "hash" in u &&
    "state" in u &&
    "key" in u
  );
}
function S0(u = {}) {
  function c(r, f) {
    let d = f.state?.masked,
      { pathname: m, search: y, hash: g } = d || r.location;
    return yf(
      "",
      { pathname: m, search: y, hash: g },
      (f.state && f.state.usr) || null,
      (f.state && f.state.key) || "default",
      d
        ? {
            pathname: r.location.pathname,
            search: r.location.search,
            hash: r.location.hash,
          }
        : void 0,
    );
  }
  function o(r, f) {
    return typeof f == "string" ? f : Vu(f);
  }
  return T0(c, o, null, u);
}
function Qe(u, c) {
  if (u === !1 || u === null || typeof u > "u") throw new Error(c);
}
function al(u, c) {
  if (!u) {
    typeof console < "u" && console.warn(c);
    try {
      throw new Error(c);
    } catch {}
  }
}
function E0() {
  return Math.random().toString(36).substring(2, 10);
}
function Hh(u, c) {
  return {
    usr: u.state,
    key: u.key,
    idx: c,
    masked: u.unstable_mask
      ? { pathname: u.pathname, search: u.search, hash: u.hash }
      : void 0,
  };
}
function yf(u, c, o = null, r, f) {
  return {
    pathname: typeof u == "string" ? u : u.pathname,
    search: "",
    hash: "",
    ...(typeof c == "string" ? Ma(c) : c),
    state: o,
    key: (c && c.key) || r || E0(),
    unstable_mask: f,
  };
}
function Vu({ pathname: u = "/", search: c = "", hash: o = "" }) {
  return (
    c && c !== "?" && (u += c.charAt(0) === "?" ? c : "?" + c),
    o && o !== "#" && (u += o.charAt(0) === "#" ? o : "#" + o),
    u
  );
}
function Ma(u) {
  let c = {};
  if (u) {
    let o = u.indexOf("#");
    o >= 0 && ((c.hash = u.substring(o)), (u = u.substring(0, o)));
    let r = u.indexOf("?");
    (r >= 0 && ((c.search = u.substring(r)), (u = u.substring(0, r))),
      u && (c.pathname = u));
  }
  return c;
}
function T0(u, c, o, r = {}) {
  let { window: f = document.defaultView, v5Compat: d = !1 } = r,
    m = f.history,
    y = "POP",
    g = null,
    p = S();
  p == null && ((p = 0), m.replaceState({ ...m.state, idx: p }, ""));
  function S() {
    return (m.state || { idx: null }).idx;
  }
  function E() {
    y = "POP";
    let N = S(),
      K = N == null ? null : N - p;
    ((p = N), g && g({ action: y, location: B.location, delta: K }));
  }
  function q(N, K) {
    y = "PUSH";
    let le = Lh(N) ? N : yf(B.location, N, K);
    p = S() + 1;
    let Z = Hh(le, p),
      ee = B.createHref(le.unstable_mask || le);
    try {
      m.pushState(Z, "", ee);
    } catch (ce) {
      if (ce instanceof DOMException && ce.name === "DataCloneError") throw ce;
      f.location.assign(ee);
    }
    d && g && g({ action: y, location: B.location, delta: 1 });
  }
  function V(N, K) {
    y = "REPLACE";
    let le = Lh(N) ? N : yf(B.location, N, K);
    p = S();
    let Z = Hh(le, p),
      ee = B.createHref(le.unstable_mask || le);
    (m.replaceState(Z, "", ee),
      d && g && g({ action: y, location: B.location, delta: 0 }));
  }
  function O(N) {
    return A0(N);
  }
  let B = {
    get action() {
      return y;
    },
    get location() {
      return u(f, m);
    },
    listen(N) {
      if (g) throw new Error("A history only accepts one active listener");
      return (
        f.addEventListener(wh, E),
        (g = N),
        () => {
          (f.removeEventListener(wh, E), (g = null));
        }
      );
    },
    createHref(N) {
      return c(f, N);
    },
    createURL: O,
    encodeLocation(N) {
      let K = O(N);
      return { pathname: K.pathname, search: K.search, hash: K.hash };
    },
    push: q,
    replace: V,
    go(N) {
      return m.go(N);
    },
  };
  return B;
}
function A0(u, c = !1) {
  let o = "http://localhost";
  (typeof window < "u" &&
    (o =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    Qe(o, "No window.location.(origin|href) available to create URL"));
  let r = typeof u == "string" ? u : Vu(u);
  return (
    (r = r.replace(/ $/, "%20")),
    !c && r.startsWith("//") && (r = o + r),
    new URL(r, o)
  );
}
function dp(u, c, o = "/") {
  return _0(u, c, o, !1);
}
function _0(u, c, o, r) {
  let f = typeof c == "string" ? Ma(c) : c,
    d = kl(f.pathname || "/", o);
  if (d == null) return null;
  let m = mp(u);
  R0(m);
  let y = null;
  for (let g = 0; y == null && g < m.length; ++g) {
    let p = H0(d);
    y = w0(m[g], p, r);
  }
  return y;
}
function mp(u, c = [], o = [], r = "", f = !1) {
  let d = (m, y, g = f, p) => {
    let S = {
      relativePath: p === void 0 ? m.path || "" : p,
      caseSensitive: m.caseSensitive === !0,
      childrenIndex: y,
      route: m,
    };
    if (S.relativePath.startsWith("/")) {
      if (!S.relativePath.startsWith(r) && g) return;
      (Qe(
        S.relativePath.startsWith(r),
        `Absolute route path "${S.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (S.relativePath = S.relativePath.slice(r.length)));
    }
    let E = El([r, S.relativePath]),
      q = o.concat(S);
    (m.children &&
      m.children.length > 0 &&
      (Qe(
        m.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${E}".`,
      ),
      mp(m.children, c, q, E, g)),
      !(m.path == null && !m.index) &&
        c.push({ path: E, score: z0(E, m.index), routesMeta: q }));
  };
  return (
    u.forEach((m, y) => {
      if (m.path === "" || !m.path?.includes("?")) d(m, y);
      else for (let g of hp(m.path)) d(m, y, !0, g);
    }),
    c
  );
}
function hp(u) {
  let c = u.split("/");
  if (c.length === 0) return [];
  let [o, ...r] = c,
    f = o.endsWith("?"),
    d = o.replace(/\?$/, "");
  if (r.length === 0) return f ? [d, ""] : [d];
  let m = hp(r.join("/")),
    y = [];
  return (
    y.push(...m.map((g) => (g === "" ? d : [d, g].join("/")))),
    f && y.push(...m),
    y.map((g) => (u.startsWith("/") && g === "" ? "/" : g))
  );
}
function R0(u) {
  u.sort((c, o) =>
    c.score !== o.score
      ? o.score - c.score
      : U0(
          c.routesMeta.map((r) => r.childrenIndex),
          o.routesMeta.map((r) => r.childrenIndex),
        ),
  );
}
var x0 = /^:[\w-]+$/,
  O0 = 3,
  C0 = 2,
  N0 = 1,
  D0 = 10,
  M0 = -2,
  Bh = (u) => u === "*";
function z0(u, c) {
  let o = u.split("/"),
    r = o.length;
  return (
    o.some(Bh) && (r += M0),
    c && (r += C0),
    o
      .filter((f) => !Bh(f))
      .reduce((f, d) => f + (x0.test(d) ? O0 : d === "" ? N0 : D0), r)
  );
}
function U0(u, c) {
  return u.length === c.length && u.slice(0, -1).every((r, f) => r === c[f])
    ? u[u.length - 1] - c[c.length - 1]
    : 0;
}
function w0(u, c, o = !1) {
  let { routesMeta: r } = u,
    f = {},
    d = "/",
    m = [];
  for (let y = 0; y < r.length; ++y) {
    let g = r[y],
      p = y === r.length - 1,
      S = d === "/" ? c : c.slice(d.length) || "/",
      E = Nc(
        { path: g.relativePath, caseSensitive: g.caseSensitive, end: p },
        S,
      ),
      q = g.route;
    if (
      (!E &&
        p &&
        o &&
        !r[r.length - 1].route.index &&
        (E = Nc(
          { path: g.relativePath, caseSensitive: g.caseSensitive, end: !1 },
          S,
        )),
      !E)
    )
      return null;
    (Object.assign(f, E.params),
      m.push({
        params: f,
        pathname: El([d, E.pathname]),
        pathnameBase: Y0(El([d, E.pathnameBase])),
        route: q,
      }),
      E.pathnameBase !== "/" && (d = El([d, E.pathnameBase])));
  }
  return m;
}
function Nc(u, c) {
  typeof u == "string" && (u = { path: u, caseSensitive: !1, end: !0 });
  let [o, r] = L0(u.path, u.caseSensitive, u.end),
    f = c.match(o);
  if (!f) return null;
  let d = f[0],
    m = d.replace(/(.)\/+$/, "$1"),
    y = f.slice(1);
  return {
    params: r.reduce((p, { paramName: S, isOptional: E }, q) => {
      if (S === "*") {
        let O = y[q] || "";
        m = d.slice(0, d.length - O.length).replace(/(.)\/+$/, "$1");
      }
      const V = y[q];
      return (
        E && !V ? (p[S] = void 0) : (p[S] = (V || "").replace(/%2F/g, "/")),
        p
      );
    }, {}),
    pathname: d,
    pathnameBase: m,
    pattern: u,
  };
}
function L0(u, c = !1, o = !0) {
  al(
    u === "*" || !u.endsWith("*") || u.endsWith("/*"),
    `Route path "${u}" will be treated as if it were "${u.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${u.replace(/\*$/, "/*")}".`,
  );
  let r = [],
    f =
      "^" +
      u
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(/\/:([\w-]+)(\?)?/g, (m, y, g, p, S) => {
          if ((r.push({ paramName: y, isOptional: g != null }), g)) {
            let E = S.charAt(p + m.length);
            return E && E !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
          }
          return "/([^\\/]+)";
        })
        .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return (
    u.endsWith("*")
      ? (r.push({ paramName: "*" }),
        (f += u === "*" || u === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : o
        ? (f += "\\/*$")
        : u !== "" && u !== "/" && (f += "(?:(?=\\/|$))"),
    [new RegExp(f, c ? void 0 : "i"), r]
  );
}
function H0(u) {
  try {
    return u
      .split("/")
      .map((c) => decodeURIComponent(c).replace(/\//g, "%2F"))
      .join("/");
  } catch (c) {
    return (
      al(
        !1,
        `The URL path "${u}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${c}).`,
      ),
      u
    );
  }
}
function kl(u, c) {
  if (c === "/") return u;
  if (!u.toLowerCase().startsWith(c.toLowerCase())) return null;
  let o = c.endsWith("/") ? c.length - 1 : c.length,
    r = u.charAt(o);
  return r && r !== "/" ? null : u.slice(o) || "/";
}
var B0 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function j0(u, c = "/") {
  let {
      pathname: o,
      search: r = "",
      hash: f = "",
    } = typeof u == "string" ? Ma(u) : u,
    d;
  return (
    o
      ? ((o = o.replace(/\/\/+/g, "/")),
        o.startsWith("/") ? (d = jh(o.substring(1), "/")) : (d = jh(o, c)))
      : (d = c),
    { pathname: d, search: G0(r), hash: X0(f) }
  );
}
function jh(u, c) {
  let o = c.replace(/\/+$/, "").split("/");
  return (
    u.split("/").forEach((f) => {
      f === ".." ? o.length > 1 && o.pop() : f !== "." && o.push(f);
    }),
    o.length > 1 ? o.join("/") : "/"
  );
}
function lf(u, c, o, r) {
  return `Cannot include a '${u}' character in a manually specified \`to.${c}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${o}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function q0(u) {
  return u.filter(
    (c, o) => o === 0 || (c.route.path && c.route.path.length > 0),
  );
}
function xf(u) {
  let c = q0(u);
  return c.map((o, r) => (r === c.length - 1 ? o.pathname : o.pathnameBase));
}
function Mc(u, c, o, r = !1) {
  let f;
  typeof u == "string"
    ? (f = Ma(u))
    : ((f = { ...u }),
      Qe(
        !f.pathname || !f.pathname.includes("?"),
        lf("?", "pathname", "search", f),
      ),
      Qe(
        !f.pathname || !f.pathname.includes("#"),
        lf("#", "pathname", "hash", f),
      ),
      Qe(!f.search || !f.search.includes("#"), lf("#", "search", "hash", f)));
  let d = u === "" || f.pathname === "",
    m = d ? "/" : f.pathname,
    y;
  if (m == null) y = o;
  else {
    let E = c.length - 1;
    if (!r && m.startsWith("..")) {
      let q = m.split("/");
      for (; q[0] === ".."; ) (q.shift(), (E -= 1));
      f.pathname = q.join("/");
    }
    y = E >= 0 ? c[E] : "/";
  }
  let g = j0(f, y),
    p = m && m !== "/" && m.endsWith("/"),
    S = (d || m === ".") && o.endsWith("/");
  return (!g.pathname.endsWith("/") && (p || S) && (g.pathname += "/"), g);
}
var El = (u) => u.join("/").replace(/\/\/+/g, "/"),
  Y0 = (u) => u.replace(/\/+$/, "").replace(/^\/*/, "/"),
  G0 = (u) => (!u || u === "?" ? "" : u.startsWith("?") ? u : "?" + u),
  X0 = (u) => (!u || u === "#" ? "" : u.startsWith("#") ? u : "#" + u),
  Q0 = class {
    constructor(u, c, o, r = !1) {
      ((this.status = u),
        (this.statusText = c || ""),
        (this.internal = r),
        o instanceof Error
          ? ((this.data = o.toString()), (this.error = o))
          : (this.data = o));
    }
  };
function V0(u) {
  return (
    u != null &&
    typeof u.status == "number" &&
    typeof u.statusText == "string" &&
    typeof u.internal == "boolean" &&
    "data" in u
  );
}
function Z0(u) {
  return (
    u
      .map((c) => c.route.path)
      .filter(Boolean)
      .join("/")
      .replace(/\/\/*/g, "/") || "/"
  );
}
var pp =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
function yp(u, c) {
  let o = u;
  if (typeof o != "string" || !B0.test(o))
    return { absoluteURL: void 0, isExternal: !1, to: o };
  let r = o,
    f = !1;
  if (pp)
    try {
      let d = new URL(window.location.href),
        m = o.startsWith("//") ? new URL(d.protocol + o) : new URL(o),
        y = kl(m.pathname, c);
      m.origin === d.origin && y != null
        ? (o = y + m.search + m.hash)
        : (f = !0);
    } catch {
      al(
        !1,
        `<Link to="${o}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
      );
    }
  return { absoluteURL: r, isExternal: f, to: o };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var gp = ["POST", "PUT", "PATCH", "DELETE"];
new Set(gp);
var K0 = ["GET", ...gp];
new Set(K0);
var za = D.createContext(null);
za.displayName = "DataRouter";
var zc = D.createContext(null);
zc.displayName = "DataRouterState";
var J0 = D.createContext(!1),
  vp = D.createContext({ isTransitioning: !1 });
vp.displayName = "ViewTransition";
var k0 = D.createContext(new Map());
k0.displayName = "Fetchers";
var F0 = D.createContext(null);
F0.displayName = "Await";
var Qt = D.createContext(null);
Qt.displayName = "Navigation";
var Zu = D.createContext(null);
Zu.displayName = "Location";
var dl = D.createContext({ outlet: null, matches: [], isDataRoute: !1 });
dl.displayName = "Route";
var Of = D.createContext(null);
Of.displayName = "RouteError";
var bp = "REACT_ROUTER_ERROR",
  $0 = "REDIRECT",
  W0 = "ROUTE_ERROR_RESPONSE";
function I0(u) {
  if (u.startsWith(`${bp}:${$0}:{`))
    try {
      let c = JSON.parse(u.slice(28));
      if (
        typeof c == "object" &&
        c &&
        typeof c.status == "number" &&
        typeof c.statusText == "string" &&
        typeof c.location == "string" &&
        typeof c.reloadDocument == "boolean" &&
        typeof c.replace == "boolean"
      )
        return c;
    } catch {}
}
function P0(u) {
  if (u.startsWith(`${bp}:${W0}:{`))
    try {
      let c = JSON.parse(u.slice(40));
      if (
        typeof c == "object" &&
        c &&
        typeof c.status == "number" &&
        typeof c.statusText == "string"
      )
        return new Q0(c.status, c.statusText, c.data);
    } catch {}
}
function ev(u, { relative: c } = {}) {
  Qe(
    Ua(),
    "useHref() may be used only in the context of a <Router> component.",
  );
  let { basename: o, navigator: r } = D.useContext(Qt),
    { hash: f, pathname: d, search: m } = Ku(u, { relative: c }),
    y = d;
  return (
    o !== "/" && (y = d === "/" ? o : El([o, d])),
    r.createHref({ pathname: y, search: m, hash: f })
  );
}
function Ua() {
  return D.useContext(Zu) != null;
}
function il() {
  return (
    Qe(
      Ua(),
      "useLocation() may be used only in the context of a <Router> component.",
    ),
    D.useContext(Zu).location
  );
}
var Sp =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Ep(u) {
  D.useContext(Qt).static || D.useLayoutEffect(u);
}
function Cf() {
  let { isDataRoute: u } = D.useContext(dl);
  return u ? hv() : tv();
}
function tv() {
  Qe(
    Ua(),
    "useNavigate() may be used only in the context of a <Router> component.",
  );
  let u = D.useContext(za),
    { basename: c, navigator: o } = D.useContext(Qt),
    { matches: r } = D.useContext(dl),
    { pathname: f } = il(),
    d = JSON.stringify(xf(r)),
    m = D.useRef(!1);
  return (
    Ep(() => {
      m.current = !0;
    }),
    D.useCallback(
      (g, p = {}) => {
        if ((al(m.current, Sp), !m.current)) return;
        if (typeof g == "number") {
          o.go(g);
          return;
        }
        let S = Mc(g, JSON.parse(d), f, p.relative === "path");
        (u == null &&
          c !== "/" &&
          (S.pathname = S.pathname === "/" ? c : El([c, S.pathname])),
          (p.replace ? o.replace : o.push)(S, p.state, p));
      },
      [c, o, d, f, u],
    )
  );
}
D.createContext(null);
function lv() {
  let { matches: u } = D.useContext(dl),
    c = u[u.length - 1];
  return c ? c.params : {};
}
function Ku(u, { relative: c } = {}) {
  let { matches: o } = D.useContext(dl),
    { pathname: r } = il(),
    f = JSON.stringify(xf(o));
  return D.useMemo(() => Mc(u, JSON.parse(f), r, c === "path"), [u, f, r, c]);
}
function nv(u, c) {
  return Tp(u, c);
}
function Tp(u, c, o) {
  Qe(
    Ua(),
    "useRoutes() may be used only in the context of a <Router> component.",
  );
  let { navigator: r } = D.useContext(Qt),
    { matches: f } = D.useContext(dl),
    d = f[f.length - 1],
    m = d ? d.params : {},
    y = d ? d.pathname : "/",
    g = d ? d.pathnameBase : "/",
    p = d && d.route;
  {
    let N = (p && p.path) || "";
    _p(
      y,
      !p || N.endsWith("*") || N.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${y}" (under <Route path="${N}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${N}"> to <Route path="${N === "/" ? "*" : `${N}/*`}">.`,
    );
  }
  let S = il(),
    E;
  if (c) {
    let N = typeof c == "string" ? Ma(c) : c;
    (Qe(
      g === "/" || N.pathname?.startsWith(g),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${g}" but pathname "${N.pathname}" was given in the \`location\` prop.`,
    ),
      (E = N));
  } else E = S;
  let q = E.pathname || "/",
    V = q;
  if (g !== "/") {
    let N = g.replace(/^\//, "").split("/");
    V = "/" + q.replace(/^\//, "").split("/").slice(N.length).join("/");
  }
  let O = dp(u, { pathname: V });
  (al(
    p || O != null,
    `No routes matched location "${E.pathname}${E.search}${E.hash}" `,
  ),
    al(
      O == null ||
        O[O.length - 1].route.element !== void 0 ||
        O[O.length - 1].route.Component !== void 0 ||
        O[O.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${E.pathname}${E.search}${E.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ));
  let B = rv(
    O &&
      O.map((N) =>
        Object.assign({}, N, {
          params: Object.assign({}, m, N.params),
          pathname: El([
            g,
            r.encodeLocation
              ? r.encodeLocation(
                  N.pathname
                    .replace(/%/g, "%25")
                    .replace(/\?/g, "%3F")
                    .replace(/#/g, "%23"),
                ).pathname
              : N.pathname,
          ]),
          pathnameBase:
            N.pathnameBase === "/"
              ? g
              : El([
                  g,
                  r.encodeLocation
                    ? r.encodeLocation(
                        N.pathnameBase
                          .replace(/%/g, "%25")
                          .replace(/\?/g, "%3F")
                          .replace(/#/g, "%23"),
                      ).pathname
                    : N.pathnameBase,
                ]),
        }),
      ),
    f,
    o,
  );
  return c && B
    ? D.createElement(
        Zu.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              unstable_mask: void 0,
              ...E,
            },
            navigationType: "POP",
          },
        },
        B,
      )
    : B;
}
function av() {
  let u = mv(),
    c = V0(u)
      ? `${u.status} ${u.statusText}`
      : u instanceof Error
        ? u.message
        : JSON.stringify(u),
    o = u instanceof Error ? u.stack : null,
    r = "rgba(200,200,200, 0.5)",
    f = { padding: "0.5rem", backgroundColor: r },
    d = { padding: "2px 4px", backgroundColor: r },
    m = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", u),
    (m = D.createElement(
      D.Fragment,
      null,
      D.createElement("p", null, "💿 Hey developer 👋"),
      D.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        D.createElement("code", { style: d }, "ErrorBoundary"),
        " or",
        " ",
        D.createElement("code", { style: d }, "errorElement"),
        " prop on your route.",
      ),
    )),
    D.createElement(
      D.Fragment,
      null,
      D.createElement("h2", null, "Unexpected Application Error!"),
      D.createElement("h3", { style: { fontStyle: "italic" } }, c),
      o ? D.createElement("pre", { style: f }, o) : null,
      m,
    )
  );
}
var uv = D.createElement(av, null),
  Ap = class extends D.Component {
    constructor(u) {
      (super(u),
        (this.state = {
          location: u.location,
          revalidation: u.revalidation,
          error: u.error,
        }));
    }
    static getDerivedStateFromError(u) {
      return { error: u };
    }
    static getDerivedStateFromProps(u, c) {
      return c.location !== u.location ||
        (c.revalidation !== "idle" && u.revalidation === "idle")
        ? { error: u.error, location: u.location, revalidation: u.revalidation }
        : {
            error: u.error !== void 0 ? u.error : c.error,
            location: c.location,
            revalidation: u.revalidation || c.revalidation,
          };
    }
    componentDidCatch(u, c) {
      this.props.onError
        ? this.props.onError(u, c)
        : console.error(
            "React Router caught the following error during render",
            u,
          );
    }
    render() {
      let u = this.state.error;
      if (
        this.context &&
        typeof u == "object" &&
        u &&
        "digest" in u &&
        typeof u.digest == "string"
      ) {
        const o = P0(u.digest);
        o && (u = o);
      }
      let c =
        u !== void 0
          ? D.createElement(
              dl.Provider,
              { value: this.props.routeContext },
              D.createElement(Of.Provider, {
                value: u,
                children: this.props.component,
              }),
            )
          : this.props.children;
      return this.context ? D.createElement(iv, { error: u }, c) : c;
    }
  };
Ap.contextType = J0;
var nf = new WeakMap();
function iv({ children: u, error: c }) {
  let { basename: o } = D.useContext(Qt);
  if (
    typeof c == "object" &&
    c &&
    "digest" in c &&
    typeof c.digest == "string"
  ) {
    let r = I0(c.digest);
    if (r) {
      let f = nf.get(c);
      if (f) throw f;
      let d = yp(r.location, o);
      if (pp && !nf.get(c))
        if (d.isExternal || r.reloadDocument)
          window.location.href = d.absoluteURL || d.to;
        else {
          const m = Promise.resolve().then(() =>
            window.__reactRouterDataRouter.navigate(d.to, {
              replace: r.replace,
            }),
          );
          throw (nf.set(c, m), m);
        }
      return D.createElement("meta", {
        httpEquiv: "refresh",
        content: `0;url=${d.absoluteURL || d.to}`,
      });
    }
  }
  return u;
}
function cv({ routeContext: u, match: c, children: o }) {
  let r = D.useContext(za);
  return (
    r &&
      r.static &&
      r.staticContext &&
      (c.route.errorElement || c.route.ErrorBoundary) &&
      (r.staticContext._deepestRenderedBoundaryId = c.route.id),
    D.createElement(dl.Provider, { value: u }, o)
  );
}
function rv(u, c = [], o) {
  let r = o?.state;
  if (u == null) {
    if (!r) return null;
    if (r.errors) u = r.matches;
    else if (c.length === 0 && !r.initialized && r.matches.length > 0)
      u = r.matches;
    else return null;
  }
  let f = u,
    d = r?.errors;
  if (d != null) {
    let S = f.findIndex((E) => E.route.id && d?.[E.route.id] !== void 0);
    (Qe(
      S >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(d).join(",")}`,
    ),
      (f = f.slice(0, Math.min(f.length, S + 1))));
  }
  let m = !1,
    y = -1;
  if (o && r) {
    m = r.renderFallback;
    for (let S = 0; S < f.length; S++) {
      let E = f[S];
      if (
        ((E.route.HydrateFallback || E.route.hydrateFallbackElement) && (y = S),
        E.route.id)
      ) {
        let { loaderData: q, errors: V } = r,
          O =
            E.route.loader &&
            !q.hasOwnProperty(E.route.id) &&
            (!V || V[E.route.id] === void 0);
        if (E.route.lazy || O) {
          (o.isStatic && (m = !0),
            y >= 0 ? (f = f.slice(0, y + 1)) : (f = [f[0]]));
          break;
        }
      }
    }
  }
  let g = o?.onError,
    p =
      r && g
        ? (S, E) => {
            g(S, {
              location: r.location,
              params: r.matches?.[0]?.params ?? {},
              unstable_pattern: Z0(r.matches),
              errorInfo: E,
            });
          }
        : void 0;
  return f.reduceRight((S, E, q) => {
    let V,
      O = !1,
      B = null,
      N = null;
    r &&
      ((V = d && E.route.id ? d[E.route.id] : void 0),
      (B = E.route.errorElement || uv),
      m &&
        (y < 0 && q === 0
          ? (_p(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (O = !0),
            (N = null))
          : y === q &&
            ((O = !0), (N = E.route.hydrateFallbackElement || null))));
    let K = c.concat(f.slice(0, q + 1)),
      le = () => {
        let Z;
        return (
          V
            ? (Z = B)
            : O
              ? (Z = N)
              : E.route.Component
                ? (Z = D.createElement(E.route.Component, null))
                : E.route.element
                  ? (Z = E.route.element)
                  : (Z = S),
          D.createElement(cv, {
            match: E,
            routeContext: { outlet: S, matches: K, isDataRoute: r != null },
            children: Z,
          })
        );
      };
    return r && (E.route.ErrorBoundary || E.route.errorElement || q === 0)
      ? D.createElement(Ap, {
          location: r.location,
          revalidation: r.revalidation,
          component: B,
          error: V,
          children: le(),
          routeContext: { outlet: null, matches: K, isDataRoute: !0 },
          onError: p,
        })
      : le();
  }, null);
}
function Nf(u) {
  return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function ov(u) {
  let c = D.useContext(za);
  return (Qe(c, Nf(u)), c);
}
function fv(u) {
  let c = D.useContext(zc);
  return (Qe(c, Nf(u)), c);
}
function sv(u) {
  let c = D.useContext(dl);
  return (Qe(c, Nf(u)), c);
}
function Df(u) {
  let c = sv(u),
    o = c.matches[c.matches.length - 1];
  return (
    Qe(
      o.route.id,
      `${u} can only be used on routes that contain a unique "id"`,
    ),
    o.route.id
  );
}
function dv() {
  return Df("useRouteId");
}
function mv() {
  let u = D.useContext(Of),
    c = fv("useRouteError"),
    o = Df("useRouteError");
  return u !== void 0 ? u : c.errors?.[o];
}
function hv() {
  let { router: u } = ov("useNavigate"),
    c = Df("useNavigate"),
    o = D.useRef(!1);
  return (
    Ep(() => {
      o.current = !0;
    }),
    D.useCallback(
      async (f, d = {}) => {
        (al(o.current, Sp),
          o.current &&
            (typeof f == "number"
              ? await u.navigate(f)
              : await u.navigate(f, { fromRouteId: c, ...d })));
      },
      [u, c],
    )
  );
}
var qh = {};
function _p(u, c, o) {
  !c && !qh[u] && ((qh[u] = !0), al(!1, o));
}
D.memo(pv);
function pv({ routes: u, future: c, state: o, isStatic: r, onError: f }) {
  return Tp(u, void 0, { state: o, isStatic: r, onError: f });
}
function yv({ to: u, replace: c, state: o, relative: r }) {
  Qe(
    Ua(),
    "<Navigate> may be used only in the context of a <Router> component.",
  );
  let { static: f } = D.useContext(Qt);
  al(
    !f,
    "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.",
  );
  let { matches: d } = D.useContext(dl),
    { pathname: m } = il(),
    y = Cf(),
    g = Mc(u, xf(d), m, r === "path"),
    p = JSON.stringify(g);
  return (
    D.useEffect(() => {
      y(JSON.parse(p), { replace: c, state: o, relative: r });
    }, [y, p, r, c, o]),
    null
  );
}
function Ec(u) {
  Qe(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.",
  );
}
function gv({
  basename: u = "/",
  children: c = null,
  location: o,
  navigationType: r = "POP",
  navigator: f,
  static: d = !1,
  unstable_useTransitions: m,
}) {
  Qe(
    !Ua(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.",
  );
  let y = u.replace(/^\/*/, "/"),
    g = D.useMemo(
      () => ({
        basename: y,
        navigator: f,
        static: d,
        unstable_useTransitions: m,
        future: {},
      }),
      [y, f, d, m],
    );
  typeof o == "string" && (o = Ma(o));
  let {
      pathname: p = "/",
      search: S = "",
      hash: E = "",
      state: q = null,
      key: V = "default",
      unstable_mask: O,
    } = o,
    B = D.useMemo(() => {
      let N = kl(p, y);
      return N == null
        ? null
        : {
            location: {
              pathname: N,
              search: S,
              hash: E,
              state: q,
              key: V,
              unstable_mask: O,
            },
            navigationType: r,
          };
    }, [y, p, S, E, q, V, r, O]);
  return (
    al(
      B != null,
      `<Router basename="${y}"> is not able to match the URL "${p}${S}${E}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    B == null
      ? null
      : D.createElement(
          Qt.Provider,
          { value: g },
          D.createElement(Zu.Provider, { children: c, value: B }),
        )
  );
}
function vv({ children: u, location: c }) {
  return nv(gf(u), c);
}
function gf(u, c = []) {
  let o = [];
  return (
    D.Children.forEach(u, (r, f) => {
      if (!D.isValidElement(r)) return;
      let d = [...c, f];
      if (r.type === D.Fragment) {
        o.push.apply(o, gf(r.props.children, d));
        return;
      }
      (Qe(
        r.type === Ec,
        `[${typeof r.type == "string" ? r.type : r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`,
      ),
        Qe(
          !r.props.index || !r.props.children,
          "An index route cannot have child routes.",
        ));
      let m = {
        id: r.props.id || d.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        middleware: r.props.middleware,
        loader: r.props.loader,
        action: r.props.action,
        hydrateFallbackElement: r.props.hydrateFallbackElement,
        HydrateFallback: r.props.HydrateFallback,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.hasErrorBoundary === !0 ||
          r.props.ErrorBoundary != null ||
          r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      (r.props.children && (m.children = gf(r.props.children, d)), o.push(m));
    }),
    o
  );
}
var Tc = "get",
  Ac = "application/x-www-form-urlencoded";
function Uc(u) {
  return typeof HTMLElement < "u" && u instanceof HTMLElement;
}
function bv(u) {
  return Uc(u) && u.tagName.toLowerCase() === "button";
}
function Sv(u) {
  return Uc(u) && u.tagName.toLowerCase() === "form";
}
function Ev(u) {
  return Uc(u) && u.tagName.toLowerCase() === "input";
}
function Tv(u) {
  return !!(u.metaKey || u.altKey || u.ctrlKey || u.shiftKey);
}
function Av(u, c) {
  return u.button === 0 && (!c || c === "_self") && !Tv(u);
}
function vf(u = "") {
  return new URLSearchParams(
    typeof u == "string" || Array.isArray(u) || u instanceof URLSearchParams
      ? u
      : Object.keys(u).reduce((c, o) => {
          let r = u[o];
          return c.concat(Array.isArray(r) ? r.map((f) => [o, f]) : [[o, r]]);
        }, []),
  );
}
function _v(u, c) {
  let o = vf(u);
  return (
    c &&
      c.forEach((r, f) => {
        o.has(f) ||
          c.getAll(f).forEach((d) => {
            o.append(f, d);
          });
      }),
    o
  );
}
var gc = null;
function Rv() {
  if (gc === null)
    try {
      (new FormData(document.createElement("form"), 0), (gc = !1));
    } catch {
      gc = !0;
    }
  return gc;
}
var xv = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function af(u) {
  return u != null && !xv.has(u)
    ? (al(
        !1,
        `"${u}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Ac}"`,
      ),
      null)
    : u;
}
function Ov(u, c) {
  let o, r, f, d, m;
  if (Sv(u)) {
    let y = u.getAttribute("action");
    ((r = y ? kl(y, c) : null),
      (o = u.getAttribute("method") || Tc),
      (f = af(u.getAttribute("enctype")) || Ac),
      (d = new FormData(u)));
  } else if (bv(u) || (Ev(u) && (u.type === "submit" || u.type === "image"))) {
    let y = u.form;
    if (y == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>',
      );
    let g = u.getAttribute("formaction") || y.getAttribute("action");
    if (
      ((r = g ? kl(g, c) : null),
      (o = u.getAttribute("formmethod") || y.getAttribute("method") || Tc),
      (f =
        af(u.getAttribute("formenctype")) ||
        af(y.getAttribute("enctype")) ||
        Ac),
      (d = new FormData(y, u)),
      !Rv())
    ) {
      let { name: p, type: S, value: E } = u;
      if (S === "image") {
        let q = p ? `${p}.` : "";
        (d.append(`${q}x`, "0"), d.append(`${q}y`, "0"));
      } else p && d.append(p, E);
    }
  } else {
    if (Uc(u))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">',
      );
    ((o = Tc), (r = null), (f = Ac), (m = u));
  }
  return (
    d && f === "text/plain" && ((m = d), (d = void 0)),
    { action: r, method: o.toLowerCase(), encType: f, formData: d, body: m }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Mf(u, c) {
  if (u === !1 || u === null || typeof u > "u") throw new Error(c);
}
function Cv(u, c, o, r) {
  let f =
    typeof u == "string"
      ? new URL(
          u,
          typeof window > "u"
            ? "server://singlefetch/"
            : window.location.origin,
        )
      : u;
  return (
    o
      ? f.pathname.endsWith("/")
        ? (f.pathname = `${f.pathname}_.${r}`)
        : (f.pathname = `${f.pathname}.${r}`)
      : f.pathname === "/"
        ? (f.pathname = `_root.${r}`)
        : c && kl(f.pathname, c) === "/"
          ? (f.pathname = `${c.replace(/\/$/, "")}/_root.${r}`)
          : (f.pathname = `${f.pathname.replace(/\/$/, "")}.${r}`),
    f
  );
}
async function Nv(u, c) {
  if (u.id in c) return c[u.id];
  try {
    let o = await import(u.module);
    return ((c[u.id] = o), o);
  } catch (o) {
    return (
      console.error(
        `Error loading route module \`${u.module}\`, reloading page...`,
      ),
      console.error(o),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function Dv(u) {
  return u == null
    ? !1
    : u.href == null
      ? u.rel === "preload" &&
        typeof u.imageSrcSet == "string" &&
        typeof u.imageSizes == "string"
      : typeof u.rel == "string" && typeof u.href == "string";
}
async function Mv(u, c, o) {
  let r = await Promise.all(
    u.map(async (f) => {
      let d = c.routes[f.route.id];
      if (d) {
        let m = await Nv(d, o);
        return m.links ? m.links() : [];
      }
      return [];
    }),
  );
  return Lv(
    r
      .flat(1)
      .filter(Dv)
      .filter((f) => f.rel === "stylesheet" || f.rel === "preload")
      .map((f) =>
        f.rel === "stylesheet"
          ? { ...f, rel: "prefetch", as: "style" }
          : { ...f, rel: "prefetch" },
      ),
  );
}
function Yh(u, c, o, r, f, d) {
  let m = (g, p) => (o[p] ? g.route.id !== o[p].route.id : !0),
    y = (g, p) =>
      o[p].pathname !== g.pathname ||
      (o[p].route.path?.endsWith("*") && o[p].params["*"] !== g.params["*"]);
  return d === "assets"
    ? c.filter((g, p) => m(g, p) || y(g, p))
    : d === "data"
      ? c.filter((g, p) => {
          let S = r.routes[g.route.id];
          if (!S || !S.hasLoader) return !1;
          if (m(g, p) || y(g, p)) return !0;
          if (g.route.shouldRevalidate) {
            let E = g.route.shouldRevalidate({
              currentUrl: new URL(
                f.pathname + f.search + f.hash,
                window.origin,
              ),
              currentParams: o[0]?.params || {},
              nextUrl: new URL(u, window.origin),
              nextParams: g.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof E == "boolean") return E;
          }
          return !0;
        })
      : [];
}
function zv(u, c, { includeHydrateFallback: o } = {}) {
  return Uv(
    u
      .map((r) => {
        let f = c.routes[r.route.id];
        if (!f) return [];
        let d = [f.module];
        return (
          f.clientActionModule && (d = d.concat(f.clientActionModule)),
          f.clientLoaderModule && (d = d.concat(f.clientLoaderModule)),
          o &&
            f.hydrateFallbackModule &&
            (d = d.concat(f.hydrateFallbackModule)),
          f.imports && (d = d.concat(f.imports)),
          d
        );
      })
      .flat(1),
  );
}
function Uv(u) {
  return [...new Set(u)];
}
function wv(u) {
  let c = {},
    o = Object.keys(u).sort();
  for (let r of o) c[r] = u[r];
  return c;
}
function Lv(u, c) {
  let o = new Set();
  return (
    new Set(c),
    u.reduce((r, f) => {
      let d = JSON.stringify(wv(f));
      return (o.has(d) || (o.add(d), r.push({ key: d, link: f })), r);
    }, [])
  );
}
function Rp() {
  let u = D.useContext(za);
  return (
    Mf(
      u,
      "You must render this element inside a <DataRouterContext.Provider> element",
    ),
    u
  );
}
function Hv() {
  let u = D.useContext(zc);
  return (
    Mf(
      u,
      "You must render this element inside a <DataRouterStateContext.Provider> element",
    ),
    u
  );
}
var zf = D.createContext(void 0);
zf.displayName = "FrameworkContext";
function xp() {
  let u = D.useContext(zf);
  return (
    Mf(u, "You must render this element inside a <HydratedRouter> element"),
    u
  );
}
function Bv(u, c) {
  let o = D.useContext(zf),
    [r, f] = D.useState(!1),
    [d, m] = D.useState(!1),
    {
      onFocus: y,
      onBlur: g,
      onMouseEnter: p,
      onMouseLeave: S,
      onTouchStart: E,
    } = c,
    q = D.useRef(null);
  (D.useEffect(() => {
    if ((u === "render" && m(!0), u === "viewport")) {
      let B = (K) => {
          K.forEach((le) => {
            m(le.isIntersecting);
          });
        },
        N = new IntersectionObserver(B, { threshold: 0.5 });
      return (
        q.current && N.observe(q.current),
        () => {
          N.disconnect();
        }
      );
    }
  }, [u]),
    D.useEffect(() => {
      if (r) {
        let B = setTimeout(() => {
          m(!0);
        }, 100);
        return () => {
          clearTimeout(B);
        };
      }
    }, [r]));
  let V = () => {
      f(!0);
    },
    O = () => {
      (f(!1), m(!1));
    };
  return o
    ? u !== "intent"
      ? [d, q, {}]
      : [
          d,
          q,
          {
            onFocus: Bu(y, V),
            onBlur: Bu(g, O),
            onMouseEnter: Bu(p, V),
            onMouseLeave: Bu(S, O),
            onTouchStart: Bu(E, V),
          },
        ]
    : [!1, q, {}];
}
function Bu(u, c) {
  return (o) => {
    (u && u(o), o.defaultPrevented || c(o));
  };
}
function jv({ page: u, ...c }) {
  let { router: o } = Rp(),
    r = D.useMemo(() => dp(o.routes, u, o.basename), [o.routes, u, o.basename]);
  return r ? D.createElement(Yv, { page: u, matches: r, ...c }) : null;
}
function qv(u) {
  let { manifest: c, routeModules: o } = xp(),
    [r, f] = D.useState([]);
  return (
    D.useEffect(() => {
      let d = !1;
      return (
        Mv(u, c, o).then((m) => {
          d || f(m);
        }),
        () => {
          d = !0;
        }
      );
    }, [u, c, o]),
    r
  );
}
function Yv({ page: u, matches: c, ...o }) {
  let r = il(),
    { future: f, manifest: d, routeModules: m } = xp(),
    { basename: y } = Rp(),
    { loaderData: g, matches: p } = Hv(),
    S = D.useMemo(() => Yh(u, c, p, d, r, "data"), [u, c, p, d, r]),
    E = D.useMemo(() => Yh(u, c, p, d, r, "assets"), [u, c, p, d, r]),
    q = D.useMemo(() => {
      if (u === r.pathname + r.search + r.hash) return [];
      let B = new Set(),
        N = !1;
      if (
        (c.forEach((le) => {
          let Z = d.routes[le.route.id];
          !Z ||
            !Z.hasLoader ||
            ((!S.some((ee) => ee.route.id === le.route.id) &&
              le.route.id in g &&
              m[le.route.id]?.shouldRevalidate) ||
            Z.hasClientLoader
              ? (N = !0)
              : B.add(le.route.id));
        }),
        B.size === 0)
      )
        return [];
      let K = Cv(u, y, f.unstable_trailingSlashAwareDataRequests, "data");
      return (
        N &&
          B.size > 0 &&
          K.searchParams.set(
            "_routes",
            c
              .filter((le) => B.has(le.route.id))
              .map((le) => le.route.id)
              .join(","),
          ),
        [K.pathname + K.search]
      );
    }, [y, f.unstable_trailingSlashAwareDataRequests, g, r, d, S, c, u, m]),
    V = D.useMemo(() => zv(E, d), [E, d]),
    O = qv(E);
  return D.createElement(
    D.Fragment,
    null,
    q.map((B) =>
      D.createElement("link", {
        key: B,
        rel: "prefetch",
        as: "fetch",
        href: B,
        ...o,
      }),
    ),
    V.map((B) =>
      D.createElement("link", { key: B, rel: "modulepreload", href: B, ...o }),
    ),
    O.map(({ key: B, link: N }) =>
      D.createElement("link", {
        key: B,
        nonce: o.nonce,
        ...N,
        crossOrigin: N.crossOrigin ?? o.crossOrigin,
      }),
    ),
  );
}
function Gv(...u) {
  return (c) => {
    u.forEach((o) => {
      typeof o == "function" ? o(c) : o != null && (o.current = c);
    });
  };
}
var Xv =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  Xv && (window.__reactRouterVersion = "7.13.2");
} catch {}
function Qv({
  basename: u,
  children: c,
  unstable_useTransitions: o,
  window: r,
}) {
  let f = D.useRef();
  f.current == null && (f.current = S0({ window: r, v5Compat: !0 }));
  let d = f.current,
    [m, y] = D.useState({ action: d.action, location: d.location }),
    g = D.useCallback(
      (p) => {
        o === !1 ? y(p) : D.startTransition(() => y(p));
      },
      [o],
    );
  return (
    D.useLayoutEffect(() => d.listen(g), [d, g]),
    D.createElement(gv, {
      basename: u,
      children: c,
      location: m.location,
      navigationType: m.action,
      navigator: d,
      unstable_useTransitions: o,
    })
  );
}
var Op = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  wc = D.forwardRef(function (
    {
      onClick: c,
      discover: o = "render",
      prefetch: r = "none",
      relative: f,
      reloadDocument: d,
      replace: m,
      unstable_mask: y,
      state: g,
      target: p,
      to: S,
      preventScrollReset: E,
      viewTransition: q,
      unstable_defaultShouldRevalidate: V,
      ...O
    },
    B,
  ) {
    let {
        basename: N,
        navigator: K,
        unstable_useTransitions: le,
      } = D.useContext(Qt),
      Z = typeof S == "string" && Op.test(S),
      ee = yp(S, N);
    S = ee.to;
    let ce = ev(S, { relative: f }),
      ne = il(),
      J = null;
    if (y) {
      let Le = Mc(
        y,
        [],
        ne.unstable_mask ? ne.unstable_mask.pathname : "/",
        !0,
      );
      (N !== "/" &&
        (Le.pathname = Le.pathname === "/" ? N : El([N, Le.pathname])),
        (J = K.createHref(Le)));
    }
    let [ye, Ze, vt] = Bv(r, O),
      Re = Jv(S, {
        replace: m,
        unstable_mask: y,
        state: g,
        target: p,
        preventScrollReset: E,
        relative: f,
        viewTransition: q,
        unstable_defaultShouldRevalidate: V,
        unstable_useTransitions: le,
      });
    function we(Le) {
      (c && c(Le), Le.defaultPrevented || Re(Le));
    }
    let Ie = !(ee.isExternal || d),
      je = D.createElement("a", {
        ...O,
        ...vt,
        href: (Ie ? J : void 0) || ee.absoluteURL || ce,
        onClick: Ie ? we : c,
        ref: Gv(B, Ze),
        target: p,
        "data-discover": !Z && o === "render" ? "true" : void 0,
      });
    return ye && !Z
      ? D.createElement(D.Fragment, null, je, D.createElement(jv, { page: ce }))
      : je;
  });
wc.displayName = "Link";
var Vv = D.forwardRef(function (
  {
    "aria-current": c = "page",
    caseSensitive: o = !1,
    className: r = "",
    end: f = !1,
    style: d,
    to: m,
    viewTransition: y,
    children: g,
    ...p
  },
  S,
) {
  let E = Ku(m, { relative: p.relative }),
    q = il(),
    V = D.useContext(zc),
    { navigator: O, basename: B } = D.useContext(Qt),
    N = V != null && Pv(E) && y === !0,
    K = O.encodeLocation ? O.encodeLocation(E).pathname : E.pathname,
    le = q.pathname,
    Z =
      V && V.navigation && V.navigation.location
        ? V.navigation.location.pathname
        : null;
  (o ||
    ((le = le.toLowerCase()),
    (Z = Z ? Z.toLowerCase() : null),
    (K = K.toLowerCase())),
    Z && B && (Z = kl(Z, B) || Z));
  const ee = K !== "/" && K.endsWith("/") ? K.length - 1 : K.length;
  let ce = le === K || (!f && le.startsWith(K) && le.charAt(ee) === "/"),
    ne =
      Z != null &&
      (Z === K || (!f && Z.startsWith(K) && Z.charAt(K.length) === "/")),
    J = { isActive: ce, isPending: ne, isTransitioning: N },
    ye = ce ? c : void 0,
    Ze;
  typeof r == "function"
    ? (Ze = r(J))
    : (Ze = [
        r,
        ce ? "active" : null,
        ne ? "pending" : null,
        N ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let vt = typeof d == "function" ? d(J) : d;
  return D.createElement(
    wc,
    {
      ...p,
      "aria-current": ye,
      className: Ze,
      ref: S,
      style: vt,
      to: m,
      viewTransition: y,
    },
    typeof g == "function" ? g(J) : g,
  );
});
Vv.displayName = "NavLink";
var Zv = D.forwardRef(
  (
    {
      discover: u = "render",
      fetcherKey: c,
      navigate: o,
      reloadDocument: r,
      replace: f,
      state: d,
      method: m = Tc,
      action: y,
      onSubmit: g,
      relative: p,
      preventScrollReset: S,
      viewTransition: E,
      unstable_defaultShouldRevalidate: q,
      ...V
    },
    O,
  ) => {
    let { unstable_useTransitions: B } = D.useContext(Qt),
      N = Wv(),
      K = Iv(y, { relative: p }),
      le = m.toLowerCase() === "get" ? "get" : "post",
      Z = typeof y == "string" && Op.test(y),
      ee = (ce) => {
        if ((g && g(ce), ce.defaultPrevented)) return;
        ce.preventDefault();
        let ne = ce.nativeEvent.submitter,
          J = ne?.getAttribute("formmethod") || m,
          ye = () =>
            N(ne || ce.currentTarget, {
              fetcherKey: c,
              method: J,
              navigate: o,
              replace: f,
              state: d,
              relative: p,
              preventScrollReset: S,
              viewTransition: E,
              unstable_defaultShouldRevalidate: q,
            });
        B && o !== !1 ? D.startTransition(() => ye()) : ye();
      };
    return D.createElement("form", {
      ref: O,
      method: le,
      action: K,
      onSubmit: r ? g : ee,
      ...V,
      "data-discover": !Z && u === "render" ? "true" : void 0,
    });
  },
);
Zv.displayName = "Form";
function Kv(u) {
  return `${u} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Cp(u) {
  let c = D.useContext(za);
  return (Qe(c, Kv(u)), c);
}
function Jv(
  u,
  {
    target: c,
    replace: o,
    unstable_mask: r,
    state: f,
    preventScrollReset: d,
    relative: m,
    viewTransition: y,
    unstable_defaultShouldRevalidate: g,
    unstable_useTransitions: p,
  } = {},
) {
  let S = Cf(),
    E = il(),
    q = Ku(u, { relative: m });
  return D.useCallback(
    (V) => {
      if (Av(V, c)) {
        V.preventDefault();
        let O = o !== void 0 ? o : Vu(E) === Vu(q),
          B = () =>
            S(u, {
              replace: O,
              unstable_mask: r,
              state: f,
              preventScrollReset: d,
              relative: m,
              viewTransition: y,
              unstable_defaultShouldRevalidate: g,
            });
        p ? D.startTransition(() => B()) : B();
      }
    },
    [E, S, q, o, r, f, c, u, d, m, y, g, p],
  );
}
function kv(u) {
  al(
    typeof URLSearchParams < "u",
    "You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.",
  );
  let c = D.useRef(vf(u)),
    o = D.useRef(!1),
    r = il(),
    f = D.useMemo(() => _v(r.search, o.current ? null : c.current), [r.search]),
    d = Cf(),
    m = D.useCallback(
      (y, g) => {
        const p = vf(typeof y == "function" ? y(new URLSearchParams(f)) : y);
        ((o.current = !0), d("?" + p, g));
      },
      [d, f],
    );
  return [f, m];
}
var Fv = 0,
  $v = () => `__${String(++Fv)}__`;
function Wv() {
  let { router: u } = Cp("useSubmit"),
    { basename: c } = D.useContext(Qt),
    o = dv(),
    r = u.fetch,
    f = u.navigate;
  return D.useCallback(
    async (d, m = {}) => {
      let { action: y, method: g, encType: p, formData: S, body: E } = Ov(d, c);
      if (m.navigate === !1) {
        let q = m.fetcherKey || $v();
        await r(q, o, m.action || y, {
          unstable_defaultShouldRevalidate: m.unstable_defaultShouldRevalidate,
          preventScrollReset: m.preventScrollReset,
          formData: S,
          body: E,
          formMethod: m.method || g,
          formEncType: m.encType || p,
          flushSync: m.flushSync,
        });
      } else
        await f(m.action || y, {
          unstable_defaultShouldRevalidate: m.unstable_defaultShouldRevalidate,
          preventScrollReset: m.preventScrollReset,
          formData: S,
          body: E,
          formMethod: m.method || g,
          formEncType: m.encType || p,
          replace: m.replace,
          state: m.state,
          fromRouteId: o,
          flushSync: m.flushSync,
          viewTransition: m.viewTransition,
        });
    },
    [r, f, c, o],
  );
}
function Iv(u, { relative: c } = {}) {
  let { basename: o } = D.useContext(Qt),
    r = D.useContext(dl);
  Qe(r, "useFormAction must be used inside a RouteContext");
  let [f] = r.matches.slice(-1),
    d = { ...Ku(u || ".", { relative: c }) },
    m = il();
  if (u == null) {
    d.search = m.search;
    let y = new URLSearchParams(d.search),
      g = y.getAll("index");
    if (g.some((S) => S === "")) {
      (y.delete("index"),
        g.filter((E) => E).forEach((E) => y.append("index", E)));
      let S = y.toString();
      d.search = S ? `?${S}` : "";
    }
  }
  return (
    (!u || u === ".") &&
      f.route.index &&
      (d.search = d.search ? d.search.replace(/^\?/, "?index&") : "?index"),
    o !== "/" && (d.pathname = d.pathname === "/" ? o : El([o, d.pathname])),
    Vu(d)
  );
}
function Pv(u, { relative: c } = {}) {
  let o = D.useContext(vp);
  Qe(
    o != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: r } = Cp("useViewTransitionState"),
    f = Ku(u, { relative: c });
  if (!o.isTransitioning) return !1;
  let d = kl(o.currentLocation.pathname, r) || o.currentLocation.pathname,
    m = kl(o.nextLocation.pathname, r) || o.nextLocation.pathname;
  return Nc(f.pathname, m) != null || Nc(f.pathname, d) != null;
}
function Np(u, c) {
  return function () {
    return u.apply(c, arguments);
  };
}
const { toString: eb } = Object.prototype,
  { getPrototypeOf: Uf } = Object,
  { iterator: Lc, toStringTag: Dp } = Symbol,
  Hc = ((u) => (c) => {
    const o = eb.call(c);
    return u[o] || (u[o] = o.slice(8, -1).toLowerCase());
  })(Object.create(null)),
  ml = (u) => ((u = u.toLowerCase()), (c) => Hc(c) === u),
  Bc = (u) => (c) => typeof c === u,
  { isArray: wa } = Array,
  Da = Bc("undefined");
function Ju(u) {
  return (
    u !== null &&
    !Da(u) &&
    u.constructor !== null &&
    !Da(u.constructor) &&
    Mt(u.constructor.isBuffer) &&
    u.constructor.isBuffer(u)
  );
}
const Mp = ml("ArrayBuffer");
function tb(u) {
  let c;
  return (
    typeof ArrayBuffer < "u" && ArrayBuffer.isView
      ? (c = ArrayBuffer.isView(u))
      : (c = u && u.buffer && Mp(u.buffer)),
    c
  );
}
const lb = Bc("string"),
  Mt = Bc("function"),
  zp = Bc("number"),
  ku = (u) => u !== null && typeof u == "object",
  nb = (u) => u === !0 || u === !1,
  _c = (u) => {
    if (Hc(u) !== "object") return !1;
    const c = Uf(u);
    return (
      (c === null ||
        c === Object.prototype ||
        Object.getPrototypeOf(c) === null) &&
      !(Dp in u) &&
      !(Lc in u)
    );
  },
  ab = (u) => {
    if (!ku(u) || Ju(u)) return !1;
    try {
      return (
        Object.keys(u).length === 0 &&
        Object.getPrototypeOf(u) === Object.prototype
      );
    } catch {
      return !1;
    }
  },
  ub = ml("Date"),
  ib = ml("File"),
  cb = (u) => !!(u && typeof u.uri < "u"),
  rb = (u) => u && typeof u.getParts < "u",
  ob = ml("Blob"),
  fb = ml("FileList"),
  sb = (u) => ku(u) && Mt(u.pipe);
function db() {
  return typeof globalThis < "u"
    ? globalThis
    : typeof self < "u"
      ? self
      : typeof window < "u"
        ? window
        : typeof global < "u"
          ? global
          : {};
}
const Gh = db(),
  Xh = typeof Gh.FormData < "u" ? Gh.FormData : void 0,
  mb = (u) => {
    let c;
    return (
      u &&
      ((Xh && u instanceof Xh) ||
        (Mt(u.append) &&
          ((c = Hc(u)) === "formdata" ||
            (c === "object" &&
              Mt(u.toString) &&
              u.toString() === "[object FormData]"))))
    );
  },
  hb = ml("URLSearchParams"),
  [pb, yb, gb, vb] = ["ReadableStream", "Request", "Response", "Headers"].map(
    ml,
  ),
  bb = (u) =>
    u.trim ? u.trim() : u.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Fu(u, c, { allOwnKeys: o = !1 } = {}) {
  if (u === null || typeof u > "u") return;
  let r, f;
  if ((typeof u != "object" && (u = [u]), wa(u)))
    for (r = 0, f = u.length; r < f; r++) c.call(null, u[r], r, u);
  else {
    if (Ju(u)) return;
    const d = o ? Object.getOwnPropertyNames(u) : Object.keys(u),
      m = d.length;
    let y;
    for (r = 0; r < m; r++) ((y = d[r]), c.call(null, u[y], y, u));
  }
}
function Up(u, c) {
  if (Ju(u)) return null;
  c = c.toLowerCase();
  const o = Object.keys(u);
  let r = o.length,
    f;
  for (; r-- > 0; ) if (((f = o[r]), c === f.toLowerCase())) return f;
  return null;
}
const Qn =
    typeof globalThis < "u"
      ? globalThis
      : typeof self < "u"
        ? self
        : typeof window < "u"
          ? window
          : global,
  wp = (u) => !Da(u) && u !== Qn;
function bf() {
  const { caseless: u, skipUndefined: c } = (wp(this) && this) || {},
    o = {},
    r = (f, d) => {
      if (d === "__proto__" || d === "constructor" || d === "prototype") return;
      const m = (u && Up(o, d)) || d;
      _c(o[m]) && _c(f)
        ? (o[m] = bf(o[m], f))
        : _c(f)
          ? (o[m] = bf({}, f))
          : wa(f)
            ? (o[m] = f.slice())
            : (!c || !Da(f)) && (o[m] = f);
    };
  for (let f = 0, d = arguments.length; f < d; f++)
    arguments[f] && Fu(arguments[f], r);
  return o;
}
const Sb = (u, c, o, { allOwnKeys: r } = {}) => (
    Fu(
      c,
      (f, d) => {
        o && Mt(f)
          ? Object.defineProperty(u, d, {
              value: Np(f, o),
              writable: !0,
              enumerable: !0,
              configurable: !0,
            })
          : Object.defineProperty(u, d, {
              value: f,
              writable: !0,
              enumerable: !0,
              configurable: !0,
            });
      },
      { allOwnKeys: r },
    ),
    u
  ),
  Eb = (u) => (u.charCodeAt(0) === 65279 && (u = u.slice(1)), u),
  Tb = (u, c, o, r) => {
    ((u.prototype = Object.create(c.prototype, r)),
      Object.defineProperty(u.prototype, "constructor", {
        value: u,
        writable: !0,
        enumerable: !1,
        configurable: !0,
      }),
      Object.defineProperty(u, "super", { value: c.prototype }),
      o && Object.assign(u.prototype, o));
  },
  Ab = (u, c, o, r) => {
    let f, d, m;
    const y = {};
    if (((c = c || {}), u == null)) return c;
    do {
      for (f = Object.getOwnPropertyNames(u), d = f.length; d-- > 0; )
        ((m = f[d]),
          (!r || r(m, u, c)) && !y[m] && ((c[m] = u[m]), (y[m] = !0)));
      u = o !== !1 && Uf(u);
    } while (u && (!o || o(u, c)) && u !== Object.prototype);
    return c;
  },
  _b = (u, c, o) => {
    ((u = String(u)),
      (o === void 0 || o > u.length) && (o = u.length),
      (o -= c.length));
    const r = u.indexOf(c, o);
    return r !== -1 && r === o;
  },
  Rb = (u) => {
    if (!u) return null;
    if (wa(u)) return u;
    let c = u.length;
    if (!zp(c)) return null;
    const o = new Array(c);
    for (; c-- > 0; ) o[c] = u[c];
    return o;
  },
  xb = (
    (u) => (c) =>
      u && c instanceof u
  )(typeof Uint8Array < "u" && Uf(Uint8Array)),
  Ob = (u, c) => {
    const r = (u && u[Lc]).call(u);
    let f;
    for (; (f = r.next()) && !f.done; ) {
      const d = f.value;
      c.call(u, d[0], d[1]);
    }
  },
  Cb = (u, c) => {
    let o;
    const r = [];
    for (; (o = u.exec(c)) !== null; ) r.push(o);
    return r;
  },
  Nb = ml("HTMLFormElement"),
  Db = (u) =>
    u.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function (o, r, f) {
      return r.toUpperCase() + f;
    }),
  Qh = (
    ({ hasOwnProperty: u }) =>
    (c, o) =>
      u.call(c, o)
  )(Object.prototype),
  Mb = ml("RegExp"),
  Lp = (u, c) => {
    const o = Object.getOwnPropertyDescriptors(u),
      r = {};
    (Fu(o, (f, d) => {
      let m;
      (m = c(f, d, u)) !== !1 && (r[d] = m || f);
    }),
      Object.defineProperties(u, r));
  },
  zb = (u) => {
    Lp(u, (c, o) => {
      if (Mt(u) && ["arguments", "caller", "callee"].indexOf(o) !== -1)
        return !1;
      const r = u[o];
      if (Mt(r)) {
        if (((c.enumerable = !1), "writable" in c)) {
          c.writable = !1;
          return;
        }
        c.set ||
          (c.set = () => {
            throw Error("Can not rewrite read-only method '" + o + "'");
          });
      }
    });
  },
  Ub = (u, c) => {
    const o = {},
      r = (f) => {
        f.forEach((d) => {
          o[d] = !0;
        });
      };
    return (wa(u) ? r(u) : r(String(u).split(c)), o);
  },
  wb = () => {},
  Lb = (u, c) => (u != null && Number.isFinite((u = +u)) ? u : c);
function Hb(u) {
  return !!(u && Mt(u.append) && u[Dp] === "FormData" && u[Lc]);
}
const Bb = (u) => {
    const c = new Array(10),
      o = (r, f) => {
        if (ku(r)) {
          if (c.indexOf(r) >= 0) return;
          if (Ju(r)) return r;
          if (!("toJSON" in r)) {
            c[f] = r;
            const d = wa(r) ? [] : {};
            return (
              Fu(r, (m, y) => {
                const g = o(m, f + 1);
                !Da(g) && (d[y] = g);
              }),
              (c[f] = void 0),
              d
            );
          }
        }
        return r;
      };
    return o(u, 0);
  },
  jb = ml("AsyncFunction"),
  qb = (u) => u && (ku(u) || Mt(u)) && Mt(u.then) && Mt(u.catch),
  Hp = ((u, c) =>
    u
      ? setImmediate
      : c
        ? ((o, r) => (
            Qn.addEventListener(
              "message",
              ({ source: f, data: d }) => {
                f === Qn && d === o && r.length && r.shift()();
              },
              !1,
            ),
            (f) => {
              (r.push(f), Qn.postMessage(o, "*"));
            }
          ))(`axios@${Math.random()}`, [])
        : (o) => setTimeout(o))(
    typeof setImmediate == "function",
    Mt(Qn.postMessage),
  ),
  Yb =
    typeof queueMicrotask < "u"
      ? queueMicrotask.bind(Qn)
      : (typeof process < "u" && process.nextTick) || Hp,
  Gb = (u) => u != null && Mt(u[Lc]),
  M = {
    isArray: wa,
    isArrayBuffer: Mp,
    isBuffer: Ju,
    isFormData: mb,
    isArrayBufferView: tb,
    isString: lb,
    isNumber: zp,
    isBoolean: nb,
    isObject: ku,
    isPlainObject: _c,
    isEmptyObject: ab,
    isReadableStream: pb,
    isRequest: yb,
    isResponse: gb,
    isHeaders: vb,
    isUndefined: Da,
    isDate: ub,
    isFile: ib,
    isReactNativeBlob: cb,
    isReactNative: rb,
    isBlob: ob,
    isRegExp: Mb,
    isFunction: Mt,
    isStream: sb,
    isURLSearchParams: hb,
    isTypedArray: xb,
    isFileList: fb,
    forEach: Fu,
    merge: bf,
    extend: Sb,
    trim: bb,
    stripBOM: Eb,
    inherits: Tb,
    toFlatObject: Ab,
    kindOf: Hc,
    kindOfTest: ml,
    endsWith: _b,
    toArray: Rb,
    forEachEntry: Ob,
    matchAll: Cb,
    isHTMLForm: Nb,
    hasOwnProperty: Qh,
    hasOwnProp: Qh,
    reduceDescriptors: Lp,
    freezeMethods: zb,
    toObjectSet: Ub,
    toCamelCase: Db,
    noop: wb,
    toFiniteNumber: Lb,
    findKey: Up,
    global: Qn,
    isContextDefined: wp,
    isSpecCompliantForm: Hb,
    toJSONObject: Bb,
    isAsyncFn: jb,
    isThenable: qb,
    setImmediate: Hp,
    asap: Yb,
    isIterable: Gb,
  };
let ie = class Bp extends Error {
  static from(c, o, r, f, d, m) {
    const y = new Bp(c.message, o || c.code, r, f, d);
    return (
      (y.cause = c),
      (y.name = c.name),
      c.status != null && y.status == null && (y.status = c.status),
      m && Object.assign(y, m),
      y
    );
  }
  constructor(c, o, r, f, d) {
    (super(c),
      Object.defineProperty(this, "message", {
        value: c,
        enumerable: !0,
        writable: !0,
        configurable: !0,
      }),
      (this.name = "AxiosError"),
      (this.isAxiosError = !0),
      o && (this.code = o),
      r && (this.config = r),
      f && (this.request = f),
      d && ((this.response = d), (this.status = d.status)));
  }
  toJSON() {
    return {
      message: this.message,
      name: this.name,
      description: this.description,
      number: this.number,
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      config: M.toJSONObject(this.config),
      code: this.code,
      status: this.status,
    };
  }
};
ie.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
ie.ERR_BAD_OPTION = "ERR_BAD_OPTION";
ie.ECONNABORTED = "ECONNABORTED";
ie.ETIMEDOUT = "ETIMEDOUT";
ie.ERR_NETWORK = "ERR_NETWORK";
ie.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
ie.ERR_DEPRECATED = "ERR_DEPRECATED";
ie.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
ie.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
ie.ERR_CANCELED = "ERR_CANCELED";
ie.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
ie.ERR_INVALID_URL = "ERR_INVALID_URL";
const Xb = null;
function Sf(u) {
  return M.isPlainObject(u) || M.isArray(u);
}
function jp(u) {
  return M.endsWith(u, "[]") ? u.slice(0, -2) : u;
}
function uf(u, c, o) {
  return u
    ? u
        .concat(c)
        .map(function (f, d) {
          return ((f = jp(f)), !o && d ? "[" + f + "]" : f);
        })
        .join(o ? "." : "")
    : c;
}
function Qb(u) {
  return M.isArray(u) && !u.some(Sf);
}
const Vb = M.toFlatObject(M, {}, null, function (c) {
  return /^is[A-Z]/.test(c);
});
function jc(u, c, o) {
  if (!M.isObject(u)) throw new TypeError("target must be an object");
  ((c = c || new FormData()),
    (o = M.toFlatObject(
      o,
      { metaTokens: !0, dots: !1, indexes: !1 },
      !1,
      function (B, N) {
        return !M.isUndefined(N[B]);
      },
    )));
  const r = o.metaTokens,
    f = o.visitor || S,
    d = o.dots,
    m = o.indexes,
    g = (o.Blob || (typeof Blob < "u" && Blob)) && M.isSpecCompliantForm(c);
  if (!M.isFunction(f)) throw new TypeError("visitor must be a function");
  function p(O) {
    if (O === null) return "";
    if (M.isDate(O)) return O.toISOString();
    if (M.isBoolean(O)) return O.toString();
    if (!g && M.isBlob(O))
      throw new ie("Blob is not supported. Use a Buffer instead.");
    return M.isArrayBuffer(O) || M.isTypedArray(O)
      ? g && typeof Blob == "function"
        ? new Blob([O])
        : Buffer.from(O)
      : O;
  }
  function S(O, B, N) {
    let K = O;
    if (M.isReactNative(c) && M.isReactNativeBlob(O))
      return (c.append(uf(N, B, d), p(O)), !1);
    if (O && !N && typeof O == "object") {
      if (M.endsWith(B, "{}"))
        ((B = r ? B : B.slice(0, -2)), (O = JSON.stringify(O)));
      else if (
        (M.isArray(O) && Qb(O)) ||
        ((M.isFileList(O) || M.endsWith(B, "[]")) && (K = M.toArray(O)))
      )
        return (
          (B = jp(B)),
          K.forEach(function (Z, ee) {
            !(M.isUndefined(Z) || Z === null) &&
              c.append(
                m === !0 ? uf([B], ee, d) : m === null ? B : B + "[]",
                p(Z),
              );
          }),
          !1
        );
    }
    return Sf(O) ? !0 : (c.append(uf(N, B, d), p(O)), !1);
  }
  const E = [],
    q = Object.assign(Vb, {
      defaultVisitor: S,
      convertValue: p,
      isVisitable: Sf,
    });
  function V(O, B) {
    if (!M.isUndefined(O)) {
      if (E.indexOf(O) !== -1)
        throw Error("Circular reference detected in " + B.join("."));
      (E.push(O),
        M.forEach(O, function (K, le) {
          (!(M.isUndefined(K) || K === null) &&
            f.call(c, K, M.isString(le) ? le.trim() : le, B, q)) === !0 &&
            V(K, B ? B.concat(le) : [le]);
        }),
        E.pop());
    }
  }
  if (!M.isObject(u)) throw new TypeError("data must be an object");
  return (V(u), c);
}
function Vh(u) {
  const c = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0",
  };
  return encodeURIComponent(u).replace(/[!'()~]|%20|%00/g, function (r) {
    return c[r];
  });
}
function wf(u, c) {
  ((this._pairs = []), u && jc(u, this, c));
}
const qp = wf.prototype;
qp.append = function (c, o) {
  this._pairs.push([c, o]);
};
qp.toString = function (c) {
  const o = c
    ? function (r) {
        return c.call(this, r, Vh);
      }
    : Vh;
  return this._pairs
    .map(function (f) {
      return o(f[0]) + "=" + o(f[1]);
    }, "")
    .join("&");
};
function Zb(u) {
  return encodeURIComponent(u)
    .replace(/%3A/gi, ":")
    .replace(/%24/g, "$")
    .replace(/%2C/gi, ",")
    .replace(/%20/g, "+");
}
function Yp(u, c, o) {
  if (!c) return u;
  const r = (o && o.encode) || Zb,
    f = M.isFunction(o) ? { serialize: o } : o,
    d = f && f.serialize;
  let m;
  if (
    (d
      ? (m = d(c, f))
      : (m = M.isURLSearchParams(c) ? c.toString() : new wf(c, f).toString(r)),
    m)
  ) {
    const y = u.indexOf("#");
    (y !== -1 && (u = u.slice(0, y)),
      (u += (u.indexOf("?") === -1 ? "?" : "&") + m));
  }
  return u;
}
class Zh {
  constructor() {
    this.handlers = [];
  }
  use(c, o, r) {
    return (
      this.handlers.push({
        fulfilled: c,
        rejected: o,
        synchronous: r ? r.synchronous : !1,
        runWhen: r ? r.runWhen : null,
      }),
      this.handlers.length - 1
    );
  }
  eject(c) {
    this.handlers[c] && (this.handlers[c] = null);
  }
  clear() {
    this.handlers && (this.handlers = []);
  }
  forEach(c) {
    M.forEach(this.handlers, function (r) {
      r !== null && c(r);
    });
  }
}
const Lf = {
    silentJSONParsing: !0,
    forcedJSONParsing: !0,
    clarifyTimeoutError: !1,
    legacyInterceptorReqResOrdering: !0,
  },
  Kb = typeof URLSearchParams < "u" ? URLSearchParams : wf,
  Jb = typeof FormData < "u" ? FormData : null,
  kb = typeof Blob < "u" ? Blob : null,
  Fb = {
    isBrowser: !0,
    classes: { URLSearchParams: Kb, FormData: Jb, Blob: kb },
    protocols: ["http", "https", "file", "blob", "url", "data"],
  },
  Hf = typeof window < "u" && typeof document < "u",
  Ef = (typeof navigator == "object" && navigator) || void 0,
  $b =
    Hf &&
    (!Ef || ["ReactNative", "NativeScript", "NS"].indexOf(Ef.product) < 0),
  Wb =
    typeof WorkerGlobalScope < "u" &&
    self instanceof WorkerGlobalScope &&
    typeof self.importScripts == "function",
  Ib = (Hf && window.location.href) || "http://localhost",
  Pb = Object.freeze(
    Object.defineProperty(
      {
        __proto__: null,
        hasBrowserEnv: Hf,
        hasStandardBrowserEnv: $b,
        hasStandardBrowserWebWorkerEnv: Wb,
        navigator: Ef,
        origin: Ib,
      },
      Symbol.toStringTag,
      { value: "Module" },
    ),
  ),
  gt = { ...Pb, ...Fb };
function e1(u, c) {
  return jc(u, new gt.classes.URLSearchParams(), {
    visitor: function (o, r, f, d) {
      return gt.isNode && M.isBuffer(o)
        ? (this.append(r, o.toString("base64")), !1)
        : d.defaultVisitor.apply(this, arguments);
    },
    ...c,
  });
}
function t1(u) {
  return M.matchAll(/\w+|\[(\w*)]/g, u).map((c) =>
    c[0] === "[]" ? "" : c[1] || c[0],
  );
}
function l1(u) {
  const c = {},
    o = Object.keys(u);
  let r;
  const f = o.length;
  let d;
  for (r = 0; r < f; r++) ((d = o[r]), (c[d] = u[d]));
  return c;
}
function Gp(u) {
  function c(o, r, f, d) {
    let m = o[d++];
    if (m === "__proto__") return !0;
    const y = Number.isFinite(+m),
      g = d >= o.length;
    return (
      (m = !m && M.isArray(f) ? f.length : m),
      g
        ? (M.hasOwnProp(f, m) ? (f[m] = [f[m], r]) : (f[m] = r), !y)
        : ((!f[m] || !M.isObject(f[m])) && (f[m] = []),
          c(o, r, f[m], d) && M.isArray(f[m]) && (f[m] = l1(f[m])),
          !y)
    );
  }
  if (M.isFormData(u) && M.isFunction(u.entries)) {
    const o = {};
    return (
      M.forEachEntry(u, (r, f) => {
        c(t1(r), f, o, 0);
      }),
      o
    );
  }
  return null;
}
function n1(u, c, o) {
  if (M.isString(u))
    try {
      return ((c || JSON.parse)(u), M.trim(u));
    } catch (r) {
      if (r.name !== "SyntaxError") throw r;
    }
  return (o || JSON.stringify)(u);
}
const $u = {
  transitional: Lf,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function (c, o) {
      const r = o.getContentType() || "",
        f = r.indexOf("application/json") > -1,
        d = M.isObject(c);
      if ((d && M.isHTMLForm(c) && (c = new FormData(c)), M.isFormData(c)))
        return f ? JSON.stringify(Gp(c)) : c;
      if (
        M.isArrayBuffer(c) ||
        M.isBuffer(c) ||
        M.isStream(c) ||
        M.isFile(c) ||
        M.isBlob(c) ||
        M.isReadableStream(c)
      )
        return c;
      if (M.isArrayBufferView(c)) return c.buffer;
      if (M.isURLSearchParams(c))
        return (
          o.setContentType(
            "application/x-www-form-urlencoded;charset=utf-8",
            !1,
          ),
          c.toString()
        );
      let y;
      if (d) {
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return e1(c, this.formSerializer).toString();
        if ((y = M.isFileList(c)) || r.indexOf("multipart/form-data") > -1) {
          const g = this.env && this.env.FormData;
          return jc(
            y ? { "files[]": c } : c,
            g && new g(),
            this.formSerializer,
          );
        }
      }
      return d || f ? (o.setContentType("application/json", !1), n1(c)) : c;
    },
  ],
  transformResponse: [
    function (c) {
      const o = this.transitional || $u.transitional,
        r = o && o.forcedJSONParsing,
        f = this.responseType === "json";
      if (M.isResponse(c) || M.isReadableStream(c)) return c;
      if (c && M.isString(c) && ((r && !this.responseType) || f)) {
        const m = !(o && o.silentJSONParsing) && f;
        try {
          return JSON.parse(c, this.parseReviver);
        } catch (y) {
          if (m)
            throw y.name === "SyntaxError"
              ? ie.from(y, ie.ERR_BAD_RESPONSE, this, null, this.response)
              : y;
        }
      }
      return c;
    },
  ],
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: { FormData: gt.classes.FormData, Blob: gt.classes.Blob },
  validateStatus: function (c) {
    return c >= 200 && c < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0,
    },
  },
};
M.forEach(["delete", "get", "head", "post", "put", "patch"], (u) => {
  $u.headers[u] = {};
});
const a1 = M.toObjectSet([
    "age",
    "authorization",
    "content-length",
    "content-type",
    "etag",
    "expires",
    "from",
    "host",
    "if-modified-since",
    "if-unmodified-since",
    "last-modified",
    "location",
    "max-forwards",
    "proxy-authorization",
    "referer",
    "retry-after",
    "user-agent",
  ]),
  u1 = (u) => {
    const c = {};
    let o, r, f;
    return (
      u &&
        u
          .split(
            `
`,
          )
          .forEach(function (m) {
            ((f = m.indexOf(":")),
              (o = m.substring(0, f).trim().toLowerCase()),
              (r = m.substring(f + 1).trim()),
              !(!o || (c[o] && a1[o])) &&
                (o === "set-cookie"
                  ? c[o]
                    ? c[o].push(r)
                    : (c[o] = [r])
                  : (c[o] = c[o] ? c[o] + ", " + r : r)));
          }),
      c
    );
  },
  Kh = Symbol("internals");
function ju(u) {
  return u && String(u).trim().toLowerCase();
}
function Rc(u) {
  return u === !1 || u == null ? u : M.isArray(u) ? u.map(Rc) : String(u);
}
function i1(u) {
  const c = Object.create(null),
    o = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; (r = o.exec(u)); ) c[r[1]] = r[2];
  return c;
}
const c1 = (u) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(u.trim());
function cf(u, c, o, r, f) {
  if (M.isFunction(r)) return r.call(this, c, o);
  if ((f && (c = o), !!M.isString(c))) {
    if (M.isString(r)) return c.indexOf(r) !== -1;
    if (M.isRegExp(r)) return r.test(c);
  }
}
function r1(u) {
  return u
    .trim()
    .toLowerCase()
    .replace(/([a-z\d])(\w*)/g, (c, o, r) => o.toUpperCase() + r);
}
function o1(u, c) {
  const o = M.toCamelCase(" " + c);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(u, r + o, {
      value: function (f, d, m) {
        return this[r].call(this, c, f, d, m);
      },
      configurable: !0,
    });
  });
}
let zt = class {
  constructor(c) {
    c && this.set(c);
  }
  set(c, o, r) {
    const f = this;
    function d(y, g, p) {
      const S = ju(g);
      if (!S) throw new Error("header name must be a non-empty string");
      const E = M.findKey(f, S);
      (!E || f[E] === void 0 || p === !0 || (p === void 0 && f[E] !== !1)) &&
        (f[E || g] = Rc(y));
    }
    const m = (y, g) => M.forEach(y, (p, S) => d(p, S, g));
    if (M.isPlainObject(c) || c instanceof this.constructor) m(c, o);
    else if (M.isString(c) && (c = c.trim()) && !c1(c)) m(u1(c), o);
    else if (M.isObject(c) && M.isIterable(c)) {
      let y = {},
        g,
        p;
      for (const S of c) {
        if (!M.isArray(S))
          throw TypeError("Object iterator must return a key-value pair");
        y[(p = S[0])] = (g = y[p])
          ? M.isArray(g)
            ? [...g, S[1]]
            : [g, S[1]]
          : S[1];
      }
      m(y, o);
    } else c != null && d(o, c, r);
    return this;
  }
  get(c, o) {
    if (((c = ju(c)), c)) {
      const r = M.findKey(this, c);
      if (r) {
        const f = this[r];
        if (!o) return f;
        if (o === !0) return i1(f);
        if (M.isFunction(o)) return o.call(this, f, r);
        if (M.isRegExp(o)) return o.exec(f);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(c, o) {
    if (((c = ju(c)), c)) {
      const r = M.findKey(this, c);
      return !!(r && this[r] !== void 0 && (!o || cf(this, this[r], r, o)));
    }
    return !1;
  }
  delete(c, o) {
    const r = this;
    let f = !1;
    function d(m) {
      if (((m = ju(m)), m)) {
        const y = M.findKey(r, m);
        y && (!o || cf(r, r[y], y, o)) && (delete r[y], (f = !0));
      }
    }
    return (M.isArray(c) ? c.forEach(d) : d(c), f);
  }
  clear(c) {
    const o = Object.keys(this);
    let r = o.length,
      f = !1;
    for (; r--; ) {
      const d = o[r];
      (!c || cf(this, this[d], d, c, !0)) && (delete this[d], (f = !0));
    }
    return f;
  }
  normalize(c) {
    const o = this,
      r = {};
    return (
      M.forEach(this, (f, d) => {
        const m = M.findKey(r, d);
        if (m) {
          ((o[m] = Rc(f)), delete o[d]);
          return;
        }
        const y = c ? r1(d) : String(d).trim();
        (y !== d && delete o[d], (o[y] = Rc(f)), (r[y] = !0));
      }),
      this
    );
  }
  concat(...c) {
    return this.constructor.concat(this, ...c);
  }
  toJSON(c) {
    const o = Object.create(null);
    return (
      M.forEach(this, (r, f) => {
        r != null && r !== !1 && (o[f] = c && M.isArray(r) ? r.join(", ") : r);
      }),
      o
    );
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([c, o]) => c + ": " + o).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(c) {
    return c instanceof this ? c : new this(c);
  }
  static concat(c, ...o) {
    const r = new this(c);
    return (o.forEach((f) => r.set(f)), r);
  }
  static accessor(c) {
    const r = (this[Kh] = this[Kh] = { accessors: {} }).accessors,
      f = this.prototype;
    function d(m) {
      const y = ju(m);
      r[y] || (o1(f, m), (r[y] = !0));
    }
    return (M.isArray(c) ? c.forEach(d) : d(c), this);
  }
};
zt.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization",
]);
M.reduceDescriptors(zt.prototype, ({ value: u }, c) => {
  let o = c[0].toUpperCase() + c.slice(1);
  return {
    get: () => u,
    set(r) {
      this[o] = r;
    },
  };
});
M.freezeMethods(zt);
function rf(u, c) {
  const o = this || $u,
    r = c || o,
    f = zt.from(r.headers);
  let d = r.data;
  return (
    M.forEach(u, function (y) {
      d = y.call(o, d, f.normalize(), c ? c.status : void 0);
    }),
    f.normalize(),
    d
  );
}
function Xp(u) {
  return !!(u && u.__CANCEL__);
}
let Wu = class extends ie {
  constructor(c, o, r) {
    (super(c ?? "canceled", ie.ERR_CANCELED, o, r),
      (this.name = "CanceledError"),
      (this.__CANCEL__ = !0));
  }
};
function Qp(u, c, o) {
  const r = o.config.validateStatus;
  !o.status || !r || r(o.status)
    ? u(o)
    : c(
        new ie(
          "Request failed with status code " + o.status,
          [ie.ERR_BAD_REQUEST, ie.ERR_BAD_RESPONSE][
            Math.floor(o.status / 100) - 4
          ],
          o.config,
          o.request,
          o,
        ),
      );
}
function f1(u) {
  const c = /^([-+\w]{1,25})(:?\/\/|:)/.exec(u);
  return (c && c[1]) || "";
}
function s1(u, c) {
  u = u || 10;
  const o = new Array(u),
    r = new Array(u);
  let f = 0,
    d = 0,
    m;
  return (
    (c = c !== void 0 ? c : 1e3),
    function (g) {
      const p = Date.now(),
        S = r[d];
      (m || (m = p), (o[f] = g), (r[f] = p));
      let E = d,
        q = 0;
      for (; E !== f; ) ((q += o[E++]), (E = E % u));
      if (((f = (f + 1) % u), f === d && (d = (d + 1) % u), p - m < c)) return;
      const V = S && p - S;
      return V ? Math.round((q * 1e3) / V) : void 0;
    }
  );
}
function d1(u, c) {
  let o = 0,
    r = 1e3 / c,
    f,
    d;
  const m = (p, S = Date.now()) => {
    ((o = S), (f = null), d && (clearTimeout(d), (d = null)), u(...p));
  };
  return [
    (...p) => {
      const S = Date.now(),
        E = S - o;
      E >= r
        ? m(p, S)
        : ((f = p),
          d ||
            (d = setTimeout(() => {
              ((d = null), m(f));
            }, r - E)));
    },
    () => f && m(f),
  ];
}
const Dc = (u, c, o = 3) => {
    let r = 0;
    const f = s1(50, 250);
    return d1((d) => {
      const m = d.loaded,
        y = d.lengthComputable ? d.total : void 0,
        g = m - r,
        p = f(g),
        S = m <= y;
      r = m;
      const E = {
        loaded: m,
        total: y,
        progress: y ? m / y : void 0,
        bytes: g,
        rate: p || void 0,
        estimated: p && y && S ? (y - m) / p : void 0,
        event: d,
        lengthComputable: y != null,
        [c ? "download" : "upload"]: !0,
      };
      u(E);
    }, o);
  },
  Jh = (u, c) => {
    const o = u != null;
    return [(r) => c[0]({ lengthComputable: o, total: u, loaded: r }), c[1]];
  },
  kh =
    (u) =>
    (...c) =>
      M.asap(() => u(...c)),
  m1 = gt.hasStandardBrowserEnv
    ? ((u, c) => (o) => (
        (o = new URL(o, gt.origin)),
        u.protocol === o.protocol &&
          u.host === o.host &&
          (c || u.port === o.port)
      ))(
        new URL(gt.origin),
        gt.navigator && /(msie|trident)/i.test(gt.navigator.userAgent),
      )
    : () => !0,
  h1 = gt.hasStandardBrowserEnv
    ? {
        write(u, c, o, r, f, d, m) {
          if (typeof document > "u") return;
          const y = [`${u}=${encodeURIComponent(c)}`];
          (M.isNumber(o) && y.push(`expires=${new Date(o).toUTCString()}`),
            M.isString(r) && y.push(`path=${r}`),
            M.isString(f) && y.push(`domain=${f}`),
            d === !0 && y.push("secure"),
            M.isString(m) && y.push(`SameSite=${m}`),
            (document.cookie = y.join("; ")));
        },
        read(u) {
          if (typeof document > "u") return null;
          const c = document.cookie.match(
            new RegExp("(?:^|; )" + u + "=([^;]*)"),
          );
          return c ? decodeURIComponent(c[1]) : null;
        },
        remove(u) {
          this.write(u, "", Date.now() - 864e5, "/");
        },
      }
    : {
        write() {},
        read() {
          return null;
        },
        remove() {},
      };
function p1(u) {
  return typeof u != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(u);
}
function y1(u, c) {
  return c ? u.replace(/\/?\/$/, "") + "/" + c.replace(/^\/+/, "") : u;
}
function Vp(u, c, o) {
  let r = !p1(c);
  return u && (r || o == !1) ? y1(u, c) : c;
}
const Fh = (u) => (u instanceof zt ? { ...u } : u);
function Zn(u, c) {
  c = c || {};
  const o = {};
  function r(p, S, E, q) {
    return M.isPlainObject(p) && M.isPlainObject(S)
      ? M.merge.call({ caseless: q }, p, S)
      : M.isPlainObject(S)
        ? M.merge({}, S)
        : M.isArray(S)
          ? S.slice()
          : S;
  }
  function f(p, S, E, q) {
    if (M.isUndefined(S)) {
      if (!M.isUndefined(p)) return r(void 0, p, E, q);
    } else return r(p, S, E, q);
  }
  function d(p, S) {
    if (!M.isUndefined(S)) return r(void 0, S);
  }
  function m(p, S) {
    if (M.isUndefined(S)) {
      if (!M.isUndefined(p)) return r(void 0, p);
    } else return r(void 0, S);
  }
  function y(p, S, E) {
    if (E in c) return r(p, S);
    if (E in u) return r(void 0, p);
  }
  const g = {
    url: d,
    method: d,
    data: d,
    baseURL: m,
    transformRequest: m,
    transformResponse: m,
    paramsSerializer: m,
    timeout: m,
    timeoutMessage: m,
    withCredentials: m,
    withXSRFToken: m,
    adapter: m,
    responseType: m,
    xsrfCookieName: m,
    xsrfHeaderName: m,
    onUploadProgress: m,
    onDownloadProgress: m,
    decompress: m,
    maxContentLength: m,
    maxBodyLength: m,
    beforeRedirect: m,
    transport: m,
    httpAgent: m,
    httpsAgent: m,
    cancelToken: m,
    socketPath: m,
    responseEncoding: m,
    validateStatus: y,
    headers: (p, S, E) => f(Fh(p), Fh(S), E, !0),
  };
  return (
    M.forEach(Object.keys({ ...u, ...c }), function (S) {
      if (S === "__proto__" || S === "constructor" || S === "prototype") return;
      const E = M.hasOwnProp(g, S) ? g[S] : f,
        q = E(u[S], c[S], S);
      (M.isUndefined(q) && E !== y) || (o[S] = q);
    }),
    o
  );
}
const Zp = (u) => {
    const c = Zn({}, u);
    let {
      data: o,
      withXSRFToken: r,
      xsrfHeaderName: f,
      xsrfCookieName: d,
      headers: m,
      auth: y,
    } = c;
    if (
      ((c.headers = m = zt.from(m)),
      (c.url = Yp(
        Vp(c.baseURL, c.url, c.allowAbsoluteUrls),
        u.params,
        u.paramsSerializer,
      )),
      y &&
        m.set(
          "Authorization",
          "Basic " +
            btoa(
              (y.username || "") +
                ":" +
                (y.password ? unescape(encodeURIComponent(y.password)) : ""),
            ),
        ),
      M.isFormData(o))
    ) {
      if (gt.hasStandardBrowserEnv || gt.hasStandardBrowserWebWorkerEnv)
        m.setContentType(void 0);
      else if (M.isFunction(o.getHeaders)) {
        const g = o.getHeaders(),
          p = ["content-type", "content-length"];
        Object.entries(g).forEach(([S, E]) => {
          p.includes(S.toLowerCase()) && m.set(S, E);
        });
      }
    }
    if (
      gt.hasStandardBrowserEnv &&
      (r && M.isFunction(r) && (r = r(c)), r || (r !== !1 && m1(c.url)))
    ) {
      const g = f && d && h1.read(d);
      g && m.set(f, g);
    }
    return c;
  },
  g1 = typeof XMLHttpRequest < "u",
  v1 =
    g1 &&
    function (u) {
      return new Promise(function (o, r) {
        const f = Zp(u);
        let d = f.data;
        const m = zt.from(f.headers).normalize();
        let { responseType: y, onUploadProgress: g, onDownloadProgress: p } = f,
          S,
          E,
          q,
          V,
          O;
        function B() {
          (V && V(),
            O && O(),
            f.cancelToken && f.cancelToken.unsubscribe(S),
            f.signal && f.signal.removeEventListener("abort", S));
        }
        let N = new XMLHttpRequest();
        (N.open(f.method.toUpperCase(), f.url, !0), (N.timeout = f.timeout));
        function K() {
          if (!N) return;
          const Z = zt.from(
              "getAllResponseHeaders" in N && N.getAllResponseHeaders(),
            ),
            ce = {
              data:
                !y || y === "text" || y === "json"
                  ? N.responseText
                  : N.response,
              status: N.status,
              statusText: N.statusText,
              headers: Z,
              config: u,
              request: N,
            };
          (Qp(
            function (J) {
              (o(J), B());
            },
            function (J) {
              (r(J), B());
            },
            ce,
          ),
            (N = null));
        }
        ("onloadend" in N
          ? (N.onloadend = K)
          : (N.onreadystatechange = function () {
              !N ||
                N.readyState !== 4 ||
                (N.status === 0 &&
                  !(N.responseURL && N.responseURL.indexOf("file:") === 0)) ||
                setTimeout(K);
            }),
          (N.onabort = function () {
            N &&
              (r(new ie("Request aborted", ie.ECONNABORTED, u, N)), (N = null));
          }),
          (N.onerror = function (ee) {
            const ce = ee && ee.message ? ee.message : "Network Error",
              ne = new ie(ce, ie.ERR_NETWORK, u, N);
            ((ne.event = ee || null), r(ne), (N = null));
          }),
          (N.ontimeout = function () {
            let ee = f.timeout
              ? "timeout of " + f.timeout + "ms exceeded"
              : "timeout exceeded";
            const ce = f.transitional || Lf;
            (f.timeoutErrorMessage && (ee = f.timeoutErrorMessage),
              r(
                new ie(
                  ee,
                  ce.clarifyTimeoutError ? ie.ETIMEDOUT : ie.ECONNABORTED,
                  u,
                  N,
                ),
              ),
              (N = null));
          }),
          d === void 0 && m.setContentType(null),
          "setRequestHeader" in N &&
            M.forEach(m.toJSON(), function (ee, ce) {
              N.setRequestHeader(ce, ee);
            }),
          M.isUndefined(f.withCredentials) ||
            (N.withCredentials = !!f.withCredentials),
          y && y !== "json" && (N.responseType = f.responseType),
          p && (([q, O] = Dc(p, !0)), N.addEventListener("progress", q)),
          g &&
            N.upload &&
            (([E, V] = Dc(g)),
            N.upload.addEventListener("progress", E),
            N.upload.addEventListener("loadend", V)),
          (f.cancelToken || f.signal) &&
            ((S = (Z) => {
              N &&
                (r(!Z || Z.type ? new Wu(null, u, N) : Z),
                N.abort(),
                (N = null));
            }),
            f.cancelToken && f.cancelToken.subscribe(S),
            f.signal &&
              (f.signal.aborted
                ? S()
                : f.signal.addEventListener("abort", S))));
        const le = f1(f.url);
        if (le && gt.protocols.indexOf(le) === -1) {
          r(new ie("Unsupported protocol " + le + ":", ie.ERR_BAD_REQUEST, u));
          return;
        }
        N.send(d || null);
      });
    },
  b1 = (u, c) => {
    const { length: o } = (u = u ? u.filter(Boolean) : []);
    if (c || o) {
      let r = new AbortController(),
        f;
      const d = function (p) {
        if (!f) {
          ((f = !0), y());
          const S = p instanceof Error ? p : this.reason;
          r.abort(
            S instanceof ie ? S : new Wu(S instanceof Error ? S.message : S),
          );
        }
      };
      let m =
        c &&
        setTimeout(() => {
          ((m = null), d(new ie(`timeout of ${c}ms exceeded`, ie.ETIMEDOUT)));
        }, c);
      const y = () => {
        u &&
          (m && clearTimeout(m),
          (m = null),
          u.forEach((p) => {
            p.unsubscribe
              ? p.unsubscribe(d)
              : p.removeEventListener("abort", d);
          }),
          (u = null));
      };
      u.forEach((p) => p.addEventListener("abort", d));
      const { signal: g } = r;
      return ((g.unsubscribe = () => M.asap(y)), g);
    }
  },
  S1 = function* (u, c) {
    let o = u.byteLength;
    if (o < c) {
      yield u;
      return;
    }
    let r = 0,
      f;
    for (; r < o; ) ((f = r + c), yield u.slice(r, f), (r = f));
  },
  E1 = async function* (u, c) {
    for await (const o of T1(u)) yield* S1(o, c);
  },
  T1 = async function* (u) {
    if (u[Symbol.asyncIterator]) {
      yield* u;
      return;
    }
    const c = u.getReader();
    try {
      for (;;) {
        const { done: o, value: r } = await c.read();
        if (o) break;
        yield r;
      }
    } finally {
      await c.cancel();
    }
  },
  $h = (u, c, o, r) => {
    const f = E1(u, c);
    let d = 0,
      m,
      y = (g) => {
        m || ((m = !0), r && r(g));
      };
    return new ReadableStream(
      {
        async pull(g) {
          try {
            const { done: p, value: S } = await f.next();
            if (p) {
              (y(), g.close());
              return;
            }
            let E = S.byteLength;
            if (o) {
              let q = (d += E);
              o(q);
            }
            g.enqueue(new Uint8Array(S));
          } catch (p) {
            throw (y(p), p);
          }
        },
        cancel(g) {
          return (y(g), f.return());
        },
      },
      { highWaterMark: 2 },
    );
  },
  Wh = 64 * 1024,
  { isFunction: vc } = M,
  A1 = (({ Request: u, Response: c }) => ({ Request: u, Response: c }))(
    M.global,
  ),
  { ReadableStream: Ih, TextEncoder: Ph } = M.global,
  ep = (u, ...c) => {
    try {
      return !!u(...c);
    } catch {
      return !1;
    }
  },
  _1 = (u) => {
    u = M.merge.call({ skipUndefined: !0 }, A1, u);
    const { fetch: c, Request: o, Response: r } = u,
      f = c ? vc(c) : typeof fetch == "function",
      d = vc(o),
      m = vc(r);
    if (!f) return !1;
    const y = f && vc(Ih),
      g =
        f &&
        (typeof Ph == "function"
          ? (
              (O) => (B) =>
                O.encode(B)
            )(new Ph())
          : async (O) => new Uint8Array(await new o(O).arrayBuffer())),
      p =
        d &&
        y &&
        ep(() => {
          let O = !1;
          const B = new o(gt.origin, {
            body: new Ih(),
            method: "POST",
            get duplex() {
              return ((O = !0), "half");
            },
          }).headers.has("Content-Type");
          return O && !B;
        }),
      S = m && y && ep(() => M.isReadableStream(new r("").body)),
      E = { stream: S && ((O) => O.body) };
    f &&
      ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((O) => {
        !E[O] &&
          (E[O] = (B, N) => {
            let K = B && B[O];
            if (K) return K.call(B);
            throw new ie(
              `Response type '${O}' is not supported`,
              ie.ERR_NOT_SUPPORT,
              N,
            );
          });
      });
    const q = async (O) => {
        if (O == null) return 0;
        if (M.isBlob(O)) return O.size;
        if (M.isSpecCompliantForm(O))
          return (
            await new o(gt.origin, { method: "POST", body: O }).arrayBuffer()
          ).byteLength;
        if (M.isArrayBufferView(O) || M.isArrayBuffer(O)) return O.byteLength;
        if ((M.isURLSearchParams(O) && (O = O + ""), M.isString(O)))
          return (await g(O)).byteLength;
      },
      V = async (O, B) => {
        const N = M.toFiniteNumber(O.getContentLength());
        return N ?? q(B);
      };
    return async (O) => {
      let {
          url: B,
          method: N,
          data: K,
          signal: le,
          cancelToken: Z,
          timeout: ee,
          onDownloadProgress: ce,
          onUploadProgress: ne,
          responseType: J,
          headers: ye,
          withCredentials: Ze = "same-origin",
          fetchOptions: vt,
        } = Zp(O),
        Re = c || fetch;
      J = J ? (J + "").toLowerCase() : "text";
      let we = b1([le, Z && Z.toAbortSignal()], ee),
        Ie = null;
      const je =
        we &&
        we.unsubscribe &&
        (() => {
          we.unsubscribe();
        });
      let Le;
      try {
        if (
          ne &&
          p &&
          N !== "get" &&
          N !== "head" &&
          (Le = await V(ye, K)) !== 0
        ) {
          let b = new o(B, { method: "POST", body: K, duplex: "half" }),
            L;
          if (
            (M.isFormData(K) &&
              (L = b.headers.get("content-type")) &&
              ye.setContentType(L),
            b.body)
          ) {
            const [G, k] = Jh(Le, Dc(kh(ne)));
            K = $h(b.body, Wh, G, k);
          }
        }
        M.isString(Ze) || (Ze = Ze ? "include" : "omit");
        const U = d && "credentials" in o.prototype,
          Q = {
            ...vt,
            signal: we,
            method: N.toUpperCase(),
            headers: ye.normalize().toJSON(),
            body: K,
            duplex: "half",
            credentials: U ? Ze : void 0,
          };
        Ie = d && new o(B, Q);
        let te = await (d ? Re(Ie, vt) : Re(B, Q));
        const Ee = S && (J === "stream" || J === "response");
        if (S && (ce || (Ee && je))) {
          const b = {};
          ["status", "statusText", "headers"].forEach(($) => {
            b[$] = te[$];
          });
          const L = M.toFiniteNumber(te.headers.get("content-length")),
            [G, k] = (ce && Jh(L, Dc(kh(ce), !0))) || [];
          te = new r(
            $h(te.body, Wh, G, () => {
              (k && k(), je && je());
            }),
            b,
          );
        }
        J = J || "text";
        let Te = await E[M.findKey(E, J) || "text"](te, O);
        return (
          !Ee && je && je(),
          await new Promise((b, L) => {
            Qp(b, L, {
              data: Te,
              headers: zt.from(te.headers),
              status: te.status,
              statusText: te.statusText,
              config: O,
              request: Ie,
            });
          })
        );
      } catch (U) {
        throw (
          je && je(),
          U && U.name === "TypeError" && /Load failed|fetch/i.test(U.message)
            ? Object.assign(
                new ie("Network Error", ie.ERR_NETWORK, O, Ie, U && U.response),
                { cause: U.cause || U },
              )
            : ie.from(U, U && U.code, O, Ie, U && U.response)
        );
      }
    };
  },
  R1 = new Map(),
  Kp = (u) => {
    let c = (u && u.env) || {};
    const { fetch: o, Request: r, Response: f } = c,
      d = [r, f, o];
    let m = d.length,
      y = m,
      g,
      p,
      S = R1;
    for (; y--; )
      ((g = d[y]),
        (p = S.get(g)),
        p === void 0 && S.set(g, (p = y ? new Map() : _1(c))),
        (S = p));
    return p;
  };
Kp();
const Bf = { http: Xb, xhr: v1, fetch: { get: Kp } };
M.forEach(Bf, (u, c) => {
  if (u) {
    try {
      Object.defineProperty(u, "name", { value: c });
    } catch {}
    Object.defineProperty(u, "adapterName", { value: c });
  }
});
const tp = (u) => `- ${u}`,
  x1 = (u) => M.isFunction(u) || u === null || u === !1;
function O1(u, c) {
  u = M.isArray(u) ? u : [u];
  const { length: o } = u;
  let r, f;
  const d = {};
  for (let m = 0; m < o; m++) {
    r = u[m];
    let y;
    if (
      ((f = r),
      !x1(r) && ((f = Bf[(y = String(r)).toLowerCase()]), f === void 0))
    )
      throw new ie(`Unknown adapter '${y}'`);
    if (f && (M.isFunction(f) || (f = f.get(c)))) break;
    d[y || "#" + m] = f;
  }
  if (!f) {
    const m = Object.entries(d).map(
      ([g, p]) =>
        `adapter ${g} ` +
        (p === !1
          ? "is not supported by the environment"
          : "is not available in the build"),
    );
    let y = o
      ? m.length > 1
        ? `since :
` +
          m.map(tp).join(`
`)
        : " " + tp(m[0])
      : "as no adapter specified";
    throw new ie(
      "There is no suitable adapter to dispatch the request " + y,
      "ERR_NOT_SUPPORT",
    );
  }
  return f;
}
const Jp = { getAdapter: O1, adapters: Bf };
function of(u) {
  if (
    (u.cancelToken && u.cancelToken.throwIfRequested(),
    u.signal && u.signal.aborted)
  )
    throw new Wu(null, u);
}
function lp(u) {
  return (
    of(u),
    (u.headers = zt.from(u.headers)),
    (u.data = rf.call(u, u.transformRequest)),
    ["post", "put", "patch"].indexOf(u.method) !== -1 &&
      u.headers.setContentType("application/x-www-form-urlencoded", !1),
    Jp.getAdapter(
      u.adapter || $u.adapter,
      u,
    )(u).then(
      function (r) {
        return (
          of(u),
          (r.data = rf.call(u, u.transformResponse, r)),
          (r.headers = zt.from(r.headers)),
          r
        );
      },
      function (r) {
        return (
          Xp(r) ||
            (of(u),
            r &&
              r.response &&
              ((r.response.data = rf.call(u, u.transformResponse, r.response)),
              (r.response.headers = zt.from(r.response.headers)))),
          Promise.reject(r)
        );
      },
    )
  );
}
const kp = "1.13.6",
  qc = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach(
  (u, c) => {
    qc[u] = function (r) {
      return typeof r === u || "a" + (c < 1 ? "n " : " ") + u;
    };
  },
);
const np = {};
qc.transitional = function (c, o, r) {
  function f(d, m) {
    return (
      "[Axios v" +
      kp +
      "] Transitional option '" +
      d +
      "'" +
      m +
      (r ? ". " + r : "")
    );
  }
  return (d, m, y) => {
    if (c === !1)
      throw new ie(
        f(m, " has been removed" + (o ? " in " + o : "")),
        ie.ERR_DEPRECATED,
      );
    return (
      o &&
        !np[m] &&
        ((np[m] = !0),
        console.warn(
          f(
            m,
            " has been deprecated since v" +
              o +
              " and will be removed in the near future",
          ),
        )),
      c ? c(d, m, y) : !0
    );
  };
};
qc.spelling = function (c) {
  return (o, r) => (console.warn(`${r} is likely a misspelling of ${c}`), !0);
};
function C1(u, c, o) {
  if (typeof u != "object")
    throw new ie("options must be an object", ie.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(u);
  let f = r.length;
  for (; f-- > 0; ) {
    const d = r[f],
      m = c[d];
    if (m) {
      const y = u[d],
        g = y === void 0 || m(y, d, u);
      if (g !== !0)
        throw new ie("option " + d + " must be " + g, ie.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (o !== !0) throw new ie("Unknown option " + d, ie.ERR_BAD_OPTION);
  }
}
const xc = { assertOptions: C1, validators: qc },
  nl = xc.validators;
let Vn = class {
  constructor(c) {
    ((this.defaults = c || {}),
      (this.interceptors = { request: new Zh(), response: new Zh() }));
  }
  async request(c, o) {
    try {
      return await this._request(c, o);
    } catch (r) {
      if (r instanceof Error) {
        let f = {};
        Error.captureStackTrace
          ? Error.captureStackTrace(f)
          : (f = new Error());
        const d = f.stack ? f.stack.replace(/^.+\n/, "") : "";
        try {
          r.stack
            ? d &&
              !String(r.stack).endsWith(d.replace(/^.+\n.+\n/, "")) &&
              (r.stack +=
                `
` + d)
            : (r.stack = d);
        } catch {}
      }
      throw r;
    }
  }
  _request(c, o) {
    (typeof c == "string" ? ((o = o || {}), (o.url = c)) : (o = c || {}),
      (o = Zn(this.defaults, o)));
    const { transitional: r, paramsSerializer: f, headers: d } = o;
    (r !== void 0 &&
      xc.assertOptions(
        r,
        {
          silentJSONParsing: nl.transitional(nl.boolean),
          forcedJSONParsing: nl.transitional(nl.boolean),
          clarifyTimeoutError: nl.transitional(nl.boolean),
          legacyInterceptorReqResOrdering: nl.transitional(nl.boolean),
        },
        !1,
      ),
      f != null &&
        (M.isFunction(f)
          ? (o.paramsSerializer = { serialize: f })
          : xc.assertOptions(
              f,
              { encode: nl.function, serialize: nl.function },
              !0,
            )),
      o.allowAbsoluteUrls !== void 0 ||
        (this.defaults.allowAbsoluteUrls !== void 0
          ? (o.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls)
          : (o.allowAbsoluteUrls = !0)),
      xc.assertOptions(
        o,
        {
          baseUrl: nl.spelling("baseURL"),
          withXsrfToken: nl.spelling("withXSRFToken"),
        },
        !0,
      ),
      (o.method = (o.method || this.defaults.method || "get").toLowerCase()));
    let m = d && M.merge(d.common, d[o.method]);
    (d &&
      M.forEach(
        ["delete", "get", "head", "post", "put", "patch", "common"],
        (O) => {
          delete d[O];
        },
      ),
      (o.headers = zt.concat(m, d)));
    const y = [];
    let g = !0;
    this.interceptors.request.forEach(function (B) {
      if (typeof B.runWhen == "function" && B.runWhen(o) === !1) return;
      g = g && B.synchronous;
      const N = o.transitional || Lf;
      N && N.legacyInterceptorReqResOrdering
        ? y.unshift(B.fulfilled, B.rejected)
        : y.push(B.fulfilled, B.rejected);
    });
    const p = [];
    this.interceptors.response.forEach(function (B) {
      p.push(B.fulfilled, B.rejected);
    });
    let S,
      E = 0,
      q;
    if (!g) {
      const O = [lp.bind(this), void 0];
      for (
        O.unshift(...y), O.push(...p), q = O.length, S = Promise.resolve(o);
        E < q;
      )
        S = S.then(O[E++], O[E++]);
      return S;
    }
    q = y.length;
    let V = o;
    for (; E < q; ) {
      const O = y[E++],
        B = y[E++];
      try {
        V = O(V);
      } catch (N) {
        B.call(this, N);
        break;
      }
    }
    try {
      S = lp.call(this, V);
    } catch (O) {
      return Promise.reject(O);
    }
    for (E = 0, q = p.length; E < q; ) S = S.then(p[E++], p[E++]);
    return S;
  }
  getUri(c) {
    c = Zn(this.defaults, c);
    const o = Vp(c.baseURL, c.url, c.allowAbsoluteUrls);
    return Yp(o, c.params, c.paramsSerializer);
  }
};
M.forEach(["delete", "get", "head", "options"], function (c) {
  Vn.prototype[c] = function (o, r) {
    return this.request(
      Zn(r || {}, { method: c, url: o, data: (r || {}).data }),
    );
  };
});
M.forEach(["post", "put", "patch"], function (c) {
  function o(r) {
    return function (d, m, y) {
      return this.request(
        Zn(y || {}, {
          method: c,
          headers: r ? { "Content-Type": "multipart/form-data" } : {},
          url: d,
          data: m,
        }),
      );
    };
  }
  ((Vn.prototype[c] = o()), (Vn.prototype[c + "Form"] = o(!0)));
});
let N1 = class Fp {
  constructor(c) {
    if (typeof c != "function")
      throw new TypeError("executor must be a function.");
    let o;
    this.promise = new Promise(function (d) {
      o = d;
    });
    const r = this;
    (this.promise.then((f) => {
      if (!r._listeners) return;
      let d = r._listeners.length;
      for (; d-- > 0; ) r._listeners[d](f);
      r._listeners = null;
    }),
      (this.promise.then = (f) => {
        let d;
        const m = new Promise((y) => {
          (r.subscribe(y), (d = y));
        }).then(f);
        return (
          (m.cancel = function () {
            r.unsubscribe(d);
          }),
          m
        );
      }),
      c(function (d, m, y) {
        r.reason || ((r.reason = new Wu(d, m, y)), o(r.reason));
      }));
  }
  throwIfRequested() {
    if (this.reason) throw this.reason;
  }
  subscribe(c) {
    if (this.reason) {
      c(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(c) : (this._listeners = [c]);
  }
  unsubscribe(c) {
    if (!this._listeners) return;
    const o = this._listeners.indexOf(c);
    o !== -1 && this._listeners.splice(o, 1);
  }
  toAbortSignal() {
    const c = new AbortController(),
      o = (r) => {
        c.abort(r);
      };
    return (
      this.subscribe(o),
      (c.signal.unsubscribe = () => this.unsubscribe(o)),
      c.signal
    );
  }
  static source() {
    let c;
    return {
      token: new Fp(function (f) {
        c = f;
      }),
      cancel: c,
    };
  }
};
function D1(u) {
  return function (o) {
    return u.apply(null, o);
  };
}
function M1(u) {
  return M.isObject(u) && u.isAxiosError === !0;
}
const Tf = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526,
};
Object.entries(Tf).forEach(([u, c]) => {
  Tf[c] = u;
});
function $p(u) {
  const c = new Vn(u),
    o = Np(Vn.prototype.request, c);
  return (
    M.extend(o, Vn.prototype, c, { allOwnKeys: !0 }),
    M.extend(o, c, null, { allOwnKeys: !0 }),
    (o.create = function (f) {
      return $p(Zn(u, f));
    }),
    o
  );
}
const Ve = $p($u);
Ve.Axios = Vn;
Ve.CanceledError = Wu;
Ve.CancelToken = N1;
Ve.isCancel = Xp;
Ve.VERSION = kp;
Ve.toFormData = jc;
Ve.AxiosError = ie;
Ve.Cancel = Ve.CanceledError;
Ve.all = function (c) {
  return Promise.all(c);
};
Ve.spread = D1;
Ve.isAxiosError = M1;
Ve.mergeConfig = Zn;
Ve.AxiosHeaders = zt;
Ve.formToJSON = (u) => Gp(M.isHTMLForm(u) ? new FormData(u) : u);
Ve.getAdapter = Jp.getAdapter;
Ve.HttpStatusCode = Tf;
Ve.default = Ve;
const {
    Axios: CS,
    AxiosError: NS,
    CanceledError: DS,
    isCancel: MS,
    CancelToken: zS,
    VERSION: US,
    all: wS,
    Cancel: LS,
    isAxiosError: HS,
    spread: BS,
    toFormData: jS,
    AxiosHeaders: qS,
    HttpStatusCode: YS,
    formToJSON: GS,
    getAdapter: XS,
    mergeConfig: QS,
  } = Ve,
  jf = Ve.create({ baseURL: "/api", timeout: 15e3 });
async function z1(u) {
  const { data: c } = await jf.get("/categories", { signal: u });
  return c;
}
async function U1(u = 1, c, o) {
  const { data: r } = await jf.get("/movies", {
    params: { page: u, cat_id: c },
    signal: o,
  });
  return r;
}
async function w1(u, c) {
  const { data: o } = await jf.get(`/movies/${u}`, { signal: c });
  return o;
}
const L1 = "https://play.google.com/store/apps/details?id=com.rec30.k1nomir",
  H1 = "https://t.me/kino_mir_online",
  B1 = "kinomirapp@gmail.com";
function Wp() {
  return X.jsx("footer", {
    className: "mt-0 border-t border-white/10 bg-[#050506]/96 sm:mt-0",
    children: X.jsxs("div", {
      className: "mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10",
      children: [
        X.jsxs("div", {
          className:
            "flex flex-col items-start gap-3 lg:flex-row lg:flex-nowrap lg:items-center lg:justify-center lg:gap-3",
          children: [
            X.jsx("a", {
              href: `mailto:${B1}`,
              className:
                "inline-flex min-h-[38px] items-center rounded-full border border-[#2a2a2a] bg-[#171717] px-4 py-1.5 text-[14px] font-normal text-[#ededed] transition hover:border-[#343434] hover:bg-[#1b1b1b] lg:min-h-[38px] lg:px-4 lg:py-1.5 lg:text-[14px]",
              children: "Связаться с нами",
            }),
            X.jsx("a", {
              href: "#",
              className:
                "inline-flex min-h-[38px] items-center rounded-full border border-[#2a2a2a] bg-[#171717] px-4 py-1.5 text-[14px] font-normal text-[#ededed] transition hover:border-[#343434] hover:bg-[#1b1b1b] lg:min-h-[38px] lg:px-4 lg:py-1.5 lg:text-[14px]",
              children: "Политика конфиденциальности",
            }),
            X.jsxs("a", {
              href: H1,
              target: "_blank",
              rel: "noreferrer",
              className:
                "inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#123a50] bg-[#052334] px-4 py-1.5 text-[14px] font-normal text-[#84c2ef] transition hover:border-[#184962] hover:bg-[#072b3f] lg:min-h-[38px] lg:px-4 lg:py-1.5 lg:text-[14px]",
              children: [
                X.jsx("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 24 24",
                  className: "h-[14px] w-[14px]",
                  fill: "currentColor",
                  xmlns: "http://www.w3.org/2000/svg",
                  children: X.jsx("path", {
                    d: "M21.4 4.6a1.8 1.8 0 0 0-2-.3L4.1 10.2a1.8 1.8 0 0 0 .1 3.4l3.6 1.2 1.3 3.9a1.8 1.8 0 0 0 3.2.5l2.2-2.8 3.6 2.7a1.8 1.8 0 0 0 2.8-1.1l2.5-11.6a1.8 1.8 0 0 0-.4-1.8Zm-3.2 2.5-7.7 7a.6.6 0 0 0-.2.3l-.6 2-1-2.5a.6.6 0 0 0-.4-.4l-2.6-.8 12.5-4.7Z",
                  }),
                }),
                "Telegram",
              ],
            }),
            X.jsx("a", {
              href: L1,
              target: "_blank",
              rel: "noreferrer",
              className:
                "inline-flex min-h-[38px] items-center rounded-full border border-[#123a50] bg-[#052334] px-4 py-1.5 text-[14px] font-normal text-[#84c2ef] transition hover:border-[#184962] hover:bg-[#072b3f] lg:min-h-[38px] lg:px-4 lg:py-1.5 lg:text-[14px]",
              children: "Скачать приложение",
            }),
          ],
        }),
        X.jsxs("div", {
          className: "mt-8 text-center text-xs text-white/45",
          children: ["© ", new Date().getFullYear(), " Киномир"],
        }),
      ],
    }),
  });
}
const j1 =
  "data:image/svg+xml,%3csvg%20width='512'%20height='512'%20viewBox='0%200%20512%20512'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20width='512'%20height='512'%20rx='110'%20fill='%23F4F6FA'/%3e%3cpath%20d='M150%20115V398.5L425%20255.5L150%20115Z'%20fill='%23FFFFFF'%20stroke='%23060B59'%20stroke-width='14'%20stroke-linejoin='round'/%3e%3cpath%20d='M420%2095V420'%20stroke='%23060B59'%20stroke-width='20'%20stroke-linecap='round'/%3e%3cpath%20d='M150%20398.5H420'%20stroke='%23060B59'%20stroke-width='14'%20stroke-linecap='round'/%3e%3cpath%20d='M150%20398.5L425%20255.5'%20stroke='%23060B59'%20stroke-width='14'%20stroke-linecap='round'/%3e%3c/svg%3e";
function q1({ categories: u, activeCategory: c, onSelectCategory: o }) {
  const r = D.useRef(null);
  function f(d) {
    const m = r.current;
    !m ||
      !(m.scrollWidth > m.clientWidth) ||
      (d.preventDefault(),
      d.stopPropagation(),
      (m.scrollLeft += d.deltaY + d.deltaX));
  }
  return X.jsx("header", {
    className:
      "fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0a0d15]/88 backdrop-blur-xl",
    children: X.jsx("div", {
      className: "mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-5",
      children: X.jsxs("div", {
        className: "flex flex-col gap-4",
        children: [
          X.jsx("div", {
            className: "flex items-end justify-between gap-4",
            children: X.jsxs("div", {
              className: "fade-up flex items-center gap-3",
              children: [
                X.jsx("img", {
                  src: j1,
                  alt: "Логотип Киномир",
                  className:
                    "h-11 w-11 rounded-xl bg-white p-1 shadow-[0_10px_30px_rgba(12,18,51,0.38)] sm:h-14 sm:w-14",
                  loading: "eager",
                  decoding: "async",
                }),
                X.jsxs("div", {
                  children: [
                    X.jsx("h1", {
                      className:
                        "text-3xl font-black tracking-tight text-white sm:text-5xl",
                      children: "КИНОМИР",
                    }),
                    X.jsx("p", {
                      className: "text-sm text-white/70 sm:text-xl",
                      children: "смотри фильмы без подписки",
                    }),
                  ],
                }),
              ],
            }),
          }),
          X.jsxs("nav", {
            ref: r,
            className:
              "category-scrollbar fade-up -mx-4 flex snap-none gap-2 overflow-x-auto overflow-y-hidden px-2 pb-3 touch-pan-x overscroll-x-contain [overflow-anchor:none] sm:mx-0 sm:snap-x sm:snap-proximity sm:px-0",
            children: [
              X.jsx("button", {
                onClick: () => o(null),
                className: `snap-start whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-transform duration-200 sm:text-base ${c === null ? "border-white bg-white text-black" : "border-white/10 bg-[#171c29] text-white hover:-translate-y-px hover:bg-[#21293a]"}`,
                children: "Все",
              }),
              u.map((d) =>
                X.jsx(
                  "button",
                  {
                    onClick: () => o(d.cid),
                    className: `snap-start whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-transform duration-200 sm:text-base ${c === d.cid ? "border-white bg-white text-black" : "border-white/10 bg-[#171c29] text-white hover:-translate-y-px hover:bg-[#21293a]"}`,
                    children: d.category_name,
                  },
                  d.cid,
                ),
              ),
            ],
          }),
        ],
      }),
    }),
  });
}
const Y1 = D.memo(q1),
  G1 = "https://kino.rec30.ru/upload";
function X1(u) {
  const c = [
    /(?:youtube\.com\/watch\?v=)([A-Za-z0-9_-]{11})/i,
    /(?:youtu\.be\/)([A-Za-z0-9_-]{11})/i,
    /(?:youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/i,
  ];
  for (const o of c) {
    const r = u.match(o);
    if (r?.[1]) return r[1];
  }
  return null;
}
function Q1(u) {
  return u.video_id && u.video_id.length === 11 && u.video_id !== "cda11up"
    ? u.video_id
    : X1(u.video_url);
}
function V1(u) {
  return `${G1}/${u}`;
}
function Z1(u) {
  return `https://i.ytimg.com/vi/${u}/hqdefault.jpg`;
}
function K1(u, c) {
  const o = V1(u.video_thumbnail);
  return [`${o}${o.includes("?") ? "&" : "?"}ctx=${encodeURIComponent(c)}`];
}
function J1({ movie: u, contextKey: c, prioritize: o = !1 }) {
  const r = il(),
    f = D.useMemo(() => K1(u, c), [u, c]),
    [d, m] = D.useState(0),
    [y, g] = D.useState(f[0] ?? "");
  return (
    D.useEffect(() => {
      (m(0), g(f[0] ?? ""));
    }, [f]),
    X.jsx(wc, {
      to: { pathname: `/movie/${u.id}`, search: r.search },
      className:
        "content-auto group fade-up block overflow-hidden rounded-2xl shadow-[0_14px_34px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(0,0,0,0.42)]",
      children: X.jsx("img", {
        src: y,
        alt: u.video_title,
        className:
          "aspect-video w-full object-contain transition duration-500 group-hover:scale-[1.01]",
        loading: "lazy",
        decoding: "async",
        fetchPriority: o ? "high" : "auto",
        onError: () => {
          const p = d + 1;
          p < f.length && (m(p), g(f[p]));
        },
      }),
    })
  );
}
const k1 = D.memo(J1);
function F1({ page: u, totalPages: c, onPageChange: o }) {
  return X.jsxs("div", {
    className: "mt-[30px] flex items-center justify-center gap-3",
    children: [
      X.jsx("button", {
        disabled: u <= 1,
        onClick: () => o(u - 1),
        className:
          "rounded-xl bg-accent px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40",
        children: "Назад",
      }),
      X.jsxs("span", {
        className: "rounded-xl bg-white/10 px-4 py-2 text-sm",
        children: [u, " / ", c],
      }),
      X.jsx("button", {
        disabled: u >= c,
        onClick: () => o(u + 1),
        className:
          "rounded-xl bg-accent px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40",
        children: "Вперед",
      }),
    ],
  });
}
function $1() {
  const [u, c] = kv(),
    [o, r] = D.useState([]),
    [f, d] = D.useState(null),
    [m, y] = D.useState(!1),
    [g, p] = D.useState(null),
    S = D.useRef(new Map()),
    E = Math.max(1, Number(u.get("page") ?? "1") || 1),
    q = u.get("category"),
    V = q ? Number(q) : null,
    O = Number.isFinite(V) && V && V > 0 ? V : null,
    N = `${O ?? "all"}:${E}`,
    K = D.useMemo(() => f?.items ?? [], [f]),
    le = D.useMemo(
      () =>
        O === null
          ? "Все фильмы"
          : (o.find((ne) => ne.cid === O)?.category_name ?? "Категория"),
      [O, o],
    );
  function Z(ne, J) {
    const ye = new URLSearchParams();
    (ne > 1 && ye.set("page", String(ne)),
      J !== null && ye.set("category", String(J)),
      c(ye, { replace: !0 }));
  }
  (D.useEffect(() => {
    const ne = new AbortController();
    return (
      (async () => {
        try {
          const J = await z1(ne.signal);
          r(J);
        } catch (J) {
          Ve.isCancel(J) || p("Не удалось загрузить категории");
        }
      })(),
      () => ne.abort()
    );
  }, []),
    D.useEffect(() => {
      const ne = new AbortController(),
        J = S.current.get(N);
      return J
        ? (d(J), y(!1), p(null), () => ne.abort())
        : ((async () => {
            (y(!0), p(null));
            try {
              const ye = await U1(E, O ?? void 0, ne.signal);
              (S.current.set(N, ye), d(ye));
            } catch (ye) {
              Ve.isCancel(ye) || p("Не удалось загрузить фильмы");
            } finally {
              y(!1);
            }
          })(),
          () => ne.abort());
    }, [O, E, N]),
    D.useEffect(() => {
      if (f && E > f.total_pages) {
        const ne = f.total_pages;
        Z(ne, O);
      }
    }, [O, f, E]));
  function ee(ne) {
    (Z(1, ne), window.scrollTo({ top: 0, behavior: "auto" }));
  }
  function ce(ne) {
    ne !== E && (Z(ne, O), window.scrollTo({ top: 0, behavior: "auto" }));
  }
  return X.jsxs("div", {
    className: "min-h-screen bg-bg text-white",
    children: [
      X.jsx("div", {
        className:
          "pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(700px_460px_at_5%_20%,rgba(60,92,182,0.18),transparent_58%),radial-gradient(580px_360px_at_95%_28%,rgba(30,184,142,0.14),transparent_60%)]",
      }),
      X.jsx(Y1, { categories: o, activeCategory: O, onSelectCategory: ee }),
      X.jsxs("main", {
        className: "mx-auto max-w-7xl px-4 pb-10 pt-44 sm:px-6 sm:pt-[13.5rem]",
        children: [
          X.jsxs("a", {
            href: "https://play.google.com/store/apps/details?id=com.rec30.k1nomir",
            target: "_blank",
            rel: "noreferrer",
            "aria-label": "Скачать приложение в Google Play",
            className:
              "mb-5 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-[#12182a] to-[#0e1322] p-4 transition hover:border-white/20 hover:shadow-[0_12px_34px_rgba(13,19,36,0.55)] sm:mb-6 sm:mt-[6px] sm:p-5",
            children: [
              X.jsxs("div", {
                className: "min-w-0",
                children: [
                  X.jsx("p", {
                    className:
                      "text-[11px] uppercase tracking-[0.14em] text-white/60 sm:text-xs",
                    children: "Приложение Киномир",
                  }),
                  X.jsx("p", {
                    className:
                      "mt-1 text-base font-semibold text-white sm:text-xl",
                    children: "Установите приложение из Google Play",
                  }),
                  X.jsx("p", {
                    className: "mt-1 text-xs text-white/65 sm:text-sm",
                    children:
                      "Открывайте каталог и смотрите фильмы с телефона в один клик",
                  }),
                ],
              }),
              X.jsx("img", {
                src: "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png",
                alt: "Get it on Google Play",
                className: "h-14 w-auto shrink-0 rounded-md sm:h-16",
                loading: "eager",
                decoding: "async",
              }),
            ],
          }),
          X.jsxs("section", {
            className:
              "fade-up mb-5 flex flex-wrap items-end justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:mb-6 sm:p-5",
            children: [
              X.jsxs("div", {
                children: [
                  X.jsx("p", {
                    className:
                      "text-xs uppercase tracking-[0.12em] text-white/60",
                    children: "Каталог",
                  }),
                  X.jsx("h2", {
                    className:
                      "mt-1 text-2xl font-bold leading-tight sm:text-3xl",
                    children: le,
                  }),
                ],
              }),
              X.jsxs("div", {
                className:
                  "rounded-full bg-white/10 px-3 py-1.5 text-xs text-white/80 sm:text-sm",
                children: [
                  "Страница ",
                  f?.page ?? E,
                  f ? ` из ${f.total_pages}` : "",
                ],
              }),
            ],
          }),
          m
            ? X.jsx("div", {
                className:
                  "grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4",
                children: Array.from({ length: 10 }).map((ne, J) =>
                  X.jsx(
                    "div",
                    {
                      className:
                        "aspect-[16/10] animate-pulse rounded-2xl border border-white/5 bg-white/10",
                    },
                    J,
                  ),
                ),
              })
            : X.jsxs(X.Fragment, {
                children: [
                  g &&
                    X.jsx("div", {
                      className:
                        "mb-4 rounded-xl bg-red-500/15 px-4 py-3 text-sm text-red-200",
                      children: g,
                    }),
                  X.jsx("div", {
                    className:
                      "grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4",
                    children: K.map((ne, J) =>
                      X.jsx(
                        k1,
                        { movie: ne, contextKey: N, prioritize: J < 6 },
                        ne.id,
                      ),
                    ),
                  }),
                  f &&
                    f.total_pages > 1 &&
                    X.jsx(F1, {
                      page: E,
                      totalPages: f.total_pages,
                      onPageChange: ce,
                    }),
                ],
              }),
        ],
      }),
      X.jsx(Wp, {}),
    ],
  });
}
const {
  entries: Ip,
  setPrototypeOf: ap,
  isFrozen: W1,
  getPrototypeOf: I1,
  getOwnPropertyDescriptor: P1,
} = Object;
let { freeze: Et, seal: ul, create: Oc } = Object,
  { apply: Af, construct: _f } = typeof Reflect < "u" && Reflect;
Et ||
  (Et = function (c) {
    return c;
  });
ul ||
  (ul = function (c) {
    return c;
  });
Af ||
  (Af = function (c, o) {
    for (
      var r = arguments.length, f = new Array(r > 2 ? r - 2 : 0), d = 2;
      d < r;
      d++
    )
      f[d - 2] = arguments[d];
    return c.apply(o, f);
  });
_f ||
  (_f = function (c) {
    for (
      var o = arguments.length, r = new Array(o > 1 ? o - 1 : 0), f = 1;
      f < o;
      f++
    )
      r[f - 1] = arguments[f];
    return new c(...r);
  });
const bc = Tt(Array.prototype.forEach),
  eS = Tt(Array.prototype.lastIndexOf),
  up = Tt(Array.prototype.pop),
  qu = Tt(Array.prototype.push),
  tS = Tt(Array.prototype.splice),
  Cc = Tt(String.prototype.toLowerCase),
  ff = Tt(String.prototype.toString),
  sf = Tt(String.prototype.match),
  Yu = Tt(String.prototype.replace),
  lS = Tt(String.prototype.indexOf),
  nS = Tt(String.prototype.trim),
  Xt = Tt(Object.prototype.hasOwnProperty),
  St = Tt(RegExp.prototype.test),
  Gu = aS(TypeError);
function Tt(u) {
  return function (c) {
    c instanceof RegExp && (c.lastIndex = 0);
    for (
      var o = arguments.length, r = new Array(o > 1 ? o - 1 : 0), f = 1;
      f < o;
      f++
    )
      r[f - 1] = arguments[f];
    return Af(u, c, r);
  };
}
function aS(u) {
  return function () {
    for (var c = arguments.length, o = new Array(c), r = 0; r < c; r++)
      o[r] = arguments[r];
    return _f(u, o);
  };
}
function me(u, c) {
  let o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Cc;
  ap && ap(u, null);
  let r = c.length;
  for (; r--; ) {
    let f = c[r];
    if (typeof f == "string") {
      const d = o(f);
      d !== f && (W1(c) || (c[r] = d), (f = d));
    }
    u[f] = !0;
  }
  return u;
}
function uS(u) {
  for (let c = 0; c < u.length; c++) Xt(u, c) || (u[c] = null);
  return u;
}
function Sl(u) {
  const c = Oc(null);
  for (const [o, r] of Ip(u))
    Xt(u, o) &&
      (Array.isArray(r)
        ? (c[o] = uS(r))
        : r && typeof r == "object" && r.constructor === Object
          ? (c[o] = Sl(r))
          : (c[o] = r));
  return c;
}
function Xu(u, c) {
  for (; u !== null; ) {
    const r = P1(u, c);
    if (r) {
      if (r.get) return Tt(r.get);
      if (typeof r.value == "function") return Tt(r.value);
    }
    u = I1(u);
  }
  function o() {
    return null;
  }
  return o;
}
const ip = Et([
    "a",
    "abbr",
    "acronym",
    "address",
    "area",
    "article",
    "aside",
    "audio",
    "b",
    "bdi",
    "bdo",
    "big",
    "blink",
    "blockquote",
    "body",
    "br",
    "button",
    "canvas",
    "caption",
    "center",
    "cite",
    "code",
    "col",
    "colgroup",
    "content",
    "data",
    "datalist",
    "dd",
    "decorator",
    "del",
    "details",
    "dfn",
    "dialog",
    "dir",
    "div",
    "dl",
    "dt",
    "element",
    "em",
    "fieldset",
    "figcaption",
    "figure",
    "font",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hgroup",
    "hr",
    "html",
    "i",
    "img",
    "input",
    "ins",
    "kbd",
    "label",
    "legend",
    "li",
    "main",
    "map",
    "mark",
    "marquee",
    "menu",
    "menuitem",
    "meter",
    "nav",
    "nobr",
    "ol",
    "optgroup",
    "option",
    "output",
    "p",
    "picture",
    "pre",
    "progress",
    "q",
    "rp",
    "rt",
    "ruby",
    "s",
    "samp",
    "search",
    "section",
    "select",
    "shadow",
    "slot",
    "small",
    "source",
    "spacer",
    "span",
    "strike",
    "strong",
    "style",
    "sub",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "template",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "tr",
    "track",
    "tt",
    "u",
    "ul",
    "var",
    "video",
    "wbr",
  ]),
  df = Et([
    "svg",
    "a",
    "altglyph",
    "altglyphdef",
    "altglyphitem",
    "animatecolor",
    "animatemotion",
    "animatetransform",
    "circle",
    "clippath",
    "defs",
    "desc",
    "ellipse",
    "enterkeyhint",
    "exportparts",
    "filter",
    "font",
    "g",
    "glyph",
    "glyphref",
    "hkern",
    "image",
    "inputmode",
    "line",
    "lineargradient",
    "marker",
    "mask",
    "metadata",
    "mpath",
    "part",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialgradient",
    "rect",
    "stop",
    "style",
    "switch",
    "symbol",
    "text",
    "textpath",
    "title",
    "tref",
    "tspan",
    "view",
    "vkern",
  ]),
  mf = Et([
    "feBlend",
    "feColorMatrix",
    "feComponentTransfer",
    "feComposite",
    "feConvolveMatrix",
    "feDiffuseLighting",
    "feDisplacementMap",
    "feDistantLight",
    "feDropShadow",
    "feFlood",
    "feFuncA",
    "feFuncB",
    "feFuncG",
    "feFuncR",
    "feGaussianBlur",
    "feImage",
    "feMerge",
    "feMergeNode",
    "feMorphology",
    "feOffset",
    "fePointLight",
    "feSpecularLighting",
    "feSpotLight",
    "feTile",
    "feTurbulence",
  ]),
  iS = Et([
    "animate",
    "color-profile",
    "cursor",
    "discard",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "foreignobject",
    "hatch",
    "hatchpath",
    "mesh",
    "meshgradient",
    "meshpatch",
    "meshrow",
    "missing-glyph",
    "script",
    "set",
    "solidcolor",
    "unknown",
    "use",
  ]),
  hf = Et([
    "math",
    "menclose",
    "merror",
    "mfenced",
    "mfrac",
    "mglyph",
    "mi",
    "mlabeledtr",
    "mmultiscripts",
    "mn",
    "mo",
    "mover",
    "mpadded",
    "mphantom",
    "mroot",
    "mrow",
    "ms",
    "mspace",
    "msqrt",
    "mstyle",
    "msub",
    "msup",
    "msubsup",
    "mtable",
    "mtd",
    "mtext",
    "mtr",
    "munder",
    "munderover",
    "mprescripts",
  ]),
  cS = Et([
    "maction",
    "maligngroup",
    "malignmark",
    "mlongdiv",
    "mscarries",
    "mscarry",
    "msgroup",
    "mstack",
    "msline",
    "msrow",
    "semantics",
    "annotation",
    "annotation-xml",
    "mprescripts",
    "none",
  ]),
  cp = Et(["#text"]),
  rp = Et([
    "accept",
    "action",
    "align",
    "alt",
    "autocapitalize",
    "autocomplete",
    "autopictureinpicture",
    "autoplay",
    "background",
    "bgcolor",
    "border",
    "capture",
    "cellpadding",
    "cellspacing",
    "checked",
    "cite",
    "class",
    "clear",
    "color",
    "cols",
    "colspan",
    "controls",
    "controlslist",
    "coords",
    "crossorigin",
    "datetime",
    "decoding",
    "default",
    "dir",
    "disabled",
    "disablepictureinpicture",
    "disableremoteplayback",
    "download",
    "draggable",
    "enctype",
    "enterkeyhint",
    "exportparts",
    "face",
    "for",
    "headers",
    "height",
    "hidden",
    "high",
    "href",
    "hreflang",
    "id",
    "inert",
    "inputmode",
    "integrity",
    "ismap",
    "kind",
    "label",
    "lang",
    "list",
    "loading",
    "loop",
    "low",
    "max",
    "maxlength",
    "media",
    "method",
    "min",
    "minlength",
    "multiple",
    "muted",
    "name",
    "nonce",
    "noshade",
    "novalidate",
    "nowrap",
    "open",
    "optimum",
    "part",
    "pattern",
    "placeholder",
    "playsinline",
    "popover",
    "popovertarget",
    "popovertargetaction",
    "poster",
    "preload",
    "pubdate",
    "radiogroup",
    "readonly",
    "rel",
    "required",
    "rev",
    "reversed",
    "role",
    "rows",
    "rowspan",
    "spellcheck",
    "scope",
    "selected",
    "shape",
    "size",
    "sizes",
    "slot",
    "span",
    "srclang",
    "start",
    "src",
    "srcset",
    "step",
    "style",
    "summary",
    "tabindex",
    "title",
    "translate",
    "type",
    "usemap",
    "valign",
    "value",
    "width",
    "wrap",
    "xmlns",
    "slot",
  ]),
  pf = Et([
    "accent-height",
    "accumulate",
    "additive",
    "alignment-baseline",
    "amplitude",
    "ascent",
    "attributename",
    "attributetype",
    "azimuth",
    "basefrequency",
    "baseline-shift",
    "begin",
    "bias",
    "by",
    "class",
    "clip",
    "clippathunits",
    "clip-path",
    "clip-rule",
    "color",
    "color-interpolation",
    "color-interpolation-filters",
    "color-profile",
    "color-rendering",
    "cx",
    "cy",
    "d",
    "dx",
    "dy",
    "diffuseconstant",
    "direction",
    "display",
    "divisor",
    "dur",
    "edgemode",
    "elevation",
    "end",
    "exponent",
    "fill",
    "fill-opacity",
    "fill-rule",
    "filter",
    "filterunits",
    "flood-color",
    "flood-opacity",
    "font-family",
    "font-size",
    "font-size-adjust",
    "font-stretch",
    "font-style",
    "font-variant",
    "font-weight",
    "fx",
    "fy",
    "g1",
    "g2",
    "glyph-name",
    "glyphref",
    "gradientunits",
    "gradienttransform",
    "height",
    "href",
    "id",
    "image-rendering",
    "in",
    "in2",
    "intercept",
    "k",
    "k1",
    "k2",
    "k3",
    "k4",
    "kerning",
    "keypoints",
    "keysplines",
    "keytimes",
    "lang",
    "lengthadjust",
    "letter-spacing",
    "kernelmatrix",
    "kernelunitlength",
    "lighting-color",
    "local",
    "marker-end",
    "marker-mid",
    "marker-start",
    "markerheight",
    "markerunits",
    "markerwidth",
    "maskcontentunits",
    "maskunits",
    "max",
    "mask",
    "mask-type",
    "media",
    "method",
    "mode",
    "min",
    "name",
    "numoctaves",
    "offset",
    "operator",
    "opacity",
    "order",
    "orient",
    "orientation",
    "origin",
    "overflow",
    "paint-order",
    "path",
    "pathlength",
    "patterncontentunits",
    "patterntransform",
    "patternunits",
    "points",
    "preservealpha",
    "preserveaspectratio",
    "primitiveunits",
    "r",
    "rx",
    "ry",
    "radius",
    "refx",
    "refy",
    "repeatcount",
    "repeatdur",
    "restart",
    "result",
    "rotate",
    "scale",
    "seed",
    "shape-rendering",
    "slope",
    "specularconstant",
    "specularexponent",
    "spreadmethod",
    "startoffset",
    "stddeviation",
    "stitchtiles",
    "stop-color",
    "stop-opacity",
    "stroke-dasharray",
    "stroke-dashoffset",
    "stroke-linecap",
    "stroke-linejoin",
    "stroke-miterlimit",
    "stroke-opacity",
    "stroke",
    "stroke-width",
    "style",
    "surfacescale",
    "systemlanguage",
    "tabindex",
    "tablevalues",
    "targetx",
    "targety",
    "transform",
    "transform-origin",
    "text-anchor",
    "text-decoration",
    "text-rendering",
    "textlength",
    "type",
    "u1",
    "u2",
    "unicode",
    "values",
    "viewbox",
    "visibility",
    "version",
    "vert-adv-y",
    "vert-origin-x",
    "vert-origin-y",
    "width",
    "word-spacing",
    "wrap",
    "writing-mode",
    "xchannelselector",
    "ychannelselector",
    "x",
    "x1",
    "x2",
    "xmlns",
    "y",
    "y1",
    "y2",
    "z",
    "zoomandpan",
  ]),
  op = Et([
    "accent",
    "accentunder",
    "align",
    "bevelled",
    "close",
    "columnsalign",
    "columnlines",
    "columnspan",
    "denomalign",
    "depth",
    "dir",
    "display",
    "displaystyle",
    "encoding",
    "fence",
    "frame",
    "height",
    "href",
    "id",
    "largeop",
    "length",
    "linethickness",
    "lspace",
    "lquote",
    "mathbackground",
    "mathcolor",
    "mathsize",
    "mathvariant",
    "maxsize",
    "minsize",
    "movablelimits",
    "notation",
    "numalign",
    "open",
    "rowalign",
    "rowlines",
    "rowspacing",
    "rowspan",
    "rspace",
    "rquote",
    "scriptlevel",
    "scriptminsize",
    "scriptsizemultiplier",
    "selection",
    "separator",
    "separators",
    "stretchy",
    "subscriptshift",
    "supscriptshift",
    "symmetric",
    "voffset",
    "width",
    "xmlns",
  ]),
  Sc = Et(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]),
  rS = ul(/\{\{[\w\W]*|[\w\W]*\}\}/gm),
  oS = ul(/<%[\w\W]*|[\w\W]*%>/gm),
  fS = ul(/\$\{[\w\W]*/gm),
  sS = ul(/^data-[\-\w.\u00B7-\uFFFF]+$/),
  dS = ul(/^aria-[\-\w]+$/),
  Pp = ul(
    /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
  ),
  mS = ul(/^(?:\w+script|data):/i),
  hS = ul(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),
  ey = ul(/^html$/i),
  pS = ul(/^[a-z][.\w]*(-[.\w]+)+$/i);
var fp = Object.freeze({
  __proto__: null,
  ARIA_ATTR: dS,
  ATTR_WHITESPACE: hS,
  CUSTOM_ELEMENT: pS,
  DATA_ATTR: sS,
  DOCTYPE_NAME: ey,
  ERB_EXPR: oS,
  IS_ALLOWED_URI: Pp,
  IS_SCRIPT_OR_DATA: mS,
  MUSTACHE_EXPR: rS,
  TMPLIT_EXPR: fS,
});
const Qu = {
    element: 1,
    text: 3,
    progressingInstruction: 7,
    comment: 8,
    document: 9,
  },
  yS = function () {
    return typeof window > "u" ? null : window;
  },
  gS = function (c, o) {
    if (typeof c != "object" || typeof c.createPolicy != "function")
      return null;
    let r = null;
    const f = "data-tt-policy-suffix";
    o && o.hasAttribute(f) && (r = o.getAttribute(f));
    const d = "dompurify" + (r ? "#" + r : "");
    try {
      return c.createPolicy(d, {
        createHTML(m) {
          return m;
        },
        createScriptURL(m) {
          return m;
        },
      });
    } catch {
      return (
        console.warn("TrustedTypes policy " + d + " could not be created."),
        null
      );
    }
  },
  sp = function () {
    return {
      afterSanitizeAttributes: [],
      afterSanitizeElements: [],
      afterSanitizeShadowDOM: [],
      beforeSanitizeAttributes: [],
      beforeSanitizeElements: [],
      beforeSanitizeShadowDOM: [],
      uponSanitizeAttribute: [],
      uponSanitizeElement: [],
      uponSanitizeShadowNode: [],
    };
  };
function ty() {
  let u = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : yS();
  const c = (I) => ty(I);
  if (
    ((c.version = "3.3.3"),
    (c.removed = []),
    !u || !u.document || u.document.nodeType !== Qu.document || !u.Element)
  )
    return ((c.isSupported = !1), c);
  let { document: o } = u;
  const r = o,
    f = r.currentScript,
    {
      DocumentFragment: d,
      HTMLTemplateElement: m,
      Node: y,
      Element: g,
      NodeFilter: p,
      NamedNodeMap: S = u.NamedNodeMap || u.MozNamedAttrMap,
      HTMLFormElement: E,
      DOMParser: q,
      trustedTypes: V,
    } = u,
    O = g.prototype,
    B = Xu(O, "cloneNode"),
    N = Xu(O, "remove"),
    K = Xu(O, "nextSibling"),
    le = Xu(O, "childNodes"),
    Z = Xu(O, "parentNode");
  if (typeof m == "function") {
    const I = o.createElement("template");
    I.content && I.content.ownerDocument && (o = I.content.ownerDocument);
  }
  let ee,
    ce = "";
  const {
      implementation: ne,
      createNodeIterator: J,
      createDocumentFragment: ye,
      getElementsByTagName: Ze,
    } = o,
    { importNode: vt } = r;
  let Re = sp();
  c.isSupported =
    typeof Ip == "function" &&
    typeof Z == "function" &&
    ne &&
    ne.createHTMLDocument !== void 0;
  const {
    MUSTACHE_EXPR: we,
    ERB_EXPR: Ie,
    TMPLIT_EXPR: je,
    DATA_ATTR: Le,
    ARIA_ATTR: U,
    IS_SCRIPT_OR_DATA: Q,
    ATTR_WHITESPACE: te,
    CUSTOM_ELEMENT: Ee,
  } = fp;
  let { IS_ALLOWED_URI: Te } = fp,
    b = null;
  const L = me({}, [...ip, ...df, ...mf, ...hf, ...cp]);
  let G = null;
  const k = me({}, [...rp, ...pf, ...op, ...Sc]);
  let $ = Object.seal(
      Oc(null, {
        tagNameCheck: {
          writable: !0,
          configurable: !1,
          enumerable: !0,
          value: null,
        },
        attributeNameCheck: {
          writable: !0,
          configurable: !1,
          enumerable: !0,
          value: null,
        },
        allowCustomizedBuiltInElements: {
          writable: !0,
          configurable: !1,
          enumerable: !0,
          value: !1,
        },
      }),
    ),
    oe = null,
    be = null;
  const qe = Object.seal(
    Oc(null, {
      tagCheck: { writable: !0, configurable: !1, enumerable: !0, value: null },
      attributeCheck: {
        writable: !0,
        configurable: !1,
        enumerable: !0,
        value: null,
      },
    }),
  );
  let Ye = !0,
    Tl = !0,
    An = !1,
    Kn = !0,
    Al = !1,
    Vt = !0,
    cl = !1,
    _n = !1,
    La = !1,
    _l = !1,
    Fl = !1,
    $l = !1,
    Jn = !0,
    Iu = !1;
  const Yc = "user-content-";
  let ft = !0,
    Rn = !1,
    Rl = {},
    Ut = null;
  const Wl = me({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp",
  ]);
  let Pu = null;
  const Ha = me({}, ["audio", "video", "img", "source", "image", "track"]);
  let Ba = null;
  const ei = me({}, [
      "alt",
      "class",
      "for",
      "id",
      "label",
      "name",
      "pattern",
      "placeholder",
      "role",
      "summary",
      "title",
      "value",
      "style",
      "xmlns",
    ]),
    hl = "http://www.w3.org/1998/Math/MathML",
    ct = "http://www.w3.org/2000/svg",
    rt = "http://www.w3.org/1999/xhtml";
  let Pe = rt,
    ja = !1,
    qa = null;
  const Gc = me({}, [hl, ct, rt], ff);
  let xl = me({}, ["mi", "mo", "mn", "ms", "mtext"]),
    Ol = me({}, ["annotation-xml"]);
  const kn = me({}, ["title", "style", "font", "a", "script"]);
  let wt = null;
  const Fn = ["application/xhtml+xml", "text/html"],
    xn = "text/html";
  let Fe = null,
    Cl = null;
  const Ya = o.createElement("form"),
    Il = function (T) {
      return T instanceof RegExp || T instanceof Function;
    },
    Ga = function () {
      let T =
        arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      if (!(Cl && Cl === T)) {
        if (
          ((!T || typeof T != "object") && (T = {}),
          (T = Sl(T)),
          (wt =
            Fn.indexOf(T.PARSER_MEDIA_TYPE) === -1 ? xn : T.PARSER_MEDIA_TYPE),
          (Fe = wt === "application/xhtml+xml" ? ff : Cc),
          (b = Xt(T, "ALLOWED_TAGS") ? me({}, T.ALLOWED_TAGS, Fe) : L),
          (G = Xt(T, "ALLOWED_ATTR") ? me({}, T.ALLOWED_ATTR, Fe) : k),
          (qa = Xt(T, "ALLOWED_NAMESPACES")
            ? me({}, T.ALLOWED_NAMESPACES, ff)
            : Gc),
          (Ba = Xt(T, "ADD_URI_SAFE_ATTR")
            ? me(Sl(ei), T.ADD_URI_SAFE_ATTR, Fe)
            : ei),
          (Pu = Xt(T, "ADD_DATA_URI_TAGS")
            ? me(Sl(Ha), T.ADD_DATA_URI_TAGS, Fe)
            : Ha),
          (Ut = Xt(T, "FORBID_CONTENTS") ? me({}, T.FORBID_CONTENTS, Fe) : Wl),
          (oe = Xt(T, "FORBID_TAGS") ? me({}, T.FORBID_TAGS, Fe) : Sl({})),
          (be = Xt(T, "FORBID_ATTR") ? me({}, T.FORBID_ATTR, Fe) : Sl({})),
          (Rl = Xt(T, "USE_PROFILES") ? T.USE_PROFILES : !1),
          (Ye = T.ALLOW_ARIA_ATTR !== !1),
          (Tl = T.ALLOW_DATA_ATTR !== !1),
          (An = T.ALLOW_UNKNOWN_PROTOCOLS || !1),
          (Kn = T.ALLOW_SELF_CLOSE_IN_ATTR !== !1),
          (Al = T.SAFE_FOR_TEMPLATES || !1),
          (Vt = T.SAFE_FOR_XML !== !1),
          (cl = T.WHOLE_DOCUMENT || !1),
          (_l = T.RETURN_DOM || !1),
          (Fl = T.RETURN_DOM_FRAGMENT || !1),
          ($l = T.RETURN_TRUSTED_TYPE || !1),
          (La = T.FORCE_BODY || !1),
          (Jn = T.SANITIZE_DOM !== !1),
          (Iu = T.SANITIZE_NAMED_PROPS || !1),
          (ft = T.KEEP_CONTENT !== !1),
          (Rn = T.IN_PLACE || !1),
          (Te = T.ALLOWED_URI_REGEXP || Pp),
          (Pe = T.NAMESPACE || rt),
          (xl = T.MATHML_TEXT_INTEGRATION_POINTS || xl),
          (Ol = T.HTML_INTEGRATION_POINTS || Ol),
          ($ = T.CUSTOM_ELEMENT_HANDLING || {}),
          T.CUSTOM_ELEMENT_HANDLING &&
            Il(T.CUSTOM_ELEMENT_HANDLING.tagNameCheck) &&
            ($.tagNameCheck = T.CUSTOM_ELEMENT_HANDLING.tagNameCheck),
          T.CUSTOM_ELEMENT_HANDLING &&
            Il(T.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) &&
            ($.attributeNameCheck =
              T.CUSTOM_ELEMENT_HANDLING.attributeNameCheck),
          T.CUSTOM_ELEMENT_HANDLING &&
            typeof T.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements ==
              "boolean" &&
            ($.allowCustomizedBuiltInElements =
              T.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements),
          Al && (Tl = !1),
          Fl && (_l = !0),
          Rl &&
            ((b = me({}, cp)),
            (G = Oc(null)),
            Rl.html === !0 && (me(b, ip), me(G, rp)),
            Rl.svg === !0 && (me(b, df), me(G, pf), me(G, Sc)),
            Rl.svgFilters === !0 && (me(b, mf), me(G, pf), me(G, Sc)),
            Rl.mathMl === !0 && (me(b, hf), me(G, op), me(G, Sc))),
          Xt(T, "ADD_TAGS") || (qe.tagCheck = null),
          Xt(T, "ADD_ATTR") || (qe.attributeCheck = null),
          T.ADD_TAGS &&
            (typeof T.ADD_TAGS == "function"
              ? (qe.tagCheck = T.ADD_TAGS)
              : (b === L && (b = Sl(b)), me(b, T.ADD_TAGS, Fe))),
          T.ADD_ATTR &&
            (typeof T.ADD_ATTR == "function"
              ? (qe.attributeCheck = T.ADD_ATTR)
              : (G === k && (G = Sl(G)), me(G, T.ADD_ATTR, Fe))),
          T.ADD_URI_SAFE_ATTR && me(Ba, T.ADD_URI_SAFE_ATTR, Fe),
          T.FORBID_CONTENTS &&
            (Ut === Wl && (Ut = Sl(Ut)), me(Ut, T.FORBID_CONTENTS, Fe)),
          T.ADD_FORBID_CONTENTS &&
            (Ut === Wl && (Ut = Sl(Ut)), me(Ut, T.ADD_FORBID_CONTENTS, Fe)),
          ft && (b["#text"] = !0),
          cl && me(b, ["html", "head", "body"]),
          b.table && (me(b, ["tbody"]), delete oe.tbody),
          T.TRUSTED_TYPES_POLICY)
        ) {
          if (typeof T.TRUSTED_TYPES_POLICY.createHTML != "function")
            throw Gu(
              'TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.',
            );
          if (typeof T.TRUSTED_TYPES_POLICY.createScriptURL != "function")
            throw Gu(
              'TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.',
            );
          ((ee = T.TRUSTED_TYPES_POLICY), (ce = ee.createHTML("")));
        } else
          (ee === void 0 && (ee = gS(V, f)),
            ee !== null && typeof ce == "string" && (ce = ee.createHTML("")));
        (Et && Et(T), (Cl = T));
      }
    },
    Xa = me({}, [...df, ...mf, ...iS]),
    Qa = me({}, [...hf, ...cS]),
    ti = function (T) {
      let Y = Z(T);
      (!Y || !Y.tagName) && (Y = { namespaceURI: Pe, tagName: "template" });
      const F = Cc(T.tagName),
        Oe = Cc(Y.tagName);
      return qa[T.namespaceURI]
        ? T.namespaceURI === ct
          ? Y.namespaceURI === rt
            ? F === "svg"
            : Y.namespaceURI === hl
              ? F === "svg" && (Oe === "annotation-xml" || xl[Oe])
              : !!Xa[F]
          : T.namespaceURI === hl
            ? Y.namespaceURI === rt
              ? F === "math"
              : Y.namespaceURI === ct
                ? F === "math" && Ol[Oe]
                : !!Qa[F]
            : T.namespaceURI === rt
              ? (Y.namespaceURI === ct && !Ol[Oe]) ||
                (Y.namespaceURI === hl && !xl[Oe])
                ? !1
                : !Qa[F] && (kn[F] || !Xa[F])
              : !!(wt === "application/xhtml+xml" && qa[T.namespaceURI])
        : !1;
    },
    At = function (T) {
      qu(c.removed, { element: T });
      try {
        Z(T).removeChild(T);
      } catch {
        N(T);
      }
    },
    rl = function (T, Y) {
      try {
        qu(c.removed, { attribute: Y.getAttributeNode(T), from: Y });
      } catch {
        qu(c.removed, { attribute: null, from: Y });
      }
      if ((Y.removeAttribute(T), T === "is"))
        if (_l || Fl)
          try {
            At(Y);
          } catch {}
        else
          try {
            Y.setAttribute(T, "");
          } catch {}
    },
    Va = function (T) {
      let Y = null,
        F = null;
      if (La) T = "<remove></remove>" + T;
      else {
        const de = sf(T, /^[\r\n\t ]+/);
        F = de && de[0];
      }
      wt === "application/xhtml+xml" &&
        Pe === rt &&
        (T =
          '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' +
          T +
          "</body></html>");
      const Oe = ee ? ee.createHTML(T) : T;
      if (Pe === rt)
        try {
          Y = new q().parseFromString(Oe, wt);
        } catch {}
      if (!Y || !Y.documentElement) {
        Y = ne.createDocument(Pe, "template", null);
        try {
          Y.documentElement.innerHTML = ja ? ce : Oe;
        } catch {}
      }
      const Ke = Y.body || Y.documentElement;
      return (
        T &&
          F &&
          Ke.insertBefore(o.createTextNode(F), Ke.childNodes[0] || null),
        Pe === rt
          ? Ze.call(Y, cl ? "html" : "body")[0]
          : cl
            ? Y.documentElement
            : Ke
      );
    },
    Za = function (T) {
      return J.call(
        T.ownerDocument || T,
        T,
        p.SHOW_ELEMENT |
          p.SHOW_COMMENT |
          p.SHOW_TEXT |
          p.SHOW_PROCESSING_INSTRUCTION |
          p.SHOW_CDATA_SECTION,
        null,
      );
    },
    Zt = function (T) {
      return (
        T instanceof E &&
        (typeof T.nodeName != "string" ||
          typeof T.textContent != "string" ||
          typeof T.removeChild != "function" ||
          !(T.attributes instanceof S) ||
          typeof T.removeAttribute != "function" ||
          typeof T.setAttribute != "function" ||
          typeof T.namespaceURI != "string" ||
          typeof T.insertBefore != "function" ||
          typeof T.hasChildNodes != "function")
      );
    },
    et = function (T) {
      return typeof y == "function" && T instanceof y;
    };
  function Ge(I, T, Y) {
    bc(I, (F) => {
      F.call(c, T, Y, Cl);
    });
  }
  const Nl = function (T) {
      let Y = null;
      if ((Ge(Re.beforeSanitizeElements, T, null), Zt(T))) return (At(T), !0);
      const F = Fe(T.nodeName);
      if (
        (Ge(Re.uponSanitizeElement, T, { tagName: F, allowedTags: b }),
        (Vt &&
          T.hasChildNodes() &&
          !et(T.firstElementChild) &&
          St(/<[/\w!]/g, T.innerHTML) &&
          St(/<[/\w!]/g, T.textContent)) ||
          T.nodeType === Qu.progressingInstruction ||
          (Vt && T.nodeType === Qu.comment && St(/<[/\w]/g, T.data)))
      )
        return (At(T), !0);
      if (
        !(qe.tagCheck instanceof Function && qe.tagCheck(F)) &&
        (!b[F] || oe[F])
      ) {
        if (
          !oe[F] &&
          li(F) &&
          (($.tagNameCheck instanceof RegExp && St($.tagNameCheck, F)) ||
            ($.tagNameCheck instanceof Function && $.tagNameCheck(F)))
        )
          return !1;
        if (ft && !Ut[F]) {
          const Oe = Z(T) || T.parentNode,
            Ke = le(T) || T.childNodes;
          if (Ke && Oe) {
            const de = Ke.length;
            for (let st = de - 1; st >= 0; --st) {
              const Kt = B(Ke[st], !0);
              ((Kt.__removalCount = (T.__removalCount || 0) + 1),
                Oe.insertBefore(Kt, K(T)));
            }
          }
        }
        return (At(T), !0);
      }
      return (T instanceof g && !ti(T)) ||
        ((F === "noscript" || F === "noembed" || F === "noframes") &&
          St(/<\/no(script|embed|frames)/i, T.innerHTML))
        ? (At(T), !0)
        : (Al &&
            T.nodeType === Qu.text &&
            ((Y = T.textContent),
            bc([we, Ie, je], (Oe) => {
              Y = Yu(Y, Oe, " ");
            }),
            T.textContent !== Y &&
              (qu(c.removed, { element: T.cloneNode() }), (T.textContent = Y))),
          Ge(Re.afterSanitizeElements, T, null),
          !1);
    },
    $n = function (T, Y, F) {
      if (be[Y] || (Jn && (Y === "id" || Y === "name") && (F in o || F in Ya)))
        return !1;
      if (!(Tl && !be[Y] && St(Le, Y))) {
        if (!(Ye && St(U, Y))) {
          if (
            !(qe.attributeCheck instanceof Function && qe.attributeCheck(Y, T))
          ) {
            if (!G[Y] || be[Y]) {
              if (
                !(
                  (li(T) &&
                    (($.tagNameCheck instanceof RegExp &&
                      St($.tagNameCheck, T)) ||
                      ($.tagNameCheck instanceof Function &&
                        $.tagNameCheck(T))) &&
                    (($.attributeNameCheck instanceof RegExp &&
                      St($.attributeNameCheck, Y)) ||
                      ($.attributeNameCheck instanceof Function &&
                        $.attributeNameCheck(Y, T)))) ||
                  (Y === "is" &&
                    $.allowCustomizedBuiltInElements &&
                    (($.tagNameCheck instanceof RegExp &&
                      St($.tagNameCheck, F)) ||
                      ($.tagNameCheck instanceof Function &&
                        $.tagNameCheck(F))))
                )
              )
                return !1;
            } else if (!Ba[Y]) {
              if (!St(Te, Yu(F, te, ""))) {
                if (
                  !(
                    (Y === "src" || Y === "xlink:href" || Y === "href") &&
                    T !== "script" &&
                    lS(F, "data:") === 0 &&
                    Pu[T]
                  )
                ) {
                  if (!(An && !St(Q, Yu(F, te, "")))) {
                    if (F) return !1;
                  }
                }
              }
            }
          }
        }
      }
      return !0;
    },
    li = function (T) {
      return T !== "annotation-xml" && sf(T, Ee);
    },
    ni = function (T) {
      Ge(Re.beforeSanitizeAttributes, T, null);
      const { attributes: Y } = T;
      if (!Y || Zt(T)) return;
      const F = {
        attrName: "",
        attrValue: "",
        keepAttr: !0,
        allowedAttributes: G,
        forceKeepAttr: void 0,
      };
      let Oe = Y.length;
      for (; Oe--; ) {
        const Ke = Y[Oe],
          { name: de, namespaceURI: st, value: Kt } = Ke,
          _t = Fe(de),
          pl = Kt;
        let ut = de === "value" ? pl : nS(pl);
        if (
          ((F.attrName = _t),
          (F.attrValue = ut),
          (F.keepAttr = !0),
          (F.forceKeepAttr = void 0),
          Ge(Re.uponSanitizeAttribute, T, F),
          (ut = F.attrValue),
          Iu && (_t === "id" || _t === "name") && (rl(de, T), (ut = Yc + ut)),
          Vt &&
            St(
              /((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i,
              ut,
            ))
        ) {
          rl(de, T);
          continue;
        }
        if (_t === "attributename" && sf(ut, "href")) {
          rl(de, T);
          continue;
        }
        if (F.forceKeepAttr) continue;
        if (!F.keepAttr) {
          rl(de, T);
          continue;
        }
        if (!Kn && St(/\/>/i, ut)) {
          rl(de, T);
          continue;
        }
        Al &&
          bc([we, Ie, je], (Ja) => {
            ut = Yu(ut, Ja, " ");
          });
        const Ka = Fe(T.nodeName);
        if (!$n(Ka, _t, ut)) {
          rl(de, T);
          continue;
        }
        if (
          ee &&
          typeof V == "object" &&
          typeof V.getAttributeType == "function" &&
          !st
        )
          switch (V.getAttributeType(Ka, _t)) {
            case "TrustedHTML": {
              ut = ee.createHTML(ut);
              break;
            }
            case "TrustedScriptURL": {
              ut = ee.createScriptURL(ut);
              break;
            }
          }
        if (ut !== pl)
          try {
            (st ? T.setAttributeNS(st, de, ut) : T.setAttribute(de, ut),
              Zt(T) ? At(T) : up(c.removed));
          } catch {
            rl(de, T);
          }
      }
      Ge(Re.afterSanitizeAttributes, T, null);
    },
    ai = function I(T) {
      let Y = null;
      const F = Za(T);
      for (Ge(Re.beforeSanitizeShadowDOM, T, null); (Y = F.nextNode()); )
        (Ge(Re.uponSanitizeShadowNode, Y, null),
          Nl(Y),
          ni(Y),
          Y.content instanceof d && I(Y.content));
      Ge(Re.afterSanitizeShadowDOM, T, null);
    };
  return (
    (c.sanitize = function (I) {
      let T =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
        Y = null,
        F = null,
        Oe = null,
        Ke = null;
      if (((ja = !I), ja && (I = "<!-->"), typeof I != "string" && !et(I)))
        if (typeof I.toString == "function") {
          if (((I = I.toString()), typeof I != "string"))
            throw Gu("dirty is not a string, aborting");
        } else throw Gu("toString is not a function");
      if (!c.isSupported) return I;
      if (
        (_n || Ga(T), (c.removed = []), typeof I == "string" && (Rn = !1), Rn)
      ) {
        if (I.nodeName) {
          const Kt = Fe(I.nodeName);
          if (!b[Kt] || oe[Kt])
            throw Gu("root node is forbidden and cannot be sanitized in-place");
        }
      } else if (I instanceof y)
        ((Y = Va("<!---->")),
          (F = Y.ownerDocument.importNode(I, !0)),
          (F.nodeType === Qu.element && F.nodeName === "BODY") ||
          F.nodeName === "HTML"
            ? (Y = F)
            : Y.appendChild(F));
      else {
        if (!_l && !Al && !cl && I.indexOf("<") === -1)
          return ee && $l ? ee.createHTML(I) : I;
        if (((Y = Va(I)), !Y)) return _l ? null : $l ? ce : "";
      }
      Y && La && At(Y.firstChild);
      const de = Za(Rn ? I : Y);
      for (; (Oe = de.nextNode()); )
        (Nl(Oe), ni(Oe), Oe.content instanceof d && ai(Oe.content));
      if (Rn) return I;
      if (_l) {
        if (Fl)
          for (Ke = ye.call(Y.ownerDocument); Y.firstChild; )
            Ke.appendChild(Y.firstChild);
        else Ke = Y;
        return (
          (G.shadowroot || G.shadowrootmode) && (Ke = vt.call(r, Ke, !0)),
          Ke
        );
      }
      let st = cl ? Y.outerHTML : Y.innerHTML;
      return (
        cl &&
          b["!doctype"] &&
          Y.ownerDocument &&
          Y.ownerDocument.doctype &&
          Y.ownerDocument.doctype.name &&
          St(ey, Y.ownerDocument.doctype.name) &&
          (st =
            "<!DOCTYPE " +
            Y.ownerDocument.doctype.name +
            `>
` +
            st),
        Al &&
          bc([we, Ie, je], (Kt) => {
            st = Yu(st, Kt, " ");
          }),
        ee && $l ? ee.createHTML(st) : st
      );
    }),
    (c.setConfig = function () {
      let I =
        arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      (Ga(I), (_n = !0));
    }),
    (c.clearConfig = function () {
      ((Cl = null), (_n = !1));
    }),
    (c.isValidAttribute = function (I, T, Y) {
      Cl || Ga({});
      const F = Fe(I),
        Oe = Fe(T);
      return $n(F, Oe, Y);
    }),
    (c.addHook = function (I, T) {
      typeof T == "function" && qu(Re[I], T);
    }),
    (c.removeHook = function (I, T) {
      if (T !== void 0) {
        const Y = eS(Re[I], T);
        return Y === -1 ? void 0 : tS(Re[I], Y, 1)[0];
      }
      return up(Re[I]);
    }),
    (c.removeHooks = function (I) {
      Re[I] = [];
    }),
    (c.removeAllHooks = function () {
      Re = sp();
    }),
    c
  );
}
var vS = ty();
const bS = [
  "youtube.com",
  "www.youtube.com",
  "youtu.be",
  "vk.com",
  "ok.ru",
  "rutube.ru",
];
function SS(u) {
  return vS.sanitize(u, {
    USE_PROFILES: { html: !0 },
    FORBID_TAGS: ["script", "style", "iframe", "object", "embed"],
    FORBID_ATTR: ["onerror", "onclick", "onload", "onmouseover", "style"],
  });
}
function ES(u) {
  try {
    const c = new URL(u),
      o = c.hostname.toLowerCase(),
      r = bS.some((d) => o === d || o.endsWith(`.${d}`)),
      f = c.protocol === "https:" || c.protocol === "http:";
    return !r || !f ? "about:blank" : c.toString();
  } catch {
    return "about:blank";
  }
}
function TS(u) {
  if (!u) return null;
  const c = Number(u);
  return !Number.isInteger(c) || c <= 0 ? null : c;
}
function AS() {
  const { id: u } = lv(),
    c = il(),
    o = D.useMemo(() => TS(u), [u]),
    [r, f] = D.useState(null),
    [d, m] = D.useState(!0),
    [y, g] = D.useState(null);
  return (
    D.useEffect(() => {
      if (!o) {
        (f(null), m(!1), g("Некорректный ID фильма"));
        return;
      }
      const p = new AbortController();
      return (
        (async () => {
          (m(!0), g(null));
          try {
            const S = await w1(o, p.signal);
            f(S);
          } catch (S) {
            Ve.isCancel(S) || (f(null), g("Не удалось загрузить фильм"));
          } finally {
            m(!1);
          }
        })(),
        () => p.abort()
      );
    }, [o]),
    X.jsxs("div", {
      className: "min-h-screen bg-bg text-white",
      children: [
        X.jsx("div", {
          className:
            "pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(640px_360px_at_10%_12%,rgba(61,122,205,0.2),transparent_62%),radial-gradient(620px_340px_at_88%_14%,rgba(43,184,126,0.14),transparent_60%)]",
        }),
        X.jsxs("main", {
          className: "mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6",
          children: [
            X.jsxs(wc, {
              to: { pathname: "/", search: c.search },
              className:
                "fade-up mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm transition hover:bg-white/20",
              children: [
                X.jsx("svg", {
                  "aria-hidden": "true",
                  viewBox: "0 0 20 20",
                  className: "h-4 w-4",
                  fill: "none",
                  xmlns: "http://www.w3.org/2000/svg",
                  children: X.jsx("path", {
                    d: "M12.5 4.5L7 10L12.5 15.5",
                    stroke: "currentColor",
                    strokeWidth: "1.8",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }),
                }),
                "Назад",
              ],
            }),
            d &&
              X.jsx("div", {
                className:
                  "h-72 animate-pulse rounded-2xl border border-white/10 bg-white/10 sm:h-[32rem]",
              }),
            !d &&
              y &&
              X.jsx("div", {
                className:
                  "rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200",
                children: y,
              }),
            !d &&
              r &&
              X.jsxs("div", {
                className:
                  "lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] lg:gap-6",
                children: [
                  X.jsx("div", {
                    className:
                      "fade-up overflow-hidden rounded-2xl border border-white/10 bg-black",
                    children: X.jsx("iframe", {
                      src: ES(r.video_url),
                      title: r.video_title,
                      className: "aspect-video w-full",
                      allow:
                        "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share",
                      allowFullScreen: !0,
                    }),
                  }),
                  X.jsx("aside", {
                    className: "hidden lg:block lg:self-stretch",
                    children: X.jsx("div", {
                      className:
                        "h-full rounded-2xl border border-white/10 bg-white/5",
                    }),
                  }),
                  X.jsxs("section", {
                    className:
                      "fade-up mt-6 rounded-2xl border border-white/10 bg-[#151b2a]/95 p-5 sm:p-6 lg:col-span-2",
                    children: [
                      X.jsx("h1", {
                        className:
                          "text-2xl font-bold leading-tight sm:text-3xl",
                        children: r.video_title,
                      }),
                      X.jsxs("div", {
                        className: "mt-3 flex flex-wrap gap-2",
                        children: [
                          X.jsx("span", {
                            className:
                              "rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.08em] text-white/80",
                            children: r.category_name,
                          }),
                          X.jsx("span", {
                            className:
                              "rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.08em] text-white/80",
                            children: r.video_duration,
                          }),
                        ],
                      }),
                      X.jsx("div", {
                        className:
                          "mt-5 space-y-4 text-sm leading-relaxed text-white/90 sm:text-base [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:text-white",
                        dangerouslySetInnerHTML: {
                          __html: SS(r.video_description),
                        },
                      }),
                    ],
                  }),
                ],
              }),
          ],
        }),
        X.jsx(Wp, {}),
      ],
    })
  );
}
function _S() {
  return X.jsxs(vv, {
    children: [
      X.jsx(Ec, { path: "/", element: X.jsx($1, {}) }),
      X.jsx(Ec, { path: "/movie/:id", element: X.jsx(AS, {}) }),
      X.jsx(Ec, { path: "*", element: X.jsx(yv, { to: "/", replace: !0 }) }),
    ],
  });
}
b0.createRoot(document.getElementById("root")).render(
  X.jsx(D.StrictMode, { children: X.jsx(Qv, { children: X.jsx(_S, {}) }) }),
);
