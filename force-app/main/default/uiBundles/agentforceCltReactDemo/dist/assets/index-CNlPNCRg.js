(function () {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload")) return;
  for (const c of document.querySelectorAll('link[rel="modulepreload"]')) o(c);
  new MutationObserver((c) => {
    for (const d of c)
      if (d.type === "childList")
        for (const p of d.addedNodes)
          p.tagName === "LINK" && p.rel === "modulepreload" && o(p);
  }).observe(document, { childList: !0, subtree: !0 });
  function u(c) {
    const d = {};
    return (
      c.integrity && (d.integrity = c.integrity),
      c.referrerPolicy && (d.referrerPolicy = c.referrerPolicy),
      c.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : c.crossOrigin === "anonymous"
          ? (d.credentials = "omit")
          : (d.credentials = "same-origin"),
      d
    );
  }
  function o(c) {
    if (c.ep) return;
    c.ep = !0;
    const d = u(c);
    fetch(c.href, d);
  }
})();
var Rc = { exports: {} },
  Ll = {};
var kp;
function SE() {
  if (kp) return Ll;
  kp = 1;
  var l = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.fragment");
  function u(o, c, d) {
    var p = null;
    if (
      (d !== void 0 && (p = "" + d),
      c.key !== void 0 && (p = "" + c.key),
      "key" in c)
    ) {
      d = {};
      for (var O in c) O !== "key" && (d[O] = c[O]);
    } else d = c;
    return (
      (c = d.ref),
      { $$typeof: l, type: o, key: p, ref: c !== void 0 ? c : null, props: d }
    );
  }
  return ((Ll.Fragment = i), (Ll.jsx = u), (Ll.jsxs = u), Ll);
}
var Xp;
function TE() {
  return (Xp || ((Xp = 1), (Rc.exports = SE())), Rc.exports);
}
var z = TE(),
  xc = { exports: {} },
  te = {};
var Zp;
function OE() {
  if (Zp) return te;
  Zp = 1;
  var l = Symbol.for("react.transitional.element"),
    i = Symbol.for("react.portal"),
    u = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    c = Symbol.for("react.profiler"),
    d = Symbol.for("react.consumer"),
    p = Symbol.for("react.context"),
    O = Symbol.for("react.forward_ref"),
    N = Symbol.for("react.suspense"),
    M = Symbol.for("react.memo"),
    C = Symbol.for("react.lazy"),
    S = Symbol.for("react.activity"),
    D = Symbol.for("react.view_transition"),
    k = Symbol.iterator;
  function X(g) {
    return g === null || typeof g != "object"
      ? null
      : ((g = (k && g[k]) || g["@@iterator"]),
        typeof g == "function" ? g : null);
  }
  var I = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {}
    },
    F = Object.assign,
    ge = {};
  function ne(g, U, Z) {
    ((this.props = g),
      (this.context = U),
      (this.refs = ge),
      (this.updater = Z || I));
  }
  ((ne.prototype.isReactComponent = {}),
    (ne.prototype.setState = function (g, U) {
      if (typeof g != "object" && typeof g != "function" && g != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, g, U, "setState");
    }),
    (ne.prototype.forceUpdate = function (g) {
      this.updater.enqueueForceUpdate(this, g, "forceUpdate");
    }));
  function j() {}
  j.prototype = ne.prototype;
  function B(g, U, Z) {
    ((this.props = g),
      (this.context = U),
      (this.refs = ge),
      (this.updater = Z || I));
  }
  var xe = (B.prototype = new j());
  ((xe.constructor = B), F(xe, ne.prototype), (xe.isPureReactComponent = !0));
  var qe = Array.isArray;
  function le() {}
  var ve = { H: null, A: null, T: null, S: null },
    tn = Object.prototype.hasOwnProperty;
  function Lt(g, U, Z) {
    var K = Z.ref;
    return {
      $$typeof: l,
      type: g,
      key: U,
      ref: K !== void 0 ? K : null,
      props: Z
    };
  }
  function jt(g, U) {
    return Lt(g.type, U, g.props);
  }
  function Tt(g) {
    return typeof g == "object" && g !== null && g.$$typeof === l;
  }
  function Hn(g) {
    var U = { "=": "=0", ":": "=2" };
    return (
      "$" +
      g.replace(/[=:]/g, function (Z) {
        return U[Z];
      })
    );
  }
  var ha = /\/+/g;
  function Je(g, U) {
    return typeof g == "object" && g !== null && g.key != null
      ? Hn("" + g.key)
      : U.toString(36);
  }
  function H(g) {
    switch (g.status) {
      case "fulfilled":
        return g.value;
      case "rejected":
        throw g.reason;
      default:
        switch (
          (typeof g.status == "string"
            ? g.then(le, le)
            : ((g.status = "pending"),
              g.then(
                function (U) {
                  g.status === "pending" &&
                    ((g.status = "fulfilled"), (g.value = U));
                },
                function (U) {
                  g.status === "pending" &&
                    ((g.status = "rejected"), (g.reason = U));
                }
              )),
          g.status)
        ) {
          case "fulfilled":
            return g.value;
          case "rejected":
            throw g.reason;
        }
    }
    throw g;
  }
  function P(g, U, Z, K, me) {
    var pe = typeof g;
    (pe === "undefined" || pe === "boolean") && (g = null);
    var Ee = !1;
    if (g === null) Ee = !0;
    else
      switch (pe) {
        case "bigint":
        case "string":
        case "number":
          Ee = !0;
          break;
        case "object":
          switch (g.$$typeof) {
            case l:
            case i:
              Ee = !0;
              break;
            case C:
              return ((Ee = g._init), P(Ee(g._payload), U, Z, K, me));
          }
      }
    if (Ee)
      return (
        (me = me(g)),
        (Ee = K === "" ? "." + Je(g, 0) : K),
        qe(me)
          ? ((Z = ""),
            Ee != null && (Z = Ee.replace(ha, "$&/") + "/"),
            P(me, U, Z, "", function (bn) {
              return bn;
            }))
          : me != null &&
            (Tt(me) &&
              (me = jt(
                me,
                Z +
                  (me.key == null || (g && g.key === me.key)
                    ? ""
                    : ("" + me.key).replace(ha, "$&/") + "/") +
                  Ee
              )),
            U.push(me)),
        1
      );
    Ee = 0;
    var Y = K === "" ? "." : K + ":";
    if (qe(g))
      for (var ee = 0; ee < g.length; ee++)
        ((K = g[ee]), (pe = Y + Je(K, ee)), (Ee += P(K, U, Z, pe, me)));
    else if (((ee = X(g)), typeof ee == "function"))
      for (g = ee.call(g), ee = 0; !(K = g.next()).done;)
        ((K = K.value), (pe = Y + Je(K, ee++)), (Ee += P(K, U, Z, pe, me)));
    else if (pe === "object") {
      if (typeof g.then == "function") return P(H(g), U, Z, K, me);
      throw (
        (U = String(g)),
        Error(
          "Objects are not valid as a React child (found: " +
            (U === "[object Object]"
              ? "object with keys {" + Object.keys(g).join(", ") + "}"
              : U) +
            "). If you meant to render a collection of children, use an array instead."
        )
      );
    }
    return Ee;
  }
  function W(g, U, Z) {
    if (g == null) return g;
    var K = [],
      me = 0;
    return (
      P(g, K, "", "", function (pe) {
        return U.call(Z, pe, me++);
      }),
      K
    );
  }
  function Ce(g) {
    if (g._status === -1) {
      var U = g._result,
        Z = U();
      (Z.then(
        function (K) {
          (g._status === 0 || g._status === -1) &&
            ((g._status = 1),
            (g._result = K),
            Z.status === void 0 && ((Z.status = "fulfilled"), (Z.value = K)));
        },
        function (K) {
          (g._status === 0 || g._status === -1) &&
            ((g._status = 2),
            (g._result = K),
            Z.status === void 0 && ((Z.status = "rejected"), (Z.reason = K)));
        }
      ),
        g._status === -1 && ((g._status = 0), (g._result = Z)));
    }
    if (g._status === 1) return g._result.default;
    throw g._result;
  }
  var Se =
    typeof reportError == "function"
      ? reportError
      : function (g) {
          if (
            typeof window == "object" &&
            typeof window.ErrorEvent == "function"
          ) {
            var U = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof g == "object" &&
                g !== null &&
                typeof g.message == "string"
                  ? String(g.message)
                  : String(g),
              error: g
            });
            if (!window.dispatchEvent(U)) return;
          } else if (
            typeof process == "object" &&
            typeof process.emit == "function"
          ) {
            process.emit("uncaughtException", g);
            return;
          }
          console.error(g);
        };
  function Xt(g) {
    var U = ve.T,
      Z = {};
    ((Z.types = U !== null ? U.types : null), (ve.T = Z));
    try {
      var K = g(),
        me = ve.S;
      (me !== null && me(Z, K),
        typeof K == "object" &&
          K !== null &&
          typeof K.then == "function" &&
          K.then(le, Se));
    } catch (pe) {
      Se(pe);
    } finally {
      (U !== null && Z.types !== null && (U.types = Z.types), (ve.T = U));
    }
  }
  function En(g) {
    var U = ve.T;
    if (U !== null) {
      var Z = U.types;
      Z === null ? (U.types = [g]) : Z.indexOf(g) === -1 && Z.push(g);
    } else Xt(En.bind(null, g));
  }
  var ma = {
    map: W,
    forEach: function (g, U, Z) {
      W(
        g,
        function () {
          U.apply(this, arguments);
        },
        Z
      );
    },
    count: function (g) {
      var U = 0;
      return (
        W(g, function () {
          U++;
        }),
        U
      );
    },
    toArray: function (g) {
      return (
        W(g, function (U) {
          return U;
        }) || []
      );
    },
    only: function (g) {
      if (!Tt(g))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return g;
    }
  };
  return (
    (te.Activity = S),
    (te.Children = ma),
    (te.Component = ne),
    (te.Fragment = u),
    (te.Profiler = c),
    (te.PureComponent = B),
    (te.StrictMode = o),
    (te.Suspense = N),
    (te.ViewTransition = D),
    (te.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ve),
    (te.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (g) {
        return ve.H.useMemoCache(g);
      }
    }),
    (te.addTransitionType = En),
    (te.cache = function (g) {
      return function () {
        return g.apply(null, arguments);
      };
    }),
    (te.cacheSignal = function () {
      return null;
    }),
    (te.cloneElement = function (g, U, Z) {
      if (g == null)
        throw Error(
          "The argument must be a React element, but you passed " + g + "."
        );
      var K = F({}, g.props),
        me = g.key;
      if (U != null)
        for (pe in (U.key !== void 0 && (me = "" + U.key), U))
          !tn.call(U, pe) ||
            pe === "key" ||
            pe === "__self" ||
            pe === "__source" ||
            (pe === "ref" && U.ref === void 0) ||
            (K[pe] = U[pe]);
      var pe = arguments.length - 2;
      if (pe === 1) K.children = Z;
      else if (1 < pe) {
        for (var Ee = Array(pe), Y = 0; Y < pe; Y++) Ee[Y] = arguments[Y + 2];
        K.children = Ee;
      }
      return Lt(g.type, me, K);
    }),
    (te.createContext = function (g) {
      return (
        (g = {
          $$typeof: p,
          _currentValue: g,
          _currentValue2: g,
          _threadCount: 0,
          Provider: null,
          Consumer: null
        }),
        (g.Provider = g),
        (g.Consumer = { $$typeof: d, _context: g }),
        g
      );
    }),
    (te.createElement = function (g, U, Z) {
      var K,
        me = {},
        pe = null;
      if (U != null)
        for (K in (U.key !== void 0 && (pe = "" + U.key), U))
          tn.call(U, K) &&
            K !== "key" &&
            K !== "__self" &&
            K !== "__source" &&
            (me[K] = U[K]);
      var Ee = arguments.length - 2;
      if (Ee === 1) me.children = Z;
      else if (1 < Ee) {
        for (var Y = Array(Ee), ee = 0; ee < Ee; ee++)
          Y[ee] = arguments[ee + 2];
        me.children = Y;
      }
      if (g && g.defaultProps)
        for (K in ((Ee = g.defaultProps), Ee))
          me[K] === void 0 && (me[K] = Ee[K]);
      return Lt(g, pe, me);
    }),
    (te.createRef = function () {
      return { current: null };
    }),
    (te.forwardRef = function (g) {
      return { $$typeof: O, render: g };
    }),
    (te.isValidElement = Tt),
    (te.lazy = function (g) {
      return { $$typeof: C, _payload: { _status: -1, _result: g }, _init: Ce };
    }),
    (te.memo = function (g, U) {
      return { $$typeof: M, type: g, compare: U === void 0 ? null : U };
    }),
    (te.startTransition = Xt),
    (te.unstable_useCacheRefresh = function () {
      return ve.H.useCacheRefresh();
    }),
    (te.use = function (g) {
      return ve.H.use(g);
    }),
    (te.useActionState = function (g, U, Z) {
      return ve.H.useActionState(g, U, Z);
    }),
    (te.useCallback = function (g, U) {
      return ve.H.useCallback(g, U);
    }),
    (te.useContext = function (g) {
      return ve.H.useContext(g);
    }),
    (te.useDebugValue = function () {}),
    (te.useDeferredValue = function (g, U) {
      return ve.H.useDeferredValue(g, U);
    }),
    (te.useEffect = function (g, U) {
      return ve.H.useEffect(g, U);
    }),
    (te.useEffectEvent = function (g) {
      return ve.H.useEffectEvent(g);
    }),
    (te.useId = function () {
      return ve.H.useId();
    }),
    (te.useImperativeHandle = function (g, U, Z) {
      return ve.H.useImperativeHandle(g, U, Z);
    }),
    (te.useInsertionEffect = function (g, U) {
      return ve.H.useInsertionEffect(g, U);
    }),
    (te.useLayoutEffect = function (g, U) {
      return ve.H.useLayoutEffect(g, U);
    }),
    (te.useMemo = function (g, U) {
      return ve.H.useMemo(g, U);
    }),
    (te.useOptimistic = function (g, U) {
      return ve.H.useOptimistic(g, U);
    }),
    (te.useReducer = function (g, U, Z) {
      return ve.H.useReducer(g, U, Z);
    }),
    (te.useRef = function (g) {
      return ve.H.useRef(g);
    }),
    (te.useState = function (g) {
      return ve.H.useState(g);
    }),
    (te.useSyncExternalStore = function (g, U, Z) {
      return ve.H.useSyncExternalStore(g, U, Z);
    }),
    (te.useTransition = function () {
      return ve.H.useTransition();
    }),
    (te.version = "19.3.1"),
    te
  );
}
var Kp;
function af() {
  return (Kp || ((Kp = 1), (xc.exports = OE())), xc.exports);
}
var Xe = af(),
  Dc = { exports: {} },
  jl = {},
  wc = { exports: {} },
  Mc = {};
var Jp;
function AE() {
  return (
    Jp ||
      ((Jp = 1),
      (function (l) {
        function i(H, P) {
          var W = H.length;
          H.push(P);
          e: for (; 0 < W;) {
            var Ce = (W - 1) >>> 1,
              Se = H[Ce];
            if (0 < c(Se, P)) ((H[Ce] = P), (H[W] = Se), (W = Ce));
            else break e;
          }
        }
        function u(H) {
          return H.length === 0 ? null : H[0];
        }
        function o(H) {
          if (H.length === 0) return null;
          var P = H[0],
            W = H.pop();
          if (W !== P) {
            H[0] = W;
            e: for (var Ce = 0, Se = H.length, Xt = Se >>> 1; Ce < Xt;) {
              var En = 2 * (Ce + 1) - 1,
                ma = H[En],
                g = En + 1,
                U = H[g];
              if (0 > c(ma, W))
                g < Se && 0 > c(U, ma)
                  ? ((H[Ce] = U), (H[g] = W), (Ce = g))
                  : ((H[Ce] = ma), (H[En] = W), (Ce = En));
              else if (g < Se && 0 > c(U, W))
                ((H[Ce] = U), (H[g] = W), (Ce = g));
              else break e;
            }
          }
          return P;
        }
        function c(H, P) {
          var W = H.sortIndex - P.sortIndex;
          return W !== 0 ? W : H.id - P.id;
        }
        if (
          ((l.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var d = performance;
          l.unstable_now = function () {
            return d.now();
          };
        } else {
          var p = Date,
            O = p.now();
          l.unstable_now = function () {
            return p.now() - O;
          };
        }
        var N = [],
          M = [],
          C = 1,
          S = null,
          D = 3,
          k = !1,
          X = !1,
          I = !1,
          F = !1,
          ge = typeof setTimeout == "function" ? setTimeout : null,
          ne = typeof clearTimeout == "function" ? clearTimeout : null,
          j = typeof setImmediate < "u" ? setImmediate : null;
        function B(H) {
          for (var P = u(M); P !== null;) {
            if (P.callback === null) o(M);
            else if (P.startTime <= H)
              (o(M), (P.sortIndex = P.expirationTime), i(N, P));
            else break;
            P = u(M);
          }
        }
        function xe(H) {
          if (((I = !1), B(H), !X))
            if (u(N) !== null) ((X = !0), qe || ((qe = !0), Tt()));
            else {
              var P = u(M);
              P !== null && Je(xe, P.startTime - H);
            }
        }
        var qe = !1,
          le = -1,
          ve = 5,
          tn = -1;
        function Lt() {
          return F ? !0 : !(l.unstable_now() - tn < ve);
        }
        function jt() {
          if (((F = !1), qe)) {
            var H = l.unstable_now();
            tn = H;
            var P = !0;
            try {
              e: {
                ((X = !1), I && ((I = !1), ne(le), (le = -1)), (k = !0));
                var W = D;
                try {
                  t: {
                    for (
                      B(H), S = u(N);
                      S !== null && !(S.expirationTime > H && Lt());
                    ) {
                      var Ce = S.callback;
                      if (typeof Ce == "function") {
                        ((S.callback = null), (D = S.priorityLevel));
                        var Se = Ce(S.expirationTime <= H);
                        if (((H = l.unstable_now()), typeof Se == "function")) {
                          ((S.callback = Se), B(H), (P = !0));
                          break t;
                        }
                        (S === u(N) && o(N), B(H));
                      } else o(N);
                      S = u(N);
                    }
                    if (S !== null) P = !0;
                    else {
                      var Xt = u(M);
                      (Xt !== null && Je(xe, Xt.startTime - H), (P = !1));
                    }
                  }
                  break e;
                } finally {
                  ((S = null), (D = W), (k = !1));
                }
                P = void 0;
              }
            } finally {
              P ? Tt() : (qe = !1);
            }
          }
        }
        var Tt;
        if (typeof j == "function")
          Tt = function () {
            j(jt);
          };
        else if (typeof MessageChannel < "u") {
          var Hn = new MessageChannel(),
            ha = Hn.port2;
          ((Hn.port1.onmessage = jt),
            (Tt = function () {
              ha.postMessage(null);
            }));
        } else
          Tt = function () {
            ge(jt, 0);
          };
        function Je(H, P) {
          le = ge(function () {
            H(l.unstable_now());
          }, P);
        }
        ((l.unstable_IdlePriority = 5),
          (l.unstable_ImmediatePriority = 1),
          (l.unstable_LowPriority = 4),
          (l.unstable_NormalPriority = 3),
          (l.unstable_Profiling = null),
          (l.unstable_UserBlockingPriority = 2),
          (l.unstable_cancelCallback = function (H) {
            H.callback = null;
          }),
          (l.unstable_forceFrameRate = function (H) {
            0 > H || 125 < H
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (ve = 0 < H ? Math.floor(1e3 / H) : 5);
          }),
          (l.unstable_getCurrentPriorityLevel = function () {
            return D;
          }),
          (l.unstable_next = function (H) {
            switch (D) {
              case 1:
              case 2:
              case 3:
                var P = 3;
                break;
              default:
                P = D;
            }
            var W = D;
            D = P;
            try {
              return H();
            } finally {
              D = W;
            }
          }),
          (l.unstable_requestPaint = function () {
            F = !0;
          }),
          (l.unstable_runWithPriority = function (H, P) {
            switch (H) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                H = 3;
            }
            var W = D;
            D = H;
            try {
              return P();
            } finally {
              D = W;
            }
          }),
          (l.unstable_scheduleCallback = function (H, P, W) {
            var Ce = l.unstable_now();
            switch (
              (typeof W == "object" && W !== null
                ? ((W = W.delay),
                  (W = typeof W == "number" && 0 < W ? Ce + W : Ce))
                : (W = Ce),
              H)
            ) {
              case 1:
                var Se = -1;
                break;
              case 2:
                Se = 250;
                break;
              case 5:
                Se = 1073741823;
                break;
              case 4:
                Se = 1e4;
                break;
              default:
                Se = 5e3;
            }
            return (
              (Se = W + Se),
              (H = {
                id: C++,
                callback: P,
                priorityLevel: H,
                startTime: W,
                expirationTime: Se,
                sortIndex: -1
              }),
              W > Ce
                ? ((H.sortIndex = W),
                  i(M, H),
                  u(N) === null &&
                    H === u(M) &&
                    (I ? (ne(le), (le = -1)) : (I = !0), Je(xe, W - Ce)))
                : ((H.sortIndex = Se),
                  i(N, H),
                  X || k || ((X = !0), qe || ((qe = !0), Tt()))),
              H
            );
          }),
          (l.unstable_shouldYield = Lt),
          (l.unstable_wrapCallback = function (H) {
            var P = D;
            return function () {
              var W = D;
              D = P;
              try {
                return H.apply(this, arguments);
              } finally {
                D = W;
              }
            };
          }));
      })(Mc)),
    Mc
  );
}
var Fp;
function _E() {
  return (Fp || ((Fp = 1), (wc.exports = AE())), wc.exports);
}
var zc = { exports: {} },
  st = {};
var $p;
function NE() {
  if ($p) return st;
  $p = 1;
  var l = af();
  function i(C) {
    var S = "https://react.dev/errors/" + C;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var D = 2; D < arguments.length; D++)
        S += "&args[]=" + encodeURIComponent(arguments[D]);
    }
    return (
      "Minified React error #" +
      C +
      "; visit " +
      S +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function u() {}
  var o = {
      d: {
        f: u,
        r: function () {
          throw Error(i(522));
        },
        D: u,
        C: u,
        L: u,
        m: u,
        X: u,
        S: u,
        M: u
      },
      p: 0,
      findDOMNode: null
    },
    c = Symbol.for("react.portal"),
    d = Symbol.for("react.recoverable"),
    p = Symbol.for("react.optimistic_key");
  function O(C, S, D) {
    var k =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: k == null ? null : k === p ? p : "" + k,
      children: C,
      containerInfo: S,
      implementation: D
    };
  }
  var N = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function M(C, S) {
    if (C === "font") return "";
    if (typeof S == "string") return S === "use-credentials" ? S : "";
  }
  return (
    (st.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
    (st.browser = function (C) {
      return { $$typeof: d, _reason: C };
    }),
    (st.createPortal = function (C, S) {
      var D =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!S || (S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11))
        throw Error(i(299));
      return O(C, S, null, D);
    }),
    (st.flushSync = function (C) {
      var S = N.T,
        D = o.p;
      try {
        if (((N.T = null), (o.p = 2), C)) return C();
      } finally {
        ((N.T = S), (o.p = D), o.d.f());
      }
    }),
    (st.preconnect = function (C, S) {
      typeof C == "string" &&
        (S
          ? ((S = S.crossOrigin),
            (S =
              typeof S == "string"
                ? S === "use-credentials"
                  ? S
                  : ""
                : void 0))
          : (S = null),
        o.d.C(C, S));
    }),
    (st.prefetchDNS = function (C) {
      typeof C == "string" && o.d.D(C);
    }),
    (st.preinit = function (C, S) {
      if (typeof C == "string" && S && typeof S.as == "string") {
        var D = S.as,
          k = M(D, S.crossOrigin),
          X = typeof S.integrity == "string" ? S.integrity : void 0,
          I = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
        D === "style"
          ? o.d.S(C, typeof S.precedence == "string" ? S.precedence : void 0, {
              crossOrigin: k,
              integrity: X,
              fetchPriority: I
            })
          : D === "script" &&
            o.d.X(C, {
              crossOrigin: k,
              integrity: X,
              fetchPriority: I,
              nonce: typeof S.nonce == "string" ? S.nonce : void 0
            });
      }
    }),
    (st.preinitModule = function (C, S) {
      if (typeof C == "string")
        if (typeof S == "object" && S !== null) {
          if (S.as == null || S.as === "script") {
            var D = M(S.as, S.crossOrigin);
            o.d.M(C, {
              crossOrigin: D,
              integrity: typeof S.integrity == "string" ? S.integrity : void 0,
              nonce: typeof S.nonce == "string" ? S.nonce : void 0,
              fetchPriority:
                typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
            });
          }
        } else S == null && o.d.M(C);
    }),
    (st.preload = function (C, S) {
      if (
        typeof C == "string" &&
        typeof S == "object" &&
        S !== null &&
        typeof S.as == "string"
      ) {
        var D = S.as,
          k = M(D, S.crossOrigin);
        o.d.L(C, D, {
          crossOrigin: k,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          type: typeof S.type == "string" ? S.type : void 0,
          fetchPriority:
            typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
          referrerPolicy:
            typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
          imageSrcSet:
            typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
          imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
          media: typeof S.media == "string" ? S.media : void 0
        });
      }
    }),
    (st.preloadModule = function (C, S) {
      if (typeof C == "string")
        if (S) {
          var D = M(S.as, S.crossOrigin);
          o.d.m(C, {
            as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
            crossOrigin: D,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority:
              typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        } else o.d.m(C);
    }),
    (st.requestFormReset = function (C) {
      o.d.r(C);
    }),
    (st.unstable_batchedUpdates = function (C, S) {
      return C(S);
    }),
    (st.useFormState = function (C, S, D) {
      return N.H.useFormState(C, S, D);
    }),
    (st.useFormStatus = function () {
      return N.H.useHostTransitionStatus();
    }),
    (st.version = "19.3.1"),
    st
  );
}
var Pp;
function CE() {
  if (Pp) return zc.exports;
  Pp = 1;
  function l() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return (l(), (zc.exports = NE()), zc.exports);
}
var Wp;
function RE() {
  if (Wp) return jl;
  Wp = 1;
  var l = _E(),
    i = af(),
    u = CE();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function c(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function d(e) {
    for (var t = e, n = t; n && !n.alternate;)
      ((t = n), (t.flags & 4098) !== 0 && (e = t.return), (n = t.return));
    for (; t.return;) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function p(e) {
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
  function O(e) {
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
  function N(e) {
    if (d(e) !== e) throw Error(o(188));
  }
  function M(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = d(e)), t === null)) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ;) {
      var r = n.return;
      if (r === null) break;
      var s = r.alternate;
      if (s === null) {
        if (((a = r.return), a !== null)) {
          n = a;
          continue;
        }
        break;
      }
      if (r.child === s.child) {
        for (s = r.child; s;) {
          if (s === n) return (N(r), e);
          if (s === a) return (N(r), t);
          s = s.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== a.return) ((n = r), (a = s));
      else {
        for (var f = !1, h = r.child; h;) {
          if (h === n) {
            ((f = !0), (n = r), (a = s));
            break;
          }
          if (h === a) {
            ((f = !0), (a = r), (n = s));
            break;
          }
          h = h.sibling;
        }
        if (!f) {
          for (h = s.child; h;) {
            if (h === n) {
              ((f = !0), (n = s), (a = r));
              break;
            }
            if (h === a) {
              ((f = !0), (a = s), (n = r));
              break;
            }
            h = h.sibling;
          }
          if (!f) throw Error(o(189));
        }
      }
      if (n.alternate !== a) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function C(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null;) {
      if (((t = C(e)), t !== null)) return t;
      e = e.sibling;
    }
    return null;
  }
  function S(e, t, n, a, r, s) {
    for (; e !== null;) {
      if (
        ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, r, s)) ||
        ((e.tag !== 22 || e.memoizedState === null) &&
          (t || (e.tag !== 5 && e.tag !== 27)) &&
          S(e.child, t, n, a, r, s))
      )
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function D(e) {
    for (e = e.return; e !== null;) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function k(e) {
    var t = !1;
    for (
      e = e.return;
      e !== null &&
      (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27));
    )
      e = e.return;
    return t;
  }
  function X(e) {
    var t = [null, null],
      n = D(e);
    return (n === null || I(t, e, n.child, { foundSelf: !1 }), t);
  }
  function I(e, t, n, a) {
    for (; n !== null;) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return ((e[1] = n), !0);
        e[0] = n;
      } else if (
        (n.tag !== 22 || n.memoizedState === null) &&
        I(e, t, n.child, a)
      )
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function F(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var ge = null,
    ne = null;
  function j(e, t, n) {
    return e === n ? !0 : e === t ? ((ge = e), !0) : !1;
  }
  function B(e, t, n) {
    return e === n
      ? ((ne = e), !1)
      : e === t
        ? (ne !== null && (ge = e), !0)
        : !1;
  }
  function xe(e) {
    if (e === null) return null;
    do e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function qe(e, t, n) {
    for (var a = 0, r = e; r; r = n(r)) a++;
    r = 0;
    for (var s = t; s; s = n(s)) r++;
    for (; 0 < a - r;) ((e = n(e)), a--);
    for (; 0 < r - a;) ((t = n(t)), r--);
    for (; a--;) {
      if (e === t || (t !== null && e === t.alternate)) return e;
      ((e = n(e)), (t = n(t)));
    }
    return null;
  }
  var le = Object.assign,
    ve = Symbol.for("react.element"),
    tn = Symbol.for("react.transitional.element"),
    Lt = Symbol.for("react.portal"),
    jt = Symbol.for("react.fragment"),
    Tt = Symbol.for("react.strict_mode"),
    Hn = Symbol.for("react.profiler"),
    ha = Symbol.for("react.consumer"),
    Je = Symbol.for("react.context"),
    H = Symbol.for("react.forward_ref"),
    P = Symbol.for("react.suspense"),
    W = Symbol.for("react.suspense_list"),
    Ce = Symbol.for("react.memo"),
    Se = Symbol.for("react.lazy"),
    Xt = Symbol.for("react.activity"),
    En = Symbol.for("react.legacy_hidden"),
    ma = Symbol.for("react.memo_cache_sentinel"),
    g = Symbol.for("react.view_transition"),
    U = Symbol.for("react.recoverable"),
    Z = Symbol.iterator;
  function K(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (Z && e[Z]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var me = Symbol.for("react.client.reference");
  function pe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === me ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case jt:
        return "Fragment";
      case Hn:
        return "Profiler";
      case Tt:
        return "StrictMode";
      case P:
        return "Suspense";
      case W:
        return "SuspenseList";
      case Xt:
        return "Activity";
      case g:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Lt:
          return "Portal";
        case Je:
          return e.displayName || "Context";
        case ha:
          return (e._context.displayName || "Context") + ".Consumer";
        case H:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case Ce:
          return (
            (t = e.displayName || null),
            t !== null ? t : pe(e.type) || "Memo"
          );
        case Se:
          ((t = e._payload), (e = e._init));
          try {
            return pe(e(t));
          } catch {}
      }
    return null;
  }
  var Ee = Array.isArray,
    Y = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    ee = u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    bn = { pending: !1, data: null, method: null, action: null },
    Xu = [],
    ka = -1;
  function nn(e) {
    return { current: e };
  }
  function tt(e) {
    0 > ka || ((e.current = Xu[ka]), (Xu[ka] = null), ka--);
  }
  function De(e, t) {
    (ka++, (Xu[ka] = e.current), (e.current = t));
  }
  var an = nn(null),
    Vi = nn(null),
    Bn = nn(null),
    Wl = nn(null);
  function er(e, t) {
    switch ((De(Bn, t), De(Vi, e), De(an, null), t.nodeType)) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? ep(e) : 0;
        break;
      default:
        if (((e = t.tagName), (t = t.namespaceURI)))
          ((t = ep(t)), (e = tp(t, e)));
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
    (tt(an), De(an, e));
  }
  function Xa() {
    (tt(an), tt(Vi), tt(Bn));
  }
  function Zu(e) {
    var t = e.memoizedState;
    (t !== null && ((zi._currentValue = t.memoizedState), De(Wl, e)),
      (t = an.current));
    var n = tp(t, e.type);
    t !== n && (De(Vi, e), De(an, n));
  }
  function tr(e) {
    (Vi.current === e && (tt(an), tt(Vi)),
      Wl.current === e && (tt(Wl), (zi._currentValue = bn)));
  }
  var Ku, Sf;
  function qn(e) {
    if (Ku === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        ((Ku = (t && t[1]) || ""),
          (Sf =
            -1 <
            n.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < n.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      Ku +
      e +
      Sf
    );
  }
  var Ju = !1;
  function Fu(e, t) {
    if (!e || Ju) return "";
    Ju = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (t) {
              var x = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(x.prototype, "props", {
                  set: function () {
                    throw Error();
                  }
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(x, []);
                } catch (L) {
                  var v = L;
                }
                Reflect.construct(e, [], x);
              } else {
                try {
                  x.call();
                } catch (L) {
                  v = L;
                }
                x = !1;
                try {
                  var A = Object.getOwnPropertyDescriptor(e.prototype, "props");
                  (Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function () {
                      throw Error();
                    }
                  }),
                    (x = !0),
                    new e());
                } finally {
                  x &&
                    (A !== void 0
                      ? Object.defineProperty(e.prototype, "props", A)
                      : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (L) {
                v = L;
              }
              (x = e()) &&
                typeof x.catch == "function" &&
                x.catch(function () {});
            }
          } catch (L) {
            if (L && v && typeof L.stack == "string") return [L.stack, v.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var r = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      r &&
        r.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot"
        });
      var s = a.DetermineComponentFrameRoot(),
        f = s[0],
        h = s[1];
      if (f && h) {
        var m = f.split(`
`),
          b = h.split(`
`);
        for (
          r = a = 0;
          a < m.length && !m[a].includes("DetermineComponentFrameRoot");
        )
          a++;
        for (; r < b.length && !b[r].includes("DetermineComponentFrameRoot");)
          r++;
        if (a === m.length || r === b.length)
          for (
            a = m.length - 1, r = b.length - 1;
            1 <= a && 0 <= r && m[a] !== b[r];
          )
            r--;
        for (; 1 <= a && 0 <= r; a--, r--)
          if (m[a] !== b[r]) {
            if (a !== 1 || r !== 1)
              do
                if ((a--, r--, 0 > r || m[a] !== b[r])) {
                  var _ =
                    `
` + m[a].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      _.includes("<anonymous>") &&
                      (_ = _.replace("<anonymous>", e.displayName)),
                    _
                  );
                }
              while (1 <= a && 0 <= r);
            break;
          }
      }
    } finally {
      ((Ju = !1), (Error.prepareStackTrace = n));
    }
    return (n = e ? e.displayName || e.name : "") ? qn(n) : "";
  }
  function _g(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return qn(e.type);
      case 16:
        return qn("Lazy");
      case 13:
        return e.child !== t && t !== null
          ? qn("Suspense Fallback")
          : qn("Suspense");
      case 19:
        return qn("SuspenseList");
      case 0:
      case 15:
        return Fu(e.type, !1);
      case 11:
        return Fu(e.type.render, !1);
      case 1:
        return Fu(e.type, !0);
      case 31:
        return qn("Activity");
      case 30:
        return qn("ViewTransition");
      default:
        return "";
    }
  }
  function Tf(e) {
    try {
      var t = "",
        n = null;
      do ((t += _g(e, n)), (n = e), (e = e.return));
      while (e);
      return t;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  var $u = Object.prototype.hasOwnProperty,
    Pu = l.unstable_scheduleCallback,
    Wu = l.unstable_cancelCallback,
    Ng = l.unstable_shouldYield,
    Cg = l.unstable_requestPaint,
    Ot = l.unstable_now,
    Rg = l.unstable_getCurrentPriorityLevel,
    Of = l.unstable_ImmediatePriority,
    Af = l.unstable_UserBlockingPriority,
    nr = l.unstable_NormalPriority,
    xg = l.unstable_LowPriority,
    _f = l.unstable_IdlePriority,
    Dg = l.log,
    wg = l.unstable_setDisableYieldValue,
    Gi = null,
    At = null;
  function In(e) {
    if (
      (typeof Dg == "function" && wg(e),
      At && typeof At.setStrictMode == "function")
    )
      try {
        At.setStrictMode(Gi, e);
      } catch {}
  }
  var _t = Math.clz32 ? Math.clz32 : Ug,
    Mg = Math.log,
    zg = Math.LN2;
  function Ug(e) {
    return ((e >>>= 0), e === 0 ? 32 : (31 - ((Mg(e) / zg) | 0)) | 0);
  }
  var ar = 256,
    ir = 262144,
    lr = 4194304;
  function pa(e) {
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
        return e & -e;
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
  function rr(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var r = 0,
      s = e.suspendedLanes,
      f = e.pingedLanes;
    e = e.warmLanes;
    var h = a & 134217727;
    return (
      h !== 0
        ? ((a = h & ~s),
          a !== 0
            ? (r = pa(a))
            : ((f &= h),
              f !== 0
                ? (r = pa(f))
                : n || ((n = h & ~e), n !== 0 && (r = pa(n)))))
        : ((h = a & ~s),
          h !== 0
            ? (r = pa(h))
            : f !== 0
              ? (r = pa(f))
              : n || ((n = a & ~e), n !== 0 && (r = pa(n)))),
      r === 0
        ? 0
        : t !== 0 &&
            t !== r &&
            (t & s) === 0 &&
            ((s = r & -r),
            (n = t & -t),
            s >= n || (s === 32 && (n & 4194048) !== 0))
          ? t
          : r
    );
  }
  function Yi(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Nf(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n;) {
        var a = 31 - _t(n),
          r = 1 << a;
        ((t |= e[a]), (n &= ~r));
      }
    return t;
  }
  function Lg(e, t) {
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
  function Cf() {
    var e = lr;
    return ((lr <<= 1), (lr & 62914560) === 0 && (lr = 4194304), e);
  }
  function es(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Qi(e, t) {
    ((e.pendingLanes |= t),
      t !== 268435456 &&
        ((e.suspendedLanes = 0), (e.pingedLanes = 0), (e.warmLanes = 0)));
  }
  function jg(e, t, n, a, r, s) {
    var f = e.pendingLanes;
    ((e.pendingLanes = n),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.warmLanes = 0),
      (e.expiredLanes &= n),
      (e.entangledLanes &= n),
      (e.errorRecoveryDisabledLanes &= n),
      (e.shellSuspendCounter = 0));
    var h = e.entanglements,
      m = e.expirationTimes,
      b = e.hiddenUpdates;
    for (n = f & ~n; 0 < n;) {
      var _ = 31 - _t(n),
        x = 1 << _;
      ((h[_] = 0), (m[_] = -1));
      var v = b[_];
      if (v !== null)
        for (b[_] = null, _ = 0; _ < v.length; _++) {
          var A = v[_];
          A !== null && (A.lane &= -536870913);
        }
      n &= ~x;
    }
    (a !== 0 && Rf(e, a, 0),
      s !== 0 && r === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(f & ~t)));
  }
  function Rf(e, t, n) {
    ((e.pendingLanes |= t), (e.suspendedLanes &= ~t));
    var a = 31 - _t(t);
    ((e.entangledLanes |= t),
      (e.entanglements[a] = e.entanglements[a] | 1073741824 | (n & 261930)));
  }
  function xf(e, t) {
    var n = (e.entangledLanes |= t);
    for (e = e.entanglements; n;) {
      var a = 31 - _t(n),
        r = 1 << a;
      ((r & t) | (e[a] & t) && (e[a] |= t), (n &= ~r));
    }
  }
  function Df(e, t) {
    var n = t & -t;
    return (
      (n = (n & 42) !== 0 ? 1 : ts(n)),
      (n & (e.suspendedLanes | t)) !== 0 ? 0 : n
    );
  }
  function ts(e) {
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
  function ns(e) {
    return (
      (e &= -e),
      2 < e ? (8 < e ? ((e & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function wf() {
    var e = ee.p;
    return e !== 0 ? e : ((e = window.event), e === void 0 ? 32 : Bp(e.type));
  }
  function Mf(e, t) {
    var n = ee.p;
    try {
      return ((ee.p = e), t());
    } finally {
      ee.p = n;
    }
  }
  var Sn = Math.random().toString(36).slice(2),
    nt = "__reactFiber$" + Sn,
    yt = "__reactProps$" + Sn,
    Za = "__reactContainer$" + Sn,
    zf = "__reactEvents$" + Sn,
    Hg = "__reactListeners$" + Sn,
    Bg = "__reactHandles$" + Sn,
    Uf = "__reactResources$" + Sn,
    ki = "__reactMarker$" + Sn,
    ur = "__reactLoad$" + Sn;
  function sr(e) {
    (delete e[nt], delete e[yt], delete e[Hg], delete e[Bg]);
  }
  function ya(e) {
    var t;
    if ((t = e[nt])) return t;
    for (var n = e.parentNode; n;) {
      if ((t = n[Za] || n[nt])) {
        if (
          ((n = t.alternate),
          t.child !== null || (n !== null && n.child !== null))
        )
          for (e = vp(e); e !== null;) {
            if ((n = e[nt])) return n;
            e = vp(e);
          }
        return t;
      }
      ((e = n), (n = e.parentNode));
    }
    return null;
  }
  function Ka(e) {
    if ((e = e[nt] || e[Za])) {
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
  function Xi(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Ja(e) {
    var t = e[Uf];
    return (
      t ||
        (t = e[Uf] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      t
    );
  }
  function Fe(e) {
    e[ki] = !0;
  }
  function Lf(e) {
    e[ur] = void 0;
  }
  var jf = new Set(),
    Hf = {};
  function ga(e, t) {
    (Fa(e, t), Fa(e + "Capture", t));
  }
  function Fa(e, t) {
    for (Hf[e] = t, e = 0; e < t.length; e++) jf.add(t[e]);
  }
  var qg = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ),
    Bf = {},
    qf = {};
  function Ig(e) {
    return $u.call(qf, e)
      ? !0
      : $u.call(Bf, e)
        ? !1
        : qg.test(e)
          ? (qf[e] = !0)
          : ((Bf[e] = !0), !1);
  }
  var ye = !1;
  function If() {
    var e = ye;
    return ((ye = !1), e);
  }
  function or(e, t, n) {
    if (Ig(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function cr(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, n);
    }
  }
  function Tn(e, t, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, a);
    }
  }
  function Nt(e) {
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
  function Vf(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function Vg(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
    if (
      !e.hasOwnProperty(t) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var r = a.get,
        s = a.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return r.call(this);
          },
          set: function (f) {
            ((n = "" + f), s.call(this, f));
          }
        }),
        Object.defineProperty(e, t, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return n;
          },
          setValue: function (f) {
            n = "" + f;
          },
          stopTracking: function () {
            ((e._valueTracker = null), delete e[t]);
          }
        }
      );
    }
  }
  function as(e) {
    if (!e._valueTracker) {
      var t = Vf(e) ? "checked" : "value";
      e._valueTracker = Vg(e, t, "" + e[t]);
    }
  }
  function Gf(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
      a = "";
    return (
      e && (a = Vf(e) ? (e.checked ? "true" : "false") : e.value),
      (e = a),
      e !== n ? (t.setValue(e), !0) : !1
    );
  }
  var Gg = /[\n"\\]/g;
  function Ht(e) {
    return e.replace(Gg, function (t) {
      return "\\" + t.charCodeAt(0).toString(16) + " ";
    });
  }
  function is(e, t, n, a, r, s, f, h) {
    ((e.name = ""),
      f != null &&
      typeof f != "function" &&
      typeof f != "symbol" &&
      typeof f != "boolean"
        ? (e.type = f)
        : e.removeAttribute("type"),
      t != null
        ? f === "number"
          ? ((t === 0 && e.value === "") || e.value != t) &&
            (e.value = "" + Nt(t))
          : e.value !== "" + Nt(t) && (e.value = "" + Nt(t))
        : (f !== "submit" && f !== "reset") || e.removeAttribute("value"),
      t != null
        ? f === "number" && e.value == t
          ? ls(e, Nt(e.value))
          : ls(e, Nt(t))
        : n != null
          ? ls(e, Nt(n))
          : a != null && e.removeAttribute("value"),
      r == null && s != null && (e.defaultChecked = !!s),
      r != null &&
        (e.checked = r && typeof r != "function" && typeof r != "symbol"),
      h != null &&
      typeof h != "function" &&
      typeof h != "symbol" &&
      typeof h != "boolean"
        ? (e.name = "" + Nt(h))
        : e.removeAttribute("name"));
  }
  function Yf(e, t, n, a, r, s, f, h) {
    if (
      (s != null &&
        typeof s != "function" &&
        typeof s != "symbol" &&
        typeof s != "boolean" &&
        (e.type = s),
      t != null || n != null)
    ) {
      if (!((s !== "submit" && s !== "reset") || t != null)) {
        as(e);
        return;
      }
      ((n = n != null ? "" + Nt(n) : ""),
        (t = t != null ? "" + Nt(t) : n),
        h || t === e.value || (e.value = t),
        (e.defaultValue = t));
    }
    ((a = a ?? r),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (e.checked = h ? e.checked : !!a),
      (e.defaultChecked = !!a),
      f != null &&
        typeof f != "function" &&
        typeof f != "symbol" &&
        typeof f != "boolean" &&
        (e.name = f),
      as(e));
  }
  function ls(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function $a(e, t, n, a) {
    if (((e = e.options), t)) {
      t = {};
      for (var r = 0; r < n.length; r++) t["$" + n[r]] = !0;
      for (n = 0; n < e.length; n++)
        ((r = t.hasOwnProperty("$" + e[n].value)),
          e[n].selected !== r && (e[n].selected = r),
          r && a && (e[n].defaultSelected = !0));
    } else {
      for (n = "" + Nt(n), t = null, r = 0; r < e.length; r++) {
        if (e[r].value === n) {
          ((e[r].selected = !0), a && (e[r].defaultSelected = !0));
          return;
        }
        t !== null || e[r].disabled || (t = e[r]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Qf(e, t, n) {
    if (
      t != null &&
      ((t = "" + Nt(t)), t !== e.value && (e.value = t), n == null)
    ) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Nt(n) : "";
  }
  function kf(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(o(92));
        if (Ee(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        n = a;
      }
      (n == null && (n = ""), (t = n));
    }
    ((n = Nt(t)),
      (e.defaultValue = n),
      (a = e.textContent),
      a === n && a !== "" && a !== null && (e.value = a),
      as(e));
  }
  function Pa(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Yg = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Xf(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === ""
      ? a
        ? e.setProperty(t, "")
        : t === "float"
          ? (e.cssFloat = "")
          : (e[t] = "")
      : a
        ? e.setProperty(t, n)
        : typeof n != "number" || n === 0 || Yg.has(t)
          ? t === "float"
            ? (e.cssFloat = n)
            : (e[t] = ("" + n).trim())
          : (e[t] = n + "px");
  }
  function Zf(e, t, n) {
    if (t != null && typeof t != "object") throw Error(o(62));
    if (((e = e.style), n != null)) {
      for (var a in n)
        !n.hasOwnProperty(a) ||
          (t != null && t.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? e.setProperty(a, "")
            : a === "float"
              ? (e.cssFloat = "")
              : (e[a] = ""),
          (ye = !0));
      for (var r in t)
        ((a = t[r]),
          t.hasOwnProperty(r) && n[r] !== a && (Xf(e, r, a), (ye = !0)));
    } else for (var s in t) t.hasOwnProperty(s) && Xf(e, s, t[s]);
  }
  function rs(e) {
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
  var Qg = new Map([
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
      ["maskType", "mask-type"],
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
      ["xHeight", "x-height"]
    ]),
    kg =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function fr(e) {
    return kg.test("" + e)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : e;
  }
  function ln() {}
  var us = null;
  function ss(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var Wa = null,
    ei = null;
  function Kf(e) {
    var t = Ka(e);
    if (t && (e = t.stateNode)) {
      var n = e[yt] || null;
      e: switch (((e = t.stateNode), t.type)) {
        case "input":
          if (
            (is(
              e,
              n.value,
              n.defaultValue,
              n.defaultValue,
              n.checked,
              n.defaultChecked,
              n.type,
              n.name
            ),
            (t = n.name),
            n.type === "radio" && t != null)
          ) {
            for (n = e; n.parentNode;) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                'input[name="' + Ht("" + t) + '"][type="radio"]'
              ),
                t = 0;
              t < n.length;
              t++
            ) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var r = a[yt] || null;
                if (!r) throw Error(o(90));
                is(
                  a,
                  r.value,
                  r.defaultValue,
                  r.defaultValue,
                  r.checked,
                  r.defaultChecked,
                  r.type,
                  r.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              ((a = n[t]), a.form === e.form && Gf(a));
          }
          break e;
        case "textarea":
          Qf(e, n.value, n.defaultValue);
          break e;
        case "select":
          ((t = n.value), t != null && $a(e, !!n.multiple, t, !1));
      }
    }
  }
  var os = !1;
  function Jf(e, t, n) {
    if (os) return e(t, n);
    os = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (
        ((os = !1),
        (Wa !== null || ei !== null) &&
          (fu(), Wa && ((t = Wa), (e = ei), (ei = Wa = null), Kf(t), e)))
      )
        for (t = 0; t < e.length; t++) Kf(e[t]);
    }
  }
  function Zi(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[yt] || null;
    if (a === null) return null;
    n = a[t];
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
        ((a = !a.disabled) ||
          ((e = e.type),
          (a = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !a));
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(o(231, t, typeof n));
    return n;
  }
  var On = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    cs = !1;
  if (On)
    try {
      var Ki = {};
      (Object.defineProperty(Ki, "passive", {
        get: function () {
          cs = !0;
        }
      }),
        window.addEventListener("test", Ki, Ki),
        window.removeEventListener("test", Ki, Ki));
    } catch {
      cs = !1;
    }
  var Vn = null,
    fs = null,
    dr = null;
  function Ff() {
    if (dr) return dr;
    var e,
      t = fs,
      n = t.length,
      a,
      r = "value" in Vn ? Vn.value : Vn.textContent,
      s = r.length;
    for (e = 0; e < n && t[e] === r[e]; e++);
    var f = n - e;
    for (a = 1; a <= f && t[n - a] === r[s - a]; a++);
    return (dr = r.slice(e, 1 < a ? 1 - a : void 0));
  }
  function hr(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function mr() {
    return !0;
  }
  function $f() {
    return !1;
  }
  function ft(e) {
    function t(n, a, r, s, f) {
      ((this._reactName = n),
        (this._targetInst = r),
        (this.type = a),
        (this.nativeEvent = s),
        (this.target = f),
        (this.currentTarget = null));
      for (var h in e)
        e.hasOwnProperty(h) && ((n = e[h]), (this[h] = n ? n(s) : s[h]));
      return (
        (this.isDefaultPrevented = (
          s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1
        )
          ? mr
          : $f),
        (this.isPropagationStopped = $f),
        this
      );
    }
    return (
      le(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = mr));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = mr));
        },
        persist: function () {},
        isPersistent: mr
      }),
      t
    );
  }
  var Gn = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    },
    pr = ft(Gn),
    Ji = le({}, Gn, { view: 0, detail: 0 }),
    Xg = ft(Ji),
    ds,
    hs,
    Fi,
    yr = le({}, Ji, {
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
      getModifierState: ps,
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
          : (e !== Fi &&
              (Fi && e.type === "mousemove"
                ? ((ds = e.screenX - Fi.screenX), (hs = e.screenY - Fi.screenY))
                : (hs = ds = 0),
              (Fi = e)),
            ds);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : hs;
      }
    }),
    Pf = ft(yr),
    Zg = le({}, yr, { dataTransfer: 0 }),
    Kg = ft(Zg),
    Jg = le({}, Ji, { relatedTarget: 0 }),
    ms = ft(Jg),
    Fg = le({}, Gn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    $g = ft(Fg),
    Pg = le({}, Gn, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      }
    }),
    Wg = ft(Pg),
    e0 = le({}, Gn, { data: 0 }),
    Wf = ft(e0),
    t0 = {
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
      MozPrintableKey: "Unidentified"
    },
    n0 = {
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
      224: "Meta"
    },
    a0 = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
  function i0(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = a0[e])
        ? !!t[e]
        : !1;
  }
  function ps() {
    return i0;
  }
  var l0 = le({}, Ji, {
      key: function (e) {
        if (e.key) {
          var t = t0[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = hr(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
            ? n0[e.keyCode] || "Unidentified"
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
      getModifierState: ps,
      charCode: function (e) {
        return e.type === "keypress" ? hr(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? hr(e)
          : e.type === "keydown" || e.type === "keyup"
            ? e.keyCode
            : 0;
      }
    }),
    r0 = ft(l0),
    u0 = le({}, yr, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0
    }),
    ed = ft(u0),
    s0 = le({}, Gn, { submitter: 0 }),
    o0 = ft(s0),
    c0 = le({}, Ji, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: ps
    }),
    f0 = ft(c0),
    d0 = le({}, Gn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    h0 = ft(d0),
    m0 = le({}, yr, {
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
      deltaMode: 0
    }),
    p0 = ft(m0),
    y0 = le({}, Gn, { newState: 0, oldState: 0, source: 0 }),
    g0 = ft(y0),
    v0 = [9, 13, 27, 32],
    ys = On && "CompositionEvent" in window,
    $i = null;
  On && "documentMode" in document && ($i = document.documentMode);
  var E0 = On && "TextEvent" in window && !$i,
    td = On && (!ys || ($i && 8 < $i && 11 >= $i)),
    nd = " ",
    ad = !1;
  function id(e, t) {
    switch (e) {
      case "keyup":
        return v0.indexOf(t.keyCode) !== -1;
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
  function ld(e) {
    return (
      (e = e.detail),
      typeof e == "object" && "data" in e ? e.data : null
    );
  }
  var ti = !1;
  function b0(e, t) {
    switch (e) {
      case "compositionend":
        return ld(t);
      case "keypress":
        return t.which !== 32 ? null : ((ad = !0), nd);
      case "textInput":
        return ((e = t.data), e === nd && ad ? null : e);
      default:
        return null;
    }
  }
  function S0(e, t) {
    if (ti)
      return e === "compositionend" || (!ys && id(e, t))
        ? ((e = Ff()), (dr = fs = Vn = null), (ti = !1), e)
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
        return td && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var T0 = {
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
    week: !0
  };
  function rd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!T0[e.type] : t === "textarea";
  }
  function ud(e, t, n, a) {
    (Wa ? (ei ? ei.push(a) : (ei = [a])) : (Wa = a),
      (t = gu(t, "onChange")),
      0 < t.length &&
        ((n = new pr("onChange", "change", null, n, a)),
        e.push({ event: n, listeners: t })));
  }
  var Pi = null,
    Wi = null;
  function O0(e) {
    Km(e, 0);
  }
  function gr(e) {
    var t = Xi(e);
    if (Gf(t)) return e;
  }
  function sd(e, t) {
    if (e === "change") return t;
  }
  var od = !1;
  if (On) {
    var gs;
    if (On) {
      var vs = "oninput" in document;
      if (!vs) {
        var cd = document.createElement("div");
        (cd.setAttribute("oninput", "return;"),
          (vs = typeof cd.oninput == "function"));
      }
      gs = vs;
    } else gs = !1;
    od = gs && (!document.documentMode || 9 < document.documentMode);
  }
  function fd() {
    Pi && (Pi.detachEvent("onpropertychange", dd), (Wi = Pi = null));
  }
  function dd(e) {
    if (e.propertyName === "value" && gr(Wi)) {
      var t = [];
      (ud(t, Wi, e, ss(e)), Jf(O0, t));
    }
  }
  function A0(e, t, n) {
    e === "focusin"
      ? (fd(), (Pi = t), (Wi = n), Pi.attachEvent("onpropertychange", dd))
      : e === "focusout" && fd();
  }
  function _0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return gr(Wi);
  }
  function N0(e, t) {
    if (e === "click") return gr(t);
  }
  function C0(e, t) {
    if (e === "input" || e === "change") return gr(t);
  }
  function R0(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var Ct = typeof Object.is == "function" ? Object.is : R0;
  function el(e, t) {
    if (Ct(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var n = Object.keys(e),
      a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var r = n[a];
      if (!$u.call(t, r) || !Ct(e[r], t[r])) return !1;
    }
    return !0;
  }
  function Es(e) {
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
  function hd(e) {
    for (; e && e.firstChild;) e = e.firstChild;
    return e;
  }
  function md(e, t) {
    var n = hd(e);
    e = 0;
    for (var a; n;) {
      if (n.nodeType === 3) {
        if (((a = e + n.textContent.length), e <= t && a >= t))
          return { node: n, offset: t - e };
        e = a;
      }
      e: {
        for (; n;) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = hd(n);
    }
  }
  function pd(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
          ? !1
          : t && t.nodeType === 3
            ? pd(e, t.parentNode)
            : "contains" in e
              ? e.contains(t)
              : e.compareDocumentPosition
                ? !!(e.compareDocumentPosition(t) & 16)
                : !1
      : !1;
  }
  function yd(e) {
    e =
      e != null &&
      e.ownerDocument != null &&
      e.ownerDocument.defaultView != null
        ? e.ownerDocument.defaultView
        : window;
    for (var t = Es(e.document); t instanceof e.HTMLIFrameElement;) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Es(e.document);
    }
    return t;
  }
  function bs(e) {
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
  var x0 = On && "documentMode" in document && 11 >= document.documentMode,
    ni = null,
    Ss = null,
    tl = null,
    Ts = !1;
  function gd(e, t, n) {
    var a =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Ts ||
      ni == null ||
      ni !== Es(a) ||
      ((a = ni),
      "selectionStart" in a && bs(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset
          })),
      (tl && el(tl, a)) ||
        ((tl = a),
        (a = gu(Ss, "onSelect")),
        0 < a.length &&
          ((t = new pr("onSelect", "select", null, t, n)),
          e.push({ event: t, listeners: a }),
          (t.target = ni))));
  }
  function va(e, t) {
    var n = {};
    return (
      (n[e.toLowerCase()] = t.toLowerCase()),
      (n["Webkit" + e] = "webkit" + t),
      (n["Moz" + e] = "moz" + t),
      n
    );
  }
  var ai = {
      animationend: va("Animation", "AnimationEnd"),
      animationiteration: va("Animation", "AnimationIteration"),
      animationstart: va("Animation", "AnimationStart"),
      transitionrun: va("Transition", "TransitionRun"),
      transitionstart: va("Transition", "TransitionStart"),
      transitioncancel: va("Transition", "TransitionCancel"),
      transitionend: va("Transition", "TransitionEnd")
    },
    Os = {},
    vd = {};
  On &&
    ((vd = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete ai.animationend.animation,
      delete ai.animationiteration.animation,
      delete ai.animationstart.animation),
    "TransitionEvent" in window || delete ai.transitionend.transition);
  function Ea(e) {
    if (Os[e]) return Os[e];
    if (!ai[e]) return e;
    var t = ai[e],
      n;
    for (n in t) if (t.hasOwnProperty(n) && n in vd) return (Os[e] = t[n]);
    return e;
  }
  var Ed = Ea("animationend"),
    bd = Ea("animationiteration"),
    Sd = Ea("animationstart"),
    D0 = Ea("transitionrun"),
    w0 = Ea("transitionstart"),
    M0 = Ea("transitioncancel"),
    Td = Ea("transitionend"),
    Od = new Map(),
    As =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  As.push("scrollEnd");
  function Zt(e, t) {
    (Od.set(e, t), ga(t, [e]));
  }
  var z0 = 0;
  function An(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = $t.identifierPrefix;
    var n = z0++;
    return ((e = "_" + e + "t_" + n.toString(32) + "_"), (t.autoName = e));
  }
  function Ad(e) {
    if (e == null || typeof e == "string") return e;
    var t = null,
      n = Oi;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var r = e[n[a]];
        if (r != null) {
          if (r === "none") return "none";
          t = t == null ? r : t + (" " + r);
        }
      }
    return t ?? e.default;
  }
  function _n(e, t) {
    return (
      (e = Ad(e)),
      (t = Ad(t)),
      t == null ? (e === "auto" ? null : e) : t === "auto" ? null : t
    );
  }
  var vr =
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
                error: e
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
    Bt = [],
    ii = 0,
    _s = 0;
  function Er() {
    for (var e = ii, t = (_s = ii = 0); t < e;) {
      var n = Bt[t];
      Bt[t++] = null;
      var a = Bt[t];
      Bt[t++] = null;
      var r = Bt[t];
      Bt[t++] = null;
      var s = Bt[t];
      if (((Bt[t++] = null), a !== null && r !== null)) {
        var f = a.pending;
        (f === null ? (r.next = r) : ((r.next = f.next), (f.next = r)),
          (a.pending = r));
      }
      s !== 0 && _d(n, r, s);
    }
  }
  function br(e, t, n, a) {
    ((Bt[ii++] = e),
      (Bt[ii++] = t),
      (Bt[ii++] = n),
      (Bt[ii++] = a),
      (_s |= a),
      (e.lanes |= a),
      (e = e.alternate),
      e !== null && (e.lanes |= a));
  }
  function Ns(e, t, n, a) {
    return (br(e, t, n, a), Sr(e));
  }
  function ba(e, t) {
    return (br(e, null, null, t), Sr(e));
  }
  function _d(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var r = !1, s = e.return; s !== null;)
      ((s.childLanes |= n),
        (a = s.alternate),
        a !== null && (a.childLanes |= n),
        s.tag === 22 &&
          ((e = s.stateNode), e === null || e._visibility & 1 || (r = !0)),
        (e = s),
        (s = s.return));
    return e.tag === 3
      ? ((s = e.stateNode),
        r &&
          t !== null &&
          ((r = 31 - _t(n)),
          (e = s.hiddenUpdates),
          (a = e[r]),
          a === null ? (e[r] = [t]) : a.push(t),
          (t.lane = n | 536870912)),
        s)
      : null;
  }
  function Sr(e) {
    if (50 < Ol) throw ((Ol = 0), (cu = null), Error(o(185)));
    for (var t = e.return; t !== null;) ((e = t), (t = e.return));
    return e.tag === 3 ? e.stateNode : null;
  }
  var li = {};
  function U0(e, t, n, a) {
    ((this.tag = e),
      (this.key = n),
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
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function gt(e, t, n, a) {
    return new U0(e, t, n, a);
  }
  function Cs(e) {
    return ((e = e.prototype), !(!e || !e.isReactComponent));
  }
  function Nn(e, t) {
    var n = e.alternate;
    return (
      n === null
        ? ((n = gt(e.tag, t, e.key, e.mode)),
          (n.elementType = e.elementType),
          (n.type = e.type),
          (n.stateNode = e.stateNode),
          (n.alternate = e),
          (e.alternate = n))
        : ((n.pendingProps = t),
          (n.type = e.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = e.flags & 1206910976),
      (n.childLanes = e.childLanes),
      (n.lanes = e.lanes),
      (n.child = e.child),
      (n.memoizedProps = e.memoizedProps),
      (n.memoizedState = e.memoizedState),
      (n.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (n.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (n.sibling = e.sibling),
      (n.index = e.index),
      (n.ref = e.ref),
      (n.refCleanup = e.refCleanup),
      n
    );
  }
  function Nd(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return (
      n === null
        ? ((e.childLanes = 0),
          (e.lanes = t),
          (e.child = null),
          (e.subtreeFlags = 0),
          (e.memoizedProps = null),
          (e.memoizedState = null),
          (e.updateQueue = null),
          (e.dependencies = null),
          (e.stateNode = null))
        : ((e.childLanes = n.childLanes),
          (e.lanes = n.lanes),
          (e.child = n.child),
          (e.subtreeFlags = 0),
          (e.deletions = null),
          (e.memoizedProps = n.memoizedProps),
          (e.memoizedState = n.memoizedState),
          (e.updateQueue = n.updateQueue),
          (e.type = n.type),
          (t = n.dependencies),
          (e.dependencies =
            t === null
              ? null
              : { lanes: t.lanes, firstContext: t.firstContext })),
      e
    );
  }
  function Tr(e, t, n, a, r, s) {
    var f = 0;
    if (((a = e), typeof a == "function")) Cs(a) && (f = 1);
    else if (typeof a == "string")
      f = sE(e, n, an.current)
        ? 26
        : e === "html" || e === "head" || e === "body"
          ? 27
          : 5;
    else
      e: switch (a) {
        case Xt:
          return (
            (e = gt(31, n, t, r)),
            (e.elementType = Xt),
            (e.lanes = s),
            e
          );
        case jt:
          return Sa(n.children, r, s, t);
        case Tt:
          ((f = 8), (r |= 24));
          break;
        case Hn:
          return (
            (e = gt(12, n, t, r | 2)),
            (e.elementType = Hn),
            (e.lanes = s),
            e
          );
        case P:
          return ((e = gt(13, n, t, r)), (e.elementType = P), (e.lanes = s), e);
        case W:
          return ((e = gt(19, n, t, r)), (e.elementType = W), (e.lanes = s), e);
        case En:
        case g:
          return (
            (e = r | 32),
            (e = gt(30, n, t, e)),
            (e.elementType = g),
            (e.lanes = s),
            (e.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null
            }),
            e
          );
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Je:
                f = 10;
                break e;
              case ha:
                f = 9;
                break e;
              case H:
                f = 11;
                break e;
              case Ce:
                f = 14;
                break e;
              case Se:
                ((f = 16), (a = null));
                break e;
            }
          ((f = 29),
            (n = Error(o(130, e === null ? "null" : typeof e, ""))),
            (a = null));
      }
    return (
      (t = gt(f, n, t, r)),
      (t.elementType = e),
      (t.type = a),
      (t.lanes = s),
      t
    );
  }
  function Sa(e, t, n, a) {
    return ((e = gt(7, e, a, t)), (e.lanes = n), e);
  }
  function Rs(e, t, n) {
    return ((e = gt(6, e, null, t)), (e.lanes = n), e);
  }
  function Cd(e) {
    var t = gt(18, null, null, 0);
    return ((t.stateNode = e), t);
  }
  function xs(e, t, n) {
    return (
      (t = gt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = n),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
      }),
      t
    );
  }
  var Rd = new WeakMap();
  function qt(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = Rd.get(e);
      return n !== void 0
        ? n
        : ((t = { value: e, source: t, stack: Tf(t) }), Rd.set(e, t), t);
    }
    return { value: e, source: t, stack: Tf(t) };
  }
  var ri = [],
    ui = 0,
    Or = null,
    nl = 0,
    It = [],
    Vt = 0,
    Yn = null,
    rn = 1,
    un = "";
  function Cn(e, t) {
    ((ri[ui++] = nl), (ri[ui++] = Or), (Or = e), (nl = t));
  }
  function xd(e, t, n) {
    ((It[Vt++] = rn), (It[Vt++] = un), (It[Vt++] = Yn), (Yn = e));
    var a = rn;
    e = un;
    var r = 32 - _t(a) - 1;
    ((a &= ~(1 << r)), (n += 1));
    var s = 32 - _t(t) + r;
    if (30 < s) {
      var f = r - (r % 5);
      ((s = (a & ((1 << f) - 1)).toString(32)),
        (a >>= f),
        (r -= f),
        (rn = (1 << (32 - _t(t) + r)) | (n << r) | a),
        (un = s + e));
    } else ((rn = (1 << s) | (n << r) | a), (un = e));
  }
  function Ar(e) {
    e.return !== null && (Cn(e, 1), xd(e, 1, 0));
  }
  function Ds(e) {
    for (; e === Or;)
      ((Or = ri[--ui]), (ri[ui] = null), (nl = ri[--ui]), (ri[ui] = null));
    for (; e === Yn;)
      ((Yn = It[--Vt]),
        (It[Vt] = null),
        (un = It[--Vt]),
        (It[Vt] = null),
        (rn = It[--Vt]),
        (It[Vt] = null));
  }
  function Dd(e, t) {
    ((It[Vt++] = rn),
      (It[Vt++] = un),
      (It[Vt++] = Yn),
      (rn = t.id),
      (un = t.overflow),
      (Yn = e));
  }
  var $e = null,
    we = null,
    re = !1,
    Qn = null,
    Gt = !1,
    ws = Error(o(519));
  function kn(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        ""
      )
    );
    throw (al(qt(t, e)), ws);
  }
  function wd(e) {
    var t = e.stateNode,
      n = e.type,
      a = e.memoizedProps;
    switch (((t[nt] = e), (t[yt] = a), n)) {
      case "dialog":
        (oe("cancel", t), oe("close", t));
        break;
      case "iframe":
      case "object":
      case "embed":
        oe("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < _l.length; n++) oe(_l[n], t);
        break;
      case "source":
        oe("error", t);
        break;
      case "img":
      case "image":
      case "link":
        (oe("error", t), oe("load", t));
        break;
      case "details":
        oe("toggle", t);
        break;
      case "input":
        (oe("invalid", t),
          Yf(
            t,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0
          ));
        break;
      case "select":
        oe("invalid", t);
        break;
      case "textarea":
        (oe("invalid", t), kf(t, a.value, a.defaultValue, a.children));
    }
    ((n = a.children),
      (typeof n != "string" && typeof n != "number" && typeof n != "bigint") ||
      t.textContent === "" + n ||
      a.suppressHydrationWarning === !0 ||
      Pm(t.textContent, n)
        ? (a.popover != null && (oe("beforetoggle", t), oe("toggle", t)),
          a.onScroll != null && oe("scroll", t),
          a.onScrollEnd != null && oe("scrollend", t),
          a.onClick != null && (t.onclick = ln),
          (t = !0))
        : (t = !1),
      t || kn(e, !0));
  }
  function _r(e) {
    for ($e = e.return; $e;)
      switch ($e.tag) {
        case 5:
        case 31:
        case 13:
          Gt = !1;
          return;
        case 27:
        case 3:
          Gt = !0;
          return;
        default:
          $e = $e.return;
      }
  }
  function si(e) {
    if (e !== $e) return !1;
    if (!re) return (_r(e), (re = !0), !1);
    var t = e.tag,
      n;
    if (
      ((n = t !== 3 && t !== 27) &&
        ((n = t === 5) &&
          ((n = e.type),
          (n =
            !(n !== "form" && n !== "button") || sc(e.type, e.memoizedProps))),
        (n = !n)),
      n && we && kn(e),
      _r(e),
      t === 13)
    ) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(o(317));
      we = gp(e);
    } else if (t === 31) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(o(317));
      we = gp(e);
    } else
      t === 27
        ? ((t = we), ua(e.type) ? ((e = gc), (gc = null), (we = e)) : (we = t))
        : (we = $e ? Qt(e.stateNode.nextSibling) : null);
    return !0;
  }
  function Ta() {
    ((we = $e = null), (re = !1));
  }
  function Ms() {
    var e = Qn;
    return (
      e !== null &&
        (bt === null ? (bt = e) : bt.push.apply(bt, e), (Qn = null)),
      e
    );
  }
  function al(e) {
    Qn === null ? (Qn = [e]) : Qn.push(e);
  }
  var zs = nn(null),
    Oa = null,
    Rn = null;
  function Xn(e, t, n) {
    (De(zs, t._currentValue), (t._currentValue = n));
  }
  function xn(e) {
    ((e._currentValue = zs.current), tt(zs));
  }
  function Nr(e, t, n) {
    for (; e !== null;) {
      var a = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), a !== null && (a.childLanes |= t))
          : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t),
        e === n)
      )
        break;
      e = e.return;
    }
  }
  function Us(e, t, n, a) {
    var r = e.child;
    for (r !== null && (r.return = e); r !== null;) {
      var s = r.dependencies;
      if (s !== null) {
        var f = r.child;
        s = s.firstContext;
        e: for (; s !== null;) {
          var h = s;
          s = r;
          for (var m = 0; m < t.length; m++)
            if (h.context === t[m]) {
              ((s.lanes |= n),
                (h = s.alternate),
                h !== null && (h.lanes |= n),
                Nr(s.return, n, e),
                a || (f = null));
              break e;
            }
          s = h.next;
        }
      } else if (r.tag === 18) {
        if (((f = r.return), f === null)) throw Error(o(341));
        ((f.lanes |= n),
          (s = f.alternate),
          s !== null && (s.lanes |= n),
          Nr(f, n, e),
          (f = null));
      } else
        r.tag === 13 &&
        r.memoizedState !== null &&
        r.memoizedState.dehydrated === null
          ? ((r.lanes |= n),
            (f = r.alternate),
            f !== null && (f.lanes |= n),
            Nr(r.return, n, e),
            (f = r.child),
            (f = f !== null ? f.sibling : null))
          : (f = r.child);
      if (f !== null) f.return = r;
      else
        for (f = r; f !== null;) {
          if (f === e) {
            f = null;
            break;
          }
          if (((r = f.sibling), r !== null)) {
            ((r.return = f.return), (f = r));
            break;
          }
          f = f.return;
        }
      r = f;
    }
  }
  function Aa(e, t, n, a) {
    e = null;
    for (var r = t, s = !1; r !== null;) {
      if (!s) {
        if ((r.flags & 524288) !== 0) s = !0;
        else if ((r.flags & 262144) !== 0) break;
      }
      if (r.tag === 10) {
        var f = r.alternate;
        if (f === null) throw Error(o(387));
        if (((f = f.memoizedProps), f !== null)) {
          var h = r.type;
          Ct(r.pendingProps.value, f.value) ||
            (e !== null ? e.push(h) : (e = [h]));
        }
      } else if (r === Wl.current) {
        if (((f = r.alternate), f === null)) throw Error(o(387));
        f.memoizedState.memoizedState !== r.memoizedState.memoizedState &&
          (e !== null ? e.push(zi) : (e = [zi]));
      }
      r = r.return;
    }
    return (e !== null && Us(t, e, n, a), (t.flags |= 262144), e !== null);
  }
  function Cr(e) {
    for (e = e.firstContext; e !== null;) {
      if (!Ct(e.context._currentValue, e.memoizedValue)) return !0;
      e = e.next;
    }
    return !1;
  }
  function _a(e) {
    ((Oa = e),
      (Rn = null),
      (e = e.dependencies),
      e !== null && (e.firstContext = null));
  }
  function at(e) {
    return Md(Oa, e);
  }
  function Rr(e, t) {
    return (Oa === null && _a(e), Md(e, t));
  }
  function Md(e, t) {
    var n = t._currentValue;
    if (((t = { context: t, memoizedValue: n, next: null }), Rn === null)) {
      if (e === null) throw Error(o(308));
      ((Rn = t),
        (e.dependencies = { lanes: 0, firstContext: t }),
        (e.flags |= 524288));
    } else Rn = Rn.next = t;
    return n;
  }
  var L0 =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var e = [],
              t = (this.signal = {
                aborted: !1,
                addEventListener: function (n, a) {
                  e.push(a);
                }
              });
            this.abort = function () {
              ((t.aborted = !0),
                e.forEach(function (n) {
                  return n();
                }));
            };
          },
    j0 = l.unstable_scheduleCallback,
    H0 = l.unstable_NormalPriority,
    Ie = {
      $$typeof: Je,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
  function Ls() {
    return { controller: new L0(), data: new Map(), refCount: 0 };
  }
  function il(e) {
    (e.refCount--,
      e.refCount === 0 &&
        j0(H0, function () {
          e.controller.abort();
        }));
  }
  function zd(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (
        n === null && (n = e.transitionTypes = []), e = 0;
        e < t.length;
        e++
      ) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var ll = null;
  function B0(e) {
    var t = e.transitionTypes;
    return ((e.transitionTypes = null), t);
  }
  var rl = null,
    js = 0,
    Na = 0,
    oi = null;
  function q0(e, t) {
    if (rl === null) {
      var n = (rl = []);
      ((js = 0),
        (Na = Wo()),
        (oi = {
          status: "pending",
          value: void 0,
          then: function (a) {
            n.push(a);
          }
        }));
    }
    return (js++, t.then(Ud, Ud), t);
  }
  function Ud() {
    if (--js === 0 && ((ll = null), rl !== null)) {
      oi !== null && (oi.status = "fulfilled");
      var e = rl;
      ((rl = null), (Na = 0), (oi = null));
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function I0(e, t) {
    var n = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (r) {
          n.push(r);
        }
      };
    return (
      e.then(
        function () {
          ((a.status = "fulfilled"), (a.value = t));
          for (var r = 0; r < n.length; r++) (0, n[r])(t);
        },
        function (r) {
          for (a.status = "rejected", a.reason = r, r = 0; r < n.length; r++)
            (0, n[r])(void 0);
        }
      ),
      a
    );
  }
  var Ld = Y.S;
  Y.S = function (e, t) {
    if (
      ((Cm = Ot()),
      typeof t == "object" &&
        t !== null &&
        typeof t.then == "function" &&
        q0(e, t),
      ll !== null)
    )
      for (var n = Ci; n !== null;) (zd(n, ll), (n = n.next));
    if (((n = e.types), n !== null)) {
      for (var a = Ci; a !== null;) (zd(a, n), (a = a.next));
      if (Na !== 0) {
        ((a = ll), a === null && (a = ll = []));
        for (var r = 0; r < n.length; r++) {
          var s = n[r];
          a.indexOf(s) === -1 && a.push(s);
        }
      }
    }
    Ld !== null && Ld(e, t);
  };
  var Ca = nn(null);
  function Hs() {
    var e = Ca.current;
    return e !== null ? e : Re.pooledCache;
  }
  function xr(e, t) {
    t === null ? De(Ca, Ca.current) : De(Ca, t.pool);
  }
  function jd() {
    var e = Hs();
    return e === null ? null : { parent: Ie._currentValue, pool: e };
  }
  var ci = Error(o(460)),
    Bs = Error(o(474)),
    Dr = Error(o(542)),
    wr = { then: function () {} };
  function Hd(e) {
    return ((e = e.status), e === "fulfilled" || e === "rejected");
  }
  function Bd(e, t, n) {
    switch (
      ((n = e[n]),
      n === void 0 ? e.push(t) : n !== t && (t.then(ln, ln), (t = n)),
      t.status)
    ) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw (
          (e = t.reason),
          Id(e),
          e === void 0 && !("reason" in t) ? Error(o(600)) : e
        );
      default:
        if (typeof t.status == "string") t.then(ln, ln);
        else {
          if (((e = Re), e !== null && 100 < e.shellSuspendCounter))
            throw Error(o(482));
          ((e = t),
            (e.status = "pending"),
            e.then(
              function (a) {
                if (t.status === "pending") {
                  var r = t;
                  ((r.status = "fulfilled"), (r.value = a));
                }
              },
              function (a) {
                if (t.status === "pending") {
                  var r = t;
                  ((r.status = "rejected"), (r.reason = a));
                }
              }
            ));
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw ((e = t.reason), Id(e), e);
        }
        throw ((xa = t), ci);
    }
  }
  function Ra(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function"
        ? ((xa = n), ci)
        : n;
    }
  }
  var xa = null;
  function qd() {
    if (xa === null) throw Error(o(459));
    var e = xa;
    return ((xa = null), e);
  }
  function Id(e) {
    if (e === ci || e === Dr) throw Error(o(483));
  }
  var fi = null,
    ul = 0;
  function Mr(e) {
    var t = ul;
    return ((ul += 1), fi === null && (fi = []), Bd(fi, e, t));
  }
  function Zn(e, t) {
    ((t = t.props.ref), (e.ref = t !== void 0 ? t : null));
  }
  function zr(e, t) {
    throw t.$$typeof === ve
      ? Error(o(525))
      : ((e = Object.prototype.toString.call(t)),
        Error(
          o(
            31,
            e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e
          )
        ));
  }
  function Vd(e) {
    function t(E, y) {
      if (e) {
        var T = E.deletions;
        T === null ? ((E.deletions = [y]), (E.flags |= 16)) : T.push(y);
      }
    }
    function n(E, y) {
      if (!e) return null;
      for (; y !== null;) (t(E, y), (y = y.sibling));
      return null;
    }
    function a(E) {
      for (var y = new Map(); E !== null;)
        (E.key === null ? y.set(E.index, E) : y.set(E.key, E), (E = E.sibling));
      return y;
    }
    function r(E, y) {
      return ((E = Nn(E, y)), (E.index = 0), (E.sibling = null), E);
    }
    function s(E, y, T) {
      return (
        (E.index = T),
        e
          ? ((T = E.alternate),
            T !== null
              ? ((T = T.index), T < y ? ((E.flags |= 2), y) : T)
              : ((E.flags |= 134217730), y))
          : ((E.flags |= 1048576), y)
      );
    }
    function f(E) {
      return (e && E.alternate === null && (E.flags |= 134217730), E);
    }
    function h(E, y, T, R) {
      return y === null || y.tag !== 6
        ? ((y = Rs(T, E.mode, R)), (y.return = E), y)
        : ((y = r(y, T)), (y.return = E), y);
    }
    function m(E, y, T, R) {
      var q = T.type;
      return q === jt
        ? ((E = _(E, y, T.props.children, R, T.key)), Zn(E, T), E)
        : y !== null &&
            (y.elementType === q ||
              (typeof q == "object" &&
                q !== null &&
                q.$$typeof === Se &&
                Ra(q) === y.type))
          ? ((y = r(y, T.props)), Zn(y, T), (y.return = E), y)
          : ((y = Tr(T.type, T.key, T.props, null, E.mode, R)),
            Zn(y, T),
            (y.return = E),
            y);
    }
    function b(E, y, T, R) {
      return y === null ||
        y.tag !== 4 ||
        y.stateNode.containerInfo !== T.containerInfo ||
        y.stateNode.implementation !== T.implementation
        ? ((y = xs(T, E.mode, R)), (y.return = E), y)
        : ((y = r(y, T.children || [])), (y.return = E), y);
    }
    function _(E, y, T, R, q) {
      return y === null || y.tag !== 7
        ? ((y = Sa(T, E.mode, R, q)), (y.return = E), y)
        : ((y = r(y, T)), (y.return = E), y);
    }
    function x(E, y, T) {
      if (
        (typeof y == "string" && y !== "") ||
        typeof y == "number" ||
        typeof y == "bigint"
      )
        return ((y = Rs("" + y, E.mode, T)), (y.return = E), y);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case tn:
            return (
              (T = Tr(y.type, y.key, y.props, null, E.mode, T)),
              Zn(T, y),
              (T.return = E),
              T
            );
          case Lt:
            return ((y = xs(y, E.mode, T)), (y.return = E), y);
          case Se:
            return ((y = Ra(y)), x(E, y, T));
        }
        if (Ee(y) || K(y))
          return ((y = Sa(y, E.mode, T, null)), (y.return = E), y);
        if (typeof y.then == "function") return x(E, Mr(y), T);
        if (y.$$typeof === Je) return x(E, Rr(E, y), T);
        zr(E, y);
      }
      return null;
    }
    function v(E, y, T, R) {
      var q = y !== null ? y.key : null;
      if (
        (typeof T == "string" && T !== "") ||
        typeof T == "number" ||
        typeof T == "bigint"
      )
        return q !== null ? null : h(E, y, "" + T, R);
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case tn:
            return T.key === q ? m(E, y, T, R) : null;
          case Lt:
            return T.key === q ? b(E, y, T, R) : null;
          case Se:
            return ((T = Ra(T)), v(E, y, T, R));
        }
        if (Ee(T) || K(T)) return q !== null ? null : _(E, y, T, R, null);
        if (typeof T.then == "function") return v(E, y, Mr(T), R);
        if (T.$$typeof === Je) return v(E, y, Rr(E, T), R);
        zr(E, T);
      }
      return null;
    }
    function A(E, y, T, R, q) {
      if (
        (typeof R == "string" && R !== "") ||
        typeof R == "number" ||
        typeof R == "bigint"
      )
        return ((E = E.get(T) || null), h(y, E, "" + R, q));
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case tn:
            return (
              (E = E.get(R.key === null ? T : R.key) || null),
              m(y, E, R, q)
            );
          case Lt:
            return (
              (E = E.get(R.key === null ? T : R.key) || null),
              b(y, E, R, q)
            );
          case Se:
            return ((R = Ra(R)), A(E, y, T, R, q));
        }
        if (Ee(R) || K(R)) return ((E = E.get(T) || null), _(y, E, R, q, null));
        if (typeof R.then == "function") return A(E, y, T, Mr(R), q);
        if (R.$$typeof === Je) return A(E, y, T, Rr(y, R), q);
        zr(y, R);
      }
      return null;
    }
    function L(E, y, T, R) {
      for (
        var q = null, fe = null, Q = y, J = (y = 0), Ye = null;
        Q !== null && J < T.length;
        J++
      ) {
        Q.index > J ? ((Ye = Q), (Q = null)) : (Ye = Q.sibling);
        var he = v(E, Q, T[J], R);
        if (he === null) {
          Q === null && (Q = Ye);
          break;
        }
        (e && Q && he.alternate === null && t(E, Q),
          (y = s(he, y, J)),
          fe === null ? (q = he) : (fe.sibling = he),
          (fe = he),
          (Q = Ye));
      }
      if (J === T.length) return (n(E, Q), re && Cn(E, J), q);
      if (Q === null) {
        for (; J < T.length; J++)
          ((Q = x(E, T[J], R)),
            Q !== null &&
              ((y = s(Q, y, J)),
              fe === null ? (q = Q) : (fe.sibling = Q),
              (fe = Q)));
        return (re && Cn(E, J), q);
      }
      for (Q = a(Q); J < T.length; J++)
        ((Ye = A(Q, E, J, T[J], R)),
          Ye !== null &&
            (e &&
              ((he = Ye.alternate),
              he !== null && Q.delete(he.key === null ? J : he.key)),
            (y = s(Ye, y, J)),
            fe === null ? (q = Ye) : (fe.sibling = Ye),
            (fe = Ye)));
      return (
        e &&
          Q.forEach(function (da) {
            return t(E, da);
          }),
        re && Cn(E, J),
        q
      );
    }
    function V(E, y, T, R) {
      if (T == null) throw Error(o(151));
      for (
        var q = null, fe = null, Q = y, J = (y = 0), Ye = null, he = T.next();
        Q !== null && !he.done;
        J++, he = T.next()
      ) {
        Q.index > J ? ((Ye = Q), (Q = null)) : (Ye = Q.sibling);
        var da = v(E, Q, he.value, R);
        if (da === null) {
          Q === null && (Q = Ye);
          break;
        }
        (e && Q && da.alternate === null && t(E, Q),
          (y = s(da, y, J)),
          fe === null ? (q = da) : (fe.sibling = da),
          (fe = da),
          (Q = Ye));
      }
      if (he.done) return (n(E, Q), re && Cn(E, J), q);
      if (Q === null) {
        for (; !he.done; J++, he = T.next())
          ((he = x(E, he.value, R)),
            he !== null &&
              ((y = s(he, y, J)),
              fe === null ? (q = he) : (fe.sibling = he),
              (fe = he)));
        return (re && Cn(E, J), q);
      }
      for (Q = a(Q); !he.done; J++, he = T.next())
        ((he = A(Q, E, J, he.value, R)),
          he !== null &&
            (e &&
              ((Ye = he.alternate),
              Ye !== null && Q.delete(Ye.key === null ? J : Ye.key)),
            (y = s(he, y, J)),
            fe === null ? (q = he) : (fe.sibling = he),
            (fe = he)));
      return (
        e &&
          Q.forEach(function (bE) {
            return t(E, bE);
          }),
        re && Cn(E, J),
        q
      );
    }
    function ie(E, y, T, R) {
      if (
        (typeof T == "object" &&
          T !== null &&
          T.type === jt &&
          T.key === null &&
          T.props.ref === void 0 &&
          (T = T.props.children),
        typeof T == "object" && T !== null)
      ) {
        switch (T.$$typeof) {
          case tn:
            e: {
              for (var q = T.key; y !== null;) {
                if (y.key === q) {
                  if (((q = T.type), q === jt)) {
                    if (y.tag === 7) {
                      (n(E, y.sibling),
                        (R = r(y, T.props.children)),
                        Zn(R, T),
                        (R.return = E),
                        (E = R));
                      break e;
                    }
                  } else if (
                    y.elementType === q ||
                    (typeof q == "object" &&
                      q !== null &&
                      q.$$typeof === Se &&
                      Ra(q) === y.type)
                  ) {
                    (n(E, y.sibling),
                      (R = r(y, T.props)),
                      Zn(R, T),
                      (R.return = E),
                      (E = R));
                    break e;
                  }
                  n(E, y);
                  break;
                } else t(E, y);
                y = y.sibling;
              }
              T.type === jt
                ? ((R = Sa(T.props.children, E.mode, R, T.key)),
                  Zn(R, T),
                  (R.return = E),
                  (E = R))
                : ((R = Tr(T.type, T.key, T.props, null, E.mode, R)),
                  Zn(R, T),
                  (R.return = E),
                  (E = R));
            }
            return f(E);
          case Lt:
            e: {
              for (q = T.key; y !== null;) {
                if (y.key === q)
                  if (
                    y.tag === 4 &&
                    y.stateNode.containerInfo === T.containerInfo &&
                    y.stateNode.implementation === T.implementation
                  ) {
                    (n(E, y.sibling),
                      (R = r(y, T.children || [])),
                      (R.return = E),
                      (E = R));
                    break e;
                  } else {
                    n(E, y);
                    break;
                  }
                else t(E, y);
                y = y.sibling;
              }
              ((R = xs(T, E.mode, R)), (R.return = E), (E = R));
            }
            return f(E);
          case Se:
            return ((T = Ra(T)), ie(E, y, T, R));
        }
        if (Ee(T)) return L(E, y, T, R);
        if (K(T)) {
          if (((q = K(T)), typeof q != "function")) throw Error(o(150));
          return ((T = q.call(T)), V(E, y, T, R));
        }
        if (typeof T.then == "function") return ie(E, y, Mr(T), R);
        if (T.$$typeof === Je) return ie(E, y, Rr(E, T), R);
        zr(E, T);
      }
      return (typeof T == "string" && T !== "") ||
        typeof T == "number" ||
        typeof T == "bigint"
        ? ((T = "" + T),
          y !== null && y.tag === 6
            ? (n(E, y.sibling), (R = r(y, T)), (R.return = E), (E = R))
            : (n(E, y), (R = Rs(T, E.mode, R)), (R.return = E), (E = R)),
          f(E))
        : n(E, y);
    }
    return function (E, y, T, R) {
      try {
        ul = 0;
        var q = ie(E, y, T, R);
        return ((fi = null), q);
      } catch (Q) {
        if (Q === ci || Q === Dr) throw Q;
        var fe = gt(29, Q, null, E.mode);
        return ((fe.lanes = R), (fe.return = E), fe);
      }
    };
  }
  var Da = Vd(!0),
    Gd = Vd(!1),
    Kn = !1;
  function qs(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Is(e, t) {
    ((e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          callbacks: null
        }));
  }
  function Jn(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Fn(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (be & 2) !== 0)) {
      var r = a.pending;
      return (
        r === null ? (t.next = t) : ((t.next = r.next), (r.next = t)),
        (a.pending = t),
        (t = Sr(e)),
        _d(e, null, n),
        t
      );
    }
    return (br(e, a, t, n), Sr(e));
  }
  function sl(e, t, n) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194048) !== 0))
    ) {
      var a = t.lanes;
      ((a &= e.pendingLanes), (n |= a), (t.lanes = n), xf(e, n));
    }
  }
  function Vs(e, t) {
    var n = e.updateQueue,
      a = e.alternate;
    if (a !== null && ((a = a.updateQueue), n === a)) {
      var r = null,
        s = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          (s === null ? (r = s = f) : (s = s.next = f), (n = n.next));
        } while (n !== null);
        s === null ? (r = s = t) : (s = s.next = t);
      } else r = s = t;
      ((n = {
        baseState: a.baseState,
        firstBaseUpdate: r,
        lastBaseUpdate: s,
        shared: a.shared,
        callbacks: a.callbacks
      }),
        (e.updateQueue = n));
      return;
    }
    ((e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t));
  }
  var Gs = !1;
  function ol() {
    if (Gs) {
      var e = oi;
      if (e !== null) throw e;
    }
  }
  function cl(e, t, n, a) {
    Gs = !1;
    var r = e.updateQueue;
    Kn = !1;
    var s = r.firstBaseUpdate,
      f = r.lastBaseUpdate,
      h = r.shared.pending;
    if (h !== null) {
      r.shared.pending = null;
      var m = h,
        b = m.next;
      ((m.next = null), f === null ? (s = b) : (f.next = b), (f = m));
      var _ = e.alternate;
      _ !== null &&
        ((_ = _.updateQueue),
        (h = _.lastBaseUpdate),
        h !== f &&
          (h === null ? (_.firstBaseUpdate = b) : (h.next = b),
          (_.lastBaseUpdate = m)));
    }
    if (s !== null) {
      var x = r.baseState;
      ((f = 0), (_ = b = m = null), (h = s));
      do {
        var v = h.lane & -536870913,
          A = v !== h.lane;
        if (A ? (ce & v) === v : (a & v) === v) {
          (v !== 0 && v === Na && (Gs = !0),
            _ !== null &&
              (_ = _.next =
                {
                  lane: 0,
                  tag: h.tag,
                  payload: h.payload,
                  callback: null,
                  next: null
                }));
          e: {
            var L = e,
              V = h;
            v = t;
            var ie = n;
            switch (V.tag) {
              case 1:
                if (((L = V.payload), typeof L == "function")) {
                  x = L.call(ie, x, v);
                  break e;
                }
                x = L;
                break e;
              case 3:
                L.flags = (L.flags & -65537) | 128;
              case 0:
                if (
                  ((L = V.payload),
                  (v = typeof L == "function" ? L.call(ie, x, v) : L),
                  v == null)
                )
                  break e;
                x = le({}, x, v);
                break e;
              case 2:
                Kn = !0;
            }
          }
          ((v = h.callback),
            v !== null &&
              ((e.flags |= 64),
              A && (e.flags |= 8192),
              (A = r.callbacks),
              A === null ? (r.callbacks = [v]) : A.push(v)));
        } else
          ((A = {
            lane: v,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          }),
            _ === null ? ((b = _ = A), (m = x)) : (_ = _.next = A),
            (f |= v));
        if (((h = h.next), h === null)) {
          if (((h = r.shared.pending), h === null)) break;
          ((A = h),
            (h = A.next),
            (A.next = null),
            (r.lastBaseUpdate = A),
            (r.shared.pending = null));
        }
      } while (!0);
      (_ === null && (m = x),
        (r.baseState = m),
        (r.firstBaseUpdate = b),
        (r.lastBaseUpdate = _),
        s === null && (r.shared.lanes = 0),
        (aa |= f),
        (e.lanes = f),
        (e.memoizedState = x));
    }
  }
  function Yd(e, t) {
    if (typeof e != "function") throw Error(o(191, e));
    e.call(t);
  }
  function Qd(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++) Yd(n[e], t);
  }
  var $n = nn(null),
    Ur = nn(0);
  function kd(e, t) {
    ((e = Un), De(Ur, e), De($n, t), (Un = e | t.baseLanes));
  }
  function Ys() {
    (De(Ur, Un), De($n, $n.current));
  }
  function Qs() {
    ((Un = Ur.current), tt($n), tt(Ur));
  }
  var it = nn(null),
    ct = null;
  function Pn(e) {
    var t = e.alternate;
    (De(lt, lt.current & 1),
      De(it, e),
      ct === null &&
        (t === null || $n.current !== null || t.memoizedState !== null) &&
        (ct = e));
  }
  function ks(e) {
    (De(lt, lt.current), De(it, e), ct === null && (ct = e));
  }
  function Xd(e) {
    e.tag === 22
      ? (De(lt, lt.current), De(it, e), ct === null && (ct = e))
      : Wn();
  }
  function Wn() {
    (De(lt, lt.current), De(it, it.current));
  }
  function Rt(e) {
    (tt(it), ct === e && (ct = null), tt(lt));
  }
  var lt = nn(0);
  function fl(e, t) {
    (De(it, it.current), De(lt, t));
  }
  function Xs(e) {
    (tt(lt), tt(it), ct === e && (ct = null));
  }
  function Lr(e) {
    for (var t = e; t !== null;) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && ((n = n.dehydrated), n === null || pc(n) || yc(n)))
          return t;
      } else if (
        t.tag === 19 &&
        t.memoizedProps.revealOrder !== "independent"
      ) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        ((t.child.return = t), (t = t.child));
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
    return null;
  }
  var Dn = 0,
    ae = null,
    Ne = null,
    Ve = null,
    jr = !1,
    di = !1,
    wa = !1,
    Hr = 0,
    dl = 0,
    hi = null,
    V0 = 0;
  function je() {
    throw Error(o(321));
  }
  function Zs(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Ct(e[n], t[n])) return !1;
    return !0;
  }
  function Ks(e, t, n, a, r, s) {
    return (
      (Dn = s),
      (ae = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (Y.H = e === null || e.memoizedState === null ? xh : Dh),
      (wa = !1),
      (s = n(a, r)),
      (wa = !1),
      di && (s = Kd(t, n, a, r)),
      Zd(e),
      s
    );
  }
  function Zd(e) {
    Y.H = Qr;
    var t = Ne !== null && Ne.next !== null;
    if (((Dn = 0), (Ve = Ne = ae = null), (jr = !1), (dl = 0), (hi = null), t))
      throw Error(o(300));
    e === null ||
      Ge ||
      ((e = e.dependencies), e !== null && Cr(e) && (Ge = !0));
  }
  function Kd(e, t, n, a) {
    ae = e;
    var r = 0;
    do {
      if ((di && (hi = null), (dl = 0), (di = !1), 25 <= r))
        throw Error(o(301));
      if (((r += 1), (Ve = Ne = null), e.updateQueue != null)) {
        var s = e.updateQueue;
        ((s.lastEffect = null),
          (s.events = null),
          (s.stores = null),
          s.memoCache != null && (s.memoCache.index = 0));
      }
      ((Y.H = J0), (s = t(n, a)));
    } while (di);
    return s;
  }
  function G0() {
    var e = Y.H,
      t = e.useState()[0];
    return (
      (t = typeof t.then == "function" ? hl(t) : t),
      (e = e.useState()[0]),
      (Ne !== null ? Ne.memoizedState : null) !== e && (ae.flags |= 1024),
      t
    );
  }
  function Js() {
    var e = Hr !== 0;
    return ((Hr = 0), e);
  }
  function Fs(e, t, n) {
    ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~n));
  }
  function $s(e) {
    if (jr) {
      for (e = e.memoizedState; e !== null;) {
        var t = e.queue;
        (t !== null && (t.pending = null), (e = e.next));
      }
      jr = !1;
    }
    ((Dn = 0), (Ve = Ne = ae = null), (di = !1), (dl = Hr = 0), (hi = null));
  }
  function dt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return (Ve === null ? (ae.memoizedState = Ve = e) : (Ve = Ve.next = e), Ve);
  }
  function Be() {
    if (Ne === null) {
      var e = ae.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ne.next;
    var t = Ve === null ? ae.memoizedState : Ve.next;
    if (t !== null) ((Ve = t), (Ne = e));
    else {
      if (e === null)
        throw ae.alternate === null ? Error(o(467)) : Error(o(310));
      ((Ne = e),
        (e = {
          memoizedState: Ne.memoizedState,
          baseState: Ne.baseState,
          baseQueue: Ne.baseQueue,
          queue: Ne.queue,
          next: null
        }),
        Ve === null ? (ae.memoizedState = Ve = e) : (Ve = Ve.next = e));
    }
    return Ve;
  }
  function Br() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function hl(e) {
    var t = dl;
    return (
      (dl += 1),
      hi === null && (hi = []),
      (e = Bd(hi, e, t)),
      (t = ae),
      (Ve === null ? t.memoizedState : Ve.next) === null &&
        ((t = t.alternate),
        (Y.H = t === null || t.memoizedState === null ? xh : Dh)),
      e
    );
  }
  function qr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return hl(e);
      if (e.$$typeof === U) return;
      if (e.$$typeof === Je) return at(e);
    }
    throw Error(o(438, String(e)));
  }
  function Ps(e) {
    var t = null,
      n = ae.updateQueue;
    if ((n !== null && (t = n.memoCache), t == null)) {
      var a = ae.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (t = {
              data: a.data.map(function (r) {
                return r.slice();
              }),
              index: 0
            })));
    }
    if (
      (t == null && (t = { data: [], index: 0 }),
      n === null && ((n = Br()), (ae.updateQueue = n)),
      (n.memoCache = t),
      (n = t.data[t.index]),
      n === void 0)
    )
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++) n[a] = ma;
    return (t.index++, n);
  }
  function wn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ir(e) {
    var t = Be();
    return Ws(t, Ne, e);
  }
  function Ws(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = n;
    var r = e.baseQueue,
      s = a.pending;
    if (s !== null) {
      if (r !== null) {
        var f = r.next;
        ((r.next = s.next), (s.next = f));
      }
      ((t.baseQueue = r = s), (a.pending = null));
    }
    if (((s = e.baseState), r === null)) e.memoizedState = s;
    else {
      t = r.next;
      var h = (f = null),
        m = null,
        b = t,
        _ = !1;
      do {
        var x = b.lane & -536870913;
        if (x !== b.lane ? (ce & x) === x : (Dn & x) === x) {
          var v = b.revertLane;
          if (v === 0)
            (m !== null &&
              (m = m.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: b.action,
                  hasEagerState: b.hasEagerState,
                  eagerState: b.eagerState,
                  next: null
                }),
              x === Na && (_ = !0));
          else if ((Dn & v) === v) {
            ((b = b.next), v === Na && (_ = !0));
            continue;
          } else
            ((x = {
              lane: 0,
              revertLane: b.revertLane,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }),
              m === null ? ((h = m = x), (f = s)) : (m = m.next = x),
              (ae.lanes |= v),
              (aa |= v));
          ((x = b.action),
            wa && n(s, x),
            (s = b.hasEagerState ? b.eagerState : n(s, x)));
        } else
          ((v = {
            lane: x,
            revertLane: b.revertLane,
            gesture: b.gesture,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          }),
            m === null ? ((h = m = v), (f = s)) : (m = m.next = v),
            (ae.lanes |= x),
            (aa |= x));
        b = b.next;
      } while (b !== null && b !== t);
      if (
        (m === null ? (f = s) : (m.next = h),
        !Ct(s, e.memoizedState) && ((Ge = !0), _ && ((n = oi), n !== null)))
      )
        throw n;
      ((e.memoizedState = s),
        (e.baseState = f),
        (e.baseQueue = m),
        (a.lastRenderedState = s));
    }
    return (r === null && (a.lanes = 0), [e.memoizedState, a.dispatch]);
  }
  function eo(e) {
    var t = Be(),
      n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch,
      r = n.pending,
      s = t.memoizedState;
    if (r !== null) {
      n.pending = null;
      var f = (r = r.next);
      do ((s = e(s, f.action)), (f = f.next));
      while (f !== r);
      (Ct(s, t.memoizedState) || (Ge = !0),
        (t.memoizedState = s),
        t.baseQueue === null && (t.baseState = s),
        (n.lastRenderedState = s));
    }
    return [s, a];
  }
  function Jd(e, t, n) {
    var a = ae,
      r = Be(),
      s = re;
    if (s) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = t();
    var f = !Ct((Ne || r).memoizedState, n);
    if (
      (f && ((r.memoizedState = n), (Ge = !0)),
      (r = r.queue),
      ao(Pd.bind(null, a, r, e), [e]),
      (e =
        r.getSnapshot !== t ||
        f ||
        (Ve !== null && (Ve.memoizedState.tag & 1) !== 0)),
      mi(e ? 9 : 8, { destroy: void 0 }, $d.bind(null, a, r, n, t), null),
      e)
    ) {
      if (((a.flags |= 2048), Re === null)) throw Error(o(349));
      s || (Dn & 127) !== 0 || Fd(a, t, n);
    }
    return n;
  }
  function Fd(e, t, n) {
    ((e.flags |= 16384),
      (e = { getSnapshot: t, value: n }),
      (t = ae.updateQueue),
      t === null
        ? ((t = Br()), (ae.updateQueue = t), (t.stores = [e]))
        : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
  }
  function $d(e, t, n, a) {
    ((t.value = n), (t.getSnapshot = a), Wd(t) && eh(e));
  }
  function Pd(e, t, n) {
    return n(function () {
      Wd(t) && eh(e);
    });
  }
  function Wd(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Ct(e, n);
    } catch {
      return !0;
    }
  }
  function eh(e) {
    var t = ba(e, 2);
    t !== null && St(t, e, 2);
  }
  function to(e) {
    var t = dt();
    if (typeof e == "function") {
      var n = e;
      if (((e = n()), wa)) {
        In(!0);
        try {
          n();
        } finally {
          In(!1);
        }
      }
    }
    return (
      (t.memoizedState = t.baseState = e),
      (t.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: wn,
        lastRenderedState: e
      }),
      t
    );
  }
  function th(e, t, n, a) {
    return ((e.baseState = n), Ws(e, Ne, typeof a == "function" ? a : wn));
  }
  function Y0(e, t, n, a, r) {
    if (Yr(e)) throw Error(o(485));
    if (((e = t.action), e !== null)) {
      var s = {
        payload: r,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (f) {
          s.listeners.push(f);
        }
      };
      (Y.T !== null ? n(!0) : (s.isTransition = !1),
        a(s),
        (n = t.pending),
        n === null
          ? ((s.next = t.pending = s), nh(t, s))
          : ((s.next = n.next), (t.pending = n.next = s)));
    }
  }
  function nh(e, t) {
    var n = t.action,
      a = t.payload,
      r = e.state;
    if (t.isTransition) {
      var s = Y.T,
        f = {};
      ((f.types = s !== null ? s.types : null), (Y.T = f));
      try {
        var h = n(r, a),
          m = Y.S;
        (m !== null && m(f, h), ah(e, t, h));
      } catch (b) {
        no(e, t, b);
      } finally {
        (s !== null && f.types !== null && (s.types = f.types), (Y.T = s));
      }
    } else
      try {
        ((s = n(r, a)), ah(e, t, s));
      } catch (b) {
        no(e, t, b);
      }
  }
  function ah(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function"
      ? n.then(
          function (a) {
            ih(e, t, a);
          },
          function (a) {
            return no(e, t, a);
          }
        )
      : ih(e, t, n);
  }
  function ih(e, t, n) {
    ((t.status = "fulfilled"),
      (t.value = n),
      lh(t),
      (e.state = n),
      (t = e.pending),
      t !== null &&
        ((n = t.next),
        n === t ? (e.pending = null) : ((n = n.next), (t.next = n), nh(e, n))));
  }
  function no(e, t, n) {
    var a = e.pending;
    if (((e.pending = null), a !== null)) {
      a = a.next;
      do ((t.status = "rejected"), (t.reason = n), lh(t), (t = t.next));
      while (t !== a);
    }
    e.action = null;
  }
  function lh(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function rh(e, t) {
    return t;
  }
  function uh(e, t) {
    if (re) {
      var n = Re.formState;
      if (n !== null) {
        e: {
          var a = ae;
          if (re) {
            if (we) {
              t: {
                for (var r = we, s = Gt; r.nodeType !== 8;) {
                  if (!s) {
                    r = null;
                    break t;
                  }
                  if (((r = Qt(r.nextSibling)), r === null)) {
                    r = null;
                    break t;
                  }
                }
                ((s = r.data), (r = s === "F!" || s === "F" ? r : null));
              }
              if (r) {
                ((we = Qt(r.nextSibling)), (a = r.data === "F!"));
                break e;
              }
            }
            kn(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return (
      (n = dt()),
      (n.memoizedState = n.baseState = t),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: rh,
        lastRenderedState: t
      }),
      (n.queue = a),
      (n = Nh.bind(null, ae, a)),
      (a.dispatch = n),
      (a = to(!1)),
      (s = so.bind(null, ae, !1, a.queue)),
      (a = dt()),
      (r = { state: t, dispatch: null, action: e, pending: null }),
      (a.queue = r),
      (n = Y0.bind(null, ae, r, s, n)),
      (r.dispatch = n),
      (a.memoizedState = e),
      [t, n, !1]
    );
  }
  function sh(e) {
    var t = Be();
    return oh(t, Ne, e);
  }
  function oh(e, t, n) {
    if (
      ((t = Ws(e, t, rh)[0]),
      (e = Ir(wn)[0]),
      typeof t == "object" && t !== null && typeof t.then == "function")
    )
      try {
        var a = hl(t);
      } catch (f) {
        throw f === ci ? Dr : f;
      }
    else a = t;
    t = Be();
    var r = t.queue,
      s = r.dispatch;
    return (
      n !== t.memoizedState &&
        ((ae.flags |= 2048),
        mi(9, { destroy: void 0 }, Q0.bind(null, r, n), null)),
      [a, s, e]
    );
  }
  function Q0(e, t) {
    e.action = t;
  }
  function ch(e) {
    var t = Be(),
      n = Ne;
    if (n !== null) return oh(t, n, e);
    (Be(), (t = t.memoizedState), (n = Be()));
    var a = n.queue.dispatch;
    return ((n.memoizedState = e), [t, a, !1]);
  }
  function mi(e, t, n, a) {
    return (
      (e = { tag: e, create: n, deps: a, inst: t, next: null }),
      (t = ae.updateQueue),
      t === null && ((t = Br()), (ae.updateQueue = t)),
      (n = t.lastEffect),
      n === null
        ? (t.lastEffect = e.next = e)
        : ((a = n.next), (n.next = e), (e.next = a), (t.lastEffect = e)),
      e
    );
  }
  function fh() {
    return Be().memoizedState;
  }
  function Vr(e, t, n, a) {
    var r = dt();
    ((ae.flags |= e),
      (r.memoizedState = mi(
        1 | t,
        { destroy: void 0 },
        n,
        a === void 0 ? null : a
      )));
  }
  function Gr(e, t, n, a) {
    var r = Be();
    a = a === void 0 ? null : a;
    var s = r.memoizedState.inst;
    Ne !== null && a !== null && Zs(a, Ne.memoizedState.deps)
      ? (r.memoizedState = mi(t, s, n, a))
      : ((ae.flags |= e), (r.memoizedState = mi(1 | t, s, n, a)));
  }
  function dh(e, t) {
    Vr(8390656, 8, e, t);
  }
  function ao(e, t) {
    Gr(2048, 8, e, t);
  }
  function k0(e) {
    ae.flags |= 4;
    var t = ae.updateQueue;
    if (t === null) ((t = Br()), (ae.updateQueue = t), (t.events = [e]));
    else {
      var n = t.events;
      n === null ? (t.events = [e]) : n.push(e);
    }
  }
  function hh(e) {
    var t = Be().memoizedState;
    return (
      k0({ ref: t, nextImpl: e }),
      function () {
        if ((be & 2) !== 0) throw Error(o(440));
        return t.impl.apply(void 0, arguments);
      }
    );
  }
  function mh(e, t) {
    return Gr(4, 2, e, t);
  }
  function ph(e, t) {
    return Gr(4, 4, e, t);
  }
  function yh(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function () {
        typeof n == "function" ? n() : t(null);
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
  function gh(e, t, n) {
    ((n = n != null ? n.concat([e]) : null), Gr(4, 4, yh.bind(null, t, e), n));
  }
  function io() {}
  function vh(e, t) {
    var n = Be();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Zs(t, a[1]) ? a[0] : ((n.memoizedState = [e, t]), e);
  }
  function Eh(e, t) {
    var n = Be();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Zs(t, a[1])) return a[0];
    if (((a = e()), wa)) {
      In(!0);
      try {
        e();
      } finally {
        In(!1);
      }
    }
    return ((n.memoizedState = [a, t]), a);
  }
  function lo(e, t, n) {
    return n === void 0 || ((Dn & 1073741824) !== 0 && (ce & 261930) === 0)
      ? (e.memoizedState = t)
      : ((e.memoizedState = n), (e = xm()), (ae.lanes |= e), (aa |= e), n);
  }
  function bh(e, t, n, a) {
    return Ct(n, t)
      ? n
      : $n.current !== null
        ? ((e = lo(e, n, a)), Ct(e, t) || (Ge = !0), e)
        : (Dn & 106) === 0 || ((Dn & 1073741824) !== 0 && (ce & 261930) === 0)
          ? ((Ge = !0), (e.memoizedState = n))
          : ((e = xm()), (ae.lanes |= e), (aa |= e), t);
  }
  function Sh(e, t, n, a, r) {
    var s = ee.p;
    ee.p = s !== 0 && 8 > s ? s : 8;
    var f = Y.T,
      h = {};
    ((h.types = f !== null ? f.types : null), (Y.T = h), so(e, !1, t, n));
    try {
      var m = r(),
        b = Y.S;
      if (
        (b !== null && b(h, m),
        m !== null && typeof m == "object" && typeof m.then == "function")
      ) {
        var _ = I0(m, a);
        ml(e, t, _, Mt(e));
      } else ml(e, t, a, Mt(e));
    } catch (x) {
      ml(e, t, { then: function () {}, status: "rejected", reason: x }, Mt());
    } finally {
      ((ee.p = s),
        f !== null && h.types !== null && (f.types = h.types),
        (Y.T = f));
    }
  }
  function X0() {}
  function ro(e, t, n, a) {
    if (e.tag !== 5) throw Error(o(476));
    var r = Th(e).queue;
    Sh(
      e,
      r,
      t,
      bn,
      n === null
        ? X0
        : function () {
            return (Oh(e), n(a));
          }
    );
  }
  function Th(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: bn,
      baseState: bn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: wn,
        lastRenderedState: bn
      },
      next: null
    };
    var n = {};
    return (
      (t.next = {
        memoizedState: n,
        baseState: n,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: wn,
          lastRenderedState: n
        },
        next: null
      }),
      (e.memoizedState = t),
      (e = e.alternate),
      e !== null && (e.memoizedState = t),
      t
    );
  }
  function Oh(e) {
    var t = Th(e);
    (t.next === null && (t = e.alternate.memoizedState),
      ml(e, t.next.queue, {}, Mt()));
  }
  function uo() {
    return at(zi);
  }
  function Ah() {
    return Be().memoizedState;
  }
  function _h() {
    return Be().memoizedState;
  }
  function Z0(e) {
    for (var t = e.return; t !== null;) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Mt();
          e = Jn(n);
          var a = Fn(t, e, n);
          (a !== null && (St(a, t, n), sl(a, t, n)),
            (t = { cache: Ls() }),
            (e.payload = t));
          return;
      }
      t = t.return;
    }
  }
  function K0(e, t, n) {
    var a = Mt();
    ((n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }),
      Yr(e)
        ? Ch(t, n)
        : ((n = Ns(e, t, n, a)), n !== null && (St(n, e, a), Rh(n, t, a))));
  }
  function Nh(e, t, n) {
    var a = Mt();
    ml(e, t, n, a);
  }
  function ml(e, t, n, a) {
    var r = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Yr(e)) Ch(t, r);
    else {
      var s = e.alternate;
      if (
        e.lanes === 0 &&
        (s === null || s.lanes === 0) &&
        ((s = t.lastRenderedReducer), s !== null)
      )
        try {
          var f = t.lastRenderedState,
            h = s(f, n);
          if (((r.hasEagerState = !0), (r.eagerState = h), Ct(h, f)))
            return (br(e, t, r, 0), Re === null && Er(), !1);
        } catch {}
      if (((n = Ns(e, t, r, a)), n !== null))
        return (St(n, e, a), Rh(n, t, a), !0);
    }
    return !1;
  }
  function so(e, t, n, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: Wo(),
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }),
      Yr(e))
    ) {
      if (t) throw Error(o(479));
    } else ((t = Ns(e, n, a, 2)), t !== null && St(t, e, 2));
  }
  function Yr(e) {
    var t = e.alternate;
    return e === ae || (t !== null && t === ae);
  }
  function Ch(e, t) {
    di = jr = !0;
    var n = e.pending;
    (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (e.pending = t));
  }
  function Rh(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      ((a &= e.pendingLanes), (n |= a), (t.lanes = n), xf(e, n));
    }
  }
  var Qr = {
      readContext: at,
      use: qr,
      useCallback: je,
      useContext: je,
      useEffect: je,
      useImperativeHandle: je,
      useLayoutEffect: je,
      useInsertionEffect: je,
      useMemo: je,
      useReducer: je,
      useRef: je,
      useState: je,
      useDebugValue: je,
      useDeferredValue: je,
      useTransition: je,
      useSyncExternalStore: je,
      useId: je,
      useHostTransitionStatus: je,
      useFormState: je,
      useActionState: je,
      useOptimistic: je,
      useMemoCache: je,
      useCacheRefresh: je,
      useEffectEvent: je
    },
    xh = {
      readContext: at,
      use: qr,
      useCallback: function (e, t) {
        return ((dt().memoizedState = [e, t === void 0 ? null : t]), e);
      },
      useContext: at,
      useEffect: dh,
      useImperativeHandle: function (e, t, n) {
        ((n = n != null ? n.concat([e]) : null),
          Vr(4194308, 4, yh.bind(null, t, e), n));
      },
      useLayoutEffect: function (e, t) {
        return Vr(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        Vr(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var n = dt();
        t = t === void 0 ? null : t;
        var a = e();
        if (wa) {
          In(!0);
          try {
            e();
          } finally {
            In(!1);
          }
        }
        return ((n.memoizedState = [a, t]), a);
      },
      useReducer: function (e, t, n) {
        var a = dt();
        if (n !== void 0) {
          var r = n(t);
          if (wa) {
            In(!0);
            try {
              n(t);
            } finally {
              In(!1);
            }
          }
        } else r = t;
        return (
          (a.memoizedState = a.baseState = r),
          (e = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: r
          }),
          (a.queue = e),
          (e = e.dispatch = K0.bind(null, ae, e)),
          [a.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = dt();
        return ((e = { current: e }), (t.memoizedState = e));
      },
      useState: function (e) {
        e = to(e);
        var t = e.queue,
          n = Nh.bind(null, ae, t);
        return ((t.dispatch = n), [e.memoizedState, n]);
      },
      useDebugValue: io,
      useDeferredValue: function (e, t) {
        var n = dt();
        return lo(n, e, t);
      },
      useTransition: function () {
        var e = to(!1);
        return (
          (e = Sh.bind(null, ae, e.queue, !0, !1)),
          (dt().memoizedState = e),
          [!1, e]
        );
      },
      useSyncExternalStore: function (e, t, n) {
        var a = ae,
          r = dt();
        if (re) {
          if (n === void 0) throw Error(o(407));
          n = n();
        } else {
          if (((n = t()), Re === null)) throw Error(o(349));
          (ce & 127) !== 0 || Fd(a, t, n);
        }
        r.memoizedState = n;
        var s = { value: n, getSnapshot: t };
        return (
          (r.queue = s),
          dh(Pd.bind(null, a, s, e), [e]),
          (a.flags |= 2048),
          mi(9, { destroy: void 0 }, $d.bind(null, a, s, n, t), null),
          n
        );
      },
      useId: function () {
        var e = dt(),
          t = Re.identifierPrefix;
        if (re) {
          var n = un,
            a = rn;
          ((n = (a & ~(1 << (32 - _t(a) - 1))).toString(32) + n),
            (t = "_" + t + "R_" + n),
            (n = Hr++),
            0 < n && (t += "H" + n.toString(32)),
            (t += "_"));
        } else ((n = V0++), (t = "_" + t + "r_" + n.toString(32) + "_"));
        return (e.memoizedState = t);
      },
      useHostTransitionStatus: uo,
      useFormState: uh,
      useActionState: uh,
      useOptimistic: function (e) {
        var t = dt();
        t.memoizedState = t.baseState = e;
        var n = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        };
        return (
          (t.queue = n),
          (t = so.bind(null, ae, !0, n)),
          (n.dispatch = t),
          [e, t]
        );
      },
      useMemoCache: Ps,
      useCacheRefresh: function () {
        return (dt().memoizedState = Z0.bind(null, ae));
      },
      useEffectEvent: function (e) {
        var t = dt(),
          n = { impl: e };
        return (
          (t.memoizedState = n),
          function () {
            if ((be & 2) !== 0) throw Error(o(440));
            return n.impl.apply(void 0, arguments);
          }
        );
      }
    },
    Dh = {
      readContext: at,
      use: qr,
      useCallback: vh,
      useContext: at,
      useEffect: ao,
      useImperativeHandle: gh,
      useInsertionEffect: mh,
      useLayoutEffect: ph,
      useMemo: Eh,
      useReducer: Ir,
      useRef: fh,
      useState: function () {
        return Ir(wn);
      },
      useDebugValue: io,
      useDeferredValue: function (e, t) {
        var n = Be();
        return bh(n, Ne.memoizedState, e, t);
      },
      useTransition: function () {
        var e = Ir(wn)[0],
          t = Be().memoizedState;
        return [typeof e == "boolean" ? e : hl(e), t];
      },
      useSyncExternalStore: Jd,
      useId: Ah,
      useHostTransitionStatus: uo,
      useFormState: sh,
      useActionState: sh,
      useOptimistic: function (e, t) {
        var n = Be();
        return th(n, Ne, e, t);
      },
      useMemoCache: Ps,
      useCacheRefresh: _h,
      useEffectEvent: hh
    },
    J0 = {
      readContext: at,
      use: qr,
      useCallback: vh,
      useContext: at,
      useEffect: ao,
      useImperativeHandle: gh,
      useInsertionEffect: mh,
      useLayoutEffect: ph,
      useMemo: Eh,
      useReducer: eo,
      useRef: fh,
      useState: function () {
        return eo(wn);
      },
      useDebugValue: io,
      useDeferredValue: function (e, t) {
        var n = Be();
        return Ne === null ? lo(n, e, t) : bh(n, Ne.memoizedState, e, t);
      },
      useTransition: function () {
        var e = eo(wn)[0],
          t = Be().memoizedState;
        return [typeof e == "boolean" ? e : hl(e), t];
      },
      useSyncExternalStore: Jd,
      useId: Ah,
      useHostTransitionStatus: uo,
      useFormState: ch,
      useActionState: ch,
      useOptimistic: function (e, t) {
        var n = Be();
        return Ne !== null
          ? th(n, Ne, e, t)
          : ((n.baseState = e), [e, n.queue.dispatch]);
      },
      useMemoCache: Ps,
      useCacheRefresh: _h,
      useEffectEvent: hh
    };
  function oo(e, t, n, a) {
    ((t = e.memoizedState),
      (n = n(a, t)),
      (n = n == null ? t : le({}, t, n)),
      (e.memoizedState = n),
      e.lanes === 0 && (e.updateQueue.baseState = n));
  }
  var co = {
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var a = Mt(),
        r = Jn(a);
      ((r.payload = t),
        n != null && (r.callback = n),
        (t = Fn(e, r, a)),
        t !== null && (St(t, e, a), sl(t, e, a)));
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var a = Mt(),
        r = Jn(a);
      ((r.tag = 1),
        (r.payload = t),
        n != null && (r.callback = n),
        (t = Fn(e, r, a)),
        t !== null && (St(t, e, a), sl(t, e, a)));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = Mt(),
        a = Jn(n);
      ((a.tag = 2),
        t != null && (a.callback = t),
        (t = Fn(e, a, n)),
        t !== null && (St(t, e, n), sl(t, e, n)));
    }
  };
  function wh(e, t, n, a, r, s, f) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(a, s, f)
        : t.prototype && t.prototype.isPureReactComponent
          ? !el(n, a) || !el(r, s)
          : !0
    );
  }
  function Mh(e, t, n, a) {
    ((e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(n, a),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(n, a),
      t.state !== e && co.enqueueReplaceState(t, t.state, null));
  }
  function Ma(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t) a !== "ref" && (n[a] = t[a]);
    }
    if ((e = e.defaultProps)) {
      n === t && (n = le({}, n));
      for (var r in e) n[r] === void 0 && (n[r] = e[r]);
    }
    return n;
  }
  function zh(e) {
    vr(e);
  }
  function Uh(e) {
    console.error(e);
  }
  function Lh(e) {
    vr(e);
  }
  function kr(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function jh(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (r) {
      setTimeout(function () {
        throw r;
      });
    }
  }
  function fo(e, t, n) {
    return (
      (n = Jn(n)),
      (n.tag = 3),
      (n.payload = { element: null }),
      (n.callback = function () {
        kr(e, t);
      }),
      n
    );
  }
  function Hh(e) {
    return ((e = Jn(e)), (e.tag = 3), e);
  }
  function Bh(e, t, n, a) {
    var r = n.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var s = a.value;
      ((e.payload = function () {
        return r(s);
      }),
        (e.callback = function () {
          jh(t, n, a);
        }));
    }
    var f = n.stateNode;
    f !== null &&
      typeof f.componentDidCatch == "function" &&
      (e.callback = function () {
        (jh(t, n, a),
          typeof r != "function" &&
            (ia === null ? (ia = new Set([this])) : ia.add(this)));
        var h = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: h !== null ? h : ""
        });
      });
  }
  function F0(e, t, n, a, r) {
    if (
      ((n.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((t = n.alternate),
        t !== null && Aa(t, n, r, !0),
        (n = it.current),
        n !== null)
      ) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return (
              ct === null ? du() : n.alternate === null && He === 0 && (He = 3),
              (n.flags &= -257),
              (n.flags |= 65536),
              (n.lanes = r),
              a === wr
                ? (n.flags |= 16384)
                : ((t = n.updateQueue),
                  t === null ? (n.updateQueue = new Set([a])) : t.add(a),
                  Fo(e, a, r)),
              !1
            );
          case 22:
            return (
              (n.flags |= 65536),
              a === wr
                ? (n.flags |= 16384)
                : ((t = n.updateQueue),
                  t === null
                    ? ((t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a])
                      }),
                      (n.updateQueue = t))
                    : ((n = t.retryQueue),
                      n === null ? (t.retryQueue = new Set([a])) : n.add(a)),
                  Fo(e, a, r)),
              !1
            );
        }
        throw Error(o(435, n.tag));
      }
      return (Fo(e, a, r), du(), !1);
    }
    if (re)
      return (
        (t = it.current),
        t !== null
          ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            (t.flags |= 65536),
            (t.lanes = r),
            a !== ws && ((e = Error(o(422), { cause: a })), al(qt(e, n))))
          : (a !== ws && ((t = Error(o(423), { cause: a })), al(qt(t, n))),
            (e = e.current.alternate),
            (e.flags |= 65536),
            (r &= -r),
            (e.lanes |= r),
            (a = qt(a, n)),
            (r = fo(e.stateNode, a, r)),
            Vs(e, r),
            He !== 4 && (He = 2)),
        !1
      );
    var s = Error(o(520), { cause: a });
    if (
      ((s = qt(s, n)),
      Tl === null ? (Tl = [s]) : Tl.push(s),
      He !== 4 && (He = 2),
      t === null)
    )
      return !0;
    ((a = qt(a, n)), (n = t));
    do {
      switch (n.tag) {
        case 3:
          return (
            (n.flags |= 65536),
            (e = r & -r),
            (n.lanes |= e),
            (e = fo(n.stateNode, a, e)),
            Vs(n, e),
            !1
          );
        case 1:
          if (
            ((t = n.type),
            (s = n.stateNode),
            (n.flags & 128) === 0 &&
              (typeof t.getDerivedStateFromError == "function" ||
                (s !== null &&
                  typeof s.componentDidCatch == "function" &&
                  (ia === null || !ia.has(s)))))
          )
            return (
              (n.flags |= 65536),
              (r &= -r),
              (n.lanes |= r),
              (r = Hh(r)),
              Bh(r, e, n, a),
              Vs(n, r),
              !1
            );
          break;
        case 22:
          if (n.memoizedState !== null) return ((n.flags |= 65536), !1);
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var ho = Error(o(461)),
    Ge = !1;
  function Ze(e, t, n, a) {
    t.child = e === null ? Gd(t, null, n, a) : Da(t, e.child, n, a);
  }
  function qh(e, t, n, a, r) {
    n = n.render;
    var s = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var h in a) h !== "ref" && (f[h] = a[h]);
    } else f = a;
    return (
      _a(t),
      (a = Ks(e, t, n, f, s, r)),
      (h = Js()),
      e !== null && !Ge
        ? (Fs(e, t, r), Mn(e, t, r))
        : (re && h && Ar(t), (t.flags |= 1), Ze(e, t, a, r), t.child)
    );
  }
  function Ih(e, t, n, a, r) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" &&
        !Cs(s) &&
        s.defaultProps === void 0 &&
        n.compare === null
        ? ((t.tag = 15), (t.type = s), Vh(e, t, s, a, r))
        : ((e = Tr(n.type, null, a, t, t.mode, r)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((s = e.child), !So(e, r))) {
      var f = s.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : el), n(f, a) && e.ref === t.ref)
      )
        return Mn(e, t, r);
    }
    return (
      (t.flags |= 1),
      (e = Nn(s, a)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function Vh(e, t, n, a, r) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (el(s, a) && e.ref === t.ref)
        if (((Ge = !1), (t.pendingProps = a = s), So(e, r)))
          (e.flags & 131072) !== 0 && (Ge = !0);
        else return ((t.lanes = e.lanes), Mn(e, t, r));
    }
    return mo(e, t, n, a, r);
  }
  function Gh(e, t, n, a) {
    var r = a.children,
      s = e !== null ? e.memoizedState : null;
    if (
      (e === null &&
        t.stateNode === null &&
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null
        }),
      a.mode === "hidden")
    ) {
      if ((t.flags & 128) !== 0) {
        if (((s = s !== null ? s.baseLanes | n : n), e !== null)) {
          for (a = t.child = e.child, r = 0; a !== null;)
            ((r = r | a.lanes | a.childLanes), (a = a.sibling));
          a = r & ~s;
        } else ((a = 0), (t.child = null));
        return Yh(e, t, s, n, a);
      }
      if ((n & 536870912) !== 0)
        ((t.memoizedState = { baseLanes: 0, cachePool: null }),
          e !== null && xr(t, s !== null ? s.cachePool : null),
          s !== null ? kd(t, s) : Ys(),
          Xd(t));
      else
        return (
          (a = t.lanes = 536870912),
          Yh(e, t, s !== null ? s.baseLanes | n : n, n, a)
        );
    } else
      s !== null
        ? (xr(t, s.cachePool), kd(t, s), Wn(), (t.memoizedState = null))
        : (e !== null && xr(t, null), Ys(), Wn());
    return (Ze(e, t, r, n), t.child);
  }
  function pl(e, t) {
    return (
      (e !== null && e.tag === 22) ||
        t.stateNode !== null ||
        (t.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null
        }),
      t.sibling
    );
  }
  function Yh(e, t, n, a, r) {
    var s = Hs();
    return (
      (s = s === null ? null : { parent: Ie._currentValue, pool: s }),
      (t.memoizedState = { baseLanes: n, cachePool: s }),
      e !== null && xr(t, null),
      Ys(),
      Xd(t),
      e !== null && Aa(e, t, a, !0),
      (t.childLanes = r),
      null
    );
  }
  function Xr(e, t) {
    return (
      (t = Zr({ mode: t.mode, children: t.children }, e.mode)),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function Qh(e, t, n) {
    return (
      Da(t, e.child, null, n),
      (e = Xr(t, t.pendingProps)),
      (e.flags |= 2),
      Rt(t),
      (t.memoizedState = null),
      e
    );
  }
  function $0(e, t, n) {
    var a = t.pendingProps,
      r = (t.flags & 128) !== 0;
    if (((t.flags &= -129), e === null)) {
      if (re) {
        if (a.mode === "hidden")
          return (
            (e = Xr(t, a)),
            (t.lanes = 536870912),
            (e.memoizedState = { baseLanes: 0, cachePool: null }),
            pl(null, e)
          );
        if (
          (ks(t),
          (e = we)
            ? ((e = yp(e, Gt)),
              (e = e !== null && e.data === "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Yn !== null ? { id: rn, overflow: un } : null,
                  retryLane: 536870912,
                  hydrationErrors: null
                }),
                (n = Cd(e)),
                (n.return = t),
                (t.child = n),
                ($e = t),
                (we = null)))
            : (e = null),
          e === null)
        )
          throw kn(t);
        return ((t.lanes = 536870912), null);
      }
      return Xr(t, a);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var f = s.dehydrated;
      if ((ks(t), r))
        if (t.flags & 256) ((t.flags &= -257), (t = Qh(e, t, n)));
        else if (t.memoizedState !== null)
          ((t.child = e.child), (t.flags |= 128), (t = null));
        else throw Error(o(558));
      else if (
        (Ge || Aa(e, t, n, !1), (r = (n & e.childLanes) !== 0), Ge || r)
      ) {
        if ($n.current === null) {
          if (
            ((a = Re),
            a !== null && ((f = Df(a, n)), f !== 0 && f !== s.retryLane))
          )
            throw ((s.retryLane = f), ba(e, f), St(a, e, f), ho);
          du();
        }
        t = Qh(e, t, n);
      } else
        ((e = s.treeContext),
          (we = Qt(f.nextSibling)),
          ($e = t),
          (re = !0),
          (Qn = null),
          (Gt = !1),
          e !== null && Dd(t, e),
          (t = Xr(t, a)),
          (t.flags |= 134221824));
      return t;
    }
    return (
      (e = Nn(e.child, { mode: a.mode, children: a.children })),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function pi(e, t) {
    var n = t.ref;
    if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object") throw Error(o(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function mo(e, t, n, a, r) {
    return (
      _a(t),
      (n = Ks(e, t, n, a, void 0, r)),
      (a = Js()),
      e !== null && !Ge
        ? (Fs(e, t, r), Mn(e, t, r))
        : (re && a && Ar(t), (t.flags |= 1), Ze(e, t, n, r), t.child)
    );
  }
  function kh(e, t, n, a, r, s) {
    return (
      _a(t),
      (t.updateQueue = null),
      (n = Kd(t, a, n, r)),
      Zd(e),
      (a = Js()),
      e !== null && !Ge
        ? (Fs(e, t, s), Mn(e, t, s))
        : (re && a && Ar(t), (t.flags |= 1), Ze(e, t, n, s), t.child)
    );
  }
  function Xh(e, t, n, a, r) {
    if ((_a(t), t.stateNode === null)) {
      var s = li,
        f = n.contextType;
      (typeof f == "object" && f !== null && (s = at(f)),
        (s = new n(a, s)),
        (t.memoizedState =
          s.state !== null && s.state !== void 0 ? s.state : null),
        (s.updater = co),
        (t.stateNode = s),
        (s._reactInternals = t),
        (s = t.stateNode),
        (s.props = a),
        (s.state = t.memoizedState),
        (s.refs = {}),
        qs(t),
        (f = n.contextType),
        (s.context = typeof f == "object" && f !== null ? at(f) : li),
        (s.state = t.memoizedState),
        (f = n.getDerivedStateFromProps),
        typeof f == "function" && (oo(t, n, f, a), (s.state = t.memoizedState)),
        typeof n.getDerivedStateFromProps == "function" ||
          typeof s.getSnapshotBeforeUpdate == "function" ||
          (typeof s.UNSAFE_componentWillMount != "function" &&
            typeof s.componentWillMount != "function") ||
          ((f = s.state),
          typeof s.componentWillMount == "function" && s.componentWillMount(),
          typeof s.UNSAFE_componentWillMount == "function" &&
            s.UNSAFE_componentWillMount(),
          f !== s.state && co.enqueueReplaceState(s, s.state, null),
          cl(t, a, s, r),
          ol(),
          (s.state = t.memoizedState)),
        typeof s.componentDidMount == "function" && (t.flags |= 4194308),
        (a = !0));
    } else if (e === null) {
      s = t.stateNode;
      var h = t.memoizedProps,
        m = Ma(n, h);
      s.props = m;
      var b = s.context,
        _ = n.contextType;
      ((f = li), typeof _ == "object" && _ !== null && (f = at(_)));
      var x = n.getDerivedStateFromProps;
      ((_ =
        typeof x == "function" ||
        typeof s.getSnapshotBeforeUpdate == "function"),
        (h = t.pendingProps !== h),
        _ ||
          (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
            typeof s.componentWillReceiveProps != "function") ||
          ((h || b !== f) && Mh(t, s, a, f)),
        (Kn = !1));
      var v = t.memoizedState;
      ((s.state = v),
        cl(t, a, s, r),
        ol(),
        (b = t.memoizedState),
        h || v !== b || Kn
          ? (typeof x == "function" && (oo(t, n, x, a), (b = t.memoizedState)),
            (m = Kn || wh(t, n, m, a, v, b, f))
              ? (_ ||
                  (typeof s.UNSAFE_componentWillMount != "function" &&
                    typeof s.componentWillMount != "function") ||
                  (typeof s.componentWillMount == "function" &&
                    s.componentWillMount(),
                  typeof s.UNSAFE_componentWillMount == "function" &&
                    s.UNSAFE_componentWillMount()),
                typeof s.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof s.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = a),
                (t.memoizedState = b)),
            (s.props = a),
            (s.state = b),
            (s.context = f),
            (a = m))
          : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
            (a = !1)));
    } else {
      ((s = t.stateNode),
        Is(e, t),
        (f = t.memoizedProps),
        (_ = Ma(n, f)),
        (s.props = _),
        (x = t.pendingProps),
        (v = s.context),
        (b = n.contextType),
        (m = li),
        typeof b == "object" && b !== null && (m = at(b)),
        (h = n.getDerivedStateFromProps),
        (b =
          typeof h == "function" ||
          typeof s.getSnapshotBeforeUpdate == "function") ||
          (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
            typeof s.componentWillReceiveProps != "function") ||
          ((f !== x || v !== m) && Mh(t, s, a, m)),
        (Kn = !1),
        (v = t.memoizedState),
        (s.state = v),
        cl(t, a, s, r),
        ol());
      var A = t.memoizedState;
      f !== x ||
      v !== A ||
      Kn ||
      (e !== null && e.dependencies !== null && Cr(e.dependencies))
        ? (typeof h == "function" && (oo(t, n, h, a), (A = t.memoizedState)),
          (_ =
            Kn ||
            wh(t, n, _, a, v, A, m) ||
            (e !== null && e.dependencies !== null && Cr(e.dependencies)))
            ? (b ||
                (typeof s.UNSAFE_componentWillUpdate != "function" &&
                  typeof s.componentWillUpdate != "function") ||
                (typeof s.componentWillUpdate == "function" &&
                  s.componentWillUpdate(a, A, m),
                typeof s.UNSAFE_componentWillUpdate == "function" &&
                  s.UNSAFE_componentWillUpdate(a, A, m)),
              typeof s.componentDidUpdate == "function" && (t.flags |= 4),
              typeof s.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof s.componentDidUpdate != "function" ||
                (f === e.memoizedProps && v === e.memoizedState) ||
                (t.flags |= 4),
              typeof s.getSnapshotBeforeUpdate != "function" ||
                (f === e.memoizedProps && v === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = a),
              (t.memoizedState = A)),
          (s.props = a),
          (s.state = A),
          (s.context = m),
          (a = _))
        : (typeof s.componentDidUpdate != "function" ||
            (f === e.memoizedProps && v === e.memoizedState) ||
            (t.flags |= 4),
          typeof s.getSnapshotBeforeUpdate != "function" ||
            (f === e.memoizedProps && v === e.memoizedState) ||
            (t.flags |= 1024),
          (a = !1));
    }
    return (
      (s = a),
      pi(e, t),
      (a = (t.flags & 128) !== 0),
      s || a
        ? ((s = t.stateNode),
          (n =
            a && typeof n.getDerivedStateFromError != "function"
              ? null
              : s.render()),
          (t.flags |= 1),
          e !== null && a
            ? ((t.child = Da(t, e.child, null, r)),
              (t.child = Da(t, null, n, r)))
            : Ze(e, t, n, r),
          (t.memoizedState = s.state),
          (e = t.child))
        : (e = Mn(e, t, r)),
      e
    );
  }
  function Zh(e, t, n, a) {
    return (Ta(), (t.flags |= 256), Ze(e, t, n, a), t.child);
  }
  var po = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function yo(e) {
    return { baseLanes: e, cachePool: jd() };
  }
  function go(e, t, n) {
    return ((e = e !== null ? e.childLanes & ~n : 0), t && (e |= wt), e);
  }
  function Kh(e, t, n) {
    var a = t.pendingProps,
      r = !1,
      s = (t.flags & 128) !== 0,
      f;
    if (
      ((f = s) ||
        (f =
          e !== null && e.memoizedState === null ? !1 : (lt.current & 2) !== 0),
      f && ((r = !0), (t.flags &= -129)),
      (f = (t.flags & 32) !== 0),
      (t.flags &= -33),
      e === null)
    ) {
      if (re) {
        if (
          (r ? Pn(t) : Wn(),
          (e = we)
            ? ((e = yp(e, Gt)),
              (e = e !== null && e.data !== "&" ? e : null),
              e !== null &&
                ((t.memoizedState = {
                  dehydrated: e,
                  treeContext: Yn !== null ? { id: rn, overflow: un } : null,
                  retryLane: 536870912,
                  hydrationErrors: null
                }),
                (n = Cd(e)),
                (n.return = t),
                (t.child = n),
                ($e = t),
                (we = null)))
            : (e = null),
          e === null)
        )
          throw kn(t);
        return (yc(e) ? (t.lanes = 32) : (t.lanes = 536870912), null);
      }
      return (
        (s = a.children),
        (a = a.fallback),
        r
          ? (Wn(),
            (r = t.mode),
            (s = Zr({ mode: "hidden", children: s }, r)),
            (a = Sa(a, r, n, null)),
            (s.return = t),
            (a.return = t),
            (s.sibling = a),
            (t.child = s),
            (a = t.child),
            (a.memoizedState = yo(n)),
            (a.childLanes = go(e, f, n)),
            (t.memoizedState = po),
            pl(null, a))
          : (Pn(t), vo(t, s))
      );
    }
    var h = e.memoizedState;
    if (h !== null) {
      var m = h.dehydrated;
      if (m !== null) return P0(e, t, s, f, a, m, h, n);
    }
    return r
      ? (Wn(),
        (r = a.fallback),
        (s = t.mode),
        (h = e.child),
        (m = h.sibling),
        (a = Nn(h, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = h.subtreeFlags & 1206910976),
        m !== null ? (r = Nn(m, r)) : ((r = Sa(r, s, n, null)), (r.flags |= 2)),
        (r.return = t),
        (a.return = t),
        (a.sibling = r),
        (t.child = a),
        pl(null, a),
        (a = t.child),
        (r = e.child.memoizedState),
        r === null
          ? (r = yo(n))
          : ((s = r.cachePool),
            s !== null
              ? ((h = Ie._currentValue),
                (s = s.parent !== h ? { parent: h, pool: h } : s))
              : (s = jd()),
            (r = { baseLanes: r.baseLanes | n, cachePool: s })),
        (a.memoizedState = r),
        (a.childLanes = go(e, f, n)),
        (t.memoizedState = po),
        pl(e.child, a))
      : (Pn(t),
        (n = e.child),
        (e = n.sibling),
        (n = Nn(n, { mode: "visible", children: a.children })),
        (n.return = t),
        (n.sibling = null),
        e !== null &&
          ((f = t.deletions),
          f === null ? ((t.deletions = [e]), (t.flags |= 16)) : f.push(e)),
        (t.child = n),
        (t.memoizedState = null),
        n);
  }
  function vo(e, t) {
    return (
      (t = Zr({ mode: "visible", children: t }, e.mode)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Zr(e, t) {
    return ((e = gt(22, e, null, t)), (e.lanes = 0), e);
  }
  function Kr(e, t, n) {
    return (
      Da(t, e.child, null, n),
      (e = vo(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function P0(e, t, n, a, r, s, f, h) {
    if (n)
      return t.flags & 256
        ? (Pn(t), (t.flags &= -257), Kr(e, t, h))
        : t.memoizedState !== null
          ? (Wn(), (t.child = e.child), (t.flags |= 128), null)
          : (Wn(),
            (s = r.fallback),
            (f = t.mode),
            (r = Zr({ mode: "visible", children: r.children }, f)),
            (s = Sa(s, f, h, null)),
            (s.flags |= 2),
            (r.return = t),
            (s.return = t),
            (r.sibling = s),
            (t.child = r),
            Da(t, e.child, null, h),
            (r = t.child),
            (r.memoizedState = yo(h)),
            (r.childLanes = go(e, a, h)),
            (t.memoizedState = po),
            pl(null, r));
    if ((Pn(t), yc(s))) {
      if (((a = s.nextSibling && s.nextSibling.dataset), a)) var m = a.dgst;
      return (
        (a = m),
        a !== "" &&
          ((r = Error(o(419))),
          (r.stack = ""),
          (r.digest = a),
          al({ value: r, source: null, stack: null })),
        Kr(e, t, h)
      );
    }
    if ((Ge || Aa(e, t, h, !1), (a = (h & e.childLanes) !== 0), Ge || a)) {
      if ($n.current !== null) return Kr(e, t, h);
      if (
        ((a = Re), a !== null && ((r = Df(a, h)), r !== 0 && r !== f.retryLane))
      )
        throw ((f.retryLane = r), ba(e, r), St(a, e, r), ho);
      return (pc(s) || du(), Kr(e, t, h));
    }
    return pc(s)
      ? ((t.flags |= 192), (t.child = e.child), null)
      : ((e = f.treeContext),
        (we = Qt(s.nextSibling)),
        ($e = t),
        (re = !0),
        (Qn = null),
        (Gt = !1),
        e !== null && Dd(t, e),
        (t = vo(t, r.children)),
        (t.flags |= 134221824),
        t);
  }
  function Jh(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    (a !== null && (a.lanes |= t), Nr(e.return, t, n));
  }
  function Fh(e) {
    for (var t = null; e !== null;) {
      var n = e.alternate;
      (n !== null && Lr(n) === null && (t = e), (e = e.sibling));
    }
    return t;
  }
  function Jr(e, t, n, a, r, s) {
    var f = e.memoizedState;
    f === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: n,
          tailMode: r,
          treeForkCount: s
        })
      : ((f.isBackwards = t),
        (f.rendering = null),
        (f.renderingStartTime = 0),
        (f.last = a),
        (f.tail = n),
        (f.tailMode = r),
        (f.treeForkCount = s));
  }
  function Eo(e) {
    var t = e.child;
    for (e.child = null; t !== null;) {
      var n = t.sibling;
      ((t.sibling = e.child), (e.child = t), (t = n));
    }
  }
  function bo(e, t, n) {
    var a = t.pendingProps,
      r = a.revealOrder,
      s = a.tail;
    a = a.children;
    var f = lt.current;
    if (t.flags & 128) return (fl(t, f), null);
    var h = (f & 2) !== 0;
    if (
      (h ? ((f = (f & 1) | 2), (t.flags |= 128)) : (f &= 1),
      fl(t, f),
      r === "backwards" && e !== null
        ? (Eo(e), Ze(e, t, a, n), Eo(e))
        : Ze(e, t, a, n),
      (a = re ? nl : 0),
      !h && e !== null && (e.flags & 128) !== 0)
    )
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && Jh(e, n, t);
        else if (e.tag === 19) Jh(e, n, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    switch (r) {
      case "backwards":
        ((n = Fh(t.child)),
          n === null
            ? ((r = t.child), (t.child = null))
            : ((r = n.sibling), (n.sibling = null), Eo(t)),
          Jr(t, !0, r, null, s, a));
        break;
      case "unstable_legacy-backwards":
        for (n = null, r = t.child, t.child = null; r !== null;) {
          if (((e = r.alternate), e !== null && Lr(e) === null)) {
            t.child = r;
            break;
          }
          ((e = r.sibling), (r.sibling = n), (n = r), (r = e));
        }
        Jr(t, !0, n, null, s, a);
        break;
      case "together":
        Jr(t, !1, null, null, void 0, a);
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        ((n = Fh(t.child)),
          n === null
            ? ((r = t.child), (t.child = null))
            : ((r = n.sibling), (n.sibling = null)),
          Jr(t, !1, r, n, s, a));
    }
    return t.child;
  }
  function $h(e, t, n) {
    var a = t.pendingProps;
    return (Xn(t, t.type, a.value), Ze(e, t, a.children, n), t.child);
  }
  function Mn(e, t, n) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (aa |= t.lanes),
      (n & t.childLanes) === 0)
    )
      if (e !== null) {
        if ((Aa(e, t, n, !1), (n & t.childLanes) === 0)) return null;
      } else return null;
    if (e !== null && t.child !== e.child) throw Error(o(153));
    if (t.child !== null) {
      for (
        e = t.child, n = Nn(e, e.pendingProps), t.child = n, n.return = t;
        e.sibling !== null;
      )
        ((e = e.sibling),
          (n = n.sibling = Nn(e, e.pendingProps)),
          (n.return = t));
      n.sibling = null;
    }
    return t.child;
  }
  function So(e, t) {
    return (e.lanes & t) !== 0
      ? !0
      : ((e = e.dependencies), !!(e !== null && Cr(e)));
  }
  function W0(e, t, n) {
    switch (t.tag) {
      case 3:
        (er(t, t.stateNode.containerInfo),
          Xn(t, Ie, e.memoizedState.cache),
          Ta());
        break;
      case 27:
      case 5:
        Zu(t);
        break;
      case 4:
        er(t, t.stateNode.containerInfo);
        break;
      case 10:
        Xn(t, t.type, t.memoizedProps.value);
        break;
      case 31:
        if (t.memoizedState !== null) return ((t.flags |= 128), ks(t), null);
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null) return (Pn(t), (t.flags |= 128), null);
          a = Aa(e, t, n, !1);
          var r = t.child.childLanes;
          return a || (n & r) !== 0
            ? Kh(e, t, n)
            : (Pn(t), (e = Mn(e, t, n)), e !== null ? e.sibling : null);
        }
        Pn(t);
        break;
      case 19:
        if (t.flags & 128) return bo(e, t, n);
        if (
          ((r = (e.flags & 128) !== 0),
          (a = (n & t.childLanes) !== 0),
          a || (Aa(e, t, n, !1), (a = (n & t.childLanes) !== 0)),
          r)
        ) {
          if (a) return bo(e, t, n);
          t.flags |= 128;
        }
        if (
          ((r = t.memoizedState),
          r !== null &&
            ((r.rendering = null), (r.tail = null), (r.lastEffect = null)),
          fl(t, lt.current),
          a)
        )
          break;
        return null;
      case 22:
        return ((t.lanes = 0), Gh(e, t, n, t.pendingProps));
      case 24:
        Xn(t, Ie, e.memoizedState.cache);
    }
    return Mn(e, t, n);
  }
  function Ph(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps) Ge = !0;
      else {
        if (!So(e, n) && (t.flags & 128) === 0) return ((Ge = !1), W0(e, t, n));
        Ge = (e.flags & 131072) !== 0;
      }
    else ((Ge = !1), re && (t.flags & 1048576) !== 0 && xd(t, nl, t.index));
    switch (((t.lanes = 0), t.tag)) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (((e = Ra(t.elementType)), (t.type = e), typeof e == "function"))
            Cs(e)
              ? ((a = Ma(e, a)), (t.tag = 1), (t = Xh(null, t, e, a, n)))
              : ((t.tag = 0), (t = mo(null, t, e, a, n)));
          else {
            if (e != null) {
              var r = e.$$typeof;
              if (r === H) {
                ((t.tag = 11), (t = qh(null, t, e, a, n)));
                break e;
              } else if (r === Ce) {
                ((t.tag = 14), (t = Ih(null, t, e, a, n)));
                break e;
              } else if (r === Je) {
                ((t.tag = 10), (t.type = e), (t = $h(null, t, n)));
                break e;
              }
            }
            throw ((t = pe(e) || e), Error(o(306, t, "")));
          }
        }
        return t;
      case 0:
        return mo(e, t, t.type, t.pendingProps, n);
      case 1:
        return ((a = t.type), (r = Ma(a, t.pendingProps)), Xh(e, t, a, r, n));
      case 3:
        e: {
          if ((er(t, t.stateNode.containerInfo), e === null))
            throw Error(o(387));
          a = t.pendingProps;
          var s = t.memoizedState;
          ((r = s.element), Is(e, t), cl(t, a, null, n));
          var f = t.memoizedState;
          if (
            ((a = f.cache),
            Xn(t, Ie, a),
            a !== s.cache && Us(t, [Ie], n, !0),
            ol(),
            (a = f.element),
            s.isDehydrated)
          )
            if (
              ((s = { element: a, isDehydrated: !1, cache: f.cache }),
              (t.updateQueue.baseState = s),
              (t.memoizedState = s),
              t.flags & 256)
            ) {
              t = Zh(e, t, a, n);
              break e;
            } else if (a !== r) {
              ((r = qt(Error(o(424)), t)), al(r), (t = Zh(e, t, a, n)));
              break e;
            } else
              for (
                e = t.stateNode.containerInfo,
                  e.nodeType === 9
                    ? (e = e.body)
                    : (e = e.nodeName === "HTML" ? e.ownerDocument.body : e),
                  we = Qt(e.firstChild),
                  $e = t,
                  re = !0,
                  Qn = null,
                  Gt = !0,
                  n = Gd(t, null, a, n),
                  t.child = n;
                n;
              )
                ((n.flags = (n.flags & -3) | 134221824), (n = n.sibling));
          else {
            if ((Ta(), a === r)) {
              t = Mn(e, t, n);
              break e;
            }
            Ze(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return (
          pi(e, t),
          e === null
            ? (n = Op(t.type, null, t.pendingProps, null))
              ? (t.memoizedState = n)
              : re || (t.stateNode = np(t.type, t.pendingProps, Bn.current, t))
            : (t.memoizedState = Op(
                t.type,
                e.memoizedProps,
                t.pendingProps,
                e.memoizedState
              )),
          null
        );
      case 27:
        return (
          Zu(t),
          e === null &&
            re &&
            ((a = t.stateNode = Ep(t.type, t.pendingProps, Bn.current)),
            ($e = t),
            (Gt = !0),
            (r = we),
            ua(t.type) ? ((gc = r), (we = Qt(a.firstChild))) : (we = r)),
          Ze(e, t, t.pendingProps.children, n),
          pi(e, t),
          e === null && (t.flags |= 4194304),
          t.child
        );
      case 5:
        return (
          e === null &&
            re &&
            ((r = a = we) &&
              ((a = Zv(a, t.type, t.pendingProps, Gt)),
              a !== null
                ? ((t.stateNode = a),
                  ($e = t),
                  (we = Qt(a.firstChild)),
                  (Gt = !1),
                  (r = !0))
                : (r = !1)),
            r || kn(t)),
          Zu(t),
          (r = t.type),
          (s = t.pendingProps),
          (f = e !== null ? e.memoizedProps : null),
          (a = s.children),
          sc(r, s) ? (a = null) : f !== null && sc(r, f) && (t.flags |= 32),
          t.memoizedState !== null &&
            ((r = Ks(e, t, G0, null, null, n)), (zi._currentValue = r)),
          pi(e, t),
          Ze(e, t, a, n),
          t.child
        );
      case 6:
        return (
          e === null &&
            re &&
            ((e = n = we) &&
              ((n = Kv(n, t.pendingProps, Gt)),
              n !== null
                ? ((t.stateNode = n), ($e = t), (we = null), (e = !0))
                : (e = !1)),
            e || kn(t)),
          null
        );
      case 13:
        return Kh(e, t, n);
      case 4:
        return (
          er(t, t.stateNode.containerInfo),
          (a = t.pendingProps),
          e === null ? (t.child = Da(t, null, a, n)) : Ze(e, t, a, n),
          t.child
        );
      case 11:
        return qh(e, t, t.type, t.pendingProps, n);
      case 7:
        return ((a = t.pendingProps), pi(e, t), Ze(e, t, a, n), t.child);
      case 8:
        return (Ze(e, t, t.pendingProps.children, n), t.child);
      case 12:
        return (Ze(e, t, t.pendingProps.children, n), t.child);
      case 10:
        return $h(e, t, n);
      case 9:
        return (
          (r = t.type._context),
          (a = t.pendingProps.children),
          _a(t),
          (r = at(r)),
          (a = a(r)),
          (t.flags |= 1),
          Ze(e, t, a, n),
          t.child
        );
      case 14:
        return Ih(e, t, t.type, t.pendingProps, n);
      case 15:
        return Vh(e, t, t.type, t.pendingProps, n);
      case 19:
        return bo(e, t, n);
      case 31:
        return $0(e, t, n);
      case 22:
        return Gh(e, t, n, t.pendingProps);
      case 24:
        return (
          _a(t),
          (a = at(Ie)),
          e === null
            ? ((r = Hs()),
              r === null &&
                ((r = Re),
                (s = Ls()),
                (r.pooledCache = s),
                s.refCount++,
                s !== null && (r.pooledCacheLanes |= n),
                (r = s)),
              (t.memoizedState = { parent: a, cache: r }),
              qs(t),
              Xn(t, Ie, r))
            : ((e.lanes & n) !== 0 && (Is(e, t), cl(t, null, null, n), ol()),
              (r = e.memoizedState),
              (s = t.memoizedState),
              r.parent !== a
                ? ((r = { parent: a, cache: a }),
                  (t.memoizedState = r),
                  t.lanes === 0 &&
                    (t.memoizedState = t.updateQueue.baseState = r),
                  Xn(t, Ie, a))
                : ((a = s.cache),
                  Xn(t, Ie, a),
                  a !== r.cache && Us(t, [Ie], n, !0))),
          Ze(e, t, t.pendingProps.children, n),
          t.child
        );
      case 30:
        return (
          t.stateNode === null &&
            (t.stateNode = {
              autoName: null,
              paired: null,
              clones: null,
              ref: null
            }),
          (a = t.pendingProps),
          a.name != null && a.name !== "auto"
            ? (t.flags |= e === null ? 18882560 : 18874368)
            : re && Ar(t),
          e !== null && e.memoizedProps.name !== a.name
            ? (t.flags |= 4194816)
            : pi(e, t),
          Ze(e, t, a.children, n),
          t.child
        );
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function zn(e) {
    e.flags |= 4;
  }
  function To(e, t, n, a, r) {
    var s;
    if (
      ((s = (e.mode & 32) !== 0) &&
        (s =
          n === null
            ? Cp(t, a)
            : Cp(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)),
      s)
    ) {
      if (((e.flags |= 16777216), (r & 335544128) === r))
        if (e.stateNode.complete) e.flags |= 8192;
        else if (zm()) e.flags |= 8192;
        else throw ((xa = wr), Bs);
    } else e.flags &= -16777217;
  }
  function Wh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (((e.flags |= 16777216), !Rp(t)))
      if (zm()) e.flags |= 8192;
      else throw ((xa = wr), Bs);
  }
  function Fr(e, t) {
    (t !== null && (e.flags |= 4),
      e.flags & 16384 &&
        ((t = e.tag !== 22 ? Cf() : 536870912), (e.lanes |= t), (bi |= t)));
  }
  function yl(e, t) {
    if (!re)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, a = null; n !== null;)
            (n.alternate !== null && (a = n), (n = n.sibling));
          a === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (a.sibling = null);
          break;
        default:
          for (t = e.tail, n = null; t !== null;)
            (t.alternate !== null && (n = t), (t = t.sibling));
          n === null ? (e.tail = null) : (n.sibling = null);
      }
  }
  function Me(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      n = 0,
      a = 0;
    if (t)
      for (var r = e.child; r !== null;)
        ((n |= r.lanes | r.childLanes),
          (a |= r.subtreeFlags & 1206910976),
          (a |= r.flags & 1206910976),
          (r.return = e),
          (r = r.sibling));
    else
      for (r = e.child; r !== null;)
        ((n |= r.lanes | r.childLanes),
          (a |= r.subtreeFlags),
          (a |= r.flags),
          (r.return = e),
          (r = r.sibling));
    return ((e.subtreeFlags |= a), (e.childLanes = n), t);
  }
  function ev(e, t, n) {
    var a = t.pendingProps;
    switch ((Ds(t), t.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (Me(t), null);
      case 1:
        return (Me(t), null);
      case 3:
        return (
          (n = t.stateNode),
          (a = null),
          e !== null && (a = e.memoizedState.cache),
          t.memoizedState.cache !== a && (t.flags |= 2048),
          xn(Ie),
          Xa(),
          n.pendingContext &&
            ((n.context = n.pendingContext), (n.pendingContext = null)),
          (e === null || e.child === null) &&
            (si(t)
              ? zn(t)
              : e === null ||
                (e.memoizedState.isDehydrated && (t.flags & 256) === 0) ||
                ((t.flags |= 1024), Ms())),
          Me(t),
          null
        );
      case 26:
        var r = t.type,
          s = t.memoizedState;
        return (
          e === null
            ? (zn(t),
              s !== null ? (Me(t), Wh(t, s)) : (Me(t), To(t, r, null, a, n)))
            : s
              ? s !== e.memoizedState
                ? (zn(t), Me(t), Wh(t, s))
                : (Me(t), (t.flags &= -16777217))
              : ((e = e.memoizedProps),
                e !== a && zn(t),
                Me(t),
                To(t, r, e, a, n)),
          null
        );
      case 27:
        if (
          (tr(t),
          (n = Bn.current),
          (r = t.type),
          e !== null && t.stateNode != null)
        )
          e.memoizedProps !== a && zn(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(o(166));
            return (Me(t), (t.subtreeFlags &= -33554433), null);
          }
          ((e = an.current),
            si(t) ? wd(t) : ((e = Ep(r, a, n)), (t.stateNode = e), zn(t)));
        }
        return (Me(t), (t.subtreeFlags &= -33554433), null);
      case 5:
        if ((tr(t), (r = t.type), e !== null && t.stateNode != null))
          e.memoizedProps !== a && zn(t);
        else {
          if (!a) {
            if (t.stateNode === null) throw Error(o(166));
            return (Me(t), (t.subtreeFlags &= -33554433), null);
          }
          if (((s = an.current), si(t))) wd(t);
          else {
            var f = Cl(Bn.current);
            switch (s) {
              case 1:
                s = f.createElementNS("http://www.w3.org/2000/svg", r);
                break;
              case 2:
                s = f.createElementNS("http://www.w3.org/1998/Math/MathML", r);
                break;
              default:
                switch (r) {
                  case "svg":
                    s = f.createElementNS("http://www.w3.org/2000/svg", r);
                    break;
                  case "math":
                    s = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      r
                    );
                    break;
                  case "script":
                    ((s = f.createElement("div")),
                      (s.innerHTML = "<script><\/script>"),
                      (s = s.removeChild(s.firstChild)));
                    break;
                  case "select":
                    ((s =
                      typeof a.is == "string"
                        ? f.createElement("select", { is: a.is })
                        : f.createElement("select")),
                      a.multiple
                        ? (s.multiple = !0)
                        : a.size && (s.size = a.size));
                    break;
                  default:
                    s =
                      typeof a.is == "string"
                        ? f.createElement(r, { is: a.is })
                        : f.createElement(r);
                }
            }
            ((s[nt] = t), (s[yt] = a));
            e: for (f = t.child; f !== null;) {
              if (f.tag === 5 || f.tag === 6) s.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                ((f.child.return = f), (f = f.child));
                continue;
              }
              if (f === t) break e;
              for (; f.sibling === null;) {
                if (f.return === null || f.return === t) break e;
                f = f.return;
              }
              ((f.sibling.return = f.return), (f = f.sibling));
            }
            t.stateNode = s;
            e: switch ((ut(s, r, a), r)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && zn(t);
          }
        }
        return (
          Me(t),
          (t.subtreeFlags &= -33554433),
          To(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n),
          null
        );
      case 6:
        if (e && t.stateNode != null) e.memoizedProps !== a && zn(t);
        else {
          if (typeof a != "string" && t.stateNode === null) throw Error(o(166));
          if (((e = Bn.current), si(t))) {
            if (
              ((e = t.stateNode),
              (n = t.memoizedProps),
              (a = null),
              (r = $e),
              r !== null)
            )
              switch (r.tag) {
                case 27:
                case 5:
                  a = r.memoizedProps;
              }
            ((e[nt] = t),
              (e = !!(
                e.nodeValue === n ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                Pm(e.nodeValue, n)
              )),
              e || kn(t, !0));
          } else
            ((e = Cl(e).createTextNode(a)), (e[nt] = t), (t.stateNode = e));
        }
        return (Me(t), null);
      case 31:
        if (((n = t.memoizedState), e === null || e.memoizedState !== null)) {
          if (((a = si(t)), n !== null)) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (
                ((e = t.memoizedState),
                (e = e !== null ? e.dehydrated : null),
                !e)
              )
                throw Error(o(557));
              e[nt] = t;
            } else
              (Ta(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Me(t), (e = !1));
          } else
            ((n = Ms()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = n),
              (e = !0));
          if (!e) return t.flags & 256 ? (Rt(t), t) : (Rt(t), null);
          if ((t.flags & 128) !== 0) throw Error(o(558));
        }
        return (Me(t), null);
      case 13:
        if (
          ((a = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (((r = si(t)), a !== null && a.dehydrated !== null)) {
            if (e === null) {
              if (!r) throw Error(o(318));
              if (
                ((r = t.memoizedState),
                (r = r !== null ? r.dehydrated : null),
                !r)
              )
                throw Error(o(317));
              r[nt] = t;
            } else
              (Ta(),
                (t.flags & 128) === 0 && (t.memoizedState = null),
                (t.flags |= 4));
            (Me(t), (r = !1));
          } else
            ((r = Ms()),
              e !== null &&
                e.memoizedState !== null &&
                (e.memoizedState.hydrationErrors = r),
              (r = !0));
          if (!r) return t.flags & 256 ? (Rt(t), t) : (Rt(t), null);
        }
        return (
          Rt(t),
          (t.flags & 128) !== 0
            ? ((t.lanes = n), t)
            : ((n = a !== null),
              (e = e !== null && e.memoizedState !== null),
              n &&
                ((a = t.child),
                (r = null),
                a.alternate !== null &&
                  a.alternate.memoizedState !== null &&
                  a.alternate.memoizedState.cachePool !== null &&
                  (r = a.alternate.memoizedState.cachePool.pool),
                (s = null),
                a.memoizedState !== null &&
                  a.memoizedState.cachePool !== null &&
                  (s = a.memoizedState.cachePool.pool),
                s !== r && (a.flags |= 2048)),
              n !== e && n && (t.child.flags |= 8192),
              Fr(t, t.updateQueue),
              Me(t),
              null)
        );
      case 4:
        return (
          Xa(),
          e === null && ac(t.stateNode.containerInfo),
          (t.flags |= 67108864),
          Me(t),
          null
        );
      case 10:
        return (xn(t.type), Me(t), null);
      case 19:
        if ((Xs(t), (a = t.memoizedState), a === null)) return (Me(t), null);
        if (((r = (t.flags & 128) !== 0), (s = a.rendering), s === null))
          if (r) yl(a, !1);
          else {
            if (He !== 0 || (e !== null && (e.flags & 128) !== 0))
              for (e = t.child; e !== null;) {
                if (((s = Lr(e)), s !== null)) {
                  for (
                    t.flags |= 128,
                      yl(a, !1),
                      e = s.updateQueue,
                      t.updateQueue = e,
                      Fr(t, e),
                      t.subtreeFlags = 0,
                      e = n,
                      n = t.child;
                    n !== null;
                  )
                    (Nd(n, e), (n = n.sibling));
                  return (
                    fl(t, (lt.current & 1) | 2),
                    re && Cn(t, a.treeForkCount),
                    t.child
                  );
                }
                e = e.sibling;
              }
            a.tail !== null &&
              Ot() > su &&
              ((t.flags |= 128), (r = !0), yl(a, !1), (t.lanes = 4194304));
          }
        else {
          if (!r)
            if (((e = Lr(s)), e !== null)) {
              if (
                ((t.flags |= 128),
                (r = !0),
                (e = e.updateQueue),
                (t.updateQueue = e),
                Fr(t, e),
                yl(a, !0),
                a.tail === null &&
                  a.tailMode !== "collapsed" &&
                  a.tailMode !== "visible" &&
                  !s.alternate &&
                  !re)
              )
                return (Me(t), null);
            } else
              2 * Ot() - a.renderingStartTime > su &&
                n !== 536870912 &&
                ((t.flags |= 128), (r = !0), yl(a, !1), (t.lanes = 4194304));
          a.isBackwards
            ? ((s.sibling = t.child), (t.child = s))
            : ((e = a.last),
              e !== null ? (e.sibling = s) : (t.child = s),
              (a.last = s));
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (n = e; n !== null;) {
              if (n.alternate !== null) {
                n = !1;
                break e;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return (
            (a.rendering = e),
            (a.tail = e.sibling),
            (a.renderingStartTime = Ot()),
            (e.sibling = null),
            (s = lt.current),
            (s = r ? (s & 1) | 2 : s & 1),
            a.tailMode === "visible" || a.tailMode === "collapsed" || !n || re
              ? fl(t, s)
              : ((n = s), De(it, t), De(lt, n), ct === null && (ct = t)),
            re && Cn(t, a.treeForkCount),
            e
          );
        }
        return (Me(t), null);
      case 22:
      case 23:
        return (
          Rt(t),
          Qs(),
          (a = t.memoizedState !== null),
          e !== null
            ? (e.memoizedState !== null) !== a && (t.flags |= 8192)
            : a && (t.flags |= 8192),
          a
            ? (n & 536870912) !== 0 &&
              (t.flags & 128) === 0 &&
              (Me(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : Me(t),
          (n = t.updateQueue),
          n !== null && Fr(t, n.retryQueue),
          (n = null),
          e !== null &&
            e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (n = e.memoizedState.cachePool.pool),
          (a = null),
          t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (a = t.memoizedState.cachePool.pool),
          a !== n && (t.flags |= 2048),
          e !== null && tt(Ca),
          null
        );
      case 24:
        return (
          (n = null),
          e !== null && (n = e.memoizedState.cache),
          t.memoizedState.cache !== n && (t.flags |= 2048),
          xn(Ie),
          Me(t),
          null
        );
      case 25:
        return null;
      case 30:
        return ((t.flags |= 33554432), Me(t), null);
    }
    throw Error(o(156, t.tag));
  }
  function tv(e, t) {
    switch ((Ds(t), t.tag)) {
      case 1:
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          xn(Ie),
          Xa(),
          (e = t.flags),
          (e & 65536) !== 0 && (e & 128) === 0
            ? ((t.flags = (e & -65537) | 128), t)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (tr(t), null);
      case 31:
        if (t.memoizedState !== null) {
          if ((Rt(t), t.alternate === null)) throw Error(o(340));
          Ta();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 13:
        if (
          (Rt(t), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(o(340));
          Ta();
        }
        return (
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return (
          Xs(t),
          (e = t.flags),
          e & 65536
            ? ((t.flags = (e & -65537) | 128),
              (e = t.memoizedState),
              e !== null && ((e.rendering = null), (e.tail = null)),
              (t.flags |= 4),
              t)
            : null
        );
      case 4:
        return (Xa(), null);
      case 10:
        return (xn(t.type), null);
      case 22:
      case 23:
        return (
          Rt(t),
          Qs(),
          e !== null && tt(Ca),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 24:
        return (xn(Ie), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function em(e, t) {
    switch ((Ds(t), t.tag)) {
      case 3:
        (xn(Ie), Xa());
        break;
      case 26:
      case 27:
      case 5:
        tr(t);
        break;
      case 4:
        Xa();
        break;
      case 31:
        t.memoizedState !== null && Rt(t);
        break;
      case 13:
        Rt(t);
        break;
      case 19:
        Xs(t);
        break;
      case 10:
        xn(t.type);
        break;
      case 22:
      case 23:
        (Rt(t), Qs(), e !== null && tt(Ca));
        break;
      case 24:
        xn(Ie);
    }
  }
  function gl(e, t) {
    try {
      var n = t.updateQueue,
        a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var r = a.next;
        n = r;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var s = n.create,
              f = n.inst;
            ((a = s()), (f.destroy = a));
          }
          n = n.next;
        } while (n !== r);
      }
    } catch (h) {
      Ae(t, t.return, h);
    }
  }
  function ea(e, t, n) {
    try {
      var a = t.updateQueue,
        r = a !== null ? a.lastEffect : null;
      if (r !== null) {
        var s = r.next;
        a = s;
        do {
          if ((a.tag & e) === e) {
            var f = a.inst,
              h = f.destroy;
            if (h !== void 0) {
              ((f.destroy = void 0), (r = t));
              var m = n,
                b = h;
              try {
                b();
              } catch (_) {
                Ae(r, m, _);
              }
            }
          }
          a = a.next;
        } while (a !== s);
      }
    } catch (_) {
      Ae(t, t.return, _);
    }
  }
  function tm(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Qd(t, n);
      } catch (a) {
        Ae(e, e.return, a);
      }
    }
  }
  function nm(e, t, n) {
    ((n.props = Ma(e.type, e.memoizedProps)), (n.state = e.memoizedState));
    try {
      n.componentWillUnmount();
    } catch (a) {
      Ae(e, t, a);
    }
  }
  function sn(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var r = e.stateNode,
              s = An(e.memoizedProps, r);
            ((r.ref === null || r.ref.name !== s) && (r.ref = op(s)),
              (a = r.ref));
            break;
          case 7:
            if (e.stateNode === null) {
              var f = new zt(e);
              (S(e.child, !1, kv, f, void 0, void 0), (e.stateNode = f));
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? (e.refCleanup = n(a)) : (n.current = a);
      }
    } catch (h) {
      Ae(e, t, h);
    }
  }
  function rt(e, t) {
    var n = e.ref,
      a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (r) {
          Ae(e, t, r);
        } finally {
          ((e.refCleanup = null),
            (e = e.alternate),
            e != null && (e.refCleanup = null));
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Ae(e, t, r);
        }
      else n.current = null;
  }
  function $r(e, t) {
    if (
      (e.tag === 5 || e.tag === 27 || e.tag === 6) &&
      e.alternate === null &&
      t !== null
    )
      for (var n = 0; n < t.length; n++) pp(e.stateNode, t[n]);
  }
  function am(e) {
    for (
      var t = e.return;
      t !== null && (Ao(t) && pp(e.stateNode, t.stateNode), !Oo(t));
    )
      t = t.return;
  }
  function vl(e) {
    for (
      var t = e.return;
      t !== null && (Ao(t) && Xv(e.stateNode, t.stateNode), !Oo(t));
    )
      t = t.return;
  }
  function Oo(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Ao(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function _o(e) {
    var t = e.type,
      n = e.memoizedProps,
      a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break e;
        case "img":
          n.src ? (a.src = n.src) : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (r) {
      Ae(e, e.return, r);
    }
  }
  function No(e, t, n) {
    try {
      var a = e.stateNode;
      (Cv(a, e.type, n, t), (a[yt] = t));
    } catch (r) {
      Ae(e, e.return, r);
    }
  }
  function im(e) {
    return (
      e.tag === 5 ||
      e.tag === 3 ||
      e.tag === 26 ||
      (e.tag === 27 && ua(e.type)) ||
      e.tag === 4
    );
  }
  function Co(e) {
    e: for (;;) {
      for (; e.sibling === null;) {
        if (e.return === null || im(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
      ) {
        if (
          (e.tag === 27 && ua(e.type)) ||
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
  function Ro(e, t, n, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((r = e.stateNode),
        t
          ? (n.nodeType === 9
              ? n.body
              : n.nodeName === "HTML"
                ? n.ownerDocument.body
                : n
            ).insertBefore(r, t)
          : ((t =
              n.nodeType === 9
                ? n.body
                : n.nodeName === "HTML"
                  ? n.ownerDocument.body
                  : n),
            t.appendChild(r),
            (n = n._reactRootContainer),
            n != null || t.onclick !== null || (t.onclick = ln)),
        $r(e, a),
        (ye = !0));
    else if (
      r !== 4 &&
      (r === 27 &&
        ($r(e, a), (a = null), ua(e.type) && ((n = e.stateNode), (t = null))),
      (e = e.child),
      e !== null)
    )
      for (Ro(e, t, n, a), e = e.sibling; e !== null;)
        (Ro(e, t, n, a), (e = e.sibling));
  }
  function Pr(e, t, n, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      ((r = e.stateNode),
        t ? n.insertBefore(r, t) : n.appendChild(r),
        $r(e, a),
        (ye = !0));
    else if (
      r !== 4 &&
      (r === 27 && ($r(e, a), (a = null), ua(e.type) && (n = e.stateNode)),
      (e = e.child),
      e !== null)
    )
      for (Pr(e, t, n, a), e = e.sibling; e !== null;)
        (Pr(e, t, n, a), (e = e.sibling));
  }
  function lm(e) {
    var t = e.stateNode,
      n = e.memoizedProps;
    try {
      for (var a = e.type, r = t.attributes; r.length;)
        t.removeAttributeNode(r[0]);
      (ut(t, a, n), (t[nt] = e), (t[yt] = n));
    } catch (s) {
      Ae(e, e.return, s);
    }
  }
  var Wr = !1,
    xt = null;
  function rm(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Wr = !0);
  }
  var on = null;
  function um() {
    var e = on;
    return ((on = null), e);
  }
  var vt = 0;
  function yi(e, t, n, a, r) {
    return ((vt = 0), sm(e.child, t, n, a, r));
  }
  function sm(e, t, n, a, r) {
    for (var s = !1; e !== null;) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (a !== null) {
          var h = fc(f);
          (a.push(h), h.view && (s = !0));
        } else s || (fc(f).view && (s = !0));
        ((Wr = !0), up(f, vt === 0 ? t : t + "_" + vt, n), vt++);
      } else
        (e.tag !== 22 || e.memoizedState === null) &&
          ((e.tag === 30 && r) || (sm(e.child, t, n, a, r) && (s = !0)));
      e = e.sibling;
    }
    return s;
  }
  function cn(e, t) {
    for (; e !== null;)
      (e.tag === 5
        ? sp(e.stateNode, e.memoizedProps)
        : (e.tag !== 22 || e.memoizedState === null) &&
          ((e.tag === 30 && t) || cn(e.child, t)),
        (e = e.sibling));
  }
  function eu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null;) {
        if (
          (e.tag !== 22 || e.memoizedState === null) &&
          (eu(e),
          e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)
        ) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto") throw Error(o(544));
          var n = t.name;
          ((t = _n(t.default, t.share)),
            t !== "none" && (yi(e, n, t, null, !1) || cn(e.child, !1)));
        }
        e = e.sibling;
      }
  }
  function xo(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode,
        a = e.memoizedProps,
        r = An(a, n),
        s = _n(a.default, n.paired ? a.share : a.enter);
      s !== "none"
        ? yi(e, r, s, null, !1)
          ? (eu(e), n.paired || t || Ai(e, a.onEnter))
          : cn(e.child, !1)
        : eu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null;) (xo(e, t), (e = e.sibling));
    else eu(e);
  }
  function Do(e) {
    if (xt !== null && xt.size !== 0) {
      var t = xt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null;) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps,
                a = n.name;
              if (a != null && a !== "auto") {
                var r = t.get(a);
                if (r !== void 0) {
                  var s = _n(n.default, n.share);
                  if (
                    (s !== "none" &&
                      (yi(e, a, s, null, !1)
                        ? ((s = e.stateNode),
                          (r.paired = s),
                          (s.paired = r),
                          Ai(e, n.onShare))
                        : cn(e.child, !1)),
                    t.delete(a),
                    t.size === 0)
                  )
                    break;
                }
              }
            }
            Do(e);
          }
          e = e.sibling;
        }
    }
  }
  function wo(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps,
        n = An(t, e.stateNode),
        a = xt !== null ? xt.get(n) : void 0,
        r = _n(t.default, a !== void 0 ? t.share : t.exit);
      (r !== "none" &&
        (yi(e, n, r, null, !1)
          ? a !== void 0
            ? ((r = e.stateNode),
              (a.paired = r),
              (r.paired = a),
              xt.delete(n),
              Ai(e, t.onShare))
            : Ai(e, t.onExit)
          : cn(e.child, !1)),
        xt !== null && Do(e));
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null;) (wo(e), (e = e.sibling));
    else xt !== null && Do(e);
  }
  function om(e) {
    for (e = e.child; e !== null;) {
      if (e.tag === 30) {
        var t = e.memoizedProps,
          n = An(t, e.stateNode);
        ((t = _n(t.default, t.update)),
          (e.flags &= -5),
          t !== "none" && yi(e, n, t, (e.memoizedState = []), !1));
      } else (e.subtreeFlags & 33554432) !== 0 && om(e);
      e = e.sibling;
    }
  }
  function Mo(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null;) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && ((t.paired = null), cn(e.child, !1));
          }
          Mo(e);
        }
        e = e.sibling;
      }
  }
  function tu(e) {
    if (e.tag === 30) ((e.stateNode.paired = null), cn(e.child, !1), Mo(e));
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null;) (tu(e), (e = e.sibling));
    else Mo(e);
  }
  function cm(e) {
    for (e = e.child; e !== null;)
      (e.tag === 30
        ? cn(e.child, !1)
        : (e.subtreeFlags & 33554432) !== 0 && cm(e),
        (e = e.sibling));
  }
  function zo(e, t, n, a, r, s, f) {
    for (var h = !1; t !== null;) {
      if (t.tag === 5) {
        var m = t.stateNode;
        if (s !== null && vt < s.length) {
          var b = s[vt],
            _ = fc(m);
          (b.view || _.view) && (h = !0);
          var x;
          if ((x = (e.flags & 4) === 0))
            if (_.clip) x = !0;
            else {
              x = b.rect;
              var v = _.rect;
              x =
                x.y !== v.y ||
                x.x !== v.x ||
                x.height !== v.height ||
                x.width !== v.width;
            }
          (x && (e.flags |= 4),
            _.abs
              ? (_ = !b.abs)
              : ((b = b.rect),
                (_ = _.rect),
                (_ = b.height !== _.height || b.width !== _.width)),
            _ && (e.flags |= 32));
        } else e.flags |= 32;
        ((e.flags & 4) !== 0 && up(m, vt === 0 ? n : n + "_" + vt, r),
          (h && (e.flags & 4) !== 0) ||
            (on === null && (on = []),
            on.push(m, vt === 0 ? a : a + "_" + vt, t.memoizedProps)),
          vt++);
      } else
        (t.tag !== 22 || t.memoizedState === null) &&
          (t.tag === 30 && f
            ? (e.flags |= t.flags & 32)
            : zo(e, t.child, n, a, r, s, f) && (h = !0));
      t = t.sibling;
    }
    return h;
  }
  function fm(e, t) {
    for (e = e.child; e !== null;) {
      if (e.tag === 30) {
        var n = e.memoizedProps,
          a = e.stateNode,
          r = An(n, a),
          s = _n(n.default, n.update),
          f;
        ((f = e.memoizedState), (e.memoizedState = null), (a = e));
        var h = e.child;
        ((vt = 0),
          (r = zo(a, h, r, r, s, f, !1)),
          (e.flags & 4) !== 0 && r && Ai(e, n.onUpdate));
      } else (e.subtreeFlags & 33554432) !== 0 && fm(e);
      e = e.sibling;
    }
  }
  var Pe = !1,
    Te = !1,
    fn = !1,
    Uo = !1,
    dm = typeof WeakSet == "function" ? WeakSet : Set,
    We = null,
    dn = !1,
    El = !1,
    nu = !1,
    Lo = !1;
  function nv(e, t, n) {
    if (((e = e.containerInfo), (rc = Ui), (e = yd(e)), bs(e))) {
      if ("selectionStart" in e)
        var a = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          a = ((a = e.ownerDocument) && a.defaultView) || window;
          var r = a.getSelection && a.getSelection();
          if (r && r.rangeCount !== 0) {
            a = r.anchorNode;
            var s = r.anchorOffset,
              f = r.focusNode;
            r = r.focusOffset;
            try {
              (a.nodeType, f.nodeType);
            } catch {
              a = null;
              break e;
            }
            var h = 0,
              m = -1,
              b = -1,
              _ = 0,
              x = 0,
              v = e,
              A = null;
            t: for (;;) {
              for (
                var L;
                v !== a || (s !== 0 && v.nodeType !== 3) || (m = h + s),
                  v !== f || (r !== 0 && v.nodeType !== 3) || (b = h + r),
                  v.nodeType === 3 && (h += v.nodeValue.length),
                  (L = v.firstChild) !== null;
              )
                ((A = v), (v = L));
              for (;;) {
                if (v === e) break t;
                if (
                  (A === a && ++_ === s && (m = h),
                  A === f && ++x === r && (b = h),
                  (L = v.nextSibling) !== null)
                )
                  break;
                ((v = A), (A = v.parentNode));
              }
              v = L;
            }
            a = m === -1 || b === -1 ? null : { start: m, end: b };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      uc = { focusedElem: e, selectionRange: a },
        Ui = !1,
        n = (n & 335544064) === n,
        We = t,
        t = n ? 9270 : 1024;
      We !== null;
    ) {
      if (((e = We), n && ((a = e.deletions), a !== null)))
        for (s = 0; s < a.length; s++) n && wo(a[s]);
      if (e.alternate === null && (e.flags & 2) !== 0) (n && rm(e), au(n));
      else {
        if (e.tag === 22) {
          if (((a = e.alternate), e.memoizedState !== null)) {
            (a !== null && a.memoizedState === null && n && wo(a), au(n));
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            (n && rm(e), au(n));
            continue;
          }
        }
        ((a = e.child),
          (e.subtreeFlags & t) !== 0 && a !== null
            ? ((a.return = e), (We = a))
            : (n && om(e), au(n)));
      }
    }
    xt = null;
  }
  function au(e) {
    for (; We !== null;) {
      var t = We,
        n = e,
        a = t.alternate,
        r = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((r & 1024) !== 0 && a !== null) {
            ((n = void 0), (r = a.memoizedProps), (a = a.memoizedState));
            var s = t.stateNode;
            try {
              var f = Ma(t.type, r);
              ((n = s.getSnapshotBeforeUpdate(f, a)),
                (s.__reactInternalSnapshotBeforeUpdate = n));
            } catch (h) {
              Ae(t, t.return, h);
            }
          }
          break;
        case 3:
          if ((r & 1024) !== 0) {
            if (((a = t.stateNode.containerInfo), (n = a.nodeType), n === 9))
              mc(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  mc(a);
                  break;
                default:
                  a.textContent = "";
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
        case 30:
          n &&
            a !== null &&
            ((n = An(a.memoizedProps, a.stateNode)),
            (r = t.memoizedProps),
            (r = _n(r.default, r.update)),
            r !== "none" && yi(a, n, r, (a.memoizedState = []), !0));
          break;
        default:
          if ((r & 1024) !== 0) throw Error(o(163));
      }
      if (((a = t.sibling), a !== null)) {
        ((a.return = t.return), (We = a));
        break;
      }
      We = t.return;
    }
  }
  function hm(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        (hn(e, n), a & 4 && gl(5, n));
        break;
      case 1:
        if ((hn(e, n), a & 4))
          if (((e = n.stateNode), t === null))
            try {
              e.componentDidMount();
            } catch (f) {
              Ae(n, n.return, f);
            }
          else {
            var r = Ma(n.type, t.memoizedProps);
            t = t.memoizedState;
            try {
              e.componentDidUpdate(r, t, e.__reactInternalSnapshotBeforeUpdate);
            } catch (f) {
              Ae(n, n.return, f);
            }
          }
        (a & 64 && tm(n), a & 512 && sn(n, n.return));
        break;
      case 3:
        if ((hn(e, n), a & 64 && ((e = n.updateQueue), e !== null))) {
          if (((t = null), n.child !== null))
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            Qd(e, t);
          } catch (f) {
            Ae(n, n.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && lm(n);
      case 26:
      case 5:
        (hn(e, n), t === null && a & 4 && _o(n), a & 512 && sn(n, n.return));
        break;
      case 12:
        hn(e, n);
        break;
      case 31:
        (hn(e, n), a & 4 && gm(e, n));
        break;
      case 13:
        (hn(e, n),
          a & 4 && vm(e, n),
          a & 64 &&
            ((e = n.memoizedState),
            e !== null &&
              ((e = e.dehydrated),
              e !== null && ((n = mv.bind(null, n)), Jv(e, n)))));
        break;
      case 22:
        if (((a = n.memoizedState !== null || Pe), !a)) {
          var s = (t !== null && t.memoizedState !== null) || Te;
          ((t = Pe),
            (r = Te),
            (Pe = a),
            (Te = s) && !r
              ? ((a = 2),
                (n.subtreeFlags & 8772) !== 0 && (a |= 1),
                Ft(e, n, a))
              : hn(e, n),
            (Pe = t),
            (Te = r));
        }
        break;
      case 30:
        (hn(e, n), a & 512 && sn(n, n.return));
        break;
      case 7:
        a & 512 && sn(n, n.return);
      default:
        hn(e, n);
    }
  }
  function jo(e, t) {
    for (e = e.child; e !== null;) (mm(e, t), (e = e.sibling));
  }
  function mm(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function"
              ? a.setProperty("display", "none", "important")
              : (a.display = "none");
          } else {
            var r = e.stateNode,
              s = e.memoizedProps.style,
              f = s != null && s.hasOwnProperty("display") ? s.display : null;
            r.style.display =
              f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (m) {
          Ae(e, e.return, m);
        }
        Ho(e, t);
        break;
      case 6:
        try {
          ((e.stateNode.nodeValue = t ? "" : e.memoizedProps), (ye = !0));
        } catch (m) {
          Ae(e, e.return, m);
        }
        break;
      case 18:
        try {
          var h = e.stateNode;
          t ? rp(h, !0) : rp(e.stateNode, !1);
        } catch (m) {
          Ae(e, e.return, m);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && jo(e, t);
        break;
      default:
        jo(e, t);
    }
  }
  function Ho(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null;) {
        e: {
          var n = e,
            a = t;
          switch (n.tag) {
            case 4:
              mm(n, a);
              break e;
            case 22:
              n.memoizedState === null && Ho(n, a);
              break e;
            default:
              Ho(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function pm(e) {
    var t = e.alternate;
    (t !== null && ((e.alternate = null), pm(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 && ((t = e.stateNode), t !== null && sr(t)),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null));
  }
  var Ue = null,
    Et = !1;
  function Kt(e, t, n) {
    for (n = n.child; n !== null;) (ym(e, t, n), (n = n.sibling));
  }
  function ym(e, t, n) {
    if (At && typeof At.onCommitFiberUnmount == "function")
      try {
        At.onCommitFiberUnmount(Gi, n);
      } catch {}
    switch (n.tag) {
      case 26:
        (Te || rt(n, t),
          Kt(e, t, n),
          n.memoizedState
            ? n.memoizedState.count--
            : n.stateNode &&
              !Te &&
              ((n = n.stateNode), n.parentNode.removeChild(n)));
        break;
      case 27:
        (Te || rt(n, t), vl(n));
        var a = Ue,
          r = Et;
        (ua(n.type) && ((Ue = n.stateNode), (Et = !1)),
          Kt(e, t, n),
          bp(n.stateNode, n.type, n.memoizedProps),
          (Ue = a),
          (Et = r));
        break;
      case 5:
        (Te || rt(n, t), vl(n));
      case 6:
        if (
          (n.tag === 6 && vl(n),
          (a = Ue),
          (r = Et),
          (Ue = null),
          Kt(e, t, n),
          (Ue = a),
          (Et = r),
          Ue !== null)
        )
          if (Et)
            try {
              ((Ue.nodeType === 9
                ? Ue.body
                : Ue.nodeName === "HTML"
                  ? Ue.ownerDocument.body
                  : Ue
              ).removeChild(n.stateNode),
                (ye = !0));
            } catch (s) {
              Ae(n, t, s);
            }
          else
            try {
              (Ue.removeChild(n.stateNode), (ye = !0));
            } catch (s) {
              Ae(n, t, s);
            }
        break;
      case 18:
        Ue !== null &&
          (Et
            ? ((e = Ue),
              lp(
                e.nodeType === 9
                  ? e.body
                  : e.nodeName === "HTML"
                    ? e.ownerDocument.body
                    : e,
                n.stateNode
              ),
              Li(e))
            : lp(Ue, n.stateNode));
        break;
      case 4:
        ((a = Ue),
          (r = Et),
          (Ue = n.stateNode.containerInfo),
          (Et = !0),
          Kt(e, t, n),
          (Ue = a),
          (Et = r));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (ea(2, n, t), Te || ea(4, n, t), Kt(e, t, n));
        break;
      case 1:
        (Te ||
          (rt(n, t),
          (a = n.stateNode),
          typeof a.componentWillUnmount == "function" && nm(n, t, a)),
          Kt(e, t, n));
        break;
      case 21:
        Kt(e, t, n);
        break;
      case 22:
        ((Te = (a = Te) || n.memoizedState !== null), Kt(e, t, n), (Te = a));
        break;
      case 30:
        (rt(n, t), Kt(e, t, n));
        break;
      case 7:
        (Te || rt(n, t), Kt(e, t, n));
        break;
      default:
        Kt(e, t, n);
    }
  }
  function gm(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate), e !== null && ((e = e.memoizedState), e !== null))
    ) {
      e = e.dehydrated;
      try {
        Li(e);
      } catch (n) {
        Ae(t, t.return, n);
      }
    }
  }
  function vm(e, t) {
    if (
      t.memoizedState === null &&
      ((e = t.alternate),
      e !== null &&
        ((e = e.memoizedState), e !== null && ((e = e.dehydrated), e !== null)))
    )
      try {
        Li(e);
      } catch (n) {
        Ae(t, t.return, n);
      }
  }
  function av(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return (t === null && (t = e.stateNode = new dm()), t);
      case 22:
        return (
          (e = e.stateNode),
          (t = e._retryCache),
          t === null && (t = e._retryCache = new dm()),
          t
        );
      default:
        throw Error(o(435, e.tag));
    }
  }
  function iu(e, t) {
    var n = av(e);
    t.forEach(function (a) {
      if (!n.has(a)) {
        n.add(a);
        var r = pv.bind(null, e, a);
        a.then(r, r);
      }
    });
  }
  function ht(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var r = 0; r < a.length; r++) {
        var s = a[r],
          f = e,
          h = t,
          m = h;
        e: for (; m !== null;) {
          switch (m.tag) {
            case 27:
              if (ua(m.type)) {
                ((Ue = m.stateNode), (Et = !1));
                break e;
              }
              break;
            case 5:
              ((Ue = m.stateNode), (Et = !1));
              break e;
            case 3:
            case 4:
              ((Ue = m.stateNode.containerInfo), (Et = !0));
              break e;
          }
          m = m.return;
        }
        if (Ue === null) throw Error(o(160));
        (ym(f, h, s),
          (Ue = null),
          (Et = !1),
          (f = s.alternate),
          f !== null && (f.return = null),
          (s.return = null));
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null;) (Em(t, e, n), (t = t.sibling));
  }
  var Jt = null;
  function Em(e, t, n) {
    var a = e.alternate,
      r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          r & 4 &&
          ((a = e.updateQueue), (a = a !== null ? a.events : null), a !== null)
        )
          for (var s = 0; s < a.length; s++) {
            var f = a[s];
            f.ref.impl = f.nextImpl;
          }
        (ht(t, e, n),
          mt(e),
          r & 4 && (ea(3, e, e.return), gl(3, e), ea(5, e, e.return)));
        break;
      case 1:
        (ht(t, e, n),
          mt(e),
          r & 512 && (Te || a === null || rt(a, a.return)),
          r & 64 &&
            Pe &&
            ((e = e.updateQueue),
            e !== null &&
              ((t = e.callbacks),
              t !== null &&
                ((n = e.shared.hiddenCallbacks),
                (e.shared.hiddenCallbacks = n === null ? t : n.concat(t))))));
        break;
      case 26:
        if (
          ((s = Jt),
          ht(t, e, n),
          mt(e),
          r & 512 && (Te || a === null || rt(a, a.return)),
          r & 4)
        )
          if (
            ((r = a !== null ? a.memoizedState : null),
            (n = e.memoizedState),
            a === null)
          )
            if (n === null)
              if (e.stateNode === null)
                if (Pe)
                  e.stateNode = np(e.type, e.memoizedProps, t.containerInfo, e);
                else {
                  e: {
                    ((t = e.type),
                      (n = e.memoizedProps),
                      (r = s.ownerDocument || s));
                    t: switch (t) {
                      case "title":
                        ((a = r.getElementsByTagName("title")[0]),
                          (!a ||
                            a[ki] ||
                            a[nt] ||
                            a.namespaceURI === "http://www.w3.org/2000/svg" ||
                            a.hasAttribute("itemprop")) &&
                            ((a = r.createElement(t)),
                            r.head.insertBefore(
                              a,
                              r.querySelector("head > title")
                            )),
                          ut(a, t, n),
                          (a[nt] = e),
                          Fe(a),
                          (t = a));
                        break e;
                      case "link":
                        if (
                          (s = Np("link", "href", r).get(t + (n.href || "")))
                        ) {
                          for (f = 0; f < s.length; f++)
                            if (
                              ((a = s[f]),
                              a.getAttribute("href") ===
                                (n.href == null || n.href === ""
                                  ? null
                                  : n.href) &&
                                a.getAttribute("rel") ===
                                  (n.rel == null ? null : n.rel) &&
                                a.getAttribute("title") ===
                                  (n.title == null ? null : n.title) &&
                                a.getAttribute("crossorigin") ===
                                  (n.crossOrigin == null
                                    ? null
                                    : n.crossOrigin))
                            ) {
                              s.splice(f, 1);
                              break t;
                            }
                        }
                        ((a = r.createElement(t)),
                          ut(a, t, n),
                          r.head.appendChild(a));
                        break;
                      case "meta":
                        if (
                          (s = Np("meta", "content", r).get(
                            t + (n.content || "")
                          ))
                        ) {
                          for (f = 0; f < s.length; f++)
                            if (
                              ((a = s[f]),
                              a.getAttribute("content") ===
                                (n.content == null ? null : "" + n.content) &&
                                a.getAttribute("name") ===
                                  (n.name == null ? null : n.name) &&
                                a.getAttribute("property") ===
                                  (n.property == null ? null : n.property) &&
                                a.getAttribute("http-equiv") ===
                                  (n.httpEquiv == null ? null : n.httpEquiv) &&
                                a.getAttribute("charset") ===
                                  (n.charSet == null ? null : n.charSet))
                            ) {
                              s.splice(f, 1);
                              break t;
                            }
                        }
                        ((a = r.createElement(t)),
                          ut(a, t, n),
                          r.head.appendChild(a));
                        break;
                      default:
                        throw Error(o(468, t));
                    }
                    ((a[nt] = e), Fe(a), (t = a));
                  }
                  e.stateNode = t;
                }
              else Pe || Sc(s, e.type, e.stateNode);
            else e.stateNode = _p(s, n, e.memoizedProps);
          else
            r !== n
              ? (r === null
                  ? ((t = a.stateNode),
                    t === null || Te || t.parentNode.removeChild(t))
                  : r.count--,
                n === null
                  ? Pe || Sc(s, e.type, e.stateNode)
                  : _p(s, n, e.memoizedProps))
              : n === null &&
                e.stateNode !== null &&
                No(e, e.memoizedProps, a.memoizedProps);
        break;
      case 27:
        (ht(t, e, n),
          mt(e),
          r & 512 && (Te || a === null || rt(a, a.return)),
          a !== null && r & 4 && No(e, e.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if (
          ((s = fn),
          (fn = !1),
          ht(t, e, n),
          (fn = s),
          mt(e),
          r & 512 && (Te || a === null || rt(a, a.return)),
          e.flags & 32)
        ) {
          t = e.stateNode;
          try {
            (Pa(t, ""), (ye = !0));
          } catch (_) {
            Ae(e, e.return, _);
          }
        }
        (r & 4 &&
          e.stateNode != null &&
          ((t = e.memoizedProps), No(e, t, a !== null ? a.memoizedProps : t)),
          r & 1024 && (Uo = !0));
        break;
      case 6:
        if ((ht(t, e, n), mt(e), r & 4)) {
          if (e.stateNode === null) throw Error(o(162));
          ((t = e.memoizedProps), (n = e.stateNode));
          try {
            ((n.nodeValue = t), (ye = !0));
          } catch (_) {
            Ae(e, e.return, _);
          }
        }
        break;
      case 3:
        if (
          ((ye = !1),
          (Eu = null),
          (s = Jt),
          (Jt = Rl(t.containerInfo)),
          ht(t, e, n),
          (Jt = s),
          mt(e),
          r & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            Li(t.containerInfo);
          } catch (_) {
            Ae(e, e.return, _);
          }
        (Uo && ((Uo = !1), bm(e)), (ye = !1));
        break;
      case 4:
        ((r = fn),
          (fn = Pe),
          (a = If()),
          (s = Jt),
          (Jt = Rl(e.stateNode.containerInfo)),
          ht(t, e, n),
          mt(e),
          (Jt = s),
          ye && El && (nu = !0),
          (ye = a),
          (fn = r));
        break;
      case 12:
        (ht(t, e, n), mt(e));
        break;
      case 31:
        (ht(t, e, n),
          mt(e),
          r & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), iu(e, t))));
        break;
      case 13:
        (ht(t, e, n),
          mt(e),
          e.child.flags & 8192 &&
            (e.memoizedState !== null) !=
              (a !== null && a.memoizedState !== null) &&
            (uu = Ot()),
          r & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), iu(e, t))));
        break;
      case 22:
        ((s = e.memoizedState !== null),
          (f = a !== null && a.memoizedState !== null));
        var h = Pe,
          m = Te,
          b = fn;
        ((Pe = h || s),
          (fn = b || s),
          (Te = m || f),
          ht(t, e, n),
          (Te = m),
          (fn = b),
          (Pe = h),
          mt(e),
          r & 8192 &&
            ((t = e.stateNode),
            (t._visibility = s ? t._visibility & -2 : t._visibility | 1),
            !s ||
              a === null ||
              f ||
              Pe ||
              Te ||
              ((t = f || Te),
              (n = Pe),
              (a = Te),
              (Pe = s || Pe),
              (Te = t),
              ta(e, 2),
              (Pe = n),
              (Te = a)),
            (!s && fn) || jo(e, s)),
          r & 4 &&
            ((t = e.updateQueue),
            t !== null &&
              ((n = t.retryQueue),
              n !== null && ((t.retryQueue = null), iu(e, n)))));
        break;
      case 19:
        (ht(t, e, n),
          mt(e),
          r & 4 &&
            ((t = e.updateQueue),
            t !== null && ((e.updateQueue = null), iu(e, t))));
        break;
      case 30:
        (r & 512 && (Te || a === null || rt(a, a.return)),
          (r = If()),
          (s = El),
          (f = (n & 335544064) === n),
          (h = e.memoizedProps),
          (El = f && _n(h.default, h.update) !== "none"),
          ht(t, e, n),
          mt(e),
          f && a !== null && ye && (e.flags |= 4),
          (El = s),
          (ye = r));
        break;
      case 21:
        break;
      case 7:
        (r & 512 && (Te || a === null || rt(a, a.return)),
          a && a.stateNode !== null && (a.stateNode._fragmentFiber = e));
      default:
        (ht(t, e, n), mt(e));
    }
  }
  function mt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null;) {
          if (im(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var r = e.return; r !== null;) {
          if (Ao(r)) {
            var s = r.stateNode;
            a === null ? (a = [s]) : a.push(s);
          }
          if (Oo(r)) break;
          r = r.return;
        }
        var f = a;
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var h = n.stateNode,
              m = Co(e);
            Pr(e, m, h, f);
            break;
          case 5:
            var b = n.stateNode;
            n.flags & 32 && (Pa(b, ""), (n.flags &= -33));
            var _ = Co(e);
            Pr(e, _, b, f);
            break;
          case 3:
          case 4:
            var x = n.stateNode.containerInfo,
              v = Co(e);
            Ro(e, v, x, f);
            break;
          default:
            throw Error(o(161));
        }
      } catch (A) {
        Ae(e, e.return, A);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function bm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null;) {
        var t = e;
        (bm(t),
          t.tag === 5 &&
            t.flags & 1024 &&
            ((t = t.stateNode), (Ui = !0), t.reset(), (Ui = !1)),
          (e = e.sibling));
      }
  }
  function gi(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null;) (Sm(t, e), (t = t.sibling));
    else fm(t);
  }
  function Sm(e, t) {
    var n = e.alternate;
    if (n === null) xo(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (((Lo = dn = !1), um(), gi(t, e), !dn && !nu)) {
            if (((e = on), e !== null))
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var r = e[a + 1];
                (sp(n, e[a + 2]),
                  (n = n.ownerDocument.documentElement),
                  n !== null &&
                    n.animate(
                      { opacity: [0, 0], pointerEvents: ["none", "none"] },
                      {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition-group(" + r + ")"
                      }
                    ));
              }
            ((e = t.containerInfo),
              (e =
                e.nodeType === 9
                  ? e.documentElement
                  : e.ownerDocument.documentElement),
              e !== null &&
                e.style.viewTransitionName === "" &&
                ((e.style.viewTransitionName = "none"),
                e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(root)"
                  }
                ),
                e.animate(
                  { width: [0, 0], height: [0, 0] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition"
                  }
                )),
              (Lo = !0));
          }
          on = null;
          break;
        case 5:
          gi(t, e);
          break;
        case 4:
          ((a = dn), (dn = !1), gi(t, e), dn && (nu = !0), (dn = a));
          break;
        case 22:
          e.memoizedState === null &&
            (n.memoizedState !== null ? xo(e, !1) : gi(t, e));
          break;
        case 30:
          ((a = dn), (r = um()), (dn = !1), gi(t, e), dn && (e.flags |= 4));
          var s = e.memoizedProps,
            f = e.stateNode;
          ((t = An(s, f)), (f = An(n.memoizedProps, f)));
          var h = _n(s.default, s.update);
          (h === "none"
            ? (t = !1)
            : ((s = n.memoizedState),
              (n.memoizedState = null),
              (n = e.child),
              (vt = 0),
              (t = zo(e, n, t, f, h, s, !0)),
              vt !== (s === null ? 0 : s.length) && (e.flags |= 32)),
            (e.flags & 4) !== 0 && t
              ? (Ai(e, e.memoizedProps.onUpdate), (on = r))
              : r !== null && (r.push.apply(r, on), (on = r)),
            (dn = (e.flags & 32) !== 0 ? !0 : a));
          break;
        default:
          gi(t, e);
      }
  }
  function hn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null;) (hm(e, t.alternate, t), (t = t.sibling));
  }
  function ta(e, t) {
    for (e = e.child; e !== null;) {
      var n = e,
        a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (ea(4, n, n.return), ta(n, a));
          break;
        case 1:
          rt(n, n.return);
          var r = n.stateNode;
          (typeof r.componentWillUnmount == "function" && nm(n, n.return, r),
            ta(n, a));
          break;
        case 27:
          (a & 2) !== 0 && bp(n.stateNode, n.type, n.memoizedProps);
        case 5:
          (rt(n, n.return), (n.tag !== 5 && n.tag !== 27) || vl(n), ta(n, a));
          break;
        case 6:
          vl(n);
          break;
        case 26:
          (rt(n, n.return),
            (r = n.stateNode),
            n.memoizedState !== null ||
              r === null ||
              Te ||
              r.parentNode.removeChild(r),
            ta(n, a));
          break;
        case 22:
          n.memoizedState === null && ta(n, a);
          break;
        case 30:
          (rt(n, n.return), ta(n, a));
          break;
        case 7:
          rt(n, n.return);
        default:
          ta(n, a);
      }
      e = e.sibling;
    }
  }
  function Ft(e, t, n) {
    for (
      n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child;
      t !== null;
    ) {
      var a = t.alternate,
        r = e,
        s = t,
        f = s.flags,
        h = (n & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          (Ft(r, s, n), gl(4, s));
          break;
        case 1:
          if (
            (Ft(r, s, n),
            (a = s),
            (r = a.stateNode),
            typeof r.componentDidMount == "function")
          )
            try {
              r.componentDidMount();
            } catch (_) {
              Ae(a, a.return, _);
            }
          if (((a = s), (r = a.updateQueue), r !== null)) {
            var m = a.stateNode;
            try {
              var b = r.shared.hiddenCallbacks;
              if (b !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < b.length; r++)
                  Yd(b[r], m);
            } catch (_) {
              Ae(a, a.return, _);
            }
          }
          (h && f & 64 && tm(s), sn(s, s.return));
          break;
        case 27:
          (n & 2) !== 0 && lm(s);
        case 5:
          ((s.tag !== 5 && s.tag !== 27) || am(s),
            Ft(r, s, n),
            h && a === null && f & 4 && _o(s),
            sn(s, s.return));
          break;
        case 6:
          am(s);
          break;
        case 26:
          ((m = s.stateNode),
            s.memoizedState !== null ||
              m === null ||
              Pe ||
              Sc(Rl(m.ownerDocument), s.type, m),
            Ft(r, s, n),
            h && a === null && f & 4 && _o(s),
            sn(s, s.return));
          break;
        case 12:
          Ft(r, s, n);
          break;
        case 31:
          (Ft(r, s, n), h && f & 4 && gm(r, s));
          break;
        case 13:
          (Ft(r, s, n), h && f & 4 && vm(r, s));
          break;
        case 22:
          (s.memoizedState === null && Ft(r, s, n), sn(s, s.return));
          break;
        case 30:
          (Ft(r, s, n), sn(s, s.return));
          break;
        case 7:
          sn(s, s.return);
        default:
          Ft(r, s, n);
      }
      t = t.sibling;
    }
  }
  function Bo(e, t) {
    var n = null;
    (e !== null &&
      e.memoizedState !== null &&
      e.memoizedState.cachePool !== null &&
      (n = e.memoizedState.cachePool.pool),
      (e = null),
      t.memoizedState !== null &&
        t.memoizedState.cachePool !== null &&
        (e = t.memoizedState.cachePool.pool),
      e !== n && (e != null && e.refCount++, n != null && il(n)));
  }
  function qo(e, t) {
    ((e = null),
      t.alternate !== null && (e = t.alternate.memoizedState.cache),
      (t = t.memoizedState.cache),
      t !== e && (t.refCount++, e != null && il(e)));
  }
  function Yt(e, t, n, a) {
    var r = (n & 335544064) === n;
    if (t.subtreeFlags & (r ? 10262 : 10256))
      for (t = t.child; t !== null;) (Tm(e, t, n, a), (t = t.sibling));
    else r && cm(t);
  }
  function Tm(e, t, n, a) {
    var r = (n & 335544064) === n;
    r &&
      t.alternate === null &&
      t.return !== null &&
      t.return.alternate !== null &&
      tu(t);
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Yt(e, t, n, a), s & 2048 && gl(9, t));
        break;
      case 1:
        Yt(e, t, n, a);
        break;
      case 3:
        (Yt(e, t, n, a),
          r &&
            Lo &&
            ((e = e.containerInfo),
            (e =
              e.nodeType === 9
                ? e.body
                : e.nodeName === "HTML"
                  ? e.ownerDocument.body
                  : e),
            e.style.viewTransitionName === "root" &&
              (e.style.viewTransitionName = ""),
            (e = e.ownerDocument.documentElement),
            e !== null &&
              e.style.viewTransitionName === "none" &&
              (e.style.viewTransitionName = "")),
          s & 2048 &&
            ((s = null),
            t.alternate !== null && (s = t.alternate.memoizedState.cache),
            (t = t.memoizedState.cache),
            t !== s && (t.refCount++, s != null && il(s))));
        break;
      case 12:
        if (s & 2048) {
          (Yt(e, t, n, a), (s = t.stateNode));
          try {
            var f = t.memoizedProps,
              h = f.id,
              m = f.onPostCommit;
            typeof m == "function" &&
              m(
                h,
                t.alternate === null ? "mount" : "update",
                s.passiveEffectDuration,
                -0
              );
          } catch (b) {
            Ae(t, t.return, b);
          }
        } else Yt(e, t, n, a);
        break;
      case 31:
        Yt(e, t, n, a);
        break;
      case 13:
        Yt(e, t, n, a);
        break;
      case 23:
        break;
      case 22:
        ((f = t.stateNode),
          (h = t.alternate),
          t.memoizedState !== null
            ? (r && h !== null && h.memoizedState === null && tu(h),
              f._visibility & 2 ? Yt(e, t, n, a) : bl(e, t))
            : (r && h !== null && h.memoizedState !== null && tu(t),
              f._visibility & 2
                ? Yt(e, t, n, a)
                : ((f._visibility |= 2),
                  vi(e, t, n, a, (t.subtreeFlags & 10256) !== 0 || !1))),
          s & 2048 && Bo(h, t));
        break;
      case 24:
        (Yt(e, t, n, a), s & 2048 && qo(t.alternate, t));
        break;
      case 30:
        (r &&
          ((s = t.alternate), s !== null && (cn(s.child, !0), cn(t.child, !0))),
          Yt(e, t, n, a));
        break;
      default:
        Yt(e, t, n, a);
    }
  }
  function vi(e, t, n, a, r) {
    for (
      r = r && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child;
      t !== null;
    ) {
      var s = e,
        f = t,
        h = n,
        m = a,
        b = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          (vi(s, f, h, m, r), gl(8, f));
          break;
        case 23:
          break;
        case 22:
          var _ = f.stateNode;
          (f.memoizedState !== null
            ? _._visibility & 2
              ? vi(s, f, h, m, r)
              : bl(s, f)
            : ((_._visibility |= 2), vi(s, f, h, m, r)),
            r && b & 2048 && Bo(f.alternate, f));
          break;
        case 24:
          (vi(s, f, h, m, r), r && b & 2048 && qo(f.alternate, f));
          break;
        default:
          vi(s, f, h, m, r);
      }
      t = t.sibling;
    }
  }
  function bl(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null;) {
        var n = e,
          a = t,
          r = a.flags;
        switch (a.tag) {
          case 22:
            (bl(n, a), r & 2048 && Bo(a.alternate, a));
            break;
          case 24:
            (bl(n, a), r & 2048 && qo(a.alternate, a));
            break;
          default:
            bl(n, a);
        }
        t = t.sibling;
      }
  }
  var za = 8192;
  function Ua(e, t, n) {
    if (e.subtreeFlags & za)
      for (e = e.child; e !== null;) (Om(e, t, n), (e = e.sibling));
  }
  function Om(e, t, n) {
    switch (e.tag) {
      case 26:
        (Ua(e, t, n),
          e.flags & za &&
            (e.memoizedState !== null
              ? oE(n, Jt, e.memoizedState, e.memoizedProps)
              : ((e = e.stateNode), (t & 335544128) === t && Dp(n, e))));
        break;
      case 5:
        (Ua(e, t, n),
          e.flags & za &&
            ((e = e.stateNode), (t & 335544128) === t && Dp(n, e)));
        break;
      case 3:
      case 4:
        var a = Jt;
        ((Jt = Rl(e.stateNode.containerInfo)), Ua(e, t, n), (Jt = a));
        break;
      case 22:
        e.memoizedState === null &&
          ((a = e.alternate),
          a !== null && a.memoizedState !== null
            ? ((a = za), (za = 16777216), Ua(e, t, n), (za = a))
            : Ua(e, t, n));
        break;
      case 30:
        if (
          (e.flags & za) !== 0 &&
          ((a = e.memoizedProps.name), a != null && a !== "auto")
        ) {
          var r = e.stateNode;
          ((r.paired = null), xt === null && (xt = new Map()), xt.set(a, r));
        }
        Ua(e, t, n);
        break;
      default:
        Ua(e, t, n);
    }
  }
  function Am(e) {
    var t = e.alternate;
    if (t !== null && ((e = t.child), e !== null)) {
      t.child = null;
      do ((t = e.sibling), (e.sibling = null), (e = t));
      while (e !== null);
    }
  }
  function Sl(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          ((We = a), Nm(a, e));
        }
      Am(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null;) (_m(e), (e = e.sibling));
  }
  function _m(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Sl(e), e.flags & 2048 && ea(9, e, e.return));
        break;
      case 3:
        Sl(e);
        break;
      case 12:
        Sl(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null &&
        t._visibility & 2 &&
        (e.return === null || e.return.tag !== 13)
          ? ((t._visibility &= -3), lu(e))
          : Sl(e);
        break;
      default:
        Sl(e);
    }
  }
  function lu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          ((We = a), Nm(a, e));
        }
      Am(e);
    }
    for (e = e.child; e !== null;) {
      switch (((t = e), t.tag)) {
        case 0:
        case 11:
        case 15:
          (ea(8, t, t.return), lu(t));
          break;
        case 22:
          ((n = t.stateNode),
            n._visibility & 2 && ((n._visibility &= -3), lu(t)));
          break;
        default:
          lu(t);
      }
      e = e.sibling;
    }
  }
  function Nm(e, t) {
    for (; We !== null;) {
      var n = We;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          ea(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          il(n.memoizedState.cache);
      }
      if (((a = n.child), a !== null)) ((a.return = n), (We = a));
      else
        e: for (n = e; We !== null;) {
          a = We;
          var r = a.sibling,
            s = a.return;
          if ((pm(a), a === n)) {
            We = null;
            break e;
          }
          if (r !== null) {
            ((r.return = s), (We = r));
            break e;
          }
          We = s;
        }
    }
  }
  var iv = {
      getCacheForType: function (e) {
        var t = at(Ie),
          n = t.data.get(e);
        return (n === void 0 && ((n = e()), t.data.set(e, n)), n);
      },
      cacheSignal: function () {
        return at(Ie).controller.signal;
      }
    },
    lv = typeof WeakMap == "function" ? WeakMap : Map,
    be = 0,
    Re = null,
    se = null,
    ce = 0,
    Oe = 0,
    Dt = null,
    na = !1,
    Ei = !1,
    Io = !1,
    Un = 0,
    He = 0,
    aa = 0,
    La = 0,
    ru = 0,
    wt = 0,
    bi = 0,
    Tl = null,
    bt = null,
    Vo = !1,
    uu = 0,
    Cm = 0,
    su = 1 / 0,
    ou = null,
    ia = null,
    Le = 0,
    $t = null,
    ja = null,
    mn = 0,
    Go = 0,
    Yo = null,
    Rm = null,
    Si = null,
    Ti = null,
    Oi = null,
    Ol = 0,
    cu = null;
  function Mt() {
    return (be & 2) !== 0 && ce !== 0 ? ce & -ce : Y.T !== null ? Wo() : wf();
  }
  function xm() {
    if (wt === 0)
      if ((ce & 536870912) === 0 || re) {
        var e = ir;
        ((ir <<= 1), (ir & 3932160) === 0 && (ir = 262144), (wt = e));
      } else wt = 536870912;
    return ((e = it.current), e !== null && (e.flags |= 32), wt);
  }
  function Ai(e, t) {
    if (t != null) {
      var n = e.stateNode,
        a = n.ref;
      (a === null && (a = n.ref = op(An(e.memoizedProps, n))),
        Ti === null && (Ti = []),
        Ti.push(t.bind(null, a)));
    }
  }
  function St(e, t, n) {
    (((e === Re && (Oe === 2 || Oe === 9)) || e.cancelPendingCommit !== null) &&
      (_i(e, 0), la(e, ce, wt, !1)),
      Qi(e, n),
      ((be & 2) === 0 || e !== Re) &&
        (e === Re &&
          ((be & 2) === 0 && (La |= n), He === 4 && la(e, ce, wt, !1)),
        pn(e)));
  }
  function Dm(e, t, n) {
    if ((be & 6) !== 0) throw Error(o(327));
    var a = (!n && (t & 127) === 0 && (t & e.expiredLanes) === 0) || Yi(e, t),
      r = a ? sv(e, t) : ko(e, t, !0),
      s = a;
    do {
      if (r === 0) {
        Ei && !a && la(e, t, 0, !1);
        break;
      } else {
        if (((n = e.current.alternate), s && !rv(n))) {
          ((r = ko(e, t, !1)), (s = !1));
          continue;
        }
        if (r === 2) {
          if (((s = t), e.errorRecoveryDisabledLanes & s)) var f = 0;
          else
            ((f = e.pendingLanes & -536870913),
              (f = f !== 0 ? f : f & 536870912 ? 536870912 : 0));
          if (f !== 0) {
            t = f;
            e: {
              var h = e;
              r = Tl;
              var m = h.current.memoizedState.isDehydrated;
              if (
                (m && (_i(h, f).flags |= 256),
                (f = ko(h, f, !1)),
                f !== 2 && f !== 6)
              ) {
                if (Io && !m) {
                  ((h.errorRecoveryDisabledLanes |= s), (La |= s), (r = 4));
                  break e;
                }
                ((s = bt),
                  (bt = r),
                  s !== null &&
                    (bt === null ? (bt = s) : bt.push.apply(bt, s)));
              }
              r = f;
            }
            if (((s = !1), r !== 2)) continue;
          }
        }
        if (r === 1) {
          (_i(e, 0), la(e, t, 0, !0));
          break;
        }
        e: {
          switch (((a = e), (s = r), s)) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t) break;
            case 6:
              la(a, t, wt, !na);
              break e;
            case 2:
              bt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && ((r = uu + 300 - Ot()), 10 < r)) {
            if ((la(a, t, wt, !na), rr(a, 0, !0) !== 0)) break e;
            ((mn = t),
              (a.timeoutHandle = cc(
                wm.bind(
                  null,
                  a,
                  n,
                  bt,
                  ou,
                  Vo,
                  t,
                  wt,
                  La,
                  bi,
                  na,
                  s,
                  "Throttled",
                  -0,
                  0
                ),
                r
              )));
            break e;
          }
          wm(a, n, bt, ou, Vo, t, wt, La, bi, na, s, null, -0, 0);
        }
      }
      break;
    } while (!0);
    pn(e);
  }
  function wm(e, t, n, a, r, s, f, h, m, b, _, x, v, A) {
    e.timeoutHandle = -1;
    var L = t.subtreeFlags,
      V = (s & 335544064) === s;
    if (
      ((x = null),
      (V || L & 8192 || (L & 16785408) === 16785408) &&
        ((x = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: ln
        }),
        (xt = null),
        Om(t, s, x),
        V &&
          ((L = x),
          (V = e.containerInfo),
          (V = (V.nodeType === 9 ? V : V.ownerDocument).__reactViewTransition),
          V != null &&
            (L.count++,
            (L.waitingForViewTransition = !0),
            (L = wl.bind(L)),
            V.finished.then(L, L))),
        (L =
          (s & 62914560) === s
            ? uu - Ot()
            : (s & 4194048) === s
              ? Cm - Ot()
              : 0),
        (L = cE(x, L)),
        L !== null))
    ) {
      ((mn = s),
        (e.cancelPendingCommit = L(
          qm.bind(null, e, t, s, n, a, r, f, h, m, b, _, x, null, v, A)
        )),
        la(e, s, f, !b));
      return;
    }
    qm(e, t, s, n, a, r, f, h, m, b, _, x);
  }
  function rv(e) {
    for (var t = e; ;) {
      var n = t.tag;
      if (
        (n === 0 || n === 11 || n === 15) &&
        t.flags & 16384 &&
        ((n = t.updateQueue), n !== null && ((n = n.stores), n !== null))
      )
        for (var a = 0; a < n.length; a++) {
          var r = n[a],
            s = r.getSnapshot;
          r = r.value;
          try {
            if (!Ct(s(), r)) return !1;
          } catch {
            return !1;
          }
        }
      if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
        ((n.return = t), (t = n));
      else {
        if (t === e) break;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    }
    return !0;
  }
  function la(e, t, n, a) {
    ((t = Nf(e, t)),
      (t &= ~ru),
      (t &= ~La),
      (e.suspendedLanes |= t),
      (e.pingedLanes &= ~t),
      a && (e.warmLanes |= t),
      (a = e.expirationTimes));
    for (var r = t; 0 < r;) {
      var s = 31 - _t(r),
        f = 1 << s;
      ((a[s] = -1), (r &= ~f));
    }
    n !== 0 && Rf(e, n, t);
  }
  function fu() {
    return (be & 6) === 0 ? (Al(0), !1) : !0;
  }
  function Qo() {
    if (se !== null) {
      if (Oe === 0) var e = se.return;
      else ((e = se), (Rn = Oa = null), $s(e), (fi = null), (ul = 0), (e = se));
      for (; e !== null;) (em(e.alternate, e), (e = e.return));
      se = null;
    }
  }
  function _i(e, t) {
    var n = e.timeoutHandle;
    return (
      n !== -1 && ((e.timeoutHandle = -1), Dv(n)),
      (n = e.cancelPendingCommit),
      n !== null && ((e.cancelPendingCommit = null), n()),
      (mn = 0),
      Qo(),
      (Re = e),
      (se = n = Nn(e.current, null)),
      (ce = t),
      (Oe = 0),
      (Dt = null),
      (na = !1),
      (Ei = Yi(e, t)),
      (Io = !1),
      (bi = wt = ru = La = aa = He = 0),
      (bt = Tl = null),
      (Vo = !1),
      (Un = Nf(e, t)),
      Er(),
      n
    );
  }
  function Mm(e, t) {
    ((ae = null),
      (Y.H = Qr),
      t === ci || t === Dr
        ? ((t = qd()), (Oe = 3))
        : t === Bs
          ? ((t = qd()), (Oe = 4))
          : (Oe =
              t === ho
                ? 8
                : t !== null &&
                    typeof t == "object" &&
                    typeof t.then == "function"
                  ? 6
                  : 1),
      (Dt = t),
      se === null && ((He = 1), kr(e, qt(t, e.current))));
  }
  function zm() {
    var e = it.current;
    return e === null
      ? !0
      : (ce & 4194048) === ce
        ? ct === null
        : (ce & 62914560) === ce || (ce & 536870912) !== 0
          ? e === ct
          : !1;
  }
  function Um() {
    var e = Y.H;
    return ((Y.H = Qr), e === null ? Qr : e);
  }
  function Lm() {
    var e = Y.A;
    return ((Y.A = iv), e);
  }
  function du() {
    ((He = 4),
      na || ((ce & 4194048) !== ce && it.current !== null) || (Ei = !0),
      ((aa & 134217727) === 0 && (La & 134217727) === 0) ||
        Re === null ||
        la(Re, ce, wt, !1));
  }
  function ko(e, t, n) {
    var a = be;
    be |= 2;
    var r = Um(),
      s = Lm();
    ((Re !== e || ce !== t) && ((ou = null), _i(e, t)), (t = !1));
    var f = He;
    e: do
      try {
        if (Oe !== 0 && se !== null) {
          var h = se,
            m = Dt;
          switch (Oe) {
            case 8:
              (Qo(), (f = 6));
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              it.current === null && (t = !0);
              var b = Oe;
              if (((Oe = 0), (Dt = null), Ni(e, h, m, b), n && Ei)) {
                f = 0;
                break e;
              }
              break;
            default:
              ((b = Oe), (Oe = 0), (Dt = null), Ni(e, h, m, b));
          }
        }
        (uv(), (f = He));
        break;
      } catch (_) {
        Mm(e, _);
      }
    while (!0);
    return (
      t && e.shellSuspendCounter++,
      (Rn = Oa = null),
      (be = a),
      (Y.H = r),
      (Y.A = s),
      se === null && ((Re = null), (ce = 0), Er()),
      f
    );
  }
  function uv() {
    for (; se !== null;) jm(se);
  }
  function sv(e, t) {
    var n = be;
    be |= 2;
    var a = Um(),
      r = Lm();
    Re !== e || ce !== t
      ? ((ou = null), (su = Ot() + 500), _i(e, t))
      : (Ei = Yi(e, t));
    e: do
      try {
        if (Oe !== 0 && se !== null) {
          t = se;
          var s = Dt;
          t: switch (Oe) {
            case 1:
              ((Oe = 0), (Dt = null), Ni(e, t, s, 1));
              break;
            case 2:
            case 9:
              if (Hd(s)) {
                ((Oe = 0), (Dt = null), Hm(t));
                break;
              }
              ((t = function () {
                ((Oe !== 2 && Oe !== 9) || Re !== e || (Oe = 7), pn(e));
              }),
                s.then(t, t));
              break e;
            case 3:
              Oe = 7;
              break e;
            case 4:
              Oe = 5;
              break e;
            case 7:
              Hd(s)
                ? ((Oe = 0), (Dt = null), Hm(t))
                : ((Oe = 0), (Dt = null), Ni(e, t, s, 7));
              break;
            case 5:
              var f = null;
              switch (se.tag) {
                case 26:
                  f = se.memoizedState;
                case 5:
                case 27:
                  var h = se;
                  if (f ? Rp(f) : h.stateNode.complete) {
                    ((Oe = 0), (Dt = null));
                    var m = h.sibling;
                    if (m !== null) se = m;
                    else {
                      var b = h.return;
                      b !== null ? ((se = b), hu(b)) : (se = null);
                    }
                    break t;
                  }
              }
              ((Oe = 0), (Dt = null), Ni(e, t, s, 5));
              break;
            case 6:
              ((Oe = 0), (Dt = null), Ni(e, t, s, 6));
              break;
            case 8:
              (Qo(), (He = 6));
              break e;
            default:
              throw Error(o(462));
          }
        }
        ov();
        break;
      } catch (_) {
        Mm(e, _);
      }
    while (!0);
    return (
      (Rn = Oa = null),
      (Y.H = a),
      (Y.A = r),
      (be = n),
      se !== null ? 0 : ((Re = null), (ce = 0), Er(), He)
    );
  }
  function ov() {
    for (; se !== null && !Ng();) jm(se);
  }
  function jm(e) {
    var t = Ph(e.alternate, e, Un);
    ((e.memoizedProps = e.pendingProps), t === null ? hu(e) : (se = t));
  }
  function Hm(e) {
    var t = e,
      n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = kh(n, t, t.pendingProps, t.type, void 0, ce);
        break;
      case 11:
        t = kh(n, t, t.pendingProps, t.type.render, t.ref, ce);
        break;
      case 5:
        $s(t);
        var a = t;
        a === $e &&
          (re
            ? (_r(a), a.tag === 5 && a.stateNode != null && (we = a.stateNode))
            : (_r(a), (re = !0)));
      default:
        (em(n, t), (t = se = Nd(t, Un)), (t = Ph(n, t, Un)));
    }
    ((e.memoizedProps = e.pendingProps), t === null ? hu(e) : (se = t));
  }
  function Ni(e, t, n, a) {
    ((Rn = Oa = null), $s(t), (fi = null), (ul = 0));
    var r = t.return;
    try {
      if (F0(e, r, t, n, ce)) {
        ((He = 1), kr(e, qt(n, e.current)), (se = null));
        return;
      }
    } catch (s) {
      if (r !== null) throw ((se = r), s);
      ((He = 1), kr(e, qt(n, e.current)), (se = null));
      return;
    }
    t.flags & 32768
      ? (re || a === 1
          ? (e = !0)
          : Ei || (ce & 536870912) !== 0
            ? (e = !1)
            : ((na = e = !0),
              (a === 2 || a === 9 || a === 3 || a === 6) &&
                ((a = it.current),
                a !== null && a.tag === 13 && (a.flags |= 16384))),
        Bm(t, e))
      : hu(t);
  }
  function hu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Bm(t, na);
        return;
      }
      e = t.return;
      var n = ev(t.alternate, t, Un);
      if (n !== null) {
        se = n;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        se = t;
        return;
      }
      se = t = e;
    } while (t !== null);
    He === 0 && (He = 5);
  }
  function Bm(e, t) {
    do {
      var n = tv(e.alternate, e);
      if (n !== null) {
        ((n.flags &= 32767), (se = n));
        return;
      }
      if (
        ((n = e.return),
        n !== null &&
          ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
        !t && ((e = e.sibling), e !== null))
      ) {
        se = e;
        return;
      }
      se = e = n;
    } while (e !== null);
    ((He = 6), (se = null));
  }
  function qm(e, t, n, a, r, s, f, h, m, b, _, x) {
    e.cancelPendingCommit = null;
    do mu();
    while (Le !== 0);
    if ((be & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      (e === Re && ((se = Re = null), (ce = 0)),
        (ja = t),
        ($t = e),
        (mn = n),
        (Yo = r),
        (Rm = a),
        cv(e, t, n, f, h, m, x));
    }
  }
  function cv(e, t, n, a, r, s, f) {
    var h = t.lanes | t.childLanes;
    if (
      ((Go = h),
      (h |= _s),
      jg(e, n, h, a, r, s),
      (Ti = null),
      (n & 335544064) === n
        ? ((Oi = B0(e)), (a = 10262))
        : ((Oi = null), (a = 10256)),
      (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0
        ? ((e.callbackNode = null),
          (e.callbackPriority = 0),
          yv(nr, function () {
            return (Jo(), null);
          }))
        : ((e.callbackNode = null), (e.callbackPriority = 0)),
      (Wr = !1),
      (a = (t.flags & 13878) !== 0),
      (t.subtreeFlags & 13878) !== 0 || a)
    ) {
      ((a = Y.T), (Y.T = null), (r = ee.p), (ee.p = 2), (s = be), (be |= 4));
      try {
        nv(e, t, n);
      } finally {
        ((be = s), (ee.p = r), (Y.T = a));
      }
    }
    ((Le = 1),
      Wr
        ? (Si = jv(f, e.containerInfo, Oi, Xo, Zo, dv, Ko, Jo, fv))
        : (Xo(), Zo(), Ko()));
  }
  function fv(e) {
    if (Le !== 0) {
      var t = $t.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function dv() {
    Le === 3 && ((Le = 0), Sm(ja, $t), (Le = 4));
  }
  function Xo() {
    if (Le === 1) {
      Le = 0;
      var e = $t,
        t = ja,
        n = mn,
        a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        ((a = Y.T), (Y.T = null));
        var r = ee.p;
        ee.p = 2;
        var s = be;
        be |= 4;
        try {
          ((El = nu = !1), Em(t, e, n), (n = uc));
          var f = yd(e.containerInfo),
            h = n.focusedElem,
            m = n.selectionRange;
          if (
            f !== h &&
            h &&
            h.ownerDocument &&
            pd(h.ownerDocument.documentElement, h)
          ) {
            if (m !== null && bs(h)) {
              var b = m.start,
                _ = m.end;
              if ((_ === void 0 && (_ = b), "selectionStart" in h))
                ((h.selectionStart = b),
                  (h.selectionEnd = Math.min(_, h.value.length)));
              else {
                var x = h.ownerDocument || document,
                  v = (x && x.defaultView) || window;
                if (v.getSelection) {
                  var A = v.getSelection(),
                    L = h.textContent.length,
                    V = Math.min(m.start, L),
                    ie = m.end === void 0 ? V : Math.min(m.end, L);
                  !A.extend && V > ie && ((f = ie), (ie = V), (V = f));
                  var E = md(h, V),
                    y = md(h, ie);
                  if (
                    E &&
                    y &&
                    (A.rangeCount !== 1 ||
                      A.anchorNode !== E.node ||
                      A.anchorOffset !== E.offset ||
                      A.focusNode !== y.node ||
                      A.focusOffset !== y.offset)
                  ) {
                    var T = x.createRange();
                    (T.setStart(E.node, E.offset),
                      A.removeAllRanges(),
                      V > ie
                        ? (A.addRange(T), A.extend(y.node, y.offset))
                        : (T.setEnd(y.node, y.offset), A.addRange(T)));
                  }
                }
              }
            }
            for (x = [], A = h; (A = A.parentNode);)
              A.nodeType === 1 &&
                x.push({ element: A, left: A.scrollLeft, top: A.scrollTop });
            for (
              typeof h.focus == "function" && h.focus(), h = 0;
              h < x.length;
              h++
            ) {
              var R = x[h];
              ((R.element.scrollLeft = R.left), (R.element.scrollTop = R.top));
            }
          }
          ((Ui = !!rc), (uc = rc = null));
        } finally {
          ((be = s), (ee.p = r), (Y.T = a));
        }
      }
      ((e.current = t), (Le = 2));
    }
  }
  function Zo() {
    if (Le === 2) {
      Le = 0;
      var e = $t,
        t = ja,
        n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        ((n = Y.T), (Y.T = null));
        var a = ee.p;
        ee.p = 2;
        var r = be;
        be |= 4;
        try {
          hm(e, t.alternate, t);
        } finally {
          ((be = r), (ee.p = a), (Y.T = n));
        }
      }
      Le = 3;
    }
  }
  function Ko() {
    if (Le === 4 || Le === 3) {
      Le = 0;
      var e = Si;
      ((Si = null), Cg());
      var t = $t,
        n = ja,
        a = mn,
        r = Rm,
        s = (a & 335544064) === a ? 10262 : 10256;
      if (
        ((n.subtreeFlags & s) !== 0 || (n.flags & s) !== 0
          ? (Le = 5)
          : ((Le = 0), (ja = $t = null), Im(t, t.pendingLanes)),
        (s = t.pendingLanes),
        s === 0 && (ia = null),
        ns(a),
        (n = n.stateNode),
        At && typeof At.onCommitFiberRoot == "function")
      )
        try {
          At.onCommitFiberRoot(Gi, n, void 0, (n.current.flags & 128) === 128);
        } catch {}
      if (r !== null) {
        ((n = Y.T), (s = ee.p), (ee.p = 2), (Y.T = null));
        try {
          for (var f = t.onRecoverableError, h = 0; h < r.length; h++) {
            var m = r[h];
            f(m.value, { componentStack: m.stack });
          }
        } finally {
          ((Y.T = n), (ee.p = s));
        }
      }
      if (
        ((r = Ti),
        (f = Oi),
        (Oi = null),
        r !== null && ((Ti = null), f === null && (f = []), e !== null))
      )
        for (m = 0; m < r.length; m++)
          ((n = (0, r[m])(f)), n !== void 0 && e.finished.finally(n));
      ((mn & 3) !== 0 && mu(),
        pn(t),
        (s = t.pendingLanes),
        (a & 261930) !== 0 && (s & 42) !== 0
          ? t === cu
            ? Ol++
            : ((Ol = 0), (cu = t))
          : ((Ol = 0), (cu = null)),
        Al(0));
    }
  }
  function Im(e, t) {
    (e.pooledCacheLanes &= t) === 0 &&
      ((t = e.pooledCache), t != null && ((e.pooledCache = null), il(t)));
  }
  function mu() {
    return (
      Si !== null && (Si.skipTransition(), (Si = null)),
      Xo(),
      Zo(),
      Ko(),
      Jo()
    );
  }
  function Jo() {
    if (Le !== 5) return !1;
    var e = $t,
      t = Go;
    Go = 0;
    var n = ns(mn),
      a = Y.T,
      r = ee.p;
    try {
      ((ee.p = 32 > n ? 32 : n), (Y.T = null), (n = Yo), (Yo = null));
      var s = $t,
        f = mn;
      if (((Le = 0), (ja = $t = null), (mn = 0), (be & 6) !== 0))
        throw Error(o(331));
      var h = be;
      if (
        ((be |= 4),
        _m(s.current),
        Tm(s, s.current, f, n),
        (be = h),
        Al(0, !1),
        At && typeof At.onPostCommitFiberRoot == "function")
      )
        try {
          At.onPostCommitFiberRoot(Gi, s);
        } catch {}
      return !0;
    } finally {
      ((ee.p = r), (Y.T = a), Im(e, t));
    }
  }
  function Vm(e, t, n) {
    ((t = qt(n, t)),
      (t = fo(e.stateNode, t, 2)),
      (e = Fn(e, t, 2)),
      e !== null && (Qi(e, 2), pn(e)));
  }
  function Ae(e, t, n) {
    if (e.tag === 3) Vm(e, e, n);
    else
      for (; t !== null;) {
        if (t.tag === 3) {
          Vm(t, e, n);
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (ia === null || !ia.has(a)))
          ) {
            ((e = qt(n, e)),
              (n = Hh(2)),
              (a = Fn(t, n, 2)),
              a !== null && (Bh(n, a, t, e), Qi(a, 2), pn(a)));
            break;
          }
        }
        t = t.return;
      }
  }
  function Fo(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new lv();
      var r = new Set();
      a.set(t, r);
    } else ((r = a.get(t)), r === void 0 && ((r = new Set()), a.set(t, r)));
    r.has(n) ||
      ((Io = !0), r.add(n), (e = hv.bind(null, e, t, n)), t.then(e, e));
  }
  function hv(e, t, n) {
    var a = e.pingCache;
    (a !== null && a.delete(t),
      (e.pingedLanes |= e.suspendedLanes & n),
      (e.warmLanes &= ~n),
      Re === e &&
        (ce & n) === n &&
        ((He === 4 ||
          (He === 3 && (ce & 62914560) === ce && 300 > Ot() - uu)) &&
        (be & 2) === 0
          ? _i(e, 0)
          : (ru |= n),
        bi === ce && (bi = 0)),
      pn(e));
  }
  function Gm(e, t) {
    (t === 0 && (t = Cf()), (e = ba(e, t)), e !== null && (Qi(e, t), pn(e)));
  }
  function mv(e) {
    var t = e.memoizedState,
      n = 0;
    (t !== null && (n = t.retryLane), Gm(e, n));
  }
  function pv(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode,
          r = e.memoizedState;
        r !== null && (n = r.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    (a !== null && a.delete(t), Gm(e, n));
  }
  function yv(e, t) {
    return Pu(e, t);
  }
  var Ci = null,
    Ri = null,
    $o = !1,
    pu = !1,
    Po = !1,
    ra = 0;
  function pn(e) {
    (e !== Ri &&
      e.next === null &&
      (Ri === null ? (Ci = Ri = e) : (Ri = Ri.next = e)),
      (pu = !0),
      $o || (($o = !0), vv()));
  }
  function Al(e, t) {
    if (!Po && pu) {
      Po = !0;
      do
        for (var n = !1, a = Ci; a !== null;) {
          if (e !== 0) {
            var r = a.pendingLanes;
            if (r === 0) var s = 0;
            else {
              var f = a.suspendedLanes,
                h = a.pingedLanes;
              ((s = (1 << (31 - _t(42 | e) + 1)) - 1),
                (s &= r & ~(f & ~h)),
                (s = s & 201326741 ? (s & 201326741) | 1 : s ? s | 2 : 0));
            }
            s !== 0 && ((n = !0), Xm(a, s));
          } else
            ((s = ce),
              (s = rr(
                a,
                a === Re ? s : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1
              )),
              (s & 3) === 0 || Yi(a, s) || ((n = !0), Xm(a, s)));
          a = a.next;
        }
      while (n);
      Po = !1;
    }
  }
  function gv() {
    Ym();
  }
  function Ym() {
    pu = $o = !1;
    var e = 0;
    ra !== 0 && xv() && (e = ra);
    for (var t = Ot(), n = null, a = Ci; a !== null;) {
      var r = a.next,
        s = Qm(a, t);
      (s === 0
        ? ((a.next = null),
          n === null ? (Ci = r) : (n.next = r),
          r === null && (Ri = n))
        : ((n = a), (e !== 0 || (s & 3) !== 0) && (pu = !0)),
        (a = r));
    }
    ((Le !== 0 && Le !== 5) || Al(e), ra !== 0 && (ra = 0));
  }
  function Qm(e, t) {
    for (
      var n = e.suspendedLanes,
        a = e.pingedLanes,
        r = e.expirationTimes,
        s = e.pendingLanes & -62914561;
      0 < s;
    ) {
      var f = 31 - _t(s),
        h = 1 << f,
        m = r[f];
      (m === -1
        ? ((h & n) === 0 || (h & a) !== 0) && (r[f] = Lg(h, t))
        : m <= t && (e.expiredLanes |= h),
        (s &= ~h));
    }
    if (
      ((t = Re),
      (n = ce),
      (n = rr(
        e,
        e === t ? n : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      )),
      (a = e.callbackNode),
      n === 0 ||
        (e === t && (Oe === 2 || Oe === 9)) ||
        e.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && Wu(a),
        (e.callbackNode = null),
        (e.callbackPriority = 0)
      );
    if ((n & 3) === 0 || Yi(e, n)) {
      if (((t = n & -n), t === e.callbackPriority)) return t;
      switch ((a !== null && Wu(a), ns(n))) {
        case 2:
        case 8:
          n = Af;
          break;
        case 32:
          n = nr;
          break;
        case 268435456:
          n = _f;
          break;
        default:
          n = nr;
      }
      return (
        (a = km.bind(null, e)),
        (n = Pu(n, a)),
        (e.callbackPriority = t),
        (e.callbackNode = n),
        t
      );
    }
    return (
      a !== null && a !== null && Wu(a),
      (e.callbackPriority = 2),
      (e.callbackNode = null),
      2
    );
  }
  function km(e, t) {
    if (Le !== 0 && Le !== 5)
      return ((e.callbackNode = null), (e.callbackPriority = 0), null);
    var n = e.callbackNode;
    if (mu() && e.callbackNode !== n) return null;
    var a = ce;
    return (
      (a = rr(
        e,
        e === Re ? a : 0,
        e.cancelPendingCommit !== null || e.timeoutHandle !== -1
      )),
      a === 0
        ? null
        : (Dm(e, a, t),
          Qm(e, Ot()),
          e.callbackNode != null && e.callbackNode === n
            ? km.bind(null, e)
            : null)
    );
  }
  function Xm(e, t) {
    if (mu()) return null;
    Dm(e, t, !0);
  }
  function vv() {
    wv(function () {
      (be & 6) !== 0 ? Pu(Of, gv) : Ym();
    });
  }
  function Wo() {
    if (ra === 0) {
      var e = Na;
      (e === 0 && ((e = ar), (ar <<= 1), (ar & 261888) === 0 && (ar = 256)),
        (ra = e));
    }
    return ra;
  }
  function Zm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean"
      ? null
      : typeof e == "function"
        ? e
        : fr(e);
  }
  function Ev(e, t, n, a, r) {
    if (t === "submit" && n && n.stateNode === r) {
      var s = Zm((r[yt] || null).action),
        f = a.submitter;
      f &&
        ((t = (t = f[yt] || null)
          ? Zm(t.formAction)
          : f.getAttribute("formAction")),
        t !== null && ((s = t), (f = null)));
      var h = new pr("action", "action", null, a, r);
      e.push({
        event: h,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (ra !== 0) {
                  var m = new FormData(r, f);
                  ro(
                    n,
                    { pending: !0, data: m, method: r.method, action: s },
                    null,
                    m
                  );
                }
              } else
                typeof s == "function" &&
                  (h.preventDefault(),
                  (m = new FormData(r, f)),
                  ro(
                    n,
                    { pending: !0, data: m, method: r.method, action: s },
                    s,
                    m
                  ));
            },
            currentTarget: r
          }
        ]
      });
    }
  }
  for (var ec = 0; ec < As.length; ec++) {
    var tc = As[ec],
      bv = tc.toLowerCase(),
      Sv = tc[0].toUpperCase() + tc.slice(1);
    Zt(bv, "on" + Sv);
  }
  (Zt(Ed, "onAnimationEnd"),
    Zt(bd, "onAnimationIteration"),
    Zt(Sd, "onAnimationStart"),
    Zt("dblclick", "onDoubleClick"),
    Zt("focusin", "onFocus"),
    Zt("focusout", "onBlur"),
    Zt(D0, "onTransitionRun"),
    Zt(w0, "onTransitionStart"),
    Zt(M0, "onTransitionCancel"),
    Zt(Td, "onTransitionEnd"),
    Fa("onMouseEnter", ["mouseout", "mouseover"]),
    Fa("onMouseLeave", ["mouseout", "mouseover"]),
    Fa("onPointerEnter", ["pointerout", "pointerover"]),
    Fa("onPointerLeave", ["pointerout", "pointerover"]),
    ga(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    ga(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    ga("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    ga(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    ga(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    ga(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    ));
  var _l =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    Tv = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(_l)
    );
  function Km(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n],
        r = a.event;
      a = a.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var h = a[f],
              m = h.instance,
              b = h.currentTarget;
            if (((h = h.listener), m !== s && r.isPropagationStopped()))
              break e;
            ((s = h), (r.currentTarget = b));
            try {
              s(r);
            } catch (_) {
              vr(_);
            }
            ((r.currentTarget = null), (s = m));
          }
        else
          for (f = 0; f < a.length; f++) {
            if (
              ((h = a[f]),
              (m = h.instance),
              (b = h.currentTarget),
              (h = h.listener),
              m !== s && r.isPropagationStopped())
            )
              break e;
            ((s = h), (r.currentTarget = b));
            try {
              s(r);
            } catch (_) {
              vr(_);
            }
            ((r.currentTarget = null), (s = m));
          }
      }
    }
  }
  function oe(e, t) {
    var n = t[zf];
    n === void 0 && (n = t[zf] = new Set());
    var a = e + "__bubble";
    n.has(a) || (Jm(t, e, 2, !1), n.add(a));
  }
  function nc(e, t, n) {
    var a = 0;
    (t && (a |= 4), Jm(n, e, a, t));
  }
  var yu = "_reactListening" + Math.random().toString(36).slice(2);
  function ac(e) {
    if (!e[yu]) {
      ((e[yu] = !0),
        jf.forEach(function (n) {
          n !== "selectionchange" && (Tv.has(n) || nc(n, !1, e), nc(n, !0, e));
        }));
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[yu] || ((t[yu] = !0), nc("selectionchange", !1, t));
    }
  }
  function Jm(e, t, n, a) {
    switch (Bp(t)) {
      case 2:
        var r = mE;
        break;
      case 8:
        r = pE;
        break;
      default:
        r = Oc;
    }
    ((n = r.bind(null, t, n, e)),
      (r = void 0),
      !cs ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (r = !0),
      a
        ? r !== void 0
          ? e.addEventListener(t, n, { capture: !0, passive: r })
          : e.addEventListener(t, n, !0)
        : r !== void 0
          ? e.addEventListener(t, n, { passive: r })
          : e.addEventListener(t, n, !1));
  }
  function ic(e, t, n, a, r) {
    var s = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (;;) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var h = a.stateNode.containerInfo;
          if (h === r) break;
          if (f === 4)
            for (f = a.return; f !== null;) {
              var m = f.tag;
              if ((m === 3 || m === 4) && f.stateNode.containerInfo === r)
                return;
              f = f.return;
            }
          for (; h !== null;) {
            if (((f = ya(h)), f === null)) return;
            if (((m = f.tag), m === 5 || m === 6 || m === 26 || m === 27)) {
              a = s = f;
              continue e;
            }
            h = h.parentNode;
          }
        }
        a = a.return;
      }
    Jf(function () {
      var b = s,
        _ = ss(n),
        x = [];
      e: {
        var v = Od.get(e);
        if (v !== void 0) {
          var A = pr,
            L = e;
          switch (e) {
            case "keypress":
              if (hr(n) === 0) break e;
            case "keydown":
            case "keyup":
              A = r0;
              break;
            case "focusin":
              ((L = "focus"), (A = ms));
              break;
            case "focusout":
              ((L = "blur"), (A = ms));
              break;
            case "beforeblur":
            case "afterblur":
              A = ms;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              A = Pf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              A = Kg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              A = f0;
              break;
            case Ed:
            case bd:
            case Sd:
              A = $g;
              break;
            case Td:
              A = h0;
              break;
            case "scroll":
            case "scrollend":
              A = Xg;
              break;
            case "wheel":
              A = p0;
              break;
            case "copy":
            case "cut":
            case "paste":
              A = Wg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              A = ed;
              break;
            case "submit":
              A = o0;
              break;
            case "toggle":
            case "beforetoggle":
              A = g0;
          }
          var V = (t & 4) !== 0,
            ie = !V && (e === "scroll" || e === "scrollend"),
            E = V ? (v !== null ? v + "Capture" : null) : v;
          V = [];
          for (var y = b, T; y !== null;) {
            var R = y;
            if (
              ((T = R.stateNode),
              (R = R.tag),
              (R !== 5 && R !== 26 && R !== 27) ||
                T === null ||
                E === null ||
                ((R = Zi(y, E)), R != null && V.push(Nl(y, R, T))),
              ie)
            )
              break;
            y = y.return;
          }
          0 < V.length &&
            ((v = new A(v, L, null, n, _)), x.push({ event: v, listeners: V }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (
            ((A = e === "mouseover" || e === "pointerover"),
            (v = e === "mouseout" || e === "pointerout"),
            A &&
              n !== us &&
              (L = n.relatedTarget || n.fromElement) &&
              (ya(L) || L[Za]))
          )
            break e;
          (v || A) &&
            ((L =
              _.window === _
                ? _
                : (A = _.ownerDocument)
                  ? A.defaultView || A.parentWindow
                  : window),
            v
              ? ((A = n.relatedTarget || n.toElement),
                (v = b),
                (A = A ? ya(A) : null),
                A !== null &&
                  ((ie = d(A)),
                  (V = A.tag),
                  A !== ie || (V !== 5 && V !== 27 && V !== 6)) &&
                  (A = null))
              : ((v = null), (A = b)),
            v !== A &&
              ((V = Pf),
              (R = "onMouseLeave"),
              (E = "onMouseEnter"),
              (y = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((V = ed),
                (R = "onPointerLeave"),
                (E = "onPointerEnter"),
                (y = "pointer")),
              (ie = v == null ? L : Xi(v)),
              (T = A == null ? L : Xi(A)),
              (L = new V(R, y + "leave", v, n, _)),
              (L.target = ie),
              (L.relatedTarget = T),
              (R = null),
              ya(_) === b &&
                ((V = new V(E, y + "enter", A, n, _)),
                (V.target = T),
                (V.relatedTarget = ie),
                (R = V)),
              (ie = R),
              (V = v && A ? qe(v, A, Ov) : null),
              v !== null && Fm(x, L, v, V, !1),
              A !== null && ie !== null && Fm(x, ie, A, V, !0)));
        }
        e: {
          if (
            ((v = b ? Xi(b) : window),
            (A = v.nodeName && v.nodeName.toLowerCase()),
            A === "select" || (A === "input" && v.type === "file"))
          )
            var q = sd;
          else if (rd(v))
            if (od) q = C0;
            else {
              q = _0;
              var fe = A0;
            }
          else
            ((A = v.nodeName),
              !A ||
              A.toLowerCase() !== "input" ||
              (v.type !== "checkbox" && v.type !== "radio")
                ? b && rs(b.elementType) && (q = sd)
                : (q = N0));
          if (q && (q = q(e, b))) {
            ud(x, q, n, _);
            break e;
          }
          fe && fe(e, v, b);
        }
        switch (((fe = b ? Xi(b) : window), e)) {
          case "focusin":
            (rd(fe) || fe.contentEditable === "true") &&
              ((ni = fe), (Ss = b), (tl = null));
            break;
          case "focusout":
            tl = Ss = ni = null;
            break;
          case "mousedown":
            Ts = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Ts = !1), gd(x, n, _));
            break;
          case "selectionchange":
            if (x0) break;
          case "keydown":
          case "keyup":
            gd(x, n, _);
        }
        var Q;
        if (ys)
          e: {
            switch (e) {
              case "compositionstart":
                var J = "onCompositionStart";
                break e;
              case "compositionend":
                J = "onCompositionEnd";
                break e;
              case "compositionupdate":
                J = "onCompositionUpdate";
                break e;
            }
            J = void 0;
          }
        else
          ti
            ? id(e, n) && (J = "onCompositionEnd")
            : e === "keydown" &&
              n.keyCode === 229 &&
              (J = "onCompositionStart");
        (J &&
          (td &&
            n.locale !== "ko" &&
            (ti || J !== "onCompositionStart"
              ? J === "onCompositionEnd" && ti && (Q = Ff())
              : ((Vn = _),
                (fs = "value" in Vn ? Vn.value : Vn.textContent),
                (ti = !0))),
          (fe = gu(b, J)),
          0 < fe.length &&
            ((J = new Wf(J, e, null, n, _)),
            x.push({ event: J, listeners: fe }),
            Q ? (J.data = Q) : ((Q = ld(n)), Q !== null && (J.data = Q)))),
          (Q = E0 ? b0(e, n) : S0(e, n)) &&
            ((J = gu(b, "onBeforeInput")),
            0 < J.length &&
              ((fe = new Wf("onBeforeInput", "beforeinput", null, n, _)),
              x.push({ event: fe, listeners: J }),
              (fe.data = Q))),
          Ev(x, e, b, n, _));
      }
      Km(x, t);
    });
  }
  function Nl(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function gu(e, t) {
    for (var n = t + "Capture", a = []; e !== null;) {
      var r = e,
        s = r.stateNode;
      if (
        ((r = r.tag),
        (r !== 5 && r !== 26 && r !== 27) ||
          s === null ||
          ((r = Zi(e, n)),
          r != null && a.unshift(Nl(e, r, s)),
          (r = Zi(e, t)),
          r != null && a.push(Nl(e, r, s))),
        e.tag === 3)
      )
        return a;
      e = e.return;
    }
    return [];
  }
  function Ov(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Fm(e, t, n, a, r) {
    for (var s = t._reactName, f = []; n !== null && n !== a;) {
      var h = n,
        m = h.alternate,
        b = h.stateNode;
      if (((h = h.tag), m !== null && m === a)) break;
      ((h !== 5 && h !== 26 && h !== 27) ||
        b === null ||
        ((m = b),
        r
          ? ((b = Zi(n, s)), b != null && f.unshift(Nl(n, b, m)))
          : r || ((b = Zi(n, s)), b != null && f.push(Nl(n, b, m)))),
        (n = n.return));
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var Av = /\r\n?/g,
    _v = /\u0000|\uFFFD/g;
  function $m(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        Av,
        `
`
      )
      .replace(_v, "");
  }
  function Pm(e, t) {
    return ((t = $m(t)), $m(e) === t);
  }
  function _e(e, t, n, a, r, s) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || (t === "textarea" && a === "") || Pa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Pa(e, "" + a);
        else return;
        break;
      case "className":
        cr(e, "class", a);
        break;
      case "tabIndex":
        cr(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        cr(e, n, a);
        break;
      case "style":
        Zf(e, a, s);
        return;
      case "data":
        if (t !== "object") {
          cr(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          e.removeAttribute(n);
          break;
        }
        ((a = fr(a)), e.setAttribute(n, a));
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" &&
            (n === "formAction"
              ? (t !== "input" && _e(e, t, "name", r.name, r, null),
                _e(e, t, "formEncType", r.formEncType, r, null),
                _e(e, t, "formMethod", r.formMethod, r, null),
                _e(e, t, "formTarget", r.formTarget, r, null))
              : (_e(e, t, "encType", r.encType, r, null),
                _e(e, t, "method", r.method, r, null),
                _e(e, t, "target", r.target, r, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        ((a = fr(a)), e.setAttribute(n, a));
        break;
      case "onClick":
        a != null && (e.onclick = ln);
        return;
      case "onScroll":
        a != null && oe("scroll", e);
        return;
      case "onScrollEnd":
        a != null && oe("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(o(61));
          if (((n = a.__html), n != null)) {
            if (r.children != null) throw Error(o(60));
            s?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          e.removeAttribute("xlink:href");
          break;
        }
        ((n = fr(a)),
          e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(n, a)
          : e.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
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
        a && typeof a != "function" && typeof a != "symbol"
          ? e.setAttribute(n, "")
          : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0
          ? e.setAttribute(n, "")
          : a !== !1 &&
              a != null &&
              typeof a != "function" &&
              typeof a != "symbol"
            ? e.setAttribute(n, a)
            : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? e.setAttribute(n, a)
          : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? e.removeAttribute(n)
          : e.setAttribute(n, a);
        break;
      case "popover":
        (oe("beforetoggle", e), oe("toggle", e), or(e, "popover", a));
        break;
      case "xlinkActuate":
        Tn(e, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        Tn(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        Tn(e, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        Tn(e, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        Tn(e, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        Tn(e, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        Tn(e, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        Tn(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        Tn(e, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        or(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (
          !(2 < n.length) ||
          (n[0] !== "o" && n[0] !== "O") ||
          (n[1] !== "n" && n[1] !== "N")
        )
          ((n = Qg.get(n) || n), or(e, n, a));
        else return;
    }
    ye = !0;
  }
  function lc(e, t, n, a, r, s) {
    switch (n) {
      case "style":
        Zf(e, a, s);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(o(61));
          if (((n = a.__html), n != null)) {
            if (r.children != null) throw Error(o(60));
            s?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Pa(e, a);
        else if (typeof a == "number" || typeof a == "bigint") Pa(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && oe("scroll", e);
        return;
      case "onScrollEnd":
        a != null && oe("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = ln);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Hf.hasOwnProperty(n))
          e: {
            if (
              n[0] === "o" &&
              n[1] === "n" &&
              ((r = n.endsWith("Capture")),
              (s = n.slice(2, r ? n.length - 7 : void 0)),
              (t = e[yt] || null),
              (t = t != null ? t[n] : null),
              typeof t == "function" && e.removeEventListener(s, t, r),
              typeof a == "function")
            ) {
              (typeof t != "function" &&
                t !== null &&
                (n in e
                  ? (e[n] = null)
                  : e.hasAttribute(n) && e.removeAttribute(n)),
                e.addEventListener(s, a, r));
              break e;
            }
            ((ye = !0),
              n in e
                ? (e[n] = a)
                : a === !0
                  ? e.setAttribute(n, "")
                  : or(e, n, a));
          }
        return;
    }
    ye = !0;
  }
  function ut(e, t, n) {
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
        (oe("error", e), oe("load", e));
        var a = !1,
          r = !1,
          s;
        for (s in n)
          if (n.hasOwnProperty(s)) {
            var f = n[s];
            if (f != null)
              switch (s) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  r = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  _e(e, t, s, f, n, null);
              }
          }
        (r && _e(e, t, "srcSet", n.srcSet, n, null),
          a && _e(e, t, "src", n.src, n, null));
        return;
      case "input":
        oe("invalid", e);
        var h = (s = f = r = null),
          m = null,
          b = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var _ = n[a];
            if (_ != null)
              switch (a) {
                case "name":
                  r = _;
                  break;
                case "type":
                  f = _;
                  break;
                case "checked":
                  m = _;
                  break;
                case "defaultChecked":
                  b = _;
                  break;
                case "value":
                  s = _;
                  break;
                case "defaultValue":
                  h = _;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (_ != null) throw Error(o(137, t));
                  break;
                default:
                  _e(e, t, a, _, n, null);
              }
          }
        Yf(e, s, h, m, b, f, r, !1);
        return;
      case "select":
        (oe("invalid", e), (a = f = s = null));
        for (r in n)
          if (n.hasOwnProperty(r) && ((h = n[r]), h != null))
            switch (r) {
              case "value":
                s = h;
                break;
              case "defaultValue":
                f = h;
                break;
              case "multiple":
                a = h;
              default:
                _e(e, t, r, h, n, null);
            }
        ((t = s),
          (n = f),
          (e.multiple = !!a),
          t != null ? $a(e, !!a, t, !1) : n != null && $a(e, !!a, n, !0));
        return;
      case "textarea":
        (oe("invalid", e), (s = r = a = null));
        for (f in n)
          if (n.hasOwnProperty(f) && ((h = n[f]), h != null))
            switch (f) {
              case "value":
                a = h;
                break;
              case "defaultValue":
                r = h;
                break;
              case "children":
                s = h;
                break;
              case "dangerouslySetInnerHTML":
                if (h != null) throw Error(o(91));
                break;
              default:
                _e(e, t, f, h, n, null);
            }
        kf(e, a, r, s);
        return;
      case "option":
        for (m in n)
          n.hasOwnProperty(m) &&
            ((a = n[m]), a != null) &&
            (m === "selected"
              ? (e.selected =
                  a && typeof a != "function" && typeof a != "symbol")
              : _e(e, t, m, a, n, null));
        return;
      case "dialog":
        (oe("beforetoggle", e),
          oe("toggle", e),
          oe("cancel", e),
          oe("close", e));
        break;
      case "iframe":
      case "object":
        oe("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < _l.length; a++) oe(_l[a], e);
        break;
      case "image":
        (oe("error", e), oe("load", e));
        break;
      case "details":
        oe("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        (oe("error", e), oe("load", e));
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
        for (b in n)
          if (n.hasOwnProperty(b) && ((a = n[b]), a != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                _e(e, t, b, a, n, null);
            }
        return;
      default:
        if (rs(t)) {
          for (_ in n)
            n.hasOwnProperty(_) &&
              ((a = n[_]), a !== void 0 && lc(e, t, _, a, n, void 0));
          return;
        }
    }
    for (h in n)
      n.hasOwnProperty(h) && ((a = n[h]), a != null && _e(e, t, h, a, n, null));
  }
  var Nv = {};
  function Cv(e, t, n, a) {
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
        var r = null,
          s = null,
          f = null,
          h = null,
          m = null,
          b = null,
          _ = null;
        for (A in n) {
          var x = n[A];
          if (n.hasOwnProperty(A) && x != null)
            switch (A) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                m = x;
              default:
                a.hasOwnProperty(A) || _e(e, t, A, null, a, x);
            }
        }
        for (var v in a) {
          var A = a[v];
          if (((x = n[v]), a.hasOwnProperty(v) && (A != null || x != null)))
            switch (v) {
              case "type":
                (A !== x && (ye = !0), (s = A));
                break;
              case "name":
                (A !== x && (ye = !0), (r = A));
                break;
              case "checked":
                (A !== x && (ye = !0), (b = A));
                break;
              case "defaultChecked":
                (A !== x && (ye = !0), (_ = A));
                break;
              case "value":
                (A !== x && (ye = !0), (f = A));
                break;
              case "defaultValue":
                (A !== x && (ye = !0), (h = A));
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null) throw Error(o(137, t));
                break;
              default:
                A !== x && _e(e, t, v, A, a, x);
            }
        }
        is(e, f, h, m, b, _, s, r);
        return;
      case "select":
        A = f = h = v = null;
        for (s in n)
          if (((m = n[s]), n.hasOwnProperty(s) && m != null))
            switch (s) {
              case "value":
                break;
              case "multiple":
                A = m;
              default:
                a.hasOwnProperty(s) || _e(e, t, s, null, a, m);
            }
        for (r in a)
          if (
            ((s = a[r]),
            (m = n[r]),
            a.hasOwnProperty(r) && (s != null || m != null))
          )
            switch (r) {
              case "value":
                (s !== m && (ye = !0), (v = s));
                break;
              case "defaultValue":
                (s !== m && (ye = !0), (h = s));
                break;
              case "multiple":
                (s !== m && (ye = !0), (f = s));
              default:
                s !== m && _e(e, t, r, s, a, m);
            }
        ((t = h),
          (n = f),
          (a = A),
          v != null
            ? $a(e, !!n, v, !1)
            : !!a != !!n &&
              (t != null ? $a(e, !!n, t, !0) : $a(e, !!n, n ? [] : "", !1)));
        return;
      case "textarea":
        A = v = null;
        for (h in n)
          if (
            ((r = n[h]),
            n.hasOwnProperty(h) && r != null && !a.hasOwnProperty(h))
          )
            switch (h) {
              case "value":
                break;
              case "children":
                break;
              default:
                _e(e, t, h, null, a, r);
            }
        for (f in a)
          if (
            ((r = a[f]),
            (s = n[f]),
            a.hasOwnProperty(f) && (r != null || s != null))
          )
            switch (f) {
              case "value":
                (r !== s && (ye = !0), (v = r));
                break;
              case "defaultValue":
                (r !== s && (ye = !0), (A = r));
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(o(91));
                break;
              default:
                r !== s && _e(e, t, f, r, a, s);
            }
        Qf(e, v, A);
        return;
      case "option":
        for (var L in n)
          ((v = n[L]),
            n.hasOwnProperty(L) &&
              v != null &&
              !a.hasOwnProperty(L) &&
              (L === "selected" ? (e.selected = !1) : _e(e, t, L, null, a, v)));
        for (m in a)
          ((v = a[m]),
            (A = n[m]),
            a.hasOwnProperty(m) &&
              v !== A &&
              (v != null || A != null) &&
              (m === "selected"
                ? (v !== A && (ye = !0),
                  (e.selected =
                    v && typeof v != "function" && typeof v != "symbol"))
                : _e(e, t, m, v, a, A)));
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
        for (var V in n)
          ((v = n[V]),
            n.hasOwnProperty(V) &&
              v != null &&
              !a.hasOwnProperty(V) &&
              _e(e, t, V, null, a, v));
        for (b in a)
          if (
            ((v = a[b]),
            (A = n[b]),
            a.hasOwnProperty(b) && v !== A && (v != null || A != null))
          )
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(o(137, t));
                break;
              default:
                _e(e, t, b, v, a, A);
            }
        return;
      default:
        if (rs(t)) {
          for (var ie in n)
            ((v = n[ie]),
              n.hasOwnProperty(ie) &&
                v !== void 0 &&
                !a.hasOwnProperty(ie) &&
                lc(e, t, ie, void 0, a, v));
          for (_ in a)
            ((v = a[_]),
              (A = n[_]),
              !a.hasOwnProperty(_) ||
                v === A ||
                (v === void 0 && A === void 0) ||
                lc(e, t, _, v, a, A));
          return;
        }
    }
    for (var E in n)
      ((v = n[E]),
        n.hasOwnProperty(E) &&
          v != null &&
          !a.hasOwnProperty(E) &&
          _e(e, t, E, null, a, v));
    for (x in a)
      ((v = a[x]),
        (A = n[x]),
        !a.hasOwnProperty(x) ||
          v === A ||
          (v == null && A == null) ||
          _e(e, t, x, v, a, A));
  }
  function Wm(e) {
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
  function Rv() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0;
        a < n.length;
        a++
      ) {
        var r = n[a],
          s = r.transferSize,
          f = r.initiatorType,
          h = r.duration;
        if (s && h && Wm(f)) {
          for (f = 0, h = r.responseEnd, a += 1; a < n.length; a++) {
            var m = n[a],
              b = m.startTime;
            if (b > h) break;
            var _ = m.transferSize,
              x = m.initiatorType;
            _ &&
              Wm(x) &&
              ((m = m.responseEnd), (f += _ * (m < h ? 1 : (h - b) / (m - b))));
          }
          if ((--a, (t += (8 * (s + f)) / (r.duration / 1e3)), e++, 10 < e))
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
  var rc = null,
    uc = null;
  function Cl(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function ep(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function tp(e, t) {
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
  function np(e, t, n, a) {
    return (
      (n = Cl(n).createElement(e)),
      (n[nt] = a),
      (n[yt] = t),
      ut(n, e, t),
      Fe(n),
      n
    );
  }
  function sc(e, t) {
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
  var oc = null;
  function xv() {
    var e = window.event;
    return e && e.type === "popstate"
      ? e === oc
        ? !1
        : ((oc = e), !0)
      : ((oc = null), !1);
  }
  var cc = typeof setTimeout == "function" ? setTimeout : void 0,
    Dv = typeof clearTimeout == "function" ? clearTimeout : void 0,
    ap = typeof Promise == "function" ? Promise : void 0,
    ip =
      typeof requestAnimationFrame == "function" ? requestAnimationFrame : cc,
    wv =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof ap < "u"
          ? function (e) {
              return ap.resolve(null).then(e).catch(Mv);
            }
          : cc;
  function Mv(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function ua(e) {
    return e === "head";
  }
  function lp(e, t) {
    var n = t,
      a = 0;
    do {
      var r = n.nextSibling;
      if ((e.removeChild(n), r && r.nodeType === 8))
        if (((n = r.data), n === "/$" || n === "/&")) {
          if (a === 0) {
            (e.removeChild(r), Li(t));
            return;
          }
          a--;
        } else if (
          n === "$" ||
          n === "$?" ||
          n === "$~" ||
          n === "$!" ||
          n === "&"
        )
          a++;
        else if (n === "html") vc(e.ownerDocument.documentElement);
        else if (n === "head") {
          ((n = e.ownerDocument.head), vc(n));
          for (var s = n.firstChild; s;) {
            var f = s.nextSibling,
              h = s.nodeName;
            (s[ki] ||
              h === "SCRIPT" ||
              h === "STYLE" ||
              (h === "LINK" && s.rel.toLowerCase() === "stylesheet") ||
              n.removeChild(s),
              (s = f));
          }
        } else n === "body" && vc(e.ownerDocument.body);
      n = r;
    } while (n);
    Li(t);
  }
  function rp(e, t) {
    var n = e;
    e = 0;
    do {
      var a = n.nextSibling;
      if (
        (n.nodeType === 1
          ? t
            ? ((n._stashedDisplay = n.style.display),
              (n.style.display = "none"))
            : ((n.style.display = n._stashedDisplay || ""),
              n.getAttribute("style") === "" && n.removeAttribute("style"))
          : n.nodeType === 3 &&
            (t
              ? ((n._stashedText = n.nodeValue), (n.nodeValue = ""))
              : (n.nodeValue = n._stashedText || "")),
        a && a.nodeType === 8)
      )
        if (((n = a.data), n === "/$")) {
          if (e === 0) break;
          e--;
        } else (n !== "$" && n !== "$?" && n !== "$~" && n !== "$!") || e++;
      n = a;
    } while (n);
  }
  function up(e, t, n) {
    if (
      ((t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t),
      (e.style.viewTransitionName = t),
      n != null && (e.style.viewTransitionClass = n),
      (n = getComputedStyle(e)),
      n.display === "inline")
    ) {
      if (((t = e.getClientRects()), t.length === 1)) var a = 1;
      else
        for (var r = (a = 0); r < t.length; r++) {
          var s = t[r];
          0 < s.width && 0 < s.height && a++;
        }
      a === 1 &&
        ((e = e.style),
        (e.display = t.length === 1 ? "inline-block" : "block"),
        (e.marginTop = "-" + n.paddingTop),
        (e.marginBottom = "-" + n.paddingBottom));
    }
  }
  function sp(e, t) {
    ((e = e.style), (t = t.style));
    var n =
      t != null
        ? t.hasOwnProperty("viewTransitionName")
          ? t.viewTransitionName
          : t.hasOwnProperty("view-transition-name")
            ? t["view-transition-name"]
            : null
        : null;
    ((e.viewTransitionName =
      n == null || typeof n == "boolean" ? "" : ("" + n).trim()),
      (n =
        t != null
          ? t.hasOwnProperty("viewTransitionClass")
            ? t.viewTransitionClass
            : t.hasOwnProperty("view-transition-class")
              ? t["view-transition-class"]
              : null
          : null),
      (e.viewTransitionClass =
        n == null || typeof n == "boolean" ? "" : ("" + n).trim()),
      e.display === "inline-block" &&
        (t == null
          ? (e.display = e.margin = "")
          : ((n = t.display),
            (e.display = n == null || typeof n == "boolean" ? "" : n),
            (n = t.margin),
            n != null
              ? (e.margin = n)
              : ((n = t.hasOwnProperty("marginTop")
                  ? t.marginTop
                  : t["margin-top"]),
                (e.marginTop = n == null || typeof n == "boolean" ? "" : n),
                (t = t.hasOwnProperty("marginBottom")
                  ? t.marginBottom
                  : t["margin-bottom"]),
                (e.marginBottom =
                  t == null || typeof t == "boolean" ? "" : t)))));
  }
  function zv(e, t, n) {
    return (
      (n = n.ownerDocument.defaultView),
      {
        rect: e,
        abs: t.position === "absolute" || t.position === "fixed",
        clip:
          t.clipPath !== "none" ||
          t.overflow !== "visible" ||
          t.filter !== "none" ||
          t.mask !== "none" ||
          t.mask !== "none" ||
          t.borderRadius !== "0px",
        view:
          0 <= e.bottom &&
          0 <= e.right &&
          e.top <= n.innerHeight &&
          e.left <= n.innerWidth
      }
    );
  }
  function fc(e) {
    var t = e.getBoundingClientRect(),
      n = getComputedStyle(e);
    return zv(t, n, e);
  }
  function Uv(e) {
    return e.documentElement.clientHeight;
  }
  function Lv(e) {
    (this.addEventListener("load", e), this.addEventListener("error", e));
  }
  function jv(e, t, n, a, r, s, f, h, m) {
    var b = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var _ = b.startViewTransition({
        update: function () {
          var v = b.defaultView,
            A = v.navigation && v.navigation.transition,
            L = b.fonts.status;
          a();
          var V = [];
          if (
            (L === "loaded" &&
              (Uv(b), b.fonts.status === "loading" && V.push(b.fonts.ready)),
            (L = V.length),
            e !== null)
          )
            for (var ie = e.suspenseyImages, E = 0, y = 0; y < ie.length; y++) {
              var T = ie[y];
              if (!T.complete) {
                var R = T.getBoundingClientRect();
                if (
                  0 < R.bottom &&
                  0 < R.right &&
                  R.top < v.innerHeight &&
                  R.left < v.innerWidth
                ) {
                  if (((E += xp(T)), E > bu)) {
                    V.length = L;
                    break;
                  }
                  ((T = new Promise(Lv.bind(T))), V.push(T));
                }
              }
            }
          if (0 < V.length)
            return (
              (v = Promise.race([
                Promise.all(V),
                new Promise(function (q) {
                  return setTimeout(q, 500);
                })
              ]).then(r, r)),
              (A ? Promise.allSettled([A.finished, v]) : v).then(s, s)
            );
          if ((r(), A)) return A.finished.then(s, s);
          s();
        },
        types: n
      });
      b.__reactViewTransition = _;
      var x = [];
      return (
        _.ready.then(
          function () {
            for (
              var v = b.documentElement.getAnimations({ subtree: !0 }), A = 0;
              A < v.length;
              A++
            ) {
              var L = v[A],
                V = L.effect,
                ie = V.pseudoElement;
              if (ie != null && ie.startsWith("::view-transition")) {
                (x.push(L), (L = V.getKeyframes()));
                for (var E = (ie = void 0), y = !0, T = 0; T < L.length; T++) {
                  var R = L[T],
                    q = R.width;
                  if (ie === void 0) ie = q;
                  else if (ie !== q) {
                    y = !1;
                    break;
                  }
                  if (((q = R.height), E === void 0)) E = q;
                  else if (E !== q) {
                    y = !1;
                    break;
                  }
                  (delete R.width,
                    delete R.height,
                    R.transform === "none" && delete R.transform);
                }
                y &&
                  ie !== void 0 &&
                  E !== void 0 &&
                  (V.setKeyframes(L),
                  (y = getComputedStyle(V.target, V.pseudoElement)),
                  y.width !== ie || y.height !== E) &&
                  ((y = L[0]),
                  (y.width = ie),
                  (y.height = E),
                  (y = L[L.length - 1]),
                  (y.width = ie),
                  (y.height = E),
                  V.setKeyframes(L));
              }
            }
            f();
          },
          function (v) {
            b.__reactViewTransition === _ && (b.__reactViewTransition = null);
            try {
              (typeof v == "object" &&
                v !== null &&
                v.name === "InvalidStateError" &&
                (v.message ===
                  "View transition was skipped because document visibility state is hidden." ||
                  v.message ===
                    "Skipping view transition because document visibility state has become hidden." ||
                  v.message ===
                    "Skipping view transition because viewport size changed." ||
                  v.message ===
                    "Transition was aborted because of invalid state") &&
                (v = null),
                v !== null && m(v));
            } finally {
              (a(), r(), f());
            }
          }
        ),
        _.finished.finally(function () {
          for (var v = 0; v < x.length; v++) x[v].cancel();
          (b.__reactViewTransition === _ && (b.__reactViewTransition = null),
            h());
        }),
        _
      );
    } catch {
      return (a(), r(), f(), null);
    }
  }
  function Ha(e, t) {
    ((this._scope = document.documentElement),
      (this._selector = "::view-transition-" + e + "(" + t + ")"));
  }
  ((Ha.prototype.animate = function (e, t) {
    return (
      (t = typeof t == "number" ? { duration: t } : le({}, t)),
      (t.pseudoElement = this._selector),
      this._scope.animate(e, t)
    );
  }),
    (Ha.prototype.getAnimations = function () {
      for (
        var e = this._scope,
          t = this._selector,
          n = e.getAnimations({ subtree: !0 }),
          a = [],
          r = 0;
        r < n.length;
        r++
      ) {
        var s = n[r].effect;
        s !== null && s.target === e && s.pseudoElement === t && a.push(n[r]);
      }
      return a;
    }),
    (Ha.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    }));
  function op(e) {
    return {
      name: e,
      group: new Ha("group", e),
      imagePair: new Ha("image-pair", e),
      old: new Ha("old", e),
      new: new Ha("new", e)
    };
  }
  function zt(e) {
    ((this._fragmentFiber = e),
      (this._observers = this._eventListeners = null));
  }
  zt.prototype.addEventListener = function (e, t, n) {
    var a = null,
      r = null;
    if (!(
      n != null &&
      typeof n != "boolean" &&
      ((a = n.signal || null), a !== null && a.aborted)
    )) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (fp(s, e, t, n) === -1) {
        var f = this,
          h = t;
        (n != null &&
          typeof n != "boolean" &&
          n.once === !0 &&
          (h = function (m) {
            (f.removeEventListener(e, t, n),
              typeof t == "function" ? t.call(this, m) : t.handleEvent(m));
          }),
          a !== null &&
            ((r = f.removeEventListener.bind(f, e, t, n)),
            a.addEventListener("abort", r, { once: !0 }),
            (r = a.removeEventListener.bind(a, "abort", r))),
          (a = xi(n)),
          s.push({
            type: e,
            listener: t,
            optionsOrUseCapture: n,
            attachedListener: h,
            cleanup: r
          }),
          S(this._fragmentFiber.child, !1, Hv, e, h, a));
      }
      this._eventListeners = s;
    }
  };
  function Hv(e, t, n, a) {
    return (F(e).addEventListener(t, n, a), !1);
  }
  zt.prototype.removeEventListener = function (e, t, n) {
    var a = this._eventListeners;
    if (a !== null && ((t = fp(a, e, t, n)), t !== -1)) {
      var r = a[t];
      n = r.attachedListener;
      var s = r.cleanup;
      ((r = xi(r.optionsOrUseCapture)),
        S(this._fragmentFiber.child, !1, Bv, e, n, r),
        a.splice(t, 1),
        s !== null && s());
    }
  };
  function Bv(e, t, n, a) {
    return (F(e).removeEventListener(t, n, a), !1);
  }
  function xi(e) {
    return e != null &&
      typeof e != "boolean" &&
      (e.once === !0 || e.signal instanceof AbortSignal)
      ? { capture: e.capture, passive: e.passive }
      : e;
  }
  function cp(e) {
    return e == null
      ? "c=0"
      : typeof e == "boolean"
        ? "c=" + (e ? "1" : "0")
        : "c=" + (e.capture ? "1" : "0");
  }
  function fp(e, t, n, a) {
    if (e.length === 0) return -1;
    a = cp(a);
    for (var r = 0; r < e.length; r++) {
      var s = e[r];
      if (s.type === t && s.listener === n && cp(s.optionsOrUseCapture) === a)
        return r;
    }
    return -1;
  }
  ((zt.prototype.dispatchEvent = function (e) {
    var t = D(this._fragmentFiber);
    if (t === null) return !0;
    t = F(t);
    var n = this._eventListeners;
    if ((n !== null && 0 < n.length) || !e.bubbles) {
      var a =
        t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var r = 0; r < n.length; r++) {
          var s = n[r];
          a.addEventListener(
            s.type,
            s.attachedListener,
            xi(s.optionsOrUseCapture)
          );
        }
      if ((t.appendChild(a), (e = a.dispatchEvent(e)), n))
        for (r = 0; r < n.length; r++)
          ((s = n[r]),
            a.removeEventListener(
              s.type,
              s.attachedListener,
              xi(s.optionsOrUseCapture)
            ));
      return (t.removeChild(a), e);
    }
    return t.dispatchEvent(e);
  }),
    (zt.prototype.focus = function (e) {
      S(this._fragmentFiber.child, !0, dp, e, void 0, void 0);
    }));
  function dp(e, t) {
    return e.tag === 6 ? !1 : ((e = F(e)), Fv(e, t));
  }
  zt.prototype.focusLast = function (e) {
    var t = [];
    S(this._fragmentFiber.child, !0, dc, t, void 0, void 0);
    for (var n = t.length - 1; 0 <= n && !dp(t[n], e); n--);
  };
  function dc(e, t) {
    return (t.push(e), !1);
  }
  zt.prototype.blur = function () {
    var e = D(this._fragmentFiber);
    e !== null &&
      ((e = F(e)),
      (e = Cl(e).activeElement),
      e !== null && S(this._fragmentFiber.child, !1, qv, e, void 0, void 0));
  };
  function qv(e, t) {
    return e.tag === 6
      ? !1
      : ((e = F(e)), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  zt.prototype.observeUsing = function (e) {
    (this._observers === null && (this._observers = new Set()),
      this._observers.add(e),
      S(this._fragmentFiber.child, !1, Iv, e, void 0, void 0));
  };
  function Iv(e, t) {
    return (e.tag === 6 || ((e = F(e)), t.observe(e)), !1);
  }
  zt.prototype.unobserveUsing = function (e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      (t.delete(e), S(this._fragmentFiber.child, !1, Vv, e, void 0, void 0));
      for (var n = (t = 0); n < Pt.length; n++) {
        var a = Pt[n];
        a.fragmentInstance === this && a.observer === e
          ? e.unobserve(a.instance)
          : (Pt[t++] = a);
      }
      Pt.length = t;
    }
  };
  function Vv(e, t) {
    return (e.tag === 6 || ((e = F(e)), t.unobserve(e)), !1);
  }
  var Pt = [],
    hc = !1;
  function Gv(e, t, n) {
    (Pt.push({ fragmentInstance: e, observer: t, instance: n }),
      hc ||
        ((hc = !0),
        $v(function () {
          hc = !1;
          var a = Pt;
          Pt = [];
          for (var r = 0; r < a.length; r++) {
            var s = a[r];
            s.observer.unobserve(s.instance);
          }
        })));
  }
  zt.prototype.getClientRects = function () {
    var e = [];
    return (S(this._fragmentFiber.child, !1, Yv, e, void 0, void 0), e);
  };
  function Yv(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      (n.selectNodeContents(e), t.push.apply(t, n.getClientRects()));
    } else ((e = F(e)), t.push.apply(t, e.getClientRects()));
    return !1;
  }
  ((zt.prototype.getRootNode = function (e) {
    var t = D(this._fragmentFiber);
    return t === null ? this : F(t).getRootNode(e);
  }),
    (zt.prototype.compareDocumentPosition = function (e) {
      var t = D(this._fragmentFiber);
      if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var n = [];
      S(this._fragmentFiber.child, !1, dc, n, void 0, void 0);
      var a = F(t);
      if (n.length === 0) {
        if (((n = a), k(this._fragmentFiber))) {
          e: {
            for (t = this._fragmentFiber.return; t !== null;) {
              if (t.tag === 4) {
                t = t.stateNode.containerInfo;
                break e;
              }
              if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
              t = t.return;
            }
            t = null;
          }
          t != null && (n = t);
        }
        t = this._fragmentFiber;
        var r = (a = n.compareDocumentPosition(e));
        return (
          n === e
            ? (r = Node.DOCUMENT_POSITION_CONTAINS)
            : a & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((n = X(t)[1]),
              n === null
                ? (r = Node.DOCUMENT_POSITION_PRECEDING)
                : ((e = F(n).compareDocumentPosition(e)),
                  (r =
                    e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (r |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((t = F(n[0])), (r = F(n[n.length - 1])));
      var s = k(this._fragmentFiber) ? t.parentElement : a;
      if (s == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((a = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (s =
          s.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var f = t.compareDocumentPosition(e),
        h = r.compareDocumentPosition(e),
        m =
          f & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          h & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (h =
          a &&
          s &&
          f & Node.DOCUMENT_POSITION_FOLLOWING &&
          h & Node.DOCUMENT_POSITION_PRECEDING),
        (t =
          (a && t === e) || (s && r === e) || m || h
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!a && t === e) || (!s && r === e)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : f),
        t & Node.DOCUMENT_POSITION_DISCONNECTED ||
        t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        Qv(t, this._fragmentFiber, n[0], n[n.length - 1], e)
          ? t
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    }));
  function Qv(e, t, n, a, r) {
    var s = ya(r);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if ((n = !!s))
        e: {
          for (; s !== null;) {
            if (s.tag === 7 && (s === t || s.alternate === t)) {
              n = !0;
              break e;
            }
            s = s.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (s === null)
        return (
          (s = r.ownerDocument),
          r === s || r === s.documentElement || r === s.body
        );
      e: {
        for (s = t, t = D(t); s !== null;) {
          if (!(
            (s.tag !== 5 && s.tag !== 3 && s.tag !== 27) ||
            (s !== t && s.alternate !== t)
          )) {
            s = !0;
            break e;
          }
          s = s.return;
        }
        s = !1;
      }
      return s;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING
      ? ((t = !!s) &&
          !(t = s === n) &&
          ((t = qe(n, s, xe)),
          t === null
            ? (t = !1)
            : (S(t, !0, j, s, n), (s = ge), (ge = null), (t = s !== null))),
        t)
      : e & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((t = !!s) &&
            !(t = s === a) &&
            ((t = qe(a, s, xe)),
            t === null
              ? (t = !1)
              : (S(t, !0, B, s, a),
                (s = ge),
                (ne = ge = null),
                (t = s !== null))),
          t)
        : !1;
  }
  function hp(e, t) {
    var n = e.ownerDocument.createRange();
    (n.selectNodeContents(e),
      (e = n.getBoundingClientRect()),
      window.scrollTo(
        window.scrollX + e.left,
        t
          ? window.scrollY + e.top
          : window.scrollY + e.bottom - window.innerHeight
      ));
  }
  zt.prototype.scrollIntoView = function (e) {
    if (typeof e == "object") throw Error(o(566));
    var t = [];
    S(this._fragmentFiber.child, !1, dc, t, void 0, void 0);
    var n = e !== !1;
    if (t.length === 0) {
      var a = X(this._fragmentFiber);
      if (
        ((a = n ? a[1] || a[0] || D(this._fragmentFiber) : a[0] || a[1]),
        a === null)
      )
        return;
      if (a.tag === 6) {
        ((e = F(a)), hp(e, n));
        return;
      }
      if (((a = F(a)), a.nodeType !== 9)) {
        if (a.nodeType === 11) {
          ((n = "host" in a ? a.host : null),
            n !== null && n.scrollIntoView(e));
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length);) {
      var r = t[a];
      (r.tag === 6 ? ((r = F(r)), hp(r, n)) : F(r).scrollIntoView(e),
        (a += n ? -1 : 1));
    }
  };
  function kv(e, t) {
    return ((e = F(e)), mp(e, t), !1);
  }
  function mp(e, t) {
    (e.reactFragments == null && (e.reactFragments = new Set()),
      e.reactFragments.add(t));
  }
  function pp(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var r = n[a];
        e.addEventListener(
          r.type,
          r.attachedListener,
          xi(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 &&
      ((n = t._observers),
      n !== null &&
        n.forEach(function (s) {
          for (var f = 0, h = 0; h < Pt.length; h++) {
            var m = Pt[h];
            (m.fragmentInstance !== t ||
              m.observer !== s ||
              m.instance !== e) &&
              (Pt[f++] = m);
          }
          ((Pt.length = f), s.observe(e));
        }),
      mp(e, t));
  }
  function Xv(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var r = n[a];
        e.removeEventListener(
          r.type,
          r.attachedListener,
          xi(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 &&
      ((n = t._observers),
      n !== null &&
        n.forEach(function (s) {
          typeof s.rootMargin == "string" ? Gv(t, s, e) : s.unobserve(e);
        }),
      e.reactFragments != null && e.reactFragments.delete(t));
  }
  function mc(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
      var n = t;
      switch (((t = t.nextSibling), n.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (mc(n), sr(n));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function Zv(e, t, n, a) {
    for (; e.nodeType === 1;) {
      var r = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
      } else if (a) {
        if (!e[ki])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (
                ((s = e.getAttribute("rel")),
                s === "stylesheet" && e.hasAttribute("data-precedence"))
              )
                break;
              if (
                s !== r.rel ||
                e.getAttribute("href") !==
                  (r.href == null || r.href === "" ? null : r.href) ||
                e.getAttribute("crossorigin") !==
                  (r.crossOrigin == null ? null : r.crossOrigin) ||
                e.getAttribute("title") !== (r.title == null ? null : r.title)
              )
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (
                ((s = e.getAttribute("src")),
                (s !== (r.src == null ? null : r.src) ||
                  e.getAttribute("type") !== (r.type == null ? null : r.type) ||
                  e.getAttribute("crossorigin") !==
                    (r.crossOrigin == null ? null : r.crossOrigin)) &&
                  s &&
                  e.hasAttribute("async") &&
                  !e.hasAttribute("itemprop"))
              )
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var s = r.name == null ? null : "" + r.name;
        if (r.type === "hidden" && e.getAttribute("name") === s) return e;
      } else return e;
      if (((e = Qt(e.nextSibling)), e === null)) break;
    }
    return null;
  }
  function Kv(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !n) ||
        ((e = Qt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function yp(e, t) {
    for (; e.nodeType !== 8;)
      if (
        ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") &&
          !t) ||
        ((e = Qt(e.nextSibling)), e === null)
      )
        return null;
    return e;
  }
  function pc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function yc(e) {
    return (
      e.data === "$!" ||
      (e.data === "$?" && e.ownerDocument.readyState !== "loading")
    );
  }
  function Jv(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading") t();
    else {
      var a = function () {
        (t(), n.removeEventListener("DOMContentLoaded", a));
      };
      (n.addEventListener("DOMContentLoaded", a), (e._reactRetry = a));
    }
  }
  function Qt(e) {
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
  var gc = null;
  function gp(e) {
    e = e.nextSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0) return Qt(e.nextSibling);
          t--;
        } else
          (n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&") ||
            t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function vp(e) {
    e = e.previousSibling;
    for (var t = 0; e;) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (t === 0) return e;
          t--;
        } else (n !== "/$" && n !== "/&") || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Fv(e, t) {
    function n() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      (e.ownerDocument.addEventListener("focus", n, !0),
        (e.focus || HTMLElement.prototype.focus).call(e, t));
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return a;
  }
  function $v(e) {
    ip(function () {
      ip(function (t) {
        return e(t);
      });
    });
  }
  function Ep(e, t, n) {
    switch (((t = Cl(n)), e)) {
      case "html":
        if (((e = t.documentElement), !e)) throw Error(o(452));
        return e;
      case "head":
        if (((e = t.head), !e)) throw Error(o(453));
        return e;
      case "body":
        if (((e = t.body), !e)) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function bp(e, t, n) {
    for (var a in n) {
      var r = n[a];
      n.hasOwnProperty(a) && r != null && _e(e, t, a, null, Nv, r);
    }
    (n.dangerouslySetInnerHTML != null && (e.textContent = ""),
      e.onclick === ln && (e.onclick = null),
      sr(e));
  }
  function vc(e) {
    for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
    sr(e);
  }
  var kt = new Map(),
    Sp = new Set();
  function Rl(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ln = ee.d;
  ee.d = { f: Pv, r: Wv, D: eE, C: tE, L: nE, m: aE, X: lE, S: iE, M: rE };
  function Pv() {
    var e = Ln.f(),
      t = fu();
    return e || t;
  }
  function Wv(e) {
    var t = Ka(e);
    t !== null && t.tag === 5 && t.type === "form" ? Oh(t) : Ln.r(e);
  }
  var Di = typeof document > "u" ? null : document;
  function Tp(e, t, n) {
    var a = Di;
    if (a && typeof t == "string" && t) {
      var r = Ht(t);
      ((r = 'link[rel="' + e + '"][href="' + r + '"]'),
        typeof n == "string" && (r += '[crossorigin="' + n + '"]'),
        Sp.has(r) ||
          (Sp.add(r),
          (e = { rel: e, crossOrigin: n, href: t }),
          a.querySelector(r) === null &&
            ((t = a.createElement("link")),
            ut(t, "link", e),
            Fe(t),
            a.head.appendChild(t))));
    }
  }
  function eE(e) {
    (Ln.D(e), Tp("dns-prefetch", e, null));
  }
  function tE(e, t) {
    (Ln.C(e, t), Tp("preconnect", e, t));
  }
  function nE(e, t, n) {
    Ln.L(e, t, n);
    var a = Di;
    if (a && e && t) {
      var r = 'link[rel="preload"][as="' + Ht(t) + '"]';
      t === "image" && n && n.imageSrcSet
        ? ((r += '[imagesrcset="' + Ht(n.imageSrcSet) + '"]'),
          typeof n.imageSizes == "string" &&
            (r += '[imagesizes="' + Ht(n.imageSizes) + '"]'))
        : (r += '[href="' + Ht(e) + '"]');
      var s = r;
      switch (t) {
        case "style":
          s = wi(e);
          break;
        case "script":
          s = Mi(e);
      }
      if (!(
        kt.has(s) ||
        ((e = le(
          {
            rel: "preload",
            href: t === "image" && n && n.imageSrcSet ? void 0 : e,
            as: t
          },
          n
        )),
        kt.set(s, e),
        a.querySelector(r) !== null ||
          (t === "style" && a.querySelector(xl(s))) ||
          (t === "script" && a.querySelector(Dl(s))))
      )) {
        var f = a.createElement("link");
        (ut(f, "link", e),
          t === "style" &&
            ((f[ur] = !0),
            (f.onload = f.onerror =
              function () {
                Lf(f);
              })),
          Fe(f),
          a.head.appendChild(f));
      }
    }
  }
  function aE(e, t) {
    Ln.m(e, t);
    var n = Di;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script",
        r =
          'link[rel="modulepreload"][as="' + Ht(a) + '"][href="' + Ht(e) + '"]',
        s = r;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = Mi(e);
      }
      if (
        !kt.has(s) &&
        ((e = le({ rel: "modulepreload", href: e }, t)),
        kt.set(s, e),
        n.querySelector(r) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Dl(s))) return;
        }
        ((a = n.createElement("link")),
          ut(a, "link", e),
          Fe(a),
          n.head.appendChild(a));
      }
    }
  }
  function iE(e, t, n) {
    Ln.S(e, t, n);
    var a = Di;
    if (a && e) {
      var r = Ja(a).hoistableStyles,
        s = wi(e);
      t = t || "default";
      var f = r.get(s);
      if (!f) {
        var h = { loading: 0, preload: null };
        if ((f = a.querySelector(xl(s)))) h.loading = 5;
        else {
          ((e = le({ rel: "stylesheet", href: e, "data-precedence": t }, n)),
            (n = kt.get(s)) && Ec(e, n));
          var m = (f = a.createElement("link"));
          (Fe(m),
            ut(m, "link", e),
            (m._p = new Promise(function (b, _) {
              ((m.onload = b), (m.onerror = _));
            })),
            m.addEventListener("load", function () {
              h.loading |= 1;
            }),
            m.addEventListener("error", function () {
              h.loading |= 2;
            }),
            (h.loading |= 4),
            vu(f, t, a));
        }
        ((f = { type: "stylesheet", instance: f, count: 1, state: h }),
          r.set(s, f));
      }
    }
  }
  function lE(e, t) {
    Ln.X(e, t);
    var n = Di;
    if (n && e) {
      var a = Ja(n).hoistableScripts,
        r = Mi(e),
        s = a.get(r);
      s ||
        ((s = n.querySelector(Dl(r))),
        s ||
          ((e = le({ src: e, async: !0 }, t)),
          (t = kt.get(r)) && bc(e, t),
          (s = n.createElement("script")),
          Fe(s),
          ut(s, "link", e),
          n.head.appendChild(s)),
        (s = { type: "script", instance: s, count: 1, state: null }),
        a.set(r, s));
    }
  }
  function rE(e, t) {
    Ln.M(e, t);
    var n = Di;
    if (n && e) {
      var a = Ja(n).hoistableScripts,
        r = Mi(e),
        s = a.get(r);
      s ||
        ((s = n.querySelector(Dl(r))),
        s ||
          ((e = le({ src: e, async: !0, type: "module" }, t)),
          (t = kt.get(r)) && bc(e, t),
          (s = n.createElement("script")),
          Fe(s),
          ut(s, "link", e),
          n.head.appendChild(s)),
        (s = { type: "script", instance: s, count: 1, state: null }),
        a.set(r, s));
    }
  }
  function Op(e, t, n, a) {
    var r = (r = Bn.current) ? Rl(r) : null;
    if (!r) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string"
          ? ((n = wi(n.href)),
            (t = Ja(r).hoistableStyles),
            (a = t.get(n)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              t.set(n, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          n.rel === "stylesheet" &&
          typeof n.href == "string" &&
          typeof n.precedence == "string"
        ) {
          e = wi(n.href);
          var s = Ja(r).hoistableStyles,
            f = s.get(e);
          if (
            (f ||
              ((r = r.ownerDocument || r),
              (f = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null }
              }),
              s.set(e, f),
              (s = r.querySelector(xl(e)))
                ? s._p || ((f.instance = s), (f.state.loading = 5))
                : ((s = kt.get(e)),
                  s ||
                    ((s = {
                      rel: "preload",
                      as: "style",
                      href: n.href,
                      crossOrigin: n.crossOrigin,
                      integrity: n.integrity,
                      media: n.media,
                      hrefLang: n.hrefLang,
                      referrerPolicy: n.referrerPolicy
                    }),
                    kt.set(e, s)),
                  uE(r, e, s, f.state))),
            t && a === null)
          )
            throw Error(o(528, ""));
          return f;
        }
        if (t && a !== null) throw Error(o(529, ""));
        return null;
      case "script":
        return (
          (t = n.async),
          (n = n.src),
          typeof n == "string" &&
          t &&
          typeof t != "function" &&
          typeof t != "symbol"
            ? ((n = Mi(n)),
              (t = Ja(r).hoistableScripts),
              (a = t.get(n)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null
                }),
                t.set(n, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(o(444, e));
    }
  }
  function wi(e) {
    return 'href="' + Ht(e) + '"';
  }
  function xl(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Ap(e) {
    return le({}, e, { "data-precedence": e.precedence, precedence: null });
  }
  function uE(e, t, n, a) {
    if ((t = e.querySelector('link[rel="preload"][as="style"][' + t + "]"))) {
      if (t[ur] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      ((t = e.createElement("link")),
        (t[ur] = !0),
        (t.onload = t.onerror = Lf.bind(null, t)),
        ut(t, "link", n),
        Fe(t),
        e.head.appendChild(t));
    ((a.preload = t),
      t.addEventListener("load", function () {
        return (a.loading |= 1);
      }),
      t.addEventListener("error", function () {
        return (a.loading |= 2);
      }));
  }
  function Mi(e) {
    return '[src="' + Ht(e) + '"]';
  }
  function Dl(e) {
    return "script[async]" + e;
  }
  function _p(e, t, n) {
    if ((t.count++, t.instance === null))
      switch (t.type) {
        case "style":
          var a = e.querySelector('style[data-href~="' + Ht(n.href) + '"]');
          if (a) return ((t.instance = a), Fe(a), a);
          var r = le({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return (
            (a = (e.ownerDocument || e).createElement("style")),
            Fe(a),
            ut(a, "style", r),
            vu(a, n.precedence, e),
            (t.instance = a)
          );
        case "stylesheet":
          r = wi(n.href);
          var s = e.querySelector(xl(r));
          if (s) return ((t.state.loading |= 4), (t.instance = s), Fe(s), s);
          ((a = Ap(n)),
            (r = kt.get(r)) && Ec(a, r),
            (s = (e.ownerDocument || e).createElement("link")),
            Fe(s));
          var f = s;
          return (
            (f._p = new Promise(function (h, m) {
              ((f.onload = h), (f.onerror = m));
            })),
            ut(s, "link", a),
            (t.state.loading |= 4),
            vu(s, n.precedence, e),
            (t.instance = s)
          );
        case "script":
          return (
            (s = Mi(n.src)),
            (r = e.querySelector(Dl(s)))
              ? ((t.instance = r), Fe(r), r)
              : ((a = n),
                (r = kt.get(s)) && ((a = le({}, n)), bc(a, r)),
                (e = e.ownerDocument || e),
                (r = e.createElement("script")),
                Fe(r),
                ut(r, "link", a),
                e.head.appendChild(r),
                (t.instance = r))
          );
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" &&
        (t.state.loading & 4) === 0 &&
        ((a = t.instance), (t.state.loading |= 4), vu(a, n.precedence, e));
    return t.instance;
  }
  function vu(e, t, n) {
    for (
      var a = n.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]'
        ),
        r = a.length ? a[a.length - 1] : null,
        s = r,
        f = 0;
      f < a.length;
      f++
    ) {
      var h = a[f];
      if (h.dataset.precedence === t) s = h;
      else if (s !== r) break;
    }
    s
      ? s.parentNode.insertBefore(e, s.nextSibling)
      : ((t = n.nodeType === 9 ? n.head : n), t.insertBefore(e, t.firstChild));
  }
  function Ec(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.title == null && (e.title = t.title));
  }
  function bc(e, t) {
    (e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
      e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
      e.integrity == null && (e.integrity = t.integrity));
  }
  var Eu = null;
  function Np(e, t, n) {
    if (Eu === null) {
      var a = new Map(),
        r = (Eu = new Map());
      r.set(n, a);
    } else ((r = Eu), (a = r.get(n)), a || ((a = new Map()), r.set(n, a)));
    if (a.has(e)) return a;
    for (
      a.set(e, null), n = n.getElementsByTagName(e), r = 0;
      r < n.length;
      r++
    ) {
      var s = n[r];
      if (
        !(
          s[ki] ||
          s[nt] ||
          (e === "link" && s.getAttribute("rel") === "stylesheet")
        ) &&
        s.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var f = s.getAttribute(t) || "";
        f = e + f;
        var h = a.get(f);
        h ? h.push(s) : a.set(f, [s]);
      }
    }
    return a;
  }
  function Sc(e, t, n) {
    ((e = e.ownerDocument || e),
      e.head.insertBefore(
        n,
        t === "title" ? e.querySelector("head > title") : null
      ));
  }
  function sE(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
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
  function Cp(e, t) {
    return (
      e === "img" &&
      t.src != null &&
      t.src !== "" &&
      t.onLoad == null &&
      t.loading !== "lazy"
    );
  }
  function Rp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function xp(e) {
    return (
      (e.width || 100) *
      (e.height || 100) *
      (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
      0.25
    );
  }
  function Dp(e, t) {
    typeof t.decode == "function" &&
      (e.imgCount++,
      t.complete || ((e.imgBytes += xp(t)), e.suspenseyImages.push(t)),
      (e = fE.bind(e)),
      t.decode().then(e, e));
  }
  function oE(e, t, n, a) {
    if (
      n.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (n.state.loading & 4) === 0
    ) {
      if (n.instance === null) {
        var r = wi(a.href),
          s = t.querySelector(xl(r));
        if (s) {
          ((t = s._p),
            t !== null &&
              typeof t == "object" &&
              typeof t.then == "function" &&
              (e.count++, (e = wl.bind(e)), t.then(e, e)),
            (n.state.loading |= 4),
            (n.instance = s),
            Fe(s));
          return;
        }
        ((s = t.ownerDocument || t),
          (a = Ap(a)),
          (r = kt.get(r)) && Ec(a, r),
          (s = s.createElement("link")),
          Fe(s));
        var f = s;
        ((f._p = new Promise(function (h, m) {
          ((f.onload = h), (f.onerror = m));
        })),
          ut(s, "link", a),
          (n.instance = s));
      }
      (e.stylesheets === null && (e.stylesheets = new Map()),
        e.stylesheets.set(n, t),
        (t = n.state.preload) &&
          (n.state.loading & 3) === 0 &&
          (e.count++,
          (n = wl.bind(e)),
          t.addEventListener("load", n),
          t.addEventListener("error", n)));
    }
  }
  var bu = 0;
  function cE(e, t) {
    return (
      e.stylesheets && e.count === 0 && Tu(e, e.stylesheets),
      0 < e.count || 0 < e.imgCount
        ? function (n) {
            var a = setTimeout(function () {
              if ((e.stylesheets && Tu(e, e.stylesheets), e.unsuspend)) {
                var s = e.unsuspend;
                ((e.unsuspend = null), s());
              }
            }, 6e4 + t);
            0 < e.imgBytes && bu === 0 && (bu = 62500 * Rv());
            var r = setTimeout(
              function () {
                if (
                  ((e.waitingForImages = !1),
                  e.count === 0 &&
                    (e.stylesheets && Tu(e, e.stylesheets), e.unsuspend))
                ) {
                  var s = e.unsuspend;
                  ((e.unsuspend = null), s());
                }
              },
              (e.imgBytes > bu ? 50 : 800) + t
            );
            return (
              (e.unsuspend = n),
              function () {
                ((e.unsuspend = null), clearTimeout(a), clearTimeout(r));
              }
            );
          }
        : null
    );
  }
  function wp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Tu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        ((e.unsuspend = null), t());
      }
    }
  }
  function wl() {
    (this.count--, wp(this));
  }
  function fE() {
    (this.imgCount--, wp(this));
  }
  var Su = null;
  function Tu(e, t) {
    ((e.stylesheets = null),
      e.unsuspend !== null &&
        (e.count++,
        (Su = new Map()),
        t.forEach(dE, e),
        (Su = null),
        wl.call(e)));
  }
  function dE(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Su.get(e);
      if (n) var a = n.get(null);
      else {
        ((n = new Map()), Su.set(e, n));
        for (
          var r = e.querySelectorAll(
              "link[data-precedence],style[data-precedence]"
            ),
            s = 0;
          s < r.length;
          s++
        ) {
          var f = r[s];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") &&
            (n.set(f.dataset.precedence, f), (a = f));
        }
        a && n.set(null, a);
      }
      ((r = t.instance),
        (f = r.getAttribute("data-precedence")),
        (s = n.get(f) || a),
        s === a && n.set(null, r),
        n.set(f, r),
        this.count++,
        (a = wl.bind(this)),
        r.addEventListener("load", a),
        r.addEventListener("error", a),
        s
          ? s.parentNode.insertBefore(r, s.nextSibling)
          : ((e = e.nodeType === 9 ? e.head : e),
            e.insertBefore(r, e.firstChild)),
        (t.state.loading |= 4));
    }
  }
  var zi = {
    $$typeof: Je,
    Provider: null,
    Consumer: null,
    _currentValue: bn,
    _currentValue2: bn,
    _threadCount: 0
  };
  function hE(e, t, n, a, r, s, f, h, m) {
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
      (this.expirationTimes = es(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = es(0)),
      (this.hiddenUpdates = es(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = r),
      (this.onCaughtError = s),
      (this.onRecoverableError = f),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = m),
      (this.transitionTypes = null),
      (this.incompleteTransitions = new Map()));
  }
  function Mp(e, t, n, a, r, s, f, h, m, b, _, x) {
    return (
      (e = new hE(e, t, n, f, m, b, _, x, h)),
      (t = 1),
      s === !0 && (t |= 24),
      (s = gt(3, null, null, t)),
      (e.current = s),
      (s.stateNode = e),
      (t = Ls()),
      t.refCount++,
      (e.pooledCache = t),
      t.refCount++,
      (s.memoizedState = { element: a, isDehydrated: n, cache: t }),
      qs(s),
      e
    );
  }
  function zp(e) {
    return e ? ((e = li), e) : li;
  }
  function Up(e, t, n, a, r, s) {
    ((r = zp(r)),
      a.context === null ? (a.context = r) : (a.pendingContext = r),
      (a = Jn(t)),
      (a.payload = { element: n }),
      (s = s === void 0 ? null : s),
      s !== null && (a.callback = s),
      (n = Fn(e, a, t)),
      n !== null && (St(n, e, t), sl(n, e, t)));
  }
  function Lp(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Tc(e, t) {
    (Lp(e, t), (e = e.alternate) && Lp(e, t));
  }
  function jp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ba(e, 67108864);
      (t !== null && St(t, e, 67108864), Tc(e, 67108864));
    }
  }
  function Hp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Mt();
      t = ts(t);
      var n = ba(e, t);
      (n !== null && St(n, e, t), Tc(e, t));
    }
  }
  var Ui = !0;
  function mE(e, t, n, a) {
    var r = Y.T;
    Y.T = null;
    var s = ee.p;
    try {
      ((ee.p = 2), Oc(e, t, n, a));
    } finally {
      ((ee.p = s), (Y.T = r));
    }
  }
  function pE(e, t, n, a) {
    var r = Y.T;
    Y.T = null;
    var s = ee.p;
    try {
      ((ee.p = 8), Oc(e, t, n, a));
    } finally {
      ((ee.p = s), (Y.T = r));
    }
  }
  function Oc(e, t, n, a) {
    if (Ui) {
      var r = Ac(a);
      if (r === null) (ic(e, t, a, Ou, n), qp(e, a));
      else if (gE(r, e, t, n, a)) a.stopPropagation();
      else if ((qp(e, a), t & 4 && -1 < yE.indexOf(e))) {
        for (; r !== null;) {
          var s = Ka(r);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (((s = s.stateNode), s.current.memoizedState.isDehydrated)) {
                  var f = pa(s.pendingLanes);
                  if (f !== 0) {
                    var h = s;
                    for (h.pendingLanes |= 2, h.entangledLanes |= 2; f;) {
                      var m = 1 << (31 - _t(f));
                      ((h.entanglements[1] |= m), (f &= ~m));
                    }
                    (pn(s), (be & 6) === 0 && ((su = Ot() + 500), Al(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((h = ba(s, 2)), h !== null && St(h, s, 2), fu(), Tc(s, 2));
            }
          if (((s = Ac(a)), s === null && ic(e, t, a, Ou, n), s === r)) break;
          r = s;
        }
        r !== null && a.stopPropagation();
      } else ic(e, t, a, null, n);
    }
  }
  function Ac(e) {
    return ((e = ss(e)), _c(e));
  }
  var Ou = null;
  function _c(e) {
    if (((Ou = null), (e = ya(e)), e !== null)) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (((e = p(t)), e !== null)) return e;
          e = null;
        } else if (n === 31) {
          if (((e = O(t)), e !== null)) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ((Ou = e), null);
  }
  function Bp(e) {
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
      case "fullscreenerror":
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Rg()) {
          case Of:
            return 2;
          case Af:
            return 8;
          case nr:
          case xg:
            return 32;
          case _f:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Nc = !1,
    sa = null,
    oa = null,
    ca = null,
    Ml = new Map(),
    zl = new Map(),
    fa = [],
    yE =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " "
      );
  function qp(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        sa = null;
        break;
      case "dragenter":
      case "dragleave":
        oa = null;
        break;
      case "mouseover":
      case "mouseout":
        ca = null;
        break;
      case "pointerover":
      case "pointerout":
        Ml.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        zl.delete(t.pointerId);
    }
  }
  function Ul(e, t, n, a, r, s) {
    return e === null || e.nativeEvent !== s
      ? ((e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: a,
          nativeEvent: s,
          targetContainers: [r]
        }),
        t !== null && ((t = Ka(t)), t !== null && jp(t)),
        e)
      : ((e.eventSystemFlags |= a),
        (t = e.targetContainers),
        r !== null && t.indexOf(r) === -1 && t.push(r),
        e);
  }
  function gE(e, t, n, a, r) {
    switch (t) {
      case "focusin":
        return ((sa = Ul(sa, e, t, n, a, r)), !0);
      case "dragenter":
        return ((oa = Ul(oa, e, t, n, a, r)), !0);
      case "mouseover":
        return ((ca = Ul(ca, e, t, n, a, r)), !0);
      case "pointerover":
        var s = r.pointerId;
        return (Ml.set(s, Ul(Ml.get(s) || null, e, t, n, a, r)), !0);
      case "gotpointercapture":
        return (
          (s = r.pointerId),
          zl.set(s, Ul(zl.get(s) || null, e, t, n, a, r)),
          !0
        );
    }
    return !1;
  }
  function Ip(e) {
    var t = ya(e.target);
    if (t !== null) {
      var n = d(t);
      if (n !== null) {
        if (((t = n.tag), t === 13)) {
          if (((t = p(n)), t !== null)) {
            ((e.blockedOn = t),
              Mf(e.priority, function () {
                Hp(n);
              }));
            return;
          }
        } else if (t === 31) {
          if (((t = O(n)), t !== null)) {
            ((e.blockedOn = t),
              Mf(e.priority, function () {
                Hp(n);
              }));
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Au(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length;) {
      var n = Ac(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(n.type, n);
        ((us = a), n.target.dispatchEvent(a), (us = null));
      } else return ((t = Ka(n)), t !== null && jp(t), (e.blockedOn = n), !1);
      t.shift();
    }
    return !0;
  }
  function Vp(e, t, n) {
    Au(e) && n.delete(t);
  }
  function vE() {
    ((Nc = !1),
      sa !== null && Au(sa) && (sa = null),
      oa !== null && Au(oa) && (oa = null),
      ca !== null && Au(ca) && (ca = null),
      Ml.forEach(Vp),
      zl.forEach(Vp));
  }
  function _u(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      Nc ||
        ((Nc = !0),
        l.unstable_scheduleCallback(l.unstable_NormalPriority, vE)));
  }
  var Nu = null;
  function Gp(e) {
    Nu !== e &&
      ((Nu = e),
      l.unstable_scheduleCallback(l.unstable_NormalPriority, function () {
        Nu === e && (Nu = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t],
            a = e[t + 1],
            r = e[t + 2];
          if (typeof a != "function") {
            if (_c(a || n) === null) continue;
            break;
          }
          var s = Ka(n);
          s !== null &&
            (e.splice(t, 3),
            (t -= 3),
            ro(s, { pending: !0, data: r, method: n.method, action: a }, a, r));
        }
      }));
  }
  function Li(e) {
    function t(m) {
      return _u(m, e);
    }
    (sa !== null && _u(sa, e),
      oa !== null && _u(oa, e),
      ca !== null && _u(ca, e),
      Ml.forEach(t),
      zl.forEach(t));
    for (var n = 0; n < fa.length; n++) {
      var a = fa[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < fa.length && ((n = fa[0]), n.blockedOn === null);)
      (Ip(n), n.blockedOn === null && fa.shift());
    if (((n = (e.ownerDocument || e).$$reactFormReplay), n != null))
      for (a = 0; a < n.length; a += 3) {
        var r = n[a],
          s = n[a + 1],
          f = r[yt] || null;
        if (typeof s == "function") f || Gp(n);
        else if (f) {
          var h = null;
          if (s && s.hasAttribute("formAction")) {
            if (((r = s), (f = s[yt] || null))) h = f.formAction;
            else if (_c(r) !== null) continue;
          } else h = f.action;
          (typeof h == "function" ? (n[a + 1] = h) : (n.splice(a, 3), (a -= 3)),
            Gp(n));
        }
      }
  }
  function Yp() {
    function e(s) {
      s.canIntercept &&
        s.info === "react-transition" &&
        s.intercept({
          handler: function () {
            return new Promise(function (f) {
              return (r = f);
            });
          },
          focusReset: "manual",
          scroll: "manual"
        });
    }
    function t() {
      (r !== null && (r(), (r = null)), a || setTimeout(n, 20));
    }
    function n() {
      if (!a && !navigation.transition) {
        var s = navigation.currentEntry;
        s &&
          s.url != null &&
          navigation.navigate(s.url, {
            state: s.getState(),
            info: "react-transition",
            history: "replace"
          });
      }
    }
    if (typeof navigation == "object") {
      var a = !1,
        r = null;
      return (
        navigation.addEventListener("navigate", e),
        navigation.addEventListener("navigatesuccess", t),
        navigation.addEventListener("navigateerror", t),
        setTimeout(n, 100),
        function () {
          ((a = !0),
            navigation.removeEventListener("navigate", e),
            navigation.removeEventListener("navigatesuccess", t),
            navigation.removeEventListener("navigateerror", t),
            r !== null && (r(), (r = null)));
        }
      );
    }
  }
  function Cc(e) {
    this._internalRoot = e;
  }
  ((Cu.prototype.render = Cc.prototype.render =
    function (e) {
      var t = this._internalRoot;
      if (t === null) throw Error(o(409));
      var n = t.current,
        a = Mt();
      Up(n, a, e, t, null, null);
    }),
    (Cu.prototype.unmount = Cc.prototype.unmount =
      function () {
        var e = this._internalRoot;
        if (e !== null) {
          this._internalRoot = null;
          var t = e.containerInfo;
          (Up(e.current, 2, null, e, null, null), fu(), (t[Za] = null));
        }
      }));
  function Cu(e) {
    this._internalRoot = e;
  }
  Cu.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = wf();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < fa.length && t !== 0 && t < fa[n].priority; n++);
      (fa.splice(n, 0, e), n === 0 && Ip(e));
    }
  };
  var Qp = i.version;
  if (Qp !== "19.3.1") throw Error(o(527, Qp, "19.3.1"));
  ee.findDOMNode = function (e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(o(188))
        : ((e = Object.keys(e).join(",")), Error(o(268, e)));
    return (
      (e = M(t)),
      (e = e !== null ? C(e) : null),
      (e = e === null ? null : e.stateNode),
      e
    );
  };
  var EE = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Y,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ru = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ru.isDisabled && Ru.supportsFiber)
      try {
        ((Gi = Ru.inject(EE)), (At = Ru));
      } catch {}
  }
  return (
    (jl.createRoot = function (e, t) {
      if (!c(e)) throw Error(o(299));
      var n = !1,
        a = "",
        r = zh,
        s = Uh,
        f = Lh;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (n = !0),
          t.identifierPrefix !== void 0 && (a = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (r = t.onUncaughtError),
          t.onCaughtError !== void 0 && (s = t.onCaughtError),
          t.onRecoverableError !== void 0 && (f = t.onRecoverableError)),
        (t = Mp(e, 1, !1, null, null, n, a, null, r, s, f, Yp)),
        (e[Za] = t.current),
        ac(e),
        new Cc(t)
      );
    }),
    (jl.hydrateRoot = function (e, t, n) {
      if (!c(e)) throw Error(o(299));
      var a = !1,
        r = "",
        s = zh,
        f = Uh,
        h = Lh,
        m = null;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (a = !0),
          n.identifierPrefix !== void 0 && (r = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (s = n.onUncaughtError),
          n.onCaughtError !== void 0 && (f = n.onCaughtError),
          n.onRecoverableError !== void 0 && (h = n.onRecoverableError),
          n.formState !== void 0 && (m = n.formState)),
        (t = Mp(e, 1, !0, t, n ?? null, a, r, m, s, f, h, Yp)),
        (t.context = zp(null)),
        (n = t.current),
        (a = Mt()),
        (a = ts(a)),
        (r = Jn(a)),
        (r.callback = null),
        Fn(n, r, a),
        (n = a),
        (t.current.lanes = n),
        Qi(t, n),
        pn(t),
        (e[Za] = t.current),
        ac(e),
        new Cu(t)
      );
    }),
    (jl.version = "19.3.1"),
    jl
  );
}
var ey;
function xE() {
  if (ey) return Dc.exports;
  ey = 1;
  function l() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return (l(), (Dc.exports = RE()), Dc.exports);
}
var DE = xE();
function My(l) {
  return typeof l == "object" && l !== null && !Array.isArray(l);
}
function lf(l) {
  return typeof l.id == "number" && Number.isInteger(l.id) && l.id >= 0;
}
function Gu(l) {
  return My(l) && l.jsonrpc === "2.0";
}
function wE(l) {
  if (!Gu(l)) return !1;
  const i = l;
  return lf(i) && typeof i.method == "string";
}
function ME(l) {
  if (!Gu(l)) return !1;
  const i = l;
  return !("id" in i) && typeof i.method == "string";
}
function zE(l) {
  if (!Gu(l)) return !1;
  const i = l;
  return lf(i) && "result" in i && !("error" in i) && !("method" in i);
}
function zy(l) {
  if (!Gu(l)) return !1;
  const i = l;
  if (!lf(i) || "result" in i || "method" in i) return !1;
  const u = i.error;
  return My(u) && typeof u.code == "number";
}
function UE(l) {
  return zE(l) || zy(l);
}
let LE = class {
  nextRequestId = 1;
  pending = new Map();
  notificationHandlers = new Map();
  transport;
  constructor(i) {
    ((this.transport = i), this.transport.onMessage(this.onMessage));
  }
  registerNotificationHandler(i, u) {
    (this.notificationHandlers.has(i) ||
      this.notificationHandlers.set(i, new Set()),
      this.notificationHandlers.get(i).add(u));
  }
  onMessage = (i) => {
    if (UE(i)) {
      const u = this.pending.get(i.id);
      if (!u) return;
      (this.pending.delete(i.id),
        this.onInboundMeta(i, i._meta),
        zy(i)
          ? u.reject(new Error(i.error.message || "Request failed"))
          : u.resolve(i.result));
      return;
    }
    if (ME(i)) {
      this.onInboundMeta(i, i._meta);
      const u = this.notificationHandlers.get(i.method);
      if (u) {
        const o = i._meta;
        u.forEach((c) => {
          c(i.params, o);
        });
      }
    }
  };
  request(i, u) {
    const o = this.nextRequestId++,
      c = { jsonrpc: "2.0", id: o, method: i, params: u };
    return (
      this.applyOutboundMeta(c, i),
      new Promise((d, p) => {
        (this.pending.set(o, { resolve: d, reject: p }),
          this.transport.post(c));
      })
    );
  }
  sendNotification(i, u) {
    const o = { jsonrpc: "2.0", method: i, params: u };
    (this.applyOutboundMeta(o, i), this.transport.post(o));
  }
  getOutboundMeta(i) {}
  onInboundMeta(i, u) {}
  applyOutboundMeta(i, u) {
    const o = this.getOutboundMeta(u);
    o !== void 0 && (i._meta = o);
  }
};
function jE() {}
class HE {
  #e;
  #t = new Set();
  #n = !1;
  #r = !1;
  #i = [];
  constructor(i) {
    this.#e = i;
  }
  post(i) {
    if (!this.#r) {
      if (!this.#n) {
        this.#i.push(i);
        return;
      }
      try {
        this.#e.postMessage(i);
      } catch {}
    }
  }
  onMessage(i) {
    if (this.#r) return jE;
    (this.#t.add(i), this.#n || this.#l());
    let u = !1;
    return () => {
      u || ((u = !0), this.#t.delete(i));
    };
  }
  dispose() {
    if (!this.#r) {
      this.#r = !0;
      try {
        this.#e.removeEventListener("message", this.#a);
      } catch {}
      (this.#t.clear(), (this.#i.length = 0));
      try {
        this.#e.close();
      } catch {}
    }
  }
  #l() {
    ((this.#n = !0), this.#e.addEventListener("message", this.#a));
    try {
      this.#e.start();
    } catch {}
    if (this.#i.length > 0) {
      const i = this.#i;
      this.#i = [];
      for (const u of i)
        try {
          this.#e.postMessage(u);
        } catch {}
    }
  }
  #a = (i) => {
    const u = [...this.#t];
    for (const o of u)
      try {
        o(i.data);
      } catch {}
  };
}
const Lu = {
    METHOD_NOT_FOUND: -32601,
    INTERNAL_ERROR: -32603,
    REQUEST_TIMEOUT: -32018,
    BACKPRESSURE: -32019
  },
  BE = new Set([Lu.REQUEST_TIMEOUT, Lu.BACKPRESSURE]);
function qE(l) {
  return !!BE.has(l);
}
function IE(l, i = {}) {
  const u = { retryable: i.retryable ?? qE(l) };
  i.details !== void 0 && (u.details = i.details);
  const o = { code: l };
  return (i.message !== void 0 && (o.message = i.message), (o.data = u), o);
}
const VE = "sf-embedding",
  GE = "sf-embedding.bootstrap",
  YE = "sf-embedding/ready",
  QE = "sf-embedding/shutdown",
  ty = "ui/events/dispatch",
  kE = "ui/events/subscribe",
  XE = "ui/events/unsubscribe",
  ZE = "hostMetaData",
  KE = "ui/notifications/host-initialized",
  JE = "ui/notifications/embedding-initialized",
  FE = "ui/notifications/error",
  $E = "ui/display-modal",
  PE = "ui/navigate-to",
  WE = "ui/notifications/resize",
  eb = "ui/display-toast",
  tb = "ui/subscribe/ui-state",
  nb = "ui/unsubscribe/ui-state",
  ab = "ui/notifications/ui-state-changed";
function ib(l) {
  if (typeof l != "object" || l === null || Array.isArray(l)) return !1;
  const i = l;
  return i.type !== GE ||
    i.protocol !== VE ||
    typeof i.instanceId != "string" ||
    i.instanceId.length === 0 ||
    !Array.isArray(i.allowedOrigins)
    ? !1
    : i.allowedOrigins.every((u) => typeof u == "string");
}
function lb(l) {
  return ib(l.data)
    ? l.source !== l.expectedSource
      ? { ok: !1, reason: "WRONG_SOURCE" }
      : l.allowedOrigins.includes(l.origin)
        ? l.ports.length !== 1
          ? { ok: !1, reason: "WRONG_PORT_COUNT" }
          : l.data.instanceId !== l.expectedInstanceId
            ? { ok: !1, reason: "INSTANCE_ID_MISMATCH" }
            : l.alreadyAccepted
              ? { ok: !1, reason: "DUPLICATE_TRANSFER" }
              : { ok: !0, envelope: l.data, port: l.ports[0] }
        : { ok: !1, reason: "ORIGIN_NOT_ALLOWED" }
    : { ok: !1, reason: "INVALID_SHAPE" };
}
function Uy(l) {
  let i;
  try {
    i = new URLSearchParams(l);
  } catch {
    return null;
  }
  const u = i.get(ZE);
  if (!u) return null;
  let o;
  try {
    o = JSON.parse(u);
  } catch {
    return null;
  }
  if (typeof o != "object" || o === null) return null;
  const c = o,
    d = c.instanceId,
    p = c.hostAppOrigin;
  if (
    typeof d != "string" ||
    d.length === 0 ||
    typeof p != "string" ||
    p.length === 0
  )
    return null;
  try {
    if (new URL(p).origin !== p) return null;
  } catch {
    return null;
  }
  return { instanceId: d, hostAppOrigin: p };
}
const rb = "1.0.0";
class Ly extends Error {
  reason;
  constructor(i) {
    (super(`sf-embedding bootstrap failed: ${i}`),
      (this.reason = i),
      (this.name = "BootstrapFailureError"));
  }
}
function ub() {
  const l = Uy(window.location.search);
  return l
    ? new Promise((i) => {
        let u = null;
        const o = (c) => {
          const d = lb({
            data: c.data,
            source: c.source,
            origin: c.origin,
            ports: c.ports,
            expectedSource: window.parent,
            allowedOrigins: [l.hostAppOrigin],
            expectedInstanceId: l.instanceId,
            alreadyAccepted: u !== null
          });
          if (!d.ok) {
            if (d.reason === "DUPLICATE_TRANSFER") {
              try {
                window.parent.postMessage(
                  { type: QE, reason: "DUPLICATE_PORT_TRANSFER" },
                  l.hostAppOrigin
                );
              } catch {}
              try {
                u?.close();
              } catch {}
              ((u = null),
                console.error(
                  "[sf-embedding]",
                  "DUPLICATE_PORT_TRANSFER: session shut down"
                ),
                window.removeEventListener("message", o));
            }
            return;
          }
          ((u = d.port), i({ port: d.port, hostMetaData: l }));
        };
        window.addEventListener("message", o);
        try {
          window.parent.postMessage(
            { type: YE, instanceId: l.instanceId, protocolVersion: rb },
            l.hostAppOrigin
          );
        } catch {}
      })
    : Promise.reject(new Ly("MISSING_HOST_METADATA"));
}
class sb {
  #e = null;
  #t;
  #n;
  #r;
  #i;
  #l = -1;
  #a = !1;
  #u = !1;
  constructor(i) {
    ((this.#t = i.targetElement || document.body),
      (this.#n = i.onResize),
      (this.#r = i.onReady),
      (this.#i = i.waitForDOMReady ?? !0));
  }
  start() {
    this.#u ||
      (this.#i && document.readyState === "loading"
        ? document.addEventListener("DOMContentLoaded", () => this.#s(), {
            once: !0
          })
        : this.#s());
  }
  stop() {
    (this.#e && (this.#e.disconnect(), (this.#e = null)),
      (this.#u = !1),
      (this.#l = -1),
      (this.#a = !1));
  }
  getLastHeight() {
    return this.#l;
  }
  isObserving() {
    return this.#u;
  }
  #s = () => {
    ((this.#e = new ResizeObserver((i) => {
      this.#f(i);
    })),
      this.#e.observe(this.#t, { box: "border-box" }),
      (this.#u = !0),
      this.#r && this.#r());
  };
  #f = (i) => {
    if (!i || i.length === 0) return;
    const u = i[0],
      o = this.#o(u),
      c = Math.max(0, Math.ceil(Number(o)));
    Number.isFinite(c) &&
      c !== this.#l &&
      ((this.#l = c),
      this.#a ||
        ((this.#a = !0),
        requestAnimationFrame(() => {
          if (((this.#a = !1), !!this.#u))
            try {
              this.#n(this.#l);
            } catch {}
        })));
  };
  #o = (i) =>
    i.borderBoxSize
      ? Array.isArray(i.borderBoxSize)
        ? i.borderBoxSize[0]?.blockSize || 0
        : i.borderBoxSize.blockSize || 0
      : i.contentRect && typeof i.contentRect.height == "number"
        ? i.contentRect.height
        : i.target && typeof i.target.getBoundingClientRect == "function"
          ? i.target.getBoundingClientRect().height
          : 0;
}
function ob(l) {
  return l instanceof Error && typeof l.code == "number";
}
class cb extends LE {
  sharedTransport;
  constructor(i) {
    (super(i), (this.sharedTransport = i));
  }
  send(i, u) {
    return this.request(i, u);
  }
  notify(i, u) {
    this.sendNotification(i, u);
  }
  onNotification(i, u) {
    this.registerNotificationHandler(i, u);
  }
  post(i) {
    this.sharedTransport.post(i);
  }
  subscribe(i) {
    return this.sharedTransport.onMessage(i);
  }
  dispose() {
    const i = this.sharedTransport;
    typeof i.dispose == "function" && i.dispose();
  }
  getOutboundMeta(i) {
    return { traceId: crypto.randomUUID() };
  }
}
class fb {
  client;
  requestHandlers = new Map();
  log;
  unsubscribe = null;
  constructor(i, u = () => {}) {
    ((this.client = i),
      (this.log = u),
      (this.unsubscribe = this.client.subscribe((o) => this.handle(o))));
  }
  onRequest(i, u) {
    return (
      this.requestHandlers.set(i, u),
      () => {
        this.requestHandlers.get(i) === u && this.requestHandlers.delete(i);
      }
    );
  }
  onNotification(i, u) {
    this.client.onNotification(i, u);
  }
  send(i, u) {
    return this.client.send(i, u);
  }
  notify(i, u) {
    this.client.notify(i, u);
  }
  dispose() {
    (this.unsubscribe && (this.unsubscribe(), (this.unsubscribe = null)),
      this.requestHandlers.clear(),
      this.client.dispose());
  }
  handle(i) {
    wE(i) && this.handleRequest(i);
  }
  handleRequest(i) {
    const u = this.requestHandlers.get(i.method);
    if (!u) {
      this.respondError(
        i.id,
        Lu.METHOD_NOT_FOUND,
        `Method not found: ${i.method}`,
        i._meta
      );
      return;
    }
    Promise.resolve()
      .then(() => u(i.params, i._meta))
      .then(
        (o) => this.respondSuccess(i.id, o, i._meta),
        (o) => {
          const c = ob(o) ? o.code : Lu.INTERNAL_ERROR,
            d = o instanceof Error ? o.message : String(o);
          this.respondError(i.id, c, d, i._meta);
        }
      );
  }
  respondSuccess(i, u, o) {
    const c = { jsonrpc: "2.0", id: i, result: u };
    (o && (c._meta = o), this.postSafely(c));
  }
  respondError(i, u, o, c) {
    const d = { jsonrpc: "2.0", id: i, error: IE(u, { message: o }) };
    (c && (d._meta = c), this.postSafely(d));
  }
  postSafely(i) {
    try {
      this.client.post(i);
    } catch (u) {
      this.log("response post threw —", u);
    }
  }
}
const db = { name: "@salesforce/sf-embedding-bridge", version: "2.3.0-rc.3" };
class Vl extends Error {
  reason;
  constructor(i, u) {
    (super(`sf-embedding session bootstrap failed: ${i}`),
      (this.reason = i),
      (this.name = "SessionFailureError"),
      u !== void 0 && (this.cause = u));
  }
}
class hb extends fb {
  hostInitialized;
  resizer = null;
  constructor(i) {
    (super(new cb(i)),
      (this.hostInitialized = new Promise((u) => {
        this.onNotification(KE, (o) => {
          const c = o && typeof o == "object" && !Array.isArray(o) ? o : {};
          u(c);
        });
      })));
  }
  waitForHostInitialized() {
    return this.hostInitialized;
  }
  sendInitializedNotification() {
    const i = { embeddingInfo: db };
    this.notify(JE, i);
  }
  sendUiStateSubscribe() {
    return this.send(tb, {});
  }
  sendUiStateUnsubscribe(i) {
    return this.send(nb, { subscriptionId: i });
  }
  onUiStateChanged(i) {
    this.onNotification(ab, i);
  }
  sendEventDispatch(i, u, o) {
    const c = { eventType: i, detail: u, ...o };
    this.notify(ty, c);
  }
  sendEventSubscribe() {
    return this.send(kE, {});
  }
  sendEventUnsubscribe(i) {
    return this.send(XE, { subscriptionId: i });
  }
  onEventDispatch(i) {
    this.onNotification(ty, i);
  }
  sendResize(i) {
    this.notify(WE, i);
  }
  sendNavigateTo(i) {
    return this.send(PE, i);
  }
  sendDisplayModal(i) {
    return this.send($E, i);
  }
  sendDisplayToast(i) {
    return this.send(eb, i);
  }
  attachResizer(i) {
    (this.resizer && this.resizer !== i && this.resizer.stop(),
      (this.resizer = i));
  }
  send(i, u) {
    return super.send(i, u).catch((o) => {
      throw (this.reportError({ sdkMethod: i, type: "rpc-failed" }), o);
    });
  }
  dispose() {
    (this.resizer?.stop(), (this.resizer = null), bb(), super.dispose());
  }
  reportError(i) {
    if (!(Qc >= pb)) {
      Qc++;
      try {
        this.notify(FE, i);
      } catch {}
    }
  }
}
function mb(l, i) {
  return l
    ? l.aborted
      ? Promise.reject(new Vl("ABORTED"))
      : new Promise((u, o) => {
          l.addEventListener("abort", () => o(new Vl("ABORTED")), {
            once: !0,
            signal: i
          });
        })
    : new Promise(() => {});
}
let Hl = null,
  ju = !1,
  Qc = 0,
  Gl = null,
  Yl = null;
const pb = 50;
function yb(l) {
  if (l) {
    if (l.startsWith("blob:") || l.startsWith("data:"))
      return l.split(":")[0] + ":<sanitized>";
    try {
      return new URL(l).pathname;
    } catch {
      return;
    }
  }
}
function jy(l) {
  const i = {};
  for (const u of Object.keys(l)) l[u] !== void 0 && (i[u] = l[u]);
  return i;
}
function gb(l) {
  return jy({
    sdkMethod: "uncaught",
    type: "javascript-error",
    filename: yb(l.filename)
  });
}
function vb(l) {
  return jy({ sdkMethod: "uncaught", type: "unhandled-rejection" });
}
function Eb(l) {
  ju ||
    ((ju = !0),
    (Gl = (i) => l.reportError(gb(i))),
    (Yl = (i) => l.reportError(vb())),
    window.addEventListener("error", Gl),
    window.addEventListener("unhandledrejection", Yl));
}
function bb() {
  ju &&
    (Gl && (window.removeEventListener("error", Gl), (Gl = null)),
    Yl && (window.removeEventListener("unhandledrejection", Yl), (Yl = null)),
    (ju = !1),
    (Qc = 0));
}
function Sb(l = {}) {
  return (
    Hl ||
    ((Hl = ub()
      .then(async (i) => {
        const u = new HE(i.port),
          o = new hb(u),
          c = new AbortController();
        try {
          const d = await Promise.race([
            o.waitForHostInitialized(),
            mb(l.signal, c.signal)
          ]);
          (o.sendInitializedNotification(), Eb(o));
          const p = {
              bridge: o,
              hostMetaData: i.hostMetaData,
              hostInitialized: d
            },
            O = new sb({
              waitForDOMReady: !0,
              onResize: (N) => o.sendResize({ height: N })
            });
          return (o.attachResizer(O), O.start(), p);
        } catch (d) {
          const p = d instanceof Vl && d.reason === "ABORTED";
          throw (
            o.reportError({
              sdkMethod: "bootstrapSession",
              type: p ? "session-aborted" : "bootstrap-failed"
            }),
            o.dispose(),
            d
          );
        } finally {
          c.abort();
        }
      })
      .catch((i) => {
        throw i instanceof Vl ? i : i instanceof Ly ? new Vl(i.reason, i) : i;
      })),
    Hl.catch(() => {}),
    Hl)
  );
}
function Hy(l) {
  return typeof l == "object" && l !== null && !Array.isArray(l);
}
function By(l) {
  return typeof l.id == "number" && Number.isInteger(l.id) && l.id >= 0;
}
function rf(l) {
  return Hy(l) && l.jsonrpc === "2.0";
}
function Tb(l) {
  if (!rf(l)) return !1;
  const i = l;
  return !("id" in i) && typeof i.method == "string";
}
function Ob(l) {
  if (!rf(l)) return !1;
  const i = l;
  return By(i) && "result" in i && !("error" in i) && !("method" in i);
}
function qy(l) {
  if (!rf(l)) return !1;
  const i = l;
  if (!By(i) || "result" in i || "method" in i) return !1;
  const u = i.error;
  return Hy(u) && typeof u.code == "number";
}
function Ab(l) {
  return Ob(l) || qy(l);
}
let _b = class {
    nextRequestId = 1;
    pending = new Map();
    notificationHandlers = new Map();
    transport;
    constructor(i) {
      ((this.transport = i), this.transport.onMessage(this.onMessage));
    }
    registerNotificationHandler(i, u) {
      (this.notificationHandlers.has(i) ||
        this.notificationHandlers.set(i, new Set()),
        this.notificationHandlers.get(i).add(u));
    }
    onMessage = (i) => {
      if (Ab(i)) {
        const u = this.pending.get(i.id);
        if (!u) return;
        (this.pending.delete(i.id),
          this.onInboundMeta(i, i._meta),
          qy(i)
            ? u.reject(
                Object.assign(new Error(i.error.message || "Request failed"), {
                  code: i.error.code,
                  data: i.error.data
                })
              )
            : u.resolve(i.result));
        return;
      }
      if (Tb(i)) {
        this.onInboundMeta(i, i._meta);
        const u = this.notificationHandlers.get(i.method);
        if (u) {
          const o = i._meta;
          u.forEach((c) => {
            c(i.params, o);
          });
        }
      }
    };
    request(i, u) {
      const o = this.nextRequestId++,
        c = { jsonrpc: "2.0", id: o, method: i, params: u };
      return (
        this.applyOutboundMeta(c, i),
        new Promise((d, p) => {
          (this.pending.set(o, { resolve: d, reject: p }),
            this.transport.post(c));
        })
      );
    }
    sendNotification(i, u) {
      const o = { jsonrpc: "2.0", method: i, params: u };
      (this.applyOutboundMeta(o, i), this.transport.post(o));
    }
    getOutboundMeta(i) {}
    onInboundMeta(i, u) {}
    applyOutboundMeta(i, u) {
      const o = this.getOutboundMeta(u);
      o !== void 0 && (i._meta = o);
    }
  },
  Nb = class {
    targetOrigin;
    constructor(i) {
      this.targetOrigin = i;
    }
    post(i) {
      window.parent?.postMessage(i, this.targetOrigin);
    }
    onMessage(i) {
      const u = (o) => {
        i(o.data);
      };
      return (
        window.addEventListener("message", u),
        () => window.removeEventListener("message", u)
      );
    }
  };
const Cb = 500,
  Rb = "2026-01-26";
class jn extends _b {
  static initPromise = null;
  hostCtx = {};
  _hostInfo;
  _handshakeSucceeded = !1;
  static async getInstance(i) {
    if (!jn.initPromise) {
      const u = i?.targetOrigin ?? "*";
      jn.initPromise = (async () => {
        const o = new jn(new Nb(u));
        return (await o.handshake(i), o);
      })();
    }
    return jn.initPromise;
  }
  static resetInstance() {
    jn.initPromise = null;
  }
  async handshake(i) {
    const u = i?.handshakeTimeoutMs ?? Cb,
      o = i?.appInfo ?? { name: "mcp-app", version: "1.0.0" };
    try {
      const c = Symbol("timeout"),
        d = await Promise.race([
          this.request("ui/initialize", {
            protocolVersion: Rb,
            appInfo: o,
            appCapabilities: {}
          }),
          new Promise((p) => setTimeout(() => p(c), u))
        ]);
      d !== c &&
        ((this.hostCtx = d.hostContext ?? {}),
        (this._hostInfo = d.hostInfo),
        (this._handshakeSucceeded = !0),
        this.registerNotificationHandler(
          "ui/notifications/host-context-changed",
          (p) => {
            this.hostCtx = { ...this.hostCtx, ...p };
          }
        ),
        this.sendNotification("ui/notifications/initialized"));
    } catch {}
  }
  getHostContext() {
    return this.hostCtx;
  }
  getHostInfo() {
    return this._hostInfo;
  }
  get handshakeSucceeded() {
    return this._handshakeSucceeded;
  }
  request(i, u) {
    return super.request(i, u);
  }
  sendNotification(i, u) {
    super.sendNotification(i, u);
  }
  registerNotificationHandler(i, u) {
    super.registerNotificationHandler(i, u);
  }
}
var Va = ((l) => (
  (l.WebApp = "WebApp"),
  (l.MicroFrontend = "Micro-Frontend"),
  (l.OpenAI = "OpenAI"),
  (l.MCPApps = "MCP-Apps"),
  (l.Mosaic = "Mosaic"),
  (l.Claude = "Claude"),
  l
))(Va || {});
const xb = /claude/i;
let Uc = null,
  Iy;
async function Db() {
  if (typeof window > "u") return "Mosaic";
  if (window.openai) return "OpenAI";
  if (!Mb()) return "WebApp";
  if (Vy()) return "Micro-Frontend";
  const l = await jn.getInstance(Iy);
  if (!l.handshakeSucceeded) return "WebApp";
  const i = l.getHostInfo()?.name;
  return typeof i == "string" && xb.test(i) ? "Claude" : "MCP-Apps";
}
async function wb(l) {
  return (Uc || ((Iy = l?.mcpApps), (Uc = Db())), Uc);
}
function Mb() {
  if (typeof window > "u") return !1;
  try {
    return window.parent !== window;
  } catch {
    return !0;
  }
}
function Vy() {
  if (typeof window > "u") return !1;
  try {
    if (window.parent === window) return !1;
  } catch {
    return !1;
  }
  const l = window.location?.search;
  return typeof l != "string" ? !1 : Uy(l) !== null;
}
async function zb(l) {
  return await wb();
}
Vy() &&
  Sb().then(
    (i) => {},
    (i) => {}
  );
const uf = "runtime_copilot-acc-sdk-wrapper",
  Ub = "runtime_copilot",
  Lb = "accSdkWrapper",
  jb = "data-lo",
  Hb = `${Ub}/${Lb} as ${uf}`,
  Bb = "agentforce:frontdoorurlrequired",
  Hu = Object.freeze({ INLINE: "inline", FLOATING: "floating" });
const yn = { error: 0, warn: 1, info: 2, debug: 3, trace: 4 };
class Ut {
  static #e = "LO2";
  static #t = "error";
  #n;
  static set level(i) {
    this.#t = i;
  }
  static set prefix(i) {
    this.#e = i;
  }
  get brand() {
    return `${Ut.#e}:${this.#n}:`;
  }
  constructor(i) {
    typeof i == "string" ? (this.#n = i) : (this.#n = i.constructor?.name);
  }
  error(...i) {
    yn.error <= yn[Ut.#t] && console.error(this.brand, ...i);
  }
  warn(...i) {
    yn.warn <= yn[Ut.#t] && console.warn(this.brand, ...i);
  }
  info(...i) {
    yn.info <= yn[Ut.#t] && console.info(this.brand, ...i);
  }
  debug(...i) {
    yn.debug <= yn[Ut.#t] && console.debug(this.brand, ...i);
  }
  trace(...i) {
    yn.trace <= yn[Ut.#t] && console.trace(this.brand, ...i);
  }
}
function Gy() {
  return Math.floor(Math.random() * Number.MAX_SAFE_INTEGER).toString(36);
}
const ze = {
    lo: {
      application: {
        ready: "lo.application.ready",
        error: "lo.application.error",
        logout: "lo.application.logout",
        auth: { redirect: "lo.application.auth.redirect" },
        session: { refresh: "lo.application.session.refresh" }
      },
      component: { ready: "lo.component.ready", error: "lo.component.error" },
      iframe: {
        load: "lo.iframe.load",
        error: "lo.iframe.error",
        logout: "lo.iframe.logout",
        auth: { redirect: "lo.iframe.auth.redirect" }
      }
    }
  },
  Ke = {
    lo: {
      addEventListener: "lo.addEventListener",
      authReload: "lo.auth.reload",
      dispatchEvent: "lo.dispatchEvent",
      error: "lo.error",
      getComponentData: "lo.getComponentData",
      loaded: "lo.loaded",
      logout: "lo.logout",
      ready: "lo.ready",
      redirect: "lo.redirect",
      removeEventListener: "lo.removeEventListener",
      resize: "lo.resize",
      sessionExpiry: "lo.sessionExpiry",
      sessionExpiryResponse: "lo.sessionExpiry.response",
      setComponentData: "lo.setComponentData",
      setComponentProps: "lo.setComponentProps"
    }
  },
  ny = new Ut("LightningOutError"),
  Wt = {
    sessionNotReady: "Session not ready",
    sessionTimeout: "Session timeout",
    sessionIframeError: "Session failed: iframe error",
    sessionMalformedResponse: "Malformed sessionExpiry response",
    sessionTerminated: "Session terminated",
    notSupportedInOrgUrlMode: "Session APIs are not supported in org-url mode"
  };
class Jl {
  #e;
  #t;
  constructor(i) {
    (typeof i == "string" ? (this.#t = i) : (this.#t = i.constructor?.name),
      typeof i.dispatchEvent == "function" && (this.#e = i));
  }
  #n(i) {
    return `${this.#t}: ${i}`;
  }
  create(i) {
    const u = typeof i == "string" ? i : i.message;
    return new Error(this.#n(u));
  }
  dispatch(i, u) {
    const o = typeof u == "string" ? u : u.message || u.detail?.message;
    if (this.#e) {
      const c = u.detail || { message: this.#n(o), originalError: u },
        d = new CustomEvent(i, { detail: c });
      (this.#e.dispatchEvent(d),
        ny.error(`${this.#n("dispatched error")} -> ${i}: ${o}`));
    } else
      ny.error(
        `${this.#n("unable to dispatch error on a non-EventTarget object")} -> ${i}: ${o}`
      );
  }
}
const Ga = new Jl("LightningOutUtils");
function qb(l) {
  if (/[A-Z]/.test(l))
    throw Ga.create(
      `kebabToCamel: "${l}" is not valid kebab-case - must be all lowercase.`
    );
  return l.replace(/-([a-z])/g, (i, u) => u.toUpperCase());
}
function Yy(l) {
  return l.replace(/([A-Z])/g, "-$1").toLowerCase();
}
function Ib(l) {
  return l.replace(/([A-Z_])/g, "_$1").toLowerCase();
}
function Vb(l) {
  if (/[A-Z]/.test(l))
    throw Ga.create(
      `snakeToCamel: "${l}" is not valid snake_case - must be all lowercase.`
    );
  return l.replace(/_([a-z_])/g, (i, u) => u.toUpperCase());
}
function Qy(l, i = !1) {
  if (/[A-Z]/.test(l))
    throw Ga.create(
      `elementNameToStandardName: "${l}" is not a valid custom element name - must be all lowercase.`
    );
  const u = l.indexOf("-");
  if (u === -1)
    throw Ga.create(
      `elementNameToStandardName: "${l}" is not a valid custom element name - missing hyphen character.`
    );
  const o = Vb(l.slice(0, u)),
    c = qb(l.slice(u + 1));
  return `${o}${i ? ":" : "/"}${c}`;
}
function Gb(l) {
  const i = l.includes("/") ? "/" : ":",
    u = l.indexOf(i);
  if (u === -1)
    throw Ga.create(
      `standardNameToElementName: "${l}" is not a valid component name - missing namespace separator.`
    );
  if (/-/.test(l))
    throw Ga.create(
      `standardNameToElementName: "${l}" is not a valid component name - must not contain hyphens.`
    );
  if (/^[A-Z]/.test(l))
    throw Ga.create(
      `standardNameToElementName: "${l}" is not a valid component name - first character must not be uppercase.`
    );
  const o = l.slice(0, u),
    c = l.slice(u + 1),
    d = Ib(o),
    p = Yy(c);
  return `${d}-${p}`;
}
function Yb(l) {
  return l.includes("/") || l.includes(":");
}
function ky(l) {
  return l.startsWith("$$");
}
function kc(l, i) {
  const u = Object.entries(i).map((o) => {
    let [c, d] = o;
    const p = c.split("dataMirror");
    p.length === 2 &&
      p[0] === "" &&
      (c = p[1].charAt(0).toLowerCase() + p[1].slice(1));
    const O = `_propertyChanged_${c}`;
    if (typeof l[O] == "function") {
      const N = l[O];
      d = N(d);
    }
    return [c, d];
  });
  return Object.fromEntries(u);
}
function Qb(l) {
  const i = {},
    u = (o) => {
      const c = {};
      for (const [d, p] of o.entries()) c[d] = p;
      return c;
    };
  if (
    ((i.url = l.origin + l.pathname),
    (i.urlParams = u(l.searchParams)),
    l.pathname === "/secur/frontdoor.jsp")
  ) {
    const o = i.urlParams.otp ? "startURL" : "retURL",
      c = new URL(i.urlParams[o], "http://dummy.com");
    i.urlParams[o] = { url: c.pathname, urlParams: u(c.searchParams) };
  }
  return i;
}
const Ba = new Ut("LightningOutIFrame");
class Xy {
  #e;
  #t;
  #n;
  #r = "display:none";
  #i = "border:0px; width:100%; height:100%; overflow:auto;";
  #l;
  #a;
  #u;
  #s;
  #f;
  #o;
  constructor(i) {
    ((this.#e = i.parentElement),
      (this.#t = i.parentElement instanceof Jy),
      (this.#n = new Jl(i.parentElement)));
  }
  get iframeReady() {
    return !!this.#u && !!this.#s;
  }
  get iframeElement() {
    return this.#a;
  }
  isTrustedMessage(i) {
    return this.iframeReady && i.source === this.#u && i.origin === this.#s;
  }
  #p(i, u) {
    ((this.#u = i), (this.#s = u));
  }
  #m = (i) => {
    if (i.data.id === this.#e._uuid) {
      if (this.iframeReady) {
        if (i.source !== this.#u || i.origin !== this.#s) {
          Ba.debug(
            "#messageListener: rejected message with mismatched source/origin",
            `expected origin: ${this.#s}`,
            `got origin: ${i.origin}`
          );
          return;
        }
      } else {
        if (!(
          i.data.type === Ke.lo.loaded ||
          i.data.type === Ke.lo.redirect ||
          i.data.type === Ke.lo.logout
        )) {
          Ba.debug(
            "#messageListener: rejected pre-ready message that is not an allowed pre-ready type",
            `type: ${i.data.type}`
          );
          return;
        }
        if (i.source !== this.#a?.contentWindow) {
          Ba.debug(
            "#messageListener: rejected pre-ready message from a foreign source",
            `origin: ${i.origin}`,
            `type: ${i.data.type}`
          );
          return;
        }
      }
      switch (
        (Ba.debug(
          "#messageListener:",
          `parentElement._uuid: ${this.#e._uuid}`,
          `parentElement.localName: ${this.#e.localName}`,
          JSON.stringify(i.data)
        ),
        i.data.type)
      ) {
        case Ke.lo.loaded: {
          this.#o = clearTimeout(this.#o);
          const u = !this.iframeReady;
          (this.#p(i.source, i.origin), u && (this.#a, this.#t, void 0));
          const o = i.data.lightningDomain;
          this.#e.dispatchEvent(
            new CustomEvent(ze.lo.iframe.load, {
              detail: { origin: i.origin, lightningDomain: o }
            })
          );
          break;
        }
        case Ke.lo.logout: {
          ((this.#o = clearTimeout(this.#o)),
            this.#e.dispatchEvent(new CustomEvent(ze.lo.iframe.logout)));
          break;
        }
        case Ke.lo.redirect: {
          ((this.#o = clearTimeout(this.#o)),
            this.#e.dispatchEvent(
              new CustomEvent(ze.lo.iframe.auth.redirect, {
                detail: {
                  redirectUrl: i.data.redirectUrl,
                  redirectOrigin: i.origin
                }
              })
            ));
          break;
        }
        case Ke.lo.resize:
          break;
        case Ke.lo.sessionExpiryResponse: {
          this.#e instanceof sf && this.#e._handleSessionExpiryResponse(i.data);
          break;
        }
      }
    }
  };
  #d(i) {
    this.#a &&
      this.#t &&
      ((this.#a.style.height = `${i}px`),
      Ba.debug(`#handleResize: applied height ${i}px to iframe`));
  }
  #g() {
    if (!this.#a) {
      const i = window.document.createElement("iframe");
      ((i.name = "lightning_af"),
        i.setAttribute(
          "sandbox",
          [
            "allow-downloads",
            "allow-forms",
            "allow-popups",
            "allow-same-origin",
            "allow-scripts",
            "allow-top-navigation-by-user-activation"
          ].join(" ")
        ),
        (i.style.cssText = this.#t ? this.#i : this.#r),
        (this.#a = i),
        (this.#l = this.#e.attachShadow({ mode: "closed" })),
        this.#l.appendChild(this.#a),
        i.addEventListener("load", this.#y),
        window.addEventListener("message", this.#m),
        this.#a,
        this.#t);
    }
    return this.#a;
  }
  load(i) {
    const u = this.#g();
    ((this.#f = new URL(i)),
      Ba.debug("#loadIframe: endpoint =", Qb(this.#f)),
      this.#p(void 0, void 0),
      this.#t,
      this.#t
        ? (u.src = i)
        : localStorage.getItem("LightningOutIFrame:load:window.open")
          ? window.open(
              i,
              `LO2 Hidden ${this.#e._uuid}`,
              "left=200,top=200,width=800,height=800"
            )
          : (u.src = i));
  }
  #y = () => {
    (this.#a, this.#t);
    const i = 60 * 1e3;
    (this.#o && clearTimeout(this.#o),
      (this.#o = setTimeout(() => {
        if (!this.iframeReady) {
          (this.#a, this.#t);
          const u = "Error: Unknown error, unable to load the iframe.";
          (this.#n.dispatch(ze.lo.iframe.error, u), this.#v(u));
        }
      }, i)));
  };
  destroy() {
    (this.#l && (this.#l.innerHTML = ""),
      this.#a && (this.#a.remove(), this.#a, this.#t, void 0),
      (this.#l = void 0),
      (this.#a = void 0),
      this.#p(void 0, void 0));
  }
  #v(i) {
    if (this.#t && this.#f) {
      const u = new URL(
        "/lightning/lightning.out.message.html",
        this.#f.origin
      );
      ((u.search = new URLSearchParams({
        loAppOrigin: window.location.origin,
        parentElementId: this.#e._uuid,
        message: i
      }).toString()),
        this.load(u.href));
    }
  }
  postMessage(i) {
    if (this.#u && this.#s) {
      Ba.debug(
        "postMessage:",
        `parentElement: ${this.#e._uuid}`,
        JSON.stringify(i)
      );
      try {
        this.#u.postMessage(i, this.#s);
      } catch (u) {
        (this.#a, this.#t);
        const o = `postMessage error: ${u}`;
        throw (this.#n.dispatch(ze.lo.iframe.error, o), this.#n.create(o));
      }
    } else
      throw (
        this.#a,
        this.#t,
        this.#n.create(
          "Error attempting to postMessage on an iframe that is not ready."
        )
      );
  }
}
const ay = new Ut("PropertyObserver");
class Zy {
  _el;
  _cb;
  _cache;
  _shouldObserve;
  _interceptedProps;
  _originalDescriptors;
  _observer;
  _changesPending;
  _pendingChanges;
  _attributeExceptions = new Map([
    ["for", "htmlFor"],
    ["class", "className"],
    ["formnovalidate", "formNoValidate"],
    ["readonly", "readOnly"],
    ["maxlength", "maxLength"],
    ["minlength", "minLength"],
    ["contenteditable", "contentEditable"],
    ["spellcheck", "spellcheck"],
    ["novalidate", "noValidate"],
    ["autofocus", "autofocus"],
    ["autocomplete", "autocomplete"],
    ["crossorigin", "crossOrigin"]
  ]);
  constructor(i, u, o) {
    if (!(i instanceof Element))
      throw new TypeError("Target must be a DOM Element");
    if (typeof u != "function")
      throw new TypeError("Callback must be a function");
    if (o && typeof o != "function")
      throw new TypeError("shouldObserve callback must be a function");
    const c = (d, p) => p === !1;
    ((this._el = i),
      (this._cb = u),
      (this._cache = new Map()),
      (this._shouldObserve = o || c),
      (this._interceptedProps = new Set()),
      (this._originalDescriptors = new Map()),
      (this._changesPending = !1),
      (this._pendingChanges = {}),
      this._initialScan(),
      this._setupMutationObserver());
  }
  disconnect() {
    this._observer && this._observer.disconnect();
    for (const [i, u] of this._originalDescriptors)
      Object.defineProperty(this._el, i, u);
    (this._cache.clear(),
      this._interceptedProps.clear(),
      this._originalDescriptors.clear(),
      (this._pendingChanges = {}),
      (this._changesPending = !1));
  }
  _initialScan() {
    const i = {};
    for (const u of Array.from(this._el.attributes)) {
      const o = u.name,
        c = this._isStandardAttribute(o);
      if (!this._shouldObserve(o, c)) continue;
      const d = this._attributeNameToPropName(o),
        p = u.value;
      ((i[d] = p), this._cache.set(d, p), this._installPropertyInterceptor(d));
    }
    for (const u of Object.getOwnPropertyNames(this._el)) {
      const o = this._isStandardProperty(u);
      if (this._cache.has(u) || !this._shouldObserve(u, o)) continue;
      const c = this._el[u];
      ((i[u] = c), this._cache.set(u, c), this._installPropertyInterceptor(u));
    }
    if (Object.keys(i).length > 0)
      try {
        this._cb(i);
      } catch (u) {
        ay.error("Error in initial PropertyObserver callback:", u);
      }
  }
  _setupMutationObserver() {
    ((this._observer = new MutationObserver((i) => {
      const u = {};
      for (const o of i)
        if (o.type === "attributes" && o.attributeName) {
          const c = o.attributeName,
            d = this._isStandardAttribute(c);
          if (!this._shouldObserve(c, d)) continue;
          const p = this._attributeNameToPropName(c),
            O = this._el.getAttribute(c),
            N = this._cache.get(p);
          O !== N &&
            ((u[p] = O),
            this._cache.set(p, O),
            this._interceptedProps.has(p) ||
              this._installPropertyInterceptor(p));
        }
      Object.keys(u).length > 0 && this._batchChanges(u);
    })),
      this._observer.observe(this._el, {
        attributes: !0,
        attributeOldValue: !1
      }));
  }
  _installPropertyInterceptor(i) {
    if (this._interceptedProps.has(i)) return;
    const u = Object.getOwnPropertyDescriptor(this._el, i) || {
      value: this._el[i],
      writable: !0,
      enumerable: !0,
      configurable: !0
    };
    this._originalDescriptors.set(i, u);
    const o = {
      enumerable: u.enumerable,
      configurable: u.configurable,
      get: u.get || (() => u.value),
      set: (c) => {
        const d = this._cache.get(i);
        c !== d &&
          (u.set ? u.set.call(this._el, c) : (u.value = c),
          this._cache.set(i, c),
          this._batchChanges({ [i]: c }));
      }
    };
    (Object.defineProperty(this._el, i, o), this._interceptedProps.add(i));
  }
  _batchChanges(i) {
    (Object.assign(this._pendingChanges, i),
      this._changesPending ||
        ((this._changesPending = !0),
        queueMicrotask(() => {
          this._changesPending = !1;
          const u = { ...this._pendingChanges };
          this._pendingChanges = {};
          try {
            this._cb(u);
          } catch (o) {
            ay.error("Error in PropertyObserver callback:", o);
          }
        })));
  }
  _attributeNameToPropName(i) {
    return this._attributeExceptions.has(i)
      ? this._attributeExceptions.get(i)
      : i.replace(/-([a-z])/g, (u, o) => o.toUpperCase());
  }
  _isStandardAttribute(i) {
    if (i.startsWith("data-") || i.startsWith("aria-") || i.startsWith("on"))
      return !0;
    const u = this._attributeNameToPropName(i);
    return this._isStandardProperty(u);
  }
  _isStandardProperty(i) {
    return i in HTMLElement.prototype;
  }
}
class kb {
  #e = new Jl("LightningOutRegistry");
  appToComps = new WeakMap();
  compToApp = new WeakMap();
  compNameToApp = new Map();
  registerApplication(i) {
    this.appToComps.has(i) || this.appToComps.set(i, new Set());
  }
  registerComponentName(i, u) {
    if (this.compNameToApp.has(i))
      throw this.#e.create(`"${i}" is already registered to another App.`);
    this.compNameToApp.set(i, u);
  }
  registerComponent(i, u) {
    if (this.compToApp.has(i))
      throw this.#e.create("This Comp is already registered to another App.");
    let o = u;
    if (!o) {
      const c = i.localName;
      if (((o = this.compNameToApp.get(c)), !o))
        throw this.#e.create(
          `Could not find a parent App for component "${i.localName}"`
        );
    }
    return (this.appToComps.get(o).add(i), this.compToApp.set(i, o), o);
  }
  unregisterComponent(i) {
    const u = this.compToApp.get(i);
    return u
      ? (this.appToComps.get(u)?.delete(i), this.compToApp.delete(i), !0)
      : !1;
  }
  getComps(i) {
    const u = this.appToComps.get(i);
    if (!u)
      throw this.#e.create("Unable to find set of LightningOutComponents");
    return u;
  }
}
const Ql = new kb(),
  pt = new Ut("LightningOutComponent"),
  Ky = document.createElement("template");
Ky.innerHTML = '<span --sfdc-runtime="isolated"></span>';
const Xb = new Set([
    "autocapitalize",
    "autocorrect",
    "dir",
    "enterkeyhint",
    "inputmode",
    "lang",
    "spellcheck",
    "style",
    "title",
    "translate"
  ]),
  Zb = new Set([
    "aria-disabled",
    "aria-hidden",
    "aria-label",
    "aria-live",
    "aria-modal",
    "aria-pressed",
    "aria-valuemax",
    "aria-valuemin",
    "aria-valuenow"
  ]),
  Kb = new Set([
    "accesskey",
    "autofocus",
    "draggable",
    "exportparts",
    "hidden",
    "inert",
    "nonce",
    "part",
    "slot",
    "tabindex"
  ]),
  Jb = new Set([
    "aria-activedescendant",
    "aria-controls",
    "aria-describedby",
    "aria-details",
    "aria-errormessage",
    "aria-flowto",
    "aria-labelledby",
    "aria-owns"
  ]);
class Jy extends HTMLElement {
  _uuid = Gy();
  componentReady = !1;
  _standardName = Qy(this.localName);
  #e;
  #t = new Jl(this);
  #n = new Xy({ parentElement: this });
  #r;
  #i = !0;
  #l = [];
  #a = new WeakMap();
  #u = 0;
  constructor() {
    (super(), pt.trace("constructor: called", `_uuid: ${this._uuid}`));
  }
  _getComponentURL() {
    const i = this.#e;
    if (!i) throw this.#t.create("Undefined parent App!");
    return i._getComponentURL(this._standardName, this._uuid);
  }
  _init() {
    this.componentReady ||
      (this.#n.load(this._getComponentURL().href),
      this.setAttributeNode(
        Ky.content.firstElementChild.attributes[0].cloneNode()
      ));
  }
  #s = (i) => {
    if (!this.#n.isTrustedMessage(i)) {
      pt.debug(
        "#messageListener: rejected untrusted source/origin",
        `_uuid: ${this._uuid}`,
        `origin: ${i.origin}`
      );
      return;
    }
    if (i.data.id === this._uuid)
      switch (
        (pt.debug(
          "#messageListener:",
          `this._uuid: ${this._uuid}`,
          `this._standardName: ${this._standardName}`,
          `event.data: ${JSON.stringify(i.data)}`
        ),
        i.data.type)
      ) {
        case Ke.lo.ready: {
          for (this.componentReady = !0; this.#l.length;) {
            const u = this.#l.shift();
            u &&
              (u.type === "add"
                ? this.addEventListener(...u.args)
                : u.type === "remove"
                  ? this.removeEventListener(...u.args)
                  : u.type === "dispatch" && this.dispatchEvent(u.event));
          }
          super.dispatchEvent(new CustomEvent(ze.lo.component.ready));
          break;
        }
        case Ke.lo.getComponentData: {
          this.#r = new Zy(this, this.#f, this.#o);
          break;
        }
        case Ke.lo.dispatchEvent: {
          const u = new CustomEvent(i.data.name, { detail: i.data.detail });
          super.dispatchEvent(u);
          break;
        }
        case Ke.lo.error: {
          this.#t.dispatch(ze.lo.component.error, i.data.error);
          break;
        }
        default:
          pt.info("#messageListener:", "Unknown message received:", {
            "event.data": i.data
          });
      }
  };
  _propertyChanged_style = (i) => {
    const u = this.style,
      o = [];
    for (let c = 0; c < u.length; c += 1) {
      const d = u.item(c);
      d.startsWith("--") && o.push(`${d}:${u.getPropertyValue(d)}`);
    }
    return o.join(";");
  };
  #f = (i) => {
    const u = kc(this, i);
    (pt.debug("#propObserverCallback:", { changes: i, propsToSend: u }),
      this.#i
        ? ((this.#i = !1),
          this.#n.postMessage({
            type: Ke.lo.setComponentData,
            componentData: {
              id: this._uuid,
              name: this._standardName,
              props: u
            }
          }))
        : this.#n.postMessage({
            type: Ke.lo.setComponentProps,
            componentProps: u
          }));
  };
  #o = (i, u) => {
    const o = Yy(i);
    return (
      pt.debug("#shouldObserveCallback:", {
        attrOrPropName: i,
        attrName: o,
        isStandard: u
      }),
      o === "--sfdc-runtime"
        ? !1
        : u
          ? Xb.has(o) || Zb.has(o)
            ? !0
            : Kb.has(o) || Jb.has(o) || o.startsWith("on")
              ? (pt.warn(`"${o}" will not be mirrored.`), !1)
              : o.startsWith("data-mirror-")
                ? !0
                : (pt.warn(`"${o}" will not be mirrored.`), !1)
          : !o.startsWith("_") && !ky(i)
    );
  };
  addEventListener(i, u, o) {
    if (i === ze.lo.component.ready && this.componentReady) {
      const d = new CustomEvent(ze.lo.component.ready);
      queueMicrotask(() => {
        typeof u == "function" ? u.call(this, d) : u.handleEvent(d);
      });
    }
    if (i.startsWith("lo.")) {
      super.addEventListener(i, u, o);
      return;
    }
    let c = this.#a.get(u);
    (c || ((c = `${i}_${this.#u++}`), this.#a.set(u, c)),
      this.componentReady
        ? (super.addEventListener(...arguments),
          this.#n.postMessage({
            name: i,
            options: o,
            listenerKey: c,
            type: Ke.lo.addEventListener
          }))
        : (this.#l.push({ type: "add", args: [i, u, o] }),
          pt.debug("addEventListener:", "#eventQueue pushed add args:", [
            i,
            u,
            o
          ])));
  }
  dispatchEvent(i) {
    if (i.type.startsWith("lo."))
      return (
        pt.debug(
          `dispatchEvent: dispatching event "${i.type}" to this Element only`
        ),
        super.dispatchEvent(i)
      );
    if (this.componentReady) {
      pt.debug(
        `dispatchEvent: dispatching event "${i.type}" to this Element and embedded Element inside the iframe`
      );
      const u = super.dispatchEvent(i);
      return (
        this.#n.postMessage({
          name: i.type,
          detail: i.detail || {},
          type: Ke.lo.dispatchEvent
        }),
        u
      );
    } else
      return (
        pt.debug(
          `dispatchEvent: component not ready, queueing event "${i.type}"`
        ),
        this.#l.push({ type: "dispatch", event: i }),
        !0
      );
  }
  removeEventListener(i, u, o) {
    if (i.startsWith("lo.")) {
      super.removeEventListener(...arguments);
      return;
    }
    const c = this.#a.get(u);
    (this.componentReady
      ? (super.removeEventListener(...arguments),
        this.#n.postMessage({
          name: i,
          options: o,
          listenerKey: c,
          type: Ke.lo.removeEventListener
        }))
      : (this.#l.push({ type: "remove", args: [i, u, o] }),
        pt.debug("removeEventListener:", "#eventQueue pushed remove args:", [
          i,
          u,
          o
        ])),
      c && this.#a.delete(u));
  }
  adoptedCallback() {
    throw (
      this.remove(),
      this.#t.create(
        "This component cannot be rerendered for security reasons."
      )
    );
  }
  connectedCallback() {
    if (
      (pt.trace("connectedCallback: called", `_uuid: ${this._uuid}`),
      window.addEventListener("message", this.#s),
      this.hasChildNodes())
    )
      throw this.#t.create("Should not have child nodes");
    ((this.style.display ||= "block"),
      (this.style.width ||= "100%"),
      (this.style.height ||= "100%"),
      (this.#e = Ql.registerComponent(this)),
      (this._standardName = this.#e._getComponentStandardName(this)),
      this.#e.applicationReady && this._init());
  }
  disconnectedCallback() {
    (pt.trace("disconnectedCallback: called", `_uuid: ${this._uuid}`),
      this.#n.destroy(),
      window.removeEventListener("message", this.#s),
      Ql.unregisterComponent(this),
      this.#r?.disconnect());
  }
  connectedMoveCallback() {}
}
const Fb = /^(.*?)vforcesite\/secur\//;
class $b {
  config;
  errorHandler;
  #e;
  #t;
  constructor(i, u) {
    if (((this.config = i), (this.errorHandler = u), !this.config.origin))
      throw this.errorHandler('Missing "frontdoor-url" or "org-url" attribute');
    this.#e = this.#n();
  }
  get sitePrefixWarning() {
    return this.#t;
  }
  #n() {
    const { sitePrefix: i, frontdoorUrl: u } = this.config,
      o = u?.pathname.match(Fb);
    if (!o) return i === void 0 ? void 0 : this.#r(i);
    const c = this.#r(o[1]);
    if (i === void 0) {
      this.#t = `"frontdoor-url" is for an Experience Cloud site, but "site-prefix" isn't set, so components can't load from the site. Set site-prefix="${c}".`;
      return;
    }
    return (
      this.#r(i) !== c &&
        (this.#t = `"site-prefix" ("${i}") doesn't match the site in "frontdoor-url", so Lightning Out uses that site. Set site-prefix="${c}".`),
      c
    );
  }
  #r(i) {
    const u = i
      .trim()
      .split(/[/\\]+/)
      .filter(Boolean);
    return u.length ? `/${u.join("/")}` : "";
  }
  getComponentURL(i, u) {
    let o;
    if (this.#e === void 0) {
      let c = i.includes("/")
        ? this.config.lwrAppComp
        : i.includes(":")
          ? this.config.lwrAppAura
          : void 0;
      if (c === void 0) throw this.errorHandler(`Invalid componentName: ${i}`);
      c = c.replace("/", "%2F");
      const d = this.config.lang ? `l/${this.config.lang}/` : "";
      o = new URL(`lwr/application/amd/0/${d}ai/${c}`, this.config.origin);
    } else
      ((o = new URL(this.config.origin)),
        (o.pathname = `${this.#e}/lightning-out`));
    return (o.searchParams.set("componentName", i), this.#i(o, u));
  }
  getAuthURL(i) {
    let u;
    if (this.#e === void 0) {
      const o = this.config.lwrAppAuth.replace("/", "%2F");
      u = new URL(`lwr/application/amd/0/ai/${o}`, this.config.origin);
    } else u = new URL(this.config.lwrPageAuth, this.config.origin);
    return this.#i(u, i);
  }
  getPageURL(i, u) {
    const o = new URL(i, this.config.origin);
    return this.#i(o, u);
  }
  #i(i, u) {
    return (
      i.searchParams.set("parentElementId", u),
      i.searchParams.set("loAppOrigin", this.config.loAppOrigin),
      i.searchParams.set("loVersion", "2.3.0"),
      this.config.appId && i.searchParams.set("appId", this.config.appId),
      this.config.testMode && i.searchParams.set("testMode", "true"),
      this.config.designSystem &&
        i.searchParams.set("designSystem", this.config.designSystem),
      this.config.globalStyle &&
        i.searchParams.set("globalStyle", this.config.globalStyle),
      i
    );
  }
}
const qa = new Ut("LightningOutApplication"),
  Pb = new Set(["slds1", "slds2", "none"]),
  Wb = new Set(["frontdoorUrl", "orgUrl"]);
class sf extends HTMLElement {
  _uuid = Gy();
  applicationReady = !1;
  #e = new Jl(this);
  #t = new Xy({ parentElement: this });
  #n;
  #r;
  #i = "";
  #l = "lightningout/auth";
  #a = "lightningout/container";
  #u = "lightningout/auraContainer";
  #s = "lightning/lightning.out.auth.html";
  #f = "lightning/lightning.out.logout.html";
  #o = "lightning/lightning.out.auth.error.html";
  #p = "/secur/logout.jsp";
  lwrApplication;
  orgUrl;
  #m;
  frontdoorUrl;
  #d;
  appId;
  #g;
  components;
  #y = new Map();
  sitePrefix;
  #v;
  designSystem;
  #T;
  globalStyle;
  #O;
  #A = document.documentElement.lang ?? "";
  #E = !1;
  #h = null;
  #c = null;
  constructor() {
    (super(),
      qa.trace("constructor: called", `_uuid: ${this._uuid}`),
      Ql.registerApplication(this));
  }
  addEventListener(i, u, o) {
    if (i === ze.lo.application.ready && this.applicationReady) {
      const c = new CustomEvent(ze.lo.application.ready);
      queueMicrotask(() => {
        typeof u == "function" ? u.call(this, c) : u.handleEvent(c);
      });
    }
    super.addEventListener(i, u, o);
  }
  #D(i) {
    try {
      this.#m = new URL(i);
    } catch {
      throw this.#e.create(`Invalid org-url: ${i}`);
    }
    this.dispatchEvent(
      new CustomEvent(ze.lo.iframe.load, { detail: this.#m.origin })
    );
  }
  #w(i) {
    this.applicationReady && this.getRouter();
    let u;
    try {
      ((this.#d = new URL(i)), (this.#i = this.#d.origin), (u = this.#_()));
      const o = u.getAuthURL(this._uuid),
        c = u.getPageURL(this.#o, this._uuid),
        d = c.pathname + c.search;
      o.searchParams.set("error-redirect-uri", d);
      const p = this.#d.searchParams.has("otp") ? "startURL" : "retURL";
      (this.#d.searchParams.set(p, o.pathname + o.search),
        this.#d.searchParams.set("error-redirect-uri", d));
    } catch {
      throw this.#e.create(`Invalid frontdoor-url: ${i}`);
    }
    (u.sitePrefixWarning && qa.warn(u.sitePrefixWarning),
      this.#t.load(this.#d.href));
  }
  #S() {
    const i = new URL(this.#p, this.#i),
      u = this.#M(this.#f);
    (i.searchParams.set("redirect-uri", u.pathname + u.search),
      this.#t.load(i.href));
  }
  getRouter() {
    return (this.#n === void 0 && (this.#n = this.#_()), this.#n);
  }
  _getComponentURL(i, u) {
    return this.getRouter().getComponentURL(i, u);
  }
  #_() {
    const i = {
      origin: this.#i,
      frontdoorUrl: this.#d,
      lwrPageAuth: this.#s,
      lwrAppAuth: this.#l,
      lwrAppComp: this.#a,
      lwrAppAura: this.#u,
      sitePrefix: this.#v,
      lang: this.#A,
      appId: this.#g,
      testMode: this.__testMode || !1,
      loAppOrigin: window.location.origin,
      designSystem: this.#T,
      globalStyle: this.#O
    };
    return new $b(i, (u) => this.#e.create(u));
  }
  #M(i) {
    return this.getRouter().getPageURL(i, this._uuid);
  }
  #N = (i) => {
    this.applicationReady = !0;
    const u = i.detail;
    if (
      (typeof u == "string"
        ? (this.#i = u)
        : (this.#i = u.lightningDomain || u.origin),
      (this.#n = void 0),
      this.#E)
    ) {
      (qa.trace("#iframeLoaded: frontdoor-url refresh path"),
        (this.#E = !1),
        this.dispatchEvent(new CustomEvent(ze.lo.application.session.refresh)));
      return;
    }
    if (this.#c) {
      (qa.trace("#iframeLoaded: sessionRefresh() reload path"),
        clearTimeout(this.#c.timeoutId),
        this.#c.resolve(),
        (this.#c = null));
      return;
    }
    (qa.trace("#iframeLoaded: initial-auth path"),
      this.#L(),
      this.dispatchEvent(new CustomEvent(ze.lo.application.ready)));
  };
  sessionExpiry() {
    if (this.#m !== void 0)
      return Promise.reject(this.#e.create(Wt.notSupportedInOrgUrlMode));
    if (!this.applicationReady)
      return Promise.reject(this.#e.create(Wt.sessionNotReady));
    if (this.#h) return this.#h.promise;
    let i, u;
    const o = new Promise((d, p) => {
        ((i = d), (u = p));
      }),
      c = window.setTimeout(() => {
        const d = this.#h;
        ((this.#h = null), d?.reject(this.#e.create(Wt.sessionTimeout)));
      }, 3e4);
    return (
      (this.#h = { promise: o, resolve: i, reject: u, timeoutId: c }),
      this.#t.postMessage({ type: Ke.lo.sessionExpiry, id: this._uuid }),
      o
    );
  }
  sessionRefresh() {
    if (this.#m !== void 0)
      return Promise.reject(this.#e.create(Wt.notSupportedInOrgUrlMode));
    if (!this.applicationReady)
      return Promise.reject(this.#e.create(Wt.sessionNotReady));
    if (this.#c) return this.#c.promise;
    let i, u;
    const o = new Promise((d, p) => {
        ((i = d), (u = p));
      }),
      c = window.setTimeout(() => {
        const d = this.#c;
        ((this.#c = null), d?.reject(this.#e.create(Wt.sessionTimeout)));
      }, 6e4);
    return (
      (this.#c = { promise: o, resolve: i, reject: u, timeoutId: c }),
      this.#t.postMessage({ type: Ke.lo.authReload, id: this._uuid }),
      o
    );
  }
  _handleSessionExpiryResponse(i) {
    const u = this.#h;
    u &&
      (clearTimeout(u.timeoutId),
      (this.#h = null),
      i.error !== void 0
        ? u.reject(this.#e.create(i.error))
        : i.ttl === void 0
          ? u.reject(this.#e.create(Wt.sessionMalformedResponse))
          : u.resolve(i.ttl));
  }
  #z(i) {
    const u = this.#c;
    u &&
      (clearTimeout(u.timeoutId),
      (this.#c = null),
      u.reject(this.#e.create(i)));
  }
  #U(i) {
    const u = this.#h;
    u &&
      (clearTimeout(u.timeoutId),
      (this.#h = null),
      u.reject(this.#e.create(i)));
  }
  #b(i) {
    (this.#z(i), this.#U(i));
  }
  #C = (i) => {
    this.#E = !1;
    const u = i.detail?.message;
    (this.#b(u ?? Wt.sessionIframeError),
      this.#e.dispatch(ze.lo.application.error, i));
  };
  #R = (i) => {
    this.dispatchEvent(new CustomEvent(ze.lo.application.logout));
  };
  #x = (i) => {
    this.dispatchEvent(
      new CustomEvent(ze.lo.application.auth.redirect, { detail: i.detail })
    );
  };
  #L() {
    Ql.getComps(this).forEach((u) => {
      u._init();
    });
  }
  #j = (i) => {
    const u = {},
      o = {};
    (Object.keys(i).forEach((c) => {
      Wb.has(c) ? (o[c] = i[c]) : (u[c] = i[c]);
    }),
      kc(this, u),
      kc(this, o));
  };
  #H = (i, u) => (u ? i === "lang" : !i.startsWith("_") && !ky(i));
  _propertyChanged_lwrApplication = (i) => {
    if (i !== void 0) {
      const u = i.split("/");
      if (u.length !== 2 || !u[0] || !u[1])
        throw this.#e.create(
          `"${i}" is not a valid lwr-application name, must be of the form 'namespace/name'`
        );
      this.#a = i;
    }
  };
  _propertyChanged_lang = (i) => {
    this.#A = i ?? "";
  };
  _propertyChanged_orgUrl = (i) => {
    if (i !== void 0) {
      if (this.#d !== void 0)
        throw this.#e.create(
          `Can't set "org-url" because "frontdoor-url" is already set`
        );
      i === "" ? this.#S() : this.#D(i);
    }
  };
  _propertyChanged_frontdoorUrl = (i) => {
    if (i === void 0) return;
    if (this.#m !== void 0)
      throw this.#e.create(
        `Can't set "frontdoor-url" because "org-url" is already set`
      );
    if (i === "") {
      (this.#b(Wt.sessionTerminated), this.#S());
      return;
    }
    const u = this.#c !== null;
    (this.#b(Wt.sessionTerminated),
      (this.#E = this.applicationReady && !u),
      this.#w(i));
  };
  _propertyChanged_sitePrefix = (i) => {
    i !== void 0 && (this.#v = i ?? void 0);
  };
  _propertyChanged_appId = (i) => {
    i !== void 0 && (this.#g = i);
  };
  _propertyChanged_globalStyle = (i) => {
    if (i !== void 0) {
      const u = i
          .split(";")
          .map((c) => c.trim())
          .filter((c) => c.length > 0),
        o = [];
      for (const c of u) {
        const [d, ...p] = c.split(":"),
          O = d.trim();
        if (!O.startsWith("--"))
          throw this.#e.create(
            `Invalid global-style: "${O}" is not a CSS custom property. Only CSS custom properties (starting with --) are allowed.`
          );
        const N = p.join(":").trim();
        N && o.push(`${O}:${N}`);
      }
      this.#O = o.join(";") + ";";
    }
  };
  _propertyChanged_components = (i) => {
    i !== void 0 &&
      i.split(",").forEach((u) => {
        const [o, c] = u.split(" as ").map((N) => N.trim()),
          d = Yb(o);
        if (d && o.includes(":"))
          throw this.#e.create(
            `"${o}" is not supported in components. Use  kebab "namespace-name" in components and the "aura" attribute on the component element instead.`
          );
        const p = d ? o : Qy(o),
          O = c || (d ? Gb(p) : o);
        if (O && !this.#y.has(O)) {
          this.#y.set(O, p);
          try {
            (Ql.registerComponentName(O, this),
              customElements.define(O, class extends Jy {}));
          } catch (N) {
            throw this.#e.create(`"${O}" is already registered. ${N}`);
          }
        }
      });
  };
  _propertyChanged_designSystem = (i) => {
    if (i !== void 0 && !Pb.has(i))
      throw this.#e.create(`Invalid design-system: ${i}`);
    this.#T = i;
  };
  _getComponentStandardName(i) {
    const u = i.localName,
      o = i.hasAttribute("aura"),
      c = this.#y.get(u);
    if (!c) throw this.#e.create(`"${u}" is not registered.`);
    return o && c.includes("/") ? c.replace("/", ":") : c;
  }
  get _compNames() {}
  connectedCallback() {
    if (
      (qa.trace("connectedCallback: called", `_uuid: ${this._uuid}`),
      this.hasChildNodes())
    )
      throw this.#e.create("Should not have child nodes");
    ((this.style.display ||= "none"),
      this.addEventListener(ze.lo.iframe.load, this.#N),
      this.addEventListener(ze.lo.iframe.error, this.#C),
      this.addEventListener(ze.lo.iframe.logout, this.#R),
      this.addEventListener(ze.lo.iframe.auth.redirect, this.#x),
      (this.#r = new Zy(this, this.#j, this.#H)));
  }
  disconnectedCallback() {
    (qa.trace("disconnectedCallback: called", `_uuid: ${this._uuid}`),
      this.#b(Wt.sessionTerminated),
      this.#S(),
      this.#t.destroy(),
      this.removeEventListener(ze.lo.iframe.load, this.#N),
      this.removeEventListener(ze.lo.iframe.error, this.#C),
      this.removeEventListener(ze.lo.iframe.logout, this.#R),
      this.removeEventListener(ze.lo.iframe.auth.redirect, this.#x),
      this.#r?.disconnect());
  }
  connectedMoveCallback() {}
}
Ut.level = "debug";
window.customElements.define("lightning-out-application", sf);
const iy = "acc.context.set",
  e1 = "acc.context.result",
  t1 = "acc.open",
  n1 = "acc.close",
  a1 = "acc.execute",
  i1 = "acc.result",
  l1 = "accbridge",
  ly = new WeakMap();
let ry = 0;
function Fy() {
  return ((ry += 1), `req-${ry}`);
}
function r1(l, i) {
  if (!l.pendingContext || l.pendingContext.requestId !== i.requestId) return;
  const u = i.payload?.error;
  if (u) {
    l.rejectPendingContext(u.message ?? "setAgentforceContext failed");
    return;
  }
  const o = i.payload?.success;
  if (o?.status !== !0) {
    l.rejectPendingContext(
      "setAgentforceContext: result envelope missing success"
    );
    return;
  }
  const c = typeof o.applied == "number" ? o.applied : 0,
    { resolve: d } = l.pendingContext;
  ((l.pendingContext = null), d({ applied: c }));
}
function u1(l) {
  return typeof l == "object" && l !== null && l.status === !0;
}
function s1(l, i) {
  const u = i.requestId;
  if (u === void 0) return;
  const o = l.pendingOperations.get(u);
  if (!o) return;
  l.pendingOperations.delete(u);
  const c = i.payload?.error;
  if (c) {
    o.reject(new Error(c.message ?? "acc operation failed"));
    return;
  }
  const d = i.payload?.success;
  if (!u1(d)) {
    o.reject(new Error("acc operation: result envelope missing success"));
    return;
  }
  o.resolve(d);
}
function o1(l) {
  return typeof l == "object" && l !== null;
}
function c1(l) {
  if (typeof l != "string") return;
  let i;
  try {
    i = JSON.parse(l);
  } catch {
    return;
  }
  return o1(i) ? i : void 0;
}
function f1(l) {
  return (i) => {
    const u = c1(i.detail);
    !u ||
      typeof u.kind != "string" ||
      (u.kind === e1 ? r1(l, u) : u.kind === i1 && s1(l, u));
  };
}
function $y(l) {
  const i = l?.chatClientComponent;
  if (!i)
    throw new Error(
      "agentforceBridge: embed.chatClientComponent missing — call embedAgentforceClient(...) first"
    );
  const u = ly.get(i);
  if (u) return u;
  const o = {
    host: i,
    loApp: l.loApp,
    pendingContext: null,
    pendingOperations: new Map(),
    teardownObserver: null,
    rejectPendingContext: (c) => {
      if (!o.pendingContext) return;
      const { reject: d } = o.pendingContext;
      ((o.pendingContext = null), d(new Error(c)));
    },
    rejectPendingOperations: (c) => {
      if (o.pendingOperations.size === 0) return;
      const d = [...o.pendingOperations.values()];
      (o.pendingOperations.clear(),
        d.forEach(({ reject: p }) => p(new Error(c))));
    }
  };
  return (i.addEventListener(l1, f1(o)), ly.set(i, o), o);
}
function Py(l) {
  if (l.teardownObserver) return;
  const i = l.loApp?.ownerDocument?.documentElement;
  if (!i) return;
  const u = new MutationObserver(() => {
    l.loApp.isConnected ||
      (l.rejectPendingContext(
        "setAgentforceContext: embed torn down before variables applied"
      ),
      l.rejectPendingOperations(
        "acc operation: embed torn down before it completed"
      ),
      u.disconnect(),
      (l.teardownObserver = null));
  });
  (u.observe(i, { childList: !0, subtree: !0 }), (l.teardownObserver = u));
}
function d1(l, i, u) {
  const o = $y(l),
    { host: c } = o;
  if (!u?.awaitApplied) {
    (o.rejectPendingContext(
      "setAgentforceContext: superseded by a fire-and-forget call"
    ),
      (c.bridgeRequest = { kind: iy, payload: { variables: i } }));
    return;
  }
  (o.rejectPendingContext(
    "setAgentforceContext: superseded by a later awaited call"
  ),
    Py(o));
  const d = Fy(),
    p = new Promise((O, N) => {
      o.pendingContext = { requestId: d, resolve: O, reject: N };
    });
  return (
    (c.bridgeRequest = { kind: iy, requestId: d, payload: { variables: i } }),
    p
  );
}
function of(l, i, u) {
  const o = $y(l);
  Py(o);
  const c = Fy(),
    d = new Promise((p, O) => {
      o.pendingOperations.set(c, { resolve: p, reject: O });
    });
  return ((o.host.bridgeRequest = { kind: i, requestId: c, payload: u }), d);
}
function h1(l, i) {
  return of(l, t1, i ? { botId: i } : {});
}
function m1(l) {
  return of(l, n1, {});
}
function p1(l, i, u) {
  return of(l, a1, { utterance: i, botId: u });
}
function cf(l) {
  const i = l;
  return (
    (i.setContext = (u, o) => d1(l, u, o)),
    (i.open = (u) => h1(l, u)),
    (i.close = () => m1(l)),
    (i.execute = (u, o) => p1(l, u, o)),
    i
  );
}
const uy = "agentforce-client-injected-styles",
  y1 = `
:root {
    --minimized-iframe-width: 180px !important;
    --minimized-iframe-height: 70px !important;
}

.acc-container:has(> .acc-frame.inline) {
    height: 100%;
    width: 100%;
}

.sds-overrides {
  width: auto;
}

.acc-container > .acc-frame {
    display: block;
    position: fixed;
    background: transparent;
    border: none;
    outline: none;
    border-radius: 20px;
    bottom: 24px;
    right: 24px;
    height: 0 !important;
    width: 0 !important;
    max-width: calc(100vw - 4rem);
    max-height: calc(100dvh - 4rem);
    z-index: 999;
}

.acc-container > .acc-frame.inline,
.acc-container > .acc-frame.inline.maximize {
    height: 100% !important;
    width: 100% !important;
    position: static;
    bottom: 0;
    right: 0;
    max-height: 100%;
    max-width: 100%;
    box-shadow: none;
    border-radius: 0;
}

.acc-container > .acc-frame.inline:not(.maximize) {
    width: var(--acc-width, auto) !important;
    height: var(--acc-height, auto) !important;
}

.acc-container > .acc-frame.initial {
    height: var(--minimized-iframe-height, 56px) !important;
    width: var(--minimized-iframe-width, 145px) !important;
    transition: all 0s ease;
}

.acc-container > .acc-frame.minimize {
    height: var(--minimized-iframe-height, 56px) !important;
    width: var(--minimized-iframe-width, 145px) !important;
    transition: width 0.25s ease-in-out, height 0.25s ease-in-out;
}

.acc-container > .acc-frame.maximize {
    width: 450px !important;
    height: 700px !important;
    background: #ffffff;
    box-shadow: 0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 12px -2px rgba(0, 0, 0, 0.05),
        0 0 2px 0 rgba(0, 0, 0, 0.05), 0 20px 45px -5px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
}

.acc-container > lightning-out-application {
    background: transparent;
}

@media (max-width: 639px) {
    .acc-container > .acc-frame.maximize {
        bottom: 0;
        right: 0;
        width: 100% !important;
        height: 100vh !important;
        height: 100dvh !important;
        border-radius: 0;
        max-width: 100%;
        max-height: 100vh;
        overflow-y: auto;
        overflow-x: hidden;
        -webkit-overflow-scrolling: touch;
        transition: height 0.2s ease-in-out;
    }
}
`;
function g1(l = "") {
  if (document.getElementById(uy)) return;
  const i = document.createElement("style");
  ((i.id = uy),
    (i.textContent =
      y1 +
      (l
        ? `
` + l
        : "")),
    document.head.appendChild(i));
}
const Lc = Object.freeze({
    ACC_MAXIMIZE: "accmaximize",
    ACC_MINIMIZE: "accminimize",
    ACC_READY: "accready"
  }),
  v1 = Object.freeze({ MINIMIZED_HEIGHT: "56px" });
function sy(l) {
  return typeof l == "number" ? `${l}px` : l;
}
function E1(l) {
  if (l === Hu.INLINE || l === Hu.FLOATING) return l;
}
function b1(l) {
  const i = l?.renderingConfig ?? {},
    u = E1(i.mode) ?? Hu.FLOATING,
    o = u !== Hu.INLINE;
  return { mode: u, isFloating: o, renderingConfig: i };
}
function S1(l, { width: i, height: u }) {
  if ((i != null && l.style.setProperty("--acc-width", sy(i)), u != null)) {
    const o = sy(u);
    (l.style.setProperty("--acc-height", o),
      l.style.setProperty("--agentic-chat-container-height", o));
  }
}
function T1() {
  const l = document.createElement(uf);
  return (l.classList.add("acc-frame"), l);
}
function O1(l, i, u) {
  ((l.style.opacity = "0"),
    (l.style.pointerEvents = "none"),
    l.style.setProperty("--agentic-chat-container-height", "100vh"),
    i.isFloating
      ? (l.classList.add("floating"),
        l.classList.remove("maximize", "minimize"),
        l.classList.add("initial"))
      : (l.classList.add("inline"), S1(u, i.renderingConfig)));
}
function A1(l, i, u, o) {
  const c = () => {
    ((l.style.opacity = ""),
      (l.style.pointerEvents = ""),
      o && ((o.style.opacity = ""), (o.style.pointerEvents = "")));
  };
  if ((l.addEventListener(Lc.ACC_READY, c), !u)) return;
  const d = () => {
      (l.classList.remove("initial", "minimize"), l.classList.add("maximize"));
    },
    p = () => {
      (l.classList.remove("maximize"),
        l.classList.add("minimize"),
        i.style.setProperty(
          "--agentic-chat-container-height",
          v1.MINIMIZED_HEIGHT
        ));
    };
  (l.addEventListener(Lc.ACC_MAXIMIZE, d),
    l.addEventListener(Lc.ACC_MINIMIZE, p));
}
function _1(l, i, u) {
  g1();
  const o = { ...(i ?? {}) },
    c = b1(o),
    d = T1();
  return (
    (d.configuration = o),
    (d.bridgeRequest = null),
    O1(d, c, l),
    A1(d, l, c.isFloating, u),
    l.appendChild(d),
    d
  );
}
const jc = Object.freeze({
  CHECK_INTERVAL_MS: 6e4,
  SKIP_THRESHOLD_SECONDS: 600,
  REFRESH_THRESHOLD_SECONDS: 300
});
function N1(l) {
  const i = {
    onFrontdoorUrlRequired: l.onFrontdoorUrlRequired,
    checkIntervalMs: l.checkIntervalMs ?? jc.CHECK_INTERVAL_MS,
    skipThresholdSeconds: l.skipThresholdSeconds ?? jc.SKIP_THRESHOLD_SECONDS,
    refreshThresholdSeconds:
      l.refreshThresholdSeconds ?? jc.REFRESH_THRESHOLD_SECONDS
  };
  if (
    i.onFrontdoorUrlRequired !== void 0 &&
    typeof i.onFrontdoorUrlRequired != "function"
  )
    throw new Error(
      "Agentforce Conversation Client: sessionManagement.onFrontdoorUrlRequired must be a function"
    );
  if (!Number.isFinite(i.checkIntervalMs) || i.checkIntervalMs <= 0)
    throw new Error(
      "Agentforce Conversation Client: sessionManagement.checkIntervalMs must be greater than 0"
    );
  if (!Number.isFinite(i.skipThresholdSeconds) || i.skipThresholdSeconds <= 0)
    throw new Error(
      "Agentforce Conversation Client: sessionManagement.skipThresholdSeconds must be greater than 0"
    );
  if (
    !Number.isFinite(i.refreshThresholdSeconds) ||
    i.refreshThresholdSeconds < 0 ||
    i.refreshThresholdSeconds >= i.skipThresholdSeconds
  )
    throw new Error(
      "Agentforce Conversation Client: sessionManagement.refreshThresholdSeconds must be between 0 and skipThresholdSeconds"
    );
  return i;
}
function oy(l) {
  const i = l;
  return (
    typeof i.sessionExpiry == "function" &&
    typeof i.sessionRefresh == "function" &&
    "frontdoorUrl" in l
  );
}
function C1(l, i, u, o, c) {
  let d,
    p = !1,
    O = !1,
    N = !1,
    M;
  const C = () => {
    ((O = !0), d !== void 0 && (window.clearTimeout(d), (d = void 0)));
  };
  l.addEventListener("lo.application.logout", C);
  const S = (I, F) => {
      (console.error(`Agentforce Conversation Client: ${F}`, I),
        c?.({ type: "lo.session.error", detail: I }));
    },
    D = (I) => {
      if (
        !(N || !o) &&
        ((N = !0),
        i.dispatchEvent(new CustomEvent(Bb, { detail: I, bubbles: !0 })),
        !!o.onFrontdoorUrlRequired)
      )
        try {
          const F = o.onFrontdoorUrlRequired(I);
          Promise.resolve(F).catch((ge) => {
            S(ge, "onFrontdoorUrlRequired rejected");
          });
        } catch (F) {
          S(F, "onFrontdoorUrlRequired threw");
        }
    },
    k = (I) => {
      if (u)
        throw new Error(
          "Agentforce Conversation Client: setFrontdoorUrl is not supported in org-url mode"
        );
      if (typeof I != "string" || !I)
        throw new Error(
          "Agentforce Conversation Client: setFrontdoorUrl requires a non-empty URL"
        );
      if (O) {
        console.warn(
          "Agentforce Conversation Client: ignoring frontdoor URL after logout"
        );
        return;
      }
      if (!oy(l))
        throw new Error(
          "Agentforce Conversation Client: Lightning Out session APIs are unavailable (frontdoorUrl)"
        );
      ((N = !1), (l.frontdoorUrl = I));
    };
  return (o && X(o), k);
  function X(I) {
    let F = !1;
    const ge = () => l.isConnected && i.isConnected,
      ne = async () => {
        if (((d = void 0), !O)) {
          if (!ge()) {
            if (F) {
              C();
              return;
            }
            j();
            return;
          }
          if (((F = !0), !M)) {
            C();
            return;
          }
          p = !0;
          try {
            let B;
            try {
              B = await M.sessionExpiry();
            } catch (xe) {
              D({ reason: "expiry-unavailable", error: xe });
              return;
            }
            if (B > I.skipThresholdSeconds) {
              N = !1;
              return;
            }
            if (B > I.refreshThresholdSeconds)
              try {
                (await M.sessionRefresh(), (N = !1));
                return;
              } catch (xe) {
                D({ reason: "refresh-failed", ttlSeconds: B, error: xe });
                return;
              }
            D({ reason: "expired", ttlSeconds: B });
          } finally {
            ((p = !1), j());
          }
        }
      };
    function j() {
      if (!(O || d !== void 0 || p)) {
        if (!ge() && F) {
          C();
          return;
        }
        d = window.setTimeout(() => {
          ne();
        }, I.checkIntervalMs);
      }
    }
    l.addEventListener("lo.application.ready", () => {
      if (!O) {
        if (!oy(l)) {
          (S(
            new Error(
              "Lightning Out session APIs unavailable (sessionExpiry / sessionRefresh / frontdoorUrl)"
            ),
            "session keepalive disabled"
          ),
            C());
          return;
        }
        ((M = l), j());
      }
    });
  }
}
function R1(l, i, u, o, c, d, p, O) {
  const N = new sf();
  (i && N.setAttribute("org-url", i),
    N.setAttribute("components", Hb),
    N.setAttribute(jb, "acc"),
    u && N.setAttribute("app-id", u),
    o && N.setAttribute("frontdoor-url", o),
    c && N.setAttribute("site-prefix", c),
    (N.style.opacity = "0"),
    (N.style.pointerEvents = "none"),
    x1(N, p, O));
  const M = C1(N, l, !!i, d, p);
  return (l.appendChild(N), { loApp: N, setFrontdoorUrl: M });
}
function x1(l, i, u) {
  (l.addEventListener("lo.application.ready", (o) => {
    const c = o.detail;
    (console.log(
      "Agentforce Conversation Client: Lightning Out ready",
      c ?? ""
    ),
      u?.(c));
  }),
    l.addEventListener("lo.application.error", (o) => {
      const c = o.detail;
      (console.error("Agentforce Conversation Client: Lightning Out error:", c),
        i?.({ type: "lo.application.error", detail: c }));
    }),
    l.addEventListener("lo.iframe.error", (o) => {
      const c = o.detail;
      (console.error(
        "Agentforce Conversation Client: Lightning Out iframe error:",
        c
      ),
        i?.({ type: "lo.iframe.error", detail: c }));
    }));
}
function D1(l) {
  return l instanceof HTMLElement
    ? l
    : typeof l == "string"
      ? document.querySelector(l)
      : null;
}
function w1(l, i) {
  const {
    salesforceOrigin: u,
    appId: o,
    frontdoorUrl: c,
    sitePrefix: d,
    agentforceClientConfig: p = {},
    sessionManagement: O,
    onError: N,
    onReady: M
  } = i;
  l.classList.add("acc-container");
  const { loApp: C, setFrontdoorUrl: S } = R1(l, u, o, c, d, O, N, M),
    D = _1(l, p, C);
  return cf({ loApp: C, chatClientComponent: D, setFrontdoorUrl: S });
}
function M1(l) {
  const {
    container: i,
    salesforceOrigin: u,
    appId: o,
    frontdoorUrl: c,
    sitePrefix: d,
    agentforceClientConfig: p = {},
    sessionManagement: O,
    onError: N,
    onReady: M
  } = l ?? {};
  if (!i)
    throw new Error("Agentforce Conversation Client: container is required");
  if (!u && !c)
    throw new Error(
      "Agentforce Conversation Client: salesforceOrigin or frontdoorUrl is required"
    );
  const C = !!c && !u;
  if (O && !C)
    throw new Error(
      "Agentforce Conversation Client: sessionManagement requires frontdoorUrl-only mode"
    );
  const S = C ? N1(O ?? {}) : void 0,
    D = D1(i);
  if (!D)
    throw new Error(
      `Agentforce Conversation Client: container not found: ${i}`
    );
  return w1(D, {
    salesforceOrigin: u,
    appId: o,
    frontdoorUrl: c,
    sitePrefix: d,
    agentforceClientConfig: p,
    sessionManagement: S,
    onError: N,
    onReady: M
  });
}
const cy = "agentforce-conversation-client-global-host",
  Xc = 'lightning-out-application[data-lo="acc"]',
  wu = "__agentforceConversationClientSingleton",
  z1 = "inline";
function U1() {
  const l = window;
  return (l[wu] || (l[wu] = { initialized: !1 }), l[wu]);
}
function Zc() {
  return window[wu]?.embed;
}
function L1() {
  const l = document.querySelector(Xc);
  if (!l) return;
  const u = (l.closest(".acc-container") ?? l.parentElement)?.querySelector(uf);
  if (u) return cf({ chatClientComponent: u, loApp: l });
}
function j1() {
  let l = document.getElementById(cy);
  return (
    l ||
      ((l = document.createElement("div")),
      (l.id = cy),
      document.body.appendChild(l)),
    l
  );
}
function H1() {
  return { salesforceOrigin: globalThis.SFDC_ENV?.orgUrl };
}
function B1(l) {
  return Object.fromEntries(Object.entries(l).filter(([, i]) => i != null));
}
function q1(l) {
  function i(u, o = {}, c, d) {
    if (!u.agentId)
      throw new Error(
        "AgentforceConversationClient requires agentId. Pass flat props only (agentId, agentLabel, inline, headerEnabled, showHeaderIcon, width, height, styleTokens)."
      );
    const p = u.renderingConfig?.mode === z1;
    if (p && !c) return;
    const O = U1();
    if (O.initialized || O.initPromise) return;
    const N = (D) => {
        if (O.initialized) return;
        if (document.querySelector(Xc)) {
          const X = L1();
          X && ((O.embed = X), (O.initialized = !0));
          return;
        }
        const k = p ? c : j1();
        try {
          const X = !!D.frontdoorUrl,
            I = l({
              container: k,
              salesforceOrigin: X ? void 0 : D.salesforceOrigin,
              frontdoorUrl: D.frontdoorUrl,
              agentforceClientConfig: u,
              onReady: d?.onReady,
              onError: d?.onError
            });
          (I && (O.embed = cf(I)), (O.initialized = !0));
        } catch (X) {
          (document.querySelector(Xc)?.remove(),
            console.error(
              "AgentforceConversationClient: initialization failed",
              X
            ));
        }
      },
      M = (D) => {
        try {
          N(D);
        } catch (k) {
          (console.error(
            "AgentforceConversationClient: initialization failed",
            k
          ),
            (O.initialized = !1));
        }
      },
      C = { ...H1(), ...B1(o) };
    window.location.hostname === "localhost"
      ? (O.initPromise = fetch("/__lo/frontdoor")
          .then(async (D) => {
            if (!D.ok) {
              console.error("frontdoor fetch failed");
              return;
            }
            const { frontdoorUrl: k } = await D.json();
            M({ ...C, frontdoorUrl: C.frontdoorUrl ?? k });
          })
          .catch((D) => {
            console.error(
              "AgentforceConversationClient: failed to fetch frontdoor URL",
              D
            );
          })
          .finally(() => {
            O.initPromise = void 0;
          }))
      : (O.initPromise = Promise.resolve()
          .then(() => {
            M(C);
          })
          .catch((D) => {
            console.error(
              "AgentforceConversationClient: failed to embed Agentforce client",
              D
            );
          })
          .finally(() => {
            O.initPromise = void 0;
          }));
  }
  return { embedAcc: i };
}
const I1 = new Set(["then", "catch", "finally"]);
function V1(l, i) {
  return new Proxy(l, {
    get(u, o, c) {
      if (typeof o == "symbol" || I1.has(o)) {
        const d = Reflect.get(u, o, c);
        return typeof d == "function" ? d.bind(u) : d;
      }
      throw new TypeError(`\`${i}()\` returns a Promise — did you forget to await it?
Use \`const sdk = await ${i}();\` before accessing SDK methods.`);
    }
  });
}
const { freeze: G1, keys: Wy } = Object,
  { isArray: eg } = Array,
  { stringify: fy } = JSON,
  Y1 = WeakSet;
let Q1 = class {
    constructor(i) {
      this.value = i;
    }
    isOk() {
      return !0;
    }
    isErr() {
      return !this.isOk();
    }
  },
  k1 = class {
    constructor(i) {
      this.error = i;
    }
    isOk() {
      return !1;
    }
    isErr() {
      return !this.isOk();
    }
  };
const vn = (l) => new Q1(l),
  gn = (l) => new k1(l);
class X1 extends Error {
  constructor(i) {
    (super(i), (this.name = "DataNotFoundError"));
  }
}
function ot(l) {
  return ff(l)
    ? l.then((i) => i)
    : {
        then: (i, u) => {
          try {
            return ot(i(l));
          } catch (o) {
            return i === void 0 ? ot(l) : Kc(o);
          }
        }
      };
}
function Kc(l) {
  return ff(l)
    ? l.then((i) => i)
    : {
        then: (i, u) => {
          if (typeof u == "function")
            try {
              return ot(u(l));
            } catch (o) {
              return Kc(o);
            }
          return Kc(l);
        }
      };
}
function ff(l) {
  return typeof l?.then == "function";
}
function Jc(l) {
  if (
    (l && l.toJSON && typeof l.toJSON == "function" && (l = l.toJSON()),
    l === void 0)
  )
    return;
  if (typeof l == "number") return isFinite(l) ? "" + l : "null";
  if (typeof l != "object") return fy(l);
  let i, u;
  if (eg(l)) {
    for (u = "[", i = 0; i < l.length; i++)
      (i && (u += ","), (u += Jc(l[i]) || "null"));
    return u + "]";
  }
  if (l === null) return "null";
  const o = Wy(l).sort();
  for (u = "", i = 0; i < o.length; i++) {
    const c = o[i],
      d = Jc(l[c]);
    d && (u && (u += ","), (u += fy(c) + ":" + d));
  }
  return "{" + u + "}";
}
function Bl(l) {
  return l instanceof Error
    ? l
    : new Error(typeof l == "string" ? l : JSON.stringify(l));
}
var tg = ((l) => (
  (l[(l.Ok = 200)] = "Ok"),
  (l[(l.Created = 201)] = "Created"),
  (l[(l.NoContent = 204)] = "NoContent"),
  (l[(l.NotModified = 304)] = "NotModified"),
  (l[(l.BadRequest = 400)] = "BadRequest"),
  (l[(l.Unauthorized = 401)] = "Unauthorized"),
  (l[(l.Forbidden = 403)] = "Forbidden"),
  (l[(l.NotFound = 404)] = "NotFound"),
  (l[(l.ServerError = 500)] = "ServerError"),
  (l[(l.GatewayTimeout = 504)] = "GatewayTimeout"),
  l
))(tg || {});
function Z1(l) {
  switch (l) {
    case 200:
      return "OK";
    case 201:
      return "Created";
    case 304:
      return "Not Modified";
    case 400:
      return "Bad Request";
    case 404:
      return "Not Found";
    case 500:
      return "Server Error";
    default:
      return `Unexpected HTTP Status Code: ${l}`;
  }
}
class K1 extends Error {
  constructor(i, u, o) {
    (super(),
      (this.status = i),
      (this.body = u),
      (this.headers = o || {}),
      (this.ok = i >= 200 && this.status <= 299),
      (this.statusText = Z1(i)));
  }
}
const dy = new Y1();
function qi(l) {
  if (!(typeof l != "object" || l === null || dy.has(l))) {
    if ((dy.add(l), eg(l)))
      for (let i = 0, u = l.length; i < u; i += 1) qi(l[i]);
    else {
      const i = Wy(l);
      for (let u = 0, o = i.length; u < o; u += 1) qi(l[i[u]]);
    }
    G1(l);
  }
}
class ng extends Error {
  constructor(i) {
    (super(), (this.data = i), (this.type = "user-visible"));
  }
}
function J1(l) {
  return l instanceof Error && "type" in l && l.type === "user-visible";
}
function Mu(l, i) {
  if (!!!l) throw new Error(i);
}
const F1 = 10,
  ag = 2;
function df(l) {
  return Yu(l, []);
}
function Yu(l, i) {
  switch (typeof l) {
    case "string":
      return JSON.stringify(l);
    case "function":
      return l.name ? `[function ${l.name}]` : "[function]";
    case "object":
      return $1(l, i);
    default:
      return String(l);
  }
}
function $1(l, i) {
  if (l === null) return "null";
  if (i.includes(l)) return "[Circular]";
  const u = [...i, l];
  if (P1(l)) {
    const o = l.toJSON();
    if (o !== l) return typeof o == "string" ? o : Yu(o, u);
  } else if (Array.isArray(l)) return eS(l, u);
  return W1(l, u);
}
function P1(l) {
  return typeof l.toJSON == "function";
}
function W1(l, i) {
  const u = Object.entries(l);
  return u.length === 0
    ? "{}"
    : i.length > ag
      ? "[" + tS(l) + "]"
      : "{ " + u.map(([c, d]) => c + ": " + Yu(d, i)).join(", ") + " }";
}
function eS(l, i) {
  if (l.length === 0) return "[]";
  if (i.length > ag) return "[Array]";
  const u = Math.min(F1, l.length),
    o = l.length - u,
    c = [];
  for (let d = 0; d < u; ++d) c.push(Yu(l[d], i));
  return (
    o === 1
      ? c.push("... 1 more item")
      : o > 1 && c.push(`... ${o} more items`),
    "[" + c.join(", ") + "]"
  );
}
function tS(l) {
  const i = Object.prototype.toString
    .call(l)
    .replace(/^\[object /, "")
    .replace(/]$/, "");
  if (i === "Object" && typeof l.constructor == "function") {
    const u = l.constructor.name;
    if (typeof u == "string" && u !== "") return u;
  }
  return i;
}
const nS = globalThis.process && !0,
  aS = nS
    ? function (i, u) {
        return i instanceof u;
      }
    : function (i, u) {
        if (i instanceof u) return !0;
        if (typeof i == "object" && i !== null) {
          var o;
          const c = u.prototype[Symbol.toStringTag],
            d =
              Symbol.toStringTag in i
                ? i[Symbol.toStringTag]
                : (o = i.constructor) === null || o === void 0
                  ? void 0
                  : o.name;
          if (c === d) {
            const p = df(i);
            throw new Error(`Cannot use ${c} "${p}" from another module or realm.

Ensure that there is only one instance of "graphql" in the node_modules
directory. If different versions of "graphql" are the dependencies of other
relied on modules, use "resolutions" to ensure only one version is installed.

https://yarnpkg.com/en/docs/selective-version-resolutions

Duplicate "graphql" modules cannot be used at the same time since different
versions may have different capabilities and behavior. The data from one
version used in the function from another could produce confusing and
spurious results.`);
          }
        }
        return !1;
      };
class ig {
  constructor(i, u = "GraphQL request", o = { line: 1, column: 1 }) {
    (typeof i == "string" ||
      Mu(!1, `Body must be a string. Received: ${df(i)}.`),
      (this.body = i),
      (this.name = u),
      (this.locationOffset = o),
      this.locationOffset.line > 0 ||
        Mu(!1, "line in locationOffset is 1-indexed and must be positive."),
      this.locationOffset.column > 0 ||
        Mu(!1, "column in locationOffset is 1-indexed and must be positive."));
  }
  get [Symbol.toStringTag]() {
    return "Source";
  }
}
function iS(l) {
  return aS(l, ig);
}
function lS(l, i) {
  if (!!!l) throw new Error("Unexpected invariant triggered.");
}
const rS = /\r\n|[\n\r]/g;
function Fc(l, i) {
  let u = 0,
    o = 1;
  for (const c of l.body.matchAll(rS)) {
    if ((typeof c.index == "number" || lS(!1), c.index >= i)) break;
    ((u = c.index + c[0].length), (o += 1));
  }
  return { line: o, column: i + 1 - u };
}
function uS(l) {
  return lg(l.source, Fc(l.source, l.start));
}
function lg(l, i) {
  const u = l.locationOffset.column - 1,
    o = "".padStart(u) + l.body,
    c = i.line - 1,
    d = l.locationOffset.line - 1,
    p = i.line + d,
    O = i.line === 1 ? u : 0,
    N = i.column + O,
    M = `${l.name}:${p}:${N}
`,
    C = o.split(/\r\n|[\n\r]/g),
    S = C[c];
  if (S.length > 120) {
    const D = Math.floor(N / 80),
      k = N % 80,
      X = [];
    for (let I = 0; I < S.length; I += 80) X.push(S.slice(I, I + 80));
    return (
      M +
      hy([
        [`${p} |`, X[0]],
        ...X.slice(1, D + 1).map((I) => ["|", I]),
        ["|", "^".padStart(k)],
        ["|", X[D + 1]]
      ])
    );
  }
  return (
    M +
    hy([
      [`${p - 1} |`, C[c - 1]],
      [`${p} |`, S],
      ["|", "^".padStart(N)],
      [`${p + 1} |`, C[c + 1]]
    ])
  );
}
function hy(l) {
  const i = l.filter(([o, c]) => c !== void 0),
    u = Math.max(...i.map(([o]) => o.length));
  return i.map(([o, c]) => o.padStart(u) + (c ? " " + c : "")).join(`
`);
}
var $;
(function (l) {
  ((l.NAME = "Name"),
    (l.DOCUMENT = "Document"),
    (l.OPERATION_DEFINITION = "OperationDefinition"),
    (l.VARIABLE_DEFINITION = "VariableDefinition"),
    (l.SELECTION_SET = "SelectionSet"),
    (l.FIELD = "Field"),
    (l.ARGUMENT = "Argument"),
    (l.FRAGMENT_SPREAD = "FragmentSpread"),
    (l.INLINE_FRAGMENT = "InlineFragment"),
    (l.FRAGMENT_DEFINITION = "FragmentDefinition"),
    (l.VARIABLE = "Variable"),
    (l.INT = "IntValue"),
    (l.FLOAT = "FloatValue"),
    (l.STRING = "StringValue"),
    (l.BOOLEAN = "BooleanValue"),
    (l.NULL = "NullValue"),
    (l.ENUM = "EnumValue"),
    (l.LIST = "ListValue"),
    (l.OBJECT = "ObjectValue"),
    (l.OBJECT_FIELD = "ObjectField"),
    (l.DIRECTIVE = "Directive"),
    (l.NAMED_TYPE = "NamedType"),
    (l.LIST_TYPE = "ListType"),
    (l.NON_NULL_TYPE = "NonNullType"),
    (l.SCHEMA_DEFINITION = "SchemaDefinition"),
    (l.OPERATION_TYPE_DEFINITION = "OperationTypeDefinition"),
    (l.SCALAR_TYPE_DEFINITION = "ScalarTypeDefinition"),
    (l.OBJECT_TYPE_DEFINITION = "ObjectTypeDefinition"),
    (l.FIELD_DEFINITION = "FieldDefinition"),
    (l.INPUT_VALUE_DEFINITION = "InputValueDefinition"),
    (l.INTERFACE_TYPE_DEFINITION = "InterfaceTypeDefinition"),
    (l.UNION_TYPE_DEFINITION = "UnionTypeDefinition"),
    (l.ENUM_TYPE_DEFINITION = "EnumTypeDefinition"),
    (l.ENUM_VALUE_DEFINITION = "EnumValueDefinition"),
    (l.INPUT_OBJECT_TYPE_DEFINITION = "InputObjectTypeDefinition"),
    (l.DIRECTIVE_DEFINITION = "DirectiveDefinition"),
    (l.SCHEMA_EXTENSION = "SchemaExtension"),
    (l.SCALAR_TYPE_EXTENSION = "ScalarTypeExtension"),
    (l.OBJECT_TYPE_EXTENSION = "ObjectTypeExtension"),
    (l.INTERFACE_TYPE_EXTENSION = "InterfaceTypeExtension"),
    (l.UNION_TYPE_EXTENSION = "UnionTypeExtension"),
    (l.ENUM_TYPE_EXTENSION = "EnumTypeExtension"),
    (l.INPUT_OBJECT_TYPE_EXTENSION = "InputObjectTypeExtension"));
})($ || ($ = {}));
var w;
(function (l) {
  ((l.SOF = "<SOF>"),
    (l.EOF = "<EOF>"),
    (l.BANG = "!"),
    (l.DOLLAR = "$"),
    (l.AMP = "&"),
    (l.PAREN_L = "("),
    (l.PAREN_R = ")"),
    (l.SPREAD = "..."),
    (l.COLON = ":"),
    (l.EQUALS = "="),
    (l.AT = "@"),
    (l.BRACKET_L = "["),
    (l.BRACKET_R = "]"),
    (l.BRACE_L = "{"),
    (l.PIPE = "|"),
    (l.BRACE_R = "}"),
    (l.NAME = "Name"),
    (l.INT = "Int"),
    (l.FLOAT = "Float"),
    (l.STRING = "String"),
    (l.BLOCK_STRING = "BlockString"),
    (l.COMMENT = "Comment"));
})(w || (w = {}));
function sS(l) {
  return typeof l == "object" && l !== null;
}
function oS(l) {
  const i = l[0];
  return i == null || "kind" in i || "length" in i
    ? {
        nodes: i,
        source: l[1],
        positions: l[2],
        path: l[3],
        originalError: l[4],
        extensions: l[5]
      }
    : i;
}
class hf extends Error {
  constructor(i, ...u) {
    var o, c, d;
    const {
      nodes: p,
      source: O,
      positions: N,
      path: M,
      originalError: C,
      extensions: S
    } = oS(u);
    (super(i),
      (this.name = "GraphQLError"),
      (this.path = M ?? void 0),
      (this.originalError = C ?? void 0),
      (this.nodes = my(Array.isArray(p) ? p : p ? [p] : void 0)));
    const D = my(
      (o = this.nodes) === null || o === void 0
        ? void 0
        : o.map((X) => X.loc).filter((X) => X != null)
    );
    ((this.source =
      O ??
      (D == null || (c = D[0]) === null || c === void 0 ? void 0 : c.source)),
      (this.positions = N ?? D?.map((X) => X.start)),
      (this.locations =
        N && O
          ? N.map((X) => Fc(O, X))
          : D?.map((X) => Fc(X.source, X.start))));
    const k = sS(C?.extensions) ? C?.extensions : void 0;
    ((this.extensions =
      (d = S ?? k) !== null && d !== void 0 ? d : Object.create(null)),
      Object.defineProperties(this, {
        message: { writable: !0, enumerable: !0 },
        name: { enumerable: !1 },
        nodes: { enumerable: !1 },
        source: { enumerable: !1 },
        positions: { enumerable: !1 },
        originalError: { enumerable: !1 }
      }),
      C != null && C.stack
        ? Object.defineProperty(this, "stack", {
            value: C.stack,
            writable: !0,
            configurable: !0
          })
        : Error.captureStackTrace
          ? Error.captureStackTrace(this, hf)
          : Object.defineProperty(this, "stack", {
              value: Error().stack,
              writable: !0,
              configurable: !0
            }));
  }
  get [Symbol.toStringTag]() {
    return "GraphQLError";
  }
  toString() {
    let i = this.message;
    if (this.nodes)
      for (const u of this.nodes)
        u.loc &&
          (i +=
            `

` + uS(u.loc));
    else if (this.source && this.locations)
      for (const u of this.locations)
        i +=
          `

` + lg(this.source, u);
    return i;
  }
  toJSON() {
    const i = { message: this.message };
    return (
      this.locations != null && (i.locations = this.locations),
      this.path != null && (i.path = this.path),
      this.extensions != null &&
        Object.keys(this.extensions).length > 0 &&
        (i.extensions = this.extensions),
      i
    );
  }
}
function my(l) {
  return l === void 0 || l.length === 0 ? void 0 : l;
}
function et(l, i, u) {
  return new hf(`Syntax Error: ${u}`, { source: l, positions: [i] });
}
class cS {
  constructor(i, u, o) {
    ((this.start = i.start),
      (this.end = u.end),
      (this.startToken = i),
      (this.endToken = u),
      (this.source = o));
  }
  get [Symbol.toStringTag]() {
    return "Location";
  }
  toJSON() {
    return { start: this.start, end: this.end };
  }
}
class rg {
  constructor(i, u, o, c, d, p) {
    ((this.kind = i),
      (this.start = u),
      (this.end = o),
      (this.line = c),
      (this.column = d),
      (this.value = p),
      (this.prev = null),
      (this.next = null));
  }
  get [Symbol.toStringTag]() {
    return "Token";
  }
  toJSON() {
    return {
      kind: this.kind,
      value: this.value,
      line: this.line,
      column: this.column
    };
  }
}
const ug = {
    Name: [],
    Document: ["definitions"],
    OperationDefinition: [
      "name",
      "variableDefinitions",
      "directives",
      "selectionSet"
    ],
    VariableDefinition: ["variable", "type", "defaultValue", "directives"],
    Variable: ["name"],
    SelectionSet: ["selections"],
    Field: ["alias", "name", "arguments", "directives", "selectionSet"],
    Argument: ["name", "value"],
    FragmentSpread: ["name", "directives"],
    InlineFragment: ["typeCondition", "directives", "selectionSet"],
    FragmentDefinition: [
      "name",
      "variableDefinitions",
      "typeCondition",
      "directives",
      "selectionSet"
    ],
    IntValue: [],
    FloatValue: [],
    StringValue: [],
    BooleanValue: [],
    NullValue: [],
    EnumValue: [],
    ListValue: ["values"],
    ObjectValue: ["fields"],
    ObjectField: ["name", "value"],
    Directive: ["name", "arguments"],
    NamedType: ["name"],
    ListType: ["type"],
    NonNullType: ["type"],
    SchemaDefinition: ["description", "directives", "operationTypes"],
    OperationTypeDefinition: ["type"],
    ScalarTypeDefinition: ["description", "name", "directives"],
    ObjectTypeDefinition: [
      "description",
      "name",
      "interfaces",
      "directives",
      "fields"
    ],
    FieldDefinition: ["description", "name", "arguments", "type", "directives"],
    InputValueDefinition: [
      "description",
      "name",
      "type",
      "defaultValue",
      "directives"
    ],
    InterfaceTypeDefinition: [
      "description",
      "name",
      "interfaces",
      "directives",
      "fields"
    ],
    UnionTypeDefinition: ["description", "name", "directives", "types"],
    EnumTypeDefinition: ["description", "name", "directives", "values"],
    EnumValueDefinition: ["description", "name", "directives"],
    InputObjectTypeDefinition: ["description", "name", "directives", "fields"],
    DirectiveDefinition: ["description", "name", "arguments", "locations"],
    SchemaExtension: ["directives", "operationTypes"],
    ScalarTypeExtension: ["name", "directives"],
    ObjectTypeExtension: ["name", "interfaces", "directives", "fields"],
    InterfaceTypeExtension: ["name", "interfaces", "directives", "fields"],
    UnionTypeExtension: ["name", "directives", "types"],
    EnumTypeExtension: ["name", "directives", "values"],
    InputObjectTypeExtension: ["name", "directives", "fields"]
  },
  fS = new Set(Object.keys(ug));
function py(l) {
  const i = l?.kind;
  return typeof i == "string" && fS.has(i);
}
var ji;
(function (l) {
  ((l.QUERY = "query"),
    (l.MUTATION = "mutation"),
    (l.SUBSCRIPTION = "subscription"));
})(ji || (ji = {}));
function $c(l) {
  return l === 9 || l === 32;
}
function Zl(l) {
  return l >= 48 && l <= 57;
}
function sg(l) {
  return (l >= 97 && l <= 122) || (l >= 65 && l <= 90);
}
function og(l) {
  return sg(l) || l === 95;
}
function dS(l) {
  return sg(l) || Zl(l) || l === 95;
}
function hS(l) {
  var i;
  let u = Number.MAX_SAFE_INTEGER,
    o = null,
    c = -1;
  for (let p = 0; p < l.length; ++p) {
    var d;
    const O = l[p],
      N = mS(O);
    N !== O.length &&
      ((o = (d = o) !== null && d !== void 0 ? d : p),
      (c = p),
      p !== 0 && N < u && (u = N));
  }
  return l
    .map((p, O) => (O === 0 ? p : p.slice(u)))
    .slice((i = o) !== null && i !== void 0 ? i : 0, c + 1);
}
function mS(l) {
  let i = 0;
  for (; i < l.length && $c(l.charCodeAt(i));) ++i;
  return i;
}
function pS(l, i) {
  const u = l.replace(/"""/g, '\\"""'),
    o = u.split(/\r\n|[\n\r]/g),
    c = o.length === 1,
    d =
      o.length > 1 &&
      o.slice(1).every((k) => k.length === 0 || $c(k.charCodeAt(0))),
    p = u.endsWith('\\"""'),
    O = l.endsWith('"') && !p,
    N = l.endsWith("\\"),
    M = O || N,
    C = !c || l.length > 70 || M || d || p;
  let S = "";
  const D = c && $c(l.charCodeAt(0));
  return (
    ((C && !D) || d) &&
      (S += `
`),
    (S += u),
    (C || M) &&
      (S += `
`),
    '"""' + S + '"""'
  );
}
class yS {
  constructor(i) {
    const u = new rg(w.SOF, 0, 0, 0, 0);
    ((this.source = i),
      (this.lastToken = u),
      (this.token = u),
      (this.line = 1),
      (this.lineStart = 0));
  }
  get [Symbol.toStringTag]() {
    return "Lexer";
  }
  advance() {
    return ((this.lastToken = this.token), (this.token = this.lookahead()));
  }
  lookahead() {
    let i = this.token;
    if (i.kind !== w.EOF)
      do
        if (i.next) i = i.next;
        else {
          const u = vS(this, i.end);
          ((i.next = u), (u.prev = i), (i = u));
        }
      while (i.kind === w.COMMENT);
    return i;
  }
}
function gS(l) {
  return (
    l === w.BANG ||
    l === w.DOLLAR ||
    l === w.AMP ||
    l === w.PAREN_L ||
    l === w.PAREN_R ||
    l === w.SPREAD ||
    l === w.COLON ||
    l === w.EQUALS ||
    l === w.AT ||
    l === w.BRACKET_L ||
    l === w.BRACKET_R ||
    l === w.BRACE_L ||
    l === w.PIPE ||
    l === w.BRACE_R
  );
}
function Ii(l) {
  return (l >= 0 && l <= 55295) || (l >= 57344 && l <= 1114111);
}
function Qu(l, i) {
  return cg(l.charCodeAt(i)) && fg(l.charCodeAt(i + 1));
}
function cg(l) {
  return l >= 55296 && l <= 56319;
}
function fg(l) {
  return l >= 56320 && l <= 57343;
}
function Ya(l, i) {
  const u = l.source.body.codePointAt(i);
  if (u === void 0) return w.EOF;
  if (u >= 32 && u <= 126) {
    const o = String.fromCodePoint(u);
    return o === '"' ? `'"'` : `"${o}"`;
  }
  return "U+" + u.toString(16).toUpperCase().padStart(4, "0");
}
function ke(l, i, u, o, c) {
  const d = l.line,
    p = 1 + u - l.lineStart;
  return new rg(i, u, o, d, p, c);
}
function vS(l, i) {
  const u = l.source.body,
    o = u.length;
  let c = i;
  for (; c < o;) {
    const d = u.charCodeAt(c);
    switch (d) {
      case 65279:
      case 9:
      case 32:
      case 44:
        ++c;
        continue;
      case 10:
        (++c, ++l.line, (l.lineStart = c));
        continue;
      case 13:
        (u.charCodeAt(c + 1) === 10 ? (c += 2) : ++c,
          ++l.line,
          (l.lineStart = c));
        continue;
      case 35:
        return ES(l, c);
      case 33:
        return ke(l, w.BANG, c, c + 1);
      case 36:
        return ke(l, w.DOLLAR, c, c + 1);
      case 38:
        return ke(l, w.AMP, c, c + 1);
      case 40:
        return ke(l, w.PAREN_L, c, c + 1);
      case 41:
        return ke(l, w.PAREN_R, c, c + 1);
      case 46:
        if (u.charCodeAt(c + 1) === 46 && u.charCodeAt(c + 2) === 46)
          return ke(l, w.SPREAD, c, c + 3);
        break;
      case 58:
        return ke(l, w.COLON, c, c + 1);
      case 61:
        return ke(l, w.EQUALS, c, c + 1);
      case 64:
        return ke(l, w.AT, c, c + 1);
      case 91:
        return ke(l, w.BRACKET_L, c, c + 1);
      case 93:
        return ke(l, w.BRACKET_R, c, c + 1);
      case 123:
        return ke(l, w.BRACE_L, c, c + 1);
      case 124:
        return ke(l, w.PIPE, c, c + 1);
      case 125:
        return ke(l, w.BRACE_R, c, c + 1);
      case 34:
        return u.charCodeAt(c + 1) === 34 && u.charCodeAt(c + 2) === 34
          ? _S(l, c)
          : SS(l, c);
    }
    if (Zl(d) || d === 45) return bS(l, c, d);
    if (og(d)) return NS(l, c);
    throw et(
      l.source,
      c,
      d === 39
        ? `Unexpected single quote character ('), did you mean to use a double quote (")?`
        : Ii(d) || Qu(u, c)
          ? `Unexpected character: ${Ya(l, c)}.`
          : `Invalid character: ${Ya(l, c)}.`
    );
  }
  return ke(l, w.EOF, o, o);
}
function ES(l, i) {
  const u = l.source.body,
    o = u.length;
  let c = i + 1;
  for (; c < o;) {
    const d = u.charCodeAt(c);
    if (d === 10 || d === 13) break;
    if (Ii(d)) ++c;
    else if (Qu(u, c)) c += 2;
    else break;
  }
  return ke(l, w.COMMENT, i, c, u.slice(i + 1, c));
}
function bS(l, i, u) {
  const o = l.source.body;
  let c = i,
    d = u,
    p = !1;
  if ((d === 45 && (d = o.charCodeAt(++c)), d === 48)) {
    if (((d = o.charCodeAt(++c)), Zl(d)))
      throw et(
        l.source,
        c,
        `Invalid number, unexpected digit after 0: ${Ya(l, c)}.`
      );
  } else ((c = Hc(l, c, d)), (d = o.charCodeAt(c)));
  if (
    (d === 46 &&
      ((p = !0),
      (d = o.charCodeAt(++c)),
      (c = Hc(l, c, d)),
      (d = o.charCodeAt(c))),
    (d === 69 || d === 101) &&
      ((p = !0),
      (d = o.charCodeAt(++c)),
      (d === 43 || d === 45) && (d = o.charCodeAt(++c)),
      (c = Hc(l, c, d)),
      (d = o.charCodeAt(c))),
    d === 46 || og(d))
  )
    throw et(
      l.source,
      c,
      `Invalid number, expected digit but got: ${Ya(l, c)}.`
    );
  return ke(l, p ? w.FLOAT : w.INT, i, c, o.slice(i, c));
}
function Hc(l, i, u) {
  if (!Zl(u))
    throw et(
      l.source,
      i,
      `Invalid number, expected digit but got: ${Ya(l, i)}.`
    );
  const o = l.source.body;
  let c = i + 1;
  for (; Zl(o.charCodeAt(c));) ++c;
  return c;
}
function SS(l, i) {
  const u = l.source.body,
    o = u.length;
  let c = i + 1,
    d = c,
    p = "";
  for (; c < o;) {
    const O = u.charCodeAt(c);
    if (O === 34) return ((p += u.slice(d, c)), ke(l, w.STRING, i, c + 1, p));
    if (O === 92) {
      p += u.slice(d, c);
      const N =
        u.charCodeAt(c + 1) === 117
          ? u.charCodeAt(c + 2) === 123
            ? TS(l, c)
            : OS(l, c)
          : AS(l, c);
      ((p += N.value), (c += N.size), (d = c));
      continue;
    }
    if (O === 10 || O === 13) break;
    if (Ii(O)) ++c;
    else if (Qu(u, c)) c += 2;
    else throw et(l.source, c, `Invalid character within String: ${Ya(l, c)}.`);
  }
  throw et(l.source, c, "Unterminated string.");
}
function TS(l, i) {
  const u = l.source.body;
  let o = 0,
    c = 3;
  for (; c < 12;) {
    const d = u.charCodeAt(i + c++);
    if (d === 125) {
      if (c < 5 || !Ii(o)) break;
      return { value: String.fromCodePoint(o), size: c };
    }
    if (((o = (o << 4) | ql(d)), o < 0)) break;
  }
  throw et(
    l.source,
    i,
    `Invalid Unicode escape sequence: "${u.slice(i, i + c)}".`
  );
}
function OS(l, i) {
  const u = l.source.body,
    o = yy(u, i + 2);
  if (Ii(o)) return { value: String.fromCodePoint(o), size: 6 };
  if (cg(o) && u.charCodeAt(i + 6) === 92 && u.charCodeAt(i + 7) === 117) {
    const c = yy(u, i + 8);
    if (fg(c)) return { value: String.fromCodePoint(o, c), size: 12 };
  }
  throw et(
    l.source,
    i,
    `Invalid Unicode escape sequence: "${u.slice(i, i + 6)}".`
  );
}
function yy(l, i) {
  return (
    (ql(l.charCodeAt(i)) << 12) |
    (ql(l.charCodeAt(i + 1)) << 8) |
    (ql(l.charCodeAt(i + 2)) << 4) |
    ql(l.charCodeAt(i + 3))
  );
}
function ql(l) {
  return l >= 48 && l <= 57
    ? l - 48
    : l >= 65 && l <= 70
      ? l - 55
      : l >= 97 && l <= 102
        ? l - 87
        : -1;
}
function AS(l, i) {
  const u = l.source.body;
  switch (u.charCodeAt(i + 1)) {
    case 34:
      return { value: '"', size: 2 };
    case 92:
      return { value: "\\", size: 2 };
    case 47:
      return { value: "/", size: 2 };
    case 98:
      return { value: "\b", size: 2 };
    case 102:
      return { value: "\f", size: 2 };
    case 110:
      return {
        value: `
`,
        size: 2
      };
    case 114:
      return { value: "\r", size: 2 };
    case 116:
      return { value: "	", size: 2 };
  }
  throw et(
    l.source,
    i,
    `Invalid character escape sequence: "${u.slice(i, i + 2)}".`
  );
}
function _S(l, i) {
  const u = l.source.body,
    o = u.length;
  let c = l.lineStart,
    d = i + 3,
    p = d,
    O = "";
  const N = [];
  for (; d < o;) {
    const M = u.charCodeAt(d);
    if (M === 34 && u.charCodeAt(d + 1) === 34 && u.charCodeAt(d + 2) === 34) {
      ((O += u.slice(p, d)), N.push(O));
      const C = ke(
        l,
        w.BLOCK_STRING,
        i,
        d + 3,
        hS(N).join(`
`)
      );
      return ((l.line += N.length - 1), (l.lineStart = c), C);
    }
    if (
      M === 92 &&
      u.charCodeAt(d + 1) === 34 &&
      u.charCodeAt(d + 2) === 34 &&
      u.charCodeAt(d + 3) === 34
    ) {
      ((O += u.slice(p, d)), (p = d + 1), (d += 4));
      continue;
    }
    if (M === 10 || M === 13) {
      ((O += u.slice(p, d)),
        N.push(O),
        M === 13 && u.charCodeAt(d + 1) === 10 ? (d += 2) : ++d,
        (O = ""),
        (p = d),
        (c = d));
      continue;
    }
    if (Ii(M)) ++d;
    else if (Qu(u, d)) d += 2;
    else throw et(l.source, d, `Invalid character within String: ${Ya(l, d)}.`);
  }
  throw et(l.source, d, "Unterminated string.");
}
function NS(l, i) {
  const u = l.source.body,
    o = u.length;
  let c = i + 1;
  for (; c < o;) {
    const d = u.charCodeAt(c);
    if (dS(d)) ++c;
    else break;
  }
  return ke(l, w.NAME, i, c, u.slice(i, c));
}
var Pc;
(function (l) {
  ((l.QUERY = "QUERY"),
    (l.MUTATION = "MUTATION"),
    (l.SUBSCRIPTION = "SUBSCRIPTION"),
    (l.FIELD = "FIELD"),
    (l.FRAGMENT_DEFINITION = "FRAGMENT_DEFINITION"),
    (l.FRAGMENT_SPREAD = "FRAGMENT_SPREAD"),
    (l.INLINE_FRAGMENT = "INLINE_FRAGMENT"),
    (l.VARIABLE_DEFINITION = "VARIABLE_DEFINITION"),
    (l.SCHEMA = "SCHEMA"),
    (l.SCALAR = "SCALAR"),
    (l.OBJECT = "OBJECT"),
    (l.FIELD_DEFINITION = "FIELD_DEFINITION"),
    (l.ARGUMENT_DEFINITION = "ARGUMENT_DEFINITION"),
    (l.INTERFACE = "INTERFACE"),
    (l.UNION = "UNION"),
    (l.ENUM = "ENUM"),
    (l.ENUM_VALUE = "ENUM_VALUE"),
    (l.INPUT_OBJECT = "INPUT_OBJECT"),
    (l.INPUT_FIELD_DEFINITION = "INPUT_FIELD_DEFINITION"));
})(Pc || (Pc = {}));
function CS(l, i) {
  const u = new RS(l, i),
    o = u.parseDocument();
  return (
    Object.defineProperty(o, "tokenCount", {
      enumerable: !1,
      value: u.tokenCount
    }),
    o
  );
}
class RS {
  constructor(i, u = {}) {
    const o = iS(i) ? i : new ig(i);
    ((this._lexer = new yS(o)), (this._options = u), (this._tokenCounter = 0));
  }
  get tokenCount() {
    return this._tokenCounter;
  }
  parseName() {
    const i = this.expectToken(w.NAME);
    return this.node(i, { kind: $.NAME, value: i.value });
  }
  parseDocument() {
    return this.node(this._lexer.token, {
      kind: $.DOCUMENT,
      definitions: this.many(w.SOF, this.parseDefinition, w.EOF)
    });
  }
  parseDefinition() {
    if (this.peek(w.BRACE_L)) return this.parseOperationDefinition();
    const i = this.peekDescription(),
      u = i ? this._lexer.lookahead() : this._lexer.token;
    if (u.kind === w.NAME) {
      switch (u.value) {
        case "schema":
          return this.parseSchemaDefinition();
        case "scalar":
          return this.parseScalarTypeDefinition();
        case "type":
          return this.parseObjectTypeDefinition();
        case "interface":
          return this.parseInterfaceTypeDefinition();
        case "union":
          return this.parseUnionTypeDefinition();
        case "enum":
          return this.parseEnumTypeDefinition();
        case "input":
          return this.parseInputObjectTypeDefinition();
        case "directive":
          return this.parseDirectiveDefinition();
      }
      if (i)
        throw et(
          this._lexer.source,
          this._lexer.token.start,
          "Unexpected description, descriptions are supported only on type definitions."
        );
      switch (u.value) {
        case "query":
        case "mutation":
        case "subscription":
          return this.parseOperationDefinition();
        case "fragment":
          return this.parseFragmentDefinition();
        case "extend":
          return this.parseTypeSystemExtension();
      }
    }
    throw this.unexpected(u);
  }
  parseOperationDefinition() {
    const i = this._lexer.token;
    if (this.peek(w.BRACE_L))
      return this.node(i, {
        kind: $.OPERATION_DEFINITION,
        operation: ji.QUERY,
        name: void 0,
        variableDefinitions: [],
        directives: [],
        selectionSet: this.parseSelectionSet()
      });
    const u = this.parseOperationType();
    let o;
    return (
      this.peek(w.NAME) && (o = this.parseName()),
      this.node(i, {
        kind: $.OPERATION_DEFINITION,
        operation: u,
        name: o,
        variableDefinitions: this.parseVariableDefinitions(),
        directives: this.parseDirectives(!1),
        selectionSet: this.parseSelectionSet()
      })
    );
  }
  parseOperationType() {
    const i = this.expectToken(w.NAME);
    switch (i.value) {
      case "query":
        return ji.QUERY;
      case "mutation":
        return ji.MUTATION;
      case "subscription":
        return ji.SUBSCRIPTION;
    }
    throw this.unexpected(i);
  }
  parseVariableDefinitions() {
    return this.optionalMany(
      w.PAREN_L,
      this.parseVariableDefinition,
      w.PAREN_R
    );
  }
  parseVariableDefinition() {
    return this.node(this._lexer.token, {
      kind: $.VARIABLE_DEFINITION,
      variable: this.parseVariable(),
      type: (this.expectToken(w.COLON), this.parseTypeReference()),
      defaultValue: this.expectOptionalToken(w.EQUALS)
        ? this.parseConstValueLiteral()
        : void 0,
      directives: this.parseConstDirectives()
    });
  }
  parseVariable() {
    const i = this._lexer.token;
    return (
      this.expectToken(w.DOLLAR),
      this.node(i, { kind: $.VARIABLE, name: this.parseName() })
    );
  }
  parseSelectionSet() {
    return this.node(this._lexer.token, {
      kind: $.SELECTION_SET,
      selections: this.many(w.BRACE_L, this.parseSelection, w.BRACE_R)
    });
  }
  parseSelection() {
    return this.peek(w.SPREAD) ? this.parseFragment() : this.parseField();
  }
  parseField() {
    const i = this._lexer.token,
      u = this.parseName();
    let o, c;
    return (
      this.expectOptionalToken(w.COLON)
        ? ((o = u), (c = this.parseName()))
        : (c = u),
      this.node(i, {
        kind: $.FIELD,
        alias: o,
        name: c,
        arguments: this.parseArguments(!1),
        directives: this.parseDirectives(!1),
        selectionSet: this.peek(w.BRACE_L) ? this.parseSelectionSet() : void 0
      })
    );
  }
  parseArguments(i) {
    const u = i ? this.parseConstArgument : this.parseArgument;
    return this.optionalMany(w.PAREN_L, u, w.PAREN_R);
  }
  parseArgument(i = !1) {
    const u = this._lexer.token,
      o = this.parseName();
    return (
      this.expectToken(w.COLON),
      this.node(u, {
        kind: $.ARGUMENT,
        name: o,
        value: this.parseValueLiteral(i)
      })
    );
  }
  parseConstArgument() {
    return this.parseArgument(!0);
  }
  parseFragment() {
    const i = this._lexer.token;
    this.expectToken(w.SPREAD);
    const u = this.expectOptionalKeyword("on");
    return !u && this.peek(w.NAME)
      ? this.node(i, {
          kind: $.FRAGMENT_SPREAD,
          name: this.parseFragmentName(),
          directives: this.parseDirectives(!1)
        })
      : this.node(i, {
          kind: $.INLINE_FRAGMENT,
          typeCondition: u ? this.parseNamedType() : void 0,
          directives: this.parseDirectives(!1),
          selectionSet: this.parseSelectionSet()
        });
  }
  parseFragmentDefinition() {
    const i = this._lexer.token;
    return (
      this.expectKeyword("fragment"),
      this._options.allowLegacyFragmentVariables === !0
        ? this.node(i, {
            kind: $.FRAGMENT_DEFINITION,
            name: this.parseFragmentName(),
            variableDefinitions: this.parseVariableDefinitions(),
            typeCondition: (this.expectKeyword("on"), this.parseNamedType()),
            directives: this.parseDirectives(!1),
            selectionSet: this.parseSelectionSet()
          })
        : this.node(i, {
            kind: $.FRAGMENT_DEFINITION,
            name: this.parseFragmentName(),
            typeCondition: (this.expectKeyword("on"), this.parseNamedType()),
            directives: this.parseDirectives(!1),
            selectionSet: this.parseSelectionSet()
          })
    );
  }
  parseFragmentName() {
    if (this._lexer.token.value === "on") throw this.unexpected();
    return this.parseName();
  }
  parseValueLiteral(i) {
    const u = this._lexer.token;
    switch (u.kind) {
      case w.BRACKET_L:
        return this.parseList(i);
      case w.BRACE_L:
        return this.parseObject(i);
      case w.INT:
        return (
          this.advanceLexer(),
          this.node(u, { kind: $.INT, value: u.value })
        );
      case w.FLOAT:
        return (
          this.advanceLexer(),
          this.node(u, { kind: $.FLOAT, value: u.value })
        );
      case w.STRING:
      case w.BLOCK_STRING:
        return this.parseStringLiteral();
      case w.NAME:
        switch ((this.advanceLexer(), u.value)) {
          case "true":
            return this.node(u, { kind: $.BOOLEAN, value: !0 });
          case "false":
            return this.node(u, { kind: $.BOOLEAN, value: !1 });
          case "null":
            return this.node(u, { kind: $.NULL });
          default:
            return this.node(u, { kind: $.ENUM, value: u.value });
        }
      case w.DOLLAR:
        if (i)
          if ((this.expectToken(w.DOLLAR), this._lexer.token.kind === w.NAME)) {
            const o = this._lexer.token.value;
            throw et(
              this._lexer.source,
              u.start,
              `Unexpected variable "$${o}" in constant value.`
            );
          } else throw this.unexpected(u);
        return this.parseVariable();
      default:
        throw this.unexpected();
    }
  }
  parseConstValueLiteral() {
    return this.parseValueLiteral(!0);
  }
  parseStringLiteral() {
    const i = this._lexer.token;
    return (
      this.advanceLexer(),
      this.node(i, {
        kind: $.STRING,
        value: i.value,
        block: i.kind === w.BLOCK_STRING
      })
    );
  }
  parseList(i) {
    const u = () => this.parseValueLiteral(i);
    return this.node(this._lexer.token, {
      kind: $.LIST,
      values: this.any(w.BRACKET_L, u, w.BRACKET_R)
    });
  }
  parseObject(i) {
    const u = () => this.parseObjectField(i);
    return this.node(this._lexer.token, {
      kind: $.OBJECT,
      fields: this.any(w.BRACE_L, u, w.BRACE_R)
    });
  }
  parseObjectField(i) {
    const u = this._lexer.token,
      o = this.parseName();
    return (
      this.expectToken(w.COLON),
      this.node(u, {
        kind: $.OBJECT_FIELD,
        name: o,
        value: this.parseValueLiteral(i)
      })
    );
  }
  parseDirectives(i) {
    const u = [];
    for (; this.peek(w.AT);) u.push(this.parseDirective(i));
    return u;
  }
  parseConstDirectives() {
    return this.parseDirectives(!0);
  }
  parseDirective(i) {
    const u = this._lexer.token;
    return (
      this.expectToken(w.AT),
      this.node(u, {
        kind: $.DIRECTIVE,
        name: this.parseName(),
        arguments: this.parseArguments(i)
      })
    );
  }
  parseTypeReference() {
    const i = this._lexer.token;
    let u;
    if (this.expectOptionalToken(w.BRACKET_L)) {
      const o = this.parseTypeReference();
      (this.expectToken(w.BRACKET_R),
        (u = this.node(i, { kind: $.LIST_TYPE, type: o })));
    } else u = this.parseNamedType();
    return this.expectOptionalToken(w.BANG)
      ? this.node(i, { kind: $.NON_NULL_TYPE, type: u })
      : u;
  }
  parseNamedType() {
    return this.node(this._lexer.token, {
      kind: $.NAMED_TYPE,
      name: this.parseName()
    });
  }
  peekDescription() {
    return this.peek(w.STRING) || this.peek(w.BLOCK_STRING);
  }
  parseDescription() {
    if (this.peekDescription()) return this.parseStringLiteral();
  }
  parseSchemaDefinition() {
    const i = this._lexer.token,
      u = this.parseDescription();
    this.expectKeyword("schema");
    const o = this.parseConstDirectives(),
      c = this.many(w.BRACE_L, this.parseOperationTypeDefinition, w.BRACE_R);
    return this.node(i, {
      kind: $.SCHEMA_DEFINITION,
      description: u,
      directives: o,
      operationTypes: c
    });
  }
  parseOperationTypeDefinition() {
    const i = this._lexer.token,
      u = this.parseOperationType();
    this.expectToken(w.COLON);
    const o = this.parseNamedType();
    return this.node(i, {
      kind: $.OPERATION_TYPE_DEFINITION,
      operation: u,
      type: o
    });
  }
  parseScalarTypeDefinition() {
    const i = this._lexer.token,
      u = this.parseDescription();
    this.expectKeyword("scalar");
    const o = this.parseName(),
      c = this.parseConstDirectives();
    return this.node(i, {
      kind: $.SCALAR_TYPE_DEFINITION,
      description: u,
      name: o,
      directives: c
    });
  }
  parseObjectTypeDefinition() {
    const i = this._lexer.token,
      u = this.parseDescription();
    this.expectKeyword("type");
    const o = this.parseName(),
      c = this.parseImplementsInterfaces(),
      d = this.parseConstDirectives(),
      p = this.parseFieldsDefinition();
    return this.node(i, {
      kind: $.OBJECT_TYPE_DEFINITION,
      description: u,
      name: o,
      interfaces: c,
      directives: d,
      fields: p
    });
  }
  parseImplementsInterfaces() {
    return this.expectOptionalKeyword("implements")
      ? this.delimitedMany(w.AMP, this.parseNamedType)
      : [];
  }
  parseFieldsDefinition() {
    return this.optionalMany(w.BRACE_L, this.parseFieldDefinition, w.BRACE_R);
  }
  parseFieldDefinition() {
    const i = this._lexer.token,
      u = this.parseDescription(),
      o = this.parseName(),
      c = this.parseArgumentDefs();
    this.expectToken(w.COLON);
    const d = this.parseTypeReference(),
      p = this.parseConstDirectives();
    return this.node(i, {
      kind: $.FIELD_DEFINITION,
      description: u,
      name: o,
      arguments: c,
      type: d,
      directives: p
    });
  }
  parseArgumentDefs() {
    return this.optionalMany(w.PAREN_L, this.parseInputValueDef, w.PAREN_R);
  }
  parseInputValueDef() {
    const i = this._lexer.token,
      u = this.parseDescription(),
      o = this.parseName();
    this.expectToken(w.COLON);
    const c = this.parseTypeReference();
    let d;
    this.expectOptionalToken(w.EQUALS) && (d = this.parseConstValueLiteral());
    const p = this.parseConstDirectives();
    return this.node(i, {
      kind: $.INPUT_VALUE_DEFINITION,
      description: u,
      name: o,
      type: c,
      defaultValue: d,
      directives: p
    });
  }
  parseInterfaceTypeDefinition() {
    const i = this._lexer.token,
      u = this.parseDescription();
    this.expectKeyword("interface");
    const o = this.parseName(),
      c = this.parseImplementsInterfaces(),
      d = this.parseConstDirectives(),
      p = this.parseFieldsDefinition();
    return this.node(i, {
      kind: $.INTERFACE_TYPE_DEFINITION,
      description: u,
      name: o,
      interfaces: c,
      directives: d,
      fields: p
    });
  }
  parseUnionTypeDefinition() {
    const i = this._lexer.token,
      u = this.parseDescription();
    this.expectKeyword("union");
    const o = this.parseName(),
      c = this.parseConstDirectives(),
      d = this.parseUnionMemberTypes();
    return this.node(i, {
      kind: $.UNION_TYPE_DEFINITION,
      description: u,
      name: o,
      directives: c,
      types: d
    });
  }
  parseUnionMemberTypes() {
    return this.expectOptionalToken(w.EQUALS)
      ? this.delimitedMany(w.PIPE, this.parseNamedType)
      : [];
  }
  parseEnumTypeDefinition() {
    const i = this._lexer.token,
      u = this.parseDescription();
    this.expectKeyword("enum");
    const o = this.parseName(),
      c = this.parseConstDirectives(),
      d = this.parseEnumValuesDefinition();
    return this.node(i, {
      kind: $.ENUM_TYPE_DEFINITION,
      description: u,
      name: o,
      directives: c,
      values: d
    });
  }
  parseEnumValuesDefinition() {
    return this.optionalMany(
      w.BRACE_L,
      this.parseEnumValueDefinition,
      w.BRACE_R
    );
  }
  parseEnumValueDefinition() {
    const i = this._lexer.token,
      u = this.parseDescription(),
      o = this.parseEnumValueName(),
      c = this.parseConstDirectives();
    return this.node(i, {
      kind: $.ENUM_VALUE_DEFINITION,
      description: u,
      name: o,
      directives: c
    });
  }
  parseEnumValueName() {
    if (
      this._lexer.token.value === "true" ||
      this._lexer.token.value === "false" ||
      this._lexer.token.value === "null"
    )
      throw et(
        this._lexer.source,
        this._lexer.token.start,
        `${xu(this._lexer.token)} is reserved and cannot be used for an enum value.`
      );
    return this.parseName();
  }
  parseInputObjectTypeDefinition() {
    const i = this._lexer.token,
      u = this.parseDescription();
    this.expectKeyword("input");
    const o = this.parseName(),
      c = this.parseConstDirectives(),
      d = this.parseInputFieldsDefinition();
    return this.node(i, {
      kind: $.INPUT_OBJECT_TYPE_DEFINITION,
      description: u,
      name: o,
      directives: c,
      fields: d
    });
  }
  parseInputFieldsDefinition() {
    return this.optionalMany(w.BRACE_L, this.parseInputValueDef, w.BRACE_R);
  }
  parseTypeSystemExtension() {
    const i = this._lexer.lookahead();
    if (i.kind === w.NAME)
      switch (i.value) {
        case "schema":
          return this.parseSchemaExtension();
        case "scalar":
          return this.parseScalarTypeExtension();
        case "type":
          return this.parseObjectTypeExtension();
        case "interface":
          return this.parseInterfaceTypeExtension();
        case "union":
          return this.parseUnionTypeExtension();
        case "enum":
          return this.parseEnumTypeExtension();
        case "input":
          return this.parseInputObjectTypeExtension();
      }
    throw this.unexpected(i);
  }
  parseSchemaExtension() {
    const i = this._lexer.token;
    (this.expectKeyword("extend"), this.expectKeyword("schema"));
    const u = this.parseConstDirectives(),
      o = this.optionalMany(
        w.BRACE_L,
        this.parseOperationTypeDefinition,
        w.BRACE_R
      );
    if (u.length === 0 && o.length === 0) throw this.unexpected();
    return this.node(i, {
      kind: $.SCHEMA_EXTENSION,
      directives: u,
      operationTypes: o
    });
  }
  parseScalarTypeExtension() {
    const i = this._lexer.token;
    (this.expectKeyword("extend"), this.expectKeyword("scalar"));
    const u = this.parseName(),
      o = this.parseConstDirectives();
    if (o.length === 0) throw this.unexpected();
    return this.node(i, {
      kind: $.SCALAR_TYPE_EXTENSION,
      name: u,
      directives: o
    });
  }
  parseObjectTypeExtension() {
    const i = this._lexer.token;
    (this.expectKeyword("extend"), this.expectKeyword("type"));
    const u = this.parseName(),
      o = this.parseImplementsInterfaces(),
      c = this.parseConstDirectives(),
      d = this.parseFieldsDefinition();
    if (o.length === 0 && c.length === 0 && d.length === 0)
      throw this.unexpected();
    return this.node(i, {
      kind: $.OBJECT_TYPE_EXTENSION,
      name: u,
      interfaces: o,
      directives: c,
      fields: d
    });
  }
  parseInterfaceTypeExtension() {
    const i = this._lexer.token;
    (this.expectKeyword("extend"), this.expectKeyword("interface"));
    const u = this.parseName(),
      o = this.parseImplementsInterfaces(),
      c = this.parseConstDirectives(),
      d = this.parseFieldsDefinition();
    if (o.length === 0 && c.length === 0 && d.length === 0)
      throw this.unexpected();
    return this.node(i, {
      kind: $.INTERFACE_TYPE_EXTENSION,
      name: u,
      interfaces: o,
      directives: c,
      fields: d
    });
  }
  parseUnionTypeExtension() {
    const i = this._lexer.token;
    (this.expectKeyword("extend"), this.expectKeyword("union"));
    const u = this.parseName(),
      o = this.parseConstDirectives(),
      c = this.parseUnionMemberTypes();
    if (o.length === 0 && c.length === 0) throw this.unexpected();
    return this.node(i, {
      kind: $.UNION_TYPE_EXTENSION,
      name: u,
      directives: o,
      types: c
    });
  }
  parseEnumTypeExtension() {
    const i = this._lexer.token;
    (this.expectKeyword("extend"), this.expectKeyword("enum"));
    const u = this.parseName(),
      o = this.parseConstDirectives(),
      c = this.parseEnumValuesDefinition();
    if (o.length === 0 && c.length === 0) throw this.unexpected();
    return this.node(i, {
      kind: $.ENUM_TYPE_EXTENSION,
      name: u,
      directives: o,
      values: c
    });
  }
  parseInputObjectTypeExtension() {
    const i = this._lexer.token;
    (this.expectKeyword("extend"), this.expectKeyword("input"));
    const u = this.parseName(),
      o = this.parseConstDirectives(),
      c = this.parseInputFieldsDefinition();
    if (o.length === 0 && c.length === 0) throw this.unexpected();
    return this.node(i, {
      kind: $.INPUT_OBJECT_TYPE_EXTENSION,
      name: u,
      directives: o,
      fields: c
    });
  }
  parseDirectiveDefinition() {
    const i = this._lexer.token,
      u = this.parseDescription();
    (this.expectKeyword("directive"), this.expectToken(w.AT));
    const o = this.parseName(),
      c = this.parseArgumentDefs(),
      d = this.expectOptionalKeyword("repeatable");
    this.expectKeyword("on");
    const p = this.parseDirectiveLocations();
    return this.node(i, {
      kind: $.DIRECTIVE_DEFINITION,
      description: u,
      name: o,
      arguments: c,
      repeatable: d,
      locations: p
    });
  }
  parseDirectiveLocations() {
    return this.delimitedMany(w.PIPE, this.parseDirectiveLocation);
  }
  parseDirectiveLocation() {
    const i = this._lexer.token,
      u = this.parseName();
    if (Object.prototype.hasOwnProperty.call(Pc, u.value)) return u;
    throw this.unexpected(i);
  }
  node(i, u) {
    return (
      this._options.noLocation !== !0 &&
        (u.loc = new cS(i, this._lexer.lastToken, this._lexer.source)),
      u
    );
  }
  peek(i) {
    return this._lexer.token.kind === i;
  }
  expectToken(i) {
    const u = this._lexer.token;
    if (u.kind === i) return (this.advanceLexer(), u);
    throw et(this._lexer.source, u.start, `Expected ${dg(i)}, found ${xu(u)}.`);
  }
  expectOptionalToken(i) {
    return this._lexer.token.kind === i ? (this.advanceLexer(), !0) : !1;
  }
  expectKeyword(i) {
    const u = this._lexer.token;
    if (u.kind === w.NAME && u.value === i) this.advanceLexer();
    else
      throw et(this._lexer.source, u.start, `Expected "${i}", found ${xu(u)}.`);
  }
  expectOptionalKeyword(i) {
    const u = this._lexer.token;
    return u.kind === w.NAME && u.value === i ? (this.advanceLexer(), !0) : !1;
  }
  unexpected(i) {
    const u = i ?? this._lexer.token;
    return et(this._lexer.source, u.start, `Unexpected ${xu(u)}.`);
  }
  any(i, u, o) {
    this.expectToken(i);
    const c = [];
    for (; !this.expectOptionalToken(o);) c.push(u.call(this));
    return c;
  }
  optionalMany(i, u, o) {
    if (this.expectOptionalToken(i)) {
      const c = [];
      do c.push(u.call(this));
      while (!this.expectOptionalToken(o));
      return c;
    }
    return [];
  }
  many(i, u, o) {
    this.expectToken(i);
    const c = [];
    do c.push(u.call(this));
    while (!this.expectOptionalToken(o));
    return c;
  }
  delimitedMany(i, u) {
    this.expectOptionalToken(i);
    const o = [];
    do o.push(u.call(this));
    while (this.expectOptionalToken(i));
    return o;
  }
  advanceLexer() {
    const { maxTokens: i } = this._options,
      u = this._lexer.advance();
    if (
      u.kind !== w.EOF &&
      (++this._tokenCounter, i !== void 0 && this._tokenCounter > i)
    )
      throw et(
        this._lexer.source,
        u.start,
        `Document contains more that ${i} tokens. Parsing aborted.`
      );
  }
}
function xu(l) {
  const i = l.value;
  return dg(l.kind) + (i != null ? ` "${i}"` : "");
}
function dg(l) {
  return gS(l) ? `"${l}"` : l;
}
function xS(l) {
  return `"${l.replace(DS, wS)}"`;
}
const DS = /[\x00-\x1f\x22\x5c\x7f-\x9f]/g;
function wS(l) {
  return MS[l.charCodeAt(0)];
}
const MS = [
    "\\u0000",
    "\\u0001",
    "\\u0002",
    "\\u0003",
    "\\u0004",
    "\\u0005",
    "\\u0006",
    "\\u0007",
    "\\b",
    "\\t",
    "\\n",
    "\\u000B",
    "\\f",
    "\\r",
    "\\u000E",
    "\\u000F",
    "\\u0010",
    "\\u0011",
    "\\u0012",
    "\\u0013",
    "\\u0014",
    "\\u0015",
    "\\u0016",
    "\\u0017",
    "\\u0018",
    "\\u0019",
    "\\u001A",
    "\\u001B",
    "\\u001C",
    "\\u001D",
    "\\u001E",
    "\\u001F",
    "",
    "",
    '\\"',
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "\\\\",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "\\u007F",
    "\\u0080",
    "\\u0081",
    "\\u0082",
    "\\u0083",
    "\\u0084",
    "\\u0085",
    "\\u0086",
    "\\u0087",
    "\\u0088",
    "\\u0089",
    "\\u008A",
    "\\u008B",
    "\\u008C",
    "\\u008D",
    "\\u008E",
    "\\u008F",
    "\\u0090",
    "\\u0091",
    "\\u0092",
    "\\u0093",
    "\\u0094",
    "\\u0095",
    "\\u0096",
    "\\u0097",
    "\\u0098",
    "\\u0099",
    "\\u009A",
    "\\u009B",
    "\\u009C",
    "\\u009D",
    "\\u009E",
    "\\u009F"
  ],
  zS = Object.freeze({});
function US(l, i, u = ug) {
  const o = new Map();
  for (const ge of Object.values($)) o.set(ge, LS(i, ge));
  let c,
    d = Array.isArray(l),
    p = [l],
    O = -1,
    N = [],
    M = l,
    C,
    S;
  const D = [],
    k = [];
  do {
    O++;
    const ge = O === p.length,
      ne = ge && N.length !== 0;
    if (ge) {
      if (
        ((C = k.length === 0 ? void 0 : D[D.length - 1]),
        (M = S),
        (S = k.pop()),
        ne)
      )
        if (d) {
          M = M.slice();
          let B = 0;
          for (const [xe, qe] of N) {
            const le = xe - B;
            qe === null ? (M.splice(le, 1), B++) : (M[le] = qe);
          }
        } else {
          M = { ...M };
          for (const [B, xe] of N) M[B] = xe;
        }
      ((O = c.index),
        (p = c.keys),
        (N = c.edits),
        (d = c.inArray),
        (c = c.prev));
    } else if (S) {
      if (((C = d ? O : p[O]), (M = S[C]), M == null)) continue;
      D.push(C);
    }
    let j;
    if (!Array.isArray(M)) {
      var X, I;
      py(M) || Mu(!1, `Invalid AST Node: ${df(M)}.`);
      const B = ge
        ? (X = o.get(M.kind)) === null || X === void 0
          ? void 0
          : X.leave
        : (I = o.get(M.kind)) === null || I === void 0
          ? void 0
          : I.enter;
      if (((j = B?.call(i, M, C, S, D, k)), j === zS)) break;
      if (j === !1) {
        if (!ge) {
          D.pop();
          continue;
        }
      } else if (j !== void 0 && (N.push([C, j]), !ge))
        if (py(j)) M = j;
        else {
          D.pop();
          continue;
        }
    }
    if ((j === void 0 && ne && N.push([C, M]), ge)) D.pop();
    else {
      var F;
      ((c = { inArray: d, index: O, keys: p, edits: N, prev: c }),
        (d = Array.isArray(M)),
        (p = d ? M : (F = u[M.kind]) !== null && F !== void 0 ? F : []),
        (O = -1),
        (N = []),
        S && k.push(S),
        (S = M));
    }
  } while (c !== void 0);
  return N.length !== 0 ? N[N.length - 1][1] : l;
}
function LS(l, i) {
  const u = l[i];
  return typeof u == "object"
    ? u
    : typeof u == "function"
      ? { enter: u, leave: void 0 }
      : { enter: l.enter, leave: l.leave };
}
function mf(l) {
  return US(l, HS);
}
const jS = 80,
  HS = {
    Name: { leave: (l) => l.value },
    Variable: { leave: (l) => "$" + l.name },
    Document: {
      leave: (l) =>
        G(
          l.definitions,
          `

`
        )
    },
    OperationDefinition: {
      leave(l) {
        const i = de("(", G(l.variableDefinitions, ", "), ")"),
          u = G([l.operation, G([l.name, i]), G(l.directives, " ")], " ");
        return (u === "query" ? "" : u + " ") + l.selectionSet;
      }
    },
    VariableDefinition: {
      leave: ({ variable: l, type: i, defaultValue: u, directives: o }) =>
        l + ": " + i + de(" = ", u) + de(" ", G(o, " "))
    },
    SelectionSet: { leave: ({ selections: l }) => en(l) },
    Field: {
      leave({
        alias: l,
        name: i,
        arguments: u,
        directives: o,
        selectionSet: c
      }) {
        const d = de("", l, ": ") + i;
        let p = d + de("(", G(u, ", "), ")");
        return (
          p.length > jS &&
            (p =
              d +
              de(
                `(
`,
                zu(
                  G(
                    u,
                    `
`
                  )
                ),
                `
)`
              )),
          G([p, G(o, " "), c], " ")
        );
      }
    },
    Argument: { leave: ({ name: l, value: i }) => l + ": " + i },
    FragmentSpread: {
      leave: ({ name: l, directives: i }) => "..." + l + de(" ", G(i, " "))
    },
    InlineFragment: {
      leave: ({ typeCondition: l, directives: i, selectionSet: u }) =>
        G(["...", de("on ", l), G(i, " "), u], " ")
    },
    FragmentDefinition: {
      leave: ({
        name: l,
        typeCondition: i,
        variableDefinitions: u,
        directives: o,
        selectionSet: c
      }) =>
        `fragment ${l}${de("(", G(u, ", "), ")")} on ${i} ${de("", G(o, " "), " ")}` +
        c
    },
    IntValue: { leave: ({ value: l }) => l },
    FloatValue: { leave: ({ value: l }) => l },
    StringValue: { leave: ({ value: l, block: i }) => (i ? pS(l) : xS(l)) },
    BooleanValue: { leave: ({ value: l }) => (l ? "true" : "false") },
    NullValue: { leave: () => "null" },
    EnumValue: { leave: ({ value: l }) => l },
    ListValue: { leave: ({ values: l }) => "[" + G(l, ", ") + "]" },
    ObjectValue: { leave: ({ fields: l }) => "{" + G(l, ", ") + "}" },
    ObjectField: { leave: ({ name: l, value: i }) => l + ": " + i },
    Directive: {
      leave: ({ name: l, arguments: i }) => "@" + l + de("(", G(i, ", "), ")")
    },
    NamedType: { leave: ({ name: l }) => l },
    ListType: { leave: ({ type: l }) => "[" + l + "]" },
    NonNullType: { leave: ({ type: l }) => l + "!" },
    SchemaDefinition: {
      leave: ({ description: l, directives: i, operationTypes: u }) =>
        de(
          "",
          l,
          `
`
        ) + G(["schema", G(i, " "), en(u)], " ")
    },
    OperationTypeDefinition: {
      leave: ({ operation: l, type: i }) => l + ": " + i
    },
    ScalarTypeDefinition: {
      leave: ({ description: l, name: i, directives: u }) =>
        de(
          "",
          l,
          `
`
        ) + G(["scalar", i, G(u, " ")], " ")
    },
    ObjectTypeDefinition: {
      leave: ({
        description: l,
        name: i,
        interfaces: u,
        directives: o,
        fields: c
      }) =>
        de(
          "",
          l,
          `
`
        ) +
        G(["type", i, de("implements ", G(u, " & ")), G(o, " "), en(c)], " ")
    },
    FieldDefinition: {
      leave: ({
        description: l,
        name: i,
        arguments: u,
        type: o,
        directives: c
      }) =>
        de(
          "",
          l,
          `
`
        ) +
        i +
        (gy(u)
          ? de(
              `(
`,
              zu(
                G(
                  u,
                  `
`
                )
              ),
              `
)`
            )
          : de("(", G(u, ", "), ")")) +
        ": " +
        o +
        de(" ", G(c, " "))
    },
    InputValueDefinition: {
      leave: ({
        description: l,
        name: i,
        type: u,
        defaultValue: o,
        directives: c
      }) =>
        de(
          "",
          l,
          `
`
        ) + G([i + ": " + u, de("= ", o), G(c, " ")], " ")
    },
    InterfaceTypeDefinition: {
      leave: ({
        description: l,
        name: i,
        interfaces: u,
        directives: o,
        fields: c
      }) =>
        de(
          "",
          l,
          `
`
        ) +
        G(
          ["interface", i, de("implements ", G(u, " & ")), G(o, " "), en(c)],
          " "
        )
    },
    UnionTypeDefinition: {
      leave: ({ description: l, name: i, directives: u, types: o }) =>
        de(
          "",
          l,
          `
`
        ) + G(["union", i, G(u, " "), de("= ", G(o, " | "))], " ")
    },
    EnumTypeDefinition: {
      leave: ({ description: l, name: i, directives: u, values: o }) =>
        de(
          "",
          l,
          `
`
        ) + G(["enum", i, G(u, " "), en(o)], " ")
    },
    EnumValueDefinition: {
      leave: ({ description: l, name: i, directives: u }) =>
        de(
          "",
          l,
          `
`
        ) + G([i, G(u, " ")], " ")
    },
    InputObjectTypeDefinition: {
      leave: ({ description: l, name: i, directives: u, fields: o }) =>
        de(
          "",
          l,
          `
`
        ) + G(["input", i, G(u, " "), en(o)], " ")
    },
    DirectiveDefinition: {
      leave: ({
        description: l,
        name: i,
        arguments: u,
        repeatable: o,
        locations: c
      }) =>
        de(
          "",
          l,
          `
`
        ) +
        "directive @" +
        i +
        (gy(u)
          ? de(
              `(
`,
              zu(
                G(
                  u,
                  `
`
                )
              ),
              `
)`
            )
          : de("(", G(u, ", "), ")")) +
        (o ? " repeatable" : "") +
        " on " +
        G(c, " | ")
    },
    SchemaExtension: {
      leave: ({ directives: l, operationTypes: i }) =>
        G(["extend schema", G(l, " "), en(i)], " ")
    },
    ScalarTypeExtension: {
      leave: ({ name: l, directives: i }) =>
        G(["extend scalar", l, G(i, " ")], " ")
    },
    ObjectTypeExtension: {
      leave: ({ name: l, interfaces: i, directives: u, fields: o }) =>
        G(
          ["extend type", l, de("implements ", G(i, " & ")), G(u, " "), en(o)],
          " "
        )
    },
    InterfaceTypeExtension: {
      leave: ({ name: l, interfaces: i, directives: u, fields: o }) =>
        G(
          [
            "extend interface",
            l,
            de("implements ", G(i, " & ")),
            G(u, " "),
            en(o)
          ],
          " "
        )
    },
    UnionTypeExtension: {
      leave: ({ name: l, directives: i, types: u }) =>
        G(["extend union", l, G(i, " "), de("= ", G(u, " | "))], " ")
    },
    EnumTypeExtension: {
      leave: ({ name: l, directives: i, values: u }) =>
        G(["extend enum", l, G(i, " "), en(u)], " ")
    },
    InputObjectTypeExtension: {
      leave: ({ name: l, directives: i, fields: u }) =>
        G(["extend input", l, G(i, " "), en(u)], " ")
    }
  };
function G(l, i = "") {
  var u;
  return (u = l?.filter((o) => o).join(i)) !== null && u !== void 0 ? u : "";
}
function en(l) {
  return de(
    `{
`,
    zu(
      G(
        l,
        `
`
      )
    ),
    `
}`
  );
}
function de(l, i, u = "") {
  return i != null && i !== "" ? l + i + u : "";
}
function zu(l) {
  return de(
    "  ",
    l.replace(
      /\n/g,
      `
  `
    )
  );
}
function gy(l) {
  var i;
  return (i = l?.some((u) =>
    u.includes(`
`)
  )) !== null && i !== void 0
    ? i
    : !1;
}
function hg(l = { request: [], retry: void 0, response: [], finally: [] }, i) {
  return {
    type: "fetch",
    version: "1.0",
    service: function (...u) {
      var o;
      const c = (o = l.createContext) == null ? void 0 : o.call(l),
        {
          request: d = [],
          retry: p = void 0,
          response: O = [],
          finally: N = []
        } = l,
        M = d.reduce((C, S) => C.then((D) => S(D, c)), ot(u));
      return Promise.resolve(M)
        .then((C) =>
          p ? p(C, i, c) : i ? i.applyRetry(() => fetch(...C)) : fetch(...C)
        )
        .then((C) => O.reduce((S, D) => S.then((k) => D(k, c)), ot(C)))
        .finally(() => {
          if (N.length > 0)
            return N.reduce((C, S) => C.then(() => S(c)), Promise.resolve());
        });
    }
  };
}
function Kl(
  l,
  i,
  [u, o = {}],
  {
    throwOnExisting: c = !1,
    errorMessage: d = `Unexpected ${l} header encountered`
  } = {}
) {
  let p = !1;
  if (u instanceof Request && !o?.headers) {
    if (c && u.headers.has(l)) throw new Error(d);
    (u.headers.set(l, i), (p = !0));
  }
  if (o?.headers instanceof Headers) {
    if (c && o.headers.has(l)) throw new Error(d);
    o.headers.set(l, i);
  } else {
    if (c && o?.headers && Reflect.has(o.headers, l)) throw new Error(d);
    p || (o.headers = { ...o?.headers, [l]: i });
  }
  return [u, o];
}
class BS {
  constructor(i) {
    this.defaultRetryPolicy = i;
  }
  applyRetry(i, u) {
    return this.retry(i, u || this.defaultRetryPolicy);
  }
  async retry(i, u) {
    const o = Date.now();
    let c = 0,
      d = await i(),
      p = { attempt: c, totalElapsedMs: Date.now() - o, lastResult: d };
    for (; await u.shouldRetry(d, p);) {
      const O = await u.calculateDelay(d, p);
      (await this.delay(O),
        u.prepareRetry && (await u.prepareRetry(d, p)),
        c++,
        (d = await i()),
        (p = { attempt: c, totalElapsedMs: Date.now() - o, lastResult: d }));
    }
    return d;
  }
  delay(i) {
    return new Promise((u) => {
      setTimeout(u, i);
    });
  }
}
class qS {}
function IS(l) {
  return { version: "1.0", service: new BS(l), type: "retry" };
}
const { stringify: VS, parse: GS } = JSON;
function pf(l) {
  const i = VS(l);
  return i ? GS(i) : void 0;
}
class Fl {
  constructor(i) {
    ((this.baseCache = i),
      (this.keysRead = new Set()),
      (this.missingKeysRead = new Set()),
      (this.keysUpdated = new Set()),
      (this.metadataKeysUpdated = new Set()));
  }
  delete(i) {
    (this.keysUpdated.add(i), this.baseCache.delete(i));
  }
  get(i, u) {
    this.keysRead.add(i);
    const o = this.baseCache.get(i);
    return (o === void 0 && this.missingKeysRead.add(i), u?.copy ? pf(o) : o);
  }
  set(i, u) {
    (this.keysUpdated.add(i),
      this.metadataKeysUpdated.add(i),
      this.baseCache.set(i, u));
  }
  setMetadata(i, u) {
    (this.metadataKeysUpdated.add(i), this.baseCache.setMetadata(i, u));
  }
  length() {
    return this.baseCache.length();
  }
  keys() {
    return this.baseCache.keys();
  }
  entries() {
    return this.baseCache.entries();
  }
  record() {
    return new Fl(this);
  }
  filter(i) {
    return new $l(this, i);
  }
  buildFixedTimeWritableCache(i) {
    return new Pl(this, i);
  }
}
class $l {
  constructor(i, u) {
    ((this.baseCache = i), (this.predicate = u));
  }
  delete(i) {
    this.baseCache.delete(i);
  }
  get(i, u) {
    const o = this.baseCache.get(i);
    if (o && this.predicate(i, o)) return u?.copy ? pf(o) : o;
  }
  set(i, u) {
    this.baseCache.set(i, u);
  }
  setMetadata(i, u) {
    this.baseCache.setMetadata(i, u);
  }
  length() {
    return this.getFilteredKeys().size;
  }
  keys() {
    return this.getFilteredKeys();
  }
  entries() {
    return this.getFilteredEntries();
  }
  record() {
    return new Fl(this);
  }
  filter(i) {
    return new $l(this, i);
  }
  getFilteredEntries() {
    return this.baseCache.entries().filter(([i, u]) => this.get(i));
  }
  getFilteredKeys() {
    const i = new Set();
    return (
      this.baseCache.keys().forEach((u) => {
        this.get(u) && i.add(u);
      }),
      i
    );
  }
  buildFixedTimeWritableCache(i) {
    return new Pl(this, i);
  }
}
class Pl {
  constructor(i, u) {
    ((this.baseCache = i), (this.generatedTime = u));
  }
  delete(i) {
    this.baseCache.delete(i);
  }
  get(i, u) {
    return this.baseCache.get(i, u);
  }
  set(i, u) {
    this.baseCache.set(i, {
      ...u,
      metadata: {
        ...u.metadata,
        cacheControl: {
          ...u.metadata.cacheControl,
          generatedTime: this.generatedTime
        }
      }
    });
  }
  setMetadata(i, u) {
    this.baseCache.setMetadata(i, { ...u, generatedTime: this.generatedTime });
  }
  length() {
    return this.baseCache.length();
  }
  keys() {
    return this.baseCache.keys();
  }
  entries() {
    return this.baseCache.entries();
  }
  record() {
    return new Fl(this);
  }
  filter(i) {
    return new $l(this, i);
  }
  buildFixedTimeWritableCache(i) {
    return new Pl(this, i);
  }
}
class YS {
  constructor() {
    this.data = {};
  }
  get(i, u) {
    return u?.copy ? pf(this.data[i]) : this.data[i];
  }
  set(i, u) {
    u.metadata.cacheControl.type !== "no-store" &&
      (this.data[i] = {
        ...u,
        metadata: {
          ...u.metadata,
          type: u.metadata.type || {
            namespace: "OneStore:Internal",
            name: "UnknownType"
          },
          cacheControl: {
            generatedTime: Date.now() / 1e3,
            ...u.metadata.cacheControl
          }
        }
      });
  }
  delete(i) {
    delete this.data[i];
  }
  setMetadata(i, u) {
    i in this.data &&
      (this.data[i].metadata.cacheControl = {
        generatedTime: Date.now() / 1e3,
        ...u
      });
  }
  length() {
    return this.keys().size;
  }
  keys() {
    return new Set(Object.keys(this.data));
  }
  entries() {
    return Object.entries(this.data);
  }
  record() {
    return new Fl(this);
  }
  filter(i) {
    return new $l(this, i);
  }
  buildFixedTimeWritableCache(i) {
    return new Pl(this, i);
  }
}
function QS() {
  return { type: "cache", version: "1.0", service: new YS() };
}
class yf {
  constructor(i, u, o) {
    ((this.services = i),
      (this.config = u),
      (this.requestRunner = o),
      (this.filteredCache = this.services.cache.filter((c, d) => {
        const { cacheControl: p } = d.metadata;
        return !this.expiredChecks.some((O) => O(p));
      })));
  }
  get expiredChecks() {
    return [
      (i) =>
        i.type === "max-age" && this.config.now > i.generatedTime + i.maxAge,
      (i) => i.type === "max-age" && i.maxAge <= 0,
      (i) => i.type === "no-store",
      (i) => i.type === "no-cache" && i.generatedTime < this.config.now
    ];
  }
}
class kS extends yf {
  execute() {
    const i = this.filteredCache;
    return new Promise(async (u, o) => {
      try {
        let c = vn(void 0);
        for await (const d of this.requestRunner.requestFromNetwork()) {
          if (d) {
            const p = await this.services.cacheInclusionPolicy.write({
              l1: i,
              writeToL1: (O) => this.requestRunner.writeToCache(O, d)
            });
            if (p.isErr()) return u(p);
          }
          ((c = await this.services.cacheInclusionPolicy.read({
            l1: i,
            readFromL1: (p) => this.requestRunner.readFromCache(p)
          })),
            c.isOk() && u(c));
        }
        return u(c);
      } catch (c) {
        return o(c);
      }
    });
  }
}
class XS extends yf {
  execute(i) {
    const u = this.services.instrumentation
      ? this.services.instrumentation.currentTimeMs()
      : 0;
    return this.services.cacheInclusionPolicy
      .read({
        l1: this.filteredCache,
        readFromL1: (o) => this.requestRunner.readFromCache(o)
      })
      .then((o) => {
        if (o.isOk())
          return (
            this.collectCacheHitInstrumentation(
              u,
              i?.instrumentationAttributes
            ),
            vn(void 0)
          );
        this.collectCacheMissInstrumentation(u, i?.instrumentationAttributes);
        const c = this.filteredCache;
        return new Promise(async (d, p) => {
          try {
            let O = vn(void 0);
            for await (const N of this.requestRunner.requestFromNetwork()) {
              if (N) {
                const M = await this.services.cacheInclusionPolicy.write({
                  l1: c,
                  writeToL1: (C) => this.requestRunner.writeToCache(C, N)
                });
                if (M.isErr()) return d(gn(M.error));
              }
              ((O = await this.services.cacheInclusionPolicy.read({
                l1: c,
                readFromL1: (M) => this.requestRunner.readFromCache(M)
              })),
                O.isOk() && d(vn(void 0)));
            }
            return d(O);
          } catch (O) {
            return p(O);
          }
        });
      });
  }
  collectCacheHitInstrumentation(i, u) {
    if (this.services.instrumentation) {
      const o = this.services.instrumentation.metrics.getMeter("onestore");
      (o.createCounter("command.max-age.cache-hit.count").add(1, u),
        o
          .createHistogram("command.max-age.cache-hit.duration")
          .record(this.services.instrumentation.currentTimeMs() - i, u));
    }
  }
  collectCacheMissInstrumentation(i, u) {
    if (this.services.instrumentation) {
      const o = this.services.instrumentation.metrics.getMeter("onestore");
      (o.createCounter("command.max-age.cache-miss.count").add(1, u),
        o
          .createHistogram("command.max-age.cache-miss.duration")
          .record(this.services.instrumentation.currentTimeMs() - i, u));
    }
  }
  get expiredChecks() {
    const i = this.config;
    return [
      ...super.expiredChecks,
      (u) => u.generatedTime + i.requestMaxAge < i.now
    ];
  }
}
class ZS extends yf {
  execute(i) {
    const u = this.services.instrumentation
      ? this.services.instrumentation.currentTimeMs()
      : 0;
    return this.services.cacheInclusionPolicy
      .read({
        l1: this.filteredCache,
        readFromL1: (o) => this.requestRunner.readFromCache(o)
      })
      .then((o) => {
        if (o.isOk())
          return (
            this.collectCacheHitInstrumentation(
              u,
              i?.instrumentationAttributes
            ),
            vn(void 0)
          );
        this.collectCacheMissInstrumentation(u, i?.instrumentationAttributes);
        const c = new ng(
          new K1(tg.GatewayTimeout, {
            error: "Cache miss for only-if-cached request"
          })
        );
        return gn(c);
      });
  }
  get expiredChecks() {
    return [...super.expiredChecks, (i) => i.type === "no-cache"];
  }
  collectCacheHitInstrumentation(i, u) {
    if (this.services.instrumentation) {
      const o = this.services.instrumentation.metrics.getMeter("onestore");
      (o.createCounter("command.only-if-cached.cache-hit.count").add(1, u),
        o
          .createHistogram("command.only-if-cached.cache-hit.duration")
          .record(this.services.instrumentation.currentTimeMs() - i, u));
    }
  }
  collectCacheMissInstrumentation(i, u) {
    if (this.services.instrumentation) {
      const o = this.services.instrumentation.metrics.getMeter("onestore");
      (o.createCounter("command.only-if-cached.cache-miss.count").add(1, u),
        o
          .createHistogram("command.only-if-cached.cache-miss.duration")
          .record(this.services.instrumentation.currentTimeMs() - i, u));
    }
  }
}
class KS {
  constructor(i) {
    this.services = i;
  }
  execute(i, u, o) {
    return this.getCacheControlStrategy(i, u).execute(o);
  }
  getCacheControlStrategy(i, u) {
    if (i.type === "max-age") return new XS(this.services, i, u);
    if (i.type === "no-cache") return new kS(this.services, i, u);
    if (i.type === "only-if-cached") return new ZS(this.services, i, u);
    throw new Error(`Unknown cache control strategy ${i.type}`);
  }
  async *find(i) {
    yield* this.services.cacheInclusionPolicy.find(i);
  }
  async *findAndModify(i, u) {
    yield* this.services.cacheInclusionPolicy.findAndModify(i, u);
  }
}
function JS(l, i, u) {
  return {
    type: "cacheController",
    version: "1.0",
    service: new KS({ cache: l, cacheInclusionPolicy: i, instrumentation: u })
  };
}
class FS {}
let $S = class {
  constructor(i) {
    this.value = i;
  }
  isOk() {
    return !0;
  }
  isErr() {
    return !this.isOk();
  }
};
const Bc = (l) => new $S(l);
function Bi(l) {
  return mg(l)
    ? l.then((i) => i)
    : {
        then: (i, u) => {
          try {
            return Bi(i(l));
          } catch (o) {
            return i === void 0 ? Bi(l) : Wc(o);
          }
        }
      };
}
function Wc(l) {
  return mg(l)
    ? l.then((i) => i)
    : {
        then: (i, u) => {
          if (typeof u == "function")
            try {
              return Bi(u(l));
            } catch (o) {
              return Wc(o);
            }
          return Wc(l);
        }
      };
}
function mg(l) {
  return typeof l?.then == "function";
}
const PS = (l) => "$and" in l,
  WS = (l) => "$or" in l,
  eT = (l) => "$not" in l,
  tT = (l, i) => {
    if ("cacheControlType" in l && i.type !== l.cacheControlType.$eq) return !1;
    if ("maxAge" in l && i.type === "max-age") {
      const u = i.maxAge ?? 0;
      if (
        (l.maxAge.$gte !== void 0 && u < l.maxAge.$gte) ||
        (l.maxAge.$lte !== void 0 && u > l.maxAge.$lte)
      )
        return !1;
    }
    return !0;
  };
function Uu(l) {
  return (i, u) => {
    if (!l) return !1;
    if (PS(l)) return l.$and.every((o) => Uu(o)(i, u));
    if (WS(l)) return l.$or.some((o) => Uu(o)(i, u));
    if (eT(l)) return !Uu(l.$not)(i, u);
    if ("key" in l) return nT(l.key, i);
    if ("metadata" in l) return tT(l.metadata, u.metadata.cacheControl);
    if ("value" in l) return !1;
    throw new Error("Unknown Query Operation");
  };
}
function nT(l, i) {
  return "$regex" in l ? l.$regex.test(i) : !1;
}
function aT(l, i) {
  switch (l.type) {
    case "invalidate": {
      const u = iT(i.metadata.cacheControl);
      return u !== void 0
        ? { type: "metadata", metadata: u }
        : { type: "no-op" };
    }
    case "evict":
      return { type: "delete" };
    default:
      throw new Error(`Invalid update operation: ${l.type}`);
  }
}
function iT(l) {
  switch (l.type) {
    case "max-age":
    case "stale-while-revalidate":
      if (l.maxAge !== 0) return { ...l, maxAge: 0 };
      break;
  }
}
class lT extends FS {
  constructor(i) {
    (super(), (this.services = i));
  }
  read(i) {
    const { l1: u, readFromL1: o } = i;
    return o(u);
  }
  write(i) {
    const { l1: u, writeToL1: o } = i;
    return o(u);
  }
  async *find(i) {
    const u = this.services.cache,
      o = Uu(i),
      c = u.filter(o).entries();
    for (const d of c) yield d;
  }
  async *findAndModify(i, u) {
    const o = this.services.cache;
    for await (const [c, d] of this.find(i)) {
      const p = aT(u, d);
      switch (p.type) {
        case "entry":
          (this.write({ l1: o, writeToL1: (O) => Bi(Bc(O.set(c, p.entry))) }),
            yield c);
          break;
        case "metadata":
          (this.write({
            l1: o,
            writeToL1: (O) => Bi(Bc(O.setMetadata(c, p.metadata)))
          }),
            yield c);
          break;
        case "delete":
          (this.write({ l1: o, writeToL1: (O) => Bi(Bc(O.delete(c))) }),
            yield c);
          break;
      }
    }
  }
}
function rT(l) {
  return {
    service: new lT({ cache: l }),
    type: "cacheInclusionPolicy",
    version: "1.0"
  };
}
const uT = Symbol("EventTypeWildcard");
class sT {
  constructor() {
    this.subscriptions = new Map();
  }
  subscribe(i) {
    let u = this.subscriptions.get(i.type);
    return (
      u === void 0 && ((u = []), this.subscriptions.set(i.type, u)),
      u.push(i),
      () => {
        this.subscriptions.set(
          i.type,
          this.subscriptions.get(i.type).filter((o) => o !== i)
        );
      }
    );
  }
  publish(i) {
    const u = [];
    return (
      this.getSubscriptions(i).forEach((c) => {
        if (!this.getSubscriptions(i).includes(c)) return;
        const d = c.callback.call(c, i);
        ff(d) && u.push(d);
      }),
      u.length > 0 ? Promise.all(u).then(() => {}) : ot(void 0)
    );
  }
  getSubscriptions(i) {
    const u = this.subscriptions.get(i.type),
      o = this.subscriptions.get(uT);
    if (u === void 0 && o === void 0) return [];
    let c = [];
    return (
      u !== void 0 &&
        (c = u.filter((d) => (d.predicate ? d.predicate(i) : !0))),
      (c = [...c, ...(o || [])]),
      c
    );
  }
}
function oT() {
  return { type: "pubSub", version: "1.0", service: new sT() };
}
class cT {}
const { isArray: vy } = Array;
class fT {
  constructor(i) {
    this.value = i;
  }
  isOk() {
    return !0;
  }
  isErr() {
    return !this.isOk();
  }
}
class dT {
  constructor(i) {
    this.error = i;
  }
  isOk() {
    return !1;
  }
  isErr() {
    return !this.isOk();
  }
}
const Hi = (l) => new fT(l),
  kl = (l) => new dT(l);
function Ia(l, i, u) {
  return l.isOk()
    ? Hi({ data: l.value, subscribe: i, refresh: u })
    : kl({ failure: l.error, subscribe: i, refresh: u });
}
function Bu(l) {
  return pg(l)
    ? l.then((i) => i)
    : {
        then: (i, u) => {
          try {
            return Bu(i(l));
          } catch (o) {
            return i === void 0 ? Bu(l) : ef(o);
          }
        }
      };
}
function ef(l) {
  return pg(l)
    ? l.then((i) => i)
    : {
        then: (i, u) => {
          if (typeof u == "function")
            try {
              return Bu(u(l));
            } catch (o) {
              return ef(o);
            }
          return ef(l);
        }
      };
}
function pg(l) {
  return typeof l?.then == "function";
}
function tf(l, i) {
  if (l === void 0) return i === void 0;
  if (l === null) return i === null;
  if (i === null) return l === null;
  if (vy(l)) {
    if (!vy(i) || l.length !== i.length) return !1;
    for (let u = 0; u < l.length; ++u) if (!tf(l[u], i[u])) return !1;
    return !0;
  } else if (typeof l == "object") {
    if (typeof i != "object") return !1;
    const u = Object.keys(l),
      o = Object.keys(i);
    if (u.length !== o.length) return !1;
    for (let c = 0; c < u.length; ++c) {
      const d = u[c];
      if (!tf(l[d], i[d])) return !1;
    }
    return !0;
  }
  return l === i;
}
function qc(l, i) {
  if (l.size > i.size) {
    for (const u of i.keys()) if (l.has(u)) return !0;
  } else for (const u of l) if (i.has(u)) return !0;
  return !1;
}
class hT {
  constructor(i, u, o) {
    ((this.readFromCacheInternal = i),
      (this.requestFromNetworkInternal = u),
      (this.writeToCacheInternal = o));
  }
  readFromCache(i) {
    return this.readFromCacheInternal(i).then((o) =>
      o.isErr() ? kl(o.error.failure) : ((this.returnData = o), Hi(void 0))
    );
  }
  requestFromNetwork() {
    const i = this;
    return (async function* () {
      const u = await i.requestFromNetworkInternal();
      (u.isErr() ? (i.networkError = u) : (i.networkData = u), yield u);
    })();
  }
  writeToCache(i, u) {
    return this.writeToCacheInternal(i, u);
  }
}
class mT extends cT {
  constructor(i) {
    (super(),
      (this.services = i),
      (this.keysUsed = new Set()),
      (this.keysUpdated = void 0),
      (this._isInternalExecution = !1),
      (this.lastResult = void 0),
      (this.unsubscribers = []),
      (this.subscriptions = []),
      (this.instantiationTime = Date.now() / 1e3));
  }
  get isInternalExecution() {
    return this._isInternalExecution;
  }
  execute(i) {
    ((this.keysUpdated = void 0), this.unsubscribe());
    const u = pT(this.cacheControlStrategyConfig, i),
      o = this.buildRequestRunner();
    return this.services.cacheController
      .execute(u, o, {
        instrumentationAttributes: this.instrumentationAttributes
      })
      .then((d) =>
        this.handleCacheControllerResult(d, o).then(
          (p) => (
            this.lastResult === void 0 &&
              (p.isErr()
                ? (this.lastResult = { type: "error", error: p.error.failure })
                : (this.lastResult = { type: "data", data: p.value.data })),
            p
          )
        )
      );
  }
  handleCacheControllerResult(i, u) {
    const { networkError: o, networkData: c, returnData: d } = u;
    return this.publishUpdatedKeys().then(() =>
      o
        ? Ia(o, this.buildSubscribe(), () => this.refresh())
        : i.isErr()
          ? c
            ? Ia(c, this.buildSubscribe(), () => this.refresh())
            : Ia(i, this.buildSubscribe(), () => this.refresh())
          : d === void 0
            ? c
              ? Ia(c, this.buildSubscribe(), () => this.refresh())
              : Ia(
                  kl(new Error("Cache miss after fetching from network")),
                  this.buildSubscribe(),
                  () => this.refresh()
                )
            : (this.subscriptions.length > 0 && this.subscribe(), d)
    );
  }
  buildRequestRunner() {
    return new hT(
      (i) => this.buildResultWithSubscribe(i),
      () => this.requestFromNetwork(),
      (i, u) => this.writeToCacheAndRecordKeys(i, u)
    );
  }
  publishUpdatedKeys() {
    return this.services.pubSub &&
      this.keysUpdated !== void 0 &&
      this.keysUpdated.size > 0
      ? this.services.pubSub.publish({
          type: "cacheUpdate",
          data: this.keysUpdated
        })
      : Bu(void 0);
  }
  get operationType() {
    return "query";
  }
  subscribe() {
    this.unsubscribe();
    const { pubSub: i } = this.services;
    if (!i) return;
    const u = i.subscribe({
        type: "cacheUpdate",
        predicate: (d) => qc(d.data, this.keysUsed),
        callback: () =>
          this.rerun({ now: this.instantiationTime }).then(() => {}),
        keys: this.keysUsed
      }),
      o = i.subscribe({
        type: "cacheInvalidation",
        predicate: (d) => qc(d.data, this.keysUsed),
        callback: () => this.rerun().then(() => {}),
        keys: this.keysUsed
      }),
      c = i.subscribe({
        type: "cacheEviction",
        predicate: (d) => qc(d.data, this.keysUsed),
        callback: () => this.rerun().then(() => {}),
        keys: this.keysUsed
      });
    this.unsubscribers.push(u, o, c);
  }
  unsubscribe() {
    for (; this.unsubscribers.length > 0;) {
      const i = this.unsubscribers.pop();
      i?.();
    }
  }
  equals(i, u) {
    return tf(i, u);
  }
  async afterRequestHooks(i) {}
  refresh() {
    return this.rerun({ cacheControlConfig: { type: "no-cache" } }).then((i) =>
      i.isErr() ? kl(i.error.failure) : Hi(void 0)
    );
  }
  writeToCacheAndRecordKeys(i, u) {
    const o = i.record();
    return this.writeToCache(o, u).then(
      (c) => (
        (this.instantiationTime = Date.now() / 1e3),
        (this.keysUpdated = o.keysUpdated),
        Hi(c)
      )
    );
  }
  buildResultWithSubscribe(i) {
    const u = i.record();
    return this.readFromCache(u).then((c) => {
      if (c.isErr()) return Ia(c, this.buildSubscribe(), () => this.refresh());
      {
        const d = c.value;
        return (
          (this.keysUsed = u.keysRead),
          Ia(Hi(d), this.buildSubscribe(), () => this.refresh())
        );
      }
    });
  }
  buildSubscribe() {
    return (i) => (
      this.subscriptions.length === 0 &&
        this.operationType === "query" &&
        this.subscribe(),
      this.subscriptions.push(i),
      () => {
        ((this.subscriptions = this.subscriptions.filter((u) => u !== i)),
          this.subscriptions.length === 0 && this.unsubscribe());
      }
    );
  }
  rerun(i) {
    return (
      (this._isInternalExecution = !0),
      this.execute(i).then(
        (u) => (
          (this._isInternalExecution = !1),
          u.isErr()
            ? ((this.lastResult = { type: "error", error: u.error.failure }),
              this.invokeConsumerCallbacks(kl(u.error.failure)),
              u)
            : ((this.lastResult === void 0 ||
                this.lastResult.type === "error" ||
                !this.equals(this.lastResult.data, u.value.data)) &&
                ((this.lastResult = { type: "data", data: u.value.data }),
                this.invokeConsumerCallbacks(Hi(u.value.data))),
              u)
        )
      )
    );
  }
  invokeConsumerCallbacks(i) {
    this.subscriptions.forEach((u) => {
      try {
        u(i);
      } catch {}
    });
  }
}
function pT(l, i) {
  if (!i) return l;
  const u = i.now ?? l.now;
  return i.cacheControlConfig
    ? { ...i.cacheControlConfig, now: u }
    : { ...l, now: u };
}
class yT extends mT {
  constructor(i) {
    (super(i), (this.services = i), (this.additionalNullResponses = []));
  }
  requestFromNetwork() {
    return this.fetch();
  }
  fetch() {
    try {
      return this.convertFetchResponseToData(
        this.services.fetch(...this.fetchParams)
      );
    } catch (i) {
      return ot(gn(Bl(i)));
    }
  }
  isSemanticNullResponse(i) {
    return this.additionalNullResponses.includes(i.status);
  }
  isProtocolNoBodyStatus(i) {
    return i === 204 || i === 205;
  }
  isUndeclaredNoBodyResponse(i) {
    return (
      this.isProtocolNoBodyStatus(i.status) && !this.isSemanticNullResponse(i)
    );
  }
  async coerceError(i) {
    return Bl(i.statusText);
  }
  processFetchReturnValue(i) {
    return vn(i);
  }
  convertFetchResponseToData(i) {
    return i.then(
      (u) => {
        if (u.ok) {
          let o;
          return (
            this.isSemanticNullResponse(u)
              ? (o = Promise.resolve(vn(null)))
              : this.isUndeclaredNoBodyResponse(u)
                ? (o = Promise.resolve(
                    gn(
                      Bl(
                        `Unexpected ${u.status} response: no-content status was not declared in the API specification. Declare this response in your OAS without a content property.`
                      )
                    )
                  ))
                : (o = u.json().then(
                    (c) => this.processFetchReturnValue(c),
                    (c) => gn(Bl(c))
                  )),
            o.finally(() => {
              try {
                this.afterRequestHooks({ statusCode: u.status });
              } catch {}
            })
          );
        } else
          return this.coerceError(u)
            .then((o) => gn(o))
            .finally(() => {
              try {
                this.afterRequestHooks({ statusCode: u.status });
              } catch {}
            });
      },
      (u) => gn(Bl(u))
    );
  }
}
const qu = /^(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
function gT(l, i) {
  const [, u, o] = qu.exec(l),
    [, c, d] = qu.exec(i);
  return Number(u) - Number(c) || Number(o) - Number(d);
}
function vT(l, i) {
  for (const u of l) {
    const o = u.extension,
      { label: c } = u,
      d = o.minApiVersion;
    if (d !== void 0) {
      if (typeof d != "string" || !qu.test(d))
        throw new TypeError(
          `Extension ${c} declares invalid minApiVersion ${JSON.stringify(d)}; expected a Salesforce API version such as "64.0".`
        );
      if (i.apiVersion !== void 0) {
        if (!qu.test(i.apiVersion))
          throw new Error(
            `Extension ${c} requires Salesforce API version ${d} or later, but the Data SDK exposes invalid apiVersion ${JSON.stringify(i.apiVersion)}.`
          );
        if (gT(i.apiVersion, d) < 0)
          throw new Error(
            `Extension ${c} requires Salesforce API version ${d} or later, but the Data SDK uses version ${i.apiVersion}.`
          );
      }
    }
  }
}
const Iu = () => {},
  nf = async () => {};
function gf(l) {
  try {
    return vn(CS(l));
  } catch (i) {
    return gn(Qa(i));
  }
}
function vf(l, i) {
  const u = l.definitions.filter((o) => o.kind === "OperationDefinition");
  return u.length === 0
    ? "unknown"
    : u.length === 1
      ? i === void 0 || u[0].name?.value === i
        ? u[0].operation
        : "unknown"
      : i === void 0
        ? "unknown"
        : (u.find((o) => o.name?.value === i)?.operation ?? "unknown");
}
function Qa(l) {
  if (l && typeof l == "object" && "data" in l) {
    const i = l.data;
    if (i && typeof i == "object" && "errors" in i && Array.isArray(i.errors))
      return i.errors;
  }
  return l instanceof Error
    ? [{ message: l.message }]
    : typeof l == "string"
      ? [{ message: l }]
      : [{ message: "Unknown error" }];
}
async function yg(
  l,
  { mutation: i, variables: u, operationName: o, headers: c }
) {
  const d = gf(i);
  if (d.isErr()) return { data: void 0, errors: d.error };
  const p = d.value,
    O = vf(p, o);
  if (O !== "mutation")
    return {
      data: void 0,
      errors: [
        {
          message: `DataSDK.graphql.mutate() requires a GraphQL mutation, received ${O}.`
        }
      ]
    };
  try {
    const N = await l(
      { query: mf(p), variables: u, operationName: o, headers: c },
      "mutation"
    );
    return { data: N.data ?? void 0, errors: N.errors };
  } catch (N) {
    return { data: void 0, errors: Qa(N) };
  }
}
function Ef(l) {
  function i(o, c, d, p) {
    return l(
      { query: mf(o), variables: c, operationName: d, headers: p },
      "query"
    ).then(
      (O) => ({ data: O.data ?? void 0, errors: O.errors }),
      (O) => ({ data: void 0, errors: Qa(O) })
    );
  }
  async function u({ query: o, variables: c, operationName: d, headers: p }) {
    const O = gf(o);
    if (O.isErr())
      return {
        data: void 0,
        errors: O.error,
        subscribe: () => Iu,
        refresh: nf
      };
    const N = O.value,
      M = vf(N, d);
    if (M !== "query")
      return {
        data: void 0,
        errors: [
          {
            message: `DataSDK.graphql.query() requires a GraphQL query, received ${M}.`
          }
        ],
        subscribe: () => Iu,
        refresh: nf
      };
    const C = new Set(),
      S = c,
      D = await i(N, S, d, p);
    return {
      data: D.data,
      errors: D.errors,
      subscribe(k) {
        return (
          C.add(k),
          () => {
            C.delete(k);
          }
        );
      },
      async refresh() {
        const k = await i(N, S, d, p);
        for (const X of C) X(k);
      }
    };
  }
  return { query: u, mutate: (o) => yg(l, o) };
}
const ku = "68.0";
function bf(l = ku) {
  return `/services/data/v${l}`;
}
function ET(l) {
  if (Array.isArray(l)) {
    for (const i of l)
      if (!(i?.type !== "text" || !i.text))
        try {
          const u = JSON.parse(i.text);
          if (u?.status_code !== void 0 || u?.error_code !== void 0) return u;
        } catch {}
  }
}
function bT(l) {
  const i = l;
  return (
    i?.code === -32601 ||
    (i?.code === -32602 &&
      typeof i.message == "string" &&
      /^Unknown tool\b/i.test(i.message))
  );
}
function Ey(l) {
  if (typeof l != "object" || Array.isArray(l)) return !1;
  if (!Object.hasOwn(l, "errors")) return Object.hasOwn(l, "data");
  const { errors: i } = l;
  return (
    Array.isArray(i) &&
    i.every(
      (u) =>
        u !== null &&
        typeof u == "object" &&
        !Array.isArray(u) &&
        typeof u.message == "string"
    )
  );
}
class by {
  graphql;
  apiVersion;
  #e;
  constructor(i, u) {
    if (
      ((this.#e = i),
      (this.apiVersion = u?.apiVersion ?? ku),
      typeof this.apiVersion != "string" ||
        !/^(0|[1-9]\d*)\.(0|[1-9]\d*)(?![\s\S])/.test(this.apiVersion))
    )
      throw new TypeError("Invalid Data SDK API version.");
    this.graphql = Ef(this.#t.bind(this));
  }
  async #t({ query: i, variables: u, operationName: o }, c) {
    const d = {
        query: i,
        ...(u != null ? { variables: u } : {}),
        ...(o != null ? { operationName: o } : {})
      },
      p =
        c === "query"
          ? { method: "GET", queryParams: { queryInput: JSON.stringify(d) } }
          : { method: "POST", body: d },
      O = await this.#e
        .request("tools/call", {
          name: c === "query" ? "dispatch_readonly" : "dispatch",
          arguments: { url: `${bf(this.apiVersion)}/graphql`, ...p }
        })
        .catch((D) => {
          throw new Error(
            bT(D)
              ? "Data SDK GraphQL dispatch tool is unavailable."
              : "Data SDK GraphQL request failed.",
            { cause: D }
          );
        }),
      N = O?.structuredContent ?? ET(O?.content),
      M = N?.status_code,
      C = N?.body,
      S = O?.isError || N?.error_code !== void 0;
    if (typeof M != "number" || !Number.isInteger(M))
      throw new Error(
        S
          ? "Data SDK GraphQL request failed."
          : "Data SDK GraphQL response is malformed."
      );
    if (S || M < 200 || M >= 300)
      throw C != null && Ey(C) && C.errors?.length
        ? { data: { errors: C.errors } }
        : new Error("Data SDK GraphQL request failed.");
    if (C == null || !Ey(C))
      throw new Error("Data SDK GraphQL response is malformed.");
    return C;
  }
}
function ST(l) {
  return (i) => {
    const [u, o] = i;
    if (typeof u == "string" && !u.startsWith("http")) {
      const c = u.startsWith("/") ? u : `/${u}`;
      return ot([`${l}${c}`, o]);
    }
    return ot(i);
  };
}
function TT(l) {
  return (i) => ot(Kl("Authorization", `Bearer ${l}`, i));
}
function OT(l, i) {
  const u = [];
  return (l && u.push(ST(l)), i && u.push(TT(i)), hg({ request: u }).service);
}
const AT = {
  "Content-Type": "application/json",
  Accept: "application/json",
  "X-Chatter-Entity-Encoding": "false"
};
function _T(l) {
  if (l instanceof Headers) {
    const i = [];
    return (l.forEach((u, o) => i.push([o, u])), i);
  }
  return Array.isArray(l) ? l.map(([i, u]) => [i, u]) : Object.entries(l);
}
function gg(l, i) {
  if (i === void 0) return { ...l };
  const u = { ...l },
    o = new Map();
  for (const d of Object.keys(u)) o.set(d.toLowerCase(), d);
  const c = new Set();
  for (const [d, p] of _T(i)) {
    const O = d.toLowerCase(),
      N = o.get(O);
    N === void 0
      ? ((u[d] = p), o.set(O, d), c.add(O))
      : c.has(O)
        ? (u[N] = `${u[N]}, ${p}`)
        : ((u[N] = p), c.add(O));
  }
  return u;
}
function vg(l) {
  return gg(AT, l);
}
function NT(l) {
  if (l === void 0) return;
  const i = {};
  return (
    new Headers(l).forEach((u, o) => {
      i[o] = u;
    }),
    Object.keys(i).length > 0 ? i : void 0
  );
}
const CT = 512;
function RT(l) {
  return l.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
class Sy extends Error {
  status;
  url;
  constructor(i) {
    const u =
        i.body.length === 0
          ? "empty response body"
          : "unparseable response body",
      o =
        i.body.length === 0
          ? ""
          : ` (starts with: ${JSON.stringify(RT(i.body.slice(0, CT)))})`;
    (super(
      `${i.surface} GraphQL request to ${i.url} returned HTTP ${i.status} with an ${u}${o}. Expected a JSON GraphQL response; the transport (proxy/gateway/auth) likely did not return one.`
    ),
      (this.name = "GraphQLTransportError"),
      (this.status = i.status),
      (this.url = i.url),
      (this.cause = i.cause));
  }
}
async function Eg(l, i, u) {
  const o = await l.text();
  let c;
  try {
    c = JSON.parse(o);
  } catch (d) {
    throw new Sy({ surface: i, url: u, status: l.status, body: o, cause: d });
  }
  if (!xT(c))
    throw new Sy({
      surface: i,
      url: u,
      status: l.status,
      body: o,
      cause: new Error("Parsed response body was not a GraphQL response")
    });
  return c;
}
function xT(l) {
  return l === null || typeof l != "object" || Array.isArray(l)
    ? !1
    : "data" in l || Array.isArray(l.errors);
}
const DT = { "Content-Type": "application/json", Accept: "application/json" };
class wT {
  clientFetch;
  pathData;
  apiVersion;
  graphql;
  constructor(i) {
    const u = MT(),
      o = zT(i?.instanceUrl ?? u.instanceUrl),
      c = i?.accessToken ?? u.accessToken;
    ((this.apiVersion = i?.apiVersion ?? u.apiVersion ?? ku),
      (this.pathData = bf(this.apiVersion)),
      (this.clientFetch = OT(o || void 0, c)),
      (this.graphql = Ef(this.executeRawGraphQL.bind(this))));
  }
  async executeRawGraphQL({
    query: i,
    variables: u,
    operationName: o,
    headers: c
  }) {
    const d = `${this.pathData}/graphql`,
      p = await this.clientFetch(d, {
        method: "POST",
        body: JSON.stringify({ query: i, variables: u, operationName: o }),
        headers: gg(DT, c)
      });
    return Eg(p, "Mosaic", d);
  }
}
function MT() {
  const l = globalThis.MOSAIC_ENV;
  return {
    instanceUrl: l?.instanceUrl,
    accessToken: l?.accessToken,
    apiVersion: l?.apiVersion
  };
}
function zT(l) {
  if (!l || l === "/") return "";
  let i = l;
  return (
    !i.startsWith("/") && !i.startsWith("http") && (i = `/${i}`),
    i.endsWith("/") && (i = i.slice(0, -1)),
    i
  );
}
const UT = "graphqlQuery";
class LT {
  graphql;
  constructor() {
    this.graphql = Ef(this.executeRawGraphQL.bind(this));
  }
  async executeRawGraphQL({ query: i, variables: u, operationName: o }) {
    return (
      await window.openai.callTool(UT, {
        query: i,
        ...(u != null ? { variables: u } : {}),
        ...(o != null ? { operationName: o } : {})
      })
    ).structuredContent;
  }
}
const Xl = "Accept-Language";
function bg(l) {
  return l ? void 0 : globalThis.SFDC_ENV?.language;
}
function jT(l) {
  const i = new Headers(l),
    u = bg(i.has(Xl));
  return u ? (i.set(Xl, u), i) : l;
}
const HT = (l) => {
    const [i, u] = l,
      o =
        i instanceof Request && !u?.headers
          ? i.headers.has(Xl)
          : new Headers(u?.headers).has(Xl),
      c = bg(o);
    return ot(c ? Kl(Xl, c, l) : l);
  },
  BT = "X-SFDC-Client-Name",
  qT = "X-SFDC-Client-Version",
  IT = "@salesforce/platform-sdk",
  VT = "12.18.0",
  GT = (l) => {
    let i = Kl(BT, IT, l);
    return ((i = Kl(qT, VT, i)), ot(i));
  },
  YT = "X-CSRF-Token";
function QT(l, i = {}) {
  const { protectedUrls: u = [], alwaysProtectedUrls: o = [] } = i;
  return async (c) => {
    const [d, p] = c,
      O = d instanceof Request ? d.url : d instanceof URL ? d.href : d,
      N = p?.method ?? (d instanceof Request ? d.method : void 0) ?? "GET";
    if (Ty(o, O) || (kT(N) && Ty(u, O))) {
      const M = await l.getToken();
      c = Kl(YT, M, c);
    }
    return ot(c);
  };
}
function kT(l) {
  const i = l.toLowerCase();
  return i === "post" || i === "put" || i === "patch" || i === "delete";
}
function Ty(l, i) {
  const u = new URL(i, globalThis.location?.href ?? "http://localhost");
  return l.some((o) => u.pathname.includes(o));
}
function XT(l, i = {}) {
  const u = QT(l, i);
  async function o(c) {
    const d = await u(c);
    return fetch(d[0], d[1]);
  }
  return (c, d) => (d ? d.applyRetry(async () => o(c)) : o(c));
}
const ZT = [400, 401, 403];
class KT extends qS {
  constructor(i) {
    (super(i), (this.csrfTokenManager = i));
  }
  csrfTokenManager;
  async shouldRetry(i, u) {
    return u.attempt >= 1 ? !1 : ZT.includes(i.status);
  }
  async calculateDelay(i, u) {
    return 0;
  }
  async prepareRetry(i, u) {
    await this.csrfTokenManager.refreshToken();
  }
}
class JT {
  constructor(i, u) {
    ((this.endpoint = i),
      (this.cacheName = u),
      (this.tokenPromise = this.startObtainToken()));
  }
  endpoint;
  cacheName;
  tokenPromise;
  refreshPromise;
  async getToken() {
    return ((this.tokenPromise ??= this.startObtainToken()), this.tokenPromise);
  }
  refreshToken() {
    return (
      this.refreshPromise ||
        (this.refreshPromise = this.withCache((i) => i.delete(this.endpoint))
          .then(
            () => (
              (this.tokenPromise = this.startObtainToken()),
              this.tokenPromise
            )
          )
          .finally(() => {
            this.refreshPromise = void 0;
          })),
      this.refreshPromise
    );
  }
  startObtainToken() {
    const i = this.obtainToken();
    return (
      i.catch(() => {
        this.tokenPromise === i && (this.tokenPromise = void 0);
      }),
      i
    );
  }
  async obtainToken() {
    const i = await this.withCache((c) => c.match(this.endpoint));
    if (i) {
      const c = await Oy(i).catch(() => {});
      if (c) return c;
      await this.withCache((d) => d.delete(this.endpoint));
    }
    const u = await fetch(this.endpoint, { method: "get" });
    if (!u.ok)
      throw new Error(`CSRF token request failed with status ${u.status}`);
    const o = await Oy(u);
    if (!o) throw new Error("CSRF token response did not contain a token");
    return (await this.withCache((c) => c.put(this.endpoint, u)), o);
  }
  async withCache(i) {
    if (this.cacheName && caches) {
      const u = await caches.open(this.cacheName);
      return i(u);
    } else return;
  }
}
async function Oy(l) {
  const i = await l.clone().json();
  if (typeof i != "object" || i === null || !("csrfToken" in i)) return;
  const { csrfToken: u } = i;
  return typeof u == "string" && u !== "" ? u : void 0;
}
const Ay = new Map();
function FT(l) {
  const { endpoint: i, cacheName: u, ...o } = l.csrf;
  let c = Ay.get(i);
  return (
    c || ((c = new JT(i, u)), Ay.set(i, c)),
    hg({ retry: XT(c, o), request: [GT, HT] }, IS(new KT(c)).service).service
  );
}
const _y = new Map();
function $T(l) {
  let i = _y.get(l);
  if (!i) {
    const u = QS().service,
      o = rT(u).service,
      c = JS(u, o).service,
      d = oT().service;
    ((i = { cache: u, cacheController: c, pubSub: d }), _y.set(l, i));
  }
  return i;
}
function PT(l, i) {
  const u = $T(l);
  return {
    shared: u,
    services: { cacheController: u.cacheController, pubSub: u.pubSub, fetch: i }
  };
}
const Ny = 300;
function WT(l, i) {
  try {
    return JSON.parse(JSON.stringify(l));
  } catch (u) {
    const o = i || "(anonymous)",
      c = new TypeError(
        `HttpGraphQLResourceCacheControlCommand: variables for operation "${o}" must be JSON-serializable. ${u.message}`
      );
    throw ((c.cause = u), c);
  }
}
function eO(l) {
  if (typeof l == "object" && l.type === "max-age") {
    const i = l.maxAge;
    return Number.isFinite(i) && i >= 0 ? i : Ny;
  }
  return Ny;
}
class tO extends yT {
  constructor(i, u, o) {
    (super(u),
      (this.url = o),
      (this.query = i.query),
      (this.normalizedOperationName = i.operationName ?? ""),
      (this.normalizedVariables = WT(
        i.variables ?? {},
        this.normalizedOperationName
      )),
      (this.cacheControl = i.cacheControl),
      (this.resolvedMaxAge = eO(i.cacheControl)),
      (this.headers = i.headers),
      (this.headersKey = NT(i.headers)));
  }
  url;
  query;
  normalizedVariables;
  normalizedOperationName;
  cacheControl;
  resolvedMaxAge;
  headers;
  headersKey;
  get fetchParams() {
    return [
      this.url,
      {
        method: "POST",
        headers: vg(this.headers),
        body: JSON.stringify({
          query: this.query,
          variables: this.normalizedVariables,
          operationName: this.normalizedOperationName
        })
      }
    ];
  }
  buildKey() {
    const i = {
      query: this.query,
      variables: this.normalizedVariables,
      operationName: this.normalizedOperationName
    };
    return (this.headersKey !== void 0 && (i.headers = this.headersKey), Jc(i));
  }
  readFromCache(i) {
    const u = this.buildKey(),
      o = i.get(u)?.value;
    return ot(
      o === void 0 ? gn(new X1("No cached entry found for this query.")) : vn(o)
    );
  }
  writeToCache(i, u) {
    if (
      u.isOk() &&
      u.value.data != null &&
      Object.keys(u.value.data).length > 0
    ) {
      const o = Math.floor(Date.now() / 1e3);
      i.set(this.buildKey(), {
        value: u.value.data,
        metadata: {
          cacheControl: {
            type: "max-age",
            maxAge: this.resolvedMaxAge,
            generatedTime: o
          }
        }
      });
    }
    return ot(void 0);
  }
  get cacheControlStrategyConfig() {
    const i = Math.floor(Date.now() / 1e3);
    return this.cacheControl === "no-cache"
      ? { type: "no-cache", now: i }
      : this.cacheControl === "only-if-cached"
        ? { type: "only-if-cached", now: i }
        : { type: "max-age", requestMaxAge: this.resolvedMaxAge, now: i };
  }
  responseHasErrors(i) {
    return i.errors && i.errors.length > 0;
  }
  processFetchReturnValue(i) {
    return this.responseHasErrors(i) ? gn(new ng(i)) : vn(i);
  }
}
const nO = "CACHE_MISS";
function aO() {
  return [
    {
      message:
        "No cached entry found for this query (cacheControl: 'only-if-cached').",
      extensions: { code: nO }
    }
  ];
}
function Sg(l) {
  if (J1(l) && l.data && typeof l.data == "object") {
    const i = l.data;
    if (i.data != null) return i.data;
  }
}
function iO(l) {
  return (i) => {
    if (i.isOk()) {
      const u = i.value;
      (qi(u), l({ data: u, errors: void 0 }));
    } else {
      const u = Sg(i.error);
      (u && qi(u), l({ data: u, errors: Qa(i.error) }));
    }
  };
}
async function lO(l, i = !1) {
  let u, o, c;
  try {
    const d = await l.execute();
    d.isOk()
      ? ((u = d.value.data), qi(u), (c = (p) => d.value.subscribe(p)))
      : ((u = Sg(d.error.failure)),
        u && qi(u),
        (o = i && u === void 0 ? aO() : Qa(d.error.failure)),
        (c = (p) => d.error.subscribe(p)));
  } catch (d) {
    o = Qa(d);
  }
  return {
    data: u,
    errors: o,
    subscribe(d) {
      return c ? c(iO(d)) : Iu;
    },
    async refresh() {
      await l.refresh();
    }
  };
}
function Ic(l) {
  return { data: void 0, errors: l, subscribe: () => Iu, refresh: nf };
}
function rO({ bundle: l, url: i, executeRaw: u, resolveEffectiveHeaders: o }) {
  const { services: c } = l;
  async function d({
    query: p,
    variables: O,
    operationName: N,
    cacheControl: M,
    headers: C
  }) {
    const S = gf(p);
    if (S.isErr()) return Ic(S.error);
    const D = S.value,
      k = vf(D, N);
    if (k !== "query")
      return Ic([
        {
          message: `DataSDK.graphql.query() requires a GraphQL query, received ${k}.`
        }
      ]);
    let X;
    try {
      const I = o ? o(C) : C;
      X = new tO(
        {
          query: mf(D),
          variables: O,
          operationName: N,
          cacheControl: M,
          headers: I
        },
        c,
        i
      );
    } catch (I) {
      return Ic(Qa(I));
    }
    return lO(X, M === "only-if-cached");
  }
  return { query: d, mutate: (p) => yg(u, p) };
}
const uO = 1,
  sO = `@salesforce/platform-sdk-data_v${uO}`;
class Cy {
  baseUrl;
  pathData;
  clientFetch;
  onStatus;
  apiVersion;
  graphql;
  constructor(i) {
    const u = oO();
    ((this.baseUrl = cO(i?.basePath ?? u.apiPath)),
      (this.apiVersion = i?.apiVersion ?? ku),
      (this.pathData = bf(this.apiVersion)));
    const o = `${this.pathData}/ui-api`,
      c = `${this.pathData}/graphql`;
    ((this.onStatus = i?.onStatus ?? {}),
      (this.clientFetch = FT({
        csrf: {
          endpoint: `${this.baseUrl}${o}/session/csrf`,
          cacheName: sO,
          protectedUrls: ["services/data/v", "services/apexrest"],
          alwaysProtectedUrls: ["services/apexrest"]
        }
      })));
    const d = (O, N) => this.fetch(O, N),
      p = PT(`${this.baseUrl}${this.pathData}`, d);
    this.graphql = rO({
      bundle: p,
      url: c,
      executeRaw: this.executeRawGraphQL.bind(this),
      resolveEffectiveHeaders: jT
    });
  }
  async fetch(i, u) {
    const o = this.applySalesforceBase(i),
      c = await this.clientFetch(o, u);
    return (await this.onStatus[c.status]?.(), c);
  }
  async executeRawGraphQL({
    query: i,
    variables: u,
    operationName: o,
    headers: c
  }) {
    const d = `${this.pathData}/graphql`,
      p = await this.fetch(d, {
        method: "POST",
        body: JSON.stringify({ query: i, variables: u, operationName: o }),
        headers: vg(c)
      });
    return Eg(p, "WebApp", d);
  }
  applySalesforceBase(i) {
    if (typeof i == "string") {
      if (i.startsWith("http")) return i;
      const u = i.startsWith("/") ? i : `/${i}`;
      return `${this.baseUrl}${u}`;
    }
    return i;
  }
}
function oO() {
  return { apiPath: globalThis.SFDC_ENV?.apiPath };
}
function cO(l) {
  if (!l || l === "/") return "";
  let i = l;
  return (
    i.startsWith("/") || (i = `/${i}`),
    i.endsWith("/") && (i = i.slice(0, -1)),
    i
  );
}
function fO(l) {
  const i = l,
    u = typeof i == "object" && i !== null ? i : void 0,
    o = u !== void 0 && "setup" in u,
    c = o ? u : u?.extension,
    d = o ? c?.name : u?.as;
  if (typeof c?.setup != "function")
    throw new Error(
      "Extension entry cannot attach: it is missing a setup function."
    );
  if (typeof d != "string" || d.length === 0)
    throw new Error(
      o
        ? 'Extension entry cannot attach: "name" must be a non-empty string.'
        : 'Extension entry cannot attach: alias "as" must be a non-empty string.'
    );
  return {
    extension: c,
    mountName: d,
    label: d === c.name ? `"${c.name}"` : `"${c.name}" (aliased as "${d}")`
  };
}
async function dO(l, i, u) {
  if (i.length === 0) return l;
  if ("ext" in l)
    throw new Error(
      'Cannot attach extensions: the base SDK already declares an "ext" member, which the extension container reserves.'
    );
  const o = i.map(fO);
  u?.preflight?.(o, l);
  const c = Object.create(l),
    d = Object.create(null),
    p = (M) => {
      throw new Error(
        `Cannot write "ext.${String(M)}" — ext is immutable once attached.`
      );
    },
    O = (M) => {
      throw new Error(`Cannot ${M} "ext" — ext is immutable once attached.`);
    },
    N = new Proxy(d, {
      set(M, C) {
        return p(C);
      },
      defineProperty(M, C) {
        return p(C);
      },
      deleteProperty(M, C) {
        return p(C);
      },
      preventExtensions() {
        return O("prevent extensions on");
      },
      setPrototypeOf() {
        return O("change the prototype of");
      }
    });
  Object.defineProperty(c, "ext", {
    value: N,
    enumerable: !0,
    writable: !1,
    configurable: !1
  });
  for (const { extension: M, mountName: C, label: S } of o) {
    if (Object.hasOwn(d, C))
      throw new Error(
        `Extension ${S} cannot attach: "${C}" is already defined by another extension.`
      );
    let D;
    try {
      D = await M.setup(c);
    } catch (k) {
      throw new Error(`Extension ${S} failed during setup.`, { cause: k });
    }
    Object.defineProperty(d, C, {
      value: D,
      enumerable: !0,
      writable: !1,
      configurable: !1
    });
  }
  return (Object.freeze(d), c);
}
async function hO(l) {
  try {
    switch (await zb(l?.surface)) {
      case Va.OpenAI:
        return new LT();
      case Va.WebApp:
        return new Cy(l?.webapp);
      case Va.MicroFrontend: {
        const i = globalThis.SFDC_ENV;
        return typeof i == "object" && i !== null ? new Cy(l?.webapp) : {};
      }
      case Va.Mosaic:
        return new wT(l?.mosaic);
      case Va.Claude:
        return new by(await jn.getInstance(), l?.claude);
      case Va.MCPApps:
        return new by(await jn.getInstance(), l?.mcpApps);
      default:
        return {};
    }
  } catch {
    return {};
  }
}
function mO(l) {
  return V1(
    (async () => {
      const i = await hO(l);
      return dO(i, [], { preflight: vT });
    })(),
    "createDataSDK"
  );
}
async function Tg(l, i) {
  const u = await mO();
  if (!u.graphql)
    throw new Error("Salesforce GraphQL is unavailable in this UI Bundle.");
  const o = await u.graphql.query({ query: l, variables: i });
  if (o.errors?.length)
    throw new Error(
      `GraphQL error: ${o.errors.map((c) => c.message).join("; ")}`
    );
  if (o.data == null) throw new Error("Salesforce returned no GraphQL data.");
  return o.data;
}
const pO = `
  query GetAccounts($first: Int!, $after: String) {
    uiapi {
      query {
        Account(first: $first, after: $after) {
          edges {
            node {
              Id
              Name { value }
              Type { value }
              Industry { value }
              BillingCity { value }
              BillingState { value }
            }
          }
          pageInfo { hasNextPage endCursor }
        }
      }
    }
  }
`;
async function yO() {
  const l = [];
  let i = null,
    u = !0;
  for (; u;) {
    const c = (await Tg(pO, { first: 100, after: i })).uiapi.query.Account;
    if (
      (l.push(...c.edges.map((d) => d.node)),
      (u = c.pageInfo.hasNextPage),
      (i = c.pageInfo.endCursor ?? null),
      u && !i)
    )
      throw new Error("Account pagination returned no cursor.");
  }
  return l.sort((o, c) =>
    (o.Name?.value ?? "").localeCompare(c.Name?.value ?? "")
  );
}
const gO = `
  query GetAccountOrders($accountId: ID!, $first: Int!, $after: String) {
    uiapi {
      query {
        Sales_Order__c(
          first: $first
          after: $after
          where: { Account__c: { eq: $accountId } }
        ) {
          edges {
            node {
              Id
              Name { value }
              Status__c { value }
              Total_Amount__c { value }
              Risk_Level__c { value }
            }
          }
          pageInfo { hasNextPage endCursor }
        }
      }
    }
  }
`;
async function vO(l) {
  const i = [];
  let u = null,
    o = !0;
  for (; o;) {
    const d = (await Tg(gO, { accountId: l, first: 50, after: u })).uiapi.query
      .Sales_Order__c;
    if (
      (i.push(...d.edges.map((p) => p.node)),
      (o = d.pageInfo.hasNextPage),
      (u = d.pageInfo.endCursor ?? null),
      o && !u)
    )
      throw new Error("Order pagination returned no cursor.");
  }
  return i;
}
const EO = [
    "Draft",
    "Confirmed",
    "Packed",
    "Shipped",
    "Delayed",
    "Delivered",
    "Cancelled"
  ],
  bO = new Set(["Delivered", "Cancelled"]),
  SO = [
    {
      label: "Order health",
      prompt:
        "Give me an order health summary for this Account, including total orders, total order value, open order value, delayed orders, and high-risk open orders."
    },
    {
      label: "Open value",
      prompt:
        "How much order value is still open for this Account, and which statuses contribute the most value?"
    },
    {
      label: "Delayed & high risk",
      prompt:
        "How many delayed or high-risk open orders does this Account have? Tell me what to prioritize."
    }
  ];
function Ry(l) {
  const i = Number(l.Total_Amount__c?.value ?? 0);
  return Number.isFinite(i) ? i : 0;
}
function xy(l) {
  return new Intl.NumberFormat(void 0, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(l);
}
function TO({ accountId: l, accountName: i, onAskAgent: u }) {
  const [o, c] = Xe.useState([]),
    [d, p] = Xe.useState(!0),
    [O, N] = Xe.useState(null),
    [M, C] = Xe.useState(0),
    [S, D] = Xe.useState(null),
    [k, X] = Xe.useState(null);
  Xe.useEffect(() => {
    let j = !1;
    return (
      p(!0),
      N(null),
      vO(l)
        .then((B) => {
          j || c(B);
        })
        .catch((B) => {
          j ||
            N(
              B instanceof Error
                ? B.message
                : "An unexpected error occurred while loading orders."
            );
        })
        .finally(() => {
          j || p(!1);
        }),
      () => {
        j = !0;
      }
    );
  }, [l, M]);
  const I = Xe.useMemo(() => {
      const j = o.filter((B) => !bO.has(B.Status__c?.value ?? ""));
      return {
        totalOrders: o.length,
        openValue: j.reduce((B, xe) => B + Ry(xe), 0),
        delayedOrders: j.filter((B) => B.Status__c?.value === "Delayed").length,
        highRiskOrders: j.filter((B) => B.Risk_Level__c?.value === "High")
          .length
      };
    }, [o]),
    F = Xe.useMemo(() => {
      const j = new Map();
      return (
        EO.forEach((B) => j.set(B, { count: 0, amount: 0 })),
        o.forEach((B) => {
          const xe = B.Status__c?.value || "Unknown",
            qe = j.get(xe) ?? { count: 0, amount: 0 };
          ((qe.count += 1), (qe.amount += Ry(B)), j.set(xe, qe));
        }),
        Array.from(j.entries()).filter(([, B]) => B.count > 0)
      );
    }, [o]),
    ge = Math.max(...F.map(([, j]) => j.amount), 1);
  async function ne(j, B) {
    (D(B), X(null));
    try {
      (await u(j),
        X(
          "Question sent. Look for the Order Health Card in Agentforce's reply."
        ));
    } catch (xe) {
      X(xe instanceof Error ? xe.message : "The request could not be sent.");
    } finally {
      D(null);
    }
  }
  return z.jsxs("section", {
    style: {
      background: "#fff",
      border: "1px solid #d8dde6",
      borderRadius: 12,
      boxShadow: "0 2px 8px rgba(23, 32, 51, 0.08)",
      minWidth: 0,
      padding: 18
    },
    children: [
      z.jsxs("header", {
        style: {
          alignItems: "flex-start",
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          justifyContent: "space-between"
        },
        children: [
          z.jsxs("div", {
            children: [
              z.jsx("p", {
                style: { color: "#5c5c5c", fontSize: 12, margin: "0 0 6px" },
                children: "LIVE SALESFORCE DATA"
              }),
              z.jsx("h2", {
                style: { fontSize: 20, margin: 0 },
                children: "Order health"
              })
            ]
          }),
          z.jsx("button", {
            disabled: d,
            onClick: () => C((j) => j + 1),
            style: {
              background: "#fff",
              border: "1px solid #c9cdd5",
              borderRadius: 6,
              cursor: d ? "not-allowed" : "pointer",
              padding: "7px 10px"
            },
            type: "button",
            children: "Refresh"
          })
        ]
      }),
      z.jsxs("p", {
        style: { color: "#5c5c5c", fontSize: 13, margin: "8px 0 16px" },
        children: [i, ": status mix, open value, and delivery risks."]
      }),
      d &&
        z.jsx("p", {
          role: "status",
          style: { color: "#5c5c5c" },
          children: "Loading related sales orders..."
        }),
      O &&
        z.jsxs("div", {
          role: "alert",
          style: {
            background: "#fff1f0",
            border: "1px solid #f2b8b5",
            borderRadius: 8,
            color: "#8e211b",
            padding: 12
          },
          children: [
            z.jsx("strong", { children: "Could not load Account orders." }),
            z.jsx("p", { style: { margin: "4px 0 0" }, children: O })
          ]
        }),
      !d &&
        !O &&
        z.jsx(z.Fragment, {
          children:
            o.length === 0
              ? z.jsx("p", {
                  style: { color: "#5c5c5c" },
                  children: "No sales orders are visible for this Account."
                })
              : z.jsxs(z.Fragment, {
                  children: [
                    z.jsx("div", {
                      style: {
                        display: "grid",
                        gap: 8,
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        marginBottom: 18
                      },
                      children: [
                        ["Total orders", String(I.totalOrders)],
                        ["Open value", xy(I.openValue)],
                        ["Delayed", String(I.delayedOrders)],
                        ["High-risk open", String(I.highRiskOrders)]
                      ].map(([j, B]) =>
                        z.jsxs(
                          "div",
                          {
                            style: {
                              background: "#f7f8fa",
                              border: "1px solid #e5e8ef",
                              borderRadius: 8,
                              padding: 10
                            },
                            children: [
                              z.jsx("span", {
                                style: {
                                  color: "#5c5c5c",
                                  display: "block",
                                  fontSize: 11,
                                  marginBottom: 4
                                },
                                children: j
                              }),
                              z.jsx("strong", {
                                style: { fontSize: 16 },
                                children: B
                              })
                            ]
                          },
                          j
                        )
                      )
                    }),
                    z.jsx("h3", {
                      style: { fontSize: 14, margin: "0 0 10px" },
                      children: "Order value by status"
                    }),
                    z.jsx("div", {
                      "aria-label": "Sales order value grouped by status",
                      role: "img",
                      style: { display: "grid", gap: 10 },
                      children: F.map(([j, B]) =>
                        z.jsxs(
                          "div",
                          {
                            style: {
                              alignItems: "center",
                              display: "grid",
                              gap: 8,
                              gridTemplateColumns:
                                "72px minmax(30px, 1fr) auto",
                              minWidth: 0
                            },
                            children: [
                              z.jsx("span", {
                                style: { fontSize: 11 },
                                children: j
                              }),
                              z.jsx("div", {
                                style: {
                                  background: "#e9edf4",
                                  borderRadius: 99,
                                  height: 12,
                                  overflow: "hidden"
                                },
                                children: z.jsx("div", {
                                  style: {
                                    background:
                                      j === "Delayed" ? "#d9534f" : "#1b96ff",
                                    borderRadius: 99,
                                    height: "100%",
                                    minWidth: B.amount > 0 ? 3 : 0,
                                    width: `${(B.amount / ge) * 100}%`
                                  }
                                })
                              }),
                              z.jsxs("span", {
                                style: { fontSize: 11, textAlign: "right" },
                                children: [xy(B.amount), " · ", B.count]
                              })
                            ]
                          },
                          j
                        )
                      )
                    }),
                    z.jsx("p", {
                      style: {
                        color: "#5c5c5c",
                        fontSize: 11,
                        margin: "10px 0 0"
                      },
                      children:
                        "Bars show total value; the final number is order count. Open value excludes delivered and cancelled orders."
                    })
                  ]
                })
        }),
      z.jsxs("div", {
        style: {
          borderTop: "1px solid #e5e8ef",
          marginTop: 16,
          paddingTop: 14
        },
        children: [
          z.jsx("p", {
            style: { color: "#5c5c5c", fontSize: 11, margin: "0 0 8px" },
            children: "TRY ASKING AGENTFORCE"
          }),
          z.jsx("div", {
            style: { display: "flex", flexWrap: "wrap", gap: 7 },
            children: SO.map(({ label: j, prompt: B }) =>
              z.jsx(
                "button",
                {
                  disabled: S !== null || d || !!O,
                  onClick: () => ne(B, j),
                  style: {
                    background: j === "Order health" ? "#0176d3" : "#f2f7fc",
                    border:
                      j === "Order health"
                        ? "1px solid #0176d3"
                        : "1px solid #c8dff1",
                    borderRadius: 6,
                    color: j === "Order health" ? "#fff" : "#1769aa",
                    cursor: S !== null || d || O ? "not-allowed" : "pointer",
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "8px 10px"
                  },
                  type: "button",
                  children: S === j ? "Sending..." : j
                },
                j
              )
            )
          }),
          k &&
            z.jsx("p", {
              role: "status",
              style: { color: "#5c5c5c", fontSize: 12, margin: "8px 0 0" },
              children: k
            })
        ]
      })
    ]
  });
}
const Du = [
  "Draft",
  "Confirmed",
  "Packed",
  "Shipped",
  "Delayed",
  "Delivered",
  "Cancelled"
];
function Og(l) {
  return typeof l == "object" && l !== null && !Array.isArray(l);
}
function Vu(l) {
  return typeof l == "number" && Number.isFinite(l) && l >= 0;
}
function Il(l) {
  return Vu(l) && Number.isInteger(l);
}
function OO(l) {
  return Og(l) && typeof l.status == "string" && Il(l.count) && Vu(l.amount);
}
function AO(l) {
  let i;
  try {
    i = JSON.parse(l);
  } catch {
    return { ok: !1, error: "The order summary data could not be parsed." };
  }
  if (!Og(i) || typeof i.accountName != "string")
    return { ok: !1, error: "The order summary data is missing its Account." };
  const u = i.totalOrders,
    o = i.totalOrderValue,
    c = i.openOrders,
    d = i.openOrderValue,
    p = i.delayedOrders,
    O = i.highRiskOpenOrders;
  if (!Il(u) || !Vu(o) || !Il(c) || !Vu(d) || !Il(p) || !Il(O))
    return {
      ok: !1,
      error: "The order summary contains invalid metric values."
    };
  const N = i.statusBreakdown;
  return !Array.isArray(N) || !N.every(OO)
    ? {
        ok: !1,
        error: "The order summary contains an invalid status breakdown."
      }
    : {
        ok: !0,
        payload: {
          accountName: i.accountName,
          totalOrders: u,
          totalOrderValue: o,
          openOrders: c,
          openOrderValue: d,
          delayedOrders: p,
          highRiskOpenOrders: O,
          statusBreakdown: N
        }
      };
}
function Vc(l) {
  return new Intl.NumberFormat(void 0, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(l);
}
function _O({ payloadJson: l }) {
  const i = AO(l);
  if (!i.ok)
    return z.jsx("section", {
      role: "alert",
      style: Qe.error,
      children: i.error
    });
  const u = i.payload,
    o = [...u.statusBreakdown].sort((d, p) => {
      const O = Du.indexOf(d.status),
        N = Du.indexOf(p.status);
      return (
        (O < 0 ? Du.length : O) - (N < 0 ? Du.length : N) ||
        d.status.localeCompare(p.status)
      );
    }),
    c = Math.max(...o.map((d) => d.amount), 1);
  return z.jsxs("section", {
    "aria-label": "Account order health summary",
    style: Qe.card,
    children: [
      z.jsxs("header", {
        style: Qe.header,
        children: [
          z.jsxs("div", {
            children: [
              z.jsx("p", {
                style: Qe.eyebrow,
                children: "ACCOUNT ORDER HEALTH"
              }),
              z.jsx("h2", { style: Qe.accountName, children: u.accountName })
            ]
          }),
          z.jsx("span", { style: Qe.badge, children: "LIVE DATA" })
        ]
      }),
      z.jsx("div", {
        style: Qe.metrics,
        children: [
          ["Total orders", String(u.totalOrders)],
          ["Total order value", Vc(u.totalOrderValue)],
          ["Open orders", String(u.openOrders)],
          ["Open order value", Vc(u.openOrderValue)]
        ].map(([d, p]) =>
          z.jsxs(
            "div",
            {
              style: Qe.metric,
              children: [
                z.jsx("span", { style: Qe.metricLabel, children: d }),
                z.jsx("strong", { style: Qe.metricValue, children: p })
              ]
            },
            d
          )
        )
      }),
      z.jsxs("div", {
        style: Qe.riskSummary,
        children: [
          z.jsx("strong", { children: "Needs attention" }),
          z.jsxs("span", {
            children: [
              u.delayedOrders,
              " delayed · ",
              u.highRiskOpenOrders,
              " ",
              "high-risk open"
            ]
          })
        ]
      }),
      z.jsx("h3", { style: Qe.chartTitle, children: "Order value by status" }),
      o.length === 0
        ? z.jsx("p", {
            style: Qe.empty,
            children: "No visible orders were returned."
          })
        : z.jsx("div", {
            "aria-label": "Order value by status",
            role: "img",
            style: Qe.chart,
            children: o.map((d) =>
              z.jsxs(
                "div",
                {
                  style: Qe.row,
                  children: [
                    z.jsx("span", { style: Qe.status, children: d.status }),
                    z.jsx("div", {
                      style: Qe.track,
                      children: z.jsx("div", {
                        style: {
                          ...Qe.bar,
                          background:
                            d.status === "Delayed" ? "#d9534f" : "#1b96ff",
                          width: `${(d.amount / c) * 100}%`
                        }
                      })
                    }),
                    z.jsxs("span", {
                      style: Qe.amount,
                      children: [Vc(d.amount), " · ", d.count]
                    })
                  ]
                },
                d.status
              )
            )
          }),
      z.jsx("p", {
        style: Qe.note,
        children:
          "Open value excludes delivered and cancelled orders. Metrics reflect records visible to your Salesforce user."
      })
    ]
  });
}
const Qe = {
    card: {
      background: "#ffffff",
      border: "1px solid #dfe7f1",
      borderRadius: 12,
      boxSizing: "border-box",
      color: "#172033",
      fontFamily: "Arial, sans-serif",
      padding: 14,
      width: "100%"
    },
    header: {
      alignItems: "center",
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 12
    },
    eyebrow: {
      color: "#68758a",
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: 1,
      margin: "0 0 4px"
    },
    accountName: { fontSize: 15, margin: 0, overflowWrap: "anywhere" },
    badge: {
      background: "#edf5fc",
      borderRadius: 20,
      color: "#1769aa",
      fontSize: 8,
      fontWeight: 700,
      letterSpacing: 0.4,
      padding: "5px 7px"
    },
    metrics: {
      display: "grid",
      gap: 7,
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))"
    },
    metric: {
      background: "#f6f8fb",
      border: "1px solid #e6ebf2",
      borderRadius: 8,
      minWidth: 0,
      padding: 8
    },
    metricLabel: {
      color: "#69778b",
      display: "block",
      fontSize: 9,
      marginBottom: 4
    },
    metricValue: { display: "block", fontSize: 14, overflowWrap: "anywhere" },
    riskSummary: {
      alignItems: "center",
      background: "#fff8e6",
      border: "1px solid #f4dfaa",
      borderRadius: 8,
      color: "#694d00",
      display: "flex",
      flexWrap: "wrap",
      fontSize: 10,
      gap: 6,
      justifyContent: "space-between",
      marginTop: 9,
      padding: "8px 9px"
    },
    chartTitle: { fontSize: 12, margin: "13px 0 8px" },
    chart: { display: "grid", gap: 7 },
    row: {
      alignItems: "center",
      display: "grid",
      gap: 7,
      gridTemplateColumns: "58px minmax(30px, 1fr) auto",
      minWidth: 0
    },
    status: { color: "#364152", fontSize: 9 },
    track: {
      background: "#e9edf4",
      borderRadius: 99,
      height: 8,
      overflow: "hidden"
    },
    bar: { borderRadius: 99, height: "100%", minWidth: 2 },
    amount: {
      color: "#364152",
      fontSize: 9,
      textAlign: "right",
      whiteSpace: "nowrap"
    },
    note: { color: "#7a8698", fontSize: 8, lineHeight: 1.4, margin: "9px 0 0" },
    empty: { color: "#69778b", fontSize: 10 },
    error: {
      background: "#fff1f0",
      border: "1px solid #f2b8b5",
      borderRadius: 8,
      color: "#8e211b",
      fontFamily: "Arial, sans-serif",
      fontSize: 11,
      padding: 12
    }
  },
  NO = q1(M1),
  Ag = "0Xxaj000004xWsqCAE";
function Gc(l) {
  return l.Name?.value?.trim() || "Unnamed Account";
}
function Yc(l) {
  return [l.BillingCity?.value, l.BillingState?.value]
    .filter(Boolean)
    .join(", ");
}
function Dy(l, i) {
  let u;
  return Promise.race([
    l,
    new Promise((o, c) => {
      u = setTimeout(
        () => c(new Error(`${i} was not acknowledged within 10 seconds.`)),
        1e4
      );
    })
  ]).finally(() => {
    u !== void 0 && clearTimeout(u);
  });
}
function CO({ onStatus: l }) {
  return (
    Xe.useEffect(() => {
      let i = !0,
        u = null;
      const o = () => {
        i && l("Agentforce ready");
      };
      try {
        (NO.embedAcc(
          {
            agentId: Ag,
            agentLabel: "Account Order Assistant",
            floatingButtonLabel: "Ask Agentforce",
            styleTokens: {
              fabBackground: "#0176d3",
              fabForegroundColor: "#ffffff",
              headerBlockBackground: "#0176d3",
              headerBlockTextColor: "#ffffff"
            },
            renderingConfig: { mode: "floating", showHeaderIcon: !0 }
          },
          {},
          void 0,
          {
            onError: (c) => {
              console.error("Agentforce chat failed to load.", c);
              const d =
                typeof c == "object" &&
                c !== null &&
                "type" in c &&
                typeof c.type == "string"
                  ? c.type
                  : "unknown";
              l(`Agentforce failed to load (${d}).`);
            }
          }
        ),
          Promise.resolve().then(() => {
            if (!i) return;
            const c = Zc();
            if (!c) {
              l("Agentforce chat bridge is unavailable.");
              return;
            }
            ((u = c.chatClientComponent),
              u.addEventListener("accready", o, { once: !0 }),
              u.style.opacity !== "0" && o());
          }));
      } catch (c) {
        (console.error("Agentforce chat could not be initialized.", c),
          l(
            `Agentforce could not be initialized: ${c instanceof Error ? c.message : String(c)}`
          ));
      }
      return () => {
        ((i = !1), u?.removeEventListener("accready", o));
      };
    }, [l]),
    null
  );
}
function RO() {
  const [l, i] = Xe.useState([]),
    [u, o] = Xe.useState(""),
    [c, d] = Xe.useState(""),
    [p, O] = Xe.useState("Connecting to Agentforce..."),
    [N, M] = Xe.useState(""),
    [C, S] = Xe.useState(!0),
    [D, k] = Xe.useState(null);
  Xe.useEffect(() => {
    let ne = !1;
    return (
      yO()
        .then((j) => {
          ne || (i(j), o(j[0]?.Id ?? ""));
        })
        .catch((j) => {
          ne ||
            k(
              j instanceof Error
                ? j.message
                : "An unexpected error occurred while loading Accounts."
            );
        })
        .finally(() => {
          ne || S(!1);
        }),
      () => {
        ne = !0;
      }
    );
  }, []);
  const X = Xe.useMemo(() => {
      const ne = c.trim().toLocaleLowerCase();
      return ne
        ? l.filter((j) =>
            [Gc(j), j.Type?.value, j.Industry?.value, Yc(j)]
              .filter(Boolean)
              .some((B) => B?.toLocaleLowerCase().includes(ne))
          )
        : l;
    }, [l, c]),
    I = l.find((ne) => ne.Id === u),
    F = I ? Gc(I) : "";
  Xe.useEffect(() => {
    if (p !== "Agentforce ready" || !I) return;
    const ne = Zc();
    if (!ne) return;
    let j = !0;
    return (
      Dy(
        ne.setContext(
          [{ name: "currentRecordId", value: I.Id, type: "Text" }],
          { awaitApplied: !0 }
        ),
        "Account context"
      )
        .then(({ applied: B }) => {
          (j &&
            M(`Context sent to agent: ${F} (${I.Id}), variables applied: ${B}`),
            j &&
              B !== 1 &&
              O(
                "Agentforce is ready, but the selected Account context was not applied."
              ));
        })
        .catch((B) => {
          (console.error(
            "Could not sync the selected Account with Agentforce.",
            B
          ),
            j &&
              O(
                `Agentforce is ready, but Account context failed: ${B instanceof Error ? B.message : String(B)}`
              ));
        }),
      () => {
        j = !1;
      }
    );
  }, [p, I?.Id]);
  async function ge(ne) {
    const j = Zc();
    if (!j) throw new Error("Agentforce is not ready yet.");
    if (!I) throw new Error("Select an Account before asking for an analysis.");
    await Dy(
      j.execute(
        `${ne}

Selected Account: "${F}" (Salesforce Account ID: ${I.Id}). Use the Get Account Order Health action for this exact Account, include its native Order Health Card, and do not invent metrics or use another Account.`,
        Ag
      ),
      "Agentforce request"
    );
  }
  return z.jsxs("main", {
    style: ue.page,
    children: [
      z.jsxs("header", {
        style: ue.topbar,
        children: [
          z.jsx(CO, { onStatus: O }),
          z.jsx("div", {
            style: ue.brandMark,
            "aria-hidden": "true",
            children: "O"
          }),
          z.jsxs("div", {
            children: [
              z.jsx("p", {
                style: ue.eyebrow,
                children: "SALESFORCE · ORDER INTELLIGENCE"
              }),
              z.jsx("h1", {
                style: ue.pageTitle,
                children: "Account Order Explorer"
              }),
              z.jsx("p", {
                style: ue.subtitle,
                children:
                  "Browse Accounts, understand order health, and ask Agentforce for an explanation."
              }),
              z.jsx("p", {
                role: "status",
                style: ue.agentStatus,
                children: p
              }),
              N &&
                z.jsx("p", {
                  role: "status",
                  style: ue.agentStatus,
                  children: N
                })
            ]
          })
        ]
      }),
      z.jsxs("div", {
        style: ue.workspace,
        children: [
          z.jsxs("aside", {
            style: ue.panel,
            children: [
              z.jsxs("div", {
                style: ue.panelHeading,
                children: [
                  z.jsxs("div", {
                    children: [
                      z.jsx("p", {
                        style: ue.eyebrow,
                        children: "YOUR SALESFORCE DATA"
                      }),
                      z.jsx("h2", {
                        style: ue.panelTitle,
                        children: "Accounts"
                      })
                    ]
                  }),
                  !C &&
                    z.jsx("span", { style: ue.countBadge, children: l.length })
                ]
              }),
              z.jsx("label", {
                htmlFor: "account-search",
                style: ue.searchLabel,
                children: "Find an Account"
              }),
              z.jsx("input", {
                autoComplete: "off",
                id: "account-search",
                onChange: (ne) => d(ne.target.value),
                placeholder: "Search name, industry, location...",
                style: ue.searchInput,
                type: "search",
                value: c
              }),
              C &&
                z.jsx("p", {
                  role: "status",
                  style: ue.mutedText,
                  children: "Loading Accounts from Salesforce..."
                }),
              D &&
                z.jsxs("div", {
                  role: "alert",
                  style: ue.errorBox,
                  children: [
                    z.jsx("strong", { children: "Could not load Accounts." }),
                    z.jsx("p", { style: { margin: "5px 0 0" }, children: D })
                  ]
                }),
              !C &&
                !D &&
                l.length === 0 &&
                z.jsx("p", {
                  style: ue.mutedText,
                  children: "No Accounts are visible to your Salesforce user."
                }),
              !C &&
                !D &&
                l.length > 0 &&
                X.length === 0 &&
                z.jsx("p", {
                  style: ue.mutedText,
                  children: "No Accounts match your search."
                }),
              z.jsx("div", {
                "aria-label": "Salesforce Accounts",
                style: ue.accountList,
                children: X.map((ne) => {
                  const j = ne.Id === u,
                    B = Yc(ne);
                  return z.jsxs(
                    "button",
                    {
                      "aria-current": j ? "true" : void 0,
                      onClick: () => o(ne.Id),
                      style: {
                        ...ue.accountButton,
                        ...(j ? ue.selectedAccountButton : {})
                      },
                      type: "button",
                      children: [
                        z.jsx("span", {
                          style: ue.accountName,
                          children: Gc(ne)
                        }),
                        z.jsx("span", {
                          style: ue.accountMeta,
                          children:
                            [ne.Type?.value, ne.Industry?.value]
                              .filter(Boolean)
                              .join(" · ") || "Account"
                        }),
                        B &&
                          z.jsx("span", { style: ue.accountMeta, children: B })
                      ]
                    },
                    ne.Id
                  );
                })
              }),
              z.jsxs("p", {
                style: ue.listFootnote,
                children: ["Showing ", X.length, " of ", l.length, " Accounts"]
              })
            ]
          }),
          I
            ? z.jsxs("section", {
                style: ue.dashboardColumn,
                children: [
                  z.jsxs("div", {
                    style: ue.accountBanner,
                    children: [
                      z.jsxs("div", {
                        children: [
                          z.jsx("p", {
                            style: ue.eyebrow,
                            children: "SELECTED ACCOUNT"
                          }),
                          z.jsx("h2", {
                            style: ue.selectedAccountTitle,
                            children: F
                          }),
                          z.jsx("p", {
                            style: ue.mutedText,
                            children:
                              [I.Type?.value, I.Industry?.value, Yc(I)]
                                .filter(Boolean)
                                .join(" · ") || "Account order overview"
                          })
                        ]
                      }),
                      z.jsx("div", {
                        "aria-hidden": "true",
                        style: ue.accountIcon,
                        children: F.charAt(0).toUpperCase()
                      })
                    ]
                  }),
                  z.jsx(TO, { accountId: I.Id, accountName: F, onAskAgent: ge })
                ]
              })
            : z.jsxs("section", {
                style: ue.emptyState,
                children: [
                  z.jsx("div", {
                    style: ue.emptyIcon,
                    "aria-hidden": "true",
                    children: D ? "!" : "↗"
                  }),
                  z.jsx("h2", {
                    style: ue.panelTitle,
                    children: D
                      ? "Account data is unavailable"
                      : C
                        ? "Preparing your workspace"
                        : "Select an Account"
                  }),
                  z.jsx("p", {
                    style: ue.mutedText,
                    children: D
                      ? "Resolve the Salesforce data access issue and reload the app."
                      : "Choose an Account from the list to see its related sales orders and insights."
                  })
                ]
              })
        ]
      }),
      z.jsx("footer", {
        style: ue.footer,
        children:
          "Account and order data are retrieved from Salesforce using the signed-in user's access."
      })
    ]
  });
}
const ue = {
    page: {
      background: "#f3f6fb",
      boxSizing: "border-box",
      color: "#172033",
      fontFamily: "Arial, sans-serif",
      minHeight: "100vh",
      padding: "24px 28px"
    },
    topbar: {
      alignItems: "center",
      display: "flex",
      gap: 14,
      margin: "0 auto 22px",
      maxWidth: 1800
    },
    brandMark: {
      alignItems: "center",
      background: "linear-gradient(135deg, #0176d3, #00a1e0)",
      borderRadius: 12,
      boxShadow: "0 6px 16px rgba(1, 118, 211, .22)",
      color: "#fff",
      display: "flex",
      fontSize: 22,
      fontWeight: 700,
      height: 46,
      justifyContent: "center",
      width: 46
    },
    eyebrow: {
      color: "#68758a",
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: 1.1,
      margin: "0 0 5px"
    },
    pageTitle: { fontSize: 25, letterSpacing: -0.5, margin: 0 },
    subtitle: { color: "#667085", fontSize: 13, margin: "5px 0 0" },
    agentStatus: { color: "#69778b", fontSize: 11, margin: "4px 0 0" },
    workspace: {
      alignItems: "start",
      display: "grid",
      gap: 16,
      gridTemplateColumns: "minmax(230px, 270px) minmax(0, 1fr)",
      margin: "0 auto",
      maxWidth: 1800
    },
    panel: {
      background: "#fff",
      border: "1px solid #e1e7f0",
      borderRadius: 12,
      boxShadow: "0 3px 12px rgba(23, 32, 51, .045)",
      minWidth: 0,
      padding: 16
    },
    panelHeading: {
      alignItems: "center",
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 14
    },
    panelTitle: { fontSize: 18, letterSpacing: -0.2, margin: 0 },
    countBadge: {
      background: "#edf5fc",
      borderRadius: 20,
      color: "#1769aa",
      fontSize: 12,
      fontWeight: 700,
      padding: "5px 9px"
    },
    searchLabel: {
      color: "#364152",
      display: "block",
      fontSize: 12,
      fontWeight: 700,
      marginBottom: 6
    },
    searchInput: {
      background: "#fff",
      border: "1px solid #cbd4e1",
      borderRadius: 7,
      boxSizing: "border-box",
      font: "inherit",
      fontSize: 12,
      marginBottom: 10,
      outlineColor: "#0176d3",
      padding: "10px 11px",
      width: "100%"
    },
    accountList: {
      display: "grid",
      gap: 5,
      maxHeight: "calc(100vh - 300px)",
      minHeight: 140,
      overflowY: "auto"
    },
    accountButton: {
      background: "#fff",
      border: "1px solid transparent",
      borderRadius: 8,
      color: "#172033",
      cursor: "pointer",
      minWidth: 0,
      padding: "10px 9px",
      textAlign: "left"
    },
    selectedAccountButton: {
      background: "#eff7ff",
      borderColor: "#91c9f7",
      boxShadow: "inset 3px 0 #0176d3"
    },
    accountName: {
      display: "block",
      fontSize: 12,
      fontWeight: 700,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    },
    accountMeta: {
      color: "#778397",
      display: "block",
      fontSize: 10,
      marginTop: 4,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    },
    listFootnote: {
      borderTop: "1px solid #edf0f5",
      color: "#7a8698",
      fontSize: 10,
      margin: "12px 0 0",
      paddingTop: 10
    },
    dashboardColumn: { display: "grid", gap: 12, minWidth: 0 },
    accountBanner: {
      alignItems: "center",
      background: "linear-gradient(120deg, #fff, #f8fbff)",
      border: "1px solid #e1e7f0",
      borderRadius: 12,
      boxShadow: "0 3px 12px rgba(23, 32, 51, .045)",
      display: "flex",
      justifyContent: "space-between",
      minWidth: 0,
      padding: "15px 18px"
    },
    selectedAccountTitle: {
      fontSize: 20,
      letterSpacing: -0.4,
      margin: 0,
      overflowWrap: "anywhere"
    },
    mutedText: { color: "#69778b", fontSize: 11, lineHeight: 1.5 },
    accountIcon: {
      alignItems: "center",
      background: "#e5f2fc",
      borderRadius: 10,
      color: "#1769aa",
      display: "flex",
      flex: "0 0 auto",
      fontSize: 18,
      fontWeight: 700,
      height: 40,
      justifyContent: "center",
      marginLeft: 10,
      width: 40
    },
    errorBox: {
      background: "#fff1f0",
      border: "1px solid #f2b8b5",
      borderRadius: 8,
      color: "#8e211b",
      fontSize: 11,
      margin: "8px 0",
      padding: 10
    },
    emptyState: {
      alignContent: "center",
      background: "#fff",
      border: "1px solid #e1e7f0",
      borderRadius: 12,
      boxShadow: "0 3px 12px rgba(23, 32, 51, .045)",
      minHeight: 300,
      padding: 24,
      textAlign: "center"
    },
    emptyIcon: {
      alignItems: "center",
      background: "#edf5fc",
      borderRadius: 18,
      color: "#0176d3",
      display: "flex",
      fontSize: 22,
      height: 52,
      justifyContent: "center",
      margin: "0 auto 16px",
      width: 52
    },
    footer: {
      color: "#7a8698",
      fontSize: 10,
      margin: "18px auto 0",
      maxWidth: 1800
    }
  },
  wy = new URLSearchParams(window.location.search).get("payload");
DE.createRoot(document.getElementById("root")).render(
  wy === null ? z.jsx(RO, {}) : z.jsx(_O, { payloadJson: wy })
);
