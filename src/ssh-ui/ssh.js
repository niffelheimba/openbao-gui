function Y0(f) {
  return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f;
}
var Sf = { exports: {} }, w = {};
var Rd;
function G0() {
  if (Rd) return w;
  Rd = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), g = /* @__PURE__ */ Symbol.for("react.portal"), y = /* @__PURE__ */ Symbol.for("react.fragment"), o = /* @__PURE__ */ Symbol.for("react.strict_mode"), O = /* @__PURE__ */ Symbol.for("react.profiler"), D = /* @__PURE__ */ Symbol.for("react.consumer"), C = /* @__PURE__ */ Symbol.for("react.context"), B = /* @__PURE__ */ Symbol.for("react.forward_ref"), M = /* @__PURE__ */ Symbol.for("react.suspense"), S = /* @__PURE__ */ Symbol.for("react.memo"), X = /* @__PURE__ */ Symbol.for("react.lazy"), H = /* @__PURE__ */ Symbol.for("react.activity"), J = Symbol.iterator;
  function El(d) {
    return d === null || typeof d != "object" ? null : (d = J && d[J] || d["@@iterator"], typeof d == "function" ? d : null);
  }
  var pl = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, fl = Object.assign, vl = {};
  function Dl(d, T, x) {
    this.props = d, this.context = T, this.refs = vl, this.updater = x || pl;
  }
  Dl.prototype.isReactComponent = {}, Dl.prototype.setState = function(d, T) {
    if (typeof d != "object" && typeof d != "function" && d != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, d, T, "setState");
  }, Dl.prototype.forceUpdate = function(d) {
    this.updater.enqueueForceUpdate(this, d, "forceUpdate");
  };
  function nt() {
  }
  nt.prototype = Dl.prototype;
  function Tl(d, T, x) {
    this.props = d, this.context = T, this.refs = vl, this.updater = x || pl;
  }
  var ql = Tl.prototype = new nt();
  ql.constructor = Tl, fl(ql, Dl.prototype), ql.isPureReactComponent = !0;
  var Ll = Array.isArray;
  function _l() {
  }
  var W = { H: null, A: null, T: null, S: null }, Q = Object.prototype.hasOwnProperty;
  function Cl(d, T, x) {
    var N = x.ref;
    return {
      $$typeof: f,
      type: d,
      key: T,
      ref: N !== void 0 ? N : null,
      props: x
    };
  }
  function Gt(d, T) {
    return Cl(d.type, T, d.props);
  }
  function it(d) {
    return typeof d == "object" && d !== null && d.$$typeof === f;
  }
  function Yl(d) {
    var T = { "=": "=0", ":": "=2" };
    return "$" + d.replace(/[=:]/g, function(x) {
      return T[x];
    });
  }
  var Rt = /\/+/g;
  function ct(d, T) {
    return typeof d == "object" && d !== null && d.key != null ? Yl("" + d.key) : T.toString(36);
  }
  function Xl(d) {
    switch (d.status) {
      case "fulfilled":
        return d.value;
      case "rejected":
        throw d.reason;
      default:
        switch (typeof d.status == "string" ? d.then(_l, _l) : (d.status = "pending", d.then(
          function(T) {
            d.status === "pending" && (d.status = "fulfilled", d.value = T);
          },
          function(T) {
            d.status === "pending" && (d.status = "rejected", d.reason = T);
          }
        )), d.status) {
          case "fulfilled":
            return d.value;
          case "rejected":
            throw d.reason;
        }
    }
    throw d;
  }
  function z(d, T, x, N, K) {
    var F = typeof d;
    (F === "undefined" || F === "boolean") && (d = null);
    var L = !1;
    if (d === null) L = !0;
    else
      switch (F) {
        case "bigint":
        case "string":
        case "number":
          L = !0;
          break;
        case "object":
          switch (d.$$typeof) {
            case f:
            case g:
              L = !0;
              break;
            case X:
              return L = d._init, z(
                L(d._payload),
                T,
                x,
                N,
                K
              );
          }
      }
    if (L)
      return K = K(d), L = N === "" ? "." + ct(d, 0) : N, Ll(K) ? (x = "", L != null && (x = L.replace(Rt, "$&/") + "/"), z(K, T, x, "", function(Nt) {
        return Nt;
      })) : K != null && (it(K) && (K = Gt(
        K,
        x + (K.key == null || d && d.key === K.key ? "" : ("" + K.key).replace(
          Rt,
          "$&/"
        ) + "/") + L
      )), T.push(K)), 1;
    L = 0;
    var Ql = N === "" ? "." : N + ":";
    if (Ll(d))
      for (var gl = 0; gl < d.length; gl++)
        N = d[gl], F = Ql + ct(N, gl), L += z(
          N,
          T,
          x,
          F,
          K
        );
    else if (gl = El(d), typeof gl == "function")
      for (d = gl.call(d), gl = 0; !(N = d.next()).done; )
        N = N.value, F = Ql + ct(N, gl++), L += z(
          N,
          T,
          x,
          F,
          K
        );
    else if (F === "object") {
      if (typeof d.then == "function")
        return z(
          Xl(d),
          T,
          x,
          N,
          K
        );
      throw T = String(d), Error(
        "Objects are not valid as a React child (found: " + (T === "[object Object]" ? "object with keys {" + Object.keys(d).join(", ") + "}" : T) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return L;
  }
  function R(d, T, x) {
    if (d == null) return d;
    var N = [], K = 0;
    return z(d, N, "", "", function(F) {
      return T.call(x, F, K++);
    }), N;
  }
  function U(d) {
    if (d._status === -1) {
      var T = d._result;
      T = T(), T.then(
        function(x) {
          (d._status === 0 || d._status === -1) && (d._status = 1, d._result = x);
        },
        function(x) {
          (d._status === 0 || d._status === -1) && (d._status = 2, d._result = x);
        }
      ), d._status === -1 && (d._status = 0, d._result = T);
    }
    if (d._status === 1) return d._result.default;
    throw d._result;
  }
  var il = typeof reportError == "function" ? reportError : function(d) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var T = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof d == "object" && d !== null && typeof d.message == "string" ? String(d.message) : String(d),
        error: d
      });
      if (!window.dispatchEvent(T)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", d);
      return;
    }
    console.error(d);
  }, ol = {
    map: R,
    forEach: function(d, T, x) {
      R(
        d,
        function() {
          T.apply(this, arguments);
        },
        x
      );
    },
    count: function(d) {
      var T = 0;
      return R(d, function() {
        T++;
      }), T;
    },
    toArray: function(d) {
      return R(d, function(T) {
        return T;
      }) || [];
    },
    only: function(d) {
      if (!it(d))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return d;
    }
  };
  return w.Activity = H, w.Children = ol, w.Component = Dl, w.Fragment = y, w.Profiler = O, w.PureComponent = Tl, w.StrictMode = o, w.Suspense = M, w.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = W, w.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(d) {
      return W.H.useMemoCache(d);
    }
  }, w.cache = function(d) {
    return function() {
      return d.apply(null, arguments);
    };
  }, w.cacheSignal = function() {
    return null;
  }, w.cloneElement = function(d, T, x) {
    if (d == null)
      throw Error(
        "The argument must be a React element, but you passed " + d + "."
      );
    var N = fl({}, d.props), K = d.key;
    if (T != null)
      for (F in T.key !== void 0 && (K = "" + T.key), T)
        !Q.call(T, F) || F === "key" || F === "__self" || F === "__source" || F === "ref" && T.ref === void 0 || (N[F] = T[F]);
    var F = arguments.length - 2;
    if (F === 1) N.children = x;
    else if (1 < F) {
      for (var L = Array(F), Ql = 0; Ql < F; Ql++)
        L[Ql] = arguments[Ql + 2];
      N.children = L;
    }
    return Cl(d.type, K, N);
  }, w.createContext = function(d) {
    return d = {
      $$typeof: C,
      _currentValue: d,
      _currentValue2: d,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, d.Provider = d, d.Consumer = {
      $$typeof: D,
      _context: d
    }, d;
  }, w.createElement = function(d, T, x) {
    var N, K = {}, F = null;
    if (T != null)
      for (N in T.key !== void 0 && (F = "" + T.key), T)
        Q.call(T, N) && N !== "key" && N !== "__self" && N !== "__source" && (K[N] = T[N]);
    var L = arguments.length - 2;
    if (L === 1) K.children = x;
    else if (1 < L) {
      for (var Ql = Array(L), gl = 0; gl < L; gl++)
        Ql[gl] = arguments[gl + 2];
      K.children = Ql;
    }
    if (d && d.defaultProps)
      for (N in L = d.defaultProps, L)
        K[N] === void 0 && (K[N] = L[N]);
    return Cl(d, F, K);
  }, w.createRef = function() {
    return { current: null };
  }, w.forwardRef = function(d) {
    return { $$typeof: B, render: d };
  }, w.isValidElement = it, w.lazy = function(d) {
    return {
      $$typeof: X,
      _payload: { _status: -1, _result: d },
      _init: U
    };
  }, w.memo = function(d, T) {
    return {
      $$typeof: S,
      type: d,
      compare: T === void 0 ? null : T
    };
  }, w.startTransition = function(d) {
    var T = W.T, x = {};
    W.T = x;
    try {
      var N = d(), K = W.S;
      K !== null && K(x, N), typeof N == "object" && N !== null && typeof N.then == "function" && N.then(_l, il);
    } catch (F) {
      il(F);
    } finally {
      T !== null && x.types !== null && (T.types = x.types), W.T = T;
    }
  }, w.unstable_useCacheRefresh = function() {
    return W.H.useCacheRefresh();
  }, w.use = function(d) {
    return W.H.use(d);
  }, w.useActionState = function(d, T, x) {
    return W.H.useActionState(d, T, x);
  }, w.useCallback = function(d, T) {
    return W.H.useCallback(d, T);
  }, w.useContext = function(d) {
    return W.H.useContext(d);
  }, w.useDebugValue = function() {
  }, w.useDeferredValue = function(d, T) {
    return W.H.useDeferredValue(d, T);
  }, w.useEffect = function(d, T) {
    return W.H.useEffect(d, T);
  }, w.useEffectEvent = function(d) {
    return W.H.useEffectEvent(d);
  }, w.useId = function() {
    return W.H.useId();
  }, w.useImperativeHandle = function(d, T, x) {
    return W.H.useImperativeHandle(d, T, x);
  }, w.useInsertionEffect = function(d, T) {
    return W.H.useInsertionEffect(d, T);
  }, w.useLayoutEffect = function(d, T) {
    return W.H.useLayoutEffect(d, T);
  }, w.useMemo = function(d, T) {
    return W.H.useMemo(d, T);
  }, w.useOptimistic = function(d, T) {
    return W.H.useOptimistic(d, T);
  }, w.useReducer = function(d, T, x) {
    return W.H.useReducer(d, T, x);
  }, w.useRef = function(d) {
    return W.H.useRef(d);
  }, w.useState = function(d) {
    return W.H.useState(d);
  }, w.useSyncExternalStore = function(d, T, x) {
    return W.H.useSyncExternalStore(
      d,
      T,
      x
    );
  }, w.useTransition = function() {
    return W.H.useTransition();
  }, w.version = "19.2.3", w;
}
var Nd;
function Df() {
  return Nd || (Nd = 1, Sf.exports = G0()), Sf.exports;
}
var Al = Df();
const Ct = /* @__PURE__ */ Y0(Al);
var pf = { exports: {} }, Cu = {}, zf = { exports: {} }, Ef = {};
var Hd;
function j0() {
  return Hd || (Hd = 1, (function(f) {
    function g(z, R) {
      var U = z.length;
      z.push(R);
      l: for (; 0 < U; ) {
        var il = U - 1 >>> 1, ol = z[il];
        if (0 < O(ol, R))
          z[il] = R, z[U] = ol, U = il;
        else break l;
      }
    }
    function y(z) {
      return z.length === 0 ? null : z[0];
    }
    function o(z) {
      if (z.length === 0) return null;
      var R = z[0], U = z.pop();
      if (U !== R) {
        z[0] = U;
        l: for (var il = 0, ol = z.length, d = ol >>> 1; il < d; ) {
          var T = 2 * (il + 1) - 1, x = z[T], N = T + 1, K = z[N];
          if (0 > O(x, U))
            N < ol && 0 > O(K, x) ? (z[il] = K, z[N] = U, il = N) : (z[il] = x, z[T] = U, il = T);
          else if (N < ol && 0 > O(K, U))
            z[il] = K, z[N] = U, il = N;
          else break l;
        }
      }
      return R;
    }
    function O(z, R) {
      var U = z.sortIndex - R.sortIndex;
      return U !== 0 ? U : z.id - R.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var D = performance;
      f.unstable_now = function() {
        return D.now();
      };
    } else {
      var C = Date, B = C.now();
      f.unstable_now = function() {
        return C.now() - B;
      };
    }
    var M = [], S = [], X = 1, H = null, J = 3, El = !1, pl = !1, fl = !1, vl = !1, Dl = typeof setTimeout == "function" ? setTimeout : null, nt = typeof clearTimeout == "function" ? clearTimeout : null, Tl = typeof setImmediate < "u" ? setImmediate : null;
    function ql(z) {
      for (var R = y(S); R !== null; ) {
        if (R.callback === null) o(S);
        else if (R.startTime <= z)
          o(S), R.sortIndex = R.expirationTime, g(M, R);
        else break;
        R = y(S);
      }
    }
    function Ll(z) {
      if (fl = !1, ql(z), !pl)
        if (y(M) !== null)
          pl = !0, _l || (_l = !0, Yl());
        else {
          var R = y(S);
          R !== null && Xl(Ll, R.startTime - z);
        }
    }
    var _l = !1, W = -1, Q = 5, Cl = -1;
    function Gt() {
      return vl ? !0 : !(f.unstable_now() - Cl < Q);
    }
    function it() {
      if (vl = !1, _l) {
        var z = f.unstable_now();
        Cl = z;
        var R = !0;
        try {
          l: {
            pl = !1, fl && (fl = !1, nt(W), W = -1), El = !0;
            var U = J;
            try {
              t: {
                for (ql(z), H = y(M); H !== null && !(H.expirationTime > z && Gt()); ) {
                  var il = H.callback;
                  if (typeof il == "function") {
                    H.callback = null, J = H.priorityLevel;
                    var ol = il(
                      H.expirationTime <= z
                    );
                    if (z = f.unstable_now(), typeof ol == "function") {
                      H.callback = ol, ql(z), R = !0;
                      break t;
                    }
                    H === y(M) && o(M), ql(z);
                  } else o(M);
                  H = y(M);
                }
                if (H !== null) R = !0;
                else {
                  var d = y(S);
                  d !== null && Xl(
                    Ll,
                    d.startTime - z
                  ), R = !1;
                }
              }
              break l;
            } finally {
              H = null, J = U, El = !1;
            }
            R = void 0;
          }
        } finally {
          R ? Yl() : _l = !1;
        }
      }
    }
    var Yl;
    if (typeof Tl == "function")
      Yl = function() {
        Tl(it);
      };
    else if (typeof MessageChannel < "u") {
      var Rt = new MessageChannel(), ct = Rt.port2;
      Rt.port1.onmessage = it, Yl = function() {
        ct.postMessage(null);
      };
    } else
      Yl = function() {
        Dl(it, 0);
      };
    function Xl(z, R) {
      W = Dl(function() {
        z(f.unstable_now());
      }, R);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(z) {
      z.callback = null;
    }, f.unstable_forceFrameRate = function(z) {
      0 > z || 125 < z ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Q = 0 < z ? Math.floor(1e3 / z) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return J;
    }, f.unstable_next = function(z) {
      switch (J) {
        case 1:
        case 2:
        case 3:
          var R = 3;
          break;
        default:
          R = J;
      }
      var U = J;
      J = R;
      try {
        return z();
      } finally {
        J = U;
      }
    }, f.unstable_requestPaint = function() {
      vl = !0;
    }, f.unstable_runWithPriority = function(z, R) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var U = J;
      J = z;
      try {
        return R();
      } finally {
        J = U;
      }
    }, f.unstable_scheduleCallback = function(z, R, U) {
      var il = f.unstable_now();
      switch (typeof U == "object" && U !== null ? (U = U.delay, U = typeof U == "number" && 0 < U ? il + U : il) : U = il, z) {
        case 1:
          var ol = -1;
          break;
        case 2:
          ol = 250;
          break;
        case 5:
          ol = 1073741823;
          break;
        case 4:
          ol = 1e4;
          break;
        default:
          ol = 5e3;
      }
      return ol = U + ol, z = {
        id: X++,
        callback: R,
        priorityLevel: z,
        startTime: U,
        expirationTime: ol,
        sortIndex: -1
      }, U > il ? (z.sortIndex = U, g(S, z), y(M) === null && z === y(S) && (fl ? (nt(W), W = -1) : fl = !0, Xl(Ll, U - il))) : (z.sortIndex = ol, g(M, z), pl || El || (pl = !0, _l || (_l = !0, Yl()))), z;
    }, f.unstable_shouldYield = Gt, f.unstable_wrapCallback = function(z) {
      var R = J;
      return function() {
        var U = J;
        J = R;
        try {
          return z.apply(this, arguments);
        } finally {
          J = U;
        }
      };
    };
  })(Ef)), Ef;
}
var Bd;
function X0() {
  return Bd || (Bd = 1, zf.exports = j0()), zf.exports;
}
var Af = { exports: {} }, $l = {};
var qd;
function Q0() {
  if (qd) return $l;
  qd = 1;
  var f = Df();
  function g(M) {
    var S = "https://react.dev/errors/" + M;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var X = 2; X < arguments.length; X++)
        S += "&args[]=" + encodeURIComponent(arguments[X]);
    }
    return "Minified React error #" + M + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function y() {
  }
  var o = {
    d: {
      f: y,
      r: function() {
        throw Error(g(522));
      },
      D: y,
      C: y,
      L: y,
      m: y,
      X: y,
      S: y,
      M: y
    },
    p: 0,
    findDOMNode: null
  }, O = /* @__PURE__ */ Symbol.for("react.portal");
  function D(M, S, X) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: O,
      key: H == null ? null : "" + H,
      children: M,
      containerInfo: S,
      implementation: X
    };
  }
  var C = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function B(M, S) {
    if (M === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return $l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, $l.createPortal = function(M, S) {
    var X = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(g(299));
    return D(M, S, null, X);
  }, $l.flushSync = function(M) {
    var S = C.T, X = o.p;
    try {
      if (C.T = null, o.p = 2, M) return M();
    } finally {
      C.T = S, o.p = X, o.d.f();
    }
  }, $l.preconnect = function(M, S) {
    typeof M == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, o.d.C(M, S));
  }, $l.prefetchDNS = function(M) {
    typeof M == "string" && o.d.D(M);
  }, $l.preinit = function(M, S) {
    if (typeof M == "string" && S && typeof S.as == "string") {
      var X = S.as, H = B(X, S.crossOrigin), J = typeof S.integrity == "string" ? S.integrity : void 0, El = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      X === "style" ? o.d.S(
        M,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: H,
          integrity: J,
          fetchPriority: El
        }
      ) : X === "script" && o.d.X(M, {
        crossOrigin: H,
        integrity: J,
        fetchPriority: El,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, $l.preinitModule = function(M, S) {
    if (typeof M == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var X = B(
            S.as,
            S.crossOrigin
          );
          o.d.M(M, {
            crossOrigin: X,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0
          });
        }
      } else S == null && o.d.M(M);
  }, $l.preload = function(M, S) {
    if (typeof M == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var X = S.as, H = B(X, S.crossOrigin);
      o.d.L(M, X, {
        crossOrigin: H,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, $l.preloadModule = function(M, S) {
    if (typeof M == "string")
      if (S) {
        var X = B(S.as, S.crossOrigin);
        o.d.m(M, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: X,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0
        });
      } else o.d.m(M);
  }, $l.requestFormReset = function(M) {
    o.d.r(M);
  }, $l.unstable_batchedUpdates = function(M, S) {
    return M(S);
  }, $l.useFormState = function(M, S, X) {
    return C.H.useFormState(M, S, X);
  }, $l.useFormStatus = function() {
    return C.H.useHostTransitionStatus();
  }, $l.version = "19.2.3", $l;
}
var Yd;
function Z0() {
  if (Yd) return Af.exports;
  Yd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (g) {
        console.error(g);
      }
  }
  return f(), Af.exports = Q0(), Af.exports;
}
var Gd;
function V0() {
  if (Gd) return Cu;
  Gd = 1;
  var f = X0(), g = Df(), y = Z0();
  function o(l) {
    var t = "https://react.dev/errors/" + l;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        t += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + l + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function O(l) {
    return !(!l || l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11);
  }
  function D(l) {
    var t = l, e = l;
    if (l.alternate) for (; t.return; ) t = t.return;
    else {
      l = t;
      do
        t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
      while (l);
    }
    return t.tag === 3 ? e : null;
  }
  function C(l) {
    if (l.tag === 13) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function B(l) {
    if (l.tag === 31) {
      var t = l.memoizedState;
      if (t === null && (l = l.alternate, l !== null && (t = l.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function M(l) {
    if (D(l) !== l)
      throw Error(o(188));
  }
  function S(l) {
    var t = l.alternate;
    if (!t) {
      if (t = D(l), t === null) throw Error(o(188));
      return t !== l ? null : l;
    }
    for (var e = l, a = t; ; ) {
      var u = e.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (a = u.return, a !== null) {
          e = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === e) return M(u), l;
          if (n === a) return M(u), t;
          n = n.sibling;
        }
        throw Error(o(188));
      }
      if (e.return !== a.return) e = u, a = n;
      else {
        for (var i = !1, c = u.child; c; ) {
          if (c === e) {
            i = !0, e = u, a = n;
            break;
          }
          if (c === a) {
            i = !0, a = u, e = n;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = n.child; c; ) {
            if (c === e) {
              i = !0, e = n, a = u;
              break;
            }
            if (c === a) {
              i = !0, a = n, e = u;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(o(189));
        }
      }
      if (e.alternate !== a) throw Error(o(190));
    }
    if (e.tag !== 3) throw Error(o(188));
    return e.stateNode.current === e ? l : t;
  }
  function X(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l;
    for (l = l.child; l !== null; ) {
      if (t = X(l), t !== null) return t;
      l = l.sibling;
    }
    return null;
  }
  var H = Object.assign, J = /* @__PURE__ */ Symbol.for("react.element"), El = /* @__PURE__ */ Symbol.for("react.transitional.element"), pl = /* @__PURE__ */ Symbol.for("react.portal"), fl = /* @__PURE__ */ Symbol.for("react.fragment"), vl = /* @__PURE__ */ Symbol.for("react.strict_mode"), Dl = /* @__PURE__ */ Symbol.for("react.profiler"), nt = /* @__PURE__ */ Symbol.for("react.consumer"), Tl = /* @__PURE__ */ Symbol.for("react.context"), ql = /* @__PURE__ */ Symbol.for("react.forward_ref"), Ll = /* @__PURE__ */ Symbol.for("react.suspense"), _l = /* @__PURE__ */ Symbol.for("react.suspense_list"), W = /* @__PURE__ */ Symbol.for("react.memo"), Q = /* @__PURE__ */ Symbol.for("react.lazy"), Cl = /* @__PURE__ */ Symbol.for("react.activity"), Gt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), it = Symbol.iterator;
  function Yl(l) {
    return l === null || typeof l != "object" ? null : (l = it && l[it] || l["@@iterator"], typeof l == "function" ? l : null);
  }
  var Rt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function ct(l) {
    if (l == null) return null;
    if (typeof l == "function")
      return l.$$typeof === Rt ? null : l.displayName || l.name || null;
    if (typeof l == "string") return l;
    switch (l) {
      case fl:
        return "Fragment";
      case Dl:
        return "Profiler";
      case vl:
        return "StrictMode";
      case Ll:
        return "Suspense";
      case _l:
        return "SuspenseList";
      case Cl:
        return "Activity";
    }
    if (typeof l == "object")
      switch (l.$$typeof) {
        case pl:
          return "Portal";
        case Tl:
          return l.displayName || "Context";
        case nt:
          return (l._context.displayName || "Context") + ".Consumer";
        case ql:
          var t = l.render;
          return l = l.displayName, l || (l = t.displayName || t.name || "", l = l !== "" ? "ForwardRef(" + l + ")" : "ForwardRef"), l;
        case W:
          return t = l.displayName || null, t !== null ? t : ct(l.type) || "Memo";
        case Q:
          t = l._payload, l = l._init;
          try {
            return ct(l(t));
          } catch {
          }
      }
    return null;
  }
  var Xl = Array.isArray, z = g.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, R = y.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, U = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, il = [], ol = -1;
  function d(l) {
    return { current: l };
  }
  function T(l) {
    0 > ol || (l.current = il[ol], il[ol] = null, ol--);
  }
  function x(l, t) {
    ol++, il[ol] = l.current, l.current = t;
  }
  var N = d(null), K = d(null), F = d(null), L = d(null);
  function Ql(l, t) {
    switch (x(F, t), x(K, l), x(N, null), t.nodeType) {
      case 9:
      case 11:
        l = (l = t.documentElement) && (l = l.namespaceURI) ? td(l) : 0;
        break;
      default:
        if (l = t.tagName, t = t.namespaceURI)
          t = td(t), l = ed(t, l);
        else
          switch (l) {
            case "svg":
              l = 1;
              break;
            case "math":
              l = 2;
              break;
            default:
              l = 0;
          }
    }
    T(N), x(N, l);
  }
  function gl() {
    T(N), T(K), T(F);
  }
  function Nt(l) {
    l.memoizedState !== null && x(L, l);
    var t = N.current, e = ed(t, l.type);
    t !== e && (x(K, l), x(N, e));
  }
  function ue(l) {
    K.current === l && (T(N), T(K)), L.current === l && (T(L), Mu._currentValue = U);
  }
  var ne, xf;
  function Re(l) {
    if (ne === void 0)
      try {
        throw Error();
      } catch (e) {
        var t = e.stack.trim().match(/\n( *(at )?)/);
        ne = t && t[1] || "", xf = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ne + l + xf;
  }
  var ti = !1;
  function ei(l, t) {
    if (!l || ti) return "";
    ti = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var _ = function() {
                throw Error();
              };
              if (Object.defineProperty(_.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(_, []);
                } catch (p) {
                  var b = p;
                }
                Reflect.construct(l, [], _);
              } else {
                try {
                  _.call();
                } catch (p) {
                  b = p;
                }
                l.call(_.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (p) {
                b = p;
              }
              (_ = l()) && typeof _.catch == "function" && _.catch(function() {
              });
            }
          } catch (p) {
            if (p && b && typeof p.stack == "string")
              return [p.stack, b.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var n = a.DetermineComponentFrameRoot(), i = n[0], c = n[1];
      if (i && c) {
        var s = i.split(`
`), h = c.split(`
`);
        for (u = a = 0; a < s.length && !s[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < h.length && !h[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === s.length || u === h.length)
          for (a = s.length - 1, u = h.length - 1; 1 <= a && 0 <= u && s[a] !== h[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (s[a] !== h[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || s[a] !== h[u]) {
                  var E = `
` + s[a].replace(" at new ", " at ");
                  return l.displayName && E.includes("<anonymous>") && (E = E.replace("<anonymous>", l.displayName)), E;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      ti = !1, Error.prepareStackTrace = e;
    }
    return (e = l ? l.displayName || l.name : "") ? Re(e) : "";
  }
  function ym(l, t) {
    switch (l.tag) {
      case 26:
      case 27:
      case 5:
        return Re(l.type);
      case 16:
        return Re("Lazy");
      case 13:
        return l.child !== t && t !== null ? Re("Suspense Fallback") : Re("Suspense");
      case 19:
        return Re("SuspenseList");
      case 0:
      case 15:
        return ei(l.type, !1);
      case 11:
        return ei(l.type.render, !1);
      case 1:
        return ei(l.type, !0);
      case 31:
        return Re("Activity");
      default:
        return "";
    }
  }
  function Cf(l) {
    try {
      var t = "", e = null;
      do
        t += ym(l, e), e = l, l = l.return;
      while (l);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var ai = Object.prototype.hasOwnProperty, ui = f.unstable_scheduleCallback, ni = f.unstable_cancelCallback, vm = f.unstable_shouldYield, hm = f.unstable_requestPaint, ft = f.unstable_now, gm = f.unstable_getCurrentPriorityLevel, Rf = f.unstable_ImmediatePriority, Nf = f.unstable_UserBlockingPriority, Hu = f.unstable_NormalPriority, bm = f.unstable_LowPriority, Hf = f.unstable_IdlePriority, Sm = f.log, pm = f.unstable_setDisableYieldValue, ja = null, ot = null;
  function ie(l) {
    if (typeof Sm == "function" && pm(l), ot && typeof ot.setStrictMode == "function")
      try {
        ot.setStrictMode(ja, l);
      } catch {
      }
  }
  var st = Math.clz32 ? Math.clz32 : Am, zm = Math.log, Em = Math.LN2;
  function Am(l) {
    return l >>>= 0, l === 0 ? 32 : 31 - (zm(l) / Em | 0) | 0;
  }
  var Bu = 256, qu = 262144, Yu = 4194304;
  function Ne(l) {
    var t = l & 42;
    if (t !== 0) return t;
    switch (l & -l) {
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
        return l & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return l & 62914560;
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
        return l;
    }
  }
  function Gu(l, t, e) {
    var a = l.pendingLanes;
    if (a === 0) return 0;
    var u = 0, n = l.suspendedLanes, i = l.pingedLanes;
    l = l.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~n, a !== 0 ? u = Ne(a) : (i &= c, i !== 0 ? u = Ne(i) : e || (e = c & ~l, e !== 0 && (u = Ne(e))))) : (c = a & ~n, c !== 0 ? u = Ne(c) : i !== 0 ? u = Ne(i) : e || (e = a & ~l, e !== 0 && (u = Ne(e)))), u === 0 ? 0 : t !== 0 && t !== u && (t & n) === 0 && (n = u & -u, e = t & -t, n >= e || n === 32 && (e & 4194048) !== 0) ? t : u;
  }
  function Xa(l, t) {
    return (l.pendingLanes & ~(l.suspendedLanes & ~l.pingedLanes) & t) === 0;
  }
  function Tm(l, t) {
    switch (l) {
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
  function Bf() {
    var l = Yu;
    return Yu <<= 1, (Yu & 62914560) === 0 && (Yu = 4194304), l;
  }
  function ii(l) {
    for (var t = [], e = 0; 31 > e; e++) t.push(l);
    return t;
  }
  function Qa(l, t) {
    l.pendingLanes |= t, t !== 268435456 && (l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0);
  }
  function _m(l, t, e, a, u, n) {
    var i = l.pendingLanes;
    l.pendingLanes = e, l.suspendedLanes = 0, l.pingedLanes = 0, l.warmLanes = 0, l.expiredLanes &= e, l.entangledLanes &= e, l.errorRecoveryDisabledLanes &= e, l.shellSuspendCounter = 0;
    var c = l.entanglements, s = l.expirationTimes, h = l.hiddenUpdates;
    for (e = i & ~e; 0 < e; ) {
      var E = 31 - st(e), _ = 1 << E;
      c[E] = 0, s[E] = -1;
      var b = h[E];
      if (b !== null)
        for (h[E] = null, E = 0; E < b.length; E++) {
          var p = b[E];
          p !== null && (p.lane &= -536870913);
        }
      e &= ~_;
    }
    a !== 0 && qf(l, a, 0), n !== 0 && u === 0 && l.tag !== 0 && (l.suspendedLanes |= n & ~(i & ~t));
  }
  function qf(l, t, e) {
    l.pendingLanes |= t, l.suspendedLanes &= ~t;
    var a = 31 - st(t);
    l.entangledLanes |= t, l.entanglements[a] = l.entanglements[a] | 1073741824 | e & 261930;
  }
  function Yf(l, t) {
    var e = l.entangledLanes |= t;
    for (l = l.entanglements; e; ) {
      var a = 31 - st(e), u = 1 << a;
      u & t | l[a] & t && (l[a] |= t), e &= ~u;
    }
  }
  function Gf(l, t) {
    var e = t & -t;
    return e = (e & 42) !== 0 ? 1 : ci(e), (e & (l.suspendedLanes | t)) !== 0 ? 0 : e;
  }
  function ci(l) {
    switch (l) {
      case 2:
        l = 1;
        break;
      case 8:
        l = 4;
        break;
      case 32:
        l = 16;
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
        l = 128;
        break;
      case 268435456:
        l = 134217728;
        break;
      default:
        l = 0;
    }
    return l;
  }
  function fi(l) {
    return l &= -l, 2 < l ? 8 < l ? (l & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function jf() {
    var l = R.p;
    return l !== 0 ? l : (l = window.event, l === void 0 ? 32 : _d(l.type));
  }
  function Xf(l, t) {
    var e = R.p;
    try {
      return R.p = l, t();
    } finally {
      R.p = e;
    }
  }
  var ce = Math.random().toString(36).slice(2), Kl = "__reactFiber$" + ce, Il = "__reactProps$" + ce, Ie = "__reactContainer$" + ce, oi = "__reactEvents$" + ce, Om = "__reactListeners$" + ce, Mm = "__reactHandles$" + ce, Qf = "__reactResources$" + ce, Za = "__reactMarker$" + ce;
  function si(l) {
    delete l[Kl], delete l[Il], delete l[oi], delete l[Om], delete l[Mm];
  }
  function Pe(l) {
    var t = l[Kl];
    if (t) return t;
    for (var e = l.parentNode; e; ) {
      if (t = e[Ie] || e[Kl]) {
        if (e = t.alternate, t.child !== null || e !== null && e.child !== null)
          for (l = od(l); l !== null; ) {
            if (e = l[Kl]) return e;
            l = od(l);
          }
        return t;
      }
      l = e, e = l.parentNode;
    }
    return null;
  }
  function la(l) {
    if (l = l[Kl] || l[Ie]) {
      var t = l.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return l;
    }
    return null;
  }
  function Va(l) {
    var t = l.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return l.stateNode;
    throw Error(o(33));
  }
  function ta(l) {
    var t = l[Qf];
    return t || (t = l[Qf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Zl(l) {
    l[Za] = !0;
  }
  var Zf = /* @__PURE__ */ new Set(), Vf = {};
  function He(l, t) {
    ea(l, t), ea(l + "Capture", t);
  }
  function ea(l, t) {
    for (Vf[l] = t, l = 0; l < t.length; l++)
      Zf.add(t[l]);
  }
  var Dm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Lf = {}, Kf = {};
  function Um(l) {
    return ai.call(Kf, l) ? !0 : ai.call(Lf, l) ? !1 : Dm.test(l) ? Kf[l] = !0 : (Lf[l] = !0, !1);
  }
  function ju(l, t, e) {
    if (Um(t))
      if (e === null) l.removeAttribute(t);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            l.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              l.removeAttribute(t);
              return;
            }
        }
        l.setAttribute(t, "" + e);
      }
  }
  function Xu(l, t, e) {
    if (e === null) l.removeAttribute(t);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(t);
          return;
      }
      l.setAttribute(t, "" + e);
    }
  }
  function jt(l, t, e, a) {
    if (a === null) l.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          l.removeAttribute(e);
          return;
      }
      l.setAttributeNS(t, e, "" + a);
    }
  }
  function bt(l) {
    switch (typeof l) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return l;
      case "object":
        return l;
      default:
        return "";
    }
  }
  function wf(l) {
    var t = l.type;
    return (l = l.nodeName) && l.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function xm(l, t, e) {
    var a = Object.getOwnPropertyDescriptor(
      l.constructor.prototype,
      t
    );
    if (!l.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, n = a.set;
      return Object.defineProperty(l, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(i) {
          e = "" + i, n.call(this, i);
        }
      }), Object.defineProperty(l, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(i) {
          e = "" + i;
        },
        stopTracking: function() {
          l._valueTracker = null, delete l[t];
        }
      };
    }
  }
  function ri(l) {
    if (!l._valueTracker) {
      var t = wf(l) ? "checked" : "value";
      l._valueTracker = xm(
        l,
        t,
        "" + l[t]
      );
    }
  }
  function Jf(l) {
    if (!l) return !1;
    var t = l._valueTracker;
    if (!t) return !0;
    var e = t.getValue(), a = "";
    return l && (a = wf(l) ? l.checked ? "true" : "false" : l.value), l = a, l !== e ? (t.setValue(l), !0) : !1;
  }
  function Qu(l) {
    if (l = l || (typeof document < "u" ? document : void 0), typeof l > "u") return null;
    try {
      return l.activeElement || l.body;
    } catch {
      return l.body;
    }
  }
  var Cm = /[\n"\\]/g;
  function St(l) {
    return l.replace(
      Cm,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function di(l, t, e, a, u, n, i, c) {
    l.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? l.type = i : l.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && l.value === "" || l.value != t) && (l.value = "" + bt(t)) : l.value !== "" + bt(t) && (l.value = "" + bt(t)) : i !== "submit" && i !== "reset" || l.removeAttribute("value"), t != null ? mi(l, i, bt(t)) : e != null ? mi(l, i, bt(e)) : a != null && l.removeAttribute("value"), u == null && n != null && (l.defaultChecked = !!n), u != null && (l.checked = u && typeof u != "function" && typeof u != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? l.name = "" + bt(c) : l.removeAttribute("name");
  }
  function kf(l, t, e, a, u, n, i, c) {
    if (n != null && typeof n != "function" && typeof n != "symbol" && typeof n != "boolean" && (l.type = n), t != null || e != null) {
      if (!(n !== "submit" && n !== "reset" || t != null)) {
        ri(l);
        return;
      }
      e = e != null ? "" + bt(e) : "", t = t != null ? "" + bt(t) : e, c || t === l.value || (l.value = t), l.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, l.checked = c ? l.checked : !!a, l.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (l.name = i), ri(l);
  }
  function mi(l, t, e) {
    t === "number" && Qu(l.ownerDocument) === l || l.defaultValue === "" + e || (l.defaultValue = "" + e);
  }
  function aa(l, t, e, a) {
    if (l = l.options, t) {
      t = {};
      for (var u = 0; u < e.length; u++)
        t["$" + e[u]] = !0;
      for (e = 0; e < l.length; e++)
        u = t.hasOwnProperty("$" + l[e].value), l[e].selected !== u && (l[e].selected = u), u && a && (l[e].defaultSelected = !0);
    } else {
      for (e = "" + bt(e), t = null, u = 0; u < l.length; u++) {
        if (l[u].value === e) {
          l[u].selected = !0, a && (l[u].defaultSelected = !0);
          return;
        }
        t !== null || l[u].disabled || (t = l[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Wf(l, t, e) {
    if (t != null && (t = "" + bt(t), t !== l.value && (l.value = t), e == null)) {
      l.defaultValue !== t && (l.defaultValue = t);
      return;
    }
    l.defaultValue = e != null ? "" + bt(e) : "";
  }
  function $f(l, t, e, a) {
    if (t == null) {
      if (a != null) {
        if (e != null) throw Error(o(92));
        if (Xl(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        e = a;
      }
      e == null && (e = ""), t = e;
    }
    e = bt(t), l.defaultValue = e, a = l.textContent, a === e && a !== "" && a !== null && (l.value = a), ri(l);
  }
  function ua(l, t) {
    if (t) {
      var e = l.firstChild;
      if (e && e === l.lastChild && e.nodeType === 3) {
        e.nodeValue = t;
        return;
      }
    }
    l.textContent = t;
  }
  var Rm = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ff(l, t, e) {
    var a = t.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? a ? l.setProperty(t, "") : t === "float" ? l.cssFloat = "" : l[t] = "" : a ? l.setProperty(t, e) : typeof e != "number" || e === 0 || Rm.has(t) ? t === "float" ? l.cssFloat = e : l[t] = ("" + e).trim() : l[t] = e + "px";
  }
  function If(l, t, e) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (l = l.style, e != null) {
      for (var a in e)
        !e.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? l.setProperty(a, "") : a === "float" ? l.cssFloat = "" : l[a] = "");
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && e[u] !== a && Ff(l, u, a);
    } else
      for (var n in t)
        t.hasOwnProperty(n) && Ff(l, n, t[n]);
  }
  function yi(l) {
    if (l.indexOf("-") === -1) return !1;
    switch (l) {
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
  var Nm = /* @__PURE__ */ new Map([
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
    ["xHeight", "x-height"]
  ]), Hm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Zu(l) {
    return Hm.test("" + l) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : l;
  }
  function Xt() {
  }
  var vi = null;
  function hi(l) {
    return l = l.target || l.srcElement || window, l.correspondingUseElement && (l = l.correspondingUseElement), l.nodeType === 3 ? l.parentNode : l;
  }
  var na = null, ia = null;
  function Pf(l) {
    var t = la(l);
    if (t && (l = t.stateNode)) {
      var e = l[Il] || null;
      l: switch (l = t.stateNode, t.type) {
        case "input":
          if (di(
            l,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), t = e.name, e.type === "radio" && t != null) {
            for (e = l; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + St(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < e.length; t++) {
              var a = e[t];
              if (a !== l && a.form === l.form) {
                var u = a[Il] || null;
                if (!u) throw Error(o(90));
                di(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < e.length; t++)
              a = e[t], a.form === l.form && Jf(a);
          }
          break l;
        case "textarea":
          Wf(l, e.value, e.defaultValue);
          break l;
        case "select":
          t = e.value, t != null && aa(l, !!e.multiple, t, !1);
      }
    }
  }
  var gi = !1;
  function lo(l, t, e) {
    if (gi) return l(t, e);
    gi = !0;
    try {
      var a = l(t);
      return a;
    } finally {
      if (gi = !1, (na !== null || ia !== null) && (xn(), na && (t = na, l = ia, ia = na = null, Pf(t), l)))
        for (t = 0; t < l.length; t++) Pf(l[t]);
    }
  }
  function La(l, t) {
    var e = l.stateNode;
    if (e === null) return null;
    var a = e[Il] || null;
    if (a === null) return null;
    e = a[t];
    l: switch (t) {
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
        (a = !a.disabled) || (l = l.type, a = !(l === "button" || l === "input" || l === "select" || l === "textarea")), l = !a;
        break l;
      default:
        l = !1;
    }
    if (l) return null;
    if (e && typeof e != "function")
      throw Error(
        o(231, t, typeof e)
      );
    return e;
  }
  var Qt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), bi = !1;
  if (Qt)
    try {
      var Ka = {};
      Object.defineProperty(Ka, "passive", {
        get: function() {
          bi = !0;
        }
      }), window.addEventListener("test", Ka, Ka), window.removeEventListener("test", Ka, Ka);
    } catch {
      bi = !1;
    }
  var fe = null, Si = null, Vu = null;
  function to() {
    if (Vu) return Vu;
    var l, t = Si, e = t.length, a, u = "value" in fe ? fe.value : fe.textContent, n = u.length;
    for (l = 0; l < e && t[l] === u[l]; l++) ;
    var i = e - l;
    for (a = 1; a <= i && t[e - a] === u[n - a]; a++) ;
    return Vu = u.slice(l, 1 < a ? 1 - a : void 0);
  }
  function Lu(l) {
    var t = l.keyCode;
    return "charCode" in l ? (l = l.charCode, l === 0 && t === 13 && (l = 13)) : l = t, l === 10 && (l = 13), 32 <= l || l === 13 ? l : 0;
  }
  function Ku() {
    return !0;
  }
  function eo() {
    return !1;
  }
  function Pl(l) {
    function t(e, a, u, n, i) {
      this._reactName = e, this._targetInst = u, this.type = a, this.nativeEvent = n, this.target = i, this.currentTarget = null;
      for (var c in l)
        l.hasOwnProperty(c) && (e = l[c], this[c] = e ? e(n) : n[c]);
      return this.isDefaultPrevented = (n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1) ? Ku : eo, this.isPropagationStopped = eo, this;
    }
    return H(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Ku);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Ku);
      },
      persist: function() {
      },
      isPersistent: Ku
    }), t;
  }
  var Be = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(l) {
      return l.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, wu = Pl(Be), wa = H({}, Be, { view: 0, detail: 0 }), Bm = Pl(wa), pi, zi, Ja, Ju = H({}, wa, {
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
    getModifierState: Ai,
    button: 0,
    buttons: 0,
    relatedTarget: function(l) {
      return l.relatedTarget === void 0 ? l.fromElement === l.srcElement ? l.toElement : l.fromElement : l.relatedTarget;
    },
    movementX: function(l) {
      return "movementX" in l ? l.movementX : (l !== Ja && (Ja && l.type === "mousemove" ? (pi = l.screenX - Ja.screenX, zi = l.screenY - Ja.screenY) : zi = pi = 0, Ja = l), pi);
    },
    movementY: function(l) {
      return "movementY" in l ? l.movementY : zi;
    }
  }), ao = Pl(Ju), qm = H({}, Ju, { dataTransfer: 0 }), Ym = Pl(qm), Gm = H({}, wa, { relatedTarget: 0 }), Ei = Pl(Gm), jm = H({}, Be, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Xm = Pl(jm), Qm = H({}, Be, {
    clipboardData: function(l) {
      return "clipboardData" in l ? l.clipboardData : window.clipboardData;
    }
  }), Zm = Pl(Qm), Vm = H({}, Be, { data: 0 }), uo = Pl(Vm), Lm = {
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
  }, Km = {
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
  }, wm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Jm(l) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(l) : (l = wm[l]) ? !!t[l] : !1;
  }
  function Ai() {
    return Jm;
  }
  var km = H({}, wa, {
    key: function(l) {
      if (l.key) {
        var t = Lm[l.key] || l.key;
        if (t !== "Unidentified") return t;
      }
      return l.type === "keypress" ? (l = Lu(l), l === 13 ? "Enter" : String.fromCharCode(l)) : l.type === "keydown" || l.type === "keyup" ? Km[l.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ai,
    charCode: function(l) {
      return l.type === "keypress" ? Lu(l) : 0;
    },
    keyCode: function(l) {
      return l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    },
    which: function(l) {
      return l.type === "keypress" ? Lu(l) : l.type === "keydown" || l.type === "keyup" ? l.keyCode : 0;
    }
  }), Wm = Pl(km), $m = H({}, Ju, {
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
  }), no = Pl($m), Fm = H({}, wa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ai
  }), Im = Pl(Fm), Pm = H({}, Be, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ly = Pl(Pm), ty = H({}, Ju, {
    deltaX: function(l) {
      return "deltaX" in l ? l.deltaX : "wheelDeltaX" in l ? -l.wheelDeltaX : 0;
    },
    deltaY: function(l) {
      return "deltaY" in l ? l.deltaY : "wheelDeltaY" in l ? -l.wheelDeltaY : "wheelDelta" in l ? -l.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ey = Pl(ty), ay = H({}, Be, {
    newState: 0,
    oldState: 0
  }), uy = Pl(ay), ny = [9, 13, 27, 32], Ti = Qt && "CompositionEvent" in window, ka = null;
  Qt && "documentMode" in document && (ka = document.documentMode);
  var iy = Qt && "TextEvent" in window && !ka, io = Qt && (!Ti || ka && 8 < ka && 11 >= ka), co = " ", fo = !1;
  function oo(l, t) {
    switch (l) {
      case "keyup":
        return ny.indexOf(t.keyCode) !== -1;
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
  function so(l) {
    return l = l.detail, typeof l == "object" && "data" in l ? l.data : null;
  }
  var ca = !1;
  function cy(l, t) {
    switch (l) {
      case "compositionend":
        return so(t);
      case "keypress":
        return t.which !== 32 ? null : (fo = !0, co);
      case "textInput":
        return l = t.data, l === co && fo ? null : l;
      default:
        return null;
    }
  }
  function fy(l, t) {
    if (ca)
      return l === "compositionend" || !Ti && oo(l, t) ? (l = to(), Vu = Si = fe = null, ca = !1, l) : null;
    switch (l) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return io && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var oy = {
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
  function ro(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t === "input" ? !!oy[l.type] : t === "textarea";
  }
  function mo(l, t, e, a) {
    na ? ia ? ia.push(a) : ia = [a] : na = a, t = Yn(t, "onChange"), 0 < t.length && (e = new wu(
      "onChange",
      "change",
      null,
      e,
      a
    ), l.push({ event: e, listeners: t }));
  }
  var Wa = null, $a = null;
  function sy(l) {
    Wr(l, 0);
  }
  function ku(l) {
    var t = Va(l);
    if (Jf(t)) return l;
  }
  function yo(l, t) {
    if (l === "change") return t;
  }
  var vo = !1;
  if (Qt) {
    var _i;
    if (Qt) {
      var Oi = "oninput" in document;
      if (!Oi) {
        var ho = document.createElement("div");
        ho.setAttribute("oninput", "return;"), Oi = typeof ho.oninput == "function";
      }
      _i = Oi;
    } else _i = !1;
    vo = _i && (!document.documentMode || 9 < document.documentMode);
  }
  function go() {
    Wa && (Wa.detachEvent("onpropertychange", bo), $a = Wa = null);
  }
  function bo(l) {
    if (l.propertyName === "value" && ku($a)) {
      var t = [];
      mo(
        t,
        $a,
        l,
        hi(l)
      ), lo(sy, t);
    }
  }
  function ry(l, t, e) {
    l === "focusin" ? (go(), Wa = t, $a = e, Wa.attachEvent("onpropertychange", bo)) : l === "focusout" && go();
  }
  function dy(l) {
    if (l === "selectionchange" || l === "keyup" || l === "keydown")
      return ku($a);
  }
  function my(l, t) {
    if (l === "click") return ku(t);
  }
  function yy(l, t) {
    if (l === "input" || l === "change")
      return ku(t);
  }
  function vy(l, t) {
    return l === t && (l !== 0 || 1 / l === 1 / t) || l !== l && t !== t;
  }
  var rt = typeof Object.is == "function" ? Object.is : vy;
  function Fa(l, t) {
    if (rt(l, t)) return !0;
    if (typeof l != "object" || l === null || typeof t != "object" || t === null)
      return !1;
    var e = Object.keys(l), a = Object.keys(t);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var u = e[a];
      if (!ai.call(t, u) || !rt(l[u], t[u]))
        return !1;
    }
    return !0;
  }
  function So(l) {
    for (; l && l.firstChild; ) l = l.firstChild;
    return l;
  }
  function po(l, t) {
    var e = So(l);
    l = 0;
    for (var a; e; ) {
      if (e.nodeType === 3) {
        if (a = l + e.textContent.length, l <= t && a >= t)
          return { node: e, offset: t - l };
        l = a;
      }
      l: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break l;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = So(e);
    }
  }
  function zo(l, t) {
    return l && t ? l === t ? !0 : l && l.nodeType === 3 ? !1 : t && t.nodeType === 3 ? zo(l, t.parentNode) : "contains" in l ? l.contains(t) : l.compareDocumentPosition ? !!(l.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Eo(l) {
    l = l != null && l.ownerDocument != null && l.ownerDocument.defaultView != null ? l.ownerDocument.defaultView : window;
    for (var t = Qu(l.document); t instanceof l.HTMLIFrameElement; ) {
      try {
        var e = typeof t.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) l = t.contentWindow;
      else break;
      t = Qu(l.document);
    }
    return t;
  }
  function Mi(l) {
    var t = l && l.nodeName && l.nodeName.toLowerCase();
    return t && (t === "input" && (l.type === "text" || l.type === "search" || l.type === "tel" || l.type === "url" || l.type === "password") || t === "textarea" || l.contentEditable === "true");
  }
  var hy = Qt && "documentMode" in document && 11 >= document.documentMode, fa = null, Di = null, Ia = null, Ui = !1;
  function Ao(l, t, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    Ui || fa == null || fa !== Qu(a) || (a = fa, "selectionStart" in a && Mi(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Ia && Fa(Ia, a) || (Ia = a, a = Yn(Di, "onSelect"), 0 < a.length && (t = new wu(
      "onSelect",
      "select",
      null,
      t,
      e
    ), l.push({ event: t, listeners: a }), t.target = fa)));
  }
  function qe(l, t) {
    var e = {};
    return e[l.toLowerCase()] = t.toLowerCase(), e["Webkit" + l] = "webkit" + t, e["Moz" + l] = "moz" + t, e;
  }
  var oa = {
    animationend: qe("Animation", "AnimationEnd"),
    animationiteration: qe("Animation", "AnimationIteration"),
    animationstart: qe("Animation", "AnimationStart"),
    transitionrun: qe("Transition", "TransitionRun"),
    transitionstart: qe("Transition", "TransitionStart"),
    transitioncancel: qe("Transition", "TransitionCancel"),
    transitionend: qe("Transition", "TransitionEnd")
  }, xi = {}, To = {};
  Qt && (To = document.createElement("div").style, "AnimationEvent" in window || (delete oa.animationend.animation, delete oa.animationiteration.animation, delete oa.animationstart.animation), "TransitionEvent" in window || delete oa.transitionend.transition);
  function Ye(l) {
    if (xi[l]) return xi[l];
    if (!oa[l]) return l;
    var t = oa[l], e;
    for (e in t)
      if (t.hasOwnProperty(e) && e in To)
        return xi[l] = t[e];
    return l;
  }
  var _o = Ye("animationend"), Oo = Ye("animationiteration"), Mo = Ye("animationstart"), gy = Ye("transitionrun"), by = Ye("transitionstart"), Sy = Ye("transitioncancel"), Do = Ye("transitionend"), Uo = /* @__PURE__ */ new Map(), Ci = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ci.push("scrollEnd");
  function Dt(l, t) {
    Uo.set(l, t), He(t, [l]);
  }
  var Wu = typeof reportError == "function" ? reportError : function(l) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof l == "object" && l !== null && typeof l.message == "string" ? String(l.message) : String(l),
        error: l
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", l);
      return;
    }
    console.error(l);
  }, pt = [], sa = 0, Ri = 0;
  function $u() {
    for (var l = sa, t = Ri = sa = 0; t < l; ) {
      var e = pt[t];
      pt[t++] = null;
      var a = pt[t];
      pt[t++] = null;
      var u = pt[t];
      pt[t++] = null;
      var n = pt[t];
      if (pt[t++] = null, a !== null && u !== null) {
        var i = a.pending;
        i === null ? u.next = u : (u.next = i.next, i.next = u), a.pending = u;
      }
      n !== 0 && xo(e, u, n);
    }
  }
  function Fu(l, t, e, a) {
    pt[sa++] = l, pt[sa++] = t, pt[sa++] = e, pt[sa++] = a, Ri |= a, l.lanes |= a, l = l.alternate, l !== null && (l.lanes |= a);
  }
  function Ni(l, t, e, a) {
    return Fu(l, t, e, a), Iu(l);
  }
  function Ge(l, t) {
    return Fu(l, null, null, t), Iu(l);
  }
  function xo(l, t, e) {
    l.lanes |= e;
    var a = l.alternate;
    a !== null && (a.lanes |= e);
    for (var u = !1, n = l.return; n !== null; )
      n.childLanes |= e, a = n.alternate, a !== null && (a.childLanes |= e), n.tag === 22 && (l = n.stateNode, l === null || l._visibility & 1 || (u = !0)), l = n, n = n.return;
    return l.tag === 3 ? (n = l.stateNode, u && t !== null && (u = 31 - st(e), l = n.hiddenUpdates, a = l[u], a === null ? l[u] = [t] : a.push(t), t.lane = e | 536870912), n) : null;
  }
  function Iu(l) {
    if (50 < pu)
      throw pu = 0, Zc = null, Error(o(185));
    for (var t = l.return; t !== null; )
      l = t, t = l.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var ra = {};
  function py(l, t, e, a) {
    this.tag = l, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function dt(l, t, e, a) {
    return new py(l, t, e, a);
  }
  function Hi(l) {
    return l = l.prototype, !(!l || !l.isReactComponent);
  }
  function Zt(l, t) {
    var e = l.alternate;
    return e === null ? (e = dt(
      l.tag,
      t,
      l.key,
      l.mode
    ), e.elementType = l.elementType, e.type = l.type, e.stateNode = l.stateNode, e.alternate = l, l.alternate = e) : (e.pendingProps = t, e.type = l.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = l.flags & 65011712, e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, t = l.dependencies, e.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, e.sibling = l.sibling, e.index = l.index, e.ref = l.ref, e.refCleanup = l.refCleanup, e;
  }
  function Co(l, t) {
    l.flags &= 65011714;
    var e = l.alternate;
    return e === null ? (l.childLanes = 0, l.lanes = t, l.child = null, l.subtreeFlags = 0, l.memoizedProps = null, l.memoizedState = null, l.updateQueue = null, l.dependencies = null, l.stateNode = null) : (l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.subtreeFlags = 0, l.deletions = null, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, l.type = e.type, t = e.dependencies, l.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), l;
  }
  function Pu(l, t, e, a, u, n) {
    var i = 0;
    if (a = l, typeof l == "function") Hi(l) && (i = 1);
    else if (typeof l == "string")
      i = _0(
        l,
        e,
        N.current
      ) ? 26 : l === "html" || l === "head" || l === "body" ? 27 : 5;
    else
      l: switch (l) {
        case Cl:
          return l = dt(31, e, t, u), l.elementType = Cl, l.lanes = n, l;
        case fl:
          return je(e.children, u, n, t);
        case vl:
          i = 8, u |= 24;
          break;
        case Dl:
          return l = dt(12, e, t, u | 2), l.elementType = Dl, l.lanes = n, l;
        case Ll:
          return l = dt(13, e, t, u), l.elementType = Ll, l.lanes = n, l;
        case _l:
          return l = dt(19, e, t, u), l.elementType = _l, l.lanes = n, l;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case Tl:
                i = 10;
                break l;
              case nt:
                i = 9;
                break l;
              case ql:
                i = 11;
                break l;
              case W:
                i = 14;
                break l;
              case Q:
                i = 16, a = null;
                break l;
            }
          i = 29, e = Error(
            o(130, l === null ? "null" : typeof l, "")
          ), a = null;
      }
    return t = dt(i, e, t, u), t.elementType = l, t.type = a, t.lanes = n, t;
  }
  function je(l, t, e, a) {
    return l = dt(7, l, a, t), l.lanes = e, l;
  }
  function Bi(l, t, e) {
    return l = dt(6, l, null, t), l.lanes = e, l;
  }
  function Ro(l) {
    var t = dt(18, null, null, 0);
    return t.stateNode = l, t;
  }
  function qi(l, t, e) {
    return t = dt(
      4,
      l.children !== null ? l.children : [],
      l.key,
      t
    ), t.lanes = e, t.stateNode = {
      containerInfo: l.containerInfo,
      pendingChildren: null,
      implementation: l.implementation
    }, t;
  }
  var No = /* @__PURE__ */ new WeakMap();
  function zt(l, t) {
    if (typeof l == "object" && l !== null) {
      var e = No.get(l);
      return e !== void 0 ? e : (t = {
        value: l,
        source: t,
        stack: Cf(t)
      }, No.set(l, t), t);
    }
    return {
      value: l,
      source: t,
      stack: Cf(t)
    };
  }
  var da = [], ma = 0, ln = null, Pa = 0, Et = [], At = 0, oe = null, Ht = 1, Bt = "";
  function Vt(l, t) {
    da[ma++] = Pa, da[ma++] = ln, ln = l, Pa = t;
  }
  function Ho(l, t, e) {
    Et[At++] = Ht, Et[At++] = Bt, Et[At++] = oe, oe = l;
    var a = Ht;
    l = Bt;
    var u = 32 - st(a) - 1;
    a &= ~(1 << u), e += 1;
    var n = 32 - st(t) + u;
    if (30 < n) {
      var i = u - u % 5;
      n = (a & (1 << i) - 1).toString(32), a >>= i, u -= i, Ht = 1 << 32 - st(t) + u | e << u | a, Bt = n + l;
    } else
      Ht = 1 << n | e << u | a, Bt = l;
  }
  function Yi(l) {
    l.return !== null && (Vt(l, 1), Ho(l, 1, 0));
  }
  function Gi(l) {
    for (; l === ln; )
      ln = da[--ma], da[ma] = null, Pa = da[--ma], da[ma] = null;
    for (; l === oe; )
      oe = Et[--At], Et[At] = null, Bt = Et[--At], Et[At] = null, Ht = Et[--At], Et[At] = null;
  }
  function Bo(l, t) {
    Et[At++] = Ht, Et[At++] = Bt, Et[At++] = oe, Ht = t.id, Bt = t.overflow, oe = l;
  }
  var wl = null, bl = null, al = !1, se = null, Tt = !1, ji = Error(o(519));
  function re(l) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw lu(zt(t, l)), ji;
  }
  function qo(l) {
    var t = l.stateNode, e = l.type, a = l.memoizedProps;
    switch (t[Kl] = l, t[Il] = a, e) {
      case "dialog":
        ll("cancel", t), ll("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        ll("load", t);
        break;
      case "video":
      case "audio":
        for (e = 0; e < Eu.length; e++)
          ll(Eu[e], t);
        break;
      case "source":
        ll("error", t);
        break;
      case "img":
      case "image":
      case "link":
        ll("error", t), ll("load", t);
        break;
      case "details":
        ll("toggle", t);
        break;
      case "input":
        ll("invalid", t), kf(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        ll("invalid", t);
        break;
      case "textarea":
        ll("invalid", t), $f(t, a.value, a.defaultValue, a.children);
    }
    e = a.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || t.textContent === "" + e || a.suppressHydrationWarning === !0 || Pr(t.textContent, e) ? (a.popover != null && (ll("beforetoggle", t), ll("toggle", t)), a.onScroll != null && ll("scroll", t), a.onScrollEnd != null && ll("scrollend", t), a.onClick != null && (t.onclick = Xt), t = !0) : t = !1, t || re(l, !0);
  }
  function Yo(l) {
    for (wl = l.return; wl; )
      switch (wl.tag) {
        case 5:
        case 31:
        case 13:
          Tt = !1;
          return;
        case 27:
        case 3:
          Tt = !0;
          return;
        default:
          wl = wl.return;
      }
  }
  function ya(l) {
    if (l !== wl) return !1;
    if (!al) return Yo(l), al = !0, !1;
    var t = l.tag, e;
    if ((e = t !== 3 && t !== 27) && ((e = t === 5) && (e = l.type, e = !(e !== "form" && e !== "button") || af(l.type, l.memoizedProps)), e = !e), e && bl && re(l), Yo(l), t === 13) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
      bl = fd(l);
    } else if (t === 31) {
      if (l = l.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
      bl = fd(l);
    } else
      t === 27 ? (t = bl, _e(l.type) ? (l = of, of = null, bl = l) : bl = t) : bl = wl ? Ot(l.stateNode.nextSibling) : null;
    return !0;
  }
  function Xe() {
    bl = wl = null, al = !1;
  }
  function Xi() {
    var l = se;
    return l !== null && (at === null ? at = l : at.push.apply(
      at,
      l
    ), se = null), l;
  }
  function lu(l) {
    se === null ? se = [l] : se.push(l);
  }
  var Qi = d(null), Qe = null, Lt = null;
  function de(l, t, e) {
    x(Qi, t._currentValue), t._currentValue = e;
  }
  function Kt(l) {
    l._currentValue = Qi.current, T(Qi);
  }
  function Zi(l, t, e) {
    for (; l !== null; ) {
      var a = l.alternate;
      if ((l.childLanes & t) !== t ? (l.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), l === e) break;
      l = l.return;
    }
  }
  function Vi(l, t, e, a) {
    var u = l.child;
    for (u !== null && (u.return = l); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        l: for (; n !== null; ) {
          var c = n;
          n = u;
          for (var s = 0; s < t.length; s++)
            if (c.context === t[s]) {
              n.lanes |= e, c = n.alternate, c !== null && (c.lanes |= e), Zi(
                n.return,
                e,
                l
              ), a || (i = null);
              break l;
            }
          n = c.next;
        }
      } else if (u.tag === 18) {
        if (i = u.return, i === null) throw Error(o(341));
        i.lanes |= e, n = i.alternate, n !== null && (n.lanes |= e), Zi(i, e, l), i = null;
      } else i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === l) {
            i = null;
            break;
          }
          if (u = i.sibling, u !== null) {
            u.return = i.return, i = u;
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function va(l, t, e, a) {
    l = null;
    for (var u = t, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(o(387));
        if (i = i.memoizedProps, i !== null) {
          var c = u.type;
          rt(u.pendingProps.value, i.value) || (l !== null ? l.push(c) : l = [c]);
        }
      } else if (u === L.current) {
        if (i = u.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState && (l !== null ? l.push(Mu) : l = [Mu]);
      }
      u = u.return;
    }
    l !== null && Vi(
      t,
      l,
      e,
      a
    ), t.flags |= 262144;
  }
  function tn(l) {
    for (l = l.firstContext; l !== null; ) {
      if (!rt(
        l.context._currentValue,
        l.memoizedValue
      ))
        return !0;
      l = l.next;
    }
    return !1;
  }
  function Ze(l) {
    Qe = l, Lt = null, l = l.dependencies, l !== null && (l.firstContext = null);
  }
  function Jl(l) {
    return Go(Qe, l);
  }
  function en(l, t) {
    return Qe === null && Ze(l), Go(l, t);
  }
  function Go(l, t) {
    var e = t._currentValue;
    if (t = { context: t, memoizedValue: e, next: null }, Lt === null) {
      if (l === null) throw Error(o(308));
      Lt = t, l.dependencies = { lanes: 0, firstContext: t }, l.flags |= 524288;
    } else Lt = Lt.next = t;
    return e;
  }
  var zy = typeof AbortController < "u" ? AbortController : function() {
    var l = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(e, a) {
        l.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, l.forEach(function(e) {
        return e();
      });
    };
  }, Ey = f.unstable_scheduleCallback, Ay = f.unstable_NormalPriority, Rl = {
    $$typeof: Tl,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Li() {
    return {
      controller: new zy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function tu(l) {
    l.refCount--, l.refCount === 0 && Ey(Ay, function() {
      l.controller.abort();
    });
  }
  var eu = null, Ki = 0, ha = 0, ga = null;
  function Ty(l, t) {
    if (eu === null) {
      var e = eu = [];
      Ki = 0, ha = kc(), ga = {
        status: "pending",
        value: void 0,
        then: function(a) {
          e.push(a);
        }
      };
    }
    return Ki++, t.then(jo, jo), t;
  }
  function jo() {
    if (--Ki === 0 && eu !== null) {
      ga !== null && (ga.status = "fulfilled");
      var l = eu;
      eu = null, ha = 0, ga = null;
      for (var t = 0; t < l.length; t++) (0, l[t])();
    }
  }
  function _y(l, t) {
    var e = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        e.push(u);
      }
    };
    return l.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < e.length; u++) (0, e[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < e.length; u++)
          (0, e[u])(void 0);
      }
    ), a;
  }
  var Xo = z.S;
  z.S = function(l, t) {
    Ar = ft(), typeof t == "object" && t !== null && typeof t.then == "function" && Ty(l, t), Xo !== null && Xo(l, t);
  };
  var Ve = d(null);
  function wi() {
    var l = Ve.current;
    return l !== null ? l : hl.pooledCache;
  }
  function an(l, t) {
    t === null ? x(Ve, Ve.current) : x(Ve, t.pool);
  }
  function Qo() {
    var l = wi();
    return l === null ? null : { parent: Rl._currentValue, pool: l };
  }
  var ba = Error(o(460)), Ji = Error(o(474)), un = Error(o(542)), nn = { then: function() {
  } };
  function Zo(l) {
    return l = l.status, l === "fulfilled" || l === "rejected";
  }
  function Vo(l, t, e) {
    switch (e = l[e], e === void 0 ? l.push(t) : e !== t && (t.then(Xt, Xt), t = e), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw l = t.reason, Ko(l), l;
      default:
        if (typeof t.status == "string") t.then(Xt, Xt);
        else {
          if (l = hl, l !== null && 100 < l.shellSuspendCounter)
            throw Error(o(482));
          l = t, l.status = "pending", l.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw l = t.reason, Ko(l), l;
        }
        throw Ke = t, ba;
    }
  }
  function Le(l) {
    try {
      var t = l._init;
      return t(l._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (Ke = e, ba) : e;
    }
  }
  var Ke = null;
  function Lo() {
    if (Ke === null) throw Error(o(459));
    var l = Ke;
    return Ke = null, l;
  }
  function Ko(l) {
    if (l === ba || l === un)
      throw Error(o(483));
  }
  var Sa = null, au = 0;
  function cn(l) {
    var t = au;
    return au += 1, Sa === null && (Sa = []), Vo(Sa, l, t);
  }
  function uu(l, t) {
    t = t.props.ref, l.ref = t !== void 0 ? t : null;
  }
  function fn(l, t) {
    throw t.$$typeof === J ? Error(o(525)) : (l = Object.prototype.toString.call(t), Error(
      o(
        31,
        l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l
      )
    ));
  }
  function wo(l) {
    function t(m, r) {
      if (l) {
        var v = m.deletions;
        v === null ? (m.deletions = [r], m.flags |= 16) : v.push(r);
      }
    }
    function e(m, r) {
      if (!l) return null;
      for (; r !== null; )
        t(m, r), r = r.sibling;
      return null;
    }
    function a(m) {
      for (var r = /* @__PURE__ */ new Map(); m !== null; )
        m.key !== null ? r.set(m.key, m) : r.set(m.index, m), m = m.sibling;
      return r;
    }
    function u(m, r) {
      return m = Zt(m, r), m.index = 0, m.sibling = null, m;
    }
    function n(m, r, v) {
      return m.index = v, l ? (v = m.alternate, v !== null ? (v = v.index, v < r ? (m.flags |= 67108866, r) : v) : (m.flags |= 67108866, r)) : (m.flags |= 1048576, r);
    }
    function i(m) {
      return l && m.alternate === null && (m.flags |= 67108866), m;
    }
    function c(m, r, v, A) {
      return r === null || r.tag !== 6 ? (r = Bi(v, m.mode, A), r.return = m, r) : (r = u(r, v), r.return = m, r);
    }
    function s(m, r, v, A) {
      var Z = v.type;
      return Z === fl ? E(
        m,
        r,
        v.props.children,
        A,
        v.key
      ) : r !== null && (r.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === Q && Le(Z) === r.type) ? (r = u(r, v.props), uu(r, v), r.return = m, r) : (r = Pu(
        v.type,
        v.key,
        v.props,
        null,
        m.mode,
        A
      ), uu(r, v), r.return = m, r);
    }
    function h(m, r, v, A) {
      return r === null || r.tag !== 4 || r.stateNode.containerInfo !== v.containerInfo || r.stateNode.implementation !== v.implementation ? (r = qi(v, m.mode, A), r.return = m, r) : (r = u(r, v.children || []), r.return = m, r);
    }
    function E(m, r, v, A, Z) {
      return r === null || r.tag !== 7 ? (r = je(
        v,
        m.mode,
        A,
        Z
      ), r.return = m, r) : (r = u(r, v), r.return = m, r);
    }
    function _(m, r, v) {
      if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint")
        return r = Bi(
          "" + r,
          m.mode,
          v
        ), r.return = m, r;
      if (typeof r == "object" && r !== null) {
        switch (r.$$typeof) {
          case El:
            return v = Pu(
              r.type,
              r.key,
              r.props,
              null,
              m.mode,
              v
            ), uu(v, r), v.return = m, v;
          case pl:
            return r = qi(
              r,
              m.mode,
              v
            ), r.return = m, r;
          case Q:
            return r = Le(r), _(m, r, v);
        }
        if (Xl(r) || Yl(r))
          return r = je(
            r,
            m.mode,
            v,
            null
          ), r.return = m, r;
        if (typeof r.then == "function")
          return _(m, cn(r), v);
        if (r.$$typeof === Tl)
          return _(
            m,
            en(m, r),
            v
          );
        fn(m, r);
      }
      return null;
    }
    function b(m, r, v, A) {
      var Z = r !== null ? r.key : null;
      if (typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint")
        return Z !== null ? null : c(m, r, "" + v, A);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case El:
            return v.key === Z ? s(m, r, v, A) : null;
          case pl:
            return v.key === Z ? h(m, r, v, A) : null;
          case Q:
            return v = Le(v), b(m, r, v, A);
        }
        if (Xl(v) || Yl(v))
          return Z !== null ? null : E(m, r, v, A, null);
        if (typeof v.then == "function")
          return b(
            m,
            r,
            cn(v),
            A
          );
        if (v.$$typeof === Tl)
          return b(
            m,
            r,
            en(m, v),
            A
          );
        fn(m, v);
      }
      return null;
    }
    function p(m, r, v, A, Z) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return m = m.get(v) || null, c(r, m, "" + A, Z);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case El:
            return m = m.get(
              A.key === null ? v : A.key
            ) || null, s(r, m, A, Z);
          case pl:
            return m = m.get(
              A.key === null ? v : A.key
            ) || null, h(r, m, A, Z);
          case Q:
            return A = Le(A), p(
              m,
              r,
              v,
              A,
              Z
            );
        }
        if (Xl(A) || Yl(A))
          return m = m.get(v) || null, E(r, m, A, Z, null);
        if (typeof A.then == "function")
          return p(
            m,
            r,
            v,
            cn(A),
            Z
          );
        if (A.$$typeof === Tl)
          return p(
            m,
            r,
            v,
            en(r, A),
            Z
          );
        fn(r, A);
      }
      return null;
    }
    function q(m, r, v, A) {
      for (var Z = null, ul = null, j = r, $ = r = 0, el = null; j !== null && $ < v.length; $++) {
        j.index > $ ? (el = j, j = null) : el = j.sibling;
        var nl = b(
          m,
          j,
          v[$],
          A
        );
        if (nl === null) {
          j === null && (j = el);
          break;
        }
        l && j && nl.alternate === null && t(m, j), r = n(nl, r, $), ul === null ? Z = nl : ul.sibling = nl, ul = nl, j = el;
      }
      if ($ === v.length)
        return e(m, j), al && Vt(m, $), Z;
      if (j === null) {
        for (; $ < v.length; $++)
          j = _(m, v[$], A), j !== null && (r = n(
            j,
            r,
            $
          ), ul === null ? Z = j : ul.sibling = j, ul = j);
        return al && Vt(m, $), Z;
      }
      for (j = a(j); $ < v.length; $++)
        el = p(
          j,
          m,
          $,
          v[$],
          A
        ), el !== null && (l && el.alternate !== null && j.delete(
          el.key === null ? $ : el.key
        ), r = n(
          el,
          r,
          $
        ), ul === null ? Z = el : ul.sibling = el, ul = el);
      return l && j.forEach(function(xe) {
        return t(m, xe);
      }), al && Vt(m, $), Z;
    }
    function V(m, r, v, A) {
      if (v == null) throw Error(o(151));
      for (var Z = null, ul = null, j = r, $ = r = 0, el = null, nl = v.next(); j !== null && !nl.done; $++, nl = v.next()) {
        j.index > $ ? (el = j, j = null) : el = j.sibling;
        var xe = b(m, j, nl.value, A);
        if (xe === null) {
          j === null && (j = el);
          break;
        }
        l && j && xe.alternate === null && t(m, j), r = n(xe, r, $), ul === null ? Z = xe : ul.sibling = xe, ul = xe, j = el;
      }
      if (nl.done)
        return e(m, j), al && Vt(m, $), Z;
      if (j === null) {
        for (; !nl.done; $++, nl = v.next())
          nl = _(m, nl.value, A), nl !== null && (r = n(nl, r, $), ul === null ? Z = nl : ul.sibling = nl, ul = nl);
        return al && Vt(m, $), Z;
      }
      for (j = a(j); !nl.done; $++, nl = v.next())
        nl = p(j, m, $, nl.value, A), nl !== null && (l && nl.alternate !== null && j.delete(nl.key === null ? $ : nl.key), r = n(nl, r, $), ul === null ? Z = nl : ul.sibling = nl, ul = nl);
      return l && j.forEach(function(q0) {
        return t(m, q0);
      }), al && Vt(m, $), Z;
    }
    function yl(m, r, v, A) {
      if (typeof v == "object" && v !== null && v.type === fl && v.key === null && (v = v.props.children), typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case El:
            l: {
              for (var Z = v.key; r !== null; ) {
                if (r.key === Z) {
                  if (Z = v.type, Z === fl) {
                    if (r.tag === 7) {
                      e(
                        m,
                        r.sibling
                      ), A = u(
                        r,
                        v.props.children
                      ), A.return = m, m = A;
                      break l;
                    }
                  } else if (r.elementType === Z || typeof Z == "object" && Z !== null && Z.$$typeof === Q && Le(Z) === r.type) {
                    e(
                      m,
                      r.sibling
                    ), A = u(r, v.props), uu(A, v), A.return = m, m = A;
                    break l;
                  }
                  e(m, r);
                  break;
                } else t(m, r);
                r = r.sibling;
              }
              v.type === fl ? (A = je(
                v.props.children,
                m.mode,
                A,
                v.key
              ), A.return = m, m = A) : (A = Pu(
                v.type,
                v.key,
                v.props,
                null,
                m.mode,
                A
              ), uu(A, v), A.return = m, m = A);
            }
            return i(m);
          case pl:
            l: {
              for (Z = v.key; r !== null; ) {
                if (r.key === Z)
                  if (r.tag === 4 && r.stateNode.containerInfo === v.containerInfo && r.stateNode.implementation === v.implementation) {
                    e(
                      m,
                      r.sibling
                    ), A = u(r, v.children || []), A.return = m, m = A;
                    break l;
                  } else {
                    e(m, r);
                    break;
                  }
                else t(m, r);
                r = r.sibling;
              }
              A = qi(v, m.mode, A), A.return = m, m = A;
            }
            return i(m);
          case Q:
            return v = Le(v), yl(
              m,
              r,
              v,
              A
            );
        }
        if (Xl(v))
          return q(
            m,
            r,
            v,
            A
          );
        if (Yl(v)) {
          if (Z = Yl(v), typeof Z != "function") throw Error(o(150));
          return v = Z.call(v), V(
            m,
            r,
            v,
            A
          );
        }
        if (typeof v.then == "function")
          return yl(
            m,
            r,
            cn(v),
            A
          );
        if (v.$$typeof === Tl)
          return yl(
            m,
            r,
            en(m, v),
            A
          );
        fn(m, v);
      }
      return typeof v == "string" && v !== "" || typeof v == "number" || typeof v == "bigint" ? (v = "" + v, r !== null && r.tag === 6 ? (e(m, r.sibling), A = u(r, v), A.return = m, m = A) : (e(m, r), A = Bi(v, m.mode, A), A.return = m, m = A), i(m)) : e(m, r);
    }
    return function(m, r, v, A) {
      try {
        au = 0;
        var Z = yl(
          m,
          r,
          v,
          A
        );
        return Sa = null, Z;
      } catch (j) {
        if (j === ba || j === un) throw j;
        var ul = dt(29, j, null, m.mode);
        return ul.lanes = A, ul.return = m, ul;
      }
    };
  }
  var we = wo(!0), Jo = wo(!1), me = !1;
  function ki(l) {
    l.updateQueue = {
      baseState: l.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Wi(l, t) {
    l = l.updateQueue, t.updateQueue === l && (t.updateQueue = {
      baseState: l.baseState,
      firstBaseUpdate: l.firstBaseUpdate,
      lastBaseUpdate: l.lastBaseUpdate,
      shared: l.shared,
      callbacks: null
    });
  }
  function ye(l) {
    return { lane: l, tag: 0, payload: null, callback: null, next: null };
  }
  function ve(l, t, e) {
    var a = l.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (cl & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Iu(l), xo(l, null, e), t;
    }
    return Fu(l, a, t, e), Iu(l);
  }
  function nu(l, t, e) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (e & 4194048) !== 0)) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Yf(l, e);
    }
  }
  function $i(l, t) {
    var e = l.updateQueue, a = l.alternate;
    if (a !== null && (a = a.updateQueue, e === a)) {
      var u = null, n = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var i = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          n === null ? u = n = i : n = n.next = i, e = e.next;
        } while (e !== null);
        n === null ? u = n = t : n = n.next = t;
      } else u = n = t;
      e = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks
      }, l.updateQueue = e;
      return;
    }
    l = e.lastBaseUpdate, l === null ? e.firstBaseUpdate = t : l.next = t, e.lastBaseUpdate = t;
  }
  var Fi = !1;
  function iu() {
    if (Fi) {
      var l = ga;
      if (l !== null) throw l;
    }
  }
  function cu(l, t, e, a) {
    Fi = !1;
    var u = l.updateQueue;
    me = !1;
    var n = u.firstBaseUpdate, i = u.lastBaseUpdate, c = u.shared.pending;
    if (c !== null) {
      u.shared.pending = null;
      var s = c, h = s.next;
      s.next = null, i === null ? n = h : i.next = h, i = s;
      var E = l.alternate;
      E !== null && (E = E.updateQueue, c = E.lastBaseUpdate, c !== i && (c === null ? E.firstBaseUpdate = h : c.next = h, E.lastBaseUpdate = s));
    }
    if (n !== null) {
      var _ = u.baseState;
      i = 0, E = h = s = null, c = n;
      do {
        var b = c.lane & -536870913, p = b !== c.lane;
        if (p ? (tl & b) === b : (a & b) === b) {
          b !== 0 && b === ha && (Fi = !0), E !== null && (E = E.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          l: {
            var q = l, V = c;
            b = t;
            var yl = e;
            switch (V.tag) {
              case 1:
                if (q = V.payload, typeof q == "function") {
                  _ = q.call(yl, _, b);
                  break l;
                }
                _ = q;
                break l;
              case 3:
                q.flags = q.flags & -65537 | 128;
              case 0:
                if (q = V.payload, b = typeof q == "function" ? q.call(yl, _, b) : q, b == null) break l;
                _ = H({}, _, b);
                break l;
              case 2:
                me = !0;
            }
          }
          b = c.callback, b !== null && (l.flags |= 64, p && (l.flags |= 8192), p = u.callbacks, p === null ? u.callbacks = [b] : p.push(b));
        } else
          p = {
            lane: b,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, E === null ? (h = E = p, s = _) : E = E.next = p, i |= b;
        if (c = c.next, c === null) {
          if (c = u.shared.pending, c === null)
            break;
          p = c, c = p.next, p.next = null, u.lastBaseUpdate = p, u.shared.pending = null;
        }
      } while (!0);
      E === null && (s = _), u.baseState = s, u.firstBaseUpdate = h, u.lastBaseUpdate = E, n === null && (u.shared.lanes = 0), pe |= i, l.lanes = i, l.memoizedState = _;
    }
  }
  function ko(l, t) {
    if (typeof l != "function")
      throw Error(o(191, l));
    l.call(t);
  }
  function Wo(l, t) {
    var e = l.callbacks;
    if (e !== null)
      for (l.callbacks = null, l = 0; l < e.length; l++)
        ko(e[l], t);
  }
  var pa = d(null), on = d(0);
  function $o(l, t) {
    l = le, x(on, l), x(pa, t), le = l | t.baseLanes;
  }
  function Ii() {
    x(on, le), x(pa, pa.current);
  }
  function Pi() {
    le = on.current, T(pa), T(on);
  }
  var mt = d(null), _t = null;
  function he(l) {
    var t = l.alternate;
    x(Ul, Ul.current & 1), x(mt, l), _t === null && (t === null || pa.current !== null || t.memoizedState !== null) && (_t = l);
  }
  function lc(l) {
    x(Ul, Ul.current), x(mt, l), _t === null && (_t = l);
  }
  function Fo(l) {
    l.tag === 22 ? (x(Ul, Ul.current), x(mt, l), _t === null && (_t = l)) : ge();
  }
  function ge() {
    x(Ul, Ul.current), x(mt, mt.current);
  }
  function yt(l) {
    T(mt), _t === l && (_t = null), T(Ul);
  }
  var Ul = d(0);
  function sn(l) {
    for (var t = l; t !== null; ) {
      if (t.tag === 13) {
        var e = t.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || cf(e) || ff(e)))
          return t;
      } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === l) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === l) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var wt = 0, k = null, dl = null, Nl = null, rn = !1, za = !1, Je = !1, dn = 0, fu = 0, Ea = null, Oy = 0;
  function Ol() {
    throw Error(o(321));
  }
  function tc(l, t) {
    if (t === null) return !1;
    for (var e = 0; e < t.length && e < l.length; e++)
      if (!rt(l[e], t[e])) return !1;
    return !0;
  }
  function ec(l, t, e, a, u, n) {
    return wt = n, k = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, z.H = l === null || l.memoizedState === null ? Hs : gc, Je = !1, n = e(a, u), Je = !1, za && (n = Po(
      t,
      e,
      a,
      u
    )), Io(l), n;
  }
  function Io(l) {
    z.H = ru;
    var t = dl !== null && dl.next !== null;
    if (wt = 0, Nl = dl = k = null, rn = !1, fu = 0, Ea = null, t) throw Error(o(300));
    l === null || Hl || (l = l.dependencies, l !== null && tn(l) && (Hl = !0));
  }
  function Po(l, t, e, a) {
    k = l;
    var u = 0;
    do {
      if (za && (Ea = null), fu = 0, za = !1, 25 <= u) throw Error(o(301));
      if (u += 1, Nl = dl = null, l.updateQueue != null) {
        var n = l.updateQueue;
        n.lastEffect = null, n.events = null, n.stores = null, n.memoCache != null && (n.memoCache.index = 0);
      }
      z.H = Bs, n = t(e, a);
    } while (za);
    return n;
  }
  function My() {
    var l = z.H, t = l.useState()[0];
    return t = typeof t.then == "function" ? ou(t) : t, l = l.useState()[0], (dl !== null ? dl.memoizedState : null) !== l && (k.flags |= 1024), t;
  }
  function ac() {
    var l = dn !== 0;
    return dn = 0, l;
  }
  function uc(l, t, e) {
    t.updateQueue = l.updateQueue, t.flags &= -2053, l.lanes &= ~e;
  }
  function nc(l) {
    if (rn) {
      for (l = l.memoizedState; l !== null; ) {
        var t = l.queue;
        t !== null && (t.pending = null), l = l.next;
      }
      rn = !1;
    }
    wt = 0, Nl = dl = k = null, za = !1, fu = dn = 0, Ea = null;
  }
  function Fl() {
    var l = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Nl === null ? k.memoizedState = Nl = l : Nl = Nl.next = l, Nl;
  }
  function xl() {
    if (dl === null) {
      var l = k.alternate;
      l = l !== null ? l.memoizedState : null;
    } else l = dl.next;
    var t = Nl === null ? k.memoizedState : Nl.next;
    if (t !== null)
      Nl = t, dl = l;
    else {
      if (l === null)
        throw k.alternate === null ? Error(o(467)) : Error(o(310));
      dl = l, l = {
        memoizedState: dl.memoizedState,
        baseState: dl.baseState,
        baseQueue: dl.baseQueue,
        queue: dl.queue,
        next: null
      }, Nl === null ? k.memoizedState = Nl = l : Nl = Nl.next = l;
    }
    return Nl;
  }
  function mn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ou(l) {
    var t = fu;
    return fu += 1, Ea === null && (Ea = []), l = Vo(Ea, l, t), t = k, (Nl === null ? t.memoizedState : Nl.next) === null && (t = t.alternate, z.H = t === null || t.memoizedState === null ? Hs : gc), l;
  }
  function yn(l) {
    if (l !== null && typeof l == "object") {
      if (typeof l.then == "function") return ou(l);
      if (l.$$typeof === Tl) return Jl(l);
    }
    throw Error(o(438, String(l)));
  }
  function ic(l) {
    var t = null, e = k.updateQueue;
    if (e !== null && (t = e.memoCache), t == null) {
      var a = k.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), e === null && (e = mn(), k.updateQueue = e), e.memoCache = t, e = t.data[t.index], e === void 0)
      for (e = t.data[t.index] = Array(l), a = 0; a < l; a++)
        e[a] = Gt;
    return t.index++, e;
  }
  function Jt(l, t) {
    return typeof t == "function" ? t(l) : t;
  }
  function vn(l) {
    var t = xl();
    return cc(t, dl, l);
  }
  function cc(l, t, e) {
    var a = l.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = e;
    var u = l.baseQueue, n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        u.next = n.next, n.next = i;
      }
      t.baseQueue = u = n, a.pending = null;
    }
    if (n = l.baseState, u === null) l.memoizedState = n;
    else {
      t = u.next;
      var c = i = null, s = null, h = t, E = !1;
      do {
        var _ = h.lane & -536870913;
        if (_ !== h.lane ? (tl & _) === _ : (wt & _) === _) {
          var b = h.revertLane;
          if (b === 0)
            s !== null && (s = s.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: h.action,
              hasEagerState: h.hasEagerState,
              eagerState: h.eagerState,
              next: null
            }), _ === ha && (E = !0);
          else if ((wt & b) === b) {
            h = h.next, b === ha && (E = !0);
            continue;
          } else
            _ = {
              lane: 0,
              revertLane: h.revertLane,
              gesture: null,
              action: h.action,
              hasEagerState: h.hasEagerState,
              eagerState: h.eagerState,
              next: null
            }, s === null ? (c = s = _, i = n) : s = s.next = _, k.lanes |= b, pe |= b;
          _ = h.action, Je && e(n, _), n = h.hasEagerState ? h.eagerState : e(n, _);
        } else
          b = {
            lane: _,
            revertLane: h.revertLane,
            gesture: h.gesture,
            action: h.action,
            hasEagerState: h.hasEagerState,
            eagerState: h.eagerState,
            next: null
          }, s === null ? (c = s = b, i = n) : s = s.next = b, k.lanes |= _, pe |= _;
        h = h.next;
      } while (h !== null && h !== t);
      if (s === null ? i = n : s.next = c, !rt(n, l.memoizedState) && (Hl = !0, E && (e = ga, e !== null)))
        throw e;
      l.memoizedState = n, l.baseState = i, l.baseQueue = s, a.lastRenderedState = n;
    }
    return u === null && (a.lanes = 0), [l.memoizedState, a.dispatch];
  }
  function fc(l) {
    var t = xl(), e = t.queue;
    if (e === null) throw Error(o(311));
    e.lastRenderedReducer = l;
    var a = e.dispatch, u = e.pending, n = t.memoizedState;
    if (u !== null) {
      e.pending = null;
      var i = u = u.next;
      do
        n = l(n, i.action), i = i.next;
      while (i !== u);
      rt(n, t.memoizedState) || (Hl = !0), t.memoizedState = n, t.baseQueue === null && (t.baseState = n), e.lastRenderedState = n;
    }
    return [n, a];
  }
  function ls(l, t, e) {
    var a = k, u = xl(), n = al;
    if (n) {
      if (e === void 0) throw Error(o(407));
      e = e();
    } else e = t();
    var i = !rt(
      (dl || u).memoizedState,
      e
    );
    if (i && (u.memoizedState = e, Hl = !0), u = u.queue, rc(as.bind(null, a, u, l), [
      l
    ]), u.getSnapshot !== t || i || Nl !== null && Nl.memoizedState.tag & 1) {
      if (a.flags |= 2048, Aa(
        9,
        { destroy: void 0 },
        es.bind(
          null,
          a,
          u,
          e,
          t
        ),
        null
      ), hl === null) throw Error(o(349));
      n || (wt & 127) !== 0 || ts(a, t, e);
    }
    return e;
  }
  function ts(l, t, e) {
    l.flags |= 16384, l = { getSnapshot: t, value: e }, t = k.updateQueue, t === null ? (t = mn(), k.updateQueue = t, t.stores = [l]) : (e = t.stores, e === null ? t.stores = [l] : e.push(l));
  }
  function es(l, t, e, a) {
    t.value = e, t.getSnapshot = a, us(t) && ns(l);
  }
  function as(l, t, e) {
    return e(function() {
      us(t) && ns(l);
    });
  }
  function us(l) {
    var t = l.getSnapshot;
    l = l.value;
    try {
      var e = t();
      return !rt(l, e);
    } catch {
      return !0;
    }
  }
  function ns(l) {
    var t = Ge(l, 2);
    t !== null && ut(t, l, 2);
  }
  function oc(l) {
    var t = Fl();
    if (typeof l == "function") {
      var e = l;
      if (l = e(), Je) {
        ie(!0);
        try {
          e();
        } finally {
          ie(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = l, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Jt,
      lastRenderedState: l
    }, t;
  }
  function is(l, t, e, a) {
    return l.baseState = e, cc(
      l,
      dl,
      typeof a == "function" ? a : Jt
    );
  }
  function Dy(l, t, e, a, u) {
    if (bn(l)) throw Error(o(485));
    if (l = t.action, l !== null) {
      var n = {
        payload: u,
        action: l,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          n.listeners.push(i);
        }
      };
      z.T !== null ? e(!0) : n.isTransition = !1, a(n), e = t.pending, e === null ? (n.next = t.pending = n, cs(t, n)) : (n.next = e.next, t.pending = e.next = n);
    }
  }
  function cs(l, t) {
    var e = t.action, a = t.payload, u = l.state;
    if (t.isTransition) {
      var n = z.T, i = {};
      z.T = i;
      try {
        var c = e(u, a), s = z.S;
        s !== null && s(i, c), fs(l, t, c);
      } catch (h) {
        sc(l, t, h);
      } finally {
        n !== null && i.types !== null && (n.types = i.types), z.T = n;
      }
    } else
      try {
        n = e(u, a), fs(l, t, n);
      } catch (h) {
        sc(l, t, h);
      }
  }
  function fs(l, t, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(a) {
        os(l, t, a);
      },
      function(a) {
        return sc(l, t, a);
      }
    ) : os(l, t, e);
  }
  function os(l, t, e) {
    t.status = "fulfilled", t.value = e, ss(t), l.state = e, t = l.pending, t !== null && (e = t.next, e === t ? l.pending = null : (e = e.next, t.next = e, cs(l, e)));
  }
  function sc(l, t, e) {
    var a = l.pending;
    if (l.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = e, ss(t), t = t.next;
      while (t !== a);
    }
    l.action = null;
  }
  function ss(l) {
    l = l.listeners;
    for (var t = 0; t < l.length; t++) (0, l[t])();
  }
  function rs(l, t) {
    return t;
  }
  function ds(l, t) {
    if (al) {
      var e = hl.formState;
      if (e !== null) {
        l: {
          var a = k;
          if (al) {
            if (bl) {
              t: {
                for (var u = bl, n = Tt; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break t;
                  }
                  if (u = Ot(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                n = u.data, u = n === "F!" || n === "F" ? u : null;
              }
              if (u) {
                bl = Ot(
                  u.nextSibling
                ), a = u.data === "F!";
                break l;
              }
            }
            re(a);
          }
          a = !1;
        }
        a && (t = e[0]);
      }
    }
    return e = Fl(), e.memoizedState = e.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: rs,
      lastRenderedState: t
    }, e.queue = a, e = Cs.bind(
      null,
      k,
      a
    ), a.dispatch = e, a = oc(!1), n = hc.bind(
      null,
      k,
      !1,
      a.queue
    ), a = Fl(), u = {
      state: t,
      dispatch: null,
      action: l,
      pending: null
    }, a.queue = u, e = Dy.bind(
      null,
      k,
      u,
      n,
      e
    ), u.dispatch = e, a.memoizedState = l, [t, e, !1];
  }
  function ms(l) {
    var t = xl();
    return ys(t, dl, l);
  }
  function ys(l, t, e) {
    if (t = cc(
      l,
      t,
      rs
    )[0], l = vn(Jt)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = ou(t);
      } catch (i) {
        throw i === ba ? un : i;
      }
    else a = t;
    t = xl();
    var u = t.queue, n = u.dispatch;
    return e !== t.memoizedState && (k.flags |= 2048, Aa(
      9,
      { destroy: void 0 },
      Uy.bind(null, u, e),
      null
    )), [a, n, l];
  }
  function Uy(l, t) {
    l.action = t;
  }
  function vs(l) {
    var t = xl(), e = dl;
    if (e !== null)
      return ys(t, e, l);
    xl(), t = t.memoizedState, e = xl();
    var a = e.queue.dispatch;
    return e.memoizedState = l, [t, a, !1];
  }
  function Aa(l, t, e, a) {
    return l = { tag: l, create: e, deps: a, inst: t, next: null }, t = k.updateQueue, t === null && (t = mn(), k.updateQueue = t), e = t.lastEffect, e === null ? t.lastEffect = l.next = l : (a = e.next, e.next = l, l.next = a, t.lastEffect = l), l;
  }
  function hs() {
    return xl().memoizedState;
  }
  function hn(l, t, e, a) {
    var u = Fl();
    k.flags |= l, u.memoizedState = Aa(
      1 | t,
      { destroy: void 0 },
      e,
      a === void 0 ? null : a
    );
  }
  function gn(l, t, e, a) {
    var u = xl();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    dl !== null && a !== null && tc(a, dl.memoizedState.deps) ? u.memoizedState = Aa(t, n, e, a) : (k.flags |= l, u.memoizedState = Aa(
      1 | t,
      n,
      e,
      a
    ));
  }
  function gs(l, t) {
    hn(8390656, 8, l, t);
  }
  function rc(l, t) {
    gn(2048, 8, l, t);
  }
  function xy(l) {
    k.flags |= 4;
    var t = k.updateQueue;
    if (t === null)
      t = mn(), k.updateQueue = t, t.events = [l];
    else {
      var e = t.events;
      e === null ? t.events = [l] : e.push(l);
    }
  }
  function bs(l) {
    var t = xl().memoizedState;
    return xy({ ref: t, nextImpl: l }), function() {
      if ((cl & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Ss(l, t) {
    return gn(4, 2, l, t);
  }
  function ps(l, t) {
    return gn(4, 4, l, t);
  }
  function zs(l, t) {
    if (typeof t == "function") {
      l = l();
      var e = t(l);
      return function() {
        typeof e == "function" ? e() : t(null);
      };
    }
    if (t != null)
      return l = l(), t.current = l, function() {
        t.current = null;
      };
  }
  function Es(l, t, e) {
    e = e != null ? e.concat([l]) : null, gn(4, 4, zs.bind(null, t, l), e);
  }
  function dc() {
  }
  function As(l, t) {
    var e = xl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    return t !== null && tc(t, a[1]) ? a[0] : (e.memoizedState = [l, t], l);
  }
  function Ts(l, t) {
    var e = xl();
    t = t === void 0 ? null : t;
    var a = e.memoizedState;
    if (t !== null && tc(t, a[1]))
      return a[0];
    if (a = l(), Je) {
      ie(!0);
      try {
        l();
      } finally {
        ie(!1);
      }
    }
    return e.memoizedState = [a, t], a;
  }
  function mc(l, t, e) {
    return e === void 0 || (wt & 1073741824) !== 0 && (tl & 261930) === 0 ? l.memoizedState = t : (l.memoizedState = e, l = _r(), k.lanes |= l, pe |= l, e);
  }
  function _s(l, t, e, a) {
    return rt(e, t) ? e : pa.current !== null ? (l = mc(l, e, a), rt(l, t) || (Hl = !0), l) : (wt & 42) === 0 || (wt & 1073741824) !== 0 && (tl & 261930) === 0 ? (Hl = !0, l.memoizedState = e) : (l = _r(), k.lanes |= l, pe |= l, t);
  }
  function Os(l, t, e, a, u) {
    var n = R.p;
    R.p = n !== 0 && 8 > n ? n : 8;
    var i = z.T, c = {};
    z.T = c, hc(l, !1, t, e);
    try {
      var s = u(), h = z.S;
      if (h !== null && h(c, s), s !== null && typeof s == "object" && typeof s.then == "function") {
        var E = _y(
          s,
          a
        );
        su(
          l,
          t,
          E,
          gt(l)
        );
      } else
        su(
          l,
          t,
          a,
          gt(l)
        );
    } catch (_) {
      su(
        l,
        t,
        { then: function() {
        }, status: "rejected", reason: _ },
        gt()
      );
    } finally {
      R.p = n, i !== null && c.types !== null && (i.types = c.types), z.T = i;
    }
  }
  function Cy() {
  }
  function yc(l, t, e, a) {
    if (l.tag !== 5) throw Error(o(476));
    var u = Ms(l).queue;
    Os(
      l,
      u,
      t,
      U,
      e === null ? Cy : function() {
        return Ds(l), e(a);
      }
    );
  }
  function Ms(l) {
    var t = l.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: U,
      baseState: U,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Jt,
        lastRenderedState: U
      },
      next: null
    };
    var e = {};
    return t.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Jt,
        lastRenderedState: e
      },
      next: null
    }, l.memoizedState = t, l = l.alternate, l !== null && (l.memoizedState = t), t;
  }
  function Ds(l) {
    var t = Ms(l);
    t.next === null && (t = l.alternate.memoizedState), su(
      l,
      t.next.queue,
      {},
      gt()
    );
  }
  function vc() {
    return Jl(Mu);
  }
  function Us() {
    return xl().memoizedState;
  }
  function xs() {
    return xl().memoizedState;
  }
  function Ry(l) {
    for (var t = l.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var e = gt();
          l = ye(e);
          var a = ve(t, l, e);
          a !== null && (ut(a, t, e), nu(a, t, e)), t = { cache: Li() }, l.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Ny(l, t, e) {
    var a = gt();
    e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, bn(l) ? Rs(t, e) : (e = Ni(l, t, e, a), e !== null && (ut(e, l, a), Ns(e, t, a)));
  }
  function Cs(l, t, e) {
    var a = gt();
    su(l, t, e, a);
  }
  function su(l, t, e, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (bn(l)) Rs(t, u);
    else {
      var n = l.alternate;
      if (l.lanes === 0 && (n === null || n.lanes === 0) && (n = t.lastRenderedReducer, n !== null))
        try {
          var i = t.lastRenderedState, c = n(i, e);
          if (u.hasEagerState = !0, u.eagerState = c, rt(c, i))
            return Fu(l, t, u, 0), hl === null && $u(), !1;
        } catch {
        }
      if (e = Ni(l, t, u, a), e !== null)
        return ut(e, l, a), Ns(e, t, a), !0;
    }
    return !1;
  }
  function hc(l, t, e, a) {
    if (a = {
      lane: 2,
      revertLane: kc(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, bn(l)) {
      if (t) throw Error(o(479));
    } else
      t = Ni(
        l,
        e,
        a,
        2
      ), t !== null && ut(t, l, 2);
  }
  function bn(l) {
    var t = l.alternate;
    return l === k || t !== null && t === k;
  }
  function Rs(l, t) {
    za = rn = !0;
    var e = l.pending;
    e === null ? t.next = t : (t.next = e.next, e.next = t), l.pending = t;
  }
  function Ns(l, t, e) {
    if ((e & 4194048) !== 0) {
      var a = t.lanes;
      a &= l.pendingLanes, e |= a, t.lanes = e, Yf(l, e);
    }
  }
  var ru = {
    readContext: Jl,
    use: yn,
    useCallback: Ol,
    useContext: Ol,
    useEffect: Ol,
    useImperativeHandle: Ol,
    useLayoutEffect: Ol,
    useInsertionEffect: Ol,
    useMemo: Ol,
    useReducer: Ol,
    useRef: Ol,
    useState: Ol,
    useDebugValue: Ol,
    useDeferredValue: Ol,
    useTransition: Ol,
    useSyncExternalStore: Ol,
    useId: Ol,
    useHostTransitionStatus: Ol,
    useFormState: Ol,
    useActionState: Ol,
    useOptimistic: Ol,
    useMemoCache: Ol,
    useCacheRefresh: Ol
  };
  ru.useEffectEvent = Ol;
  var Hs = {
    readContext: Jl,
    use: yn,
    useCallback: function(l, t) {
      return Fl().memoizedState = [
        l,
        t === void 0 ? null : t
      ], l;
    },
    useContext: Jl,
    useEffect: gs,
    useImperativeHandle: function(l, t, e) {
      e = e != null ? e.concat([l]) : null, hn(
        4194308,
        4,
        zs.bind(null, t, l),
        e
      );
    },
    useLayoutEffect: function(l, t) {
      return hn(4194308, 4, l, t);
    },
    useInsertionEffect: function(l, t) {
      hn(4, 2, l, t);
    },
    useMemo: function(l, t) {
      var e = Fl();
      t = t === void 0 ? null : t;
      var a = l();
      if (Je) {
        ie(!0);
        try {
          l();
        } finally {
          ie(!1);
        }
      }
      return e.memoizedState = [a, t], a;
    },
    useReducer: function(l, t, e) {
      var a = Fl();
      if (e !== void 0) {
        var u = e(t);
        if (Je) {
          ie(!0);
          try {
            e(t);
          } finally {
            ie(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: l,
        lastRenderedState: u
      }, a.queue = l, l = l.dispatch = Ny.bind(
        null,
        k,
        l
      ), [a.memoizedState, l];
    },
    useRef: function(l) {
      var t = Fl();
      return l = { current: l }, t.memoizedState = l;
    },
    useState: function(l) {
      l = oc(l);
      var t = l.queue, e = Cs.bind(null, k, t);
      return t.dispatch = e, [l.memoizedState, e];
    },
    useDebugValue: dc,
    useDeferredValue: function(l, t) {
      var e = Fl();
      return mc(e, l, t);
    },
    useTransition: function() {
      var l = oc(!1);
      return l = Os.bind(
        null,
        k,
        l.queue,
        !0,
        !1
      ), Fl().memoizedState = l, [!1, l];
    },
    useSyncExternalStore: function(l, t, e) {
      var a = k, u = Fl();
      if (al) {
        if (e === void 0)
          throw Error(o(407));
        e = e();
      } else {
        if (e = t(), hl === null)
          throw Error(o(349));
        (tl & 127) !== 0 || ts(a, t, e);
      }
      u.memoizedState = e;
      var n = { value: e, getSnapshot: t };
      return u.queue = n, gs(as.bind(null, a, n, l), [
        l
      ]), a.flags |= 2048, Aa(
        9,
        { destroy: void 0 },
        es.bind(
          null,
          a,
          n,
          e,
          t
        ),
        null
      ), e;
    },
    useId: function() {
      var l = Fl(), t = hl.identifierPrefix;
      if (al) {
        var e = Bt, a = Ht;
        e = (a & ~(1 << 32 - st(a) - 1)).toString(32) + e, t = "_" + t + "R_" + e, e = dn++, 0 < e && (t += "H" + e.toString(32)), t += "_";
      } else
        e = Oy++, t = "_" + t + "r_" + e.toString(32) + "_";
      return l.memoizedState = t;
    },
    useHostTransitionStatus: vc,
    useFormState: ds,
    useActionState: ds,
    useOptimistic: function(l) {
      var t = Fl();
      t.memoizedState = t.baseState = l;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = e, t = hc.bind(
        null,
        k,
        !0,
        e
      ), e.dispatch = t, [l, t];
    },
    useMemoCache: ic,
    useCacheRefresh: function() {
      return Fl().memoizedState = Ry.bind(
        null,
        k
      );
    },
    useEffectEvent: function(l) {
      var t = Fl(), e = { impl: l };
      return t.memoizedState = e, function() {
        if ((cl & 2) !== 0)
          throw Error(o(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, gc = {
    readContext: Jl,
    use: yn,
    useCallback: As,
    useContext: Jl,
    useEffect: rc,
    useImperativeHandle: Es,
    useInsertionEffect: Ss,
    useLayoutEffect: ps,
    useMemo: Ts,
    useReducer: vn,
    useRef: hs,
    useState: function() {
      return vn(Jt);
    },
    useDebugValue: dc,
    useDeferredValue: function(l, t) {
      var e = xl();
      return _s(
        e,
        dl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = vn(Jt)[0], t = xl().memoizedState;
      return [
        typeof l == "boolean" ? l : ou(l),
        t
      ];
    },
    useSyncExternalStore: ls,
    useId: Us,
    useHostTransitionStatus: vc,
    useFormState: ms,
    useActionState: ms,
    useOptimistic: function(l, t) {
      var e = xl();
      return is(e, dl, l, t);
    },
    useMemoCache: ic,
    useCacheRefresh: xs
  };
  gc.useEffectEvent = bs;
  var Bs = {
    readContext: Jl,
    use: yn,
    useCallback: As,
    useContext: Jl,
    useEffect: rc,
    useImperativeHandle: Es,
    useInsertionEffect: Ss,
    useLayoutEffect: ps,
    useMemo: Ts,
    useReducer: fc,
    useRef: hs,
    useState: function() {
      return fc(Jt);
    },
    useDebugValue: dc,
    useDeferredValue: function(l, t) {
      var e = xl();
      return dl === null ? mc(e, l, t) : _s(
        e,
        dl.memoizedState,
        l,
        t
      );
    },
    useTransition: function() {
      var l = fc(Jt)[0], t = xl().memoizedState;
      return [
        typeof l == "boolean" ? l : ou(l),
        t
      ];
    },
    useSyncExternalStore: ls,
    useId: Us,
    useHostTransitionStatus: vc,
    useFormState: vs,
    useActionState: vs,
    useOptimistic: function(l, t) {
      var e = xl();
      return dl !== null ? is(e, dl, l, t) : (e.baseState = l, [l, e.queue.dispatch]);
    },
    useMemoCache: ic,
    useCacheRefresh: xs
  };
  Bs.useEffectEvent = bs;
  function bc(l, t, e, a) {
    t = l.memoizedState, e = e(a, t), e = e == null ? t : H({}, t, e), l.memoizedState = e, l.lanes === 0 && (l.updateQueue.baseState = e);
  }
  var Sc = {
    enqueueSetState: function(l, t, e) {
      l = l._reactInternals;
      var a = gt(), u = ye(a);
      u.payload = t, e != null && (u.callback = e), t = ve(l, u, a), t !== null && (ut(t, l, a), nu(t, l, a));
    },
    enqueueReplaceState: function(l, t, e) {
      l = l._reactInternals;
      var a = gt(), u = ye(a);
      u.tag = 1, u.payload = t, e != null && (u.callback = e), t = ve(l, u, a), t !== null && (ut(t, l, a), nu(t, l, a));
    },
    enqueueForceUpdate: function(l, t) {
      l = l._reactInternals;
      var e = gt(), a = ye(e);
      a.tag = 2, t != null && (a.callback = t), t = ve(l, a, e), t !== null && (ut(t, l, e), nu(t, l, e));
    }
  };
  function qs(l, t, e, a, u, n, i) {
    return l = l.stateNode, typeof l.shouldComponentUpdate == "function" ? l.shouldComponentUpdate(a, n, i) : t.prototype && t.prototype.isPureReactComponent ? !Fa(e, a) || !Fa(u, n) : !0;
  }
  function Ys(l, t, e, a) {
    l = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(e, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(e, a), t.state !== l && Sc.enqueueReplaceState(t, t.state, null);
  }
  function ke(l, t) {
    var e = t;
    if ("ref" in t) {
      e = {};
      for (var a in t)
        a !== "ref" && (e[a] = t[a]);
    }
    if (l = l.defaultProps) {
      e === t && (e = H({}, e));
      for (var u in l)
        e[u] === void 0 && (e[u] = l[u]);
    }
    return e;
  }
  function Gs(l) {
    Wu(l);
  }
  function js(l) {
    console.error(l);
  }
  function Xs(l) {
    Wu(l);
  }
  function Sn(l, t) {
    try {
      var e = l.onUncaughtError;
      e(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Qs(l, t, e) {
    try {
      var a = l.onCaughtError;
      a(e.value, {
        componentStack: e.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function pc(l, t, e) {
    return e = ye(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      Sn(l, t);
    }, e;
  }
  function Zs(l) {
    return l = ye(l), l.tag = 3, l;
  }
  function Vs(l, t, e, a) {
    var u = e.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      l.payload = function() {
        return u(n);
      }, l.callback = function() {
        Qs(t, e, a);
      };
    }
    var i = e.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (l.callback = function() {
      Qs(t, e, a), typeof u != "function" && (ze === null ? ze = /* @__PURE__ */ new Set([this]) : ze.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Hy(l, t, e, a, u) {
    if (e.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = e.alternate, t !== null && va(
        t,
        e,
        u,
        !0
      ), e = mt.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
            return _t === null ? Cn() : e.alternate === null && Ml === 0 && (Ml = 3), e.flags &= -257, e.flags |= 65536, e.lanes = u, a === nn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? e.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Kc(l, a, u)), !1;
          case 22:
            return e.flags |= 65536, a === nn ? e.flags |= 16384 : (t = e.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, e.updateQueue = t) : (e = t.retryQueue, e === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : e.add(a)), Kc(l, a, u)), !1;
        }
        throw Error(o(435, e.tag));
      }
      return Kc(l, a, u), Cn(), !1;
    }
    if (al)
      return t = mt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== ji && (l = Error(o(422), { cause: a }), lu(zt(l, e)))) : (a !== ji && (t = Error(o(423), {
        cause: a
      }), lu(
        zt(t, e)
      )), l = l.current.alternate, l.flags |= 65536, u &= -u, l.lanes |= u, a = zt(a, e), u = pc(
        l.stateNode,
        a,
        u
      ), $i(l, u), Ml !== 4 && (Ml = 2)), !1;
    var n = Error(o(520), { cause: a });
    if (n = zt(n, e), Su === null ? Su = [n] : Su.push(n), Ml !== 4 && (Ml = 2), t === null) return !0;
    a = zt(a, e), e = t;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, l = u & -u, e.lanes |= l, l = pc(e.stateNode, a, l), $i(e, l), !1;
        case 1:
          if (t = e.type, n = e.stateNode, (e.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || n !== null && typeof n.componentDidCatch == "function" && (ze === null || !ze.has(n))))
            return e.flags |= 65536, u &= -u, e.lanes |= u, u = Zs(u), Vs(
              u,
              l,
              e,
              a
            ), $i(e, u), !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var zc = Error(o(461)), Hl = !1;
  function kl(l, t, e, a) {
    t.child = l === null ? Jo(t, null, e, a) : we(
      t,
      l.child,
      e,
      a
    );
  }
  function Ls(l, t, e, a, u) {
    e = e.render;
    var n = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return Ze(t), a = ec(
      l,
      t,
      e,
      i,
      n,
      u
    ), c = ac(), l !== null && !Hl ? (uc(l, t, u), kt(l, t, u)) : (al && c && Yi(t), t.flags |= 1, kl(l, t, a, u), t.child);
  }
  function Ks(l, t, e, a, u) {
    if (l === null) {
      var n = e.type;
      return typeof n == "function" && !Hi(n) && n.defaultProps === void 0 && e.compare === null ? (t.tag = 15, t.type = n, ws(
        l,
        t,
        n,
        a,
        u
      )) : (l = Pu(
        e.type,
        null,
        a,
        t,
        t.mode,
        u
      ), l.ref = t.ref, l.return = t, t.child = l);
    }
    if (n = l.child, !Uc(l, u)) {
      var i = n.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Fa, e(i, a) && l.ref === t.ref)
        return kt(l, t, u);
    }
    return t.flags |= 1, l = Zt(n, a), l.ref = t.ref, l.return = t, t.child = l;
  }
  function ws(l, t, e, a, u) {
    if (l !== null) {
      var n = l.memoizedProps;
      if (Fa(n, a) && l.ref === t.ref)
        if (Hl = !1, t.pendingProps = a = n, Uc(l, u))
          (l.flags & 131072) !== 0 && (Hl = !0);
        else
          return t.lanes = l.lanes, kt(l, t, u);
    }
    return Ec(
      l,
      t,
      e,
      a,
      u
    );
  }
  function Js(l, t, e, a) {
    var u = a.children, n = l !== null ? l.memoizedState : null;
    if (l === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (n = n !== null ? n.baseLanes | e : e, l !== null) {
          for (a = t.child = l.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~n;
        } else a = 0, t.child = null;
        return ks(
          l,
          t,
          n,
          e,
          a
        );
      }
      if ((e & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, l !== null && an(
          t,
          n !== null ? n.cachePool : null
        ), n !== null ? $o(t, n) : Ii(), Fo(t);
      else
        return a = t.lanes = 536870912, ks(
          l,
          t,
          n !== null ? n.baseLanes | e : e,
          e,
          a
        );
    } else
      n !== null ? (an(t, n.cachePool), $o(t, n), ge(), t.memoizedState = null) : (l !== null && an(t, null), Ii(), ge());
    return kl(l, t, u, e), t.child;
  }
  function du(l, t) {
    return l !== null && l.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function ks(l, t, e, a, u) {
    var n = wi();
    return n = n === null ? null : { parent: Rl._currentValue, pool: n }, t.memoizedState = {
      baseLanes: e,
      cachePool: n
    }, l !== null && an(t, null), Ii(), Fo(t), l !== null && va(l, t, a, !0), t.childLanes = u, null;
  }
  function pn(l, t) {
    return t = En(
      { mode: t.mode, children: t.children },
      l.mode
    ), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function Ws(l, t, e) {
    return we(t, l.child, null, e), l = pn(t, t.pendingProps), l.flags |= 2, yt(t), t.memoizedState = null, l;
  }
  function By(l, t, e) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, l === null) {
      if (al) {
        if (a.mode === "hidden")
          return l = pn(t, a), t.lanes = 536870912, du(null, l);
        if (lc(t), (l = bl) ? (l = cd(
          l,
          Tt
        ), l = l !== null && l.data === "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: oe !== null ? { id: Ht, overflow: Bt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Ro(l), e.return = t, t.child = e, wl = t, bl = null)) : l = null, l === null) throw re(t);
        return t.lanes = 536870912, null;
      }
      return pn(t, a);
    }
    var n = l.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if (lc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Ws(
            l,
            t,
            e
          );
        else if (t.memoizedState !== null)
          t.child = l.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (Hl || va(l, t, e, !1), u = (e & l.childLanes) !== 0, Hl || u) {
        if (a = hl, a !== null && (i = Gf(a, e), i !== 0 && i !== n.retryLane))
          throw n.retryLane = i, Ge(l, i), ut(a, l, i), zc;
        Cn(), t = Ws(
          l,
          t,
          e
        );
      } else
        l = n.treeContext, bl = Ot(i.nextSibling), wl = t, al = !0, se = null, Tt = !1, l !== null && Bo(t, l), t = pn(t, a), t.flags |= 4096;
      return t;
    }
    return l = Zt(l.child, {
      mode: a.mode,
      children: a.children
    }), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function zn(l, t) {
    var e = t.ref;
    if (e === null)
      l !== null && l.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(o(284));
      (l === null || l.ref !== e) && (t.flags |= 4194816);
    }
  }
  function Ec(l, t, e, a, u) {
    return Ze(t), e = ec(
      l,
      t,
      e,
      a,
      void 0,
      u
    ), a = ac(), l !== null && !Hl ? (uc(l, t, u), kt(l, t, u)) : (al && a && Yi(t), t.flags |= 1, kl(l, t, e, u), t.child);
  }
  function $s(l, t, e, a, u, n) {
    return Ze(t), t.updateQueue = null, e = Po(
      t,
      a,
      e,
      u
    ), Io(l), a = ac(), l !== null && !Hl ? (uc(l, t, n), kt(l, t, n)) : (al && a && Yi(t), t.flags |= 1, kl(l, t, e, n), t.child);
  }
  function Fs(l, t, e, a, u) {
    if (Ze(t), t.stateNode === null) {
      var n = ra, i = e.contextType;
      typeof i == "object" && i !== null && (n = Jl(i)), n = new e(a, n), t.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null, n.updater = Sc, t.stateNode = n, n._reactInternals = t, n = t.stateNode, n.props = a, n.state = t.memoizedState, n.refs = {}, ki(t), i = e.contextType, n.context = typeof i == "object" && i !== null ? Jl(i) : ra, n.state = t.memoizedState, i = e.getDerivedStateFromProps, typeof i == "function" && (bc(
        t,
        e,
        i,
        a
      ), n.state = t.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (i = n.state, typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(), i !== n.state && Sc.enqueueReplaceState(n, n.state, null), cu(t, a, n, u), iu(), n.state = t.memoizedState), typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (l === null) {
      n = t.stateNode;
      var c = t.memoizedProps, s = ke(e, c);
      n.props = s;
      var h = n.context, E = e.contextType;
      i = ra, typeof E == "object" && E !== null && (i = Jl(E));
      var _ = e.getDerivedStateFromProps;
      E = typeof _ == "function" || typeof n.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, E || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (c || h !== i) && Ys(
        t,
        n,
        a,
        i
      ), me = !1;
      var b = t.memoizedState;
      n.state = b, cu(t, a, n, u), iu(), h = t.memoizedState, c || b !== h || me ? (typeof _ == "function" && (bc(
        t,
        e,
        _,
        a
      ), h = t.memoizedState), (s = me || qs(
        t,
        e,
        s,
        a,
        b,
        h,
        i
      )) ? (E || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (typeof n.componentWillMount == "function" && n.componentWillMount(), typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount()), typeof n.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = h), n.props = a, n.state = h, n.context = i, a = s) : (typeof n.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      n = t.stateNode, Wi(l, t), i = t.memoizedProps, E = ke(e, i), n.props = E, _ = t.pendingProps, b = n.context, h = e.contextType, s = ra, typeof h == "object" && h !== null && (s = Jl(h)), c = e.getDerivedStateFromProps, (h = typeof c == "function" || typeof n.getSnapshotBeforeUpdate == "function") || typeof n.UNSAFE_componentWillReceiveProps != "function" && typeof n.componentWillReceiveProps != "function" || (i !== _ || b !== s) && Ys(
        t,
        n,
        a,
        s
      ), me = !1, b = t.memoizedState, n.state = b, cu(t, a, n, u), iu();
      var p = t.memoizedState;
      i !== _ || b !== p || me || l !== null && l.dependencies !== null && tn(l.dependencies) ? (typeof c == "function" && (bc(
        t,
        e,
        c,
        a
      ), p = t.memoizedState), (E = me || qs(
        t,
        e,
        E,
        a,
        b,
        p,
        s
      ) || l !== null && l.dependencies !== null && tn(l.dependencies)) ? (h || typeof n.UNSAFE_componentWillUpdate != "function" && typeof n.componentWillUpdate != "function" || (typeof n.componentWillUpdate == "function" && n.componentWillUpdate(a, p, s), typeof n.UNSAFE_componentWillUpdate == "function" && n.UNSAFE_componentWillUpdate(
        a,
        p,
        s
      )), typeof n.componentDidUpdate == "function" && (t.flags |= 4), typeof n.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && b === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && b === l.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = p), n.props = a, n.state = p, n.context = s, a = E) : (typeof n.componentDidUpdate != "function" || i === l.memoizedProps && b === l.memoizedState || (t.flags |= 4), typeof n.getSnapshotBeforeUpdate != "function" || i === l.memoizedProps && b === l.memoizedState || (t.flags |= 1024), a = !1);
    }
    return n = a, zn(l, t), a = (t.flags & 128) !== 0, n || a ? (n = t.stateNode, e = a && typeof e.getDerivedStateFromError != "function" ? null : n.render(), t.flags |= 1, l !== null && a ? (t.child = we(
      t,
      l.child,
      null,
      u
    ), t.child = we(
      t,
      null,
      e,
      u
    )) : kl(l, t, e, u), t.memoizedState = n.state, l = t.child) : l = kt(
      l,
      t,
      u
    ), l;
  }
  function Is(l, t, e, a) {
    return Xe(), t.flags |= 256, kl(l, t, e, a), t.child;
  }
  var Ac = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Tc(l) {
    return { baseLanes: l, cachePool: Qo() };
  }
  function _c(l, t, e) {
    return l = l !== null ? l.childLanes & ~e : 0, t && (l |= ht), l;
  }
  function Ps(l, t, e) {
    var a = t.pendingProps, u = !1, n = (t.flags & 128) !== 0, i;
    if ((i = n) || (i = l !== null && l.memoizedState === null ? !1 : (Ul.current & 2) !== 0), i && (u = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, l === null) {
      if (al) {
        if (u ? he(t) : ge(), (l = bl) ? (l = cd(
          l,
          Tt
        ), l = l !== null && l.data !== "&" ? l : null, l !== null && (t.memoizedState = {
          dehydrated: l,
          treeContext: oe !== null ? { id: Ht, overflow: Bt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Ro(l), e.return = t, t.child = e, wl = t, bl = null)) : l = null, l === null) throw re(t);
        return ff(l) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var c = a.children;
      return a = a.fallback, u ? (ge(), u = t.mode, c = En(
        { mode: "hidden", children: c },
        u
      ), a = je(
        a,
        u,
        e,
        null
      ), c.return = t, a.return = t, c.sibling = a, t.child = c, a = t.child, a.memoizedState = Tc(e), a.childLanes = _c(
        l,
        i,
        e
      ), t.memoizedState = Ac, du(null, a)) : (he(t), Oc(t, c));
    }
    var s = l.memoizedState;
    if (s !== null && (c = s.dehydrated, c !== null)) {
      if (n)
        t.flags & 256 ? (he(t), t.flags &= -257, t = Mc(
          l,
          t,
          e
        )) : t.memoizedState !== null ? (ge(), t.child = l.child, t.flags |= 128, t = null) : (ge(), c = a.fallback, u = t.mode, a = En(
          { mode: "visible", children: a.children },
          u
        ), c = je(
          c,
          u,
          e,
          null
        ), c.flags |= 2, a.return = t, c.return = t, a.sibling = c, t.child = a, we(
          t,
          l.child,
          null,
          e
        ), a = t.child, a.memoizedState = Tc(e), a.childLanes = _c(
          l,
          i,
          e
        ), t.memoizedState = Ac, t = du(null, a));
      else if (he(t), ff(c)) {
        if (i = c.nextSibling && c.nextSibling.dataset, i) var h = i.dgst;
        i = h, a = Error(o(419)), a.stack = "", a.digest = i, lu({ value: a, source: null, stack: null }), t = Mc(
          l,
          t,
          e
        );
      } else if (Hl || va(l, t, e, !1), i = (e & l.childLanes) !== 0, Hl || i) {
        if (i = hl, i !== null && (a = Gf(i, e), a !== 0 && a !== s.retryLane))
          throw s.retryLane = a, Ge(l, a), ut(i, l, a), zc;
        cf(c) || Cn(), t = Mc(
          l,
          t,
          e
        );
      } else
        cf(c) ? (t.flags |= 192, t.child = l.child, t = null) : (l = s.treeContext, bl = Ot(
          c.nextSibling
        ), wl = t, al = !0, se = null, Tt = !1, l !== null && Bo(t, l), t = Oc(
          t,
          a.children
        ), t.flags |= 4096);
      return t;
    }
    return u ? (ge(), c = a.fallback, u = t.mode, s = l.child, h = s.sibling, a = Zt(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 65011712, h !== null ? c = Zt(
      h,
      c
    ) : (c = je(
      c,
      u,
      e,
      null
    ), c.flags |= 2), c.return = t, a.return = t, a.sibling = c, t.child = a, du(null, a), a = t.child, c = l.child.memoizedState, c === null ? c = Tc(e) : (u = c.cachePool, u !== null ? (s = Rl._currentValue, u = u.parent !== s ? { parent: s, pool: s } : u) : u = Qo(), c = {
      baseLanes: c.baseLanes | e,
      cachePool: u
    }), a.memoizedState = c, a.childLanes = _c(
      l,
      i,
      e
    ), t.memoizedState = Ac, du(l.child, a)) : (he(t), e = l.child, l = e.sibling, e = Zt(e, {
      mode: "visible",
      children: a.children
    }), e.return = t, e.sibling = null, l !== null && (i = t.deletions, i === null ? (t.deletions = [l], t.flags |= 16) : i.push(l)), t.child = e, t.memoizedState = null, e);
  }
  function Oc(l, t) {
    return t = En(
      { mode: "visible", children: t },
      l.mode
    ), t.return = l, l.child = t;
  }
  function En(l, t) {
    return l = dt(22, l, null, t), l.lanes = 0, l;
  }
  function Mc(l, t, e) {
    return we(t, l.child, null, e), l = Oc(
      t,
      t.pendingProps.children
    ), l.flags |= 2, t.memoizedState = null, l;
  }
  function lr(l, t, e) {
    l.lanes |= t;
    var a = l.alternate;
    a !== null && (a.lanes |= t), Zi(l.return, t, e);
  }
  function Dc(l, t, e, a, u, n) {
    var i = l.memoizedState;
    i === null ? l.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: e,
      tailMode: u,
      treeForkCount: n
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = e, i.tailMode = u, i.treeForkCount = n);
  }
  function tr(l, t, e) {
    var a = t.pendingProps, u = a.revealOrder, n = a.tail;
    a = a.children;
    var i = Ul.current, c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, x(Ul, i), kl(l, t, a, e), a = al ? Pa : 0, !c && l !== null && (l.flags & 128) !== 0)
      l: for (l = t.child; l !== null; ) {
        if (l.tag === 13)
          l.memoizedState !== null && lr(l, e, t);
        else if (l.tag === 19)
          lr(l, e, t);
        else if (l.child !== null) {
          l.child.return = l, l = l.child;
          continue;
        }
        if (l === t) break l;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t)
            break l;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    switch (u) {
      case "forwards":
        for (e = t.child, u = null; e !== null; )
          l = e.alternate, l !== null && sn(l) === null && (u = e), e = e.sibling;
        e = u, e === null ? (u = t.child, t.child = null) : (u = e.sibling, e.sibling = null), Dc(
          t,
          !1,
          u,
          e,
          n,
          a
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (e = null, u = t.child, t.child = null; u !== null; ) {
          if (l = u.alternate, l !== null && sn(l) === null) {
            t.child = u;
            break;
          }
          l = u.sibling, u.sibling = e, e = u, u = l;
        }
        Dc(
          t,
          !0,
          e,
          null,
          n,
          a
        );
        break;
      case "together":
        Dc(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function kt(l, t, e) {
    if (l !== null && (t.dependencies = l.dependencies), pe |= t.lanes, (e & t.childLanes) === 0)
      if (l !== null) {
        if (va(
          l,
          t,
          e,
          !1
        ), (e & t.childLanes) === 0)
          return null;
      } else return null;
    if (l !== null && t.child !== l.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (l = t.child, e = Zt(l, l.pendingProps), t.child = e, e.return = t; l.sibling !== null; )
        l = l.sibling, e = e.sibling = Zt(l, l.pendingProps), e.return = t;
      e.sibling = null;
    }
    return t.child;
  }
  function Uc(l, t) {
    return (l.lanes & t) !== 0 ? !0 : (l = l.dependencies, !!(l !== null && tn(l)));
  }
  function qy(l, t, e) {
    switch (t.tag) {
      case 3:
        Ql(t, t.stateNode.containerInfo), de(t, Rl, l.memoizedState.cache), Xe();
        break;
      case 27:
      case 5:
        Nt(t);
        break;
      case 4:
        Ql(t, t.stateNode.containerInfo);
        break;
      case 10:
        de(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, lc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null)
          return a.dehydrated !== null ? (he(t), t.flags |= 128, null) : (e & t.child.childLanes) !== 0 ? Ps(l, t, e) : (he(t), l = kt(
            l,
            t,
            e
          ), l !== null ? l.sibling : null);
        he(t);
        break;
      case 19:
        var u = (l.flags & 128) !== 0;
        if (a = (e & t.childLanes) !== 0, a || (va(
          l,
          t,
          e,
          !1
        ), a = (e & t.childLanes) !== 0), u) {
          if (a)
            return tr(
              l,
              t,
              e
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), x(Ul, Ul.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Js(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        de(t, Rl, l.memoizedState.cache);
    }
    return kt(l, t, e);
  }
  function er(l, t, e) {
    if (l !== null)
      if (l.memoizedProps !== t.pendingProps)
        Hl = !0;
      else {
        if (!Uc(l, e) && (t.flags & 128) === 0)
          return Hl = !1, qy(
            l,
            t,
            e
          );
        Hl = (l.flags & 131072) !== 0;
      }
    else
      Hl = !1, al && (t.flags & 1048576) !== 0 && Ho(t, Pa, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        l: {
          var a = t.pendingProps;
          if (l = Le(t.elementType), t.type = l, typeof l == "function")
            Hi(l) ? (a = ke(l, a), t.tag = 1, t = Fs(
              null,
              t,
              l,
              a,
              e
            )) : (t.tag = 0, t = Ec(
              null,
              t,
              l,
              a,
              e
            ));
          else {
            if (l != null) {
              var u = l.$$typeof;
              if (u === ql) {
                t.tag = 11, t = Ls(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              } else if (u === W) {
                t.tag = 14, t = Ks(
                  null,
                  t,
                  l,
                  a,
                  e
                );
                break l;
              }
            }
            throw t = ct(l) || l, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return Ec(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 1:
        return a = t.type, u = ke(
          a,
          t.pendingProps
        ), Fs(
          l,
          t,
          a,
          u,
          e
        );
      case 3:
        l: {
          if (Ql(
            t,
            t.stateNode.containerInfo
          ), l === null) throw Error(o(387));
          a = t.pendingProps;
          var n = t.memoizedState;
          u = n.element, Wi(l, t), cu(t, a, null, e);
          var i = t.memoizedState;
          if (a = i.cache, de(t, Rl, a), a !== n.cache && Vi(
            t,
            [Rl],
            e,
            !0
          ), iu(), a = i.element, n.isDehydrated)
            if (n = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = n, t.memoizedState = n, t.flags & 256) {
              t = Is(
                l,
                t,
                a,
                e
              );
              break l;
            } else if (a !== u) {
              u = zt(
                Error(o(424)),
                t
              ), lu(u), t = Is(
                l,
                t,
                a,
                e
              );
              break l;
            } else
              for (l = t.stateNode.containerInfo, l.nodeType === 9 ? l = l.body : l = l.nodeName === "HTML" ? l.ownerDocument.body : l, bl = Ot(l.firstChild), wl = t, al = !0, se = null, Tt = !0, e = Jo(
                t,
                null,
                a,
                e
              ), t.child = e; e; )
                e.flags = e.flags & -3 | 4096, e = e.sibling;
          else {
            if (Xe(), a === u) {
              t = kt(
                l,
                t,
                e
              );
              break l;
            }
            kl(l, t, a, e);
          }
          t = t.child;
        }
        return t;
      case 26:
        return zn(l, t), l === null ? (e = md(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = e : al || (e = t.type, l = t.pendingProps, a = Gn(
          F.current
        ).createElement(e), a[Kl] = t, a[Il] = l, Wl(a, e, l), Zl(a), t.stateNode = a) : t.memoizedState = md(
          t.type,
          l.memoizedProps,
          t.pendingProps,
          l.memoizedState
        ), null;
      case 27:
        return Nt(t), l === null && al && (a = t.stateNode = sd(
          t.type,
          t.pendingProps,
          F.current
        ), wl = t, Tt = !0, u = bl, _e(t.type) ? (of = u, bl = Ot(a.firstChild)) : bl = u), kl(
          l,
          t,
          t.pendingProps.children,
          e
        ), zn(l, t), l === null && (t.flags |= 4194304), t.child;
      case 5:
        return l === null && al && ((u = a = bl) && (a = d0(
          a,
          t.type,
          t.pendingProps,
          Tt
        ), a !== null ? (t.stateNode = a, wl = t, bl = Ot(a.firstChild), Tt = !1, u = !0) : u = !1), u || re(t)), Nt(t), u = t.type, n = t.pendingProps, i = l !== null ? l.memoizedProps : null, a = n.children, af(u, n) ? a = null : i !== null && af(u, i) && (t.flags |= 32), t.memoizedState !== null && (u = ec(
          l,
          t,
          My,
          null,
          null,
          e
        ), Mu._currentValue = u), zn(l, t), kl(l, t, a, e), t.child;
      case 6:
        return l === null && al && ((l = e = bl) && (e = m0(
          e,
          t.pendingProps,
          Tt
        ), e !== null ? (t.stateNode = e, wl = t, bl = null, l = !0) : l = !1), l || re(t)), null;
      case 13:
        return Ps(l, t, e);
      case 4:
        return Ql(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, l === null ? t.child = we(
          t,
          null,
          a,
          e
        ) : kl(l, t, a, e), t.child;
      case 11:
        return Ls(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 7:
        return kl(
          l,
          t,
          t.pendingProps,
          e
        ), t.child;
      case 8:
        return kl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 12:
        return kl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 10:
        return a = t.pendingProps, de(t, t.type, a.value), kl(l, t, a.children, e), t.child;
      case 9:
        return u = t.type._context, a = t.pendingProps.children, Ze(t), u = Jl(u), a = a(u), t.flags |= 1, kl(l, t, a, e), t.child;
      case 14:
        return Ks(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 15:
        return ws(
          l,
          t,
          t.type,
          t.pendingProps,
          e
        );
      case 19:
        return tr(l, t, e);
      case 31:
        return By(l, t, e);
      case 22:
        return Js(
          l,
          t,
          e,
          t.pendingProps
        );
      case 24:
        return Ze(t), a = Jl(Rl), l === null ? (u = wi(), u === null && (u = hl, n = Li(), u.pooledCache = n, n.refCount++, n !== null && (u.pooledCacheLanes |= e), u = n), t.memoizedState = { parent: a, cache: u }, ki(t), de(t, Rl, u)) : ((l.lanes & e) !== 0 && (Wi(l, t), cu(t, null, null, e), iu()), u = l.memoizedState, n = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), de(t, Rl, a)) : (a = n.cache, de(t, Rl, a), a !== u.cache && Vi(
          t,
          [Rl],
          e,
          !0
        ))), kl(
          l,
          t,
          t.pendingProps.children,
          e
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function Wt(l) {
    l.flags |= 4;
  }
  function xc(l, t, e, a, u) {
    if ((t = (l.mode & 32) !== 0) && (t = !1), t) {
      if (l.flags |= 16777216, (u & 335544128) === u)
        if (l.stateNode.complete) l.flags |= 8192;
        else if (Ur()) l.flags |= 8192;
        else
          throw Ke = nn, Ji;
    } else l.flags &= -16777217;
  }
  function ar(l, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      l.flags &= -16777217;
    else if (l.flags |= 16777216, !bd(t))
      if (Ur()) l.flags |= 8192;
      else
        throw Ke = nn, Ji;
  }
  function An(l, t) {
    t !== null && (l.flags |= 4), l.flags & 16384 && (t = l.tag !== 22 ? Bf() : 536870912, l.lanes |= t, Ma |= t);
  }
  function mu(l, t) {
    if (!al)
      switch (l.tailMode) {
        case "hidden":
          t = l.tail;
          for (var e = null; t !== null; )
            t.alternate !== null && (e = t), t = t.sibling;
          e === null ? l.tail = null : e.sibling = null;
          break;
        case "collapsed":
          e = l.tail;
          for (var a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t || l.tail === null ? l.tail = null : l.tail.sibling = null : a.sibling = null;
      }
  }
  function Sl(l) {
    var t = l.alternate !== null && l.alternate.child === l.child, e = 0, a = 0;
    if (t)
      for (var u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags & 65011712, a |= u.flags & 65011712, u.return = l, u = u.sibling;
    else
      for (u = l.child; u !== null; )
        e |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = l, u = u.sibling;
    return l.subtreeFlags |= a, l.childLanes = e, t;
  }
  function Yy(l, t, e) {
    var a = t.pendingProps;
    switch (Gi(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Sl(t), null;
      case 1:
        return Sl(t), null;
      case 3:
        return e = t.stateNode, a = null, l !== null && (a = l.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Kt(Rl), gl(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (l === null || l.child === null) && (ya(t) ? Wt(t) : l === null || l.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Xi())), Sl(t), null;
      case 26:
        var u = t.type, n = t.memoizedState;
        return l === null ? (Wt(t), n !== null ? (Sl(t), ar(t, n)) : (Sl(t), xc(
          t,
          u,
          null,
          a,
          e
        ))) : n ? n !== l.memoizedState ? (Wt(t), Sl(t), ar(t, n)) : (Sl(t), t.flags &= -16777217) : (l = l.memoizedProps, l !== a && Wt(t), Sl(t), xc(
          t,
          u,
          l,
          a,
          e
        )), null;
      case 27:
        if (ue(t), e = F.current, u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && Wt(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Sl(t), null;
          }
          l = N.current, ya(t) ? qo(t) : (l = sd(u, a, e), t.stateNode = l, Wt(t));
        }
        return Sl(t), null;
      case 5:
        if (ue(t), u = t.type, l !== null && t.stateNode != null)
          l.memoizedProps !== a && Wt(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Sl(t), null;
          }
          if (n = N.current, ya(t))
            qo(t);
          else {
            var i = Gn(
              F.current
            );
            switch (n) {
              case 1:
                n = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                n = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    n = i.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(
                      n.firstChild
                    );
                    break;
                  case "select":
                    n = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? n.multiple = !0 : a.size && (n.size = a.size);
                    break;
                  default:
                    n = typeof a.is == "string" ? i.createElement(u, { is: a.is }) : i.createElement(u);
                }
            }
            n[Kl] = t, n[Il] = a;
            l: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break l;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break l;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = n;
            l: switch (Wl(n, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break l;
              case "img":
                a = !0;
                break l;
              default:
                a = !1;
            }
            a && Wt(t);
          }
        }
        return Sl(t), xc(
          t,
          t.type,
          l === null ? null : l.memoizedProps,
          t.pendingProps,
          e
        ), null;
      case 6:
        if (l && t.stateNode != null)
          l.memoizedProps !== a && Wt(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (l = F.current, ya(t)) {
            if (l = t.stateNode, e = t.memoizedProps, a = null, u = wl, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            l[Kl] = t, l = !!(l.nodeValue === e || a !== null && a.suppressHydrationWarning === !0 || Pr(l.nodeValue, e)), l || re(t, !0);
          } else
            l = Gn(l).createTextNode(
              a
            ), l[Kl] = t, t.stateNode = l;
        }
        return Sl(t), null;
      case 31:
        if (e = t.memoizedState, l === null || l.memoizedState !== null) {
          if (a = ya(t), e !== null) {
            if (l === null) {
              if (!a) throw Error(o(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(557));
              l[Kl] = t;
            } else
              Xe(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), l = !1;
          } else
            e = Xi(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = e), l = !0;
          if (!l)
            return t.flags & 256 ? (yt(t), t) : (yt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Sl(t), null;
      case 13:
        if (a = t.memoizedState, l === null || l.memoizedState !== null && l.memoizedState.dehydrated !== null) {
          if (u = ya(t), a !== null && a.dehydrated !== null) {
            if (l === null) {
              if (!u) throw Error(o(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(o(317));
              u[Kl] = t;
            } else
              Xe(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Sl(t), u = !1;
          } else
            u = Xi(), l !== null && l.memoizedState !== null && (l.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (yt(t), t) : (yt(t), null);
        }
        return yt(t), (t.flags & 128) !== 0 ? (t.lanes = e, t) : (e = a !== null, l = l !== null && l.memoizedState !== null, e && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== u && (a.flags |= 2048)), e !== l && e && (t.child.flags |= 8192), An(t, t.updateQueue), Sl(t), null);
      case 4:
        return gl(), l === null && Ic(t.stateNode.containerInfo), Sl(t), null;
      case 10:
        return Kt(t.type), Sl(t), null;
      case 19:
        if (T(Ul), a = t.memoizedState, a === null) return Sl(t), null;
        if (u = (t.flags & 128) !== 0, n = a.rendering, n === null)
          if (u) mu(a, !1);
          else {
            if (Ml !== 0 || l !== null && (l.flags & 128) !== 0)
              for (l = t.child; l !== null; ) {
                if (n = sn(l), n !== null) {
                  for (t.flags |= 128, mu(a, !1), l = n.updateQueue, t.updateQueue = l, An(t, l), t.subtreeFlags = 0, l = e, e = t.child; e !== null; )
                    Co(e, l), e = e.sibling;
                  return x(
                    Ul,
                    Ul.current & 1 | 2
                  ), al && Vt(t, a.treeForkCount), t.child;
                }
                l = l.sibling;
              }
            a.tail !== null && ft() > Dn && (t.flags |= 128, u = !0, mu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (l = sn(n), l !== null) {
              if (t.flags |= 128, u = !0, l = l.updateQueue, t.updateQueue = l, An(t, l), mu(a, !0), a.tail === null && a.tailMode === "hidden" && !n.alternate && !al)
                return Sl(t), null;
            } else
              2 * ft() - a.renderingStartTime > Dn && e !== 536870912 && (t.flags |= 128, u = !0, mu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (n.sibling = t.child, t.child = n) : (l = a.last, l !== null ? l.sibling = n : t.child = n, a.last = n);
        }
        return a.tail !== null ? (l = a.tail, a.rendering = l, a.tail = l.sibling, a.renderingStartTime = ft(), l.sibling = null, e = Ul.current, x(
          Ul,
          u ? e & 1 | 2 : e & 1
        ), al && Vt(t, a.treeForkCount), l) : (Sl(t), null);
      case 22:
      case 23:
        return yt(t), Pi(), a = t.memoizedState !== null, l !== null ? l.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (e & 536870912) !== 0 && (t.flags & 128) === 0 && (Sl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Sl(t), e = t.updateQueue, e !== null && An(t, e.retryQueue), e = null, l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== e && (t.flags |= 2048), l !== null && T(Ve), null;
      case 24:
        return e = null, l !== null && (e = l.memoizedState.cache), t.memoizedState.cache !== e && (t.flags |= 2048), Kt(Rl), Sl(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, t.tag));
  }
  function Gy(l, t) {
    switch (Gi(t), t.tag) {
      case 1:
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 3:
        return Kt(Rl), gl(), l = t.flags, (l & 65536) !== 0 && (l & 128) === 0 ? (t.flags = l & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ue(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (yt(t), t.alternate === null)
            throw Error(o(340));
          Xe();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 13:
        if (yt(t), l = t.memoizedState, l !== null && l.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          Xe();
        }
        return l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 19:
        return T(Ul), null;
      case 4:
        return gl(), null;
      case 10:
        return Kt(t.type), null;
      case 22:
      case 23:
        return yt(t), Pi(), l !== null && T(Ve), l = t.flags, l & 65536 ? (t.flags = l & -65537 | 128, t) : null;
      case 24:
        return Kt(Rl), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ur(l, t) {
    switch (Gi(t), t.tag) {
      case 3:
        Kt(Rl), gl();
        break;
      case 26:
      case 27:
      case 5:
        ue(t);
        break;
      case 4:
        gl();
        break;
      case 31:
        t.memoizedState !== null && yt(t);
        break;
      case 13:
        yt(t);
        break;
      case 19:
        T(Ul);
        break;
      case 10:
        Kt(t.type);
        break;
      case 22:
      case 23:
        yt(t), Pi(), l !== null && T(Ve);
        break;
      case 24:
        Kt(Rl);
    }
  }
  function yu(l, t) {
    try {
      var e = t.updateQueue, a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        e = u;
        do {
          if ((e.tag & l) === l) {
            a = void 0;
            var n = e.create, i = e.inst;
            a = n(), i.destroy = a;
          }
          e = e.next;
        } while (e !== u);
      }
    } catch (c) {
      rl(t, t.return, c);
    }
  }
  function be(l, t, e) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & l) === l) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, u = t;
              var s = e, h = c;
              try {
                h();
              } catch (E) {
                rl(
                  u,
                  s,
                  E
                );
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (E) {
      rl(t, t.return, E);
    }
  }
  function nr(l) {
    var t = l.updateQueue;
    if (t !== null) {
      var e = l.stateNode;
      try {
        Wo(t, e);
      } catch (a) {
        rl(l, l.return, a);
      }
    }
  }
  function ir(l, t, e) {
    e.props = ke(
      l.type,
      l.memoizedProps
    ), e.state = l.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (a) {
      rl(l, t, a);
    }
  }
  function vu(l, t) {
    try {
      var e = l.ref;
      if (e !== null) {
        switch (l.tag) {
          case 26:
          case 27:
          case 5:
            var a = l.stateNode;
            break;
          case 30:
            a = l.stateNode;
            break;
          default:
            a = l.stateNode;
        }
        typeof e == "function" ? l.refCleanup = e(a) : e.current = a;
      }
    } catch (u) {
      rl(l, t, u);
    }
  }
  function qt(l, t) {
    var e = l.ref, a = l.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          rl(l, t, u);
        } finally {
          l.refCleanup = null, l = l.alternate, l != null && (l.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (u) {
          rl(l, t, u);
        }
      else e.current = null;
  }
  function cr(l) {
    var t = l.type, e = l.memoizedProps, a = l.stateNode;
    try {
      l: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break l;
        case "img":
          e.src ? a.src = e.src : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (u) {
      rl(l, l.return, u);
    }
  }
  function Cc(l, t, e) {
    try {
      var a = l.stateNode;
      i0(a, l.type, e, t), a[Il] = t;
    } catch (u) {
      rl(l, l.return, u);
    }
  }
  function fr(l) {
    return l.tag === 5 || l.tag === 3 || l.tag === 26 || l.tag === 27 && _e(l.type) || l.tag === 4;
  }
  function Rc(l) {
    l: for (; ; ) {
      for (; l.sibling === null; ) {
        if (l.return === null || fr(l.return)) return null;
        l = l.return;
      }
      for (l.sibling.return = l.return, l = l.sibling; l.tag !== 5 && l.tag !== 6 && l.tag !== 18; ) {
        if (l.tag === 27 && _e(l.type) || l.flags & 2 || l.child === null || l.tag === 4) continue l;
        l.child.return = l, l = l.child;
      }
      if (!(l.flags & 2)) return l.stateNode;
    }
  }
  function Nc(l, t, e) {
    var a = l.tag;
    if (a === 5 || a === 6)
      l = l.stateNode, t ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(l, t) : (t = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, t.appendChild(l), e = e._reactRootContainer, e != null || t.onclick !== null || (t.onclick = Xt));
    else if (a !== 4 && (a === 27 && _e(l.type) && (e = l.stateNode, t = null), l = l.child, l !== null))
      for (Nc(l, t, e), l = l.sibling; l !== null; )
        Nc(l, t, e), l = l.sibling;
  }
  function Tn(l, t, e) {
    var a = l.tag;
    if (a === 5 || a === 6)
      l = l.stateNode, t ? e.insertBefore(l, t) : e.appendChild(l);
    else if (a !== 4 && (a === 27 && _e(l.type) && (e = l.stateNode), l = l.child, l !== null))
      for (Tn(l, t, e), l = l.sibling; l !== null; )
        Tn(l, t, e), l = l.sibling;
  }
  function or(l) {
    var t = l.stateNode, e = l.memoizedProps;
    try {
      for (var a = l.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Wl(t, a, e), t[Kl] = l, t[Il] = e;
    } catch (n) {
      rl(l, l.return, n);
    }
  }
  var $t = !1, Bl = !1, Hc = !1, sr = typeof WeakSet == "function" ? WeakSet : Set, Vl = null;
  function jy(l, t) {
    if (l = l.containerInfo, tf = Kn, l = Eo(l), Mi(l)) {
      if ("selectionStart" in l)
        var e = {
          start: l.selectionStart,
          end: l.selectionEnd
        };
      else
        l: {
          e = (e = l.ownerDocument) && e.defaultView || window;
          var a = e.getSelection && e.getSelection();
          if (a && a.rangeCount !== 0) {
            e = a.anchorNode;
            var u = a.anchorOffset, n = a.focusNode;
            a = a.focusOffset;
            try {
              e.nodeType, n.nodeType;
            } catch {
              e = null;
              break l;
            }
            var i = 0, c = -1, s = -1, h = 0, E = 0, _ = l, b = null;
            t: for (; ; ) {
              for (var p; _ !== e || u !== 0 && _.nodeType !== 3 || (c = i + u), _ !== n || a !== 0 && _.nodeType !== 3 || (s = i + a), _.nodeType === 3 && (i += _.nodeValue.length), (p = _.firstChild) !== null; )
                b = _, _ = p;
              for (; ; ) {
                if (_ === l) break t;
                if (b === e && ++h === u && (c = i), b === n && ++E === a && (s = i), (p = _.nextSibling) !== null) break;
                _ = b, b = _.parentNode;
              }
              _ = p;
            }
            e = c === -1 || s === -1 ? null : { start: c, end: s };
          } else e = null;
        }
      e = e || { start: 0, end: 0 };
    } else e = null;
    for (ef = { focusedElem: l, selectionRange: e }, Kn = !1, Vl = t; Vl !== null; )
      if (t = Vl, l = t.child, (t.subtreeFlags & 1028) !== 0 && l !== null)
        l.return = t, Vl = l;
      else
        for (; Vl !== null; ) {
          switch (t = Vl, n = t.alternate, l = t.flags, t.tag) {
            case 0:
              if ((l & 4) !== 0 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null))
                for (e = 0; e < l.length; e++)
                  u = l[e], u.ref.impl = u.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((l & 1024) !== 0 && n !== null) {
                l = void 0, e = t, u = n.memoizedProps, n = n.memoizedState, a = e.stateNode;
                try {
                  var q = ke(
                    e.type,
                    u
                  );
                  l = a.getSnapshotBeforeUpdate(
                    q,
                    n
                  ), a.__reactInternalSnapshotBeforeUpdate = l;
                } catch (V) {
                  rl(
                    e,
                    e.return,
                    V
                  );
                }
              }
              break;
            case 3:
              if ((l & 1024) !== 0) {
                if (l = t.stateNode.containerInfo, e = l.nodeType, e === 9)
                  nf(l);
                else if (e === 1)
                  switch (l.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      nf(l);
                      break;
                    default:
                      l.textContent = "";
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
              if ((l & 1024) !== 0) throw Error(o(163));
          }
          if (l = t.sibling, l !== null) {
            l.return = t.return, Vl = l;
            break;
          }
          Vl = t.return;
        }
  }
  function rr(l, t, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        It(l, e), a & 4 && yu(5, e);
        break;
      case 1:
        if (It(l, e), a & 4)
          if (l = e.stateNode, t === null)
            try {
              l.componentDidMount();
            } catch (i) {
              rl(e, e.return, i);
            }
          else {
            var u = ke(
              e.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              l.componentDidUpdate(
                u,
                t,
                l.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              rl(
                e,
                e.return,
                i
              );
            }
          }
        a & 64 && nr(e), a & 512 && vu(e, e.return);
        break;
      case 3:
        if (It(l, e), a & 64 && (l = e.updateQueue, l !== null)) {
          if (t = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                t = e.child.stateNode;
                break;
              case 1:
                t = e.child.stateNode;
            }
          try {
            Wo(l, t);
          } catch (i) {
            rl(e, e.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && or(e);
      case 26:
      case 5:
        It(l, e), t === null && a & 4 && cr(e), a & 512 && vu(e, e.return);
        break;
      case 12:
        It(l, e);
        break;
      case 31:
        It(l, e), a & 4 && yr(l, e);
        break;
      case 13:
        It(l, e), a & 4 && vr(l, e), a & 64 && (l = e.memoizedState, l !== null && (l = l.dehydrated, l !== null && (e = ky.bind(
          null,
          e
        ), y0(l, e))));
        break;
      case 22:
        if (a = e.memoizedState !== null || $t, !a) {
          t = t !== null && t.memoizedState !== null || Bl, u = $t;
          var n = Bl;
          $t = a, (Bl = t) && !n ? Pt(
            l,
            e,
            (e.subtreeFlags & 8772) !== 0
          ) : It(l, e), $t = u, Bl = n;
        }
        break;
      case 30:
        break;
      default:
        It(l, e);
    }
  }
  function dr(l) {
    var t = l.alternate;
    t !== null && (l.alternate = null, dr(t)), l.child = null, l.deletions = null, l.sibling = null, l.tag === 5 && (t = l.stateNode, t !== null && si(t)), l.stateNode = null, l.return = null, l.dependencies = null, l.memoizedProps = null, l.memoizedState = null, l.pendingProps = null, l.stateNode = null, l.updateQueue = null;
  }
  var zl = null, lt = !1;
  function Ft(l, t, e) {
    for (e = e.child; e !== null; )
      mr(l, t, e), e = e.sibling;
  }
  function mr(l, t, e) {
    if (ot && typeof ot.onCommitFiberUnmount == "function")
      try {
        ot.onCommitFiberUnmount(ja, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        Bl || qt(e, t), Ft(
          l,
          t,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        Bl || qt(e, t);
        var a = zl, u = lt;
        _e(e.type) && (zl = e.stateNode, lt = !1), Ft(
          l,
          t,
          e
        ), Tu(e.stateNode), zl = a, lt = u;
        break;
      case 5:
        Bl || qt(e, t);
      case 6:
        if (a = zl, u = lt, zl = null, Ft(
          l,
          t,
          e
        ), zl = a, lt = u, zl !== null)
          if (lt)
            try {
              (zl.nodeType === 9 ? zl.body : zl.nodeName === "HTML" ? zl.ownerDocument.body : zl).removeChild(e.stateNode);
            } catch (n) {
              rl(
                e,
                t,
                n
              );
            }
          else
            try {
              zl.removeChild(e.stateNode);
            } catch (n) {
              rl(
                e,
                t,
                n
              );
            }
        break;
      case 18:
        zl !== null && (lt ? (l = zl, nd(
          l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l,
          e.stateNode
        ), Ba(l)) : nd(zl, e.stateNode));
        break;
      case 4:
        a = zl, u = lt, zl = e.stateNode.containerInfo, lt = !0, Ft(
          l,
          t,
          e
        ), zl = a, lt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        be(2, e, t), Bl || be(4, e, t), Ft(
          l,
          t,
          e
        );
        break;
      case 1:
        Bl || (qt(e, t), a = e.stateNode, typeof a.componentWillUnmount == "function" && ir(
          e,
          t,
          a
        )), Ft(
          l,
          t,
          e
        );
        break;
      case 21:
        Ft(
          l,
          t,
          e
        );
        break;
      case 22:
        Bl = (a = Bl) || e.memoizedState !== null, Ft(
          l,
          t,
          e
        ), Bl = a;
        break;
      default:
        Ft(
          l,
          t,
          e
        );
    }
  }
  function yr(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null))) {
      l = l.dehydrated;
      try {
        Ba(l);
      } catch (e) {
        rl(t, t.return, e);
      }
    }
  }
  function vr(l, t) {
    if (t.memoizedState === null && (l = t.alternate, l !== null && (l = l.memoizedState, l !== null && (l = l.dehydrated, l !== null))))
      try {
        Ba(l);
      } catch (e) {
        rl(t, t.return, e);
      }
  }
  function Xy(l) {
    switch (l.tag) {
      case 31:
      case 13:
      case 19:
        var t = l.stateNode;
        return t === null && (t = l.stateNode = new sr()), t;
      case 22:
        return l = l.stateNode, t = l._retryCache, t === null && (t = l._retryCache = new sr()), t;
      default:
        throw Error(o(435, l.tag));
    }
  }
  function _n(l, t) {
    var e = Xy(l);
    t.forEach(function(a) {
      if (!e.has(a)) {
        e.add(a);
        var u = Wy.bind(null, l, a);
        a.then(u, u);
      }
    });
  }
  function tt(l, t) {
    var e = t.deletions;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var u = e[a], n = l, i = t, c = i;
        l: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (_e(c.type)) {
                zl = c.stateNode, lt = !1;
                break l;
              }
              break;
            case 5:
              zl = c.stateNode, lt = !1;
              break l;
            case 3:
            case 4:
              zl = c.stateNode.containerInfo, lt = !0;
              break l;
          }
          c = c.return;
        }
        if (zl === null) throw Error(o(160));
        mr(n, i, u), zl = null, lt = !1, n = u.alternate, n !== null && (n.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        hr(t, l), t = t.sibling;
  }
  var Ut = null;
  function hr(l, t) {
    var e = l.alternate, a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        tt(t, l), et(l), a & 4 && (be(3, l, l.return), yu(3, l), be(5, l, l.return));
        break;
      case 1:
        tt(t, l), et(l), a & 512 && (Bl || e === null || qt(e, e.return)), a & 64 && $t && (l = l.updateQueue, l !== null && (a = l.callbacks, a !== null && (e = l.shared.hiddenCallbacks, l.shared.hiddenCallbacks = e === null ? a : e.concat(a))));
        break;
      case 26:
        var u = Ut;
        if (tt(t, l), et(l), a & 512 && (Bl || e === null || qt(e, e.return)), a & 4) {
          var n = e !== null ? e.memoizedState : null;
          if (a = l.memoizedState, e === null)
            if (a === null)
              if (l.stateNode === null) {
                l: {
                  a = l.type, e = l.memoizedProps, u = u.ownerDocument || u;
                  t: switch (a) {
                    case "title":
                      n = u.getElementsByTagName("title")[0], (!n || n[Za] || n[Kl] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(a), u.head.insertBefore(
                        n,
                        u.querySelector("head > title")
                      )), Wl(n, a, e), n[Kl] = l, Zl(n), a = n;
                      break l;
                    case "link":
                      var i = hd(
                        "link",
                        "href",
                        u
                      ).get(a + (e.href || ""));
                      if (i) {
                        for (var c = 0; c < i.length; c++)
                          if (n = i[c], n.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && n.getAttribute("rel") === (e.rel == null ? null : e.rel) && n.getAttribute("title") === (e.title == null ? null : e.title) && n.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                            i.splice(c, 1);
                            break t;
                          }
                      }
                      n = u.createElement(a), Wl(n, a, e), u.head.appendChild(n);
                      break;
                    case "meta":
                      if (i = hd(
                        "meta",
                        "content",
                        u
                      ).get(a + (e.content || ""))) {
                        for (c = 0; c < i.length; c++)
                          if (n = i[c], n.getAttribute("content") === (e.content == null ? null : "" + e.content) && n.getAttribute("name") === (e.name == null ? null : e.name) && n.getAttribute("property") === (e.property == null ? null : e.property) && n.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && n.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                            i.splice(c, 1);
                            break t;
                          }
                      }
                      n = u.createElement(a), Wl(n, a, e), u.head.appendChild(n);
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  n[Kl] = l, Zl(n), a = n;
                }
                l.stateNode = a;
              } else
                gd(
                  u,
                  l.type,
                  l.stateNode
                );
            else
              l.stateNode = vd(
                u,
                a,
                l.memoizedProps
              );
          else
            n !== a ? (n === null ? e.stateNode !== null && (e = e.stateNode, e.parentNode.removeChild(e)) : n.count--, a === null ? gd(
              u,
              l.type,
              l.stateNode
            ) : vd(
              u,
              a,
              l.memoizedProps
            )) : a === null && l.stateNode !== null && Cc(
              l,
              l.memoizedProps,
              e.memoizedProps
            );
        }
        break;
      case 27:
        tt(t, l), et(l), a & 512 && (Bl || e === null || qt(e, e.return)), e !== null && a & 4 && Cc(
          l,
          l.memoizedProps,
          e.memoizedProps
        );
        break;
      case 5:
        if (tt(t, l), et(l), a & 512 && (Bl || e === null || qt(e, e.return)), l.flags & 32) {
          u = l.stateNode;
          try {
            ua(u, "");
          } catch (q) {
            rl(l, l.return, q);
          }
        }
        a & 4 && l.stateNode != null && (u = l.memoizedProps, Cc(
          l,
          u,
          e !== null ? e.memoizedProps : u
        )), a & 1024 && (Hc = !0);
        break;
      case 6:
        if (tt(t, l), et(l), a & 4) {
          if (l.stateNode === null)
            throw Error(o(162));
          a = l.memoizedProps, e = l.stateNode;
          try {
            e.nodeValue = a;
          } catch (q) {
            rl(l, l.return, q);
          }
        }
        break;
      case 3:
        if (Qn = null, u = Ut, Ut = jn(t.containerInfo), tt(t, l), Ut = u, et(l), a & 4 && e !== null && e.memoizedState.isDehydrated)
          try {
            Ba(t.containerInfo);
          } catch (q) {
            rl(l, l.return, q);
          }
        Hc && (Hc = !1, gr(l));
        break;
      case 4:
        a = Ut, Ut = jn(
          l.stateNode.containerInfo
        ), tt(t, l), et(l), Ut = a;
        break;
      case 12:
        tt(t, l), et(l);
        break;
      case 31:
        tt(t, l), et(l), a & 4 && (a = l.updateQueue, a !== null && (l.updateQueue = null, _n(l, a)));
        break;
      case 13:
        tt(t, l), et(l), l.child.flags & 8192 && l.memoizedState !== null != (e !== null && e.memoizedState !== null) && (Mn = ft()), a & 4 && (a = l.updateQueue, a !== null && (l.updateQueue = null, _n(l, a)));
        break;
      case 22:
        u = l.memoizedState !== null;
        var s = e !== null && e.memoizedState !== null, h = $t, E = Bl;
        if ($t = h || u, Bl = E || s, tt(t, l), Bl = E, $t = h, et(l), a & 8192)
          l: for (t = l.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, u && (e === null || s || $t || Bl || We(l)), e = null, t = l; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (e === null) {
                s = e = t;
                try {
                  if (n = s.stateNode, u)
                    i = n.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
                  else {
                    c = s.stateNode;
                    var _ = s.memoizedProps.style, b = _ != null && _.hasOwnProperty("display") ? _.display : null;
                    c.style.display = b == null || typeof b == "boolean" ? "" : ("" + b).trim();
                  }
                } catch (q) {
                  rl(s, s.return, q);
                }
              }
            } else if (t.tag === 6) {
              if (e === null) {
                s = t;
                try {
                  s.stateNode.nodeValue = u ? "" : s.memoizedProps;
                } catch (q) {
                  rl(s, s.return, q);
                }
              }
            } else if (t.tag === 18) {
              if (e === null) {
                s = t;
                try {
                  var p = s.stateNode;
                  u ? id(p, !0) : id(s.stateNode, !1);
                } catch (q) {
                  rl(s, s.return, q);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === l) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === l) break l;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === l) break l;
              e === t && (e = null), t = t.return;
            }
            e === t && (e = null), t.sibling.return = t.return, t = t.sibling;
          }
        a & 4 && (a = l.updateQueue, a !== null && (e = a.retryQueue, e !== null && (a.retryQueue = null, _n(l, e))));
        break;
      case 19:
        tt(t, l), et(l), a & 4 && (a = l.updateQueue, a !== null && (l.updateQueue = null, _n(l, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        tt(t, l), et(l);
    }
  }
  function et(l) {
    var t = l.flags;
    if (t & 2) {
      try {
        for (var e, a = l.return; a !== null; ) {
          if (fr(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        if (e == null) throw Error(o(160));
        switch (e.tag) {
          case 27:
            var u = e.stateNode, n = Rc(l);
            Tn(l, n, u);
            break;
          case 5:
            var i = e.stateNode;
            e.flags & 32 && (ua(i, ""), e.flags &= -33);
            var c = Rc(l);
            Tn(l, c, i);
            break;
          case 3:
          case 4:
            var s = e.stateNode.containerInfo, h = Rc(l);
            Nc(
              l,
              h,
              s
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (E) {
        rl(l, l.return, E);
      }
      l.flags &= -3;
    }
    t & 4096 && (l.flags &= -4097);
  }
  function gr(l) {
    if (l.subtreeFlags & 1024)
      for (l = l.child; l !== null; ) {
        var t = l;
        gr(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), l = l.sibling;
      }
  }
  function It(l, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        rr(l, t.alternate, t), t = t.sibling;
  }
  function We(l) {
    for (l = l.child; l !== null; ) {
      var t = l;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          be(4, t, t.return), We(t);
          break;
        case 1:
          qt(t, t.return);
          var e = t.stateNode;
          typeof e.componentWillUnmount == "function" && ir(
            t,
            t.return,
            e
          ), We(t);
          break;
        case 27:
          Tu(t.stateNode);
        case 26:
        case 5:
          qt(t, t.return), We(t);
          break;
        case 22:
          t.memoizedState === null && We(t);
          break;
        case 30:
          We(t);
          break;
        default:
          We(t);
      }
      l = l.sibling;
    }
  }
  function Pt(l, t, e) {
    for (e = e && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var a = t.alternate, u = l, n = t, i = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Pt(
            u,
            n,
            e
          ), yu(4, n);
          break;
        case 1:
          if (Pt(
            u,
            n,
            e
          ), a = n, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (h) {
              rl(a, a.return, h);
            }
          if (a = n, u = a.updateQueue, u !== null) {
            var c = a.stateNode;
            try {
              var s = u.shared.hiddenCallbacks;
              if (s !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < s.length; u++)
                  ko(s[u], c);
            } catch (h) {
              rl(a, a.return, h);
            }
          }
          e && i & 64 && nr(n), vu(n, n.return);
          break;
        case 27:
          or(n);
        case 26:
        case 5:
          Pt(
            u,
            n,
            e
          ), e && a === null && i & 4 && cr(n), vu(n, n.return);
          break;
        case 12:
          Pt(
            u,
            n,
            e
          );
          break;
        case 31:
          Pt(
            u,
            n,
            e
          ), e && i & 4 && yr(u, n);
          break;
        case 13:
          Pt(
            u,
            n,
            e
          ), e && i & 4 && vr(u, n);
          break;
        case 22:
          n.memoizedState === null && Pt(
            u,
            n,
            e
          ), vu(n, n.return);
          break;
        case 30:
          break;
        default:
          Pt(
            u,
            n,
            e
          );
      }
      t = t.sibling;
    }
  }
  function Bc(l, t) {
    var e = null;
    l !== null && l.memoizedState !== null && l.memoizedState.cachePool !== null && (e = l.memoizedState.cachePool.pool), l = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), l !== e && (l != null && l.refCount++, e != null && tu(e));
  }
  function qc(l, t) {
    l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && tu(l));
  }
  function xt(l, t, e, a) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        br(
          l,
          t,
          e,
          a
        ), t = t.sibling;
  }
  function br(l, t, e, a) {
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        xt(
          l,
          t,
          e,
          a
        ), u & 2048 && yu(9, t);
        break;
      case 1:
        xt(
          l,
          t,
          e,
          a
        );
        break;
      case 3:
        xt(
          l,
          t,
          e,
          a
        ), u & 2048 && (l = null, t.alternate !== null && (l = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== l && (t.refCount++, l != null && tu(l)));
        break;
      case 12:
        if (u & 2048) {
          xt(
            l,
            t,
            e,
            a
          ), l = t.stateNode;
          try {
            var n = t.memoizedProps, i = n.id, c = n.onPostCommit;
            typeof c == "function" && c(
              i,
              t.alternate === null ? "mount" : "update",
              l.passiveEffectDuration,
              -0
            );
          } catch (s) {
            rl(t, t.return, s);
          }
        } else
          xt(
            l,
            t,
            e,
            a
          );
        break;
      case 31:
        xt(
          l,
          t,
          e,
          a
        );
        break;
      case 13:
        xt(
          l,
          t,
          e,
          a
        );
        break;
      case 23:
        break;
      case 22:
        n = t.stateNode, i = t.alternate, t.memoizedState !== null ? n._visibility & 2 ? xt(
          l,
          t,
          e,
          a
        ) : hu(l, t) : n._visibility & 2 ? xt(
          l,
          t,
          e,
          a
        ) : (n._visibility |= 2, Ta(
          l,
          t,
          e,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), u & 2048 && Bc(i, t);
        break;
      case 24:
        xt(
          l,
          t,
          e,
          a
        ), u & 2048 && qc(t.alternate, t);
        break;
      default:
        xt(
          l,
          t,
          e,
          a
        );
    }
  }
  function Ta(l, t, e, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var n = l, i = t, c = e, s = a, h = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ta(
            n,
            i,
            c,
            s,
            u
          ), yu(8, i);
          break;
        case 23:
          break;
        case 22:
          var E = i.stateNode;
          i.memoizedState !== null ? E._visibility & 2 ? Ta(
            n,
            i,
            c,
            s,
            u
          ) : hu(
            n,
            i
          ) : (E._visibility |= 2, Ta(
            n,
            i,
            c,
            s,
            u
          )), u && h & 2048 && Bc(
            i.alternate,
            i
          );
          break;
        case 24:
          Ta(
            n,
            i,
            c,
            s,
            u
          ), u && h & 2048 && qc(i.alternate, i);
          break;
        default:
          Ta(
            n,
            i,
            c,
            s,
            u
          );
      }
      t = t.sibling;
    }
  }
  function hu(l, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var e = l, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            hu(e, a), u & 2048 && Bc(
              a.alternate,
              a
            );
            break;
          case 24:
            hu(e, a), u & 2048 && qc(a.alternate, a);
            break;
          default:
            hu(e, a);
        }
        t = t.sibling;
      }
  }
  var gu = 8192;
  function _a(l, t, e) {
    if (l.subtreeFlags & gu)
      for (l = l.child; l !== null; )
        Sr(
          l,
          t,
          e
        ), l = l.sibling;
  }
  function Sr(l, t, e) {
    switch (l.tag) {
      case 26:
        _a(
          l,
          t,
          e
        ), l.flags & gu && l.memoizedState !== null && O0(
          e,
          Ut,
          l.memoizedState,
          l.memoizedProps
        );
        break;
      case 5:
        _a(
          l,
          t,
          e
        );
        break;
      case 3:
      case 4:
        var a = Ut;
        Ut = jn(l.stateNode.containerInfo), _a(
          l,
          t,
          e
        ), Ut = a;
        break;
      case 22:
        l.memoizedState === null && (a = l.alternate, a !== null && a.memoizedState !== null ? (a = gu, gu = 16777216, _a(
          l,
          t,
          e
        ), gu = a) : _a(
          l,
          t,
          e
        ));
        break;
      default:
        _a(
          l,
          t,
          e
        );
    }
  }
  function pr(l) {
    var t = l.alternate;
    if (t !== null && (l = t.child, l !== null)) {
      t.child = null;
      do
        t = l.sibling, l.sibling = null, l = t;
      while (l !== null);
    }
  }
  function bu(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Vl = a, Er(
            a,
            l
          );
        }
      pr(l);
    }
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; )
        zr(l), l = l.sibling;
  }
  function zr(l) {
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        bu(l), l.flags & 2048 && be(9, l, l.return);
        break;
      case 3:
        bu(l);
        break;
      case 12:
        bu(l);
        break;
      case 22:
        var t = l.stateNode;
        l.memoizedState !== null && t._visibility & 2 && (l.return === null || l.return.tag !== 13) ? (t._visibility &= -3, On(l)) : bu(l);
        break;
      default:
        bu(l);
    }
  }
  function On(l) {
    var t = l.deletions;
    if ((l.flags & 16) !== 0) {
      if (t !== null)
        for (var e = 0; e < t.length; e++) {
          var a = t[e];
          Vl = a, Er(
            a,
            l
          );
        }
      pr(l);
    }
    for (l = l.child; l !== null; ) {
      switch (t = l, t.tag) {
        case 0:
        case 11:
        case 15:
          be(8, t, t.return), On(t);
          break;
        case 22:
          e = t.stateNode, e._visibility & 2 && (e._visibility &= -3, On(t));
          break;
        default:
          On(t);
      }
      l = l.sibling;
    }
  }
  function Er(l, t) {
    for (; Vl !== null; ) {
      var e = Vl;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          be(8, e, t);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          tu(e.memoizedState.cache);
      }
      if (a = e.child, a !== null) a.return = e, Vl = a;
      else
        l: for (e = l; Vl !== null; ) {
          a = Vl;
          var u = a.sibling, n = a.return;
          if (dr(a), a === e) {
            Vl = null;
            break l;
          }
          if (u !== null) {
            u.return = n, Vl = u;
            break l;
          }
          Vl = n;
        }
    }
  }
  var Qy = {
    getCacheForType: function(l) {
      var t = Jl(Rl), e = t.data.get(l);
      return e === void 0 && (e = l(), t.data.set(l, e)), e;
    },
    cacheSignal: function() {
      return Jl(Rl).controller.signal;
    }
  }, Zy = typeof WeakMap == "function" ? WeakMap : Map, cl = 0, hl = null, P = null, tl = 0, sl = 0, vt = null, Se = !1, Oa = !1, Yc = !1, le = 0, Ml = 0, pe = 0, $e = 0, Gc = 0, ht = 0, Ma = 0, Su = null, at = null, jc = !1, Mn = 0, Ar = 0, Dn = 1 / 0, Un = null, ze = null, Gl = 0, Ee = null, Da = null, te = 0, Xc = 0, Qc = null, Tr = null, pu = 0, Zc = null;
  function gt() {
    return (cl & 2) !== 0 && tl !== 0 ? tl & -tl : z.T !== null ? kc() : jf();
  }
  function _r() {
    if (ht === 0)
      if ((tl & 536870912) === 0 || al) {
        var l = qu;
        qu <<= 1, (qu & 3932160) === 0 && (qu = 262144), ht = l;
      } else ht = 536870912;
    return l = mt.current, l !== null && (l.flags |= 32), ht;
  }
  function ut(l, t, e) {
    (l === hl && (sl === 2 || sl === 9) || l.cancelPendingCommit !== null) && (Ua(l, 0), Ae(
      l,
      tl,
      ht,
      !1
    )), Qa(l, e), ((cl & 2) === 0 || l !== hl) && (l === hl && ((cl & 2) === 0 && ($e |= e), Ml === 4 && Ae(
      l,
      tl,
      ht,
      !1
    )), Yt(l));
  }
  function Or(l, t, e) {
    if ((cl & 6) !== 0) throw Error(o(327));
    var a = !e && (t & 127) === 0 && (t & l.expiredLanes) === 0 || Xa(l, t), u = a ? Ky(l, t) : Lc(l, t, !0), n = a;
    do {
      if (u === 0) {
        Oa && !a && Ae(l, t, 0, !1);
        break;
      } else {
        if (e = l.current.alternate, n && !Vy(e)) {
          u = Lc(l, t, !1), n = !1;
          continue;
        }
        if (u === 2) {
          if (n = t, l.errorRecoveryDisabledLanes & n)
            var i = 0;
          else
            i = l.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            l: {
              var c = l;
              u = Su;
              var s = c.current.memoizedState.isDehydrated;
              if (s && (Ua(c, i).flags |= 256), i = Lc(
                c,
                i,
                !1
              ), i !== 2) {
                if (Yc && !s) {
                  c.errorRecoveryDisabledLanes |= n, $e |= n, u = 4;
                  break l;
                }
                n = at, at = u, n !== null && (at === null ? at = n : at.push.apply(
                  at,
                  n
                ));
              }
              u = i;
            }
            if (n = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Ua(l, 0), Ae(l, t, 0, !0);
          break;
        }
        l: {
          switch (a = l, n = u, n) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ae(
                a,
                t,
                ht,
                !Se
              );
              break l;
            case 2:
              at = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (u = Mn + 300 - ft(), 10 < u)) {
            if (Ae(
              a,
              t,
              ht,
              !Se
            ), Gu(a, 0, !0) !== 0) break l;
            te = t, a.timeoutHandle = ad(
              Mr.bind(
                null,
                a,
                e,
                at,
                Un,
                jc,
                t,
                ht,
                $e,
                Ma,
                Se,
                n,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break l;
          }
          Mr(
            a,
            e,
            at,
            Un,
            jc,
            t,
            ht,
            $e,
            Ma,
            Se,
            n,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Yt(l);
  }
  function Mr(l, t, e, a, u, n, i, c, s, h, E, _, b, p) {
    if (l.timeoutHandle = -1, _ = t.subtreeFlags, _ & 8192 || (_ & 16785408) === 16785408) {
      _ = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Xt
      }, Sr(
        t,
        n,
        _
      );
      var q = (n & 62914560) === n ? Mn - ft() : (n & 4194048) === n ? Ar - ft() : 0;
      if (q = M0(
        _,
        q
      ), q !== null) {
        te = n, l.cancelPendingCommit = q(
          Br.bind(
            null,
            l,
            t,
            n,
            e,
            a,
            u,
            i,
            c,
            s,
            E,
            _,
            null,
            b,
            p
          )
        ), Ae(l, n, i, !h);
        return;
      }
    }
    Br(
      l,
      t,
      n,
      e,
      a,
      u,
      i,
      c,
      s
    );
  }
  function Vy(l) {
    for (var t = l; ; ) {
      var e = t.tag;
      if ((e === 0 || e === 11 || e === 15) && t.flags & 16384 && (e = t.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var a = 0; a < e.length; a++) {
          var u = e[a], n = u.getSnapshot;
          u = u.value;
          try {
            if (!rt(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = t.child, t.subtreeFlags & 16384 && e !== null)
        e.return = t, t = e;
      else {
        if (t === l) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ae(l, t, e, a) {
    t &= ~Gc, t &= ~$e, l.suspendedLanes |= t, l.pingedLanes &= ~t, a && (l.warmLanes |= t), a = l.expirationTimes;
    for (var u = t; 0 < u; ) {
      var n = 31 - st(u), i = 1 << n;
      a[n] = -1, u &= ~i;
    }
    e !== 0 && qf(l, e, t);
  }
  function xn() {
    return (cl & 6) === 0 ? (zu(0), !1) : !0;
  }
  function Vc() {
    if (P !== null) {
      if (sl === 0)
        var l = P.return;
      else
        l = P, Lt = Qe = null, nc(l), Sa = null, au = 0, l = P;
      for (; l !== null; )
        ur(l.alternate, l), l = l.return;
      P = null;
    }
  }
  function Ua(l, t) {
    var e = l.timeoutHandle;
    e !== -1 && (l.timeoutHandle = -1, o0(e)), e = l.cancelPendingCommit, e !== null && (l.cancelPendingCommit = null, e()), te = 0, Vc(), hl = l, P = e = Zt(l.current, null), tl = t, sl = 0, vt = null, Se = !1, Oa = Xa(l, t), Yc = !1, Ma = ht = Gc = $e = pe = Ml = 0, at = Su = null, jc = !1, (t & 8) !== 0 && (t |= t & 32);
    var a = l.entangledLanes;
    if (a !== 0)
      for (l = l.entanglements, a &= t; 0 < a; ) {
        var u = 31 - st(a), n = 1 << u;
        t |= l[u], a &= ~n;
      }
    return le = t, $u(), e;
  }
  function Dr(l, t) {
    k = null, z.H = ru, t === ba || t === un ? (t = Lo(), sl = 3) : t === Ji ? (t = Lo(), sl = 4) : sl = t === zc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, vt = t, P === null && (Ml = 1, Sn(
      l,
      zt(t, l.current)
    ));
  }
  function Ur() {
    var l = mt.current;
    return l === null ? !0 : (tl & 4194048) === tl ? _t === null : (tl & 62914560) === tl || (tl & 536870912) !== 0 ? l === _t : !1;
  }
  function xr() {
    var l = z.H;
    return z.H = ru, l === null ? ru : l;
  }
  function Cr() {
    var l = z.A;
    return z.A = Qy, l;
  }
  function Cn() {
    Ml = 4, Se || (tl & 4194048) !== tl && mt.current !== null || (Oa = !0), (pe & 134217727) === 0 && ($e & 134217727) === 0 || hl === null || Ae(
      hl,
      tl,
      ht,
      !1
    );
  }
  function Lc(l, t, e) {
    var a = cl;
    cl |= 2;
    var u = xr(), n = Cr();
    (hl !== l || tl !== t) && (Un = null, Ua(l, t)), t = !1;
    var i = Ml;
    l: do
      try {
        if (sl !== 0 && P !== null) {
          var c = P, s = vt;
          switch (sl) {
            case 8:
              Vc(), i = 6;
              break l;
            case 3:
            case 2:
            case 9:
            case 6:
              mt.current === null && (t = !0);
              var h = sl;
              if (sl = 0, vt = null, xa(l, c, s, h), e && Oa) {
                i = 0;
                break l;
              }
              break;
            default:
              h = sl, sl = 0, vt = null, xa(l, c, s, h);
          }
        }
        Ly(), i = Ml;
        break;
      } catch (E) {
        Dr(l, E);
      }
    while (!0);
    return t && l.shellSuspendCounter++, Lt = Qe = null, cl = a, z.H = u, z.A = n, P === null && (hl = null, tl = 0, $u()), i;
  }
  function Ly() {
    for (; P !== null; ) Rr(P);
  }
  function Ky(l, t) {
    var e = cl;
    cl |= 2;
    var a = xr(), u = Cr();
    hl !== l || tl !== t ? (Un = null, Dn = ft() + 500, Ua(l, t)) : Oa = Xa(
      l,
      t
    );
    l: do
      try {
        if (sl !== 0 && P !== null) {
          t = P;
          var n = vt;
          t: switch (sl) {
            case 1:
              sl = 0, vt = null, xa(l, t, n, 1);
              break;
            case 2:
            case 9:
              if (Zo(n)) {
                sl = 0, vt = null, Nr(t);
                break;
              }
              t = function() {
                sl !== 2 && sl !== 9 || hl !== l || (sl = 7), Yt(l);
              }, n.then(t, t);
              break l;
            case 3:
              sl = 7;
              break l;
            case 4:
              sl = 5;
              break l;
            case 7:
              Zo(n) ? (sl = 0, vt = null, Nr(t)) : (sl = 0, vt = null, xa(l, t, n, 7));
              break;
            case 5:
              var i = null;
              switch (P.tag) {
                case 26:
                  i = P.memoizedState;
                case 5:
                case 27:
                  var c = P;
                  if (i ? bd(i) : c.stateNode.complete) {
                    sl = 0, vt = null;
                    var s = c.sibling;
                    if (s !== null) P = s;
                    else {
                      var h = c.return;
                      h !== null ? (P = h, Rn(h)) : P = null;
                    }
                    break t;
                  }
              }
              sl = 0, vt = null, xa(l, t, n, 5);
              break;
            case 6:
              sl = 0, vt = null, xa(l, t, n, 6);
              break;
            case 8:
              Vc(), Ml = 6;
              break l;
            default:
              throw Error(o(462));
          }
        }
        wy();
        break;
      } catch (E) {
        Dr(l, E);
      }
    while (!0);
    return Lt = Qe = null, z.H = a, z.A = u, cl = e, P !== null ? 0 : (hl = null, tl = 0, $u(), Ml);
  }
  function wy() {
    for (; P !== null && !vm(); )
      Rr(P);
  }
  function Rr(l) {
    var t = er(l.alternate, l, le);
    l.memoizedProps = l.pendingProps, t === null ? Rn(l) : P = t;
  }
  function Nr(l) {
    var t = l, e = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = $s(
          e,
          t,
          t.pendingProps,
          t.type,
          void 0,
          tl
        );
        break;
      case 11:
        t = $s(
          e,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          tl
        );
        break;
      case 5:
        nc(t);
      default:
        ur(e, t), t = P = Co(t, le), t = er(e, t, le);
    }
    l.memoizedProps = l.pendingProps, t === null ? Rn(l) : P = t;
  }
  function xa(l, t, e, a) {
    Lt = Qe = null, nc(t), Sa = null, au = 0;
    var u = t.return;
    try {
      if (Hy(
        l,
        u,
        t,
        e,
        tl
      )) {
        Ml = 1, Sn(
          l,
          zt(e, l.current)
        ), P = null;
        return;
      }
    } catch (n) {
      if (u !== null) throw P = u, n;
      Ml = 1, Sn(
        l,
        zt(e, l.current)
      ), P = null;
      return;
    }
    t.flags & 32768 ? (al || a === 1 ? l = !0 : Oa || (tl & 536870912) !== 0 ? l = !1 : (Se = l = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = mt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Hr(t, l)) : Rn(t);
  }
  function Rn(l) {
    var t = l;
    do {
      if ((t.flags & 32768) !== 0) {
        Hr(
          t,
          Se
        );
        return;
      }
      l = t.return;
      var e = Yy(
        t.alternate,
        t,
        le
      );
      if (e !== null) {
        P = e;
        return;
      }
      if (t = t.sibling, t !== null) {
        P = t;
        return;
      }
      P = t = l;
    } while (t !== null);
    Ml === 0 && (Ml = 5);
  }
  function Hr(l, t) {
    do {
      var e = Gy(l.alternate, l);
      if (e !== null) {
        e.flags &= 32767, P = e;
        return;
      }
      if (e = l.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !t && (l = l.sibling, l !== null)) {
        P = l;
        return;
      }
      P = l = e;
    } while (l !== null);
    Ml = 6, P = null;
  }
  function Br(l, t, e, a, u, n, i, c, s) {
    l.cancelPendingCommit = null;
    do
      Nn();
    while (Gl !== 0);
    if ((cl & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === l.current) throw Error(o(177));
      if (n = t.lanes | t.childLanes, n |= Ri, _m(
        l,
        e,
        n,
        i,
        c,
        s
      ), l === hl && (P = hl = null, tl = 0), Da = t, Ee = l, te = e, Xc = n, Qc = u, Tr = a, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (l.callbackNode = null, l.callbackPriority = 0, $y(Hu, function() {
        return Xr(), null;
      })) : (l.callbackNode = null, l.callbackPriority = 0), a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
        a = z.T, z.T = null, u = R.p, R.p = 2, i = cl, cl |= 4;
        try {
          jy(l, t, e);
        } finally {
          cl = i, R.p = u, z.T = a;
        }
      }
      Gl = 1, qr(), Yr(), Gr();
    }
  }
  function qr() {
    if (Gl === 1) {
      Gl = 0;
      var l = Ee, t = Da, e = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || e) {
        e = z.T, z.T = null;
        var a = R.p;
        R.p = 2;
        var u = cl;
        cl |= 4;
        try {
          hr(t, l);
          var n = ef, i = Eo(l.containerInfo), c = n.focusedElem, s = n.selectionRange;
          if (i !== c && c && c.ownerDocument && zo(
            c.ownerDocument.documentElement,
            c
          )) {
            if (s !== null && Mi(c)) {
              var h = s.start, E = s.end;
              if (E === void 0 && (E = h), "selectionStart" in c)
                c.selectionStart = h, c.selectionEnd = Math.min(
                  E,
                  c.value.length
                );
              else {
                var _ = c.ownerDocument || document, b = _ && _.defaultView || window;
                if (b.getSelection) {
                  var p = b.getSelection(), q = c.textContent.length, V = Math.min(s.start, q), yl = s.end === void 0 ? V : Math.min(s.end, q);
                  !p.extend && V > yl && (i = yl, yl = V, V = i);
                  var m = po(
                    c,
                    V
                  ), r = po(
                    c,
                    yl
                  );
                  if (m && r && (p.rangeCount !== 1 || p.anchorNode !== m.node || p.anchorOffset !== m.offset || p.focusNode !== r.node || p.focusOffset !== r.offset)) {
                    var v = _.createRange();
                    v.setStart(m.node, m.offset), p.removeAllRanges(), V > yl ? (p.addRange(v), p.extend(r.node, r.offset)) : (v.setEnd(r.node, r.offset), p.addRange(v));
                  }
                }
              }
            }
            for (_ = [], p = c; p = p.parentNode; )
              p.nodeType === 1 && _.push({
                element: p,
                left: p.scrollLeft,
                top: p.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < _.length; c++) {
              var A = _[c];
              A.element.scrollLeft = A.left, A.element.scrollTop = A.top;
            }
          }
          Kn = !!tf, ef = tf = null;
        } finally {
          cl = u, R.p = a, z.T = e;
        }
      }
      l.current = t, Gl = 2;
    }
  }
  function Yr() {
    if (Gl === 2) {
      Gl = 0;
      var l = Ee, t = Da, e = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || e) {
        e = z.T, z.T = null;
        var a = R.p;
        R.p = 2;
        var u = cl;
        cl |= 4;
        try {
          rr(l, t.alternate, t);
        } finally {
          cl = u, R.p = a, z.T = e;
        }
      }
      Gl = 3;
    }
  }
  function Gr() {
    if (Gl === 4 || Gl === 3) {
      Gl = 0, hm();
      var l = Ee, t = Da, e = te, a = Tr;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Gl = 5 : (Gl = 0, Da = Ee = null, jr(l, l.pendingLanes));
      var u = l.pendingLanes;
      if (u === 0 && (ze = null), fi(e), t = t.stateNode, ot && typeof ot.onCommitFiberRoot == "function")
        try {
          ot.onCommitFiberRoot(
            ja,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        t = z.T, u = R.p, R.p = 2, z.T = null;
        try {
          for (var n = l.onRecoverableError, i = 0; i < a.length; i++) {
            var c = a[i];
            n(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          z.T = t, R.p = u;
        }
      }
      (te & 3) !== 0 && Nn(), Yt(l), u = l.pendingLanes, (e & 261930) !== 0 && (u & 42) !== 0 ? l === Zc ? pu++ : (pu = 0, Zc = l) : pu = 0, zu(0);
    }
  }
  function jr(l, t) {
    (l.pooledCacheLanes &= t) === 0 && (t = l.pooledCache, t != null && (l.pooledCache = null, tu(t)));
  }
  function Nn() {
    return qr(), Yr(), Gr(), Xr();
  }
  function Xr() {
    if (Gl !== 5) return !1;
    var l = Ee, t = Xc;
    Xc = 0;
    var e = fi(te), a = z.T, u = R.p;
    try {
      R.p = 32 > e ? 32 : e, z.T = null, e = Qc, Qc = null;
      var n = Ee, i = te;
      if (Gl = 0, Da = Ee = null, te = 0, (cl & 6) !== 0) throw Error(o(331));
      var c = cl;
      if (cl |= 4, zr(n.current), br(
        n,
        n.current,
        i,
        e
      ), cl = c, zu(0, !1), ot && typeof ot.onPostCommitFiberRoot == "function")
        try {
          ot.onPostCommitFiberRoot(ja, n);
        } catch {
        }
      return !0;
    } finally {
      R.p = u, z.T = a, jr(l, t);
    }
  }
  function Qr(l, t, e) {
    t = zt(e, t), t = pc(l.stateNode, t, 2), l = ve(l, t, 2), l !== null && (Qa(l, 2), Yt(l));
  }
  function rl(l, t, e) {
    if (l.tag === 3)
      Qr(l, l, e);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Qr(
            t,
            l,
            e
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ze === null || !ze.has(a))) {
            l = zt(e, l), e = Zs(2), a = ve(t, e, 2), a !== null && (Vs(
              e,
              a,
              t,
              l
            ), Qa(a, 2), Yt(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Kc(l, t, e) {
    var a = l.pingCache;
    if (a === null) {
      a = l.pingCache = new Zy();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(e) || (Yc = !0, u.add(e), l = Jy.bind(null, l, t, e), t.then(l, l));
  }
  function Jy(l, t, e) {
    var a = l.pingCache;
    a !== null && a.delete(t), l.pingedLanes |= l.suspendedLanes & e, l.warmLanes &= ~e, hl === l && (tl & e) === e && (Ml === 4 || Ml === 3 && (tl & 62914560) === tl && 300 > ft() - Mn ? (cl & 2) === 0 && Ua(l, 0) : Gc |= e, Ma === tl && (Ma = 0)), Yt(l);
  }
  function Zr(l, t) {
    t === 0 && (t = Bf()), l = Ge(l, t), l !== null && (Qa(l, t), Yt(l));
  }
  function ky(l) {
    var t = l.memoizedState, e = 0;
    t !== null && (e = t.retryLane), Zr(l, e);
  }
  function Wy(l, t) {
    var e = 0;
    switch (l.tag) {
      case 31:
      case 13:
        var a = l.stateNode, u = l.memoizedState;
        u !== null && (e = u.retryLane);
        break;
      case 19:
        a = l.stateNode;
        break;
      case 22:
        a = l.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(t), Zr(l, e);
  }
  function $y(l, t) {
    return ui(l, t);
  }
  var Hn = null, Ca = null, wc = !1, Bn = !1, Jc = !1, Te = 0;
  function Yt(l) {
    l !== Ca && l.next === null && (Ca === null ? Hn = Ca = l : Ca = Ca.next = l), Bn = !0, wc || (wc = !0, Iy());
  }
  function zu(l, t) {
    if (!Jc && Bn) {
      Jc = !0;
      do
        for (var e = !1, a = Hn; a !== null; ) {
          if (l !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              n = (1 << 31 - st(42 | l) + 1) - 1, n &= u & ~(i & ~c), n = n & 201326741 ? n & 201326741 | 1 : n ? n | 2 : 0;
            }
            n !== 0 && (e = !0, wr(a, n));
          } else
            n = tl, n = Gu(
              a,
              a === hl ? n : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (n & 3) === 0 || Xa(a, n) || (e = !0, wr(a, n));
          a = a.next;
        }
      while (e);
      Jc = !1;
    }
  }
  function Fy() {
    Vr();
  }
  function Vr() {
    Bn = wc = !1;
    var l = 0;
    Te !== 0 && f0() && (l = Te);
    for (var t = ft(), e = null, a = Hn; a !== null; ) {
      var u = a.next, n = Lr(a, t);
      n === 0 ? (a.next = null, e === null ? Hn = u : e.next = u, u === null && (Ca = e)) : (e = a, (l !== 0 || (n & 3) !== 0) && (Bn = !0)), a = u;
    }
    Gl !== 0 && Gl !== 5 || zu(l), Te !== 0 && (Te = 0);
  }
  function Lr(l, t) {
    for (var e = l.suspendedLanes, a = l.pingedLanes, u = l.expirationTimes, n = l.pendingLanes & -62914561; 0 < n; ) {
      var i = 31 - st(n), c = 1 << i, s = u[i];
      s === -1 ? ((c & e) === 0 || (c & a) !== 0) && (u[i] = Tm(c, t)) : s <= t && (l.expiredLanes |= c), n &= ~c;
    }
    if (t = hl, e = tl, e = Gu(
      l,
      l === t ? e : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a = l.callbackNode, e === 0 || l === t && (sl === 2 || sl === 9) || l.cancelPendingCommit !== null)
      return a !== null && a !== null && ni(a), l.callbackNode = null, l.callbackPriority = 0;
    if ((e & 3) === 0 || Xa(l, e)) {
      if (t = e & -e, t === l.callbackPriority) return t;
      switch (a !== null && ni(a), fi(e)) {
        case 2:
        case 8:
          e = Nf;
          break;
        case 32:
          e = Hu;
          break;
        case 268435456:
          e = Hf;
          break;
        default:
          e = Hu;
      }
      return a = Kr.bind(null, l), e = ui(e, a), l.callbackPriority = t, l.callbackNode = e, t;
    }
    return a !== null && a !== null && ni(a), l.callbackPriority = 2, l.callbackNode = null, 2;
  }
  function Kr(l, t) {
    if (Gl !== 0 && Gl !== 5)
      return l.callbackNode = null, l.callbackPriority = 0, null;
    var e = l.callbackNode;
    if (Nn() && l.callbackNode !== e)
      return null;
    var a = tl;
    return a = Gu(
      l,
      l === hl ? a : 0,
      l.cancelPendingCommit !== null || l.timeoutHandle !== -1
    ), a === 0 ? null : (Or(l, a, t), Lr(l, ft()), l.callbackNode != null && l.callbackNode === e ? Kr.bind(null, l) : null);
  }
  function wr(l, t) {
    if (Nn()) return null;
    Or(l, t, !0);
  }
  function Iy() {
    s0(function() {
      (cl & 6) !== 0 ? ui(
        Rf,
        Fy
      ) : Vr();
    });
  }
  function kc() {
    if (Te === 0) {
      var l = ha;
      l === 0 && (l = Bu, Bu <<= 1, (Bu & 261888) === 0 && (Bu = 256)), Te = l;
    }
    return Te;
  }
  function Jr(l) {
    return l == null || typeof l == "symbol" || typeof l == "boolean" ? null : typeof l == "function" ? l : Zu("" + l);
  }
  function kr(l, t) {
    var e = t.ownerDocument.createElement("input");
    return e.name = t.name, e.value = t.value, l.id && e.setAttribute("form", l.id), t.parentNode.insertBefore(e, t), l = new FormData(l), e.parentNode.removeChild(e), l;
  }
  function Py(l, t, e, a, u) {
    if (t === "submit" && e && e.stateNode === u) {
      var n = Jr(
        (u[Il] || null).action
      ), i = a.submitter;
      i && (t = (t = i[Il] || null) ? Jr(t.formAction) : i.getAttribute("formAction"), t !== null && (n = t, i = null));
      var c = new wu(
        "action",
        "action",
        null,
        a,
        u
      );
      l.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Te !== 0) {
                  var s = i ? kr(u, i) : new FormData(u);
                  yc(
                    e,
                    {
                      pending: !0,
                      data: s,
                      method: u.method,
                      action: n
                    },
                    null,
                    s
                  );
                }
              } else
                typeof n == "function" && (c.preventDefault(), s = i ? kr(u, i) : new FormData(u), yc(
                  e,
                  {
                    pending: !0,
                    data: s,
                    method: u.method,
                    action: n
                  },
                  n,
                  s
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Wc = 0; Wc < Ci.length; Wc++) {
    var $c = Ci[Wc], l0 = $c.toLowerCase(), t0 = $c[0].toUpperCase() + $c.slice(1);
    Dt(
      l0,
      "on" + t0
    );
  }
  Dt(_o, "onAnimationEnd"), Dt(Oo, "onAnimationIteration"), Dt(Mo, "onAnimationStart"), Dt("dblclick", "onDoubleClick"), Dt("focusin", "onFocus"), Dt("focusout", "onBlur"), Dt(gy, "onTransitionRun"), Dt(by, "onTransitionStart"), Dt(Sy, "onTransitionCancel"), Dt(Do, "onTransitionEnd"), ea("onMouseEnter", ["mouseout", "mouseover"]), ea("onMouseLeave", ["mouseout", "mouseover"]), ea("onPointerEnter", ["pointerout", "pointerover"]), ea("onPointerLeave", ["pointerout", "pointerover"]), He(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), He(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), He("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), He(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), He(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), He(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Eu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), e0 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Eu)
  );
  function Wr(l, t) {
    t = (t & 4) !== 0;
    for (var e = 0; e < l.length; e++) {
      var a = l[e], u = a.event;
      a = a.listeners;
      l: {
        var n = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], s = c.instance, h = c.currentTarget;
            if (c = c.listener, s !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = h;
            try {
              n(u);
            } catch (E) {
              Wu(E);
            }
            u.currentTarget = null, n = s;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], s = c.instance, h = c.currentTarget, c = c.listener, s !== n && u.isPropagationStopped())
              break l;
            n = c, u.currentTarget = h;
            try {
              n(u);
            } catch (E) {
              Wu(E);
            }
            u.currentTarget = null, n = s;
          }
      }
    }
  }
  function ll(l, t) {
    var e = t[oi];
    e === void 0 && (e = t[oi] = /* @__PURE__ */ new Set());
    var a = l + "__bubble";
    e.has(a) || ($r(t, l, 2, !1), e.add(a));
  }
  function Fc(l, t, e) {
    var a = 0;
    t && (a |= 4), $r(
      e,
      l,
      a,
      t
    );
  }
  var qn = "_reactListening" + Math.random().toString(36).slice(2);
  function Ic(l) {
    if (!l[qn]) {
      l[qn] = !0, Zf.forEach(function(e) {
        e !== "selectionchange" && (e0.has(e) || Fc(e, !1, l), Fc(e, !0, l));
      });
      var t = l.nodeType === 9 ? l : l.ownerDocument;
      t === null || t[qn] || (t[qn] = !0, Fc("selectionchange", !1, t));
    }
  }
  function $r(l, t, e, a) {
    switch (_d(t)) {
      case 2:
        var u = x0;
        break;
      case 8:
        u = C0;
        break;
      default:
        u = yf;
    }
    e = u.bind(
      null,
      t,
      e,
      l
    ), u = void 0, !bi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? l.addEventListener(t, e, {
      capture: !0,
      passive: u
    }) : l.addEventListener(t, e, !0) : u !== void 0 ? l.addEventListener(t, e, {
      passive: u
    }) : l.addEventListener(t, e, !1);
  }
  function Pc(l, t, e, a, u) {
    var n = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      l: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var s = i.tag;
              if ((s === 3 || s === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = Pe(c), i === null) return;
            if (s = i.tag, s === 5 || s === 6 || s === 26 || s === 27) {
              a = n = i;
              continue l;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    lo(function() {
      var h = n, E = hi(e), _ = [];
      l: {
        var b = Uo.get(l);
        if (b !== void 0) {
          var p = wu, q = l;
          switch (l) {
            case "keypress":
              if (Lu(e) === 0) break l;
            case "keydown":
            case "keyup":
              p = Wm;
              break;
            case "focusin":
              q = "focus", p = Ei;
              break;
            case "focusout":
              q = "blur", p = Ei;
              break;
            case "beforeblur":
            case "afterblur":
              p = Ei;
              break;
            case "click":
              if (e.button === 2) break l;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              p = ao;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              p = Ym;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              p = Im;
              break;
            case _o:
            case Oo:
            case Mo:
              p = Xm;
              break;
            case Do:
              p = ly;
              break;
            case "scroll":
            case "scrollend":
              p = Bm;
              break;
            case "wheel":
              p = ey;
              break;
            case "copy":
            case "cut":
            case "paste":
              p = Zm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              p = no;
              break;
            case "toggle":
            case "beforetoggle":
              p = uy;
          }
          var V = (t & 4) !== 0, yl = !V && (l === "scroll" || l === "scrollend"), m = V ? b !== null ? b + "Capture" : null : b;
          V = [];
          for (var r = h, v; r !== null; ) {
            var A = r;
            if (v = A.stateNode, A = A.tag, A !== 5 && A !== 26 && A !== 27 || v === null || m === null || (A = La(r, m), A != null && V.push(
              Au(r, A, v)
            )), yl) break;
            r = r.return;
          }
          0 < V.length && (b = new p(
            b,
            q,
            null,
            e,
            E
          ), _.push({ event: b, listeners: V }));
        }
      }
      if ((t & 7) === 0) {
        l: {
          if (b = l === "mouseover" || l === "pointerover", p = l === "mouseout" || l === "pointerout", b && e !== vi && (q = e.relatedTarget || e.fromElement) && (Pe(q) || q[Ie]))
            break l;
          if ((p || b) && (b = E.window === E ? E : (b = E.ownerDocument) ? b.defaultView || b.parentWindow : window, p ? (q = e.relatedTarget || e.toElement, p = h, q = q ? Pe(q) : null, q !== null && (yl = D(q), V = q.tag, q !== yl || V !== 5 && V !== 27 && V !== 6) && (q = null)) : (p = null, q = h), p !== q)) {
            if (V = ao, A = "onMouseLeave", m = "onMouseEnter", r = "mouse", (l === "pointerout" || l === "pointerover") && (V = no, A = "onPointerLeave", m = "onPointerEnter", r = "pointer"), yl = p == null ? b : Va(p), v = q == null ? b : Va(q), b = new V(
              A,
              r + "leave",
              p,
              e,
              E
            ), b.target = yl, b.relatedTarget = v, A = null, Pe(E) === h && (V = new V(
              m,
              r + "enter",
              q,
              e,
              E
            ), V.target = v, V.relatedTarget = yl, A = V), yl = A, p && q)
              t: {
                for (V = a0, m = p, r = q, v = 0, A = m; A; A = V(A))
                  v++;
                A = 0;
                for (var Z = r; Z; Z = V(Z))
                  A++;
                for (; 0 < v - A; )
                  m = V(m), v--;
                for (; 0 < A - v; )
                  r = V(r), A--;
                for (; v--; ) {
                  if (m === r || r !== null && m === r.alternate) {
                    V = m;
                    break t;
                  }
                  m = V(m), r = V(r);
                }
                V = null;
              }
            else V = null;
            p !== null && Fr(
              _,
              b,
              p,
              V,
              !1
            ), q !== null && yl !== null && Fr(
              _,
              yl,
              q,
              V,
              !0
            );
          }
        }
        l: {
          if (b = h ? Va(h) : window, p = b.nodeName && b.nodeName.toLowerCase(), p === "select" || p === "input" && b.type === "file")
            var ul = yo;
          else if (ro(b))
            if (vo)
              ul = yy;
            else {
              ul = dy;
              var j = ry;
            }
          else
            p = b.nodeName, !p || p.toLowerCase() !== "input" || b.type !== "checkbox" && b.type !== "radio" ? h && yi(h.elementType) && (ul = yo) : ul = my;
          if (ul && (ul = ul(l, h))) {
            mo(
              _,
              ul,
              e,
              E
            );
            break l;
          }
          j && j(l, b, h), l === "focusout" && h && b.type === "number" && h.memoizedProps.value != null && mi(b, "number", b.value);
        }
        switch (j = h ? Va(h) : window, l) {
          case "focusin":
            (ro(j) || j.contentEditable === "true") && (fa = j, Di = h, Ia = null);
            break;
          case "focusout":
            Ia = Di = fa = null;
            break;
          case "mousedown":
            Ui = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ui = !1, Ao(_, e, E);
            break;
          case "selectionchange":
            if (hy) break;
          case "keydown":
          case "keyup":
            Ao(_, e, E);
        }
        var $;
        if (Ti)
          l: {
            switch (l) {
              case "compositionstart":
                var el = "onCompositionStart";
                break l;
              case "compositionend":
                el = "onCompositionEnd";
                break l;
              case "compositionupdate":
                el = "onCompositionUpdate";
                break l;
            }
            el = void 0;
          }
        else
          ca ? oo(l, e) && (el = "onCompositionEnd") : l === "keydown" && e.keyCode === 229 && (el = "onCompositionStart");
        el && (io && e.locale !== "ko" && (ca || el !== "onCompositionStart" ? el === "onCompositionEnd" && ca && ($ = to()) : (fe = E, Si = "value" in fe ? fe.value : fe.textContent, ca = !0)), j = Yn(h, el), 0 < j.length && (el = new uo(
          el,
          l,
          null,
          e,
          E
        ), _.push({ event: el, listeners: j }), $ ? el.data = $ : ($ = so(e), $ !== null && (el.data = $)))), ($ = iy ? cy(l, e) : fy(l, e)) && (el = Yn(h, "onBeforeInput"), 0 < el.length && (j = new uo(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          E
        ), _.push({
          event: j,
          listeners: el
        }), j.data = $)), Py(
          _,
          l,
          h,
          e,
          E
        );
      }
      Wr(_, t);
    });
  }
  function Au(l, t, e) {
    return {
      instance: l,
      listener: t,
      currentTarget: e
    };
  }
  function Yn(l, t) {
    for (var e = t + "Capture", a = []; l !== null; ) {
      var u = l, n = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || n === null || (u = La(l, e), u != null && a.unshift(
        Au(l, u, n)
      ), u = La(l, t), u != null && a.push(
        Au(l, u, n)
      )), l.tag === 3) return a;
      l = l.return;
    }
    return [];
  }
  function a0(l) {
    if (l === null) return null;
    do
      l = l.return;
    while (l && l.tag !== 5 && l.tag !== 27);
    return l || null;
  }
  function Fr(l, t, e, a, u) {
    for (var n = t._reactName, i = []; e !== null && e !== a; ) {
      var c = e, s = c.alternate, h = c.stateNode;
      if (c = c.tag, s !== null && s === a) break;
      c !== 5 && c !== 26 && c !== 27 || h === null || (s = h, u ? (h = La(e, n), h != null && i.unshift(
        Au(e, h, s)
      )) : u || (h = La(e, n), h != null && i.push(
        Au(e, h, s)
      ))), e = e.return;
    }
    i.length !== 0 && l.push({ event: t, listeners: i });
  }
  var u0 = /\r\n?/g, n0 = /\u0000|\uFFFD/g;
  function Ir(l) {
    return (typeof l == "string" ? l : "" + l).replace(u0, `
`).replace(n0, "");
  }
  function Pr(l, t) {
    return t = Ir(t), Ir(l) === t;
  }
  function ml(l, t, e, a, u, n) {
    switch (e) {
      case "children":
        typeof a == "string" ? t === "body" || t === "textarea" && a === "" || ua(l, a) : (typeof a == "number" || typeof a == "bigint") && t !== "body" && ua(l, "" + a);
        break;
      case "className":
        Xu(l, "class", a);
        break;
      case "tabIndex":
        Xu(l, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Xu(l, e, a);
        break;
      case "style":
        If(l, a, n);
        break;
      case "data":
        if (t !== "object") {
          Xu(l, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || e !== "href")) {
          l.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Zu("" + a), l.setAttribute(e, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          l.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof n == "function" && (e === "formAction" ? (t !== "input" && ml(l, t, "name", u.name, u, null), ml(
            l,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), ml(
            l,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), ml(
            l,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (ml(l, t, "encType", u.encType, u, null), ml(l, t, "method", u.method, u, null), ml(l, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          l.removeAttribute(e);
          break;
        }
        a = Zu("" + a), l.setAttribute(e, a);
        break;
      case "onClick":
        a != null && (l.onclick = Xt);
        break;
      case "onScroll":
        a != null && ll("scroll", l);
        break;
      case "onScrollEnd":
        a != null && ll("scrollend", l);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(o(60));
            l.innerHTML = e;
          }
        }
        break;
      case "multiple":
        l.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        l.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          l.removeAttribute("xlink:href");
          break;
        }
        e = Zu("" + a), l.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "" + a) : l.removeAttribute(e);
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
        a && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, "") : l.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0 ? l.setAttribute(e, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? l.setAttribute(e, a) : l.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? l.removeAttribute(e) : l.setAttribute(e, a);
        break;
      case "popover":
        ll("beforetoggle", l), ll("toggle", l), ju(l, "popover", a);
        break;
      case "xlinkActuate":
        jt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        jt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        jt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        jt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        jt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        jt(
          l,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        jt(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        jt(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        jt(
          l,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        ju(l, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N") && (e = Nm.get(e) || e, ju(l, e, a));
    }
  }
  function lf(l, t, e, a, u, n) {
    switch (e) {
      case "style":
        If(l, a, n);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (e = a.__html, e != null) {
            if (u.children != null) throw Error(o(60));
            l.innerHTML = e;
          }
        }
        break;
      case "children":
        typeof a == "string" ? ua(l, a) : (typeof a == "number" || typeof a == "bigint") && ua(l, "" + a);
        break;
      case "onScroll":
        a != null && ll("scroll", l);
        break;
      case "onScrollEnd":
        a != null && ll("scrollend", l);
        break;
      case "onClick":
        a != null && (l.onclick = Xt);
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
        if (!Vf.hasOwnProperty(e))
          l: {
            if (e[0] === "o" && e[1] === "n" && (u = e.endsWith("Capture"), t = e.slice(2, u ? e.length - 7 : void 0), n = l[Il] || null, n = n != null ? n[e] : null, typeof n == "function" && l.removeEventListener(t, n, u), typeof a == "function")) {
              typeof n != "function" && n !== null && (e in l ? l[e] = null : l.hasAttribute(e) && l.removeAttribute(e)), l.addEventListener(t, a, u);
              break l;
            }
            e in l ? l[e] = a : a === !0 ? l.setAttribute(e, "") : ju(l, e, a);
          }
    }
  }
  function Wl(l, t, e) {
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
        ll("error", l), ll("load", l);
        var a = !1, u = !1, n;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var i = e[n];
            if (i != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  ml(l, t, n, i, e, null);
              }
          }
        u && ml(l, t, "srcSet", e.srcSet, e, null), a && ml(l, t, "src", e.src, e, null);
        return;
      case "input":
        ll("invalid", l);
        var c = n = i = u = null, s = null, h = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var E = e[a];
            if (E != null)
              switch (a) {
                case "name":
                  u = E;
                  break;
                case "type":
                  i = E;
                  break;
                case "checked":
                  s = E;
                  break;
                case "defaultChecked":
                  h = E;
                  break;
                case "value":
                  n = E;
                  break;
                case "defaultValue":
                  c = E;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (E != null)
                    throw Error(o(137, t));
                  break;
                default:
                  ml(l, t, a, E, e, null);
              }
          }
        kf(
          l,
          n,
          c,
          s,
          h,
          i,
          u,
          !1
        );
        return;
      case "select":
        ll("invalid", l), a = i = n = null;
        for (u in e)
          if (e.hasOwnProperty(u) && (c = e[u], c != null))
            switch (u) {
              case "value":
                n = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                ml(l, t, u, c, e, null);
            }
        t = n, e = i, l.multiple = !!a, t != null ? aa(l, !!a, t, !1) : e != null && aa(l, !!a, e, !0);
        return;
      case "textarea":
        ll("invalid", l), n = u = a = null;
        for (i in e)
          if (e.hasOwnProperty(i) && (c = e[i], c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                u = c;
                break;
              case "children":
                n = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(o(91));
                break;
              default:
                ml(l, t, i, c, e, null);
            }
        $f(l, a, u, n);
        return;
      case "option":
        for (s in e)
          e.hasOwnProperty(s) && (a = e[s], a != null) && (s === "selected" ? l.selected = a && typeof a != "function" && typeof a != "symbol" : ml(l, t, s, a, e, null));
        return;
      case "dialog":
        ll("beforetoggle", l), ll("toggle", l), ll("cancel", l), ll("close", l);
        break;
      case "iframe":
      case "object":
        ll("load", l);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Eu.length; a++)
          ll(Eu[a], l);
        break;
      case "image":
        ll("error", l), ll("load", l);
        break;
      case "details":
        ll("toggle", l);
        break;
      case "embed":
      case "source":
      case "link":
        ll("error", l), ll("load", l);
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
        for (h in e)
          if (e.hasOwnProperty(h) && (a = e[h], a != null))
            switch (h) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                ml(l, t, h, a, e, null);
            }
        return;
      default:
        if (yi(t)) {
          for (E in e)
            e.hasOwnProperty(E) && (a = e[E], a !== void 0 && lf(
              l,
              t,
              E,
              a,
              e,
              void 0
            ));
          return;
        }
    }
    for (c in e)
      e.hasOwnProperty(c) && (a = e[c], a != null && ml(l, t, c, a, e, null));
  }
  function i0(l, t, e, a) {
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
        var u = null, n = null, i = null, c = null, s = null, h = null, E = null;
        for (p in e) {
          var _ = e[p];
          if (e.hasOwnProperty(p) && _ != null)
            switch (p) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                s = _;
              default:
                a.hasOwnProperty(p) || ml(l, t, p, null, a, _);
            }
        }
        for (var b in a) {
          var p = a[b];
          if (_ = e[b], a.hasOwnProperty(b) && (p != null || _ != null))
            switch (b) {
              case "type":
                n = p;
                break;
              case "name":
                u = p;
                break;
              case "checked":
                h = p;
                break;
              case "defaultChecked":
                E = p;
                break;
              case "value":
                i = p;
                break;
              case "defaultValue":
                c = p;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (p != null)
                  throw Error(o(137, t));
                break;
              default:
                p !== _ && ml(
                  l,
                  t,
                  b,
                  p,
                  a,
                  _
                );
            }
        }
        di(
          l,
          i,
          c,
          s,
          h,
          E,
          n,
          u
        );
        return;
      case "select":
        p = i = c = b = null;
        for (n in e)
          if (s = e[n], e.hasOwnProperty(n) && s != null)
            switch (n) {
              case "value":
                break;
              case "multiple":
                p = s;
              default:
                a.hasOwnProperty(n) || ml(
                  l,
                  t,
                  n,
                  null,
                  a,
                  s
                );
            }
        for (u in a)
          if (n = a[u], s = e[u], a.hasOwnProperty(u) && (n != null || s != null))
            switch (u) {
              case "value":
                b = n;
                break;
              case "defaultValue":
                c = n;
                break;
              case "multiple":
                i = n;
              default:
                n !== s && ml(
                  l,
                  t,
                  u,
                  n,
                  a,
                  s
                );
            }
        t = c, e = i, a = p, b != null ? aa(l, !!e, b, !1) : !!a != !!e && (t != null ? aa(l, !!e, t, !0) : aa(l, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        p = b = null;
        for (c in e)
          if (u = e[c], e.hasOwnProperty(c) && u != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                ml(l, t, c, null, a, u);
            }
        for (i in a)
          if (u = a[i], n = e[i], a.hasOwnProperty(i) && (u != null || n != null))
            switch (i) {
              case "value":
                b = u;
                break;
              case "defaultValue":
                p = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(o(91));
                break;
              default:
                u !== n && ml(l, t, i, u, a, n);
            }
        Wf(l, b, p);
        return;
      case "option":
        for (var q in e)
          b = e[q], e.hasOwnProperty(q) && b != null && !a.hasOwnProperty(q) && (q === "selected" ? l.selected = !1 : ml(
            l,
            t,
            q,
            null,
            a,
            b
          ));
        for (s in a)
          b = a[s], p = e[s], a.hasOwnProperty(s) && b !== p && (b != null || p != null) && (s === "selected" ? l.selected = b && typeof b != "function" && typeof b != "symbol" : ml(
            l,
            t,
            s,
            b,
            a,
            p
          ));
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
        for (var V in e)
          b = e[V], e.hasOwnProperty(V) && b != null && !a.hasOwnProperty(V) && ml(l, t, V, null, a, b);
        for (h in a)
          if (b = a[h], p = e[h], a.hasOwnProperty(h) && b !== p && (b != null || p != null))
            switch (h) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (b != null)
                  throw Error(o(137, t));
                break;
              default:
                ml(
                  l,
                  t,
                  h,
                  b,
                  a,
                  p
                );
            }
        return;
      default:
        if (yi(t)) {
          for (var yl in e)
            b = e[yl], e.hasOwnProperty(yl) && b !== void 0 && !a.hasOwnProperty(yl) && lf(
              l,
              t,
              yl,
              void 0,
              a,
              b
            );
          for (E in a)
            b = a[E], p = e[E], !a.hasOwnProperty(E) || b === p || b === void 0 && p === void 0 || lf(
              l,
              t,
              E,
              b,
              a,
              p
            );
          return;
        }
    }
    for (var m in e)
      b = e[m], e.hasOwnProperty(m) && b != null && !a.hasOwnProperty(m) && ml(l, t, m, null, a, b);
    for (_ in a)
      b = a[_], p = e[_], !a.hasOwnProperty(_) || b === p || b == null && p == null || ml(l, t, _, b, a, p);
  }
  function ld(l) {
    switch (l) {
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
  function c0() {
    if (typeof performance.getEntriesByType == "function") {
      for (var l = 0, t = 0, e = performance.getEntriesByType("resource"), a = 0; a < e.length; a++) {
        var u = e[a], n = u.transferSize, i = u.initiatorType, c = u.duration;
        if (n && c && ld(i)) {
          for (i = 0, c = u.responseEnd, a += 1; a < e.length; a++) {
            var s = e[a], h = s.startTime;
            if (h > c) break;
            var E = s.transferSize, _ = s.initiatorType;
            E && ld(_) && (s = s.responseEnd, i += E * (s < c ? 1 : (c - h) / (s - h)));
          }
          if (--a, t += 8 * (n + i) / (u.duration / 1e3), l++, 10 < l) break;
        }
      }
      if (0 < l) return t / l / 1e6;
    }
    return navigator.connection && (l = navigator.connection.downlink, typeof l == "number") ? l : 5;
  }
  var tf = null, ef = null;
  function Gn(l) {
    return l.nodeType === 9 ? l : l.ownerDocument;
  }
  function td(l) {
    switch (l) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ed(l, t) {
    if (l === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return l === 1 && t === "foreignObject" ? 0 : l;
  }
  function af(l, t) {
    return l === "textarea" || l === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var uf = null;
  function f0() {
    var l = window.event;
    return l && l.type === "popstate" ? l === uf ? !1 : (uf = l, !0) : (uf = null, !1);
  }
  var ad = typeof setTimeout == "function" ? setTimeout : void 0, o0 = typeof clearTimeout == "function" ? clearTimeout : void 0, ud = typeof Promise == "function" ? Promise : void 0, s0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof ud < "u" ? function(l) {
    return ud.resolve(null).then(l).catch(r0);
  } : ad;
  function r0(l) {
    setTimeout(function() {
      throw l;
    });
  }
  function _e(l) {
    return l === "head";
  }
  function nd(l, t) {
    var e = t, a = 0;
    do {
      var u = e.nextSibling;
      if (l.removeChild(e), u && u.nodeType === 8)
        if (e = u.data, e === "/$" || e === "/&") {
          if (a === 0) {
            l.removeChild(u), Ba(t);
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          a++;
        else if (e === "html")
          Tu(l.ownerDocument.documentElement);
        else if (e === "head") {
          e = l.ownerDocument.head, Tu(e);
          for (var n = e.firstChild; n; ) {
            var i = n.nextSibling, c = n.nodeName;
            n[Za] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && n.rel.toLowerCase() === "stylesheet" || e.removeChild(n), n = i;
          }
        } else
          e === "body" && Tu(l.ownerDocument.body);
      e = u;
    } while (e);
    Ba(t);
  }
  function id(l, t) {
    var e = l;
    l = 0;
    do {
      var a = e.nextSibling;
      if (e.nodeType === 1 ? t ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (t ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), a && a.nodeType === 8)
        if (e = a.data, e === "/$") {
          if (l === 0) break;
          l--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || l++;
      e = a;
    } while (e);
  }
  function nf(l) {
    var t = l.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var e = t;
      switch (t = t.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          nf(e), si(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      l.removeChild(e);
    }
  }
  function d0(l, t, e, a) {
    for (; l.nodeType === 1; ) {
      var u = e;
      if (l.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (l.nodeName !== "INPUT" || l.type !== "hidden"))
          break;
      } else if (a) {
        if (!l[Za])
          switch (t) {
            case "meta":
              if (!l.hasAttribute("itemprop")) break;
              return l;
            case "link":
              if (n = l.getAttribute("rel"), n === "stylesheet" && l.hasAttribute("data-precedence"))
                break;
              if (n !== u.rel || l.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || l.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return l;
            case "style":
              if (l.hasAttribute("data-precedence")) break;
              return l;
            case "script":
              if (n = l.getAttribute("src"), (n !== (u.src == null ? null : u.src) || l.getAttribute("type") !== (u.type == null ? null : u.type) || l.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && n && l.hasAttribute("async") && !l.hasAttribute("itemprop"))
                break;
              return l;
            default:
              return l;
          }
      } else if (t === "input" && l.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && l.getAttribute("name") === n)
          return l;
      } else return l;
      if (l = Ot(l.nextSibling), l === null) break;
    }
    return null;
  }
  function m0(l, t, e) {
    if (t === "") return null;
    for (; l.nodeType !== 3; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !e || (l = Ot(l.nextSibling), l === null)) return null;
    return l;
  }
  function cd(l, t) {
    for (; l.nodeType !== 8; )
      if ((l.nodeType !== 1 || l.nodeName !== "INPUT" || l.type !== "hidden") && !t || (l = Ot(l.nextSibling), l === null)) return null;
    return l;
  }
  function cf(l) {
    return l.data === "$?" || l.data === "$~";
  }
  function ff(l) {
    return l.data === "$!" || l.data === "$?" && l.ownerDocument.readyState !== "loading";
  }
  function y0(l, t) {
    var e = l.ownerDocument;
    if (l.data === "$~") l._reactRetry = t;
    else if (l.data !== "$?" || e.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), e.removeEventListener("DOMContentLoaded", a);
      };
      e.addEventListener("DOMContentLoaded", a), l._reactRetry = a;
    }
  }
  function Ot(l) {
    for (; l != null; l = l.nextSibling) {
      var t = l.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = l.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return l;
  }
  var of = null;
  function fd(l) {
    l = l.nextSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "/$" || e === "/&") {
          if (t === 0)
            return Ot(l.nextSibling);
          t--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || t++;
      }
      l = l.nextSibling;
    }
    return null;
  }
  function od(l) {
    l = l.previousSibling;
    for (var t = 0; l; ) {
      if (l.nodeType === 8) {
        var e = l.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (t === 0) return l;
          t--;
        } else e !== "/$" && e !== "/&" || t++;
      }
      l = l.previousSibling;
    }
    return null;
  }
  function sd(l, t, e) {
    switch (t = Gn(e), l) {
      case "html":
        if (l = t.documentElement, !l) throw Error(o(452));
        return l;
      case "head":
        if (l = t.head, !l) throw Error(o(453));
        return l;
      case "body":
        if (l = t.body, !l) throw Error(o(454));
        return l;
      default:
        throw Error(o(451));
    }
  }
  function Tu(l) {
    for (var t = l.attributes; t.length; )
      l.removeAttributeNode(t[0]);
    si(l);
  }
  var Mt = /* @__PURE__ */ new Map(), rd = /* @__PURE__ */ new Set();
  function jn(l) {
    return typeof l.getRootNode == "function" ? l.getRootNode() : l.nodeType === 9 ? l : l.ownerDocument;
  }
  var ee = R.d;
  R.d = {
    f: v0,
    r: h0,
    D: g0,
    C: b0,
    L: S0,
    m: p0,
    X: E0,
    S: z0,
    M: A0
  };
  function v0() {
    var l = ee.f(), t = xn();
    return l || t;
  }
  function h0(l) {
    var t = la(l);
    t !== null && t.tag === 5 && t.type === "form" ? Ds(t) : ee.r(l);
  }
  var Ra = typeof document > "u" ? null : document;
  function dd(l, t, e) {
    var a = Ra;
    if (a && typeof t == "string" && t) {
      var u = St(t);
      u = 'link[rel="' + l + '"][href="' + u + '"]', typeof e == "string" && (u += '[crossorigin="' + e + '"]'), rd.has(u) || (rd.add(u), l = { rel: l, crossOrigin: e, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), Wl(t, "link", l), Zl(t), a.head.appendChild(t)));
    }
  }
  function g0(l) {
    ee.D(l), dd("dns-prefetch", l, null);
  }
  function b0(l, t) {
    ee.C(l, t), dd("preconnect", l, t);
  }
  function S0(l, t, e) {
    ee.L(l, t, e);
    var a = Ra;
    if (a && l && t) {
      var u = 'link[rel="preload"][as="' + St(t) + '"]';
      t === "image" && e && e.imageSrcSet ? (u += '[imagesrcset="' + St(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (u += '[imagesizes="' + St(
        e.imageSizes
      ) + '"]')) : u += '[href="' + St(l) + '"]';
      var n = u;
      switch (t) {
        case "style":
          n = Na(l);
          break;
        case "script":
          n = Ha(l);
      }
      Mt.has(n) || (l = H(
        {
          rel: "preload",
          href: t === "image" && e && e.imageSrcSet ? void 0 : l,
          as: t
        },
        e
      ), Mt.set(n, l), a.querySelector(u) !== null || t === "style" && a.querySelector(_u(n)) || t === "script" && a.querySelector(Ou(n)) || (t = a.createElement("link"), Wl(t, "link", l), Zl(t), a.head.appendChild(t)));
    }
  }
  function p0(l, t) {
    ee.m(l, t);
    var e = Ra;
    if (e && l) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + St(a) + '"][href="' + St(l) + '"]', n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = Ha(l);
      }
      if (!Mt.has(n) && (l = H({ rel: "modulepreload", href: l }, t), Mt.set(n, l), e.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(Ou(n)))
              return;
        }
        a = e.createElement("link"), Wl(a, "link", l), Zl(a), e.head.appendChild(a);
      }
    }
  }
  function z0(l, t, e) {
    ee.S(l, t, e);
    var a = Ra;
    if (a && l) {
      var u = ta(a).hoistableStyles, n = Na(l);
      t = t || "default";
      var i = u.get(n);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          _u(n)
        ))
          c.loading = 5;
        else {
          l = H(
            { rel: "stylesheet", href: l, "data-precedence": t },
            e
          ), (e = Mt.get(n)) && sf(l, e);
          var s = i = a.createElement("link");
          Zl(s), Wl(s, "link", l), s._p = new Promise(function(h, E) {
            s.onload = h, s.onerror = E;
          }), s.addEventListener("load", function() {
            c.loading |= 1;
          }), s.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Xn(i, t, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, u.set(n, i);
      }
    }
  }
  function E0(l, t) {
    ee.X(l, t);
    var e = Ra;
    if (e && l) {
      var a = ta(e).hoistableScripts, u = Ha(l), n = a.get(u);
      n || (n = e.querySelector(Ou(u)), n || (l = H({ src: l, async: !0 }, t), (t = Mt.get(u)) && rf(l, t), n = e.createElement("script"), Zl(n), Wl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function A0(l, t) {
    ee.M(l, t);
    var e = Ra;
    if (e && l) {
      var a = ta(e).hoistableScripts, u = Ha(l), n = a.get(u);
      n || (n = e.querySelector(Ou(u)), n || (l = H({ src: l, async: !0, type: "module" }, t), (t = Mt.get(u)) && rf(l, t), n = e.createElement("script"), Zl(n), Wl(n, "link", l), e.head.appendChild(n)), n = {
        type: "script",
        instance: n,
        count: 1,
        state: null
      }, a.set(u, n));
    }
  }
  function md(l, t, e, a) {
    var u = (u = F.current) ? jn(u) : null;
    if (!u) throw Error(o(446));
    switch (l) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (t = Na(e.href), e = ta(
          u
        ).hoistableStyles, a = e.get(t), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          l = Na(e.href);
          var n = ta(
            u
          ).hoistableStyles, i = n.get(l);
          if (i || (u = u.ownerDocument || u, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, n.set(l, i), (n = u.querySelector(
            _u(l)
          )) && !n._p && (i.instance = n, i.state.loading = 5), Mt.has(l) || (e = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Mt.set(l, e), n || T0(
            u,
            l,
            e,
            i.state
          ))), t && a === null)
            throw Error(o(528, ""));
          return i;
        }
        if (t && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = e.async, e = e.src, typeof e == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Ha(e), e = ta(
          u
        ).hoistableScripts, a = e.get(t), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, l));
    }
  }
  function Na(l) {
    return 'href="' + St(l) + '"';
  }
  function _u(l) {
    return 'link[rel="stylesheet"][' + l + "]";
  }
  function yd(l) {
    return H({}, l, {
      "data-precedence": l.precedence,
      precedence: null
    });
  }
  function T0(l, t, e, a) {
    l.querySelector('link[rel="preload"][as="style"][' + t + "]") ? a.loading = 1 : (t = l.createElement("link"), a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    }), Wl(t, "link", e), Zl(t), l.head.appendChild(t));
  }
  function Ha(l) {
    return '[src="' + St(l) + '"]';
  }
  function Ou(l) {
    return "script[async]" + l;
  }
  function vd(l, t, e) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = l.querySelector(
            'style[data-href~="' + St(e.href) + '"]'
          );
          if (a)
            return t.instance = a, Zl(a), a;
          var u = H({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return a = (l.ownerDocument || l).createElement(
            "style"
          ), Zl(a), Wl(a, "style", u), Xn(a, e.precedence, l), t.instance = a;
        case "stylesheet":
          u = Na(e.href);
          var n = l.querySelector(
            _u(u)
          );
          if (n)
            return t.state.loading |= 4, t.instance = n, Zl(n), n;
          a = yd(e), (u = Mt.get(u)) && sf(a, u), n = (l.ownerDocument || l).createElement("link"), Zl(n);
          var i = n;
          return i._p = new Promise(function(c, s) {
            i.onload = c, i.onerror = s;
          }), Wl(n, "link", a), t.state.loading |= 4, Xn(n, e.precedence, l), t.instance = n;
        case "script":
          return n = Ha(e.src), (u = l.querySelector(
            Ou(n)
          )) ? (t.instance = u, Zl(u), u) : (a = e, (u = Mt.get(n)) && (a = H({}, e), rf(a, u)), l = l.ownerDocument || l, u = l.createElement("script"), Zl(u), Wl(u, "link", a), l.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Xn(a, e.precedence, l));
    return t.instance;
  }
  function Xn(l, t, e) {
    for (var a = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, n = u, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) n = c;
      else if (n !== u) break;
    }
    n ? n.parentNode.insertBefore(l, n.nextSibling) : (t = e.nodeType === 9 ? e.head : e, t.insertBefore(l, t.firstChild));
  }
  function sf(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.title == null && (l.title = t.title);
  }
  function rf(l, t) {
    l.crossOrigin == null && (l.crossOrigin = t.crossOrigin), l.referrerPolicy == null && (l.referrerPolicy = t.referrerPolicy), l.integrity == null && (l.integrity = t.integrity);
  }
  var Qn = null;
  function hd(l, t, e) {
    if (Qn === null) {
      var a = /* @__PURE__ */ new Map(), u = Qn = /* @__PURE__ */ new Map();
      u.set(e, a);
    } else
      u = Qn, a = u.get(e), a || (a = /* @__PURE__ */ new Map(), u.set(e, a));
    if (a.has(l)) return a;
    for (a.set(l, null), e = e.getElementsByTagName(l), u = 0; u < e.length; u++) {
      var n = e[u];
      if (!(n[Za] || n[Kl] || l === "link" && n.getAttribute("rel") === "stylesheet") && n.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = n.getAttribute(t) || "";
        i = l + i;
        var c = a.get(i);
        c ? c.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function gd(l, t, e) {
    l = l.ownerDocument || l, l.head.insertBefore(
      e,
      t === "title" ? l.querySelector("head > title") : null
    );
  }
  function _0(l, t, e) {
    if (e === 1 || t.itemProp != null) return !1;
    switch (l) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (l = t.disabled, typeof t.precedence == "string" && l == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function bd(l) {
    return !(l.type === "stylesheet" && (l.state.loading & 3) === 0);
  }
  function O0(l, t, e, a) {
    if (e.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var u = Na(a.href), n = t.querySelector(
          _u(u)
        );
        if (n) {
          t = n._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = Zn.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = n, Zl(n);
          return;
        }
        n = t.ownerDocument || t, a = yd(a), (u = Mt.get(u)) && sf(a, u), n = n.createElement("link"), Zl(n);
        var i = n;
        i._p = new Promise(function(c, s) {
          i.onload = c, i.onerror = s;
        }), Wl(n, "link", a), e.instance = n;
      }
      l.stylesheets === null && (l.stylesheets = /* @__PURE__ */ new Map()), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = Zn.bind(l), t.addEventListener("load", e), t.addEventListener("error", e));
    }
  }
  var df = 0;
  function M0(l, t) {
    return l.stylesheets && l.count === 0 && Ln(l, l.stylesheets), 0 < l.count || 0 < l.imgCount ? function(e) {
      var a = setTimeout(function() {
        if (l.stylesheets && Ln(l, l.stylesheets), l.unsuspend) {
          var n = l.unsuspend;
          l.unsuspend = null, n();
        }
      }, 6e4 + t);
      0 < l.imgBytes && df === 0 && (df = 62500 * c0());
      var u = setTimeout(
        function() {
          if (l.waitingForImages = !1, l.count === 0 && (l.stylesheets && Ln(l, l.stylesheets), l.unsuspend)) {
            var n = l.unsuspend;
            l.unsuspend = null, n();
          }
        },
        (l.imgBytes > df ? 50 : 800) + t
      );
      return l.unsuspend = e, function() {
        l.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Zn() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) Ln(this, this.stylesheets);
      else if (this.unsuspend) {
        var l = this.unsuspend;
        this.unsuspend = null, l();
      }
    }
  }
  var Vn = null;
  function Ln(l, t) {
    l.stylesheets = null, l.unsuspend !== null && (l.count++, Vn = /* @__PURE__ */ new Map(), t.forEach(D0, l), Vn = null, Zn.call(l));
  }
  function D0(l, t) {
    if (!(t.state.loading & 4)) {
      var e = Vn.get(l);
      if (e) var a = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Vn.set(l, e);
        for (var u = l.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), n = 0; n < u.length; n++) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (e.set(i.dataset.precedence, i), a = i);
        }
        a && e.set(null, a);
      }
      u = t.instance, i = u.getAttribute("data-precedence"), n = e.get(i) || a, n === a && e.set(null, u), e.set(i, u), this.count++, a = Zn.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), n ? n.parentNode.insertBefore(u, n.nextSibling) : (l = l.nodeType === 9 ? l.head : l, l.insertBefore(u, l.firstChild)), t.state.loading |= 4;
    }
  }
  var Mu = {
    $$typeof: Tl,
    Provider: null,
    Consumer: null,
    _currentValue: U,
    _currentValue2: U,
    _threadCount: 0
  };
  function U0(l, t, e, a, u, n, i, c, s) {
    this.tag = 1, this.containerInfo = l, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ii(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ii(0), this.hiddenUpdates = ii(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = n, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = s, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Sd(l, t, e, a, u, n, i, c, s, h, E, _) {
    return l = new U0(
      l,
      t,
      e,
      i,
      s,
      h,
      E,
      _,
      c
    ), t = 1, n === !0 && (t |= 24), n = dt(3, null, null, t), l.current = n, n.stateNode = l, t = Li(), t.refCount++, l.pooledCache = t, t.refCount++, n.memoizedState = {
      element: a,
      isDehydrated: e,
      cache: t
    }, ki(n), l;
  }
  function pd(l) {
    return l ? (l = ra, l) : ra;
  }
  function zd(l, t, e, a, u, n) {
    u = pd(u), a.context === null ? a.context = u : a.pendingContext = u, a = ye(t), a.payload = { element: e }, n = n === void 0 ? null : n, n !== null && (a.callback = n), e = ve(l, a, t), e !== null && (ut(e, l, t), nu(e, l, t));
  }
  function Ed(l, t) {
    if (l = l.memoizedState, l !== null && l.dehydrated !== null) {
      var e = l.retryLane;
      l.retryLane = e !== 0 && e < t ? e : t;
    }
  }
  function mf(l, t) {
    Ed(l, t), (l = l.alternate) && Ed(l, t);
  }
  function Ad(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = Ge(l, 67108864);
      t !== null && ut(t, l, 67108864), mf(l, 67108864);
    }
  }
  function Td(l) {
    if (l.tag === 13 || l.tag === 31) {
      var t = gt();
      t = ci(t);
      var e = Ge(l, t);
      e !== null && ut(e, l, t), mf(l, t);
    }
  }
  var Kn = !0;
  function x0(l, t, e, a) {
    var u = z.T;
    z.T = null;
    var n = R.p;
    try {
      R.p = 2, yf(l, t, e, a);
    } finally {
      R.p = n, z.T = u;
    }
  }
  function C0(l, t, e, a) {
    var u = z.T;
    z.T = null;
    var n = R.p;
    try {
      R.p = 8, yf(l, t, e, a);
    } finally {
      R.p = n, z.T = u;
    }
  }
  function yf(l, t, e, a) {
    if (Kn) {
      var u = vf(a);
      if (u === null)
        Pc(
          l,
          t,
          a,
          wn,
          e
        ), Od(l, a);
      else if (N0(
        u,
        l,
        t,
        e,
        a
      ))
        a.stopPropagation();
      else if (Od(l, a), t & 4 && -1 < R0.indexOf(l)) {
        for (; u !== null; ) {
          var n = la(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (n = n.stateNode, n.current.memoizedState.isDehydrated) {
                  var i = Ne(n.pendingLanes);
                  if (i !== 0) {
                    var c = n;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var s = 1 << 31 - st(i);
                      c.entanglements[1] |= s, i &= ~s;
                    }
                    Yt(n), (cl & 6) === 0 && (Dn = ft() + 500, zu(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = Ge(n, 2), c !== null && ut(c, n, 2), xn(), mf(n, 2);
            }
          if (n = vf(a), n === null && Pc(
            l,
            t,
            a,
            wn,
            e
          ), n === u) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else
        Pc(
          l,
          t,
          a,
          null,
          e
        );
    }
  }
  function vf(l) {
    return l = hi(l), hf(l);
  }
  var wn = null;
  function hf(l) {
    if (wn = null, l = Pe(l), l !== null) {
      var t = D(l);
      if (t === null) l = null;
      else {
        var e = t.tag;
        if (e === 13) {
          if (l = C(t), l !== null) return l;
          l = null;
        } else if (e === 31) {
          if (l = B(t), l !== null) return l;
          l = null;
        } else if (e === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          l = null;
        } else t !== l && (l = null);
      }
    }
    return wn = l, null;
  }
  function _d(l) {
    switch (l) {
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
        switch (gm()) {
          case Rf:
            return 2;
          case Nf:
            return 8;
          case Hu:
          case bm:
            return 32;
          case Hf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var gf = !1, Oe = null, Me = null, De = null, Du = /* @__PURE__ */ new Map(), Uu = /* @__PURE__ */ new Map(), Ue = [], R0 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Od(l, t) {
    switch (l) {
      case "focusin":
      case "focusout":
        Oe = null;
        break;
      case "dragenter":
      case "dragleave":
        Me = null;
        break;
      case "mouseover":
      case "mouseout":
        De = null;
        break;
      case "pointerover":
      case "pointerout":
        Du.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Uu.delete(t.pointerId);
    }
  }
  function xu(l, t, e, a, u, n) {
    return l === null || l.nativeEvent !== n ? (l = {
      blockedOn: t,
      domEventName: e,
      eventSystemFlags: a,
      nativeEvent: n,
      targetContainers: [u]
    }, t !== null && (t = la(t), t !== null && Ad(t)), l) : (l.eventSystemFlags |= a, t = l.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), l);
  }
  function N0(l, t, e, a, u) {
    switch (t) {
      case "focusin":
        return Oe = xu(
          Oe,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "dragenter":
        return Me = xu(
          Me,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "mouseover":
        return De = xu(
          De,
          l,
          t,
          e,
          a,
          u
        ), !0;
      case "pointerover":
        var n = u.pointerId;
        return Du.set(
          n,
          xu(
            Du.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return n = u.pointerId, Uu.set(
          n,
          xu(
            Uu.get(n) || null,
            l,
            t,
            e,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Md(l) {
    var t = Pe(l.target);
    if (t !== null) {
      var e = D(t);
      if (e !== null) {
        if (t = e.tag, t === 13) {
          if (t = C(e), t !== null) {
            l.blockedOn = t, Xf(l.priority, function() {
              Td(e);
            });
            return;
          }
        } else if (t === 31) {
          if (t = B(e), t !== null) {
            l.blockedOn = t, Xf(l.priority, function() {
              Td(e);
            });
            return;
          }
        } else if (t === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          l.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    l.blockedOn = null;
  }
  function Jn(l) {
    if (l.blockedOn !== null) return !1;
    for (var t = l.targetContainers; 0 < t.length; ) {
      var e = vf(l.nativeEvent);
      if (e === null) {
        e = l.nativeEvent;
        var a = new e.constructor(
          e.type,
          e
        );
        vi = a, e.target.dispatchEvent(a), vi = null;
      } else
        return t = la(e), t !== null && Ad(t), l.blockedOn = e, !1;
      t.shift();
    }
    return !0;
  }
  function Dd(l, t, e) {
    Jn(l) && e.delete(t);
  }
  function H0() {
    gf = !1, Oe !== null && Jn(Oe) && (Oe = null), Me !== null && Jn(Me) && (Me = null), De !== null && Jn(De) && (De = null), Du.forEach(Dd), Uu.forEach(Dd);
  }
  function kn(l, t) {
    l.blockedOn === t && (l.blockedOn = null, gf || (gf = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      H0
    )));
  }
  var Wn = null;
  function Ud(l) {
    Wn !== l && (Wn = l, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        Wn === l && (Wn = null);
        for (var t = 0; t < l.length; t += 3) {
          var e = l[t], a = l[t + 1], u = l[t + 2];
          if (typeof a != "function") {
            if (hf(a || e) === null)
              continue;
            break;
          }
          var n = la(e);
          n !== null && (l.splice(t, 3), t -= 3, yc(
            n,
            {
              pending: !0,
              data: u,
              method: e.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function Ba(l) {
    function t(s) {
      return kn(s, l);
    }
    Oe !== null && kn(Oe, l), Me !== null && kn(Me, l), De !== null && kn(De, l), Du.forEach(t), Uu.forEach(t);
    for (var e = 0; e < Ue.length; e++) {
      var a = Ue[e];
      a.blockedOn === l && (a.blockedOn = null);
    }
    for (; 0 < Ue.length && (e = Ue[0], e.blockedOn === null); )
      Md(e), e.blockedOn === null && Ue.shift();
    if (e = (l.ownerDocument || l).$$reactFormReplay, e != null)
      for (a = 0; a < e.length; a += 3) {
        var u = e[a], n = e[a + 1], i = u[Il] || null;
        if (typeof n == "function")
          i || Ud(e);
        else if (i) {
          var c = null;
          if (n && n.hasAttribute("formAction")) {
            if (u = n, i = n[Il] || null)
              c = i.formAction;
            else if (hf(u) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? e[a + 1] = c : (e.splice(a, 3), a -= 3), Ud(e);
        }
      }
  }
  function xd() {
    function l(n) {
      n.canIntercept && n.info === "react-transition" && n.intercept({
        handler: function() {
          return new Promise(function(i) {
            return u = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), a || setTimeout(e, 20);
    }
    function e() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n && n.url != null && navigation.navigate(n.url, {
          state: n.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", l), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(e, 100), function() {
        a = !0, navigation.removeEventListener("navigate", l), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function bf(l) {
    this._internalRoot = l;
  }
  $n.prototype.render = bf.prototype.render = function(l) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var e = t.current, a = gt();
    zd(e, a, l, t, null, null);
  }, $n.prototype.unmount = bf.prototype.unmount = function() {
    var l = this._internalRoot;
    if (l !== null) {
      this._internalRoot = null;
      var t = l.containerInfo;
      zd(l.current, 2, null, l, null, null), xn(), t[Ie] = null;
    }
  };
  function $n(l) {
    this._internalRoot = l;
  }
  $n.prototype.unstable_scheduleHydration = function(l) {
    if (l) {
      var t = jf();
      l = { blockedOn: null, target: l, priority: t };
      for (var e = 0; e < Ue.length && t !== 0 && t < Ue[e].priority; e++) ;
      Ue.splice(e, 0, l), e === 0 && Md(l);
    }
  };
  var Cd = g.version;
  if (Cd !== "19.2.3")
    throw Error(
      o(
        527,
        Cd,
        "19.2.3"
      )
    );
  R.findDOMNode = function(l) {
    var t = l._reactInternals;
    if (t === void 0)
      throw typeof l.render == "function" ? Error(o(188)) : (l = Object.keys(l).join(","), Error(o(268, l)));
    return l = S(t), l = l !== null ? X(l) : null, l = l === null ? null : l.stateNode, l;
  };
  var B0 = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: z,
    reconcilerVersion: "19.2.3"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Fn = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Fn.isDisabled && Fn.supportsFiber)
      try {
        ja = Fn.inject(
          B0
        ), ot = Fn;
      } catch {
      }
  }
  return Cu.createRoot = function(l, t) {
    if (!O(l)) throw Error(o(299));
    var e = !1, a = "", u = Gs, n = js, i = Xs;
    return t != null && (t.unstable_strictMode === !0 && (e = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (n = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Sd(
      l,
      1,
      !1,
      null,
      null,
      e,
      a,
      null,
      u,
      n,
      i,
      xd
    ), l[Ie] = t.current, Ic(l), new bf(t);
  }, Cu.hydrateRoot = function(l, t, e) {
    if (!O(l)) throw Error(o(299));
    var a = !1, u = "", n = Gs, i = js, c = Xs, s = null;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (u = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError), e.formState !== void 0 && (s = e.formState)), t = Sd(
      l,
      1,
      !0,
      t,
      e ?? null,
      a,
      u,
      s,
      n,
      i,
      c,
      xd
    ), t.context = pd(null), e = t.current, a = gt(), a = ci(a), u = ye(a), u.callback = null, ve(e, u, a), e = a, t.current.lanes = e, Qa(t, e), Yt(t), l[Ie] = t.current, Ic(l), new $n(t);
  }, Cu.version = "19.2.3", Cu;
}
var jd;
function L0() {
  if (jd) return pf.exports;
  jd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (g) {
        console.error(g);
      }
  }
  return f(), pf.exports = V0(), pf.exports;
}
var K0 = L0();
const Id = (...f) => f.filter((g, y, o) => !!g && g.trim() !== "" && o.indexOf(g) === y).join(" ").trim();
const w0 = (f) => f.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const J0 = (f) => f.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (g, y, o) => o ? o.toUpperCase() : y.toLowerCase()
);
const Xd = (f) => {
  const g = J0(f);
  return g.charAt(0).toUpperCase() + g.slice(1);
};
var k0 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
const W0 = (f) => {
  for (const g in f)
    if (g.startsWith("aria-") || g === "role" || g === "title")
      return !0;
  return !1;
};
const $0 = Al.forwardRef(
  ({
    color: f = "currentColor",
    size: g = 24,
    strokeWidth: y = 2,
    absoluteStrokeWidth: o,
    className: O = "",
    children: D,
    iconNode: C,
    ...B
  }, M) => Al.createElement(
    "svg",
    {
      ref: M,
      ...k0,
      width: g,
      height: g,
      stroke: f,
      strokeWidth: o ? Number(y) * 24 / Number(g) : y,
      className: Id("lucide", O),
      ...!D && !W0(B) && { "aria-hidden": "true" },
      ...B
    },
    [
      ...C.map(([S, X]) => Al.createElement(S, X)),
      ...Array.isArray(D) ? D : [D]
    ]
  )
);
const Pd = (f, g) => {
  const y = Al.forwardRef(
    ({ className: o, ...O }, D) => Al.createElement($0, {
      ref: D,
      iconNode: g,
      className: Id(
        `lucide-${w0(Xd(f))}`,
        `lucide-${f}`,
        o
      ),
      ...O
    })
  );
  return y.displayName = Xd(f), y;
};
const F0 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], I0 = Pd("copy", F0);
const P0 = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
], lv = Pd("key-round", P0);
function lm(f) {
  var g, y, o = "";
  if (typeof f == "string" || typeof f == "number") o += f;
  else if (typeof f == "object") if (Array.isArray(f)) {
    var O = f.length;
    for (g = 0; g < O; g++) f[g] && (y = lm(f[g])) && (o && (o += " "), o += y);
  } else for (y in f) f[y] && (o && (o += " "), o += y);
  return o;
}
function tm() {
  for (var f, g, y = 0, o = "", O = arguments.length; y < O; y++) (f = arguments[y]) && (g = lm(f)) && (o && (o += " "), o += g);
  return o;
}
const Qd = (f) => typeof f == "boolean" ? `${f}` : f === 0 ? "0" : f, Zd = tm, tv = (f, g) => (y) => {
  var o;
  if (g?.variants == null) return Zd(f, y?.class, y?.className);
  const { variants: O, defaultVariants: D } = g, C = Object.keys(O).map((S) => {
    const X = y?.[S], H = D?.[S];
    if (X === null) return null;
    const J = Qd(X) || Qd(H);
    return O[S][J];
  }), B = y && Object.entries(y).reduce((S, X) => {
    let [H, J] = X;
    return J === void 0 || (S[H] = J), S;
  }, {}), M = g == null || (o = g.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((S, X) => {
    let { class: H, className: J, ...El } = X;
    return Object.entries(El).every((pl) => {
      let [fl, vl] = pl;
      return Array.isArray(vl) ? vl.includes({
        ...D,
        ...B
      }[fl]) : {
        ...D,
        ...B
      }[fl] === vl;
    }) ? [
      ...S,
      H,
      J
    ] : S;
  }, []);
  return Zd(f, C, M, y?.class, y?.className);
}, ev = (f, g) => {
  const y = new Array(f.length + g.length);
  for (let o = 0; o < f.length; o++)
    y[o] = f[o];
  for (let o = 0; o < g.length; o++)
    y[f.length + o] = g[o];
  return y;
}, av = (f, g) => ({
  classGroupId: f,
  validator: g
}), em = (f = /* @__PURE__ */ new Map(), g = null, y) => ({
  nextPart: f,
  validators: g,
  classGroupId: y
}), li = "-", Vd = [], uv = "arbitrary..", nv = (f) => {
  const g = cv(f), {
    conflictingClassGroups: y,
    conflictingClassGroupModifiers: o
  } = f;
  return {
    getClassGroupId: (C) => {
      if (C.startsWith("[") && C.endsWith("]"))
        return iv(C);
      const B = C.split(li), M = B[0] === "" && B.length > 1 ? 1 : 0;
      return am(B, M, g);
    },
    getConflictingClassGroupIds: (C, B) => {
      if (B) {
        const M = o[C], S = y[C];
        return M ? S ? ev(S, M) : M : S || Vd;
      }
      return y[C] || Vd;
    }
  };
}, am = (f, g, y) => {
  if (f.length - g === 0)
    return y.classGroupId;
  const O = f[g], D = y.nextPart.get(O);
  if (D) {
    const S = am(f, g + 1, D);
    if (S) return S;
  }
  const C = y.validators;
  if (C === null)
    return;
  const B = g === 0 ? f.join(li) : f.slice(g).join(li), M = C.length;
  for (let S = 0; S < M; S++) {
    const X = C[S];
    if (X.validator(B))
      return X.classGroupId;
  }
}, iv = (f) => f.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const g = f.slice(1, -1), y = g.indexOf(":"), o = g.slice(0, y);
  return o ? uv + o : void 0;
})(), cv = (f) => {
  const {
    theme: g,
    classGroups: y
  } = f;
  return fv(y, g);
}, fv = (f, g) => {
  const y = em();
  for (const o in f) {
    const O = f[o];
    Uf(O, y, o, g);
  }
  return y;
}, Uf = (f, g, y, o) => {
  const O = f.length;
  for (let D = 0; D < O; D++) {
    const C = f[D];
    ov(C, g, y, o);
  }
}, ov = (f, g, y, o) => {
  if (typeof f == "string") {
    sv(f, g, y);
    return;
  }
  if (typeof f == "function") {
    rv(f, g, y, o);
    return;
  }
  dv(f, g, y, o);
}, sv = (f, g, y) => {
  const o = f === "" ? g : um(g, f);
  o.classGroupId = y;
}, rv = (f, g, y, o) => {
  if (mv(f)) {
    Uf(f(o), g, y, o);
    return;
  }
  g.validators === null && (g.validators = []), g.validators.push(av(y, f));
}, dv = (f, g, y, o) => {
  const O = Object.entries(f), D = O.length;
  for (let C = 0; C < D; C++) {
    const [B, M] = O[C];
    Uf(M, um(g, B), y, o);
  }
}, um = (f, g) => {
  let y = f;
  const o = g.split(li), O = o.length;
  for (let D = 0; D < O; D++) {
    const C = o[D];
    let B = y.nextPart.get(C);
    B || (B = em(), y.nextPart.set(C, B)), y = B;
  }
  return y;
}, mv = (f) => "isThemeGetter" in f && f.isThemeGetter === !0, yv = (f) => {
  if (f < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let g = 0, y = /* @__PURE__ */ Object.create(null), o = /* @__PURE__ */ Object.create(null);
  const O = (D, C) => {
    y[D] = C, g++, g > f && (g = 0, o = y, y = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(D) {
      let C = y[D];
      if (C !== void 0)
        return C;
      if ((C = o[D]) !== void 0)
        return O(D, C), C;
    },
    set(D, C) {
      D in y ? y[D] = C : O(D, C);
    }
  };
}, Mf = "!", Ld = ":", vv = [], Kd = (f, g, y, o, O) => ({
  modifiers: f,
  hasImportantModifier: g,
  baseClassName: y,
  maybePostfixModifierPosition: o,
  isExternal: O
}), hv = (f) => {
  const {
    prefix: g,
    experimentalParseClassName: y
  } = f;
  let o = (O) => {
    const D = [];
    let C = 0, B = 0, M = 0, S;
    const X = O.length;
    for (let fl = 0; fl < X; fl++) {
      const vl = O[fl];
      if (C === 0 && B === 0) {
        if (vl === Ld) {
          D.push(O.slice(M, fl)), M = fl + 1;
          continue;
        }
        if (vl === "/") {
          S = fl;
          continue;
        }
      }
      vl === "[" ? C++ : vl === "]" ? C-- : vl === "(" ? B++ : vl === ")" && B--;
    }
    const H = D.length === 0 ? O : O.slice(M);
    let J = H, El = !1;
    H.endsWith(Mf) ? (J = H.slice(0, -1), El = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      H.startsWith(Mf) && (J = H.slice(1), El = !0)
    );
    const pl = S && S > M ? S - M : void 0;
    return Kd(D, El, J, pl);
  };
  if (g) {
    const O = g + Ld, D = o;
    o = (C) => C.startsWith(O) ? D(C.slice(O.length)) : Kd(vv, !1, C, void 0, !0);
  }
  if (y) {
    const O = o;
    o = (D) => y({
      className: D,
      parseClassName: O
    });
  }
  return o;
}, gv = (f) => {
  const g = /* @__PURE__ */ new Map();
  return f.orderSensitiveModifiers.forEach((y, o) => {
    g.set(y, 1e6 + o);
  }), (y) => {
    const o = [];
    let O = [];
    for (let D = 0; D < y.length; D++) {
      const C = y[D], B = C[0] === "[", M = g.has(C);
      B || M ? (O.length > 0 && (O.sort(), o.push(...O), O = []), o.push(C)) : O.push(C);
    }
    return O.length > 0 && (O.sort(), o.push(...O)), o;
  };
}, bv = (f) => ({
  cache: yv(f.cacheSize),
  parseClassName: hv(f),
  sortModifiers: gv(f),
  ...nv(f)
}), Sv = /\s+/, pv = (f, g) => {
  const {
    parseClassName: y,
    getClassGroupId: o,
    getConflictingClassGroupIds: O,
    sortModifiers: D
  } = g, C = [], B = f.trim().split(Sv);
  let M = "";
  for (let S = B.length - 1; S >= 0; S -= 1) {
    const X = B[S], {
      isExternal: H,
      modifiers: J,
      hasImportantModifier: El,
      baseClassName: pl,
      maybePostfixModifierPosition: fl
    } = y(X);
    if (H) {
      M = X + (M.length > 0 ? " " + M : M);
      continue;
    }
    let vl = !!fl, Dl = o(vl ? pl.substring(0, fl) : pl);
    if (!Dl) {
      if (!vl) {
        M = X + (M.length > 0 ? " " + M : M);
        continue;
      }
      if (Dl = o(pl), !Dl) {
        M = X + (M.length > 0 ? " " + M : M);
        continue;
      }
      vl = !1;
    }
    const nt = J.length === 0 ? "" : J.length === 1 ? J[0] : D(J).join(":"), Tl = El ? nt + Mf : nt, ql = Tl + Dl;
    if (C.indexOf(ql) > -1)
      continue;
    C.push(ql);
    const Ll = O(Dl, vl);
    for (let _l = 0; _l < Ll.length; ++_l) {
      const W = Ll[_l];
      C.push(Tl + W);
    }
    M = X + (M.length > 0 ? " " + M : M);
  }
  return M;
}, zv = (...f) => {
  let g = 0, y, o, O = "";
  for (; g < f.length; )
    (y = f[g++]) && (o = nm(y)) && (O && (O += " "), O += o);
  return O;
}, nm = (f) => {
  if (typeof f == "string")
    return f;
  let g, y = "";
  for (let o = 0; o < f.length; o++)
    f[o] && (g = nm(f[o])) && (y && (y += " "), y += g);
  return y;
}, Ev = (f, ...g) => {
  let y, o, O, D;
  const C = (M) => {
    const S = g.reduce((X, H) => H(X), f());
    return y = bv(S), o = y.cache.get, O = y.cache.set, D = B, B(M);
  }, B = (M) => {
    const S = o(M);
    if (S)
      return S;
    const X = pv(M, y);
    return O(M, X), X;
  };
  return D = C, (...M) => D(zv(...M));
}, Av = [], jl = (f) => {
  const g = (y) => y[f] || Av;
  return g.isThemeGetter = !0, g;
}, im = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, cm = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Tv = /^\d+\/\d+$/, _v = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Ov = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Mv = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Dv = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Uv = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, qa = (f) => Tv.test(f), I = (f) => !!f && !Number.isNaN(Number(f)), Ce = (f) => !!f && Number.isInteger(Number(f)), Tf = (f) => f.endsWith("%") && I(f.slice(0, -1)), ae = (f) => _v.test(f), xv = () => !0, Cv = (f) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Ov.test(f) && !Mv.test(f)
), fm = () => !1, Rv = (f) => Dv.test(f), Nv = (f) => Uv.test(f), Hv = (f) => !Y(f) && !G(f), Bv = (f) => Ya(f, rm, fm), Y = (f) => im.test(f), Fe = (f) => Ya(f, dm, Cv), _f = (f) => Ya(f, Xv, I), wd = (f) => Ya(f, om, fm), qv = (f) => Ya(f, sm, Nv), In = (f) => Ya(f, mm, Rv), G = (f) => cm.test(f), Ru = (f) => Ga(f, dm), Yv = (f) => Ga(f, Qv), Jd = (f) => Ga(f, om), Gv = (f) => Ga(f, rm), jv = (f) => Ga(f, sm), Pn = (f) => Ga(f, mm, !0), Ya = (f, g, y) => {
  const o = im.exec(f);
  return o ? o[1] ? g(o[1]) : y(o[2]) : !1;
}, Ga = (f, g, y = !1) => {
  const o = cm.exec(f);
  return o ? o[1] ? g(o[1]) : y : !1;
}, om = (f) => f === "position" || f === "percentage", sm = (f) => f === "image" || f === "url", rm = (f) => f === "length" || f === "size" || f === "bg-size", dm = (f) => f === "length", Xv = (f) => f === "number", Qv = (f) => f === "family-name", mm = (f) => f === "shadow", Zv = () => {
  const f = jl("color"), g = jl("font"), y = jl("text"), o = jl("font-weight"), O = jl("tracking"), D = jl("leading"), C = jl("breakpoint"), B = jl("container"), M = jl("spacing"), S = jl("radius"), X = jl("shadow"), H = jl("inset-shadow"), J = jl("text-shadow"), El = jl("drop-shadow"), pl = jl("blur"), fl = jl("perspective"), vl = jl("aspect"), Dl = jl("ease"), nt = jl("animate"), Tl = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], ql = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], Ll = () => [...ql(), G, Y], _l = () => ["auto", "hidden", "clip", "visible", "scroll"], W = () => ["auto", "contain", "none"], Q = () => [G, Y, M], Cl = () => [qa, "full", "auto", ...Q()], Gt = () => [Ce, "none", "subgrid", G, Y], it = () => ["auto", {
    span: ["full", Ce, G, Y]
  }, Ce, G, Y], Yl = () => [Ce, "auto", G, Y], Rt = () => ["auto", "min", "max", "fr", G, Y], ct = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], Xl = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], z = () => ["auto", ...Q()], R = () => [qa, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...Q()], U = () => [f, G, Y], il = () => [...ql(), Jd, wd, {
    position: [G, Y]
  }], ol = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], d = () => ["auto", "cover", "contain", Gv, Bv, {
    size: [G, Y]
  }], T = () => [Tf, Ru, Fe], x = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    S,
    G,
    Y
  ], N = () => ["", I, Ru, Fe], K = () => ["solid", "dashed", "dotted", "double"], F = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], L = () => [I, Tf, Jd, wd], Ql = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    pl,
    G,
    Y
  ], gl = () => ["none", I, G, Y], Nt = () => ["none", I, G, Y], ue = () => [I, G, Y], ne = () => [qa, "full", ...Q()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [ae],
      breakpoint: [ae],
      color: [xv],
      container: [ae],
      "drop-shadow": [ae],
      ease: ["in", "out", "in-out"],
      font: [Hv],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [ae],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [ae],
      shadow: [ae],
      spacing: ["px", I],
      text: [ae],
      "text-shadow": [ae],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", qa, Y, G, vl]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [I, Y, G, B]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": Tl()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": Tl()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only", "not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: Ll()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: _l()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": _l()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": _l()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: W()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": W()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": W()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Top / Right / Bottom / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: Cl()
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": Cl()
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": Cl()
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: Cl()
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: Cl()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: Cl()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: Cl()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: Cl()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: Cl()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [Ce, "auto", G, Y]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [qa, "full", "auto", B, ...Q()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [I, qa, "auto", "initial", "none", Y]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", I, G, Y]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", I, G, Y]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Ce, "first", "last", "none", G, Y]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": Gt()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: it()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": Yl()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": Yl()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": Gt()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: it()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": Yl()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": Yl()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": Rt()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": Rt()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: Q()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": Q()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": Q()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...ct(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...Xl(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...Xl()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...ct()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...Xl(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...Xl(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": ct()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...Xl(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...Xl()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: Q()
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: Q()
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: Q()
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: Q()
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: Q()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: Q()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: Q()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: Q()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: Q()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: z()
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: z()
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: z()
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: z()
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: z()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: z()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: z()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: z()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: z()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": Q()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": Q()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: R()
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [B, "screen", ...R()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          B,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...R()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          B,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [C]
          },
          ...R()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...R()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...R()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", ...R()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", y, Ru, Fe]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [o, G, _f]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Tf, Y]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Yv, Y, g]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [O, G, Y]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [I, "none", G, _f]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          D,
          ...Q()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", G, Y]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", G, Y]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: U()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: U()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...K(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [I, "from-font", "auto", G, Fe]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: U()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [I, "auto", G, Y]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: Q()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", G, Y]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", G, Y]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: il()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ol()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: d()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Ce, G, Y],
          radial: ["", G, Y],
          conic: [Ce, G, Y]
        }, jv, qv]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: U()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: T()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: T()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: T()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: U()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: U()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: U()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: x()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": x()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": x()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": x()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": x()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": x()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": x()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": x()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": x()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": x()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": x()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": x()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": x()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": x()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": x()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: N()
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": N()
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": N()
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": N()
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": N()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": N()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": N()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": N()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": N()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": N()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": N()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...K(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...K(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: U()
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": U()
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": U()
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": U()
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": U()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": U()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": U()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": U()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": U()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: U()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...K(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [I, G, Y]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", I, Ru, Fe]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: U()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          X,
          Pn,
          In
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: U()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", H, Pn, In]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": U()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: N()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: U()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [I, Fe]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": U()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": N()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": U()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", J, Pn, In]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": U()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [I, G, Y]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...F(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": F()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [I]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": L()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": L()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": U()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": U()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": L()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": L()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": U()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": U()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": L()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": L()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": U()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": U()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": L()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": L()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": U()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": U()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": L()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": L()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": U()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": U()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": L()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": L()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": U()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": U()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": L()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": L()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": U()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": U()
      }],
      "mask-image-radial": [{
        "mask-radial": [G, Y]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": L()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": L()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": U()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": U()
      }],
      "mask-image-radial-shape": [{
        "mask-radial": ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": ql()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [I]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": L()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": L()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": U()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": U()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: il()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: ol()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: d()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", G, Y]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          G,
          Y
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: Ql()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [I, G, Y]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [I, G, Y]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          El,
          Pn,
          In
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": U()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", I, G, Y]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [I, G, Y]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", I, G, Y]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [I, G, Y]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", I, G, Y]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          G,
          Y
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": Ql()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [I, G, Y]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [I, G, Y]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", I, G, Y]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [I, G, Y]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", I, G, Y]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [I, G, Y]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [I, G, Y]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", I, G, Y]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": Q()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": Q()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": Q()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", G, Y]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [I, "initial", G, Y]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", Dl, G, Y]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [I, G, Y]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", nt, G, Y]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [fl, G, Y]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": Ll()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: gl()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": gl()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": gl()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": gl()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: Nt()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": Nt()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": Nt()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": Nt()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: ue()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": ue()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": ue()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [G, Y, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: Ll()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: ne()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": ne()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": ne()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": ne()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: U()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: U()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", G, Y]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": Q()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": Q()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": Q()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": Q()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": Q()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": Q()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": Q()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": Q()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": Q()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": Q()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": Q()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": Q()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": Q()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": Q()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": Q()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": Q()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": Q()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": Q()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", G, Y]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...U()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [I, Ru, Fe, _f]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...U()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["right", "left"],
      "inset-y": ["top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
      px: ["pr", "pl"],
      py: ["pt", "pb"],
      m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
      mx: ["mr", "ml"],
      my: ["mt", "mb"],
      size: ["w", "h"],
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-r", "border-w-l"],
      "border-w-y": ["border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-r", "border-color-l"],
      "border-color-y": ["border-color-t", "border-color-b"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pt", "scroll-pb"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      "font-size": ["leading"]
    },
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, Vv = /* @__PURE__ */ Ev(Zv);
function Lv(...f) {
  return Vv(tm(f));
}
function kd(f, g) {
  if (typeof f == "function")
    return f(g);
  f != null && (f.current = g);
}
function Kv(...f) {
  return (g) => {
    let y = !1;
    const o = f.map((O) => {
      const D = kd(O, g);
      return !y && typeof D == "function" && (y = !0), D;
    });
    if (y)
      return () => {
        for (let O = 0; O < o.length; O++) {
          const D = o[O];
          typeof D == "function" ? D() : kd(f[O], null);
        }
      };
  };
}
var Of = { exports: {} }, Nu = {};
var Wd;
function wv() {
  if (Wd) return Nu;
  Wd = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), g = /* @__PURE__ */ Symbol.for("react.fragment");
  function y(o, O, D) {
    var C = null;
    if (D !== void 0 && (C = "" + D), O.key !== void 0 && (C = "" + O.key), "key" in O) {
      D = {};
      for (var B in O)
        B !== "key" && (D[B] = O[B]);
    } else D = O;
    return O = D.ref, {
      $$typeof: f,
      type: o,
      key: C,
      ref: O !== void 0 ? O : null,
      props: D
    };
  }
  return Nu.Fragment = g, Nu.jsx = y, Nu.jsxs = y, Nu;
}
var $d;
function Jv() {
  return $d || ($d = 1, Of.exports = wv()), Of.exports;
}
var Fd = Jv();
// @__NO_SIDE_EFFECTS__
function kv(f) {
  const g = /* @__PURE__ */ $v(f), y = Al.forwardRef((o, O) => {
    const { children: D, ...C } = o, B = Al.Children.toArray(D), M = B.find(Iv);
    if (M) {
      const S = M.props.children, X = B.map((H) => H === M ? Al.Children.count(S) > 1 ? Al.Children.only(null) : Al.isValidElement(S) ? S.props.children : null : H);
      return /* @__PURE__ */ Fd.jsx(g, { ...C, ref: O, children: Al.isValidElement(S) ? Al.cloneElement(S, void 0, X) : null });
    }
    return /* @__PURE__ */ Fd.jsx(g, { ...C, ref: O, children: D });
  });
  return y.displayName = `${f}.Slot`, y;
}
var Wv = /* @__PURE__ */ kv("Slot");
// @__NO_SIDE_EFFECTS__
function $v(f) {
  const g = Al.forwardRef((y, o) => {
    const { children: O, ...D } = y;
    if (Al.isValidElement(O)) {
      const C = lh(O), B = Pv(D, O.props);
      return O.type !== Al.Fragment && (B.ref = o ? Kv(o, C) : C), Al.cloneElement(O, B);
    }
    return Al.Children.count(O) > 1 ? Al.Children.only(null) : null;
  });
  return g.displayName = `${f}.SlotClone`, g;
}
var Fv = /* @__PURE__ */ Symbol("radix.slottable");
function Iv(f) {
  return Al.isValidElement(f) && typeof f.type == "function" && "__radixId" in f.type && f.type.__radixId === Fv;
}
function Pv(f, g) {
  const y = { ...g };
  for (const o in g) {
    const O = f[o], D = g[o];
    /^on[A-Z]/.test(o) ? O && D ? y[o] = (...B) => {
      const M = D(...B);
      return O(...B), M;
    } : O && (y[o] = O) : o === "style" ? y[o] = { ...O, ...D } : o === "className" && (y[o] = [O, D].filter(Boolean).join(" "));
  }
  return { ...f, ...y };
}
function lh(f) {
  let g = Object.getOwnPropertyDescriptor(f.props, "ref")?.get, y = g && "isReactWarning" in g && g.isReactWarning;
  return y ? f.ref : (g = Object.getOwnPropertyDescriptor(f, "ref")?.get, y = g && "isReactWarning" in g && g.isReactWarning, y ? f.props.ref : f.props.ref || f.ref);
}
const th = tv(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function eh({
  className: f,
  variant: g = "default",
  size: y = "default",
  asChild: o = !1,
  ...O
}) {
  const D = o ? Wv : "button";
  return /* @__PURE__ */ Al.createElement(
    D,
    {
      "data-slot": "button",
      "data-variant": g,
      "data-size": y,
      className: Lv(th({ variant: g, size: y, className: f })),
      ...O
    }
  );
}
function ah({ value: f }) {
  const [g, y] = Al.useState(""), [o, O] = Al.useState("");
  Ct.useEffect(() => {
    const C = Uint8Array.from(atob(f.split(" ")[1]), (B) => B.charCodeAt(0));
    crypto.subtle.digest("SHA-256", C).then((B) => {
      O("SHA256:" + btoa(String.fromCharCode(...new Uint8Array(B))).replace(/=+$/, ""));
    }).catch(() => y("Could not verify fingerprint."));
  }, [f]);
  async function D() {
    try {
      await navigator.clipboard.writeText(f), y("Copied. Paste into My account → SSH keys in the dashboard.");
    } catch {
      y("Select and copy the public key below.");
    }
  }
  return /* @__PURE__ */ Ct.createElement("article", null, /* @__PURE__ */ Ct.createElement("h2", { className: "flex items-center gap-2" }, /* @__PURE__ */ Ct.createElement(lv, { size: 18 }), " SSH access · Slot 9a"), /* @__PURE__ */ Ct.createElement("p", { className: "text-sm text-muted-foreground" }, "Register this public key in Kanidm. Removing the mTLS certificate leaves SSH access active."), /* @__PURE__ */ Ct.createElement("code", { className: "block my-3 break-all select-all text-xs" }, f), /* @__PURE__ */ Ct.createElement("p", { className: "break-all font-mono text-xs" }, o), /* @__PURE__ */ Ct.createElement(eh, { disabled: !o, onClick: D }, /* @__PURE__ */ Ct.createElement(I0, { size: 16 }), "Copy SSH public key"), /* @__PURE__ */ Ct.createElement("p", { "aria-live": "polite" }, g));
}
const uh = K0.createRoot(document.getElementById("ssh-access"));
document.addEventListener("piv-inventory", (f) => {
  const g = f.detail;
  uh.render(g ? /* @__PURE__ */ Ct.createElement(ah, { key: g, value: g }) : null);
});
