function Zy(f) {
  return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f;
}
var Df = { exports: {} }, ce = {};
var Xd;
function Ky() {
  if (Xd) return ce;
  Xd = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.portal"), h = /* @__PURE__ */ Symbol.for("react.fragment"), s = /* @__PURE__ */ Symbol.for("react.strict_mode"), z = /* @__PURE__ */ Symbol.for("react.profiler"), D = /* @__PURE__ */ Symbol.for("react.consumer"), w = /* @__PURE__ */ Symbol.for("react.context"), B = /* @__PURE__ */ Symbol.for("react.forward_ref"), x = /* @__PURE__ */ Symbol.for("react.suspense"), g = /* @__PURE__ */ Symbol.for("react.memo"), j = /* @__PURE__ */ Symbol.for("react.lazy"), q = /* @__PURE__ */ Symbol.for("react.activity"), K = Symbol.iterator;
  function ne(m) {
    return m === null || typeof m != "object" ? null : (m = K && m[K] || m["@@iterator"], typeof m == "function" ? m : null);
  }
  var be = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, re = Object.assign, le = {};
  function se(m, O, R) {
    this.props = m, this.context = O, this.refs = le, this.updater = R || be;
  }
  se.prototype.isReactComponent = {}, se.prototype.setState = function(m, O) {
    if (typeof m != "object" && typeof m != "function" && m != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, m, O, "setState");
  }, se.prototype.forceUpdate = function(m) {
    this.updater.enqueueForceUpdate(this, m, "forceUpdate");
  };
  function Ae() {
  }
  Ae.prototype = se.prototype;
  function Y(m, O, R) {
    this.props = m, this.context = O, this.refs = le, this.updater = R || be;
  }
  var G = Y.prototype = new Ae();
  G.constructor = Y, re(G, se.prototype), G.isPureReactComponent = !0;
  var W = Array.isArray;
  function ee() {
  }
  var J = { H: null, A: null, T: null, S: null }, k = Object.prototype.hasOwnProperty;
  function He(m, O, R) {
    var U = R.ref;
    return {
      $$typeof: f,
      type: m,
      key: O,
      ref: U !== void 0 ? U : null,
      props: R
    };
  }
  function Pe(m, O) {
    return He(m.type, O, m.props);
  }
  function _e(m) {
    return typeof m == "object" && m !== null && m.$$typeof === f;
  }
  function ge(m) {
    var O = { "=": "=0", ":": "=2" };
    return "$" + m.replace(/[=:]/g, function(R) {
      return O[R];
    });
  }
  var pt = /\/+/g;
  function ft(m, O) {
    return typeof m == "object" && m !== null && m.key != null ? ge("" + m.key) : O.toString(36);
  }
  function Ye(m) {
    switch (m.status) {
      case "fulfilled":
        return m.value;
      case "rejected":
        throw m.reason;
      default:
        switch (typeof m.status == "string" ? m.then(ee, ee) : (m.status = "pending", m.then(
          function(O) {
            m.status === "pending" && (m.status = "fulfilled", m.value = O);
          },
          function(O) {
            m.status === "pending" && (m.status = "rejected", m.reason = O);
          }
        )), m.status) {
          case "fulfilled":
            return m.value;
          case "rejected":
            throw m.reason;
        }
    }
    throw m;
  }
  function A(m, O, R, U, I) {
    var ie = typeof m;
    (ie === "undefined" || ie === "boolean") && (m = null);
    var F = !1;
    if (m === null) F = !0;
    else
      switch (ie) {
        case "bigint":
        case "string":
        case "number":
          F = !0;
          break;
        case "object":
          switch (m.$$typeof) {
            case f:
            case y:
              F = !0;
              break;
            case j:
              return F = m._init, A(
                F(m._payload),
                O,
                R,
                U,
                I
              );
          }
      }
    if (F)
      return I = I(m), F = U === "" ? "." + ft(m, 0) : U, W(I) ? (R = "", F != null && (R = F.replace(pt, "$&/") + "/"), A(I, O, R, "", function(T) {
        return T;
      })) : I != null && (_e(I) && (I = Pe(
        I,
        R + (I.key == null || m && m.key === I.key ? "" : ("" + I.key).replace(
          pt,
          "$&/"
        ) + "/") + F
      )), O.push(I)), 1;
    F = 0;
    var je = U === "" ? "." : U + ":";
    if (W(m))
      for (var Me = 0; Me < m.length; Me++)
        U = m[Me], ie = je + ft(U, Me), F += A(
          U,
          O,
          R,
          ie,
          I
        );
    else if (Me = ne(m), typeof Me == "function")
      for (m = Me.call(m), Me = 0; !(U = m.next()).done; )
        U = U.value, ie = je + ft(U, Me++), F += A(
          U,
          O,
          R,
          ie,
          I
        );
    else if (ie === "object") {
      if (typeof m.then == "function")
        return A(
          Ye(m),
          O,
          R,
          U,
          I
        );
      throw O = String(m), Error(
        "Objects are not valid as a React child (found: " + (O === "[object Object]" ? "object with keys {" + Object.keys(m).join(", ") + "}" : O) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return F;
  }
  function H(m, O, R) {
    if (m == null) return m;
    var U = [], I = 0;
    return A(m, U, "", "", function(ie) {
      return O.call(R, ie, I++);
    }), U;
  }
  function C(m) {
    if (m._status === -1) {
      var O = m._result;
      O = O(), O.then(
        function(R) {
          (m._status === 0 || m._status === -1) && (m._status = 1, m._result = R);
        },
        function(R) {
          (m._status === 0 || m._status === -1) && (m._status = 2, m._result = R);
        }
      ), m._status === -1 && (m._status = 0, m._result = O);
    }
    if (m._status === 1) return m._result.default;
    throw m._result;
  }
  var ue = typeof reportError == "function" ? reportError : function(m) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var O = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof m == "object" && m !== null && typeof m.message == "string" ? String(m.message) : String(m),
        error: m
      });
      if (!window.dispatchEvent(O)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", m);
      return;
    }
    console.error(m);
  }, ae = {
    map: H,
    forEach: function(m, O, R) {
      H(
        m,
        function() {
          O.apply(this, arguments);
        },
        R
      );
    },
    count: function(m) {
      var O = 0;
      return H(m, function() {
        O++;
      }), O;
    },
    toArray: function(m) {
      return H(m, function(O) {
        return O;
      }) || [];
    },
    only: function(m) {
      if (!_e(m))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return m;
    }
  };
  return ce.Activity = q, ce.Children = ae, ce.Component = se, ce.Fragment = h, ce.Profiler = z, ce.PureComponent = Y, ce.StrictMode = s, ce.Suspense = x, ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = J, ce.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(m) {
      return J.H.useMemoCache(m);
    }
  }, ce.cache = function(m) {
    return function() {
      return m.apply(null, arguments);
    };
  }, ce.cacheSignal = function() {
    return null;
  }, ce.cloneElement = function(m, O, R) {
    if (m == null)
      throw Error(
        "The argument must be a React element, but you passed " + m + "."
      );
    var U = re({}, m.props), I = m.key;
    if (O != null)
      for (ie in O.key !== void 0 && (I = "" + O.key), O)
        !k.call(O, ie) || ie === "key" || ie === "__self" || ie === "__source" || ie === "ref" && O.ref === void 0 || (U[ie] = O[ie]);
    var ie = arguments.length - 2;
    if (ie === 1) U.children = R;
    else if (1 < ie) {
      for (var F = Array(ie), je = 0; je < ie; je++)
        F[je] = arguments[je + 2];
      U.children = F;
    }
    return He(m.type, I, U);
  }, ce.createContext = function(m) {
    return m = {
      $$typeof: w,
      _currentValue: m,
      _currentValue2: m,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, m.Provider = m, m.Consumer = {
      $$typeof: D,
      _context: m
    }, m;
  }, ce.createElement = function(m, O, R) {
    var U, I = {}, ie = null;
    if (O != null)
      for (U in O.key !== void 0 && (ie = "" + O.key), O)
        k.call(O, U) && U !== "key" && U !== "__self" && U !== "__source" && (I[U] = O[U]);
    var F = arguments.length - 2;
    if (F === 1) I.children = R;
    else if (1 < F) {
      for (var je = Array(F), Me = 0; Me < F; Me++)
        je[Me] = arguments[Me + 2];
      I.children = je;
    }
    if (m && m.defaultProps)
      for (U in F = m.defaultProps, F)
        I[U] === void 0 && (I[U] = F[U]);
    return He(m, ie, I);
  }, ce.createRef = function() {
    return { current: null };
  }, ce.forwardRef = function(m) {
    return { $$typeof: B, render: m };
  }, ce.isValidElement = _e, ce.lazy = function(m) {
    return {
      $$typeof: j,
      _payload: { _status: -1, _result: m },
      _init: C
    };
  }, ce.memo = function(m, O) {
    return {
      $$typeof: g,
      type: m,
      compare: O === void 0 ? null : O
    };
  }, ce.startTransition = function(m) {
    var O = J.T, R = {};
    J.T = R;
    try {
      var U = m(), I = J.S;
      I !== null && I(R, U), typeof U == "object" && U !== null && typeof U.then == "function" && U.then(ee, ue);
    } catch (ie) {
      ue(ie);
    } finally {
      O !== null && R.types !== null && (O.types = R.types), J.T = O;
    }
  }, ce.unstable_useCacheRefresh = function() {
    return J.H.useCacheRefresh();
  }, ce.use = function(m) {
    return J.H.use(m);
  }, ce.useActionState = function(m, O, R) {
    return J.H.useActionState(m, O, R);
  }, ce.useCallback = function(m, O) {
    return J.H.useCallback(m, O);
  }, ce.useContext = function(m) {
    return J.H.useContext(m);
  }, ce.useDebugValue = function() {
  }, ce.useDeferredValue = function(m, O) {
    return J.H.useDeferredValue(m, O);
  }, ce.useEffect = function(m, O) {
    return J.H.useEffect(m, O);
  }, ce.useEffectEvent = function(m) {
    return J.H.useEffectEvent(m);
  }, ce.useId = function() {
    return J.H.useId();
  }, ce.useImperativeHandle = function(m, O, R) {
    return J.H.useImperativeHandle(m, O, R);
  }, ce.useInsertionEffect = function(m, O) {
    return J.H.useInsertionEffect(m, O);
  }, ce.useLayoutEffect = function(m, O) {
    return J.H.useLayoutEffect(m, O);
  }, ce.useMemo = function(m, O) {
    return J.H.useMemo(m, O);
  }, ce.useOptimistic = function(m, O) {
    return J.H.useOptimistic(m, O);
  }, ce.useReducer = function(m, O, R) {
    return J.H.useReducer(m, O, R);
  }, ce.useRef = function(m) {
    return J.H.useRef(m);
  }, ce.useState = function(m) {
    return J.H.useState(m);
  }, ce.useSyncExternalStore = function(m, O, R) {
    return J.H.useSyncExternalStore(
      m,
      O,
      R
    );
  }, ce.useTransition = function() {
    return J.H.useTransition();
  }, ce.version = "19.2.3", ce;
}
var Qd;
function Gf() {
  return Qd || (Qd = 1, Df.exports = Ky()), Df.exports;
}
var P = Gf();
const r = /* @__PURE__ */ Zy(P);
var Uf = { exports: {} }, Zn = {}, Rf = { exports: {} }, Hf = {};
var Ld;
function Jy() {
  return Ld || (Ld = 1, (function(f) {
    function y(A, H) {
      var C = A.length;
      A.push(H);
      e: for (; 0 < C; ) {
        var ue = C - 1 >>> 1, ae = A[ue];
        if (0 < z(ae, H))
          A[ue] = H, A[C] = ae, C = ue;
        else break e;
      }
    }
    function h(A) {
      return A.length === 0 ? null : A[0];
    }
    function s(A) {
      if (A.length === 0) return null;
      var H = A[0], C = A.pop();
      if (C !== H) {
        A[0] = C;
        e: for (var ue = 0, ae = A.length, m = ae >>> 1; ue < m; ) {
          var O = 2 * (ue + 1) - 1, R = A[O], U = O + 1, I = A[U];
          if (0 > z(R, C))
            U < ae && 0 > z(I, R) ? (A[ue] = I, A[U] = C, ue = U) : (A[ue] = R, A[O] = C, ue = O);
          else if (U < ae && 0 > z(I, C))
            A[ue] = I, A[U] = C, ue = U;
          else break e;
        }
      }
      return H;
    }
    function z(A, H) {
      var C = A.sortIndex - H.sortIndex;
      return C !== 0 ? C : A.id - H.id;
    }
    if (f.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var D = performance;
      f.unstable_now = function() {
        return D.now();
      };
    } else {
      var w = Date, B = w.now();
      f.unstable_now = function() {
        return w.now() - B;
      };
    }
    var x = [], g = [], j = 1, q = null, K = 3, ne = !1, be = !1, re = !1, le = !1, se = typeof setTimeout == "function" ? setTimeout : null, Ae = typeof clearTimeout == "function" ? clearTimeout : null, Y = typeof setImmediate < "u" ? setImmediate : null;
    function G(A) {
      for (var H = h(g); H !== null; ) {
        if (H.callback === null) s(g);
        else if (H.startTime <= A)
          s(g), H.sortIndex = H.expirationTime, y(x, H);
        else break;
        H = h(g);
      }
    }
    function W(A) {
      if (re = !1, G(A), !be)
        if (h(x) !== null)
          be = !0, ee || (ee = !0, ge());
        else {
          var H = h(g);
          H !== null && Ye(W, H.startTime - A);
        }
    }
    var ee = !1, J = -1, k = 5, He = -1;
    function Pe() {
      return le ? !0 : !(f.unstable_now() - He < k);
    }
    function _e() {
      if (le = !1, ee) {
        var A = f.unstable_now();
        He = A;
        var H = !0;
        try {
          e: {
            be = !1, re && (re = !1, Ae(J), J = -1), ne = !0;
            var C = K;
            try {
              t: {
                for (G(A), q = h(x); q !== null && !(q.expirationTime > A && Pe()); ) {
                  var ue = q.callback;
                  if (typeof ue == "function") {
                    q.callback = null, K = q.priorityLevel;
                    var ae = ue(
                      q.expirationTime <= A
                    );
                    if (A = f.unstable_now(), typeof ae == "function") {
                      q.callback = ae, G(A), H = !0;
                      break t;
                    }
                    q === h(x) && s(x), G(A);
                  } else s(x);
                  q = h(x);
                }
                if (q !== null) H = !0;
                else {
                  var m = h(g);
                  m !== null && Ye(
                    W,
                    m.startTime - A
                  ), H = !1;
                }
              }
              break e;
            } finally {
              q = null, K = C, ne = !1;
            }
            H = void 0;
          }
        } finally {
          H ? ge() : ee = !1;
        }
      }
    }
    var ge;
    if (typeof Y == "function")
      ge = function() {
        Y(_e);
      };
    else if (typeof MessageChannel < "u") {
      var pt = new MessageChannel(), ft = pt.port2;
      pt.port1.onmessage = _e, ge = function() {
        ft.postMessage(null);
      };
    } else
      ge = function() {
        se(_e, 0);
      };
    function Ye(A, H) {
      J = se(function() {
        A(f.unstable_now());
      }, H);
    }
    f.unstable_IdlePriority = 5, f.unstable_ImmediatePriority = 1, f.unstable_LowPriority = 4, f.unstable_NormalPriority = 3, f.unstable_Profiling = null, f.unstable_UserBlockingPriority = 2, f.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, f.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : k = 0 < A ? Math.floor(1e3 / A) : 5;
    }, f.unstable_getCurrentPriorityLevel = function() {
      return K;
    }, f.unstable_next = function(A) {
      switch (K) {
        case 1:
        case 2:
        case 3:
          var H = 3;
          break;
        default:
          H = K;
      }
      var C = K;
      K = H;
      try {
        return A();
      } finally {
        K = C;
      }
    }, f.unstable_requestPaint = function() {
      le = !0;
    }, f.unstable_runWithPriority = function(A, H) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var C = K;
      K = A;
      try {
        return H();
      } finally {
        K = C;
      }
    }, f.unstable_scheduleCallback = function(A, H, C) {
      var ue = f.unstable_now();
      switch (typeof C == "object" && C !== null ? (C = C.delay, C = typeof C == "number" && 0 < C ? ue + C : ue) : C = ue, A) {
        case 1:
          var ae = -1;
          break;
        case 2:
          ae = 250;
          break;
        case 5:
          ae = 1073741823;
          break;
        case 4:
          ae = 1e4;
          break;
        default:
          ae = 5e3;
      }
      return ae = C + ae, A = {
        id: j++,
        callback: H,
        priorityLevel: A,
        startTime: C,
        expirationTime: ae,
        sortIndex: -1
      }, C > ue ? (A.sortIndex = C, y(g, A), h(x) === null && A === h(g) && (re ? (Ae(J), J = -1) : re = !0, Ye(W, C - ue))) : (A.sortIndex = ae, y(x, A), be || ne || (be = !0, ee || (ee = !0, ge()))), A;
    }, f.unstable_shouldYield = Pe, f.unstable_wrapCallback = function(A) {
      var H = K;
      return function() {
        var C = K;
        K = H;
        try {
          return A.apply(this, arguments);
        } finally {
          K = C;
        }
      };
    };
  })(Hf)), Hf;
}
var Vd;
function Wy() {
  return Vd || (Vd = 1, Rf.exports = Jy()), Rf.exports;
}
var wf = { exports: {} }, st = {};
var Zd;
function $y() {
  if (Zd) return st;
  Zd = 1;
  var f = Gf();
  function y(x) {
    var g = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        g += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + x + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function h() {
  }
  var s = {
    d: {
      f: h,
      r: function() {
        throw Error(y(522));
      },
      D: h,
      C: h,
      L: h,
      m: h,
      X: h,
      S: h,
      M: h
    },
    p: 0,
    findDOMNode: null
  }, z = /* @__PURE__ */ Symbol.for("react.portal");
  function D(x, g, j) {
    var q = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: z,
      key: q == null ? null : "" + q,
      children: x,
      containerInfo: g,
      implementation: j
    };
  }
  var w = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function B(x, g) {
    if (x === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return st.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, st.createPortal = function(x, g) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(y(299));
    return D(x, g, null, j);
  }, st.flushSync = function(x) {
    var g = w.T, j = s.p;
    try {
      if (w.T = null, s.p = 2, x) return x();
    } finally {
      w.T = g, s.p = j, s.d.f();
    }
  }, st.preconnect = function(x, g) {
    typeof x == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, s.d.C(x, g));
  }, st.prefetchDNS = function(x) {
    typeof x == "string" && s.d.D(x);
  }, st.preinit = function(x, g) {
    if (typeof x == "string" && g && typeof g.as == "string") {
      var j = g.as, q = B(j, g.crossOrigin), K = typeof g.integrity == "string" ? g.integrity : void 0, ne = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      j === "style" ? s.d.S(
        x,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: q,
          integrity: K,
          fetchPriority: ne
        }
      ) : j === "script" && s.d.X(x, {
        crossOrigin: q,
        integrity: K,
        fetchPriority: ne,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, st.preinitModule = function(x, g) {
    if (typeof x == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var j = B(
            g.as,
            g.crossOrigin
          );
          s.d.M(x, {
            crossOrigin: j,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0
          });
        }
      } else g == null && s.d.M(x);
  }, st.preload = function(x, g) {
    if (typeof x == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var j = g.as, q = B(j, g.crossOrigin);
      s.d.L(x, j, {
        crossOrigin: q,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, st.preloadModule = function(x, g) {
    if (typeof x == "string")
      if (g) {
        var j = B(g.as, g.crossOrigin);
        s.d.m(x, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: j,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0
        });
      } else s.d.m(x);
  }, st.requestFormReset = function(x) {
    s.d.r(x);
  }, st.unstable_batchedUpdates = function(x, g) {
    return x(g);
  }, st.useFormState = function(x, g, j) {
    return w.H.useFormState(x, g, j);
  }, st.useFormStatus = function() {
    return w.H.useHostTransitionStatus();
  }, st.version = "19.2.3", st;
}
var Kd;
function Fy() {
  if (Kd) return wf.exports;
  Kd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (y) {
        console.error(y);
      }
  }
  return f(), wf.exports = $y(), wf.exports;
}
var Jd;
function Iy() {
  if (Jd) return Zn;
  Jd = 1;
  var f = Wy(), y = Gf(), h = Fy();
  function s(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function z(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function D(e) {
    var t = e, l = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (l = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? l : null;
  }
  function w(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function B(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function x(e) {
    if (D(e) !== e)
      throw Error(s(188));
  }
  function g(e) {
    var t = e.alternate;
    if (!t) {
      if (t = D(e), t === null) throw Error(s(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return x(n), e;
          if (u === a) return x(n), t;
          u = u.sibling;
        }
        throw Error(s(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var i = !1, c = n.child; c; ) {
          if (c === l) {
            i = !0, l = n, a = u;
            break;
          }
          if (c === a) {
            i = !0, a = n, l = u;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = u.child; c; ) {
            if (c === l) {
              i = !0, l = u, a = n;
              break;
            }
            if (c === a) {
              i = !0, a = u, l = n;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(s(189));
        }
      }
      if (l.alternate !== a) throw Error(s(190));
    }
    if (l.tag !== 3) throw Error(s(188));
    return l.stateNode.current === l ? e : t;
  }
  function j(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = j(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var q = Object.assign, K = /* @__PURE__ */ Symbol.for("react.element"), ne = /* @__PURE__ */ Symbol.for("react.transitional.element"), be = /* @__PURE__ */ Symbol.for("react.portal"), re = /* @__PURE__ */ Symbol.for("react.fragment"), le = /* @__PURE__ */ Symbol.for("react.strict_mode"), se = /* @__PURE__ */ Symbol.for("react.profiler"), Ae = /* @__PURE__ */ Symbol.for("react.consumer"), Y = /* @__PURE__ */ Symbol.for("react.context"), G = /* @__PURE__ */ Symbol.for("react.forward_ref"), W = /* @__PURE__ */ Symbol.for("react.suspense"), ee = /* @__PURE__ */ Symbol.for("react.suspense_list"), J = /* @__PURE__ */ Symbol.for("react.memo"), k = /* @__PURE__ */ Symbol.for("react.lazy"), He = /* @__PURE__ */ Symbol.for("react.activity"), Pe = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), _e = Symbol.iterator;
  function ge(e) {
    return e === null || typeof e != "object" ? null : (e = _e && e[_e] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var pt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function ft(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === pt ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case re:
        return "Fragment";
      case se:
        return "Profiler";
      case le:
        return "StrictMode";
      case W:
        return "Suspense";
      case ee:
        return "SuspenseList";
      case He:
        return "Activity";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case be:
          return "Portal";
        case Y:
          return e.displayName || "Context";
        case Ae:
          return (e._context.displayName || "Context") + ".Consumer";
        case G:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case J:
          return t = e.displayName || null, t !== null ? t : ft(e.type) || "Memo";
        case k:
          t = e._payload, e = e._init;
          try {
            return ft(e(t));
          } catch {
          }
      }
    return null;
  }
  var Ye = Array.isArray, A = y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, H = h.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, C = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ue = [], ae = -1;
  function m(e) {
    return { current: e };
  }
  function O(e) {
    0 > ae || (e.current = ue[ae], ue[ae] = null, ae--);
  }
  function R(e, t) {
    ae++, ue[ae] = e.current, e.current = t;
  }
  var U = m(null), I = m(null), ie = m(null), F = m(null);
  function je(e, t) {
    switch (R(ie, t), R(I, e), R(U, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? rd(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = rd(t), e = dd(t, e);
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
    O(U), R(U, e);
  }
  function Me() {
    O(U), O(I), O(ie);
  }
  function T(e) {
    e.memoizedState !== null && R(F, e);
    var t = U.current, l = dd(t, e.type);
    t !== l && (R(I, e), R(U, l));
  }
  function X(e) {
    I.current === e && (O(U), O(I)), F.current === e && (O(F), Xn._currentValue = C);
  }
  var Se, Ze;
  function et(e) {
    if (Se === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Se = t && t[1] || "", Ze = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Se + e + Ze;
  }
  var Mt = !1;
  function Lt(e, t) {
    if (!e || Mt) return "";
    Mt = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var M = function() {
                throw Error();
              };
              if (Object.defineProperty(M.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(M, []);
                } catch (E) {
                  var S = E;
                }
                Reflect.construct(e, [], M);
              } else {
                try {
                  M.call();
                } catch (E) {
                  S = E;
                }
                e.call(M.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (E) {
                S = E;
              }
              (M = e()) && typeof M.catch == "function" && M.catch(function() {
              });
            }
          } catch (E) {
            if (E && S && typeof E.stack == "string")
              return [E.stack, S.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), i = u[0], c = u[1];
      if (i && c) {
        var o = i.split(`
`), b = c.split(`
`);
        for (n = a = 0; a < o.length && !o[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < b.length && !b[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === o.length || n === b.length)
          for (a = o.length - 1, n = b.length - 1; 1 <= a && 0 <= n && o[a] !== b[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (o[a] !== b[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || o[a] !== b[n]) {
                  var _ = `
` + o[a].replace(" at new ", " at ");
                  return e.displayName && _.includes("<anonymous>") && (_ = _.replace("<anonymous>", e.displayName)), _;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      Mt = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? et(l) : "";
  }
  function Ge(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return et(e.type);
      case 16:
        return et("Lazy");
      case 13:
        return e.child !== t && t !== null ? et("Suspense Fallback") : et("Suspense");
      case 19:
        return et("SuspenseList");
      case 0:
      case 15:
        return Lt(e.type, !1);
      case 11:
        return Lt(e.type.render, !1);
      case 1:
        return Lt(e.type, !0);
      case 31:
        return et("Activity");
      default:
        return "";
    }
  }
  function hl(e) {
    try {
      var t = "", l = null;
      do
        t += Ge(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var $a = Object.prototype.hasOwnProperty, Ct = f.unstable_scheduleCallback, Fa = f.unstable_cancelCallback, gi = f.unstable_shouldYield, Ia = f.unstable_requestPaint, bt = f.unstable_now, xm = f.unstable_getCurrentPriorityLevel, Xf = f.unstable_ImmediatePriority, Qf = f.unstable_UserBlockingPriority, $n = f.unstable_NormalPriority, Om = f.unstable_LowPriority, Lf = f.unstable_IdlePriority, Nm = f.log, Mm = f.unstable_setDisableYieldValue, Pa = null, St = null;
  function yl(e) {
    if (typeof Nm == "function" && Mm(e), St && typeof St.setStrictMode == "function")
      try {
        St.setStrictMode(Pa, e);
      } catch {
      }
  }
  var Et = Math.clz32 ? Math.clz32 : Um, Cm = Math.log, Dm = Math.LN2;
  function Um(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Cm(e) / Dm | 0) | 0;
  }
  var Fn = 256, In = 262144, Pn = 4194304;
  function Xl(e) {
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
  function eu(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = e.suspendedLanes, i = e.pingedLanes;
    e = e.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~u, a !== 0 ? n = Xl(a) : (i &= c, i !== 0 ? n = Xl(i) : l || (l = c & ~e, l !== 0 && (n = Xl(l))))) : (c = a & ~u, c !== 0 ? n = Xl(c) : i !== 0 ? n = Xl(i) : l || (l = a & ~e, l !== 0 && (n = Xl(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & u) === 0 && (u = n & -n, l = t & -t, u >= l || u === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function en(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Rm(e, t) {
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
  function Vf() {
    var e = Pn;
    return Pn <<= 1, (Pn & 62914560) === 0 && (Pn = 4194304), e;
  }
  function pi(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function tn(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Hm(e, t, l, a, n, u) {
    var i = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var c = e.entanglements, o = e.expirationTimes, b = e.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var _ = 31 - Et(l), M = 1 << _;
      c[_] = 0, o[_] = -1;
      var S = b[_];
      if (S !== null)
        for (b[_] = null, _ = 0; _ < S.length; _++) {
          var E = S[_];
          E !== null && (E.lane &= -536870913);
        }
      l &= ~M;
    }
    a !== 0 && Zf(e, a, 0), u !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(i & ~t));
  }
  function Zf(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Et(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function Kf(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - Et(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function Jf(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : bi(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function bi(e) {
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
  function Si(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Wf() {
    var e = H.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : wd(e.type));
  }
  function $f(e, t) {
    var l = H.p;
    try {
      return H.p = e, t();
    } finally {
      H.p = l;
    }
  }
  var vl = Math.random().toString(36).slice(2), at = "__reactFiber$" + vl, rt = "__reactProps$" + vl, sa = "__reactContainer$" + vl, Ei = "__reactEvents$" + vl, wm = "__reactListeners$" + vl, Bm = "__reactHandles$" + vl, Ff = "__reactResources$" + vl, ln = "__reactMarker$" + vl;
  function zi(e) {
    delete e[at], delete e[rt], delete e[Ei], delete e[wm], delete e[Bm];
  }
  function oa(e) {
    var t = e[at];
    if (t) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[sa] || l[at]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = bd(e); e !== null; ) {
            if (l = e[at]) return l;
            e = bd(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function ra(e) {
    if (e = e[at] || e[sa]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function an(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(s(33));
  }
  function da(e) {
    var t = e[Ff];
    return t || (t = e[Ff] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function tt(e) {
    e[ln] = !0;
  }
  var If = /* @__PURE__ */ new Set(), Pf = {};
  function Ql(e, t) {
    ma(e, t), ma(e + "Capture", t);
  }
  function ma(e, t) {
    for (Pf[e] = t, e = 0; e < t.length; e++)
      If.add(t[e]);
  }
  var qm = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), es = {}, ts = {};
  function Ym(e) {
    return $a.call(ts, e) ? !0 : $a.call(es, e) ? !1 : qm.test(e) ? ts[e] = !0 : (es[e] = !0, !1);
  }
  function tu(e, t, l) {
    if (Ym(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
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
        e.setAttribute(t, "" + l);
      }
  }
  function lu(e, t, l) {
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
  function Wt(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, "" + a);
    }
  }
  function Dt(e) {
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
  function ls(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function jm(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(i) {
          l = "" + i, u.call(this, i);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(i) {
          l = "" + i;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Ti(e) {
    if (!e._valueTracker) {
      var t = ls(e) ? "checked" : "value";
      e._valueTracker = jm(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function as(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = ls(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  function au(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  var Gm = /[\n"\\]/g;
  function Ut(e) {
    return e.replace(
      Gm,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ai(e, t, l, a, n, u, i, c) {
    e.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? e.type = i : e.removeAttribute("type"), t != null ? i === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Dt(t)) : e.value !== "" + Dt(t) && (e.value = "" + Dt(t)) : i !== "submit" && i !== "reset" || e.removeAttribute("value"), t != null ? _i(e, i, Dt(t)) : l != null ? _i(e, i, Dt(l)) : a != null && e.removeAttribute("value"), n == null && u != null && (e.defaultChecked = !!u), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? e.name = "" + Dt(c) : e.removeAttribute("name");
  }
  function ns(e, t, l, a, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        Ti(e);
        return;
      }
      l = l != null ? "" + Dt(l) : "", t = t != null ? "" + Dt(t) : l, c || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = c ? e.checked : !!a, e.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.name = i), Ti(e);
  }
  function _i(e, t, l) {
    t === "number" && au(e.ownerDocument) === e || e.defaultValue === "" + l || (e.defaultValue = "" + l);
  }
  function ha(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Dt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, a && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function us(e, t, l) {
    if (t != null && (t = "" + Dt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Dt(l) : "";
  }
  function is(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(s(92));
        if (Ye(a)) {
          if (1 < a.length) throw Error(s(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = Dt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), Ti(e);
  }
  function ya(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var km = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function cs(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || km.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function fs(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(s(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "");
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && cs(e, n, a);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && cs(e, u, t[u]);
  }
  function xi(e) {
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
  var Xm = /* @__PURE__ */ new Map([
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
  ]), Qm = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function nu(e) {
    return Qm.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function $t() {
  }
  var Oi = null;
  function Ni(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var va = null, ga = null;
  function ss(e) {
    var t = ra(e);
    if (t && (e = t.stateNode)) {
      var l = e[rt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Ai(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), t = l.name, l.type === "radio" && t != null) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + Ut(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[rt] || null;
                if (!n) throw Error(s(90));
                Ai(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (t = 0; t < l.length; t++)
              a = l[t], a.form === e.form && as(a);
          }
          break e;
        case "textarea":
          us(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && ha(e, !!l.multiple, t, !1);
      }
    }
  }
  var Mi = !1;
  function os(e, t, l) {
    if (Mi) return e(t, l);
    Mi = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Mi = !1, (va !== null || ga !== null) && (Vu(), va && (t = va, e = ga, ga = va = null, ss(t), e)))
        for (t = 0; t < e.length; t++) ss(e[t]);
    }
  }
  function nn(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[rt] || null;
    if (a === null) return null;
    l = a[t];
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function")
      throw Error(
        s(231, t, typeof l)
      );
    return l;
  }
  var Ft = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ci = !1;
  if (Ft)
    try {
      var un = {};
      Object.defineProperty(un, "passive", {
        get: function() {
          Ci = !0;
        }
      }), window.addEventListener("test", un, un), window.removeEventListener("test", un, un);
    } catch {
      Ci = !1;
    }
  var gl = null, Di = null, uu = null;
  function rs() {
    if (uu) return uu;
    var e, t = Di, l = t.length, a, n = "value" in gl ? gl.value : gl.textContent, u = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var i = l - e;
    for (a = 1; a <= i && t[l - a] === n[u - a]; a++) ;
    return uu = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function iu(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function cu() {
    return !0;
  }
  function ds() {
    return !1;
  }
  function dt(e) {
    function t(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in e)
        e.hasOwnProperty(c) && (l = e[c], this[c] = l ? l(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? cu : ds, this.isPropagationStopped = ds, this;
    }
    return q(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = cu);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = cu);
      },
      persist: function() {
      },
      isPersistent: cu
    }), t;
  }
  var Ll = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, fu = dt(Ll), cn = q({}, Ll, { view: 0, detail: 0 }), Lm = dt(cn), Ui, Ri, fn, su = q({}, cn, {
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
    getModifierState: wi,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== fn && (fn && e.type === "mousemove" ? (Ui = e.screenX - fn.screenX, Ri = e.screenY - fn.screenY) : Ri = Ui = 0, fn = e), Ui);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ri;
    }
  }), ms = dt(su), Vm = q({}, su, { dataTransfer: 0 }), Zm = dt(Vm), Km = q({}, cn, { relatedTarget: 0 }), Hi = dt(Km), Jm = q({}, Ll, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Wm = dt(Jm), $m = q({}, Ll, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Fm = dt($m), Im = q({}, Ll, { data: 0 }), hs = dt(Im), Pm = {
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
  }, eh = {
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
  }, th = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function lh(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = th[e]) ? !!t[e] : !1;
  }
  function wi() {
    return lh;
  }
  var ah = q({}, cn, {
    key: function(e) {
      if (e.key) {
        var t = Pm[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = iu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? eh[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: wi,
    charCode: function(e) {
      return e.type === "keypress" ? iu(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? iu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), nh = dt(ah), uh = q({}, su, {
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
  }), ys = dt(uh), ih = q({}, cn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: wi
  }), ch = dt(ih), fh = q({}, Ll, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), sh = dt(fh), oh = q({}, su, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), rh = dt(oh), dh = q({}, Ll, {
    newState: 0,
    oldState: 0
  }), mh = dt(dh), hh = [9, 13, 27, 32], Bi = Ft && "CompositionEvent" in window, sn = null;
  Ft && "documentMode" in document && (sn = document.documentMode);
  var yh = Ft && "TextEvent" in window && !sn, vs = Ft && (!Bi || sn && 8 < sn && 11 >= sn), gs = " ", ps = !1;
  function bs(e, t) {
    switch (e) {
      case "keyup":
        return hh.indexOf(t.keyCode) !== -1;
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
  function Ss(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var pa = !1;
  function vh(e, t) {
    switch (e) {
      case "compositionend":
        return Ss(t);
      case "keypress":
        return t.which !== 32 ? null : (ps = !0, gs);
      case "textInput":
        return e = t.data, e === gs && ps ? null : e;
      default:
        return null;
    }
  }
  function gh(e, t) {
    if (pa)
      return e === "compositionend" || !Bi && bs(e, t) ? (e = rs(), uu = Di = gl = null, pa = !1, e) : null;
    switch (e) {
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
        return vs && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ph = {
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
  function Es(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ph[e.type] : t === "textarea";
  }
  function zs(e, t, l, a) {
    va ? ga ? ga.push(a) : ga = [a] : va = a, t = Iu(t, "onChange"), 0 < t.length && (l = new fu(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var on = null, rn = null;
  function bh(e) {
    ud(e, 0);
  }
  function ou(e) {
    var t = an(e);
    if (as(t)) return e;
  }
  function Ts(e, t) {
    if (e === "change") return t;
  }
  var As = !1;
  if (Ft) {
    var qi;
    if (Ft) {
      var Yi = "oninput" in document;
      if (!Yi) {
        var _s = document.createElement("div");
        _s.setAttribute("oninput", "return;"), Yi = typeof _s.oninput == "function";
      }
      qi = Yi;
    } else qi = !1;
    As = qi && (!document.documentMode || 9 < document.documentMode);
  }
  function xs() {
    on && (on.detachEvent("onpropertychange", Os), rn = on = null);
  }
  function Os(e) {
    if (e.propertyName === "value" && ou(rn)) {
      var t = [];
      zs(
        t,
        rn,
        e,
        Ni(e)
      ), os(bh, t);
    }
  }
  function Sh(e, t, l) {
    e === "focusin" ? (xs(), on = t, rn = l, on.attachEvent("onpropertychange", Os)) : e === "focusout" && xs();
  }
  function Eh(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return ou(rn);
  }
  function zh(e, t) {
    if (e === "click") return ou(t);
  }
  function Th(e, t) {
    if (e === "input" || e === "change")
      return ou(t);
  }
  function Ah(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var zt = typeof Object.is == "function" ? Object.is : Ah;
  function dn(e, t) {
    if (zt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!$a.call(t, n) || !zt(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function Ns(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ms(e, t) {
    var l = Ns(e);
    e = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = e + l.textContent.length, e <= t && a >= t)
          return { node: l, offset: t - e };
        e = a;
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
      l = Ns(l);
    }
  }
  function Cs(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Cs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ds(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = au(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = au(e.document);
    }
    return t;
  }
  function ji(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var _h = Ft && "documentMode" in document && 11 >= document.documentMode, ba = null, Gi = null, mn = null, ki = !1;
  function Us(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    ki || ba == null || ba !== au(a) || (a = ba, "selectionStart" in a && ji(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), mn && dn(mn, a) || (mn = a, a = Iu(Gi, "onSelect"), 0 < a.length && (t = new fu(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = ba)));
  }
  function Vl(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var Sa = {
    animationend: Vl("Animation", "AnimationEnd"),
    animationiteration: Vl("Animation", "AnimationIteration"),
    animationstart: Vl("Animation", "AnimationStart"),
    transitionrun: Vl("Transition", "TransitionRun"),
    transitionstart: Vl("Transition", "TransitionStart"),
    transitioncancel: Vl("Transition", "TransitionCancel"),
    transitionend: Vl("Transition", "TransitionEnd")
  }, Xi = {}, Rs = {};
  Ft && (Rs = document.createElement("div").style, "AnimationEvent" in window || (delete Sa.animationend.animation, delete Sa.animationiteration.animation, delete Sa.animationstart.animation), "TransitionEvent" in window || delete Sa.transitionend.transition);
  function Zl(e) {
    if (Xi[e]) return Xi[e];
    if (!Sa[e]) return e;
    var t = Sa[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Rs)
        return Xi[e] = t[l];
    return e;
  }
  var Hs = Zl("animationend"), ws = Zl("animationiteration"), Bs = Zl("animationstart"), xh = Zl("transitionrun"), Oh = Zl("transitionstart"), Nh = Zl("transitioncancel"), qs = Zl("transitionend"), Ys = /* @__PURE__ */ new Map(), Qi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Qi.push("scrollEnd");
  function kt(e, t) {
    Ys.set(e, t), Ql(t, [e]);
  }
  var ru = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, Rt = [], Ea = 0, Li = 0;
  function du() {
    for (var e = Ea, t = Li = Ea = 0; t < e; ) {
      var l = Rt[t];
      Rt[t++] = null;
      var a = Rt[t];
      Rt[t++] = null;
      var n = Rt[t];
      Rt[t++] = null;
      var u = Rt[t];
      if (Rt[t++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && js(l, n, u);
    }
  }
  function mu(e, t, l, a) {
    Rt[Ea++] = e, Rt[Ea++] = t, Rt[Ea++] = l, Rt[Ea++] = a, Li |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Vi(e, t, l, a) {
    return mu(e, t, l, a), hu(e);
  }
  function Kl(e, t) {
    return mu(e, null, null, t), hu(e);
  }
  function js(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = e.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (n = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, n && t !== null && (n = 31 - Et(l), e = u.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), u) : null;
  }
  function hu(e) {
    if (50 < wn)
      throw wn = 0, ef = null, Error(s(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var za = {};
  function Mh(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Tt(e, t, l, a) {
    return new Mh(e, t, l, a);
  }
  function Zi(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function It(e, t) {
    var l = e.alternate;
    return l === null ? (l = Tt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 65011712, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function Gs(e, t) {
    e.flags &= 65011714;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function yu(e, t, l, a, n, u) {
    var i = 0;
    if (a = e, typeof e == "function") Zi(e) && (i = 1);
    else if (typeof e == "string")
      i = Hy(
        e,
        l,
        U.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (e) {
        case He:
          return e = Tt(31, l, t, n), e.elementType = He, e.lanes = u, e;
        case re:
          return Jl(l.children, n, u, t);
        case le:
          i = 8, n |= 24;
          break;
        case se:
          return e = Tt(12, l, t, n | 2), e.elementType = se, e.lanes = u, e;
        case W:
          return e = Tt(13, l, t, n), e.elementType = W, e.lanes = u, e;
        case ee:
          return e = Tt(19, l, t, n), e.elementType = ee, e.lanes = u, e;
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case Y:
                i = 10;
                break e;
              case Ae:
                i = 9;
                break e;
              case G:
                i = 11;
                break e;
              case J:
                i = 14;
                break e;
              case k:
                i = 16, a = null;
                break e;
            }
          i = 29, l = Error(
            s(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Tt(i, l, t, n), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function Jl(e, t, l, a) {
    return e = Tt(7, e, a, t), e.lanes = l, e;
  }
  function Ki(e, t, l) {
    return e = Tt(6, e, null, t), e.lanes = l, e;
  }
  function ks(e) {
    var t = Tt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Ji(e, t, l) {
    return t = Tt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = l, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Xs = /* @__PURE__ */ new WeakMap();
  function Ht(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Xs.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: hl(t)
      }, Xs.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: hl(t)
    };
  }
  var Ta = [], Aa = 0, vu = null, hn = 0, wt = [], Bt = 0, pl = null, Vt = 1, Zt = "";
  function Pt(e, t) {
    Ta[Aa++] = hn, Ta[Aa++] = vu, vu = e, hn = t;
  }
  function Qs(e, t, l) {
    wt[Bt++] = Vt, wt[Bt++] = Zt, wt[Bt++] = pl, pl = e;
    var a = Vt;
    e = Zt;
    var n = 32 - Et(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - Et(t) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, Vt = 1 << 32 - Et(t) + n | l << n | a, Zt = u + e;
    } else
      Vt = 1 << u | l << n | a, Zt = e;
  }
  function Wi(e) {
    e.return !== null && (Pt(e, 1), Qs(e, 1, 0));
  }
  function $i(e) {
    for (; e === vu; )
      vu = Ta[--Aa], Ta[Aa] = null, hn = Ta[--Aa], Ta[Aa] = null;
    for (; e === pl; )
      pl = wt[--Bt], wt[Bt] = null, Zt = wt[--Bt], wt[Bt] = null, Vt = wt[--Bt], wt[Bt] = null;
  }
  function Ls(e, t) {
    wt[Bt++] = Vt, wt[Bt++] = Zt, wt[Bt++] = pl, Vt = t.id, Zt = t.overflow, pl = e;
  }
  var nt = null, we = null, pe = !1, bl = null, qt = !1, Fi = Error(s(519));
  function Sl(e) {
    var t = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw yn(Ht(t, e)), Fi;
  }
  function Vs(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[at] = e, t[rt] = a, l) {
      case "dialog":
        he("cancel", t), he("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        he("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < qn.length; l++)
          he(qn[l], t);
        break;
      case "source":
        he("error", t);
        break;
      case "img":
      case "image":
      case "link":
        he("error", t), he("load", t);
        break;
      case "details":
        he("toggle", t);
        break;
      case "input":
        he("invalid", t), ns(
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
        he("invalid", t);
        break;
      case "textarea":
        he("invalid", t), is(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || sd(t.textContent, l) ? (a.popover != null && (he("beforetoggle", t), he("toggle", t)), a.onScroll != null && he("scroll", t), a.onScrollEnd != null && he("scrollend", t), a.onClick != null && (t.onclick = $t), t = !0) : t = !1, t || Sl(e, !0);
  }
  function Zs(e) {
    for (nt = e.return; nt; )
      switch (nt.tag) {
        case 5:
        case 31:
        case 13:
          qt = !1;
          return;
        case 27:
        case 3:
          qt = !0;
          return;
        default:
          nt = nt.return;
      }
  }
  function _a(e) {
    if (e !== nt) return !1;
    if (!pe) return Zs(e), pe = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || vf(e.type, e.memoizedProps)), l = !l), l && we && Sl(e), Zs(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      we = pd(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(317));
      we = pd(e);
    } else
      t === 27 ? (t = we, Hl(e.type) ? (e = Ef, Ef = null, we = e) : we = t) : we = nt ? jt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Wl() {
    we = nt = null, pe = !1;
  }
  function Ii() {
    var e = bl;
    return e !== null && (vt === null ? vt = e : vt.push.apply(
      vt,
      e
    ), bl = null), e;
  }
  function yn(e) {
    bl === null ? bl = [e] : bl.push(e);
  }
  var Pi = m(null), $l = null, el = null;
  function El(e, t, l) {
    R(Pi, t._currentValue), t._currentValue = l;
  }
  function tl(e) {
    e._currentValue = Pi.current, O(Pi);
  }
  function ec(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function tc(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var c = u;
          u = n;
          for (var o = 0; o < t.length; o++)
            if (c.context === t[o]) {
              u.lanes |= l, c = u.alternate, c !== null && (c.lanes |= l), ec(
                u.return,
                l,
                e
              ), a || (i = null);
              break e;
            }
          u = c.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(s(341));
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), ec(i, l, e), i = null;
      } else i = n.child;
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null; ) {
          if (i === e) {
            i = null;
            break;
          }
          if (n = i.sibling, n !== null) {
            n.return = i.return, i = n;
            break;
          }
          i = i.return;
        }
      n = i;
    }
  }
  function xa(e, t, l, a) {
    e = null;
    for (var n = t, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(s(387));
        if (i = i.memoizedProps, i !== null) {
          var c = n.type;
          zt(n.pendingProps.value, i.value) || (e !== null ? e.push(c) : e = [c]);
        }
      } else if (n === F.current) {
        if (i = n.alternate, i === null) throw Error(s(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(Xn) : e = [Xn]);
      }
      n = n.return;
    }
    e !== null && tc(
      t,
      e,
      l,
      a
    ), t.flags |= 262144;
  }
  function gu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!zt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Fl(e) {
    $l = e, el = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function ut(e) {
    return Ks($l, e);
  }
  function pu(e, t) {
    return $l === null && Fl(e), Ks(e, t);
  }
  function Ks(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, el === null) {
      if (e === null) throw Error(s(308));
      el = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else el = el.next = t;
    return l;
  }
  var Ch = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, Dh = f.unstable_scheduleCallback, Uh = f.unstable_NormalPriority, Ke = {
    $$typeof: Y,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function lc() {
    return {
      controller: new Ch(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function vn(e) {
    e.refCount--, e.refCount === 0 && Dh(Uh, function() {
      e.controller.abort();
    });
  }
  var gn = null, ac = 0, Oa = 0, Na = null;
  function Rh(e, t) {
    if (gn === null) {
      var l = gn = [];
      ac = 0, Oa = cf(), Na = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return ac++, t.then(Js, Js), t;
  }
  function Js() {
    if (--ac === 0 && gn !== null) {
      Na !== null && (Na.status = "fulfilled");
      var e = gn;
      gn = null, Oa = 0, Na = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Hh(e, t) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var n = 0; n < l.length; n++) (0, l[n])(t);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var Ws = A.S;
  A.S = function(e, t) {
    Rr = bt(), typeof t == "object" && t !== null && typeof t.then == "function" && Rh(e, t), Ws !== null && Ws(e, t);
  };
  var Il = m(null);
  function nc() {
    var e = Il.current;
    return e !== null ? e : Re.pooledCache;
  }
  function bu(e, t) {
    t === null ? R(Il, Il.current) : R(Il, t.pool);
  }
  function $s() {
    var e = nc();
    return e === null ? null : { parent: Ke._currentValue, pool: e };
  }
  var Ma = Error(s(460)), uc = Error(s(474)), Su = Error(s(542)), Eu = { then: function() {
  } };
  function Fs(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Is(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then($t, $t), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, eo(e), e;
      default:
        if (typeof t.status == "string") t.then($t, $t);
        else {
          if (e = Re, e !== null && 100 < e.shellSuspendCounter)
            throw Error(s(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, eo(e), e;
        }
        throw ea = t, Ma;
    }
  }
  function Pl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (ea = l, Ma) : l;
    }
  }
  var ea = null;
  function Ps() {
    if (ea === null) throw Error(s(459));
    var e = ea;
    return ea = null, e;
  }
  function eo(e) {
    if (e === Ma || e === Su)
      throw Error(s(483));
  }
  var Ca = null, pn = 0;
  function zu(e) {
    var t = pn;
    return pn += 1, Ca === null && (Ca = []), Is(Ca, e, t);
  }
  function bn(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Tu(e, t) {
    throw t.$$typeof === K ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(
      s(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function to(e) {
    function t(v, d) {
      if (e) {
        var p = v.deletions;
        p === null ? (v.deletions = [d], v.flags |= 16) : p.push(d);
      }
    }
    function l(v, d) {
      if (!e) return null;
      for (; d !== null; )
        t(v, d), d = d.sibling;
      return null;
    }
    function a(v) {
      for (var d = /* @__PURE__ */ new Map(); v !== null; )
        v.key !== null ? d.set(v.key, v) : d.set(v.index, v), v = v.sibling;
      return d;
    }
    function n(v, d) {
      return v = It(v, d), v.index = 0, v.sibling = null, v;
    }
    function u(v, d, p) {
      return v.index = p, e ? (p = v.alternate, p !== null ? (p = p.index, p < d ? (v.flags |= 67108866, d) : p) : (v.flags |= 67108866, d)) : (v.flags |= 1048576, d);
    }
    function i(v) {
      return e && v.alternate === null && (v.flags |= 67108866), v;
    }
    function c(v, d, p, N) {
      return d === null || d.tag !== 6 ? (d = Ki(p, v.mode, N), d.return = v, d) : (d = n(d, p), d.return = v, d);
    }
    function o(v, d, p, N) {
      var $ = p.type;
      return $ === re ? _(
        v,
        d,
        p.props.children,
        N,
        p.key
      ) : d !== null && (d.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === k && Pl($) === d.type) ? (d = n(d, p.props), bn(d, p), d.return = v, d) : (d = yu(
        p.type,
        p.key,
        p.props,
        null,
        v.mode,
        N
      ), bn(d, p), d.return = v, d);
    }
    function b(v, d, p, N) {
      return d === null || d.tag !== 4 || d.stateNode.containerInfo !== p.containerInfo || d.stateNode.implementation !== p.implementation ? (d = Ji(p, v.mode, N), d.return = v, d) : (d = n(d, p.children || []), d.return = v, d);
    }
    function _(v, d, p, N, $) {
      return d === null || d.tag !== 7 ? (d = Jl(
        p,
        v.mode,
        N,
        $
      ), d.return = v, d) : (d = n(d, p), d.return = v, d);
    }
    function M(v, d, p) {
      if (typeof d == "string" && d !== "" || typeof d == "number" || typeof d == "bigint")
        return d = Ki(
          "" + d,
          v.mode,
          p
        ), d.return = v, d;
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case ne:
            return p = yu(
              d.type,
              d.key,
              d.props,
              null,
              v.mode,
              p
            ), bn(p, d), p.return = v, p;
          case be:
            return d = Ji(
              d,
              v.mode,
              p
            ), d.return = v, d;
          case k:
            return d = Pl(d), M(v, d, p);
        }
        if (Ye(d) || ge(d))
          return d = Jl(
            d,
            v.mode,
            p,
            null
          ), d.return = v, d;
        if (typeof d.then == "function")
          return M(v, zu(d), p);
        if (d.$$typeof === Y)
          return M(
            v,
            pu(v, d),
            p
          );
        Tu(v, d);
      }
      return null;
    }
    function S(v, d, p, N) {
      var $ = d !== null ? d.key : null;
      if (typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint")
        return $ !== null ? null : c(v, d, "" + p, N);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case ne:
            return p.key === $ ? o(v, d, p, N) : null;
          case be:
            return p.key === $ ? b(v, d, p, N) : null;
          case k:
            return p = Pl(p), S(v, d, p, N);
        }
        if (Ye(p) || ge(p))
          return $ !== null ? null : _(v, d, p, N, null);
        if (typeof p.then == "function")
          return S(
            v,
            d,
            zu(p),
            N
          );
        if (p.$$typeof === Y)
          return S(
            v,
            d,
            pu(v, p),
            N
          );
        Tu(v, p);
      }
      return null;
    }
    function E(v, d, p, N, $) {
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return v = v.get(p) || null, c(d, v, "" + N, $);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case ne:
            return v = v.get(
              N.key === null ? p : N.key
            ) || null, o(d, v, N, $);
          case be:
            return v = v.get(
              N.key === null ? p : N.key
            ) || null, b(d, v, N, $);
          case k:
            return N = Pl(N), E(
              v,
              d,
              p,
              N,
              $
            );
        }
        if (Ye(N) || ge(N))
          return v = v.get(p) || null, _(d, v, N, $, null);
        if (typeof N.then == "function")
          return E(
            v,
            d,
            p,
            zu(N),
            $
          );
        if (N.$$typeof === Y)
          return E(
            v,
            d,
            p,
            pu(d, N),
            $
          );
        Tu(d, N);
      }
      return null;
    }
    function Q(v, d, p, N) {
      for (var $ = null, Ee = null, Z = d, oe = d = 0, ve = null; Z !== null && oe < p.length; oe++) {
        Z.index > oe ? (ve = Z, Z = null) : ve = Z.sibling;
        var ze = S(
          v,
          Z,
          p[oe],
          N
        );
        if (ze === null) {
          Z === null && (Z = ve);
          break;
        }
        e && Z && ze.alternate === null && t(v, Z), d = u(ze, d, oe), Ee === null ? $ = ze : Ee.sibling = ze, Ee = ze, Z = ve;
      }
      if (oe === p.length)
        return l(v, Z), pe && Pt(v, oe), $;
      if (Z === null) {
        for (; oe < p.length; oe++)
          Z = M(v, p[oe], N), Z !== null && (d = u(
            Z,
            d,
            oe
          ), Ee === null ? $ = Z : Ee.sibling = Z, Ee = Z);
        return pe && Pt(v, oe), $;
      }
      for (Z = a(Z); oe < p.length; oe++)
        ve = E(
          Z,
          v,
          oe,
          p[oe],
          N
        ), ve !== null && (e && ve.alternate !== null && Z.delete(
          ve.key === null ? oe : ve.key
        ), d = u(
          ve,
          d,
          oe
        ), Ee === null ? $ = ve : Ee.sibling = ve, Ee = ve);
      return e && Z.forEach(function(jl) {
        return t(v, jl);
      }), pe && Pt(v, oe), $;
    }
    function te(v, d, p, N) {
      if (p == null) throw Error(s(151));
      for (var $ = null, Ee = null, Z = d, oe = d = 0, ve = null, ze = p.next(); Z !== null && !ze.done; oe++, ze = p.next()) {
        Z.index > oe ? (ve = Z, Z = null) : ve = Z.sibling;
        var jl = S(v, Z, ze.value, N);
        if (jl === null) {
          Z === null && (Z = ve);
          break;
        }
        e && Z && jl.alternate === null && t(v, Z), d = u(jl, d, oe), Ee === null ? $ = jl : Ee.sibling = jl, Ee = jl, Z = ve;
      }
      if (ze.done)
        return l(v, Z), pe && Pt(v, oe), $;
      if (Z === null) {
        for (; !ze.done; oe++, ze = p.next())
          ze = M(v, ze.value, N), ze !== null && (d = u(ze, d, oe), Ee === null ? $ = ze : Ee.sibling = ze, Ee = ze);
        return pe && Pt(v, oe), $;
      }
      for (Z = a(Z); !ze.done; oe++, ze = p.next())
        ze = E(Z, v, oe, ze.value, N), ze !== null && (e && ze.alternate !== null && Z.delete(ze.key === null ? oe : ze.key), d = u(ze, d, oe), Ee === null ? $ = ze : Ee.sibling = ze, Ee = ze);
      return e && Z.forEach(function(Vy) {
        return t(v, Vy);
      }), pe && Pt(v, oe), $;
    }
    function Ue(v, d, p, N) {
      if (typeof p == "object" && p !== null && p.type === re && p.key === null && (p = p.props.children), typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case ne:
            e: {
              for (var $ = p.key; d !== null; ) {
                if (d.key === $) {
                  if ($ = p.type, $ === re) {
                    if (d.tag === 7) {
                      l(
                        v,
                        d.sibling
                      ), N = n(
                        d,
                        p.props.children
                      ), N.return = v, v = N;
                      break e;
                    }
                  } else if (d.elementType === $ || typeof $ == "object" && $ !== null && $.$$typeof === k && Pl($) === d.type) {
                    l(
                      v,
                      d.sibling
                    ), N = n(d, p.props), bn(N, p), N.return = v, v = N;
                    break e;
                  }
                  l(v, d);
                  break;
                } else t(v, d);
                d = d.sibling;
              }
              p.type === re ? (N = Jl(
                p.props.children,
                v.mode,
                N,
                p.key
              ), N.return = v, v = N) : (N = yu(
                p.type,
                p.key,
                p.props,
                null,
                v.mode,
                N
              ), bn(N, p), N.return = v, v = N);
            }
            return i(v);
          case be:
            e: {
              for ($ = p.key; d !== null; ) {
                if (d.key === $)
                  if (d.tag === 4 && d.stateNode.containerInfo === p.containerInfo && d.stateNode.implementation === p.implementation) {
                    l(
                      v,
                      d.sibling
                    ), N = n(d, p.children || []), N.return = v, v = N;
                    break e;
                  } else {
                    l(v, d);
                    break;
                  }
                else t(v, d);
                d = d.sibling;
              }
              N = Ji(p, v.mode, N), N.return = v, v = N;
            }
            return i(v);
          case k:
            return p = Pl(p), Ue(
              v,
              d,
              p,
              N
            );
        }
        if (Ye(p))
          return Q(
            v,
            d,
            p,
            N
          );
        if (ge(p)) {
          if ($ = ge(p), typeof $ != "function") throw Error(s(150));
          return p = $.call(p), te(
            v,
            d,
            p,
            N
          );
        }
        if (typeof p.then == "function")
          return Ue(
            v,
            d,
            zu(p),
            N
          );
        if (p.$$typeof === Y)
          return Ue(
            v,
            d,
            pu(v, p),
            N
          );
        Tu(v, p);
      }
      return typeof p == "string" && p !== "" || typeof p == "number" || typeof p == "bigint" ? (p = "" + p, d !== null && d.tag === 6 ? (l(v, d.sibling), N = n(d, p), N.return = v, v = N) : (l(v, d), N = Ki(p, v.mode, N), N.return = v, v = N), i(v)) : l(v, d);
    }
    return function(v, d, p, N) {
      try {
        pn = 0;
        var $ = Ue(
          v,
          d,
          p,
          N
        );
        return Ca = null, $;
      } catch (Z) {
        if (Z === Ma || Z === Su) throw Z;
        var Ee = Tt(29, Z, null, v.mode);
        return Ee.lanes = N, Ee.return = v, Ee;
      }
    };
  }
  var ta = to(!0), lo = to(!1), zl = !1;
  function ic(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function cc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Tl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Al(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Te & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = hu(e), js(e, null, l), t;
    }
    return mu(e, a, t, l), hu(e);
  }
  function Sn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Kf(e, l);
    }
  }
  function fc(e, t) {
    var l = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var i = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = i : u = u.next = i, l = l.next;
        } while (l !== null);
        u === null ? n = u = t : u = u.next = t;
      } else n = u = t;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var sc = !1;
  function En() {
    if (sc) {
      var e = Na;
      if (e !== null) throw e;
    }
  }
  function zn(e, t, l, a) {
    sc = !1;
    var n = e.updateQueue;
    zl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var o = c, b = o.next;
      o.next = null, i === null ? u = b : i.next = b, i = o;
      var _ = e.alternate;
      _ !== null && (_ = _.updateQueue, c = _.lastBaseUpdate, c !== i && (c === null ? _.firstBaseUpdate = b : c.next = b, _.lastBaseUpdate = o));
    }
    if (u !== null) {
      var M = n.baseState;
      i = 0, _ = b = o = null, c = u;
      do {
        var S = c.lane & -536870913, E = S !== c.lane;
        if (E ? (ye & S) === S : (a & S) === S) {
          S !== 0 && S === Oa && (sc = !0), _ !== null && (_ = _.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          e: {
            var Q = e, te = c;
            S = t;
            var Ue = l;
            switch (te.tag) {
              case 1:
                if (Q = te.payload, typeof Q == "function") {
                  M = Q.call(Ue, M, S);
                  break e;
                }
                M = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = te.payload, S = typeof Q == "function" ? Q.call(Ue, M, S) : Q, S == null) break e;
                M = q({}, M, S);
                break e;
              case 2:
                zl = !0;
            }
          }
          S = c.callback, S !== null && (e.flags |= 64, E && (e.flags |= 8192), E = n.callbacks, E === null ? n.callbacks = [S] : E.push(S));
        } else
          E = {
            lane: S,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, _ === null ? (b = _ = E, o = M) : _ = _.next = E, i |= S;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          E = c, c = E.next, E.next = null, n.lastBaseUpdate = E, n.shared.pending = null;
        }
      } while (!0);
      _ === null && (o = M), n.baseState = o, n.firstBaseUpdate = b, n.lastBaseUpdate = _, u === null && (n.shared.lanes = 0), Ml |= i, e.lanes = i, e.memoizedState = M;
    }
  }
  function ao(e, t) {
    if (typeof e != "function")
      throw Error(s(191, e));
    e.call(t);
  }
  function no(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        ao(l[e], t);
  }
  var Da = m(null), Au = m(0);
  function uo(e, t) {
    e = ol, R(Au, e), R(Da, t), ol = e | t.baseLanes;
  }
  function oc() {
    R(Au, ol), R(Da, Da.current);
  }
  function rc() {
    ol = Au.current, O(Da), O(Au);
  }
  var At = m(null), Yt = null;
  function _l(e) {
    var t = e.alternate;
    R(Le, Le.current & 1), R(At, e), Yt === null && (t === null || Da.current !== null || t.memoizedState !== null) && (Yt = e);
  }
  function dc(e) {
    R(Le, Le.current), R(At, e), Yt === null && (Yt = e);
  }
  function io(e) {
    e.tag === 22 ? (R(Le, Le.current), R(At, e), Yt === null && (Yt = e)) : xl();
  }
  function xl() {
    R(Le, Le.current), R(At, At.current);
  }
  function _t(e) {
    O(At), Yt === e && (Yt = null), O(Le);
  }
  var Le = m(0);
  function _u(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || bf(l) || Sf(l)))
          return t;
      } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var ll = 0, fe = null, Ce = null, Je = null, xu = !1, Ua = !1, la = !1, Ou = 0, Tn = 0, Ra = null, wh = 0;
  function ke() {
    throw Error(s(321));
  }
  function mc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!zt(e[l], t[l])) return !1;
    return !0;
  }
  function hc(e, t, l, a, n, u) {
    return ll = u, fe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, A.H = e === null || e.memoizedState === null ? Lo : Mc, la = !1, u = l(a, n), la = !1, Ua && (u = fo(
      t,
      l,
      a,
      n
    )), co(e), u;
  }
  function co(e) {
    A.H = xn;
    var t = Ce !== null && Ce.next !== null;
    if (ll = 0, Je = Ce = fe = null, xu = !1, Tn = 0, Ra = null, t) throw Error(s(300));
    e === null || We || (e = e.dependencies, e !== null && gu(e) && (We = !0));
  }
  function fo(e, t, l, a) {
    fe = e;
    var n = 0;
    do {
      if (Ua && (Ra = null), Tn = 0, Ua = !1, 25 <= n) throw Error(s(301));
      if (n += 1, Je = Ce = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      A.H = Vo, u = t(l, a);
    } while (Ua);
    return u;
  }
  function Bh() {
    var e = A.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? An(t) : t, e = e.useState()[0], (Ce !== null ? Ce.memoizedState : null) !== e && (fe.flags |= 1024), t;
  }
  function yc() {
    var e = Ou !== 0;
    return Ou = 0, e;
  }
  function vc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function gc(e) {
    if (xu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      xu = !1;
    }
    ll = 0, Je = Ce = fe = null, Ua = !1, Tn = Ou = 0, Ra = null;
  }
  function ot() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Je === null ? fe.memoizedState = Je = e : Je = Je.next = e, Je;
  }
  function Ve() {
    if (Ce === null) {
      var e = fe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ce.next;
    var t = Je === null ? fe.memoizedState : Je.next;
    if (t !== null)
      Je = t, Ce = e;
    else {
      if (e === null)
        throw fe.alternate === null ? Error(s(467)) : Error(s(310));
      Ce = e, e = {
        memoizedState: Ce.memoizedState,
        baseState: Ce.baseState,
        baseQueue: Ce.baseQueue,
        queue: Ce.queue,
        next: null
      }, Je === null ? fe.memoizedState = Je = e : Je = Je.next = e;
    }
    return Je;
  }
  function Nu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function An(e) {
    var t = Tn;
    return Tn += 1, Ra === null && (Ra = []), e = Is(Ra, e, t), t = fe, (Je === null ? t.memoizedState : Je.next) === null && (t = t.alternate, A.H = t === null || t.memoizedState === null ? Lo : Mc), e;
  }
  function Mu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return An(e);
      if (e.$$typeof === Y) return ut(e);
    }
    throw Error(s(438, String(e)));
  }
  function pc(e) {
    var t = null, l = fe.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = fe.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Nu(), fe.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = Pe;
    return t.index++, l;
  }
  function al(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Cu(e) {
    var t = Ve();
    return bc(t, Ce, e);
  }
  function bc(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(s(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        n.next = u.next, u.next = i;
      }
      t.baseQueue = n = u, a.pending = null;
    }
    if (u = e.baseState, n === null) e.memoizedState = u;
    else {
      t = n.next;
      var c = i = null, o = null, b = t, _ = !1;
      do {
        var M = b.lane & -536870913;
        if (M !== b.lane ? (ye & M) === M : (ll & M) === M) {
          var S = b.revertLane;
          if (S === 0)
            o !== null && (o = o.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }), M === Oa && (_ = !0);
          else if ((ll & S) === S) {
            b = b.next, S === Oa && (_ = !0);
            continue;
          } else
            M = {
              lane: 0,
              revertLane: b.revertLane,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }, o === null ? (c = o = M, i = u) : o = o.next = M, fe.lanes |= S, Ml |= S;
          M = b.action, la && l(u, M), u = b.hasEagerState ? b.eagerState : l(u, M);
        } else
          S = {
            lane: M,
            revertLane: b.revertLane,
            gesture: b.gesture,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          }, o === null ? (c = o = S, i = u) : o = o.next = S, fe.lanes |= M, Ml |= M;
        b = b.next;
      } while (b !== null && b !== t);
      if (o === null ? i = u : o.next = c, !zt(u, e.memoizedState) && (We = !0, _ && (l = Na, l !== null)))
        throw l;
      e.memoizedState = u, e.baseState = i, e.baseQueue = o, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Sc(e) {
    var t = Ve(), l = t.queue;
    if (l === null) throw Error(s(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, u = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = e(u, i.action), i = i.next;
      while (i !== n);
      zt(u, t.memoizedState) || (We = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function so(e, t, l) {
    var a = fe, n = Ve(), u = pe;
    if (u) {
      if (l === void 0) throw Error(s(407));
      l = l();
    } else l = t();
    var i = !zt(
      (Ce || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, We = !0), n = n.queue, Tc(mo.bind(null, a, n, e), [
      e
    ]), n.getSnapshot !== t || i || Je !== null && Je.memoizedState.tag & 1) {
      if (a.flags |= 2048, Ha(
        9,
        { destroy: void 0 },
        ro.bind(
          null,
          a,
          n,
          l,
          t
        ),
        null
      ), Re === null) throw Error(s(349));
      u || (ll & 127) !== 0 || oo(a, t, l);
    }
    return l;
  }
  function oo(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = fe.updateQueue, t === null ? (t = Nu(), fe.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function ro(e, t, l, a) {
    t.value = l, t.getSnapshot = a, ho(t) && yo(e);
  }
  function mo(e, t, l) {
    return l(function() {
      ho(t) && yo(e);
    });
  }
  function ho(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !zt(e, l);
    } catch {
      return !0;
    }
  }
  function yo(e) {
    var t = Kl(e, 2);
    t !== null && gt(t, e, 2);
  }
  function Ec(e) {
    var t = ot();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), la) {
        yl(!0);
        try {
          l();
        } finally {
          yl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: al,
      lastRenderedState: e
    }, t;
  }
  function vo(e, t, l, a) {
    return e.baseState = l, bc(
      e,
      Ce,
      typeof a == "function" ? a : al
    );
  }
  function qh(e, t, l, a, n) {
    if (Ru(e)) throw Error(s(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          u.listeners.push(i);
        }
      };
      A.T !== null ? l(!0) : u.isTransition = !1, a(u), l = t.pending, l === null ? (u.next = t.pending = u, go(t, u)) : (u.next = l.next, t.pending = l.next = u);
    }
  }
  function go(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var u = A.T, i = {};
      A.T = i;
      try {
        var c = l(n, a), o = A.S;
        o !== null && o(i, c), po(e, t, c);
      } catch (b) {
        zc(e, t, b);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), A.T = u;
      }
    } else
      try {
        u = l(n, a), po(e, t, u);
      } catch (b) {
        zc(e, t, b);
      }
  }
  function po(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        bo(e, t, a);
      },
      function(a) {
        return zc(e, t, a);
      }
    ) : bo(e, t, l);
  }
  function bo(e, t, l) {
    t.status = "fulfilled", t.value = l, So(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, go(e, l)));
  }
  function zc(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, So(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function So(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Eo(e, t) {
    return t;
  }
  function zo(e, t) {
    if (pe) {
      var l = Re.formState;
      if (l !== null) {
        e: {
          var a = fe;
          if (pe) {
            if (we) {
              t: {
                for (var n = we, u = qt; n.nodeType !== 8; ) {
                  if (!u) {
                    n = null;
                    break t;
                  }
                  if (n = jt(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                we = jt(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            Sl(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = ot(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Eo,
      lastRenderedState: t
    }, l.queue = a, l = ko.bind(
      null,
      fe,
      a
    ), a.dispatch = l, a = Ec(!1), u = Nc.bind(
      null,
      fe,
      !1,
      a.queue
    ), a = ot(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = qh.bind(
      null,
      fe,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function To(e) {
    var t = Ve();
    return Ao(t, Ce, e);
  }
  function Ao(e, t, l) {
    if (t = bc(
      e,
      t,
      Eo
    )[0], e = Cu(al)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = An(t);
      } catch (i) {
        throw i === Ma ? Su : i;
      }
    else a = t;
    t = Ve();
    var n = t.queue, u = n.dispatch;
    return l !== t.memoizedState && (fe.flags |= 2048, Ha(
      9,
      { destroy: void 0 },
      Yh.bind(null, n, l),
      null
    )), [a, u, e];
  }
  function Yh(e, t) {
    e.action = t;
  }
  function _o(e) {
    var t = Ve(), l = Ce;
    if (l !== null)
      return Ao(t, l, e);
    Ve(), t = t.memoizedState, l = Ve();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function Ha(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = fe.updateQueue, t === null && (t = Nu(), fe.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function xo() {
    return Ve().memoizedState;
  }
  function Du(e, t, l, a) {
    var n = ot();
    fe.flags |= e, n.memoizedState = Ha(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function Uu(e, t, l, a) {
    var n = Ve();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Ce !== null && a !== null && mc(a, Ce.memoizedState.deps) ? n.memoizedState = Ha(t, u, l, a) : (fe.flags |= e, n.memoizedState = Ha(
      1 | t,
      u,
      l,
      a
    ));
  }
  function Oo(e, t) {
    Du(8390656, 8, e, t);
  }
  function Tc(e, t) {
    Uu(2048, 8, e, t);
  }
  function jh(e) {
    fe.flags |= 4;
    var t = fe.updateQueue;
    if (t === null)
      t = Nu(), fe.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function No(e) {
    var t = Ve().memoizedState;
    return jh({ ref: t, nextImpl: e }), function() {
      if ((Te & 2) !== 0) throw Error(s(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Mo(e, t) {
    return Uu(4, 2, e, t);
  }
  function Co(e, t) {
    return Uu(4, 4, e, t);
  }
  function Do(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function() {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Uo(e, t, l) {
    l = l != null ? l.concat([e]) : null, Uu(4, 4, Do.bind(null, t, e), l);
  }
  function Ac() {
  }
  function Ro(e, t) {
    var l = Ve();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && mc(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function Ho(e, t) {
    var l = Ve();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && mc(t, a[1]))
      return a[0];
    if (a = e(), la) {
      yl(!0);
      try {
        e();
      } finally {
        yl(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function _c(e, t, l) {
    return l === void 0 || (ll & 1073741824) !== 0 && (ye & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = wr(), fe.lanes |= e, Ml |= e, l);
  }
  function wo(e, t, l, a) {
    return zt(l, t) ? l : Da.current !== null ? (e = _c(e, l, a), zt(e, t) || (We = !0), e) : (ll & 42) === 0 || (ll & 1073741824) !== 0 && (ye & 261930) === 0 ? (We = !0, e.memoizedState = l) : (e = wr(), fe.lanes |= e, Ml |= e, t);
  }
  function Bo(e, t, l, a, n) {
    var u = H.p;
    H.p = u !== 0 && 8 > u ? u : 8;
    var i = A.T, c = {};
    A.T = c, Nc(e, !1, t, l);
    try {
      var o = n(), b = A.S;
      if (b !== null && b(c, o), o !== null && typeof o == "object" && typeof o.then == "function") {
        var _ = Hh(
          o,
          a
        );
        _n(
          e,
          t,
          _,
          Nt(e)
        );
      } else
        _n(
          e,
          t,
          a,
          Nt(e)
        );
    } catch (M) {
      _n(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: M },
        Nt()
      );
    } finally {
      H.p = u, i !== null && c.types !== null && (i.types = c.types), A.T = i;
    }
  }
  function Gh() {
  }
  function xc(e, t, l, a) {
    if (e.tag !== 5) throw Error(s(476));
    var n = qo(e).queue;
    Bo(
      e,
      n,
      t,
      C,
      l === null ? Gh : function() {
        return Yo(e), l(a);
      }
    );
  }
  function qo(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: C,
      baseState: C,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: al,
        lastRenderedState: C
      },
      next: null
    };
    var l = {};
    return t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: al,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Yo(e) {
    var t = qo(e);
    t.next === null && (t = e.alternate.memoizedState), _n(
      e,
      t.next.queue,
      {},
      Nt()
    );
  }
  function Oc() {
    return ut(Xn);
  }
  function jo() {
    return Ve().memoizedState;
  }
  function Go() {
    return Ve().memoizedState;
  }
  function kh(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Nt();
          e = Tl(l);
          var a = Al(t, e, l);
          a !== null && (gt(a, t, l), Sn(a, t, l)), t = { cache: lc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Xh(e, t, l) {
    var a = Nt();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ru(e) ? Xo(t, l) : (l = Vi(e, t, l, a), l !== null && (gt(l, e, a), Qo(l, t, a)));
  }
  function ko(e, t, l) {
    var a = Nt();
    _n(e, t, l, a);
  }
  function _n(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Ru(e)) Xo(t, n);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var i = t.lastRenderedState, c = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = c, zt(c, i))
            return mu(e, t, n, 0), Re === null && du(), !1;
        } catch {
        }
      if (l = Vi(e, t, n, a), l !== null)
        return gt(l, e, a), Qo(l, t, a), !0;
    }
    return !1;
  }
  function Nc(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: cf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ru(e)) {
      if (t) throw Error(s(479));
    } else
      t = Vi(
        e,
        l,
        a,
        2
      ), t !== null && gt(t, e, 2);
  }
  function Ru(e) {
    var t = e.alternate;
    return e === fe || t !== null && t === fe;
  }
  function Xo(e, t) {
    Ua = xu = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Qo(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Kf(e, l);
    }
  }
  var xn = {
    readContext: ut,
    use: Mu,
    useCallback: ke,
    useContext: ke,
    useEffect: ke,
    useImperativeHandle: ke,
    useLayoutEffect: ke,
    useInsertionEffect: ke,
    useMemo: ke,
    useReducer: ke,
    useRef: ke,
    useState: ke,
    useDebugValue: ke,
    useDeferredValue: ke,
    useTransition: ke,
    useSyncExternalStore: ke,
    useId: ke,
    useHostTransitionStatus: ke,
    useFormState: ke,
    useActionState: ke,
    useOptimistic: ke,
    useMemoCache: ke,
    useCacheRefresh: ke
  };
  xn.useEffectEvent = ke;
  var Lo = {
    readContext: ut,
    use: Mu,
    useCallback: function(e, t) {
      return ot().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: ut,
    useEffect: Oo,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, Du(
        4194308,
        4,
        Do.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return Du(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Du(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = ot();
      t = t === void 0 ? null : t;
      var a = e();
      if (la) {
        yl(!0);
        try {
          e();
        } finally {
          yl(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = ot();
      if (l !== void 0) {
        var n = l(t);
        if (la) {
          yl(!0);
          try {
            l(t);
          } finally {
            yl(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = Xh.bind(
        null,
        fe,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = ot();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Ec(e);
      var t = e.queue, l = ko.bind(null, fe, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Ac,
    useDeferredValue: function(e, t) {
      var l = ot();
      return _c(l, e, t);
    },
    useTransition: function() {
      var e = Ec(!1);
      return e = Bo.bind(
        null,
        fe,
        e.queue,
        !0,
        !1
      ), ot().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = fe, n = ot();
      if (pe) {
        if (l === void 0)
          throw Error(s(407));
        l = l();
      } else {
        if (l = t(), Re === null)
          throw Error(s(349));
        (ye & 127) !== 0 || oo(a, t, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: t };
      return n.queue = u, Oo(mo.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, Ha(
        9,
        { destroy: void 0 },
        ro.bind(
          null,
          a,
          u,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = ot(), t = Re.identifierPrefix;
      if (pe) {
        var l = Zt, a = Vt;
        l = (a & ~(1 << 32 - Et(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Ou++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = wh++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Oc,
    useFormState: zo,
    useActionState: zo,
    useOptimistic: function(e) {
      var t = ot();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = Nc.bind(
        null,
        fe,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: pc,
    useCacheRefresh: function() {
      return ot().memoizedState = kh.bind(
        null,
        fe
      );
    },
    useEffectEvent: function(e) {
      var t = ot(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((Te & 2) !== 0)
          throw Error(s(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Mc = {
    readContext: ut,
    use: Mu,
    useCallback: Ro,
    useContext: ut,
    useEffect: Tc,
    useImperativeHandle: Uo,
    useInsertionEffect: Mo,
    useLayoutEffect: Co,
    useMemo: Ho,
    useReducer: Cu,
    useRef: xo,
    useState: function() {
      return Cu(al);
    },
    useDebugValue: Ac,
    useDeferredValue: function(e, t) {
      var l = Ve();
      return wo(
        l,
        Ce.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Cu(al)[0], t = Ve().memoizedState;
      return [
        typeof e == "boolean" ? e : An(e),
        t
      ];
    },
    useSyncExternalStore: so,
    useId: jo,
    useHostTransitionStatus: Oc,
    useFormState: To,
    useActionState: To,
    useOptimistic: function(e, t) {
      var l = Ve();
      return vo(l, Ce, e, t);
    },
    useMemoCache: pc,
    useCacheRefresh: Go
  };
  Mc.useEffectEvent = No;
  var Vo = {
    readContext: ut,
    use: Mu,
    useCallback: Ro,
    useContext: ut,
    useEffect: Tc,
    useImperativeHandle: Uo,
    useInsertionEffect: Mo,
    useLayoutEffect: Co,
    useMemo: Ho,
    useReducer: Sc,
    useRef: xo,
    useState: function() {
      return Sc(al);
    },
    useDebugValue: Ac,
    useDeferredValue: function(e, t) {
      var l = Ve();
      return Ce === null ? _c(l, e, t) : wo(
        l,
        Ce.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Sc(al)[0], t = Ve().memoizedState;
      return [
        typeof e == "boolean" ? e : An(e),
        t
      ];
    },
    useSyncExternalStore: so,
    useId: jo,
    useHostTransitionStatus: Oc,
    useFormState: _o,
    useActionState: _o,
    useOptimistic: function(e, t) {
      var l = Ve();
      return Ce !== null ? vo(l, Ce, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: pc,
    useCacheRefresh: Go
  };
  Vo.useEffectEvent = No;
  function Cc(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : q({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Dc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = Nt(), n = Tl(a);
      n.payload = t, l != null && (n.callback = l), t = Al(e, n, a), t !== null && (gt(t, e, a), Sn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Nt(), n = Tl(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = Al(e, n, a), t !== null && (gt(t, e, a), Sn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Nt(), a = Tl(l);
      a.tag = 2, t != null && (a.callback = t), t = Al(e, a, l), t !== null && (gt(t, e, l), Sn(t, e, l));
    }
  };
  function Zo(e, t, l, a, n, u, i) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, i) : t.prototype && t.prototype.isPureReactComponent ? !dn(l, a) || !dn(n, u) : !0;
  }
  function Ko(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Dc.enqueueReplaceState(t, t.state, null);
  }
  function aa(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = q({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function Jo(e) {
    ru(e);
  }
  function Wo(e) {
    console.error(e);
  }
  function $o(e) {
    ru(e);
  }
  function Hu(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Fo(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Uc(e, t, l) {
    return l = Tl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Hu(e, t);
    }, l;
  }
  function Io(e) {
    return e = Tl(e), e.tag = 3, e;
  }
  function Po(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      e.payload = function() {
        return n(u);
      }, e.callback = function() {
        Fo(t, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (e.callback = function() {
      Fo(t, l, a), typeof n != "function" && (Cl === null ? Cl = /* @__PURE__ */ new Set([this]) : Cl.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function Qh(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && xa(
        t,
        l,
        n,
        !0
      ), l = At.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
            return Yt === null ? Zu() : l.alternate === null && Xe === 0 && (Xe = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Eu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), af(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Eu ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), af(e, a, n)), !1;
        }
        throw Error(s(435, l.tag));
      }
      return af(e, a, n), Zu(), !1;
    }
    if (pe)
      return t = At.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== Fi && (e = Error(s(422), { cause: a }), yn(Ht(e, l)))) : (a !== Fi && (t = Error(s(423), {
        cause: a
      }), yn(
        Ht(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = Ht(a, l), n = Uc(
        e.stateNode,
        a,
        n
      ), fc(e, n), Xe !== 4 && (Xe = 2)), !1;
    var u = Error(s(520), { cause: a });
    if (u = Ht(u, l), Hn === null ? Hn = [u] : Hn.push(u), Xe !== 4 && (Xe = 2), t === null) return !0;
    a = Ht(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Uc(l.stateNode, a, e), fc(l, e), !1;
        case 1:
          if (t = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Cl === null || !Cl.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Io(n), Po(
              n,
              e,
              l,
              a
            ), fc(l, n), !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Rc = Error(s(461)), We = !1;
  function it(e, t, l, a) {
    t.child = e === null ? lo(t, null, l, a) : ta(
      t,
      e.child,
      l,
      a
    );
  }
  function er(e, t, l, a, n) {
    l = l.render;
    var u = t.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return Fl(t), a = hc(
      e,
      t,
      l,
      i,
      u,
      n
    ), c = yc(), e !== null && !We ? (vc(e, t, n), nl(e, t, n)) : (pe && c && Wi(t), t.flags |= 1, it(e, t, a, n), t.child);
  }
  function tr(e, t, l, a, n) {
    if (e === null) {
      var u = l.type;
      return typeof u == "function" && !Zi(u) && u.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = u, lr(
        e,
        t,
        u,
        a,
        n
      )) : (e = yu(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !kc(e, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : dn, l(i, a) && e.ref === t.ref)
        return nl(e, t, n);
    }
    return t.flags |= 1, e = It(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function lr(e, t, l, a, n) {
    if (e !== null) {
      var u = e.memoizedProps;
      if (dn(u, a) && e.ref === t.ref)
        if (We = !1, t.pendingProps = a = u, kc(e, n))
          (e.flags & 131072) !== 0 && (We = !0);
        else
          return t.lanes = e.lanes, nl(e, t, n);
    }
    return Hc(
      e,
      t,
      l,
      a,
      n
    );
  }
  function ar(e, t, l, a) {
    var n = a.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, e !== null) {
          for (a = t.child = e.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, t.child = null;
        return nr(
          e,
          t,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && bu(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? uo(t, u) : oc(), io(t);
      else
        return a = t.lanes = 536870912, nr(
          e,
          t,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (bu(t, u.cachePool), uo(t, u), xl(), t.memoizedState = null) : (e !== null && bu(t, null), oc(), xl());
    return it(e, t, n, l), t.child;
  }
  function On(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function nr(e, t, l, a, n) {
    var u = nc();
    return u = u === null ? null : { parent: Ke._currentValue, pool: u }, t.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, e !== null && bu(t, null), oc(), io(t), e !== null && xa(e, t, a, !0), t.childLanes = n, null;
  }
  function wu(e, t) {
    return t = qu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function ur(e, t, l) {
    return ta(t, e.child, null, l), e = wu(t, t.pendingProps), e.flags |= 2, _t(t), t.memoizedState = null, e;
  }
  function Lh(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (pe) {
        if (a.mode === "hidden")
          return e = wu(t, a), t.lanes = 536870912, On(null, e);
        if (dc(t), (e = we) ? (e = gd(
          e,
          qt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: pl !== null ? { id: Vt, overflow: Zt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = ks(e), l.return = t, t.child = l, nt = t, we = null)) : e = null, e === null) throw Sl(t);
        return t.lanes = 536870912, null;
      }
      return wu(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (dc(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = ur(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(s(558));
      else if (We || xa(e, t, l, !1), n = (l & e.childLanes) !== 0, We || n) {
        if (a = Re, a !== null && (i = Jf(a, l), i !== 0 && i !== u.retryLane))
          throw u.retryLane = i, Kl(e, i), gt(a, e, i), Rc;
        Zu(), t = ur(
          e,
          t,
          l
        );
      } else
        e = u.treeContext, we = jt(i.nextSibling), nt = t, pe = !0, bl = null, qt = !1, e !== null && Ls(t, e), t = wu(t, a), t.flags |= 4096;
      return t;
    }
    return e = It(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Bu(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(s(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Hc(e, t, l, a, n) {
    return Fl(t), l = hc(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = yc(), e !== null && !We ? (vc(e, t, n), nl(e, t, n)) : (pe && a && Wi(t), t.flags |= 1, it(e, t, l, n), t.child);
  }
  function ir(e, t, l, a, n, u) {
    return Fl(t), t.updateQueue = null, l = fo(
      t,
      a,
      l,
      n
    ), co(e), a = yc(), e !== null && !We ? (vc(e, t, u), nl(e, t, u)) : (pe && a && Wi(t), t.flags |= 1, it(e, t, l, u), t.child);
  }
  function cr(e, t, l, a, n) {
    if (Fl(t), t.stateNode === null) {
      var u = za, i = l.contextType;
      typeof i == "object" && i !== null && (u = ut(i)), u = new l(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Dc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, ic(t), i = l.contextType, u.context = typeof i == "object" && i !== null ? ut(i) : za, u.state = t.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (Cc(
        t,
        l,
        i,
        a
      ), u.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && Dc.enqueueReplaceState(u, u.state, null), zn(t, a, u, n), En(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var c = t.memoizedProps, o = aa(l, c);
      u.props = o;
      var b = u.context, _ = l.contextType;
      i = za, typeof _ == "object" && _ !== null && (i = ut(_));
      var M = l.getDerivedStateFromProps;
      _ = typeof M == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = t.pendingProps !== c, _ || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || b !== i) && Ko(
        t,
        u,
        a,
        i
      ), zl = !1;
      var S = t.memoizedState;
      u.state = S, zn(t, a, u, n), En(), b = t.memoizedState, c || S !== b || zl ? (typeof M == "function" && (Cc(
        t,
        l,
        M,
        a
      ), b = t.memoizedState), (o = zl || Zo(
        t,
        l,
        o,
        a,
        S,
        b,
        i
      )) ? (_ || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = b), u.props = a, u.state = b, u.context = i, a = o) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, cc(e, t), i = t.memoizedProps, _ = aa(l, i), u.props = _, M = t.pendingProps, S = u.context, b = l.contextType, o = za, typeof b == "object" && b !== null && (o = ut(b)), c = l.getDerivedStateFromProps, (b = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== M || S !== o) && Ko(
        t,
        u,
        a,
        o
      ), zl = !1, S = t.memoizedState, u.state = S, zn(t, a, u, n), En();
      var E = t.memoizedState;
      i !== M || S !== E || zl || e !== null && e.dependencies !== null && gu(e.dependencies) ? (typeof c == "function" && (Cc(
        t,
        l,
        c,
        a
      ), E = t.memoizedState), (_ = zl || Zo(
        t,
        l,
        _,
        a,
        S,
        E,
        o
      ) || e !== null && e.dependencies !== null && gu(e.dependencies)) ? (b || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, E, o), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        E,
        o
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = E), u.props = a, u.state = E, u.context = o, a = _) : (typeof u.componentDidUpdate != "function" || i === e.memoizedProps && S === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === e.memoizedProps && S === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, Bu(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = ta(
      t,
      e.child,
      null,
      n
    ), t.child = ta(
      t,
      null,
      l,
      n
    )) : it(e, t, l, n), t.memoizedState = u.state, e = t.child) : e = nl(
      e,
      t,
      n
    ), e;
  }
  function fr(e, t, l, a) {
    return Wl(), t.flags |= 256, it(e, t, l, a), t.child;
  }
  var wc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Bc(e) {
    return { baseLanes: e, cachePool: $s() };
  }
  function qc(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Ot), e;
  }
  function sr(e, t, l) {
    var a = t.pendingProps, n = !1, u = (t.flags & 128) !== 0, i;
    if ((i = u) || (i = e !== null && e.memoizedState === null ? !1 : (Le.current & 2) !== 0), i && (n = !0, t.flags &= -129), i = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (pe) {
        if (n ? _l(t) : xl(), (e = we) ? (e = gd(
          e,
          qt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: pl !== null ? { id: Vt, overflow: Zt } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = ks(e), l.return = t, t.child = l, nt = t, we = null)) : e = null, e === null) throw Sl(t);
        return Sf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      var c = a.children;
      return a = a.fallback, n ? (xl(), n = t.mode, c = qu(
        { mode: "hidden", children: c },
        n
      ), a = Jl(
        a,
        n,
        l,
        null
      ), c.return = t, a.return = t, c.sibling = a, t.child = c, a = t.child, a.memoizedState = Bc(l), a.childLanes = qc(
        e,
        i,
        l
      ), t.memoizedState = wc, On(null, a)) : (_l(t), Yc(t, c));
    }
    var o = e.memoizedState;
    if (o !== null && (c = o.dehydrated, c !== null)) {
      if (u)
        t.flags & 256 ? (_l(t), t.flags &= -257, t = jc(
          e,
          t,
          l
        )) : t.memoizedState !== null ? (xl(), t.child = e.child, t.flags |= 128, t = null) : (xl(), c = a.fallback, n = t.mode, a = qu(
          { mode: "visible", children: a.children },
          n
        ), c = Jl(
          c,
          n,
          l,
          null
        ), c.flags |= 2, a.return = t, c.return = t, a.sibling = c, t.child = a, ta(
          t,
          e.child,
          null,
          l
        ), a = t.child, a.memoizedState = Bc(l), a.childLanes = qc(
          e,
          i,
          l
        ), t.memoizedState = wc, t = On(null, a));
      else if (_l(t), Sf(c)) {
        if (i = c.nextSibling && c.nextSibling.dataset, i) var b = i.dgst;
        i = b, a = Error(s(419)), a.stack = "", a.digest = i, yn({ value: a, source: null, stack: null }), t = jc(
          e,
          t,
          l
        );
      } else if (We || xa(e, t, l, !1), i = (l & e.childLanes) !== 0, We || i) {
        if (i = Re, i !== null && (a = Jf(i, l), a !== 0 && a !== o.retryLane))
          throw o.retryLane = a, Kl(e, a), gt(i, e, a), Rc;
        bf(c) || Zu(), t = jc(
          e,
          t,
          l
        );
      } else
        bf(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = o.treeContext, we = jt(
          c.nextSibling
        ), nt = t, pe = !0, bl = null, qt = !1, e !== null && Ls(t, e), t = Yc(
          t,
          a.children
        ), t.flags |= 4096);
      return t;
    }
    return n ? (xl(), c = a.fallback, n = t.mode, o = e.child, b = o.sibling, a = It(o, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = o.subtreeFlags & 65011712, b !== null ? c = It(
      b,
      c
    ) : (c = Jl(
      c,
      n,
      l,
      null
    ), c.flags |= 2), c.return = t, a.return = t, a.sibling = c, t.child = a, On(null, a), a = t.child, c = e.child.memoizedState, c === null ? c = Bc(l) : (n = c.cachePool, n !== null ? (o = Ke._currentValue, n = n.parent !== o ? { parent: o, pool: o } : n) : n = $s(), c = {
      baseLanes: c.baseLanes | l,
      cachePool: n
    }), a.memoizedState = c, a.childLanes = qc(
      e,
      i,
      l
    ), t.memoizedState = wc, On(e.child, a)) : (_l(t), l = e.child, e = l.sibling, l = It(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (i = t.deletions, i === null ? (t.deletions = [e], t.flags |= 16) : i.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Yc(e, t) {
    return t = qu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function qu(e, t) {
    return e = Tt(22, e, null, t), e.lanes = 0, e;
  }
  function jc(e, t, l) {
    return ta(t, e.child, null, l), e = Yc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function or(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), ec(e.return, t, l);
  }
  function Gc(e, t, l, a, n, u) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = l, i.tailMode = n, i.treeForkCount = u);
  }
  function rr(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = Le.current, c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, t.flags |= 128) : i &= 1, R(Le, i), it(e, t, a, l), a = pe ? hn : 0, !c && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && or(e, l, t);
        else if (e.tag === 19)
          or(e, l, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (n) {
      case "forwards":
        for (l = t.child, n = null; l !== null; )
          e = l.alternate, e !== null && _u(e) === null && (n = l), l = l.sibling;
        l = n, l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), Gc(
          t,
          !1,
          n,
          l,
          u,
          a
        );
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && _u(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        Gc(
          t,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        Gc(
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
  function nl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Ml |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (xa(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(s(153));
    if (t.child !== null) {
      for (e = t.child, l = It(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = It(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function kc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && gu(e)));
  }
  function Vh(e, t, l) {
    switch (t.tag) {
      case 3:
        je(t, t.stateNode.containerInfo), El(t, Ke, e.memoizedState.cache), Wl();
        break;
      case 27:
      case 5:
        T(t);
        break;
      case 4:
        je(t, t.stateNode.containerInfo);
        break;
      case 10:
        El(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, dc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null)
          return a.dehydrated !== null ? (_l(t), t.flags |= 128, null) : (l & t.child.childLanes) !== 0 ? sr(e, t, l) : (_l(t), e = nl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        _l(t);
        break;
      case 19:
        var n = (e.flags & 128) !== 0;
        if (a = (l & t.childLanes) !== 0, a || (xa(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), n) {
          if (a)
            return rr(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), R(Le, Le.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, ar(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        El(t, Ke, e.memoizedState.cache);
    }
    return nl(e, t, l);
  }
  function dr(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        We = !0;
      else {
        if (!kc(e, l) && (t.flags & 128) === 0)
          return We = !1, Vh(
            e,
            t,
            l
          );
        We = (e.flags & 131072) !== 0;
      }
    else
      We = !1, pe && (t.flags & 1048576) !== 0 && Qs(t, hn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Pl(t.elementType), t.type = e, typeof e == "function")
            Zi(e) ? (a = aa(e, a), t.tag = 1, t = cr(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = Hc(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === G) {
                t.tag = 11, t = er(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === J) {
                t.tag = 14, t = tr(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              }
            }
            throw t = ft(e) || e, Error(s(306, t, ""));
          }
        }
        return t;
      case 0:
        return Hc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = aa(
          a,
          t.pendingProps
        ), cr(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (je(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(s(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          n = u.element, cc(e, t), zn(t, a, null, l);
          var i = t.memoizedState;
          if (a = i.cache, El(t, Ke, a), a !== u.cache && tc(
            t,
            [Ke],
            l,
            !0
          ), En(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = fr(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = Ht(
                Error(s(424)),
                t
              ), yn(n), t = fr(
                e,
                t,
                a,
                l
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, we = jt(e.firstChild), nt = t, pe = !0, bl = null, qt = !0, l = lo(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (Wl(), a === n) {
              t = nl(
                e,
                t,
                l
              );
              break e;
            }
            it(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Bu(e, t), e === null ? (l = Td(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : pe || (l = t.type, e = t.pendingProps, a = Pu(
          ie.current
        ).createElement(l), a[at] = t, a[rt] = e, ct(a, l, e), tt(a), t.stateNode = a) : t.memoizedState = Td(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return T(t), e === null && pe && (a = t.stateNode = Sd(
          t.type,
          t.pendingProps,
          ie.current
        ), nt = t, qt = !0, n = we, Hl(t.type) ? (Ef = n, we = jt(a.firstChild)) : we = n), it(
          e,
          t,
          t.pendingProps.children,
          l
        ), Bu(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && pe && ((n = a = we) && (a = Ey(
          a,
          t.type,
          t.pendingProps,
          qt
        ), a !== null ? (t.stateNode = a, nt = t, we = jt(a.firstChild), qt = !1, n = !0) : n = !1), n || Sl(t)), T(t), n = t.type, u = t.pendingProps, i = e !== null ? e.memoizedProps : null, a = u.children, vf(n, u) ? a = null : i !== null && vf(n, i) && (t.flags |= 32), t.memoizedState !== null && (n = hc(
          e,
          t,
          Bh,
          null,
          null,
          l
        ), Xn._currentValue = n), Bu(e, t), it(e, t, a, l), t.child;
      case 6:
        return e === null && pe && ((e = l = we) && (l = zy(
          l,
          t.pendingProps,
          qt
        ), l !== null ? (t.stateNode = l, nt = t, we = null, e = !0) : e = !1), e || Sl(t)), null;
      case 13:
        return sr(e, t, l);
      case 4:
        return je(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = ta(
          t,
          null,
          a,
          l
        ) : it(e, t, a, l), t.child;
      case 11:
        return er(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return it(
          e,
          t,
          t.pendingProps,
          l
        ), t.child;
      case 8:
        return it(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return it(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return a = t.pendingProps, El(t, t.type, a.value), it(e, t, a.children, l), t.child;
      case 9:
        return n = t.type._context, a = t.pendingProps.children, Fl(t), n = ut(n), a = a(n), t.flags |= 1, it(e, t, a, l), t.child;
      case 14:
        return tr(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return lr(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return rr(e, t, l);
      case 31:
        return Lh(e, t, l);
      case 22:
        return ar(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return Fl(t), a = ut(Ke), e === null ? (n = nc(), n === null && (n = Re, u = lc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), t.memoizedState = { parent: a, cache: n }, ic(t), El(t, Ke, n)) : ((e.lanes & l) !== 0 && (cc(e, t), zn(t, null, null, l), En()), n = e.memoizedState, u = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), El(t, Ke, a)) : (a = u.cache, El(t, Ke, a), a !== n.cache && tc(
          t,
          [Ke],
          l,
          !0
        ))), it(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(s(156, t.tag));
  }
  function ul(e) {
    e.flags |= 4;
  }
  function Xc(e, t, l, a, n) {
    if ((t = (e.mode & 32) !== 0) && (t = !1), t) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (jr()) e.flags |= 8192;
        else
          throw ea = Eu, uc;
    } else e.flags &= -16777217;
  }
  function mr(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Nd(t))
      if (jr()) e.flags |= 8192;
      else
        throw ea = Eu, uc;
  }
  function Yu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Vf() : 536870912, e.lanes |= t, Ya |= t);
  }
  function Nn(e, t) {
    if (!pe)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
          break;
        case "collapsed":
          l = e.tail;
          for (var a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
      }
  }
  function Be(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 65011712, a |= n.flags & 65011712, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function Zh(e, t, l) {
    var a = t.pendingProps;
    switch ($i(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Be(t), null;
      case 1:
        return Be(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), tl(Ke), Me(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (_a(t) ? ul(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ii())), Be(t), null;
      case 26:
        var n = t.type, u = t.memoizedState;
        return e === null ? (ul(t), u !== null ? (Be(t), mr(t, u)) : (Be(t), Xc(
          t,
          n,
          null,
          a,
          l
        ))) : u ? u !== e.memoizedState ? (ul(t), Be(t), mr(t, u)) : (Be(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && ul(t), Be(t), Xc(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (X(t), l = ie.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && ul(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(s(166));
            return Be(t), null;
          }
          e = U.current, _a(t) ? Vs(t) : (e = Sd(n, a, l), t.stateNode = e, ul(t));
        }
        return Be(t), null;
      case 5:
        if (X(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && ul(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(s(166));
            return Be(t), null;
          }
          if (u = U.current, _a(t))
            Vs(t);
          else {
            var i = Pu(
              ie.current
            );
            switch (u) {
              case 1:
                u = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = i.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? i.createElement(n, { is: a.is }) : i.createElement(n);
                }
            }
            u[at] = t, u[rt] = a;
            e: for (i = t.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                u.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === t) break e;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === t)
                  break e;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            t.stateNode = u;
            e: switch (ct(u, n, a), n) {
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
            a && ul(t);
          }
        }
        return Be(t), Xc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && ul(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(s(166));
          if (e = ie.current, _a(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = nt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[at] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || sd(e.nodeValue, l)), e || Sl(t, !0);
          } else
            e = Pu(e).createTextNode(
              a
            ), e[at] = t, t.stateNode = e;
        }
        return Be(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = _a(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(s(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(s(557));
              e[at] = t;
            } else
              Wl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Be(t), e = !1;
          } else
            l = Ii(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (_t(t), t) : (_t(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(s(558));
        }
        return Be(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = _a(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(s(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(s(317));
              n[at] = t;
            } else
              Wl(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Be(t), n = !1;
          } else
            n = Ii(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (_t(t), t) : (_t(t), null);
        }
        return _t(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Yu(t, t.updateQueue), Be(t), null);
      case 4:
        return Me(), e === null && rf(t.stateNode.containerInfo), Be(t), null;
      case 10:
        return tl(t.type), Be(t), null;
      case 19:
        if (O(Le), a = t.memoizedState, a === null) return Be(t), null;
        if (n = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Nn(a, !1);
          else {
            if (Xe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = _u(e), u !== null) {
                  for (t.flags |= 128, Nn(a, !1), e = u.updateQueue, t.updateQueue = e, Yu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    Gs(l, e), l = l.sibling;
                  return R(
                    Le,
                    Le.current & 1 | 2
                  ), pe && Pt(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && bt() > Qu && (t.flags |= 128, n = !0, Nn(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = _u(u), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, Yu(t, e), Nn(a, !0), a.tail === null && a.tailMode === "hidden" && !u.alternate && !pe)
                return Be(t), null;
            } else
              2 * bt() - a.renderingStartTime > Qu && l !== 536870912 && (t.flags |= 128, n = !0, Nn(a, !1), t.lanes = 4194304);
          a.isBackwards ? (u.sibling = t.child, t.child = u) : (e = a.last, e !== null ? e.sibling = u : t.child = u, a.last = u);
        }
        return a.tail !== null ? (e = a.tail, a.rendering = e, a.tail = e.sibling, a.renderingStartTime = bt(), e.sibling = null, l = Le.current, R(
          Le,
          n ? l & 1 | 2 : l & 1
        ), pe && Pt(t, a.treeForkCount), e) : (Be(t), null);
      case 22:
      case 23:
        return _t(t), rc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Be(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Be(t), l = t.updateQueue, l !== null && Yu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && O(Il), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), tl(Ke), Be(t), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(s(156, t.tag));
  }
  function Kh(e, t) {
    switch ($i(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return tl(Ke), Me(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return X(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (_t(t), t.alternate === null)
            throw Error(s(340));
          Wl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (_t(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(s(340));
          Wl();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return O(Le), null;
      case 4:
        return Me(), null;
      case 10:
        return tl(t.type), null;
      case 22:
      case 23:
        return _t(t), rc(), e !== null && O(Il), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return tl(Ke), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function hr(e, t) {
    switch ($i(t), t.tag) {
      case 3:
        tl(Ke), Me();
        break;
      case 26:
      case 27:
      case 5:
        X(t);
        break;
      case 4:
        Me();
        break;
      case 31:
        t.memoizedState !== null && _t(t);
        break;
      case 13:
        _t(t);
        break;
      case 19:
        O(Le);
        break;
      case 10:
        tl(t.type);
        break;
      case 22:
      case 23:
        _t(t), rc(), e !== null && O(Il);
        break;
      case 24:
        tl(Ke);
    }
  }
  function Mn(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var u = l.create, i = l.inst;
            a = u(), i.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (c) {
      Oe(t, t.return, c);
    }
  }
  function Ol(e, t, l) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, n = t;
              var o = l, b = c;
              try {
                b();
              } catch (_) {
                Oe(
                  n,
                  o,
                  _
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (_) {
      Oe(t, t.return, _);
    }
  }
  function yr(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        no(t, l);
      } catch (a) {
        Oe(e, e.return, a);
      }
    }
  }
  function vr(e, t, l) {
    l.props = aa(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Oe(e, t, a);
    }
  }
  function Cn(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(a) : l.current = a;
      }
    } catch (n) {
      Oe(e, t, n);
    }
  }
  function Kt(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Oe(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Oe(e, t, n);
        }
      else l.current = null;
  }
  function gr(e) {
    var t = e.type, l = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Oe(e, e.return, n);
    }
  }
  function Qc(e, t, l) {
    try {
      var a = e.stateNode;
      yy(a, e.type, l, t), a[rt] = t;
    } catch (n) {
      Oe(e, e.return, n);
    }
  }
  function pr(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Hl(e.type) || e.tag === 4;
  }
  function Lc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || pr(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Hl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Vc(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(e, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(e), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = $t));
    else if (a !== 4 && (a === 27 && Hl(e.type) && (l = e.stateNode, t = null), e = e.child, e !== null))
      for (Vc(e, t, l), e = e.sibling; e !== null; )
        Vc(e, t, l), e = e.sibling;
  }
  function ju(e, t, l) {
    var a = e.tag;
    if (a === 5 || a === 6)
      e = e.stateNode, t ? l.insertBefore(e, t) : l.appendChild(e);
    else if (a !== 4 && (a === 27 && Hl(e.type) && (l = e.stateNode), e = e.child, e !== null))
      for (ju(e, t, l), e = e.sibling; e !== null; )
        ju(e, t, l), e = e.sibling;
  }
  function br(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      ct(t, a, l), t[at] = e, t[rt] = l;
    } catch (u) {
      Oe(e, e.return, u);
    }
  }
  var il = !1, $e = !1, Zc = !1, Sr = typeof WeakSet == "function" ? WeakSet : Set, lt = null;
  function Jh(e, t) {
    if (e = e.containerInfo, hf = ii, e = Ds(e), ji(e)) {
      if ("selectionStart" in e)
        var l = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          l = (l = e.ownerDocument) && l.defaultView || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var n = a.anchorOffset, u = a.focusNode;
            a = a.focusOffset;
            try {
              l.nodeType, u.nodeType;
            } catch {
              l = null;
              break e;
            }
            var i = 0, c = -1, o = -1, b = 0, _ = 0, M = e, S = null;
            t: for (; ; ) {
              for (var E; M !== l || n !== 0 && M.nodeType !== 3 || (c = i + n), M !== u || a !== 0 && M.nodeType !== 3 || (o = i + a), M.nodeType === 3 && (i += M.nodeValue.length), (E = M.firstChild) !== null; )
                S = M, M = E;
              for (; ; ) {
                if (M === e) break t;
                if (S === l && ++b === n && (c = i), S === u && ++_ === a && (o = i), (E = M.nextSibling) !== null) break;
                M = S, S = M.parentNode;
              }
              M = E;
            }
            l = c === -1 || o === -1 ? null : { start: c, end: o };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (yf = { focusedElem: e, selectionRange: l }, ii = !1, lt = t; lt !== null; )
      if (t = lt, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
        e.return = t, lt = e;
      else
        for (; lt !== null; ) {
          switch (t = lt, u = t.alternate, e = t.flags, t.tag) {
            case 0:
              if ((e & 4) !== 0 && (e = t.updateQueue, e = e !== null ? e.events : null, e !== null))
                for (l = 0; l < e.length; l++)
                  n = e[l], n.ref.impl = n.nextImpl;
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((e & 1024) !== 0 && u !== null) {
                e = void 0, l = t, n = u.memoizedProps, u = u.memoizedState, a = l.stateNode;
                try {
                  var Q = aa(
                    l.type,
                    n
                  );
                  e = a.getSnapshotBeforeUpdate(
                    Q,
                    u
                  ), a.__reactInternalSnapshotBeforeUpdate = e;
                } catch (te) {
                  Oe(
                    l,
                    l.return,
                    te
                  );
                }
              }
              break;
            case 3:
              if ((e & 1024) !== 0) {
                if (e = t.stateNode.containerInfo, l = e.nodeType, l === 9)
                  pf(e);
                else if (l === 1)
                  switch (e.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      pf(e);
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
              if ((e & 1024) !== 0) throw Error(s(163));
          }
          if (e = t.sibling, e !== null) {
            e.return = t.return, lt = e;
            break;
          }
          lt = t.return;
        }
  }
  function Er(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        fl(e, l), a & 4 && Mn(5, l);
        break;
      case 1:
        if (fl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (i) {
              Oe(l, l.return, i);
            }
          else {
            var n = aa(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (i) {
              Oe(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && yr(l), a & 512 && Cn(l, l.return);
        break;
      case 3:
        if (fl(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
          if (t = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            no(e, t);
          } catch (i) {
            Oe(l, l.return, i);
          }
        }
        break;
      case 27:
        t === null && a & 4 && br(l);
      case 26:
      case 5:
        fl(e, l), t === null && a & 4 && gr(l), a & 512 && Cn(l, l.return);
        break;
      case 12:
        fl(e, l);
        break;
      case 31:
        fl(e, l), a & 4 && Ar(e, l);
        break;
      case 13:
        fl(e, l), a & 4 && _r(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = ay.bind(
          null,
          l
        ), Ty(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || il, !a) {
          t = t !== null && t.memoizedState !== null || $e, n = il;
          var u = $e;
          il = a, ($e = t) && !u ? sl(
            e,
            l,
            (l.subtreeFlags & 8772) !== 0
          ) : fl(e, l), il = n, $e = u;
        }
        break;
      case 30:
        break;
      default:
        fl(e, l);
    }
  }
  function zr(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, zr(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && zi(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var qe = null, mt = !1;
  function cl(e, t, l) {
    for (l = l.child; l !== null; )
      Tr(e, t, l), l = l.sibling;
  }
  function Tr(e, t, l) {
    if (St && typeof St.onCommitFiberUnmount == "function")
      try {
        St.onCommitFiberUnmount(Pa, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        $e || Kt(l, t), cl(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        $e || Kt(l, t);
        var a = qe, n = mt;
        Hl(l.type) && (qe = l.stateNode, mt = !1), cl(
          e,
          t,
          l
        ), jn(l.stateNode), qe = a, mt = n;
        break;
      case 5:
        $e || Kt(l, t);
      case 6:
        if (a = qe, n = mt, qe = null, cl(
          e,
          t,
          l
        ), qe = a, mt = n, qe !== null)
          if (mt)
            try {
              (qe.nodeType === 9 ? qe.body : qe.nodeName === "HTML" ? qe.ownerDocument.body : qe).removeChild(l.stateNode);
            } catch (u) {
              Oe(
                l,
                t,
                u
              );
            }
          else
            try {
              qe.removeChild(l.stateNode);
            } catch (u) {
              Oe(
                l,
                t,
                u
              );
            }
        break;
      case 18:
        qe !== null && (mt ? (e = qe, yd(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Za(e)) : yd(qe, l.stateNode));
        break;
      case 4:
        a = qe, n = mt, qe = l.stateNode.containerInfo, mt = !0, cl(
          e,
          t,
          l
        ), qe = a, mt = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ol(2, l, t), $e || Ol(4, l, t), cl(
          e,
          t,
          l
        );
        break;
      case 1:
        $e || (Kt(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && vr(
          l,
          t,
          a
        )), cl(
          e,
          t,
          l
        );
        break;
      case 21:
        cl(
          e,
          t,
          l
        );
        break;
      case 22:
        $e = (a = $e) || l.memoizedState !== null, cl(
          e,
          t,
          l
        ), $e = a;
        break;
      default:
        cl(
          e,
          t,
          l
        );
    }
  }
  function Ar(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Za(e);
      } catch (l) {
        Oe(t, t.return, l);
      }
    }
  }
  function _r(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Za(e);
      } catch (l) {
        Oe(t, t.return, l);
      }
  }
  function Wh(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Sr()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Sr()), t;
      default:
        throw Error(s(435, e.tag));
    }
  }
  function Gu(e, t) {
    var l = Wh(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = ny.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function ht(e, t) {
    var l = t.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a], u = e, i = t, c = i;
        e: for (; c !== null; ) {
          switch (c.tag) {
            case 27:
              if (Hl(c.type)) {
                qe = c.stateNode, mt = !1;
                break e;
              }
              break;
            case 5:
              qe = c.stateNode, mt = !1;
              break e;
            case 3:
            case 4:
              qe = c.stateNode.containerInfo, mt = !0;
              break e;
          }
          c = c.return;
        }
        if (qe === null) throw Error(s(160));
        Tr(u, i, n), qe = null, mt = !1, u = n.alternate, u !== null && (u.return = null), n.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        xr(t, e), t = t.sibling;
  }
  var Xt = null;
  function xr(e, t) {
    var l = e.alternate, a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        ht(t, e), yt(e), a & 4 && (Ol(3, e, e.return), Mn(3, e), Ol(5, e, e.return));
        break;
      case 1:
        ht(t, e), yt(e), a & 512 && ($e || l === null || Kt(l, l.return)), a & 64 && il && (e = e.updateQueue, e !== null && (a = e.callbacks, a !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? a : l.concat(a))));
        break;
      case 26:
        var n = Xt;
        if (ht(t, e), yt(e), a & 512 && ($e || l === null || Kt(l, l.return)), a & 4) {
          var u = l !== null ? l.memoizedState : null;
          if (a = e.memoizedState, l === null)
            if (a === null)
              if (e.stateNode === null) {
                e: {
                  a = e.type, l = e.memoizedProps, n = n.ownerDocument || n;
                  t: switch (a) {
                    case "title":
                      u = n.getElementsByTagName("title")[0], (!u || u[ln] || u[at] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = n.createElement(a), n.head.insertBefore(
                        u,
                        n.querySelector("head > title")
                      )), ct(u, a, l), u[at] = e, tt(u), a = u;
                      break e;
                    case "link":
                      var i = xd(
                        "link",
                        "href",
                        n
                      ).get(a + (l.href || ""));
                      if (i) {
                        for (var c = 0; c < i.length; c++)
                          if (u = i[c], u.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && u.getAttribute("rel") === (l.rel == null ? null : l.rel) && u.getAttribute("title") === (l.title == null ? null : l.title) && u.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                            i.splice(c, 1);
                            break t;
                          }
                      }
                      u = n.createElement(a), ct(u, a, l), n.head.appendChild(u);
                      break;
                    case "meta":
                      if (i = xd(
                        "meta",
                        "content",
                        n
                      ).get(a + (l.content || ""))) {
                        for (c = 0; c < i.length; c++)
                          if (u = i[c], u.getAttribute("content") === (l.content == null ? null : "" + l.content) && u.getAttribute("name") === (l.name == null ? null : l.name) && u.getAttribute("property") === (l.property == null ? null : l.property) && u.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && u.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                            i.splice(c, 1);
                            break t;
                          }
                      }
                      u = n.createElement(a), ct(u, a, l), n.head.appendChild(u);
                      break;
                    default:
                      throw Error(s(468, a));
                  }
                  u[at] = e, tt(u), a = u;
                }
                e.stateNode = a;
              } else
                Od(
                  n,
                  e.type,
                  e.stateNode
                );
            else
              e.stateNode = _d(
                n,
                a,
                e.memoizedProps
              );
          else
            u !== a ? (u === null ? l.stateNode !== null && (l = l.stateNode, l.parentNode.removeChild(l)) : u.count--, a === null ? Od(
              n,
              e.type,
              e.stateNode
            ) : _d(
              n,
              a,
              e.memoizedProps
            )) : a === null && e.stateNode !== null && Qc(
              e,
              e.memoizedProps,
              l.memoizedProps
            );
        }
        break;
      case 27:
        ht(t, e), yt(e), a & 512 && ($e || l === null || Kt(l, l.return)), l !== null && a & 4 && Qc(
          e,
          e.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (ht(t, e), yt(e), a & 512 && ($e || l === null || Kt(l, l.return)), e.flags & 32) {
          n = e.stateNode;
          try {
            ya(n, "");
          } catch (Q) {
            Oe(e, e.return, Q);
          }
        }
        a & 4 && e.stateNode != null && (n = e.memoizedProps, Qc(
          e,
          n,
          l !== null ? l.memoizedProps : n
        )), a & 1024 && (Zc = !0);
        break;
      case 6:
        if (ht(t, e), yt(e), a & 4) {
          if (e.stateNode === null)
            throw Error(s(162));
          a = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = a;
          } catch (Q) {
            Oe(e, e.return, Q);
          }
        }
        break;
      case 3:
        if (li = null, n = Xt, Xt = ei(t.containerInfo), ht(t, e), Xt = n, yt(e), a & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            Za(t.containerInfo);
          } catch (Q) {
            Oe(e, e.return, Q);
          }
        Zc && (Zc = !1, Or(e));
        break;
      case 4:
        a = Xt, Xt = ei(
          e.stateNode.containerInfo
        ), ht(t, e), yt(e), Xt = a;
        break;
      case 12:
        ht(t, e), yt(e);
        break;
      case 31:
        ht(t, e), yt(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Gu(e, a)));
        break;
      case 13:
        ht(t, e), yt(e), e.child.flags & 8192 && e.memoizedState !== null != (l !== null && l.memoizedState !== null) && (Xu = bt()), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Gu(e, a)));
        break;
      case 22:
        n = e.memoizedState !== null;
        var o = l !== null && l.memoizedState !== null, b = il, _ = $e;
        if (il = b || n, $e = _ || o, ht(t, e), $e = _, il = b, yt(e), a & 8192)
          e: for (t = e.stateNode, t._visibility = n ? t._visibility & -2 : t._visibility | 1, n && (l === null || o || il || $e || na(e)), l = null, t = e; ; ) {
            if (t.tag === 5 || t.tag === 26) {
              if (l === null) {
                o = l = t;
                try {
                  if (u = o.stateNode, n)
                    i = u.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
                  else {
                    c = o.stateNode;
                    var M = o.memoizedProps.style, S = M != null && M.hasOwnProperty("display") ? M.display : null;
                    c.style.display = S == null || typeof S == "boolean" ? "" : ("" + S).trim();
                  }
                } catch (Q) {
                  Oe(o, o.return, Q);
                }
              }
            } else if (t.tag === 6) {
              if (l === null) {
                o = t;
                try {
                  o.stateNode.nodeValue = n ? "" : o.memoizedProps;
                } catch (Q) {
                  Oe(o, o.return, Q);
                }
              }
            } else if (t.tag === 18) {
              if (l === null) {
                o = t;
                try {
                  var E = o.stateNode;
                  n ? vd(E, !0) : vd(o.stateNode, !1);
                } catch (Q) {
                  Oe(o, o.return, Q);
                }
              }
            } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
              t.child.return = t, t = t.child;
              continue;
            }
            if (t === e) break e;
            for (; t.sibling === null; ) {
              if (t.return === null || t.return === e) break e;
              l === t && (l = null), t = t.return;
            }
            l === t && (l = null), t.sibling.return = t.return, t = t.sibling;
          }
        a & 4 && (a = e.updateQueue, a !== null && (l = a.retryQueue, l !== null && (a.retryQueue = null, Gu(e, l))));
        break;
      case 19:
        ht(t, e), yt(e), a & 4 && (a = e.updateQueue, a !== null && (e.updateQueue = null, Gu(e, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        ht(t, e), yt(e);
    }
  }
  function yt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (pr(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(s(160));
        switch (l.tag) {
          case 27:
            var n = l.stateNode, u = Lc(e);
            ju(e, u, n);
            break;
          case 5:
            var i = l.stateNode;
            l.flags & 32 && (ya(i, ""), l.flags &= -33);
            var c = Lc(e);
            ju(e, c, i);
            break;
          case 3:
          case 4:
            var o = l.stateNode.containerInfo, b = Lc(e);
            Vc(
              e,
              b,
              o
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (_) {
        Oe(e, e.return, _);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Or(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Or(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
      }
  }
  function fl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Er(e, t.alternate, t), t = t.sibling;
  }
  function na(e) {
    for (e = e.child; e !== null; ) {
      var t = e;
      switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ol(4, t, t.return), na(t);
          break;
        case 1:
          Kt(t, t.return);
          var l = t.stateNode;
          typeof l.componentWillUnmount == "function" && vr(
            t,
            t.return,
            l
          ), na(t);
          break;
        case 27:
          jn(t.stateNode);
        case 26:
        case 5:
          Kt(t, t.return), na(t);
          break;
        case 22:
          t.memoizedState === null && na(t);
          break;
        case 30:
          na(t);
          break;
        default:
          na(t);
      }
      e = e.sibling;
    }
  }
  function sl(e, t, l) {
    for (l = l && (t.subtreeFlags & 8772) !== 0, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, u = t, i = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          sl(
            n,
            u,
            l
          ), Mn(4, u);
          break;
        case 1:
          if (sl(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (b) {
              Oe(a, a.return, b);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var c = a.stateNode;
            try {
              var o = n.shared.hiddenCallbacks;
              if (o !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < o.length; n++)
                  ao(o[n], c);
            } catch (b) {
              Oe(a, a.return, b);
            }
          }
          l && i & 64 && yr(u), Cn(u, u.return);
          break;
        case 27:
          br(u);
        case 26:
        case 5:
          sl(
            n,
            u,
            l
          ), l && a === null && i & 4 && gr(u), Cn(u, u.return);
          break;
        case 12:
          sl(
            n,
            u,
            l
          );
          break;
        case 31:
          sl(
            n,
            u,
            l
          ), l && i & 4 && Ar(n, u);
          break;
        case 13:
          sl(
            n,
            u,
            l
          ), l && i & 4 && _r(n, u);
          break;
        case 22:
          u.memoizedState === null && sl(
            n,
            u,
            l
          ), Cn(u, u.return);
          break;
        case 30:
          break;
        default:
          sl(
            n,
            u,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Kc(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && vn(l));
  }
  function Jc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && vn(e));
  }
  function Qt(e, t, l, a) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Nr(
          e,
          t,
          l,
          a
        ), t = t.sibling;
  }
  function Nr(e, t, l, a) {
    var n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Qt(
          e,
          t,
          l,
          a
        ), n & 2048 && Mn(9, t);
        break;
      case 1:
        Qt(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        Qt(
          e,
          t,
          l,
          a
        ), n & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && vn(e)));
        break;
      case 12:
        if (n & 2048) {
          Qt(
            e,
            t,
            l,
            a
          ), e = t.stateNode;
          try {
            var u = t.memoizedProps, i = u.id, c = u.onPostCommit;
            typeof c == "function" && c(
              i,
              t.alternate === null ? "mount" : "update",
              e.passiveEffectDuration,
              -0
            );
          } catch (o) {
            Oe(t, t.return, o);
          }
        } else
          Qt(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        Qt(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        Qt(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        u = t.stateNode, i = t.alternate, t.memoizedState !== null ? u._visibility & 2 ? Qt(
          e,
          t,
          l,
          a
        ) : Dn(e, t) : u._visibility & 2 ? Qt(
          e,
          t,
          l,
          a
        ) : (u._visibility |= 2, wa(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        )), n & 2048 && Kc(i, t);
        break;
      case 24:
        Qt(
          e,
          t,
          l,
          a
        ), n & 2048 && Jc(t.alternate, t);
        break;
      default:
        Qt(
          e,
          t,
          l,
          a
        );
    }
  }
  function wa(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, i = t, c = l, o = a, b = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          wa(
            u,
            i,
            c,
            o,
            n
          ), Mn(8, i);
          break;
        case 23:
          break;
        case 22:
          var _ = i.stateNode;
          i.memoizedState !== null ? _._visibility & 2 ? wa(
            u,
            i,
            c,
            o,
            n
          ) : Dn(
            u,
            i
          ) : (_._visibility |= 2, wa(
            u,
            i,
            c,
            o,
            n
          )), n && b & 2048 && Kc(
            i.alternate,
            i
          );
          break;
        case 24:
          wa(
            u,
            i,
            c,
            o,
            n
          ), n && b & 2048 && Jc(i.alternate, i);
          break;
        default:
          wa(
            u,
            i,
            c,
            o,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Dn(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            Dn(l, a), n & 2048 && Kc(
              a.alternate,
              a
            );
            break;
          case 24:
            Dn(l, a), n & 2048 && Jc(a.alternate, a);
            break;
          default:
            Dn(l, a);
        }
        t = t.sibling;
      }
  }
  var Un = 8192;
  function Ba(e, t, l) {
    if (e.subtreeFlags & Un)
      for (e = e.child; e !== null; )
        Mr(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function Mr(e, t, l) {
    switch (e.tag) {
      case 26:
        Ba(
          e,
          t,
          l
        ), e.flags & Un && e.memoizedState !== null && wy(
          l,
          Xt,
          e.memoizedState,
          e.memoizedProps
        );
        break;
      case 5:
        Ba(
          e,
          t,
          l
        );
        break;
      case 3:
      case 4:
        var a = Xt;
        Xt = ei(e.stateNode.containerInfo), Ba(
          e,
          t,
          l
        ), Xt = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Un, Un = 16777216, Ba(
          e,
          t,
          l
        ), Un = a) : Ba(
          e,
          t,
          l
        ));
        break;
      default:
        Ba(
          e,
          t,
          l
        );
    }
  }
  function Cr(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Rn(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          lt = a, Ur(
            a,
            e
          );
        }
      Cr(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Dr(e), e = e.sibling;
  }
  function Dr(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Rn(e), e.flags & 2048 && Ol(9, e, e.return);
        break;
      case 3:
        Rn(e);
        break;
      case 12:
        Rn(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ku(e)) : Rn(e);
        break;
      default:
        Rn(e);
    }
  }
  function ku(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          lt = a, Ur(
            a,
            e
          );
        }
      Cr(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ol(8, t, t.return), ku(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, ku(t));
          break;
        default:
          ku(t);
      }
      e = e.sibling;
    }
  }
  function Ur(e, t) {
    for (; lt !== null; ) {
      var l = lt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Ol(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          vn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, lt = a;
      else
        e: for (l = e; lt !== null; ) {
          a = lt;
          var n = a.sibling, u = a.return;
          if (zr(a), a === l) {
            lt = null;
            break e;
          }
          if (n !== null) {
            n.return = u, lt = n;
            break e;
          }
          lt = u;
        }
    }
  }
  var $h = {
    getCacheForType: function(e) {
      var t = ut(Ke), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return ut(Ke).controller.signal;
    }
  }, Fh = typeof WeakMap == "function" ? WeakMap : Map, Te = 0, Re = null, me = null, ye = 0, xe = 0, xt = null, Nl = !1, qa = !1, Wc = !1, ol = 0, Xe = 0, Ml = 0, ua = 0, $c = 0, Ot = 0, Ya = 0, Hn = null, vt = null, Fc = !1, Xu = 0, Rr = 0, Qu = 1 / 0, Lu = null, Cl = null, Fe = 0, Dl = null, ja = null, rl = 0, Ic = 0, Pc = null, Hr = null, wn = 0, ef = null;
  function Nt() {
    return (Te & 2) !== 0 && ye !== 0 ? ye & -ye : A.T !== null ? cf() : Wf();
  }
  function wr() {
    if (Ot === 0)
      if ((ye & 536870912) === 0 || pe) {
        var e = In;
        In <<= 1, (In & 3932160) === 0 && (In = 262144), Ot = e;
      } else Ot = 536870912;
    return e = At.current, e !== null && (e.flags |= 32), Ot;
  }
  function gt(e, t, l) {
    (e === Re && (xe === 2 || xe === 9) || e.cancelPendingCommit !== null) && (Ga(e, 0), Ul(
      e,
      ye,
      Ot,
      !1
    )), tn(e, l), ((Te & 2) === 0 || e !== Re) && (e === Re && ((Te & 2) === 0 && (ua |= l), Xe === 4 && Ul(
      e,
      ye,
      Ot,
      !1
    )), Jt(e));
  }
  function Br(e, t, l) {
    if ((Te & 6) !== 0) throw Error(s(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || en(e, t), n = a ? ey(e, t) : lf(e, t, !0), u = a;
    do {
      if (n === 0) {
        qa && !a && Ul(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, u && !Ih(l)) {
          n = lf(e, t, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var i = 0;
          else
            i = e.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            t = i;
            e: {
              var c = e;
              n = Hn;
              var o = c.current.memoizedState.isDehydrated;
              if (o && (Ga(c, i).flags |= 256), i = lf(
                c,
                i,
                !1
              ), i !== 2) {
                if (Wc && !o) {
                  c.errorRecoveryDisabledLanes |= u, ua |= u, n = 4;
                  break e;
                }
                u = vt, vt = n, u !== null && (vt === null ? vt = u : vt.push.apply(
                  vt,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          Ga(e, 0), Ul(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, u = n, u) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((t & 4194048) !== t) break;
            case 6:
              Ul(
                a,
                t,
                Ot,
                !Nl
              );
              break e;
            case 2:
              vt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((t & 62914560) === t && (n = Xu + 300 - bt(), 10 < n)) {
            if (Ul(
              a,
              t,
              Ot,
              !Nl
            ), eu(a, 0, !0) !== 0) break e;
            rl = t, a.timeoutHandle = md(
              qr.bind(
                null,
                a,
                l,
                vt,
                Lu,
                Fc,
                t,
                Ot,
                ua,
                Ya,
                Nl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          qr(
            a,
            l,
            vt,
            Lu,
            Fc,
            t,
            Ot,
            ua,
            Ya,
            Nl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Jt(e);
  }
  function qr(e, t, l, a, n, u, i, c, o, b, _, M, S, E) {
    if (e.timeoutHandle = -1, M = t.subtreeFlags, M & 8192 || (M & 16785408) === 16785408) {
      M = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: $t
      }, Mr(
        t,
        u,
        M
      );
      var Q = (u & 62914560) === u ? Xu - bt() : (u & 4194048) === u ? Rr - bt() : 0;
      if (Q = By(
        M,
        Q
      ), Q !== null) {
        rl = u, e.cancelPendingCommit = Q(
          Vr.bind(
            null,
            e,
            t,
            u,
            l,
            a,
            n,
            i,
            c,
            o,
            _,
            M,
            null,
            S,
            E
          )
        ), Ul(e, u, i, !b);
        return;
      }
    }
    Vr(
      e,
      t,
      u,
      l,
      a,
      n,
      i,
      c,
      o
    );
  }
  function Ih(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!zt(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = t.child, t.subtreeFlags & 16384 && l !== null)
        l.return = t, t = l;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ul(e, t, l, a) {
    t &= ~$c, t &= ~ua, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var u = 31 - Et(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && Zf(e, l, t);
  }
  function Vu() {
    return (Te & 6) === 0 ? (Bn(0), !1) : !0;
  }
  function tf() {
    if (me !== null) {
      if (xe === 0)
        var e = me.return;
      else
        e = me, el = $l = null, gc(e), Ca = null, pn = 0, e = me;
      for (; e !== null; )
        hr(e.alternate, e), e = e.return;
      me = null;
    }
  }
  function Ga(e, t) {
    var l = e.timeoutHandle;
    l !== -1 && (e.timeoutHandle = -1, py(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), rl = 0, tf(), Re = e, me = l = It(e.current, null), ye = t, xe = 0, xt = null, Nl = !1, qa = en(e, t), Wc = !1, Ya = Ot = $c = ua = Ml = Xe = 0, vt = Hn = null, Fc = !1, (t & 8) !== 0 && (t |= t & 32);
    var a = e.entangledLanes;
    if (a !== 0)
      for (e = e.entanglements, a &= t; 0 < a; ) {
        var n = 31 - Et(a), u = 1 << n;
        t |= e[n], a &= ~u;
      }
    return ol = t, du(), l;
  }
  function Yr(e, t) {
    fe = null, A.H = xn, t === Ma || t === Su ? (t = Ps(), xe = 3) : t === uc ? (t = Ps(), xe = 4) : xe = t === Rc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, xt = t, me === null && (Xe = 1, Hu(
      e,
      Ht(t, e.current)
    ));
  }
  function jr() {
    var e = At.current;
    return e === null ? !0 : (ye & 4194048) === ye ? Yt === null : (ye & 62914560) === ye || (ye & 536870912) !== 0 ? e === Yt : !1;
  }
  function Gr() {
    var e = A.H;
    return A.H = xn, e === null ? xn : e;
  }
  function kr() {
    var e = A.A;
    return A.A = $h, e;
  }
  function Zu() {
    Xe = 4, Nl || (ye & 4194048) !== ye && At.current !== null || (qa = !0), (Ml & 134217727) === 0 && (ua & 134217727) === 0 || Re === null || Ul(
      Re,
      ye,
      Ot,
      !1
    );
  }
  function lf(e, t, l) {
    var a = Te;
    Te |= 2;
    var n = Gr(), u = kr();
    (Re !== e || ye !== t) && (Lu = null, Ga(e, t)), t = !1;
    var i = Xe;
    e: do
      try {
        if (xe !== 0 && me !== null) {
          var c = me, o = xt;
          switch (xe) {
            case 8:
              tf(), i = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              At.current === null && (t = !0);
              var b = xe;
              if (xe = 0, xt = null, ka(e, c, o, b), l && qa) {
                i = 0;
                break e;
              }
              break;
            default:
              b = xe, xe = 0, xt = null, ka(e, c, o, b);
          }
        }
        Ph(), i = Xe;
        break;
      } catch (_) {
        Yr(e, _);
      }
    while (!0);
    return t && e.shellSuspendCounter++, el = $l = null, Te = a, A.H = n, A.A = u, me === null && (Re = null, ye = 0, du()), i;
  }
  function Ph() {
    for (; me !== null; ) Xr(me);
  }
  function ey(e, t) {
    var l = Te;
    Te |= 2;
    var a = Gr(), n = kr();
    Re !== e || ye !== t ? (Lu = null, Qu = bt() + 500, Ga(e, t)) : qa = en(
      e,
      t
    );
    e: do
      try {
        if (xe !== 0 && me !== null) {
          t = me;
          var u = xt;
          t: switch (xe) {
            case 1:
              xe = 0, xt = null, ka(e, t, u, 1);
              break;
            case 2:
            case 9:
              if (Fs(u)) {
                xe = 0, xt = null, Qr(t);
                break;
              }
              t = function() {
                xe !== 2 && xe !== 9 || Re !== e || (xe = 7), Jt(e);
              }, u.then(t, t);
              break e;
            case 3:
              xe = 7;
              break e;
            case 4:
              xe = 5;
              break e;
            case 7:
              Fs(u) ? (xe = 0, xt = null, Qr(t)) : (xe = 0, xt = null, ka(e, t, u, 7));
              break;
            case 5:
              var i = null;
              switch (me.tag) {
                case 26:
                  i = me.memoizedState;
                case 5:
                case 27:
                  var c = me;
                  if (i ? Nd(i) : c.stateNode.complete) {
                    xe = 0, xt = null;
                    var o = c.sibling;
                    if (o !== null) me = o;
                    else {
                      var b = c.return;
                      b !== null ? (me = b, Ku(b)) : me = null;
                    }
                    break t;
                  }
              }
              xe = 0, xt = null, ka(e, t, u, 5);
              break;
            case 6:
              xe = 0, xt = null, ka(e, t, u, 6);
              break;
            case 8:
              tf(), Xe = 6;
              break e;
            default:
              throw Error(s(462));
          }
        }
        ty();
        break;
      } catch (_) {
        Yr(e, _);
      }
    while (!0);
    return el = $l = null, A.H = a, A.A = n, Te = l, me !== null ? 0 : (Re = null, ye = 0, du(), Xe);
  }
  function ty() {
    for (; me !== null && !gi(); )
      Xr(me);
  }
  function Xr(e) {
    var t = dr(e.alternate, e, ol);
    e.memoizedProps = e.pendingProps, t === null ? Ku(e) : me = t;
  }
  function Qr(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = ir(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ye
        );
        break;
      case 11:
        t = ir(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ye
        );
        break;
      case 5:
        gc(t);
      default:
        hr(l, t), t = me = Gs(t, ol), t = dr(l, t, ol);
    }
    e.memoizedProps = e.pendingProps, t === null ? Ku(e) : me = t;
  }
  function ka(e, t, l, a) {
    el = $l = null, gc(t), Ca = null, pn = 0;
    var n = t.return;
    try {
      if (Qh(
        e,
        n,
        t,
        l,
        ye
      )) {
        Xe = 1, Hu(
          e,
          Ht(l, e.current)
        ), me = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw me = n, u;
      Xe = 1, Hu(
        e,
        Ht(l, e.current)
      ), me = null;
      return;
    }
    t.flags & 32768 ? (pe || a === 1 ? e = !0 : qa || (ye & 536870912) !== 0 ? e = !1 : (Nl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = At.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Lr(t, e)) : Ku(t);
  }
  function Ku(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Lr(
          t,
          Nl
        );
        return;
      }
      e = t.return;
      var l = Zh(
        t.alternate,
        t,
        ol
      );
      if (l !== null) {
        me = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        me = t;
        return;
      }
      me = t = e;
    } while (t !== null);
    Xe === 0 && (Xe = 5);
  }
  function Lr(e, t) {
    do {
      var l = Kh(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, me = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        me = e;
        return;
      }
      me = e = l;
    } while (e !== null);
    Xe = 6, me = null;
  }
  function Vr(e, t, l, a, n, u, i, c, o) {
    e.cancelPendingCommit = null;
    do
      Ju();
    while (Fe !== 0);
    if ((Te & 6) !== 0) throw Error(s(327));
    if (t !== null) {
      if (t === e.current) throw Error(s(177));
      if (u = t.lanes | t.childLanes, u |= Li, Hm(
        e,
        l,
        u,
        i,
        c,
        o
      ), e === Re && (me = Re = null, ye = 0), ja = t, Dl = e, rl = l, Ic = u, Pc = n, Hr = a, (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, uy($n, function() {
        return $r(), null;
      })) : (e.callbackNode = null, e.callbackPriority = 0), a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
        a = A.T, A.T = null, n = H.p, H.p = 2, i = Te, Te |= 4;
        try {
          Jh(e, t, l);
        } finally {
          Te = i, H.p = n, A.T = a;
        }
      }
      Fe = 1, Zr(), Kr(), Jr();
    }
  }
  function Zr() {
    if (Fe === 1) {
      Fe = 0;
      var e = Dl, t = ja, l = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || l) {
        l = A.T, A.T = null;
        var a = H.p;
        H.p = 2;
        var n = Te;
        Te |= 4;
        try {
          xr(t, e);
          var u = yf, i = Ds(e.containerInfo), c = u.focusedElem, o = u.selectionRange;
          if (i !== c && c && c.ownerDocument && Cs(
            c.ownerDocument.documentElement,
            c
          )) {
            if (o !== null && ji(c)) {
              var b = o.start, _ = o.end;
              if (_ === void 0 && (_ = b), "selectionStart" in c)
                c.selectionStart = b, c.selectionEnd = Math.min(
                  _,
                  c.value.length
                );
              else {
                var M = c.ownerDocument || document, S = M && M.defaultView || window;
                if (S.getSelection) {
                  var E = S.getSelection(), Q = c.textContent.length, te = Math.min(o.start, Q), Ue = o.end === void 0 ? te : Math.min(o.end, Q);
                  !E.extend && te > Ue && (i = Ue, Ue = te, te = i);
                  var v = Ms(
                    c,
                    te
                  ), d = Ms(
                    c,
                    Ue
                  );
                  if (v && d && (E.rangeCount !== 1 || E.anchorNode !== v.node || E.anchorOffset !== v.offset || E.focusNode !== d.node || E.focusOffset !== d.offset)) {
                    var p = M.createRange();
                    p.setStart(v.node, v.offset), E.removeAllRanges(), te > Ue ? (E.addRange(p), E.extend(d.node, d.offset)) : (p.setEnd(d.node, d.offset), E.addRange(p));
                  }
                }
              }
            }
            for (M = [], E = c; E = E.parentNode; )
              E.nodeType === 1 && M.push({
                element: E,
                left: E.scrollLeft,
                top: E.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < M.length; c++) {
              var N = M[c];
              N.element.scrollLeft = N.left, N.element.scrollTop = N.top;
            }
          }
          ii = !!hf, yf = hf = null;
        } finally {
          Te = n, H.p = a, A.T = l;
        }
      }
      e.current = t, Fe = 2;
    }
  }
  function Kr() {
    if (Fe === 2) {
      Fe = 0;
      var e = Dl, t = ja, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = A.T, A.T = null;
        var a = H.p;
        H.p = 2;
        var n = Te;
        Te |= 4;
        try {
          Er(e, t.alternate, t);
        } finally {
          Te = n, H.p = a, A.T = l;
        }
      }
      Fe = 3;
    }
  }
  function Jr() {
    if (Fe === 4 || Fe === 3) {
      Fe = 0, Ia();
      var e = Dl, t = ja, l = rl, a = Hr;
      (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? Fe = 5 : (Fe = 0, ja = Dl = null, Wr(e, e.pendingLanes));
      var n = e.pendingLanes;
      if (n === 0 && (Cl = null), Si(l), t = t.stateNode, St && typeof St.onCommitFiberRoot == "function")
        try {
          St.onCommitFiberRoot(
            Pa,
            t,
            void 0,
            (t.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        t = A.T, n = H.p, H.p = 2, A.T = null;
        try {
          for (var u = e.onRecoverableError, i = 0; i < a.length; i++) {
            var c = a[i];
            u(c.value, {
              componentStack: c.stack
            });
          }
        } finally {
          A.T = t, H.p = n;
        }
      }
      (rl & 3) !== 0 && Ju(), Jt(e), n = e.pendingLanes, (l & 261930) !== 0 && (n & 42) !== 0 ? e === ef ? wn++ : (wn = 0, ef = e) : wn = 0, Bn(0);
    }
  }
  function Wr(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, vn(t)));
  }
  function Ju() {
    return Zr(), Kr(), Jr(), $r();
  }
  function $r() {
    if (Fe !== 5) return !1;
    var e = Dl, t = Ic;
    Ic = 0;
    var l = Si(rl), a = A.T, n = H.p;
    try {
      H.p = 32 > l ? 32 : l, A.T = null, l = Pc, Pc = null;
      var u = Dl, i = rl;
      if (Fe = 0, ja = Dl = null, rl = 0, (Te & 6) !== 0) throw Error(s(331));
      var c = Te;
      if (Te |= 4, Dr(u.current), Nr(
        u,
        u.current,
        i,
        l
      ), Te = c, Bn(0, !1), St && typeof St.onPostCommitFiberRoot == "function")
        try {
          St.onPostCommitFiberRoot(Pa, u);
        } catch {
        }
      return !0;
    } finally {
      H.p = n, A.T = a, Wr(e, t);
    }
  }
  function Fr(e, t, l) {
    t = Ht(l, t), t = Uc(e.stateNode, t, 2), e = Al(e, t, 2), e !== null && (tn(e, 2), Jt(e));
  }
  function Oe(e, t, l) {
    if (e.tag === 3)
      Fr(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Fr(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Cl === null || !Cl.has(a))) {
            e = Ht(l, e), l = Io(2), a = Al(t, l, 2), a !== null && (Po(
              l,
              a,
              t,
              e
            ), tn(a, 2), Jt(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function af(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Fh();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (Wc = !0, n.add(l), e = ly.bind(null, e, t, l), t.then(e, e));
  }
  function ly(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Re === e && (ye & l) === l && (Xe === 4 || Xe === 3 && (ye & 62914560) === ye && 300 > bt() - Xu ? (Te & 2) === 0 && Ga(e, 0) : $c |= l, Ya === ye && (Ya = 0)), Jt(e);
  }
  function Ir(e, t) {
    t === 0 && (t = Vf()), e = Kl(e, t), e !== null && (tn(e, t), Jt(e));
  }
  function ay(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Ir(e, l);
  }
  function ny(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(s(314));
    }
    a !== null && a.delete(t), Ir(e, l);
  }
  function uy(e, t) {
    return Ct(e, t);
  }
  var Wu = null, Xa = null, nf = !1, $u = !1, uf = !1, Rl = 0;
  function Jt(e) {
    e !== Xa && e.next === null && (Xa === null ? Wu = Xa = e : Xa = Xa.next = e), $u = !0, nf || (nf = !0, cy());
  }
  function Bn(e, t) {
    if (!uf && $u) {
      uf = !0;
      do
        for (var l = !1, a = Wu; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              u = (1 << 31 - Et(42 | e) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, ld(a, u));
          } else
            u = ye, u = eu(
              a,
              a === Re ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || en(a, u) || (l = !0, ld(a, u));
          a = a.next;
        }
      while (l);
      uf = !1;
    }
  }
  function iy() {
    Pr();
  }
  function Pr() {
    $u = nf = !1;
    var e = 0;
    Rl !== 0 && gy() && (e = Rl);
    for (var t = bt(), l = null, a = Wu; a !== null; ) {
      var n = a.next, u = ed(a, t);
      u === 0 ? (a.next = null, l === null ? Wu = n : l.next = n, n === null && (Xa = l)) : (l = a, (e !== 0 || (u & 3) !== 0) && ($u = !0)), a = n;
    }
    Fe !== 0 && Fe !== 5 || Bn(e), Rl !== 0 && (Rl = 0);
  }
  function ed(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - Et(u), c = 1 << i, o = n[i];
      o === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[i] = Rm(c, t)) : o <= t && (e.expiredLanes |= c), u &= ~c;
    }
    if (t = Re, l = ye, l = eu(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (xe === 2 || xe === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && Fa(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || en(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && Fa(a), Si(l)) {
        case 2:
        case 8:
          l = Qf;
          break;
        case 32:
          l = $n;
          break;
        case 268435456:
          l = Lf;
          break;
        default:
          l = $n;
      }
      return a = td.bind(null, e), l = Ct(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && Fa(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function td(e, t) {
    if (Fe !== 0 && Fe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Ju() && e.callbackNode !== l)
      return null;
    var a = ye;
    return a = eu(
      e,
      e === Re ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (Br(e, a, t), ed(e, bt()), e.callbackNode != null && e.callbackNode === l ? td.bind(null, e) : null);
  }
  function ld(e, t) {
    if (Ju()) return null;
    Br(e, t, !0);
  }
  function cy() {
    by(function() {
      (Te & 6) !== 0 ? Ct(
        Xf,
        iy
      ) : Pr();
    });
  }
  function cf() {
    if (Rl === 0) {
      var e = Oa;
      e === 0 && (e = Fn, Fn <<= 1, (Fn & 261888) === 0 && (Fn = 256)), Rl = e;
    }
    return Rl;
  }
  function ad(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : nu("" + e);
  }
  function nd(e, t) {
    var l = t.ownerDocument.createElement("input");
    return l.name = t.name, l.value = t.value, e.id && l.setAttribute("form", e.id), t.parentNode.insertBefore(l, t), e = new FormData(e), l.parentNode.removeChild(l), e;
  }
  function fy(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var u = ad(
        (n[rt] || null).action
      ), i = a.submitter;
      i && (t = (t = i[rt] || null) ? ad(t.formAction) : i.getAttribute("formAction"), t !== null && (u = t, i = null));
      var c = new fu(
        "action",
        "action",
        null,
        a,
        n
      );
      e.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Rl !== 0) {
                  var o = i ? nd(n, i) : new FormData(n);
                  xc(
                    l,
                    {
                      pending: !0,
                      data: o,
                      method: n.method,
                      action: u
                    },
                    null,
                    o
                  );
                }
              } else
                typeof u == "function" && (c.preventDefault(), o = i ? nd(n, i) : new FormData(n), xc(
                  l,
                  {
                    pending: !0,
                    data: o,
                    method: n.method,
                    action: u
                  },
                  u,
                  o
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var ff = 0; ff < Qi.length; ff++) {
    var sf = Qi[ff], sy = sf.toLowerCase(), oy = sf[0].toUpperCase() + sf.slice(1);
    kt(
      sy,
      "on" + oy
    );
  }
  kt(Hs, "onAnimationEnd"), kt(ws, "onAnimationIteration"), kt(Bs, "onAnimationStart"), kt("dblclick", "onDoubleClick"), kt("focusin", "onFocus"), kt("focusout", "onBlur"), kt(xh, "onTransitionRun"), kt(Oh, "onTransitionStart"), kt(Nh, "onTransitionCancel"), kt(qs, "onTransitionEnd"), ma("onMouseEnter", ["mouseout", "mouseover"]), ma("onMouseLeave", ["mouseout", "mouseover"]), ma("onPointerEnter", ["pointerout", "pointerover"]), ma("onPointerLeave", ["pointerout", "pointerover"]), Ql(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ql(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ql("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ql(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ql(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ql(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var qn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), ry = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qn)
  );
  function ud(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], o = c.instance, b = c.currentTarget;
            if (c = c.listener, o !== u && n.isPropagationStopped())
              break e;
            u = c, n.currentTarget = b;
            try {
              u(n);
            } catch (_) {
              ru(_);
            }
            n.currentTarget = null, u = o;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], o = c.instance, b = c.currentTarget, c = c.listener, o !== u && n.isPropagationStopped())
              break e;
            u = c, n.currentTarget = b;
            try {
              u(n);
            } catch (_) {
              ru(_);
            }
            n.currentTarget = null, u = o;
          }
      }
    }
  }
  function he(e, t) {
    var l = t[Ei];
    l === void 0 && (l = t[Ei] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (id(t, e, 2, !1), l.add(a));
  }
  function of(e, t, l) {
    var a = 0;
    t && (a |= 4), id(
      l,
      e,
      a,
      t
    );
  }
  var Fu = "_reactListening" + Math.random().toString(36).slice(2);
  function rf(e) {
    if (!e[Fu]) {
      e[Fu] = !0, If.forEach(function(l) {
        l !== "selectionchange" && (ry.has(l) || of(l, !1, e), of(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Fu] || (t[Fu] = !0, of("selectionchange", !1, t));
    }
  }
  function id(e, t, l, a) {
    switch (wd(t)) {
      case 2:
        var n = jy;
        break;
      case 8:
        n = Gy;
        break;
      default:
        n = xf;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !Ci || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function df(e, t, l, a, n) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === n) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var o = i.tag;
              if ((o === 3 || o === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = oa(c), i === null) return;
            if (o = i.tag, o === 5 || o === 6 || o === 26 || o === 27) {
              a = u = i;
              continue e;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    os(function() {
      var b = u, _ = Ni(l), M = [];
      e: {
        var S = Ys.get(e);
        if (S !== void 0) {
          var E = fu, Q = e;
          switch (e) {
            case "keypress":
              if (iu(l) === 0) break e;
            case "keydown":
            case "keyup":
              E = nh;
              break;
            case "focusin":
              Q = "focus", E = Hi;
              break;
            case "focusout":
              Q = "blur", E = Hi;
              break;
            case "beforeblur":
            case "afterblur":
              E = Hi;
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
              E = ms;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              E = Zm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = ch;
              break;
            case Hs:
            case ws:
            case Bs:
              E = Wm;
              break;
            case qs:
              E = sh;
              break;
            case "scroll":
            case "scrollend":
              E = Lm;
              break;
            case "wheel":
              E = rh;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = Fm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              E = ys;
              break;
            case "toggle":
            case "beforetoggle":
              E = mh;
          }
          var te = (t & 4) !== 0, Ue = !te && (e === "scroll" || e === "scrollend"), v = te ? S !== null ? S + "Capture" : null : S;
          te = [];
          for (var d = b, p; d !== null; ) {
            var N = d;
            if (p = N.stateNode, N = N.tag, N !== 5 && N !== 26 && N !== 27 || p === null || v === null || (N = nn(d, v), N != null && te.push(
              Yn(d, N, p)
            )), Ue) break;
            d = d.return;
          }
          0 < te.length && (S = new E(
            S,
            Q,
            null,
            l,
            _
          ), M.push({ event: S, listeners: te }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (S = e === "mouseover" || e === "pointerover", E = e === "mouseout" || e === "pointerout", S && l !== Oi && (Q = l.relatedTarget || l.fromElement) && (oa(Q) || Q[sa]))
            break e;
          if ((E || S) && (S = _.window === _ ? _ : (S = _.ownerDocument) ? S.defaultView || S.parentWindow : window, E ? (Q = l.relatedTarget || l.toElement, E = b, Q = Q ? oa(Q) : null, Q !== null && (Ue = D(Q), te = Q.tag, Q !== Ue || te !== 5 && te !== 27 && te !== 6) && (Q = null)) : (E = null, Q = b), E !== Q)) {
            if (te = ms, N = "onMouseLeave", v = "onMouseEnter", d = "mouse", (e === "pointerout" || e === "pointerover") && (te = ys, N = "onPointerLeave", v = "onPointerEnter", d = "pointer"), Ue = E == null ? S : an(E), p = Q == null ? S : an(Q), S = new te(
              N,
              d + "leave",
              E,
              l,
              _
            ), S.target = Ue, S.relatedTarget = p, N = null, oa(_) === b && (te = new te(
              v,
              d + "enter",
              Q,
              l,
              _
            ), te.target = p, te.relatedTarget = Ue, N = te), Ue = N, E && Q)
              t: {
                for (te = dy, v = E, d = Q, p = 0, N = v; N; N = te(N))
                  p++;
                N = 0;
                for (var $ = d; $; $ = te($))
                  N++;
                for (; 0 < p - N; )
                  v = te(v), p--;
                for (; 0 < N - p; )
                  d = te(d), N--;
                for (; p--; ) {
                  if (v === d || d !== null && v === d.alternate) {
                    te = v;
                    break t;
                  }
                  v = te(v), d = te(d);
                }
                te = null;
              }
            else te = null;
            E !== null && cd(
              M,
              S,
              E,
              te,
              !1
            ), Q !== null && Ue !== null && cd(
              M,
              Ue,
              Q,
              te,
              !0
            );
          }
        }
        e: {
          if (S = b ? an(b) : window, E = S.nodeName && S.nodeName.toLowerCase(), E === "select" || E === "input" && S.type === "file")
            var Ee = Ts;
          else if (Es(S))
            if (As)
              Ee = Th;
            else {
              Ee = Eh;
              var Z = Sh;
            }
          else
            E = S.nodeName, !E || E.toLowerCase() !== "input" || S.type !== "checkbox" && S.type !== "radio" ? b && xi(b.elementType) && (Ee = Ts) : Ee = zh;
          if (Ee && (Ee = Ee(e, b))) {
            zs(
              M,
              Ee,
              l,
              _
            );
            break e;
          }
          Z && Z(e, S, b), e === "focusout" && b && S.type === "number" && b.memoizedProps.value != null && _i(S, "number", S.value);
        }
        switch (Z = b ? an(b) : window, e) {
          case "focusin":
            (Es(Z) || Z.contentEditable === "true") && (ba = Z, Gi = b, mn = null);
            break;
          case "focusout":
            mn = Gi = ba = null;
            break;
          case "mousedown":
            ki = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ki = !1, Us(M, l, _);
            break;
          case "selectionchange":
            if (_h) break;
          case "keydown":
          case "keyup":
            Us(M, l, _);
        }
        var oe;
        if (Bi)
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
          pa ? bs(e, l) && (ve = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ve = "onCompositionStart");
        ve && (vs && l.locale !== "ko" && (pa || ve !== "onCompositionStart" ? ve === "onCompositionEnd" && pa && (oe = rs()) : (gl = _, Di = "value" in gl ? gl.value : gl.textContent, pa = !0)), Z = Iu(b, ve), 0 < Z.length && (ve = new hs(
          ve,
          e,
          null,
          l,
          _
        ), M.push({ event: ve, listeners: Z }), oe ? ve.data = oe : (oe = Ss(l), oe !== null && (ve.data = oe)))), (oe = yh ? vh(e, l) : gh(e, l)) && (ve = Iu(b, "onBeforeInput"), 0 < ve.length && (Z = new hs(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          _
        ), M.push({
          event: Z,
          listeners: ve
        }), Z.data = oe)), fy(
          M,
          e,
          b,
          l,
          _
        );
      }
      ud(M, t);
    });
  }
  function Yn(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Iu(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = nn(e, l), n != null && a.unshift(
        Yn(e, n, u)
      ), n = nn(e, t), n != null && a.push(
        Yn(e, n, u)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function dy(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function cd(e, t, l, a, n) {
    for (var u = t._reactName, i = []; l !== null && l !== a; ) {
      var c = l, o = c.alternate, b = c.stateNode;
      if (c = c.tag, o !== null && o === a) break;
      c !== 5 && c !== 26 && c !== 27 || b === null || (o = b, n ? (b = nn(l, u), b != null && i.unshift(
        Yn(l, b, o)
      )) : n || (b = nn(l, u), b != null && i.push(
        Yn(l, b, o)
      ))), l = l.return;
    }
    i.length !== 0 && e.push({ event: t, listeners: i });
  }
  var my = /\r\n?/g, hy = /\u0000|\uFFFD/g;
  function fd(e) {
    return (typeof e == "string" ? e : "" + e).replace(my, `
`).replace(hy, "");
  }
  function sd(e, t) {
    return t = fd(t), fd(e) === t;
  }
  function De(e, t, l, a, n, u) {
    switch (l) {
      case "children":
        typeof a == "string" ? t === "body" || t === "textarea" && a === "" || ya(e, a) : (typeof a == "number" || typeof a == "bigint") && t !== "body" && ya(e, "" + a);
        break;
      case "className":
        lu(e, "class", a);
        break;
      case "tabIndex":
        lu(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        lu(e, l, a);
        break;
      case "style":
        fs(e, a, u);
        break;
      case "data":
        if (t !== "object") {
          lu(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = nu("" + a), e.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (l === "formAction" ? (t !== "input" && De(e, t, "name", n.name, n, null), De(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), De(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), De(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (De(e, t, "encType", n.encType, n, null), De(e, t, "method", n.method, n, null), De(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = nu("" + a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = $t);
        break;
      case "onScroll":
        a != null && he("scroll", e);
        break;
      case "onScrollEnd":
        a != null && he("scrollend", e);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(s(60));
            e.innerHTML = l;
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        l = nu("" + a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "" + a) : e.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(l) : e.setAttribute(l, a);
        break;
      case "popover":
        he("beforetoggle", e), he("toggle", e), tu(e, "popover", a);
        break;
      case "xlinkActuate":
        Wt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Wt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Wt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Wt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Wt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Wt(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Wt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Wt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Wt(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        tu(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N") && (l = Xm.get(l) || l, tu(e, l, a));
    }
  }
  function mf(e, t, l, a, n, u) {
    switch (l) {
      case "style":
        fs(e, a, u);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(s(60));
            e.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof a == "string" ? ya(e, a) : (typeof a == "number" || typeof a == "bigint") && ya(e, "" + a);
        break;
      case "onScroll":
        a != null && he("scroll", e);
        break;
      case "onScrollEnd":
        a != null && he("scrollend", e);
        break;
      case "onClick":
        a != null && (e.onclick = $t);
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
        if (!Pf.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), t = l.slice(2, n ? l.length - 7 : void 0), u = e[rt] || null, u = u != null ? u[l] : null, typeof u == "function" && e.removeEventListener(t, u, n), typeof a == "function")) {
              typeof u != "function" && u !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(t, a, n);
              break e;
            }
            l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : tu(e, l, a);
          }
    }
  }
  function ct(e, t, l) {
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
        he("error", e), he("load", e);
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var i = l[u];
            if (i != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, t));
                default:
                  De(e, t, u, i, l, null);
              }
          }
        n && De(e, t, "srcSet", l.srcSet, l, null), a && De(e, t, "src", l.src, l, null);
        return;
      case "input":
        he("invalid", e);
        var c = u = i = n = null, o = null, b = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var _ = l[a];
            if (_ != null)
              switch (a) {
                case "name":
                  n = _;
                  break;
                case "type":
                  i = _;
                  break;
                case "checked":
                  o = _;
                  break;
                case "defaultChecked":
                  b = _;
                  break;
                case "value":
                  u = _;
                  break;
                case "defaultValue":
                  c = _;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (_ != null)
                    throw Error(s(137, t));
                  break;
                default:
                  De(e, t, a, _, l, null);
              }
          }
        ns(
          e,
          u,
          c,
          o,
          b,
          i,
          n,
          !1
        );
        return;
      case "select":
        he("invalid", e), a = i = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (c = l[n], c != null))
            switch (n) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                De(e, t, n, c, l, null);
            }
        t = u, l = i, e.multiple = !!a, t != null ? ha(e, !!a, t, !1) : l != null && ha(e, !!a, l, !0);
        return;
      case "textarea":
        he("invalid", e), u = n = a = null;
        for (i in l)
          if (l.hasOwnProperty(i) && (c = l[i], c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                n = c;
                break;
              case "children":
                u = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(s(91));
                break;
              default:
                De(e, t, i, c, l, null);
            }
        is(e, a, n, u);
        return;
      case "option":
        for (o in l)
          l.hasOwnProperty(o) && (a = l[o], a != null) && (o === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : De(e, t, o, a, l, null));
        return;
      case "dialog":
        he("beforetoggle", e), he("toggle", e), he("cancel", e), he("close", e);
        break;
      case "iframe":
      case "object":
        he("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < qn.length; a++)
          he(qn[a], e);
        break;
      case "image":
        he("error", e), he("load", e);
        break;
      case "details":
        he("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        he("error", e), he("load", e);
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
        for (b in l)
          if (l.hasOwnProperty(b) && (a = l[b], a != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, t));
              default:
                De(e, t, b, a, l, null);
            }
        return;
      default:
        if (xi(t)) {
          for (_ in l)
            l.hasOwnProperty(_) && (a = l[_], a !== void 0 && mf(
              e,
              t,
              _,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (c in l)
      l.hasOwnProperty(c) && (a = l[c], a != null && De(e, t, c, a, l, null));
  }
  function yy(e, t, l, a) {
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
        var n = null, u = null, i = null, c = null, o = null, b = null, _ = null;
        for (E in l) {
          var M = l[E];
          if (l.hasOwnProperty(E) && M != null)
            switch (E) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                o = M;
              default:
                a.hasOwnProperty(E) || De(e, t, E, null, a, M);
            }
        }
        for (var S in a) {
          var E = a[S];
          if (M = l[S], a.hasOwnProperty(S) && (E != null || M != null))
            switch (S) {
              case "type":
                u = E;
                break;
              case "name":
                n = E;
                break;
              case "checked":
                b = E;
                break;
              case "defaultChecked":
                _ = E;
                break;
              case "value":
                i = E;
                break;
              case "defaultValue":
                c = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(s(137, t));
                break;
              default:
                E !== M && De(
                  e,
                  t,
                  S,
                  E,
                  a,
                  M
                );
            }
        }
        Ai(
          e,
          i,
          c,
          o,
          b,
          _,
          u,
          n
        );
        return;
      case "select":
        E = i = c = S = null;
        for (u in l)
          if (o = l[u], l.hasOwnProperty(u) && o != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                E = o;
              default:
                a.hasOwnProperty(u) || De(
                  e,
                  t,
                  u,
                  null,
                  a,
                  o
                );
            }
        for (n in a)
          if (u = a[n], o = l[n], a.hasOwnProperty(n) && (u != null || o != null))
            switch (n) {
              case "value":
                S = u;
                break;
              case "defaultValue":
                c = u;
                break;
              case "multiple":
                i = u;
              default:
                u !== o && De(
                  e,
                  t,
                  n,
                  u,
                  a,
                  o
                );
            }
        t = c, l = i, a = E, S != null ? ha(e, !!l, S, !1) : !!a != !!l && (t != null ? ha(e, !!l, t, !0) : ha(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        E = S = null;
        for (c in l)
          if (n = l[c], l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                De(e, t, c, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                S = n;
                break;
              case "defaultValue":
                E = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(s(91));
                break;
              default:
                n !== u && De(e, t, i, n, a, u);
            }
        us(e, S, E);
        return;
      case "option":
        for (var Q in l)
          S = l[Q], l.hasOwnProperty(Q) && S != null && !a.hasOwnProperty(Q) && (Q === "selected" ? e.selected = !1 : De(
            e,
            t,
            Q,
            null,
            a,
            S
          ));
        for (o in a)
          S = a[o], E = l[o], a.hasOwnProperty(o) && S !== E && (S != null || E != null) && (o === "selected" ? e.selected = S && typeof S != "function" && typeof S != "symbol" : De(
            e,
            t,
            o,
            S,
            a,
            E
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
        for (var te in l)
          S = l[te], l.hasOwnProperty(te) && S != null && !a.hasOwnProperty(te) && De(e, t, te, null, a, S);
        for (b in a)
          if (S = a[b], E = l[b], a.hasOwnProperty(b) && S !== E && (S != null || E != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null)
                  throw Error(s(137, t));
                break;
              default:
                De(
                  e,
                  t,
                  b,
                  S,
                  a,
                  E
                );
            }
        return;
      default:
        if (xi(t)) {
          for (var Ue in l)
            S = l[Ue], l.hasOwnProperty(Ue) && S !== void 0 && !a.hasOwnProperty(Ue) && mf(
              e,
              t,
              Ue,
              void 0,
              a,
              S
            );
          for (_ in a)
            S = a[_], E = l[_], !a.hasOwnProperty(_) || S === E || S === void 0 && E === void 0 || mf(
              e,
              t,
              _,
              S,
              a,
              E
            );
          return;
        }
    }
    for (var v in l)
      S = l[v], l.hasOwnProperty(v) && S != null && !a.hasOwnProperty(v) && De(e, t, v, null, a, S);
    for (M in a)
      S = a[M], E = l[M], !a.hasOwnProperty(M) || S === E || S == null && E == null || De(e, t, M, S, a, E);
  }
  function od(e) {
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
  function vy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, c = n.duration;
        if (u && c && od(i)) {
          for (i = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
            var o = l[a], b = o.startTime;
            if (b > c) break;
            var _ = o.transferSize, M = o.initiatorType;
            _ && od(M) && (o = o.responseEnd, i += _ * (o < c ? 1 : (c - b) / (o - b)));
          }
          if (--a, t += 8 * (u + i) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var hf = null, yf = null;
  function Pu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function rd(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function dd(e, t) {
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
  function vf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var gf = null;
  function gy() {
    var e = window.event;
    return e && e.type === "popstate" ? e === gf ? !1 : (gf = e, !0) : (gf = null, !1);
  }
  var md = typeof setTimeout == "function" ? setTimeout : void 0, py = typeof clearTimeout == "function" ? clearTimeout : void 0, hd = typeof Promise == "function" ? Promise : void 0, by = typeof queueMicrotask == "function" ? queueMicrotask : typeof hd < "u" ? function(e) {
    return hd.resolve(null).then(e).catch(Sy);
  } : md;
  function Sy(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Hl(e) {
    return e === "head";
  }
  function yd(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), Za(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          jn(e.ownerDocument.documentElement);
        else if (l === "head") {
          l = e.ownerDocument.head, jn(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, c = u.nodeName;
            u[ln] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && jn(e.ownerDocument.body);
      l = n;
    } while (l);
    Za(t);
  }
  function vd(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = a;
    } while (l);
  }
  function pf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          pf(l), zi(l);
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
  function Ey(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[ln])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = jt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function zy(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = jt(e.nextSibling), e === null)) return null;
    return e;
  }
  function gd(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = jt(e.nextSibling), e === null)) return null;
    return e;
  }
  function bf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Sf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Ty(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function jt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Ef = null;
  function pd(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return jt(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function bd(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else l !== "/$" && l !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Sd(e, t, l) {
    switch (t = Pu(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(s(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(s(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(s(454));
        return e;
      default:
        throw Error(s(451));
    }
  }
  function jn(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    zi(e);
  }
  var Gt = /* @__PURE__ */ new Map(), Ed = /* @__PURE__ */ new Set();
  function ei(e) {
    return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
  }
  var dl = H.d;
  H.d = {
    f: Ay,
    r: _y,
    D: xy,
    C: Oy,
    L: Ny,
    m: My,
    X: Dy,
    S: Cy,
    M: Uy
  };
  function Ay() {
    var e = dl.f(), t = Vu();
    return e || t;
  }
  function _y(e) {
    var t = ra(e);
    t !== null && t.tag === 5 && t.type === "form" ? Yo(t) : dl.r(e);
  }
  var Qa = typeof document > "u" ? null : document;
  function zd(e, t, l) {
    var a = Qa;
    if (a && typeof t == "string" && t) {
      var n = Ut(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), Ed.has(n) || (Ed.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), ct(t, "link", e), tt(t), a.head.appendChild(t)));
    }
  }
  function xy(e) {
    dl.D(e), zd("dns-prefetch", e, null);
  }
  function Oy(e, t) {
    dl.C(e, t), zd("preconnect", e, t);
  }
  function Ny(e, t, l) {
    dl.L(e, t, l);
    var a = Qa;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + Ut(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Ut(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Ut(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Ut(e) + '"]';
      var u = n;
      switch (t) {
        case "style":
          u = La(e);
          break;
        case "script":
          u = Va(e);
      }
      Gt.has(u) || (e = q(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), Gt.set(u, e), a.querySelector(n) !== null || t === "style" && a.querySelector(Gn(u)) || t === "script" && a.querySelector(kn(u)) || (t = a.createElement("link"), ct(t, "link", e), tt(t), a.head.appendChild(t)));
    }
  }
  function My(e, t) {
    dl.m(e, t);
    var l = Qa;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Ut(a) + '"][href="' + Ut(e) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Va(e);
      }
      if (!Gt.has(u) && (e = q({ rel: "modulepreload", href: e }, t), Gt.set(u, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(kn(u)))
              return;
        }
        a = l.createElement("link"), ct(a, "link", e), tt(a), l.head.appendChild(a);
      }
    }
  }
  function Cy(e, t, l) {
    dl.S(e, t, l);
    var a = Qa;
    if (a && e) {
      var n = da(a).hoistableStyles, u = La(e);
      t = t || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          Gn(u)
        ))
          c.loading = 5;
        else {
          e = q(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = Gt.get(u)) && zf(e, l);
          var o = i = a.createElement("link");
          tt(o), ct(o, "link", e), o._p = new Promise(function(b, _) {
            o.onload = b, o.onerror = _;
          }), o.addEventListener("load", function() {
            c.loading |= 1;
          }), o.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, ti(i, t, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, n.set(u, i);
      }
    }
  }
  function Dy(e, t) {
    dl.X(e, t);
    var l = Qa;
    if (l && e) {
      var a = da(l).hoistableScripts, n = Va(e), u = a.get(n);
      u || (u = l.querySelector(kn(n)), u || (e = q({ src: e, async: !0 }, t), (t = Gt.get(n)) && Tf(e, t), u = l.createElement("script"), tt(u), ct(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Uy(e, t) {
    dl.M(e, t);
    var l = Qa;
    if (l && e) {
      var a = da(l).hoistableScripts, n = Va(e), u = a.get(n);
      u || (u = l.querySelector(kn(n)), u || (e = q({ src: e, async: !0, type: "module" }, t), (t = Gt.get(n)) && Tf(e, t), u = l.createElement("script"), tt(u), ct(u, "link", e), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Td(e, t, l, a) {
    var n = (n = ie.current) ? ei(n) : null;
    if (!n) throw Error(s(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (t = La(l.href), l = da(
          n
        ).hoistableStyles, a = l.get(t), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = La(l.href);
          var u = da(
            n
          ).hoistableStyles, i = u.get(e);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, i), (u = n.querySelector(
            Gn(e)
          )) && !u._p && (i.instance = u, i.state.loading = 5), Gt.has(e) || (l = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Gt.set(e, l), u || Ry(
            n,
            e,
            l,
            i.state
          ))), t && a === null)
            throw Error(s(528, ""));
          return i;
        }
        if (t && a !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Va(l), l = da(
          n
        ).hoistableScripts, a = l.get(t), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(t, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(s(444, e));
    }
  }
  function La(e) {
    return 'href="' + Ut(e) + '"';
  }
  function Gn(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Ad(e) {
    return q({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Ry(e, t, l, a) {
    e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? a.loading = 1 : (t = e.createElement("link"), a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    }), ct(t, "link", l), tt(t), e.head.appendChild(t));
  }
  function Va(e) {
    return '[src="' + Ut(e) + '"]';
  }
  function kn(e) {
    return "script[async]" + e;
  }
  function _d(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Ut(l.href) + '"]'
          );
          if (a)
            return t.instance = a, tt(a), a;
          var n = q({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), tt(a), ct(a, "style", n), ti(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = La(l.href);
          var u = e.querySelector(
            Gn(n)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, tt(u), u;
          a = Ad(l), (n = Gt.get(n)) && zf(a, n), u = (e.ownerDocument || e).createElement("link"), tt(u);
          var i = u;
          return i._p = new Promise(function(c, o) {
            i.onload = c, i.onerror = o;
          }), ct(u, "link", a), t.state.loading |= 4, ti(u, l.precedence, e), t.instance = u;
        case "script":
          return u = Va(l.src), (n = e.querySelector(
            kn(u)
          )) ? (t.instance = n, tt(n), n) : (a = l, (n = Gt.get(u)) && (a = q({}, l), Tf(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), tt(n), ct(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(s(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, ti(a, l.precedence, e));
    return t.instance;
  }
  function ti(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === t) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function zf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Tf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var li = null;
  function xd(e, t, l) {
    if (li === null) {
      var a = /* @__PURE__ */ new Map(), n = li = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = li, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[ln] || u[at] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(t) || "";
        i = e + i;
        var c = a.get(i);
        c ? c.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function Od(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function Hy(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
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
        return t.rel === "stylesheet" ? (e = t.disabled, typeof t.precedence == "string" && e == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Nd(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function wy(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = La(a.href), u = t.querySelector(
          Gn(n)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = ai.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = u, tt(u);
          return;
        }
        u = t.ownerDocument || t, a = Ad(a), (n = Gt.get(n)) && zf(a, n), u = u.createElement("link"), tt(u);
        var i = u;
        i._p = new Promise(function(c, o) {
          i.onload = c, i.onerror = o;
        }), ct(u, "link", a), l.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = ai.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Af = 0;
  function By(e, t) {
    return e.stylesheets && e.count === 0 && ui(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && ui(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Af === 0 && (Af = 62500 * vy());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ui(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > Af ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function ai() {
    if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
      if (this.stylesheets) ui(this, this.stylesheets);
      else if (this.unsuspend) {
        var e = this.unsuspend;
        this.unsuspend = null, e();
      }
    }
  }
  var ni = null;
  function ui(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, ni = /* @__PURE__ */ new Map(), t.forEach(qy, e), ni = null, ai.call(e));
  }
  function qy(e, t) {
    if (!(t.state.loading & 4)) {
      var l = ni.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), ni.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = t.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = ai.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Xn = {
    $$typeof: Y,
    Provider: null,
    Consumer: null,
    _currentValue: C,
    _currentValue2: C,
    _threadCount: 0
  };
  function Yy(e, t, l, a, n, u, i, c, o) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = pi(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = pi(0), this.hiddenUpdates = pi(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = o, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Md(e, t, l, a, n, u, i, c, o, b, _, M) {
    return e = new Yy(
      e,
      t,
      l,
      i,
      o,
      b,
      _,
      M,
      c
    ), t = 1, u === !0 && (t |= 24), u = Tt(3, null, null, t), e.current = u, u.stateNode = e, t = lc(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, ic(u), e;
  }
  function Cd(e) {
    return e ? (e = za, e) : za;
  }
  function Dd(e, t, l, a, n, u) {
    n = Cd(n), a.context === null ? a.context = n : a.pendingContext = n, a = Tl(t), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Al(e, a, t), l !== null && (gt(l, e, t), Sn(l, e, t));
  }
  function Ud(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function _f(e, t) {
    Ud(e, t), (e = e.alternate) && Ud(e, t);
  }
  function Rd(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Kl(e, 67108864);
      t !== null && gt(t, e, 67108864), _f(e, 67108864);
    }
  }
  function Hd(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Nt();
      t = bi(t);
      var l = Kl(e, t);
      l !== null && gt(l, e, t), _f(e, t);
    }
  }
  var ii = !0;
  function jy(e, t, l, a) {
    var n = A.T;
    A.T = null;
    var u = H.p;
    try {
      H.p = 2, xf(e, t, l, a);
    } finally {
      H.p = u, A.T = n;
    }
  }
  function Gy(e, t, l, a) {
    var n = A.T;
    A.T = null;
    var u = H.p;
    try {
      H.p = 8, xf(e, t, l, a);
    } finally {
      H.p = u, A.T = n;
    }
  }
  function xf(e, t, l, a) {
    if (ii) {
      var n = Of(a);
      if (n === null)
        df(
          e,
          t,
          a,
          ci,
          l
        ), Bd(e, a);
      else if (Xy(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (Bd(e, a), t & 4 && -1 < ky.indexOf(e)) {
        for (; n !== null; ) {
          var u = ra(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = Xl(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var o = 1 << 31 - Et(i);
                      c.entanglements[1] |= o, i &= ~o;
                    }
                    Jt(u), (Te & 6) === 0 && (Qu = bt() + 500, Bn(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = Kl(u, 2), c !== null && gt(c, u, 2), Vu(), _f(u, 2);
            }
          if (u = Of(a), u === null && df(
            e,
            t,
            a,
            ci,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        df(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function Of(e) {
    return e = Ni(e), Nf(e);
  }
  var ci = null;
  function Nf(e) {
    if (ci = null, e = oa(e), e !== null) {
      var t = D(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = w(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = B(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return ci = e, null;
  }
  function wd(e) {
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
        switch (xm()) {
          case Xf:
            return 2;
          case Qf:
            return 8;
          case $n:
          case Om:
            return 32;
          case Lf:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Mf = !1, wl = null, Bl = null, ql = null, Qn = /* @__PURE__ */ new Map(), Ln = /* @__PURE__ */ new Map(), Yl = [], ky = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Bd(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        wl = null;
        break;
      case "dragenter":
      case "dragleave":
        Bl = null;
        break;
      case "mouseover":
      case "mouseout":
        ql = null;
        break;
      case "pointerover":
      case "pointerout":
        Qn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ln.delete(t.pointerId);
    }
  }
  function Vn(e, t, l, a, n, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, t !== null && (t = ra(t), t !== null && Rd(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Xy(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return wl = Vn(
          wl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Bl = Vn(
          Bl,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return ql = Vn(
          ql,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return Qn.set(
          u,
          Vn(
            Qn.get(u) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, Ln.set(
          u,
          Vn(
            Ln.get(u) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function qd(e) {
    var t = oa(e.target);
    if (t !== null) {
      var l = D(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = w(l), t !== null) {
            e.blockedOn = t, $f(e.priority, function() {
              Hd(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = B(l), t !== null) {
            e.blockedOn = t, $f(e.priority, function() {
              Hd(l);
            });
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
  function fi(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Of(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Oi = a, l.target.dispatchEvent(a), Oi = null;
      } else
        return t = ra(l), t !== null && Rd(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Yd(e, t, l) {
    fi(e) && l.delete(t);
  }
  function Qy() {
    Mf = !1, wl !== null && fi(wl) && (wl = null), Bl !== null && fi(Bl) && (Bl = null), ql !== null && fi(ql) && (ql = null), Qn.forEach(Yd), Ln.forEach(Yd);
  }
  function si(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Mf || (Mf = !0, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      Qy
    )));
  }
  var oi = null;
  function jd(e) {
    oi !== e && (oi = e, f.unstable_scheduleCallback(
      f.unstable_NormalPriority,
      function() {
        oi === e && (oi = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (Nf(a || l) === null)
              continue;
            break;
          }
          var u = ra(l);
          u !== null && (e.splice(t, 3), t -= 3, xc(
            u,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function Za(e) {
    function t(o) {
      return si(o, e);
    }
    wl !== null && si(wl, e), Bl !== null && si(Bl, e), ql !== null && si(ql, e), Qn.forEach(t), Ln.forEach(t);
    for (var l = 0; l < Yl.length; l++) {
      var a = Yl[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Yl.length && (l = Yl[0], l.blockedOn === null); )
      qd(l), l.blockedOn === null && Yl.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[rt] || null;
        if (typeof u == "function")
          i || jd(l);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[rt] || null)
              c = i.formAction;
            else if (Nf(n) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), jd(l);
        }
      }
  }
  function Gd() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(i) {
            return n = i;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function Cf(e) {
    this._internalRoot = e;
  }
  ri.prototype.render = Cf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(s(409));
    var l = t.current, a = Nt();
    Dd(l, a, e, t, null, null);
  }, ri.prototype.unmount = Cf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Dd(e.current, 2, null, e, null, null), Vu(), t[sa] = null;
    }
  };
  function ri(e) {
    this._internalRoot = e;
  }
  ri.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Wf();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Yl.length && t !== 0 && t < Yl[l].priority; l++) ;
      Yl.splice(l, 0, e), l === 0 && qd(e);
    }
  };
  var kd = y.version;
  if (kd !== "19.2.3")
    throw Error(
      s(
        527,
        kd,
        "19.2.3"
      )
    );
  H.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(s(188)) : (e = Object.keys(e).join(","), Error(s(268, e)));
    return e = g(t), e = e !== null ? j(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Ly = {
    bundleType: 0,
    version: "19.2.3",
    rendererPackageName: "react-dom",
    currentDispatcherRef: A,
    reconcilerVersion: "19.2.3"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var di = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!di.isDisabled && di.supportsFiber)
      try {
        Pa = di.inject(
          Ly
        ), St = di;
      } catch {
      }
  }
  return Zn.createRoot = function(e, t) {
    if (!z(e)) throw Error(s(299));
    var l = !1, a = "", n = Jo, u = Wo, i = $o;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Md(
      e,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      u,
      i,
      Gd
    ), e[sa] = t.current, rf(e), new Cf(t);
  }, Zn.hydrateRoot = function(e, t, l) {
    if (!z(e)) throw Error(s(299));
    var a = !1, n = "", u = Jo, i = Wo, c = $o, o = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (o = l.formState)), t = Md(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      n,
      o,
      u,
      i,
      c,
      Gd
    ), t.context = Cd(null), l = t.current, a = Nt(), a = bi(a), n = Tl(a), n.callback = null, Al(l, n, a), l = a, t.current.lanes = l, tn(t, l), Jt(t), e[sa] = t.current, rf(e), new ri(t);
  }, Zn.version = "19.2.3", Zn;
}
var Wd;
function Py() {
  if (Wd) return Uf.exports;
  Wd = 1;
  function f() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (y) {
        console.error(y);
      }
  }
  return f(), Uf.exports = Iy(), Uf.exports;
}
var ev = Py();
const fm = (...f) => f.filter((y, h, s) => !!y && y.trim() !== "" && s.indexOf(y) === h).join(" ").trim();
const tv = (f) => f.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const lv = (f) => f.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (y, h, s) => s ? s.toUpperCase() : h.toLowerCase()
);
const $d = (f) => {
  const y = lv(f);
  return y.charAt(0).toUpperCase() + y.slice(1);
};
var av = {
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
const nv = (f) => {
  for (const y in f)
    if (y.startsWith("aria-") || y === "role" || y === "title")
      return !0;
  return !1;
};
const uv = P.forwardRef(
  ({
    color: f = "currentColor",
    size: y = 24,
    strokeWidth: h = 2,
    absoluteStrokeWidth: s,
    className: z = "",
    children: D,
    iconNode: w,
    ...B
  }, x) => P.createElement(
    "svg",
    {
      ref: x,
      ...av,
      width: y,
      height: y,
      stroke: f,
      strokeWidth: s ? Number(h) * 24 / Number(y) : h,
      className: fm("lucide", z),
      ...!D && !nv(B) && { "aria-hidden": "true" },
      ...B
    },
    [
      ...w.map(([g, j]) => P.createElement(g, j)),
      ...Array.isArray(D) ? D : [D]
    ]
  )
);
const ca = (f, y) => {
  const h = P.forwardRef(
    ({ className: s, ...z }, D) => P.createElement(uv, {
      ref: D,
      iconNode: y,
      className: fm(
        `lucide-${tv($d(f))}`,
        `lucide-${f}`,
        s
      ),
      ...z
    })
  );
  return h.displayName = $d(f), h;
};
const iv = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], cv = ca("copy", iv);
const fv = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
], sm = ca("key-round", fv);
const sv = [
  ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
  ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
  ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
], om = ca("monitor", sv);
const ov = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], rv = ca("refresh-cw", ov);
const dv = [
  [
    "path",
    {
      d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
      key: "1i5ecw"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], mv = ca("settings", dv);
const hv = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], yv = ca("shield-check", hv);
const vv = [
  ["circle", { cx: "10", cy: "7", r: "1", key: "dypaad" }],
  ["circle", { cx: "4", cy: "20", r: "1", key: "22iqad" }],
  ["path", { d: "M4.7 19.3 19 5", key: "1enqfc" }],
  ["path", { d: "m21 3-3 1 2 2Z", key: "d3ov82" }],
  ["path", { d: "M9.26 7.68 5 12l2 5", key: "1esawj" }],
  ["path", { d: "m10 14 5 2 3.5-3.5", key: "v8oal5" }],
  ["path", { d: "m18 12 1-1 1 1-1 1Z", key: "1bh22v" }]
], rm = ca("usb", vv);
function dm(f) {
  var y, h, s = "";
  if (typeof f == "string" || typeof f == "number") s += f;
  else if (typeof f == "object") if (Array.isArray(f)) {
    var z = f.length;
    for (y = 0; y < z; y++) f[y] && (h = dm(f[y])) && (s && (s += " "), s += h);
  } else for (h in f) f[h] && (s && (s += " "), s += h);
  return s;
}
function mm() {
  for (var f, y, h = 0, s = "", z = arguments.length; h < z; h++) (f = arguments[h]) && (y = dm(f)) && (s && (s += " "), s += y);
  return s;
}
const Fd = (f) => typeof f == "boolean" ? `${f}` : f === 0 ? "0" : f, Id = mm, gv = (f, y) => (h) => {
  var s;
  if (y?.variants == null) return Id(f, h?.class, h?.className);
  const { variants: z, defaultVariants: D } = y, w = Object.keys(z).map((g) => {
    const j = h?.[g], q = D?.[g];
    if (j === null) return null;
    const K = Fd(j) || Fd(q);
    return z[g][K];
  }), B = h && Object.entries(h).reduce((g, j) => {
    let [q, K] = j;
    return K === void 0 || (g[q] = K), g;
  }, {}), x = y == null || (s = y.compoundVariants) === null || s === void 0 ? void 0 : s.reduce((g, j) => {
    let { class: q, className: K, ...ne } = j;
    return Object.entries(ne).every((be) => {
      let [re, le] = be;
      return Array.isArray(le) ? le.includes({
        ...D,
        ...B
      }[re]) : {
        ...D,
        ...B
      }[re] === le;
    }) ? [
      ...g,
      q,
      K
    ] : g;
  }, []);
  return Id(f, w, x, h?.class, h?.className);
}, pv = (f, y) => {
  const h = new Array(f.length + y.length);
  for (let s = 0; s < f.length; s++)
    h[s] = f[s];
  for (let s = 0; s < y.length; s++)
    h[f.length + s] = y[s];
  return h;
}, bv = (f, y) => ({
  classGroupId: f,
  validator: y
}), hm = (f = /* @__PURE__ */ new Map(), y = null, h) => ({
  nextPart: f,
  validators: y,
  classGroupId: h
}), vi = "-", Pd = [], Sv = "arbitrary..", Ev = (f) => {
  const y = Tv(f), {
    conflictingClassGroups: h,
    conflictingClassGroupModifiers: s
  } = f;
  return {
    getClassGroupId: (w) => {
      if (w.startsWith("[") && w.endsWith("]"))
        return zv(w);
      const B = w.split(vi), x = B[0] === "" && B.length > 1 ? 1 : 0;
      return ym(B, x, y);
    },
    getConflictingClassGroupIds: (w, B) => {
      if (B) {
        const x = s[w], g = h[w];
        return x ? g ? pv(g, x) : x : g || Pd;
      }
      return h[w] || Pd;
    }
  };
}, ym = (f, y, h) => {
  if (f.length - y === 0)
    return h.classGroupId;
  const z = f[y], D = h.nextPart.get(z);
  if (D) {
    const g = ym(f, y + 1, D);
    if (g) return g;
  }
  const w = h.validators;
  if (w === null)
    return;
  const B = y === 0 ? f.join(vi) : f.slice(y).join(vi), x = w.length;
  for (let g = 0; g < x; g++) {
    const j = w[g];
    if (j.validator(B))
      return j.classGroupId;
  }
}, zv = (f) => f.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const y = f.slice(1, -1), h = y.indexOf(":"), s = y.slice(0, h);
  return s ? Sv + s : void 0;
})(), Tv = (f) => {
  const {
    theme: y,
    classGroups: h
  } = f;
  return Av(h, y);
}, Av = (f, y) => {
  const h = hm();
  for (const s in f) {
    const z = f[s];
    kf(z, h, s, y);
  }
  return h;
}, kf = (f, y, h, s) => {
  const z = f.length;
  for (let D = 0; D < z; D++) {
    const w = f[D];
    _v(w, y, h, s);
  }
}, _v = (f, y, h, s) => {
  if (typeof f == "string") {
    xv(f, y, h);
    return;
  }
  if (typeof f == "function") {
    Ov(f, y, h, s);
    return;
  }
  Nv(f, y, h, s);
}, xv = (f, y, h) => {
  const s = f === "" ? y : vm(y, f);
  s.classGroupId = h;
}, Ov = (f, y, h, s) => {
  if (Mv(f)) {
    kf(f(s), y, h, s);
    return;
  }
  y.validators === null && (y.validators = []), y.validators.push(bv(h, f));
}, Nv = (f, y, h, s) => {
  const z = Object.entries(f), D = z.length;
  for (let w = 0; w < D; w++) {
    const [B, x] = z[w];
    kf(x, vm(y, B), h, s);
  }
}, vm = (f, y) => {
  let h = f;
  const s = y.split(vi), z = s.length;
  for (let D = 0; D < z; D++) {
    const w = s[D];
    let B = h.nextPart.get(w);
    B || (B = hm(), h.nextPart.set(w, B)), h = B;
  }
  return h;
}, Mv = (f) => "isThemeGetter" in f && f.isThemeGetter === !0, Cv = (f) => {
  if (f < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let y = 0, h = /* @__PURE__ */ Object.create(null), s = /* @__PURE__ */ Object.create(null);
  const z = (D, w) => {
    h[D] = w, y++, y > f && (y = 0, s = h, h = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(D) {
      let w = h[D];
      if (w !== void 0)
        return w;
      if ((w = s[D]) !== void 0)
        return z(D, w), w;
    },
    set(D, w) {
      D in h ? h[D] = w : z(D, w);
    }
  };
}, jf = "!", em = ":", Dv = [], tm = (f, y, h, s, z) => ({
  modifiers: f,
  hasImportantModifier: y,
  baseClassName: h,
  maybePostfixModifierPosition: s,
  isExternal: z
}), Uv = (f) => {
  const {
    prefix: y,
    experimentalParseClassName: h
  } = f;
  let s = (z) => {
    const D = [];
    let w = 0, B = 0, x = 0, g;
    const j = z.length;
    for (let re = 0; re < j; re++) {
      const le = z[re];
      if (w === 0 && B === 0) {
        if (le === em) {
          D.push(z.slice(x, re)), x = re + 1;
          continue;
        }
        if (le === "/") {
          g = re;
          continue;
        }
      }
      le === "[" ? w++ : le === "]" ? w-- : le === "(" ? B++ : le === ")" && B--;
    }
    const q = D.length === 0 ? z : z.slice(x);
    let K = q, ne = !1;
    q.endsWith(jf) ? (K = q.slice(0, -1), ne = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      q.startsWith(jf) && (K = q.slice(1), ne = !0)
    );
    const be = g && g > x ? g - x : void 0;
    return tm(D, ne, K, be);
  };
  if (y) {
    const z = y + em, D = s;
    s = (w) => w.startsWith(z) ? D(w.slice(z.length)) : tm(Dv, !1, w, void 0, !0);
  }
  if (h) {
    const z = s;
    s = (D) => h({
      className: D,
      parseClassName: z
    });
  }
  return s;
}, Rv = (f) => {
  const y = /* @__PURE__ */ new Map();
  return f.orderSensitiveModifiers.forEach((h, s) => {
    y.set(h, 1e6 + s);
  }), (h) => {
    const s = [];
    let z = [];
    for (let D = 0; D < h.length; D++) {
      const w = h[D], B = w[0] === "[", x = y.has(w);
      B || x ? (z.length > 0 && (z.sort(), s.push(...z), z = []), s.push(w)) : z.push(w);
    }
    return z.length > 0 && (z.sort(), s.push(...z)), s;
  };
}, Hv = (f) => ({
  cache: Cv(f.cacheSize),
  parseClassName: Uv(f),
  sortModifiers: Rv(f),
  ...Ev(f)
}), wv = /\s+/, Bv = (f, y) => {
  const {
    parseClassName: h,
    getClassGroupId: s,
    getConflictingClassGroupIds: z,
    sortModifiers: D
  } = y, w = [], B = f.trim().split(wv);
  let x = "";
  for (let g = B.length - 1; g >= 0; g -= 1) {
    const j = B[g], {
      isExternal: q,
      modifiers: K,
      hasImportantModifier: ne,
      baseClassName: be,
      maybePostfixModifierPosition: re
    } = h(j);
    if (q) {
      x = j + (x.length > 0 ? " " + x : x);
      continue;
    }
    let le = !!re, se = s(le ? be.substring(0, re) : be);
    if (!se) {
      if (!le) {
        x = j + (x.length > 0 ? " " + x : x);
        continue;
      }
      if (se = s(be), !se) {
        x = j + (x.length > 0 ? " " + x : x);
        continue;
      }
      le = !1;
    }
    const Ae = K.length === 0 ? "" : K.length === 1 ? K[0] : D(K).join(":"), Y = ne ? Ae + jf : Ae, G = Y + se;
    if (w.indexOf(G) > -1)
      continue;
    w.push(G);
    const W = z(se, le);
    for (let ee = 0; ee < W.length; ++ee) {
      const J = W[ee];
      w.push(Y + J);
    }
    x = j + (x.length > 0 ? " " + x : x);
  }
  return x;
}, qv = (...f) => {
  let y = 0, h, s, z = "";
  for (; y < f.length; )
    (h = f[y++]) && (s = gm(h)) && (z && (z += " "), z += s);
  return z;
}, gm = (f) => {
  if (typeof f == "string")
    return f;
  let y, h = "";
  for (let s = 0; s < f.length; s++)
    f[s] && (y = gm(f[s])) && (h && (h += " "), h += y);
  return h;
}, Yv = (f, ...y) => {
  let h, s, z, D;
  const w = (x) => {
    const g = y.reduce((j, q) => q(j), f());
    return h = Hv(g), s = h.cache.get, z = h.cache.set, D = B, B(x);
  }, B = (x) => {
    const g = s(x);
    if (g)
      return g;
    const j = Bv(x, h);
    return z(x, j), j;
  };
  return D = w, (...x) => D(qv(...x));
}, jv = [], Ie = (f) => {
  const y = (h) => h[f] || jv;
  return y.isThemeGetter = !0, y;
}, pm = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, bm = /^\((?:(\w[\w-]*):)?(.+)\)$/i, Gv = /^\d+\/\d+$/, kv = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Xv = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Qv = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Lv = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, Vv = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Ka = (f) => Gv.test(f), de = (f) => !!f && !Number.isNaN(Number(f)), Gl = (f) => !!f && Number.isInteger(Number(f)), Bf = (f) => f.endsWith("%") && de(f.slice(0, -1)), ml = (f) => kv.test(f), Zv = () => !0, Kv = (f) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  Xv.test(f) && !Qv.test(f)
), Sm = () => !1, Jv = (f) => Lv.test(f), Wv = (f) => Vv.test(f), $v = (f) => !L(f) && !V(f), Fv = (f) => Ja(f, Tm, Sm), L = (f) => pm.test(f), ia = (f) => Ja(f, Am, Kv), qf = (f) => Ja(f, lg, de), lm = (f) => Ja(f, Em, Sm), Iv = (f) => Ja(f, zm, Wv), mi = (f) => Ja(f, _m, Jv), V = (f) => bm.test(f), Kn = (f) => Wa(f, Am), Pv = (f) => Wa(f, ag), am = (f) => Wa(f, Em), eg = (f) => Wa(f, Tm), tg = (f) => Wa(f, zm), hi = (f) => Wa(f, _m, !0), Ja = (f, y, h) => {
  const s = pm.exec(f);
  return s ? s[1] ? y(s[1]) : h(s[2]) : !1;
}, Wa = (f, y, h = !1) => {
  const s = bm.exec(f);
  return s ? s[1] ? y(s[1]) : h : !1;
}, Em = (f) => f === "position" || f === "percentage", zm = (f) => f === "image" || f === "url", Tm = (f) => f === "length" || f === "size" || f === "bg-size", Am = (f) => f === "length", lg = (f) => f === "number", ag = (f) => f === "family-name", _m = (f) => f === "shadow", ng = () => {
  const f = Ie("color"), y = Ie("font"), h = Ie("text"), s = Ie("font-weight"), z = Ie("tracking"), D = Ie("leading"), w = Ie("breakpoint"), B = Ie("container"), x = Ie("spacing"), g = Ie("radius"), j = Ie("shadow"), q = Ie("inset-shadow"), K = Ie("text-shadow"), ne = Ie("drop-shadow"), be = Ie("blur"), re = Ie("perspective"), le = Ie("aspect"), se = Ie("ease"), Ae = Ie("animate"), Y = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], G = () => [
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
  ], W = () => [...G(), V, L], ee = () => ["auto", "hidden", "clip", "visible", "scroll"], J = () => ["auto", "contain", "none"], k = () => [V, L, x], He = () => [Ka, "full", "auto", ...k()], Pe = () => [Gl, "none", "subgrid", V, L], _e = () => ["auto", {
    span: ["full", Gl, V, L]
  }, Gl, V, L], ge = () => [Gl, "auto", V, L], pt = () => ["auto", "min", "max", "fr", V, L], ft = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], Ye = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], A = () => ["auto", ...k()], H = () => [Ka, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...k()], C = () => [f, V, L], ue = () => [...G(), am, lm, {
    position: [V, L]
  }], ae = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], m = () => ["auto", "cover", "contain", eg, Fv, {
    size: [V, L]
  }], O = () => [Bf, Kn, ia], R = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    g,
    V,
    L
  ], U = () => ["", de, Kn, ia], I = () => ["solid", "dashed", "dotted", "double"], ie = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], F = () => [de, Bf, am, lm], je = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    be,
    V,
    L
  ], Me = () => ["none", de, V, L], T = () => ["none", de, V, L], X = () => [de, V, L], Se = () => [Ka, "full", ...k()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [ml],
      breakpoint: [ml],
      color: [Zv],
      container: [ml],
      "drop-shadow": [ml],
      ease: ["in", "out", "in-out"],
      font: [$v],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [ml],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [ml],
      shadow: [ml],
      spacing: ["px", de],
      text: [ml],
      "text-shadow": [ml],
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
        aspect: ["auto", "square", Ka, L, V, le]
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
        columns: [de, L, V, B]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": Y()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": Y()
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
        object: W()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: ee()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": ee()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": ee()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: J()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": J()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": J()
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
        inset: He()
      }],
      /**
       * Right / Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": He()
      }],
      /**
       * Top / Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": He()
      }],
      /**
       * Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      start: [{
        start: He()
      }],
      /**
       * End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      end: [{
        end: He()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: He()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: He()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: He()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: He()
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
        z: [Gl, "auto", V, L]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Ka, "full", "auto", B, ...k()]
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
        flex: [de, Ka, "auto", "initial", "none", L]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", de, V, L]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", de, V, L]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Gl, "first", "last", "none", V, L]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": Pe()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: _e()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": ge()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": ge()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": Pe()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: _e()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": ge()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": ge()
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
        "auto-cols": pt()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": pt()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: k()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": k()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": k()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...ft(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...Ye(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...Ye()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...ft()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...Ye(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...Ye(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": ft()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...Ye(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...Ye()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: k()
      }],
      /**
       * Padding X
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: k()
      }],
      /**
       * Padding Y
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: k()
      }],
      /**
       * Padding Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: k()
      }],
      /**
       * Padding End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: k()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: k()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: k()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: k()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: k()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: A()
      }],
      /**
       * Margin X
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: A()
      }],
      /**
       * Margin Y
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: A()
      }],
      /**
       * Margin Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: A()
      }],
      /**
       * Margin End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: A()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: A()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: A()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: A()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: A()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": k()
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
        "space-y": k()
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
        size: H()
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [B, "screen", ...H()]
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
          ...H()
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
            screen: [w]
          },
          ...H()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...H()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...H()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", ...H()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", h, Kn, ia]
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
        font: [s, V, qf]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Bf, L]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [Pv, L, y]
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
        tracking: [z, V, L]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [de, "none", V, qf]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          D,
          ...k()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", V, L]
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
        list: ["disc", "decimal", "none", V, L]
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
        placeholder: C()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: C()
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
        decoration: [...I(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [de, "from-font", "auto", V, ia]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: C()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [de, "auto", V, L]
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
        indent: k()
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", V, L]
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
        content: ["none", V, L]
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
        bg: ue()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: ae()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: m()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Gl, V, L],
          radial: ["", V, L],
          conic: [Gl, V, L]
        }, tg, Iv]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: C()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: O()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: O()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: O()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: C()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: C()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: C()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: R()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": R()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": R()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": R()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": R()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": R()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": R()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": R()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": R()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": R()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": R()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": R()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": R()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": R()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": R()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: U()
      }],
      /**
       * Border Width X
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": U()
      }],
      /**
       * Border Width Y
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": U()
      }],
      /**
       * Border Width Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": U()
      }],
      /**
       * Border Width End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": U()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": U()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": U()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": U()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": U()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": U()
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
        "divide-y": U()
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
        border: [...I(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...I(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: C()
      }],
      /**
       * Border Color X
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": C()
      }],
      /**
       * Border Color Y
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": C()
      }],
      /**
       * Border Color S
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": C()
      }],
      /**
       * Border Color E
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": C()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": C()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": C()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": C()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": C()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: C()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...I(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [de, V, L]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", de, Kn, ia]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: C()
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
          j,
          hi,
          mi
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: C()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", q, hi, mi]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": C()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: U()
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
        ring: C()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [de, ia]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": C()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": U()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": C()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", K, hi, mi]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": C()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [de, V, L]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...ie(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": ie()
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
        "mask-linear": [de]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": F()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": F()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": C()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": C()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": F()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": F()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": C()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": C()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": F()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": F()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": C()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": C()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": F()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": F()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": C()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": C()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": F()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": F()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": C()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": C()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": F()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": F()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": C()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": C()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": F()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": F()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": C()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": C()
      }],
      "mask-image-radial": [{
        "mask-radial": [V, L]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": F()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": F()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": C()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": C()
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
        "mask-radial-at": G()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [de]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": F()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": F()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": C()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": C()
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
        mask: ue()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: ae()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: m()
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
        mask: ["none", V, L]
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
          V,
          L
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: je()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [de, V, L]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [de, V, L]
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
          ne,
          hi,
          mi
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": C()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", de, V, L]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [de, V, L]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", de, V, L]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [de, V, L]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", de, V, L]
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
          V,
          L
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": je()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [de, V, L]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [de, V, L]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", de, V, L]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [de, V, L]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", de, V, L]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [de, V, L]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [de, V, L]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", de, V, L]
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
        "border-spacing": k()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": k()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": k()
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", V, L]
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
        duration: [de, "initial", V, L]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", se, V, L]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [de, V, L]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", Ae, V, L]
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
        perspective: [re, V, L]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": W()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: Me()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": Me()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": Me()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": Me()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: T()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": T()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": T()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": T()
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
        skew: X()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": X()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": X()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [V, L, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: W()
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
        translate: Se()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": Se()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": Se()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": Se()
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
        accent: C()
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
        caret: C()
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", V, L]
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
        "scroll-m": k()
      }],
      /**
       * Scroll Margin X
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": k()
      }],
      /**
       * Scroll Margin Y
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": k()
      }],
      /**
       * Scroll Margin Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": k()
      }],
      /**
       * Scroll Margin End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": k()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": k()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": k()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": k()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": k()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": k()
      }],
      /**
       * Scroll Padding X
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": k()
      }],
      /**
       * Scroll Padding Y
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": k()
      }],
      /**
       * Scroll Padding Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": k()
      }],
      /**
       * Scroll Padding End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": k()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": k()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": k()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": k()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": k()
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
        "will-change": ["auto", "scroll", "contents", "transform", V, L]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...C()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [de, Kn, ia, qf]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...C()]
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
}, ug = /* @__PURE__ */ Yv(ng);
function fa(...f) {
  return ug(mm(f));
}
function nm(f, y) {
  if (typeof f == "function")
    return f(y);
  f != null && (f.current = y);
}
function ig(...f) {
  return (y) => {
    let h = !1;
    const s = f.map((z) => {
      const D = nm(z, y);
      return !h && typeof D == "function" && (h = !0), D;
    });
    if (h)
      return () => {
        for (let z = 0; z < s.length; z++) {
          const D = s[z];
          typeof D == "function" ? D() : nm(f[z], null);
        }
      };
  };
}
var Yf = { exports: {} }, Jn = {};
var um;
function cg() {
  if (um) return Jn;
  um = 1;
  var f = /* @__PURE__ */ Symbol.for("react.transitional.element"), y = /* @__PURE__ */ Symbol.for("react.fragment");
  function h(s, z, D) {
    var w = null;
    if (D !== void 0 && (w = "" + D), z.key !== void 0 && (w = "" + z.key), "key" in z) {
      D = {};
      for (var B in z)
        B !== "key" && (D[B] = z[B]);
    } else D = z;
    return z = D.ref, {
      $$typeof: f,
      type: s,
      key: w,
      ref: z !== void 0 ? z : null,
      props: D
    };
  }
  return Jn.Fragment = y, Jn.jsx = h, Jn.jsxs = h, Jn;
}
var im;
function fg() {
  return im || (im = 1, Yf.exports = cg()), Yf.exports;
}
var cm = fg();
// @__NO_SIDE_EFFECTS__
function sg(f) {
  const y = /* @__PURE__ */ rg(f), h = P.forwardRef((s, z) => {
    const { children: D, ...w } = s, B = P.Children.toArray(D), x = B.find(mg);
    if (x) {
      const g = x.props.children, j = B.map((q) => q === x ? P.Children.count(g) > 1 ? P.Children.only(null) : P.isValidElement(g) ? g.props.children : null : q);
      return /* @__PURE__ */ cm.jsx(y, { ...w, ref: z, children: P.isValidElement(g) ? P.cloneElement(g, void 0, j) : null });
    }
    return /* @__PURE__ */ cm.jsx(y, { ...w, ref: z, children: D });
  });
  return h.displayName = `${f}.Slot`, h;
}
var og = /* @__PURE__ */ sg("Slot");
// @__NO_SIDE_EFFECTS__
function rg(f) {
  const y = P.forwardRef((h, s) => {
    const { children: z, ...D } = h;
    if (P.isValidElement(z)) {
      const w = yg(z), B = hg(D, z.props);
      return z.type !== P.Fragment && (B.ref = s ? ig(s, w) : w), P.cloneElement(z, B);
    }
    return P.Children.count(z) > 1 ? P.Children.only(null) : null;
  });
  return y.displayName = `${f}.SlotClone`, y;
}
var dg = /* @__PURE__ */ Symbol("radix.slottable");
function mg(f) {
  return P.isValidElement(f) && typeof f.type == "function" && "__radixId" in f.type && f.type.__radixId === dg;
}
function hg(f, y) {
  const h = { ...y };
  for (const s in y) {
    const z = f[s], D = y[s];
    /^on[A-Z]/.test(s) ? z && D ? h[s] = (...B) => {
      const x = D(...B);
      return z(...B), x;
    } : z && (h[s] = z) : s === "style" ? h[s] = { ...z, ...D } : s === "className" && (h[s] = [z, D].filter(Boolean).join(" "));
  }
  return { ...f, ...h };
}
function yg(f) {
  let y = Object.getOwnPropertyDescriptor(f.props, "ref")?.get, h = y && "isReactWarning" in y && y.isReactWarning;
  return h ? f.ref : (y = Object.getOwnPropertyDescriptor(f, "ref")?.get, h = y && "isReactWarning" in y && y.isReactWarning, h ? f.props.ref : f.props.ref || f.ref);
}
const vg = gv(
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
function Ne({
  className: f,
  variant: y = "default",
  size: h = "default",
  asChild: s = !1,
  ...z
}) {
  const D = s ? og : "button";
  return /* @__PURE__ */ P.createElement(
    D,
    {
      "data-slot": "button",
      "data-variant": y,
      "data-size": h,
      className: fa(vg({ variant: y, size: h, className: f })),
      ...z
    }
  );
}
function yi({ className: f, type: y, ...h }) {
  return /* @__PURE__ */ P.createElement(
    "input",
    {
      type: y,
      "data-slot": "input",
      className: fa(
        "h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
        f
      ),
      ...h
    }
  );
}
function gg({ className: f, ...y }) {
  return /* @__PURE__ */ P.createElement(
    "div",
    {
      "data-slot": "card",
      className: fa(
        "flex flex-col gap-6 rounded-xl border bg-card py-6 text-card-foreground shadow-sm",
        f
      ),
      ...y
    }
  );
}
function pg({ className: f, ...y }) {
  return /* @__PURE__ */ P.createElement(
    "div",
    {
      "data-slot": "card-header",
      className: fa(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        f
      ),
      ...y
    }
  );
}
function bg({ className: f, ...y }) {
  return /* @__PURE__ */ P.createElement(
    "div",
    {
      "data-slot": "card-title",
      className: fa("leading-none font-semibold", f),
      ...y
    }
  );
}
function Sg({ className: f, ...y }) {
  return /* @__PURE__ */ P.createElement(
    "div",
    {
      "data-slot": "card-description",
      className: fa("text-sm text-muted-foreground", f),
      ...y
    }
  );
}
function Eg({ className: f, ...y }) {
  return /* @__PURE__ */ P.createElement(
    "div",
    {
      "data-slot": "card-content",
      className: fa("px-6", f),
      ...y
    }
  );
}
function zg({ value: f, slot: y }) {
  const [h, s] = P.useState(""), [z, D] = P.useState(null), [w, B] = P.useState(!1), [x, g] = P.useState(""), [j, q] = P.useState(!1);
  r.useEffect(() => {
    let le = !0;
    const se = async () => {
      const Y = await window.__TAURI__.core.invoke("ssh_unlocked").catch(() => !1);
      le && q(Y === !0);
    };
    se();
    const Ae = window.setInterval(se, 3e3);
    return () => {
      le = !1, window.clearInterval(Ae);
    };
  }, []);
  async function K(le) {
    B(!0), g(
      le ? "Enter your fresh PIN in the native YubiKey dialog." : "Checking saved certificate…"
    );
    try {
      const se = await window.__TAURI__.core.invoke(
        "ssh_certificate",
        { key: f, issue: le, slot: y }
      );
      D(se), le && q(!0), g(
        se.enabled ? se.path ? le ? "Keep the client in the tray to allow new SSH connections." : "Saved certificate verified." : "Unlock SSH to issue a certificate for this key." : "SSH issuer not configured for this build."
      );
    } catch (se) {
      D(null), g(String(se));
    } finally {
      B(!1);
    }
  }
  r.useEffect(() => {
    K(!1);
  }, [f]);
  const [ne, be] = P.useState("");
  r.useEffect(() => {
    const le = Uint8Array.from(
      atob(f.split(" ")[1]),
      (se) => se.charCodeAt(0)
    );
    crypto.subtle.digest("SHA-256", le).then((se) => {
      be(
        "SHA256:" + btoa(String.fromCharCode(...new Uint8Array(se))).replace(
          /=+$/,
          ""
        )
      );
    }).catch(() => s("Could not verify fingerprint."));
  }, [f]);
  async function re() {
    try {
      await navigator.clipboard.writeText(f), s("Copied. Open Kanidm → My profile → SSH keys.");
    } catch {
      s("Select and copy the public key below.");
    }
  }
  return /* @__PURE__ */ r.createElement("article", null, /* @__PURE__ */ r.createElement("h2", { className: "flex items-center gap-2" }, /* @__PURE__ */ r.createElement(sm, { size: 18 }), " SSH access · Slot ", y), /* @__PURE__ */ r.createElement("section", { className: "my-4 space-y-2 rounded-lg border p-4" }, /* @__PURE__ */ r.createElement("h3", { className: "font-semibold" }, "SSH user certificate"), /* @__PURE__ */ r.createElement("p", { className: "text-sm text-muted-foreground" }, j ? "The tray agent is unlocked." : "Connect to a configured host to unlock with your PIV PIN. You can also unlock here before testing.", " ", "Lock from the tray at any time. The deadline never extends. Active connections remain open."), /* @__PURE__ */ r.createElement("p", { role: "status" }, x), z?.expires && /* @__PURE__ */ r.createElement("div", { className: "space-y-1" }, /* @__PURE__ */ r.createElement("p", null, z.principal, " · Expires", " ", new Date(z.expires * 1e3).toLocaleString()), /* @__PURE__ */ r.createElement("code", { className: "block break-all text-xs select-all" }, z.path)), /* @__PURE__ */ r.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ r.createElement(
    Ne,
    {
      disabled: j || w || !ne || z?.enabled === !1,
      onClick: () => K(!0)
    },
    j ? "SSH unlocked" : "Unlock SSH for 5 hours"
  ), j && /* @__PURE__ */ r.createElement(Ne, { variant: "outline", onClick: async () => {
    await window.__TAURI__.core.invoke("lock_ssh"), q(!1), g("SSH locked. Open connections remain active.");
  } }, "Lock SSH now"), /* @__PURE__ */ r.createElement(
    Ne,
    {
      variant: "outline",
      disabled: w,
      onClick: () => K(!1)
    },
    "Check saved certificate"
  ))), /* @__PURE__ */ r.createElement("p", { className: "break-all font-mono text-xs" }, ne), z?.enabled === !1 && /* @__PURE__ */ r.createElement(r.Fragment, null, /* @__PURE__ */ r.createElement("p", { className: "text-sm text-muted-foreground" }, "In Kanidm, add a public SSH key with a unique label. Confirm that this fingerprint matches your SSH agent. Remove the key in Kanidm separately when revoking mTLS."), /* @__PURE__ */ r.createElement("code", { className: "block my-3 break-all select-all text-xs" }, f), /* @__PURE__ */ r.createElement(Ne, { disabled: !ne, onClick: re }, /* @__PURE__ */ r.createElement(cv, { size: 16 }), "Copy SSH public key"), /* @__PURE__ */ r.createElement("p", { "aria-live": "polite" }, h)), z && (!z.enabled || z.path) && /* @__PURE__ */ r.createElement(
    Tg,
    {
      key: z.path || f,
      publicKey: f,
      principal: z.principal
    }
  ));
}
function Tg({
  publicKey: f,
  principal: y
}) {
  const [h, s] = P.useState(!1), [z, D] = P.useState([]), [w, B] = P.useState(""), [x, g] = P.useState(""), j = z.length === 2 && z.every((ne) => ne.authenticated);
  function q() {
    D([]), g(""), B("");
  }
  async function K(ne) {
    if (ne.preventDefault(), h) return;
    const be = new FormData(ne.currentTarget), re = (Ae) => String(be.get(Ae) || "").trim(), le = [re("first"), re("second")], se = re("user");
    if (q(), !se || le.some((Ae) => !Ae) || le[0].toLowerCase() === le[1].toLowerCase()) {
      B("Enter your username and two different hosts.");
      return;
    }
    s(!0), B(
      "Checking both hosts with the tray agent. Cancel an unexpected PIN prompt."
    );
    try {
      const Ae = await window.__TAURI__.core.invoke(
        "test_ssh_access",
        { user: se, hosts: le, key: f, certificate: !!y }
      );
      D(Ae), B(
        Ae.length === 1 ? "Stopped after the first failed login. Second host skipped." : "Both connection attempts finished."
      );
    } catch (Ae) {
      B(String(Ae));
    } finally {
      s(!1);
    }
  }
  return /* @__PURE__ */ r.createElement(
    "form",
    {
      onSubmit: K,
      onChange: q,
      className: "mt-6 space-y-3 border-t pt-4"
    },
    /* @__PURE__ */ r.createElement("h2", { className: "font-semibold" }, y ? "Test certificate-only SSH" : "Test SSH access"),
    /* @__PURE__ */ r.createElement("p", { className: "text-sm text-muted-foreground" }, "Use two trusted hosts already in Windows OpenSSH known_hosts. Direct port 22 only. Ignores SSH config, file keys and passwords. Each connection closes after authentication without running a remote command."),
    /* @__PURE__ */ r.createElement("fieldset", { className: "grid gap-3", disabled: h }, /* @__PURE__ */ r.createElement("label", null, y ? "Certificate principal" : "SSH username", /* @__PURE__ */ r.createElement(
      yi,
      {
        required: !0,
        maxLength: 64,
        name: "user",
        defaultValue: y || "",
        readOnly: !!y,
        placeholder: "Your Kanidm Unix account"
      }
    )), /* @__PURE__ */ r.createElement("div", { className: "grid grid-cols-2 gap-2" }, /* @__PURE__ */ r.createElement("label", null, "First host", /* @__PURE__ */ r.createElement(
      yi,
      {
        required: !0,
        name: "first",
        maxLength: 253,
        placeholder: "vm1.example.com"
      }
    )), /* @__PURE__ */ r.createElement("label", null, "Second host", /* @__PURE__ */ r.createElement(
      yi,
      {
        required: !0,
        name: "second",
        maxLength: 253,
        placeholder: "vm2.example.com"
      }
    ))), /* @__PURE__ */ r.createElement(Ne, { type: "submit", variant: "outline" }, h ? "Testing…" : "Test SSH access")),
    /* @__PURE__ */ r.createElement("p", { role: "status" }, w),
    z.map((ne) => /* @__PURE__ */ r.createElement("p", { key: ne.host, className: "break-all" }, /* @__PURE__ */ r.createElement("strong", null, ne.host), " · ", ne.detail)),
    j && /* @__PURE__ */ r.createElement("section", null, /* @__PURE__ */ r.createElement("h3", null, "How many PIN prompts did you see?"), /* @__PURE__ */ r.createElement("p", null, "Count PIN entries across both machines."), /* @__PURE__ */ r.createElement("div", { className: "flex flex-wrap gap-2" }, ["None", "One", "Two or more"].map((ne) => /* @__PURE__ */ r.createElement(
      Ne,
      {
        type: "button",
        key: ne,
        variant: x === ne ? "default" : "outline",
        "aria-pressed": x === ne,
        onClick: () => g(ne)
      },
      ne
    ))), /* @__PURE__ */ r.createElement("p", { "aria-live": "polite" }, x === "One" ? "One PIN covered both hosts in this test." : x === "None" ? "Both logins worked without a fresh PIN. The current SSH window is still active." : x ? "Repeated PIN prompts reported. Check card policy and agent caching." : ""))
  );
}
function Ag(f, y) {
  function h(Y) {
    const G = new Set(Y.ekuOids ?? []), W = [];
    return G.has("1.3.6.1.5.5.7.3.2") && W.push("mTLS / client authentication"), G.has("1.3.6.1.5.5.7.3.4") && W.push("S/MIME email protection"), G.has("1.3.6.1.4.1.311.10.3.12") && W.push("Office document signing"), G.has("1.3.6.1.5.5.7.3.3") && W.push("code signing"), !W.length && G.size && W.push("Other certificate usage"), W.length || W.push("No enhanced key usage listed"), W.join(" / ");
  }
  function s(Y) {
    const G = Date.parse(Y);
    return Number.isNaN(G) ? Y : new Date(G).toLocaleString();
  }
  function z(Y) {
    const G = Date.parse(Y.notAfter);
    return !Number.isNaN(G) && G <= Date.now();
  }
  function D(Y) {
    return Y.expected_eku_oids ?? Y.expectedEkuOids ?? [];
  }
  function w(Y, G) {
    if (!G) return !0;
    const W = G.toLowerCase();
    return (Y.simpleName ?? "").toLowerCase() === W || (Y.subject ?? "").split(",").some((ee) => ee.trim().toLowerCase() === `cn=${W}`) || (Y.dnsNames ?? []).some(
      (ee) => ee.toLowerCase() === W
    ) || (Y.emailNames ?? []).some(
      (ee) => ee.toLowerCase() === W
    );
  }
  function B(Y) {
    const G = f?.profiles ?? [], W = new Map(
      (f?.profileIdentities ?? []).map((ee) => [ee.profileId, ee])
    );
    return G.filter((ee) => {
      const J = D(ee), k = W.get(ee.id), He = k ? w(Y, k.identity) || k.san && w(Y, k.san) : !1, Pe = J.length > 0 ? J.every((_e) => (Y.ekuOids ?? []).includes(_e)) : !0;
      return He || !f?.session && Pe;
    });
  }
  function x() {
    return [
      ...new Set(
        (f?.profiles ?? []).map((Y) => Y.pki_mount ?? Y.pkiMount).filter(Boolean)
      )
    ];
  }
  function g(Y) {
    const W = B(Y).map((J) => J.pki_mount ?? J.pkiMount).find(Boolean);
    if (W) return W;
    const ee = x();
    return ee.length === 1 ? ee[0] : null;
  }
  function j(Y) {
    const G = (Y.issuer ?? "").toLowerCase();
    return G.includes("northlake pki") || G.includes("northlake identity issuing ca") || G.includes("openbao");
  }
  function q(Y) {
    return B(Y).length > 0 || j(Y);
  }
  function K(Y) {
    const G = Y.issuer?.trim().toLowerCase();
    return G && G === Y.subject?.trim().toLowerCase() ? "Self-issued" : Y.thumbprint && [...y.values()].some(
      (ee) => ee.some((J) => J.thumbprint?.toLowerCase() === Y.thumbprint.toLowerCase())
    ) || j(Y) || /\bnorthlake\b/i.test(G || "") ? f.deploymentName || "OpenBao" : null;
  }
  function ne(Y, G) {
    const W = D(G);
    if (!W.length) return "";
    const ee = W.filter(
      (J) => !(Y.ekuOids ?? []).includes(J)
    );
    return ee.length ? ` Missing expected EKU ${ee.join(", ")}.` : "";
  }
  function be(Y) {
    const G = new Set(Y.ekuOids ?? []);
    return G.has("1.3.6.1.5.5.7.3.2") ? { label: "TLS client-auth ready", className: "good", message: "" } : G.size ? {
      label: "Missing client-auth EKU",
      className: "expired",
      message: "This certificate is not marked for TLS client authentication."
    } : {
      label: "No client-auth EKU",
      className: "warning",
      message: "This certificate has no Enhanced Key Usage. Some TLS servers reject client certificates unless Client Authentication EKU is present."
    };
  }
  function re(Y) {
    return [...y.get(Y) ?? []].filter((W) => !z(W)).sort((W, ee) => Date.parse(ee.notAfter) - Date.parse(W.notAfter))[0] ?? null;
  }
  function le(Y) {
    if (z(Y))
      return { label: "Expired", className: "expired" };
    const G = B(Y);
    return G.length ? G.some((ee) => re(ee.id)?.thumbprint?.toLowerCase() === Y.thumbprint?.toLowerCase()) ? { label: "Current", className: "good" } : { label: "Replaced / older", className: "warning" } : j(Y) ? { label: "OpenBao-issued", className: "warning" } : { label: "Not managed by this app", className: "neutral" };
  }
  function se(Y, G = 14) {
    const W = Date.parse(Y.notAfter);
    return !Number.isNaN(W) && W > Date.now() && W <= Date.now() + G * 24 * 60 * 60 * 1e3;
  }
  function Ae(Y) {
    const G = B(Y);
    if (!G.length)
      return j(Y) ? "Issued by a configured OpenBao issuer, but it does not match the current profile identity/EKU rules." : "";
    const W = G.map((k) => k.label).join(", "), ee = G.map((k) => ne(Y, k)).filter(Boolean).join(" "), J = f?.serverSettings?.address ?? "the configured OpenBao server";
    return f?.session ? `Matches configured OpenBao profile${G.length > 1 ? "s" : ""} on ${J}: ${W}.${ee}` : `Matches configured OpenBao profile EKU${G.length > 1 ? "s" : ""} on ${J}: ${W}. Sign in to verify identity.`;
  }
  return {
    certificatePurpose: h,
    formatCertificateDate: s,
    isExpired: z,
    matchingConfiguredProfiles: B,
    pkiMountForCertificate: g,
    isAppManageableCertificate: q,
    inventoryOrigin: K,
    tlsReadiness: be,
    certificateLifecycle: le,
    expiringSoon: se,
    configuredProfileLabel: Ae
  };
}
const { invoke: Qe } = window.__TAURI__.core, _g = [
  ["mTLS", om],
  ["SSH", sm],
  ["Inventory", rm],
  ["Trust", yv],
  ["Settings", mv]
], xg = ["9a", "9c", "9d", "9e"];
function Wn({ title: f, value: y, set: h, items: s }) {
  return /* @__PURE__ */ r.createElement("label", null, f, /* @__PURE__ */ r.createElement("select", { value: y, onChange: (z) => h(z.target.value) }, s.map((z) => /* @__PURE__ */ r.createElement("option", { key: z }, z))));
}
function kl({ title: f, detail: y, children: h }) {
  return /* @__PURE__ */ r.createElement(gg, null, /* @__PURE__ */ r.createElement(pg, null, /* @__PURE__ */ r.createElement(bg, null, f), y && /* @__PURE__ */ r.createElement(Sg, null, y)), /* @__PURE__ */ r.createElement(Eg, { className: "space-y-4" }, h));
}
function Og() {
  const [f, y] = P.useState(null), [h, s] = P.useState("mTLS"), [z, D] = P.useState("Windows"), [w, B] = P.useState(""), [x, g] = P.useState(!1), [j, q] = P.useState(!1), [K, ne] = P.useState("9a"), [be, re] = P.useState("eccp256"), [le, se] = P.useState("once"), [Ae, Y] = P.useState("never"), [G, W] = P.useState("9a"), [ee, J] = P.useState("never"), k = P.useRef(0), He = P.useRef(!1);
  async function Pe() {
    const T = ++k.current;
    y((X) => X?.loadError !== void 0 ? null : X);
    try {
      const X = await Qe("get_app_status");
      if (T !== k.current) return;
      y((Ge) => Ge?.status ? { ...Ge, status: X } : Ge), X.session || B((Ge) => Ge === "Signed in." ? "" : Ge);
      const [Se, Ze, et, Mt] = await Promise.allSettled([
        Qe("list_embedded_roots"),
        Qe("list_all_personal_certificates"),
        Qe("list_yubikey_certificates"),
        X.session ? Qe("list_certificate_status") : Promise.resolve([])
      ]);
      if (T !== k.current) return;
      const Lt = {
        status: X,
        roots: Se.value || [],
        personal: Ze.value || [],
        card: et.value || [],
        index: new Map(
          (Mt.value || []).map((Ge) => [Ge.profileId, Ge.certificates])
        ),
        errors: [Se, Ze, et, Mt].map(
          (Ge) => Ge.status === "rejected" ? String(Ge.reason) : ""
        )
      };
      y(
        (Ge) => !Ge?.status && Ze.status === "rejected" ? { loadError: String(Ze.reason) } : Lt
      );
    } catch (X) {
      T === k.current && y({ loadError: String(X) });
    }
  }
  P.useEffect(() => {
    let T = !1;
    const X = window.__TAURI__.event.listen("session-changed", () => {
      T || Pe();
    });
    return Pe(), () => {
      T = !0, X.then((Se) => Se());
    };
  }, []);
  async function _e(T, X = "Working…") {
    if (!He.current) {
      He.current = !0, q(!0), B(X);
      try {
        B(await T() || "Done.");
      } catch (Se) {
        B(String(Se));
      } finally {
        await Pe(), He.current = !1, q(!1);
      }
    }
  }
  if (!f || f.loadError !== void 0)
    return /* @__PURE__ */ r.createElement("main", { className: "grid min-h-dvh place-content-center gap-3 text-center" }, f ? /* @__PURE__ */ r.createElement(r.Fragment, null, /* @__PURE__ */ r.createElement("p", { role: "alert" }, "Could not load certificate stores. ", f.loadError), /* @__PURE__ */ r.createElement(Ne, { className: "justify-self-center", onClick: Pe }, "Retry")) : /* @__PURE__ */ r.createElement(r.Fragment, null, /* @__PURE__ */ r.createElement("p", { id: "startup-progress-label" }, "Opening certificate stores…"), /* @__PURE__ */ r.createElement(
      "progress",
      {
        className: "h-2 w-56 justify-self-center accent-current",
        "aria-labelledby": "startup-progress-label"
      }
    )));
  const { status: ge, roots: pt, personal: ft, card: Ye, index: A, errors: H } = f, C = ge.session, ue = Ag(ge, A), ae = Ye.find((T) => T.slot === G), m = ae?.sshPublicKey, O = (ge.profiles || []).filter((T) => !T.ssh_piv), R = (ge.profiles || []).find((T) => T.ssh_piv), U = Ye.find((T) => T.slot === K);
  function I(T, X = null) {
    const Se = !!T.ssh_piv, Ze = Se ? "9d" : X?.slot || K, et = Se ? "rsa2048" : be, Mt = Se ? "once" : le, Lt = Se ? ee : Ae;
    confirm(
      X ? X.certificate ? "Reuse the key in " + Ze + " and replace certificate " + X.certificate.serialNumber + "?" : "Resume with the existing key in " + Ze + " for " + T.label + "? This sends a new request. Check OpenBao for an earlier issuance first." : "Generate a new " + et + " key in " + Ze + "? PIN " + Mt + ", touch " + Lt + ". Interrupted issuance may leave a key on the card."
    ) && _e(async () => {
      let Ge;
      try {
        Ge = await Qe("issue_yubikey_certificate", {
          request: {
            profileId: T.id,
            slot: Ze,
            algorithm: et,
            pinPolicy: Mt,
            touchPolicy: Lt,
            replaceExisting: !!X,
            expectedThumbprint: X?.certificate?.thumbprint ?? null
          }
        });
      } catch (hl) {
        return String(hl) + " · Check slot " + Ze + " after refresh. If a certificate appeared, verify its serial before retrying. If only the key remains, check OpenBao for earlier issuance and resume using that key.";
      }
      return "Imported " + Ge.thumbprint + " · " + (Ge.warnings || []).join(" ");
    }, "Use the native Windows PIV prompt and touch the key if it blinks.");
  }
  const ie = [], F = [];
  for (const T of ft) {
    const X = ue.inventoryOrigin(T);
    X ? ie.push({ c: T, origin: X }) : F.push(T);
  }
  function je(T, X = null, Se = null) {
    const Ze = ue.pkiMountForCertificate(T), et = ue.isAppManageableCertificate(T) && (X || Se && Se !== "Self-issued"), Mt = ue.certificateLifecycle(T), Lt = !X && (Mt.className === "neutral" || !et && !ue.isExpired(T)) ? "Valid" : Mt.label, Ge = ue.isExpired(T), hl = ue.tlsReadiness(T), $a = ue.matchingConfiguredProfiles(T), Ct = !X && !et && Ge;
    function Fa() {
      confirm("Remove this certificate from the YubiKey only? The private key and any Windows copy remain. This does not revoke the certificate.") && _e(async () => (await Qe("remove_yubikey_certificate", {
        request: { slot: X.slot, serialNumber: T.serialNumber, thumbprint: T.thumbprint, pkiMount: null, revoke: !1 }
      }), "Certificate removed from slot 9d. The key remains and the certificate was not revoked."), "Confirm the certificate in the Windows dialog.");
    }
    function gi() {
      confirm(
        Ct ? "Remove this expired local Windows copy only?" : "Revoke " + T.serialNumber + " at " + Ze + " and remove the certificate? SSH access remains active. " + (X ? "The key remains in slot " + X.slot + "." : "")
      ) && _e(async () => (X ? await Qe("remove_yubikey_certificate", {
        request: {
          slot: X.slot,
          serialNumber: T.serialNumber,
          pkiMount: Ze
        }
      }) : await Qe("remove_personal_certificate", {
        request: {
          thumbprint: T.thumbprint,
          serialNumber: Ct ? "" : T.serialNumber,
          pkiMount: Ct ? null : Ze,
          revoke: !Ct
        }
      }), Ct ? "Local copy removed." : "Revoked and removed. SSH permissions are unchanged."));
    }
    return /* @__PURE__ */ r.createElement("article", { key: T.thumbprint }, /* @__PURE__ */ r.createElement("div", { className: "cert-heading" }, /* @__PURE__ */ r.createElement("strong", null, T.simpleName || T.subject || T.thumbprint), Se && /* @__PURE__ */ r.createElement("span", null, Se)), /* @__PURE__ */ r.createElement("p", null, Lt, " · ", hl.label, " ", ue.expiringSoon(T) && "· Expires soon"), /* @__PURE__ */ r.createElement("p", null, ue.certificatePurpose(T), " ·", " ", T.hasPrivateKey ? "Private key available" : "Certificate only"), /* @__PURE__ */ r.createElement("p", null, "Expires ", ue.formatCertificateDate(T.notAfter)), (X || Se && Se !== "Self-issued") && /* @__PURE__ */ r.createElement("p", null, ue.configuredProfileLabel(T)), hl.message && /* @__PURE__ */ r.createElement("p", { role: "alert" }, hl.message), /* @__PURE__ */ r.createElement("details", null, /* @__PURE__ */ r.createElement("summary", null, "Certificate details"), /* @__PURE__ */ r.createElement("p", null, T.subject), /* @__PURE__ */ r.createElement("p", null, "Issuer · ", T.issuer), /* @__PURE__ */ r.createElement("p", null, "Serial · ", T.serialNumber), /* @__PURE__ */ r.createElement("p", null, T.thumbprint), /* @__PURE__ */ r.createElement("p", null, [...T.emailNames || [], ...T.dnsNames || []].join(", "))), /* @__PURE__ */ r.createElement("div", { className: "flex flex-wrap gap-2" }, X?.slot === "9d" && /* @__PURE__ */ r.createElement(Ne, { variant: "outline", onClick: Fa }, "Remove certificate from 9d only"), X && et && X.hasPrivateKey && $a.map((Ia) => /* @__PURE__ */ r.createElement(
      Ne,
      {
        key: Ia.id,
        disabled: !C,
        onClick: () => I(Ia, X)
      },
      "Renew ",
      Ia.label
    )), (et || Ct) && /* @__PURE__ */ r.createElement(
      Ne,
      {
        variant: "destructive",
        disabled: !Ct && (!C || !Ze),
        onClick: gi
      },
      Ct ? "Remove expired copy" : "Revoke and remove"
    )));
  }
  async function Me() {
    if (x) {
      try {
        await Qe("cancel_login");
      } catch (T) {
        B(String(T));
      }
      return;
    }
    g(!0), B("Finish sign-in in your browser.");
    try {
      const T = await Qe("login");
      y((X) => X?.status ? { ...X, status: { ...X.status, session: T } } : X), B("Signed in.");
    } catch (T) {
      B(String(T));
    } finally {
      g(!1), await Pe();
    }
  }
  return /* @__PURE__ */ r.createElement("main", null, /* @__PURE__ */ r.createElement("header", { className: "flex justify-between items-center gap-3" }, /* @__PURE__ */ r.createElement("div", null, /* @__PURE__ */ r.createElement("small", null, ge.deploymentName), /* @__PURE__ */ r.createElement("h1", null, "Certificates")), /* @__PURE__ */ r.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ r.createElement(
    Ne,
    {
      title: "Refresh inventory",
      "aria-label": "Refresh inventory",
      variant: "outline",
      disabled: j || x,
      onClick: Pe
    },
    /* @__PURE__ */ r.createElement(rv, { size: 16 })
  ), /* @__PURE__ */ r.createElement(
    Ne,
    {
      disabled: j || !ge.configured,
      onClick: () => C ? _e(async () => (await Qe("logout"), "Signed out.")) : Me()
    },
    x ? "Cancel" : C ? "Sign out" : "Sign in"
  ))), /* @__PURE__ */ r.createElement("p", null, C ? C.identity + " · Session expires " + new Date(C.expiresAt * 1e3).toLocaleString() : "Sign in to request or revoke mTLS certificates."), !ge.configured && /* @__PURE__ */ r.createElement("p", { role: "alert" }, ge.configurationMessage), /* @__PURE__ */ r.createElement("nav", { className: "flex flex-wrap gap-1" }, _g.map(([T, X]) => /* @__PURE__ */ r.createElement(
    Ne,
    {
      key: T,
      variant: h === T ? "default" : "ghost",
      "aria-pressed": h === T,
      onClick: () => s(T)
    },
    /* @__PURE__ */ r.createElement(X, { size: 15 }),
    T
  ))), w && /* @__PURE__ */ r.createElement("p", { role: "status" }, w), /* @__PURE__ */ r.createElement("fieldset", { disabled: j || x }, h === "mTLS" && /* @__PURE__ */ r.createElement(r.Fragment, null, /* @__PURE__ */ r.createElement(
    kl,
    {
      title: (ge.deploymentName || "Northlake") + " mTLS",
      detail: "Choose where to create the private key for browser and client authentication."
    },
    /* @__PURE__ */ r.createElement("div", { role: "group", "aria-label": "Private key location", className: "key-location" }, /* @__PURE__ */ r.createElement(
      Ne,
      {
        "aria-pressed": z === "Windows",
        variant: z === "Windows" ? "default" : "outline",
        onClick: () => D("Windows")
      },
      /* @__PURE__ */ r.createElement(om, { size: 16 }),
      " Windows"
    ), /* @__PURE__ */ r.createElement(
      Ne,
      {
        "aria-pressed": z === "YubiKey",
        variant: z === "YubiKey" ? "default" : "outline",
        onClick: () => D("YubiKey")
      },
      /* @__PURE__ */ r.createElement(rm, { size: 16 }),
      " YubiKey PIV"
    )),
    /* @__PURE__ */ r.createElement("p", { className: "text-sm text-muted-foreground" }, z === "Windows" ? "This PC only. Windows keeps the key in your user account." : "Portable. The YubiKey must be connected to use the certificate.", " ", "Each request creates a separate certificate. The private key stays where it was created.")
  ), z === "Windows" ? /* @__PURE__ */ r.createElement(
    kl,
    {
      title: "Windows personal store",
      detail: "Use this Windows account on this PC. The private key stays in the Windows software key store."
    },
    H[3] && /* @__PURE__ */ r.createElement("p", { role: "alert" }, H[3]),
    !O.length && /* @__PURE__ */ r.createElement("p", null, "No profiles configured."),
    O.map((T) => {
      const X = A.get(T.id) || [];
      return /* @__PURE__ */ r.createElement("article", { key: T.id }, /* @__PURE__ */ r.createElement("strong", null, T.label), /* @__PURE__ */ r.createElement("p", null, T.description), /* @__PURE__ */ r.createElement("p", null, X.length, " installed ·", " ", X.filter(ue.isExpired).length, " expired"), /* @__PURE__ */ r.createElement(
        Ne,
        {
          disabled: !C || !!H[3],
          onClick: () => {
            confirm(
              X.length ? "Issue a replacement? Verify it before removing the old certificate." : "Generate a Windows key and request this certificate?"
            ) && _e(async () => {
              const Se = await Qe("issue_certificate", {
                profileId: T.id,
                replaceExisting: X.length > 0
              });
              return "Installed " + Se.thumbprint + " " + (Se.warnings || []).join(" ");
            });
          }
        },
        X.length ? "Replace in Windows" : "Install in Windows"
      ));
    })
  ) : /* @__PURE__ */ r.createElement(
    kl,
    {
      title: "YubiKey PIV enrollment",
      detail: "Create a key on the card or reuse an existing key. If the card flashes, touch it. Slot writes use the card management key: factory-default and PIN-protected cards need no extra entry; only a custom key asks for hex in the native dialog."
    },
    H[2] && /* @__PURE__ */ r.createElement("p", { role: "alert" }, H[2]),
    U && !U.hasPrivateKey && !U.certificate && /* @__PURE__ */ r.createElement("p", { role: "status" }, "YubiKey connected. Slot ", K, " is empty. The selected certificate profile determines which services can use it."),
    /* @__PURE__ */ r.createElement("div", { className: "grid grid-cols-2 gap-3" }, /* @__PURE__ */ r.createElement(
      Wn,
      {
        title: "Slot",
        value: K,
        set: ne,
        items: xg
      }
    ), /* @__PURE__ */ r.createElement(
      "fieldset",
      {
        disabled: !U || U.hasPrivateKey || !!U.certificate,
        className: "col-span-2 grid grid-cols-2 gap-3"
      },
      /* @__PURE__ */ r.createElement("legend", { className: "mb-2 text-sm font-medium" }, "New key settings"),
      /* @__PURE__ */ r.createElement(
        Wn,
        {
          title: "Algorithm",
          value: be,
          set: re,
          items: [
            "eccp256",
            "eccp384",
            "rsa2048",
            "rsa3072",
            "rsa4096"
          ]
        }
      ),
      /* @__PURE__ */ r.createElement(
        Wn,
        {
          title: "PIN policy",
          value: le,
          set: se,
          items: ["once", "always", "default", "never"]
        }
      ),
      /* @__PURE__ */ r.createElement(
        Wn,
        {
          title: "Touch policy",
          value: Ae,
          set: Y,
          items: ["never", "cached", "always", "default"]
        }
      )
    )),
    K === "9a" && U?.hasPrivateKey && /* @__PURE__ */ r.createElement("p", { className: "text-sm text-muted-foreground" }, "SSH can also use slot 9a. Renewing with the same key preserves its fingerprint. For a separate browser identity, choose Windows or an unused compatible slot."),
    K !== "9a" && /* @__PURE__ */ r.createElement("p", { role: "alert" }, "9a is the authentication slot. Other slots may not appear in browser certificate choosers."),
    !U?.hasPrivateKey && !U?.certificate && Ae === "never" && /* @__PURE__ */ r.createElement("p", null, "While the card is unlocked, apps can use this key without a touch."),
    !U?.hasPrivateKey && le === "never" && /* @__PURE__ */ r.createElement("p", { role: "alert" }, "This permits use without PIN verification."),
    U && (U.hasPrivateKey || U.certificate) && /* @__PURE__ */ r.createElement("p", null, "Existing key policies stay unchanged. Renew installed certificates below."),
    U?.hasPrivateKey && !U.certificate && /* @__PURE__ */ r.createElement(
      "p",
      {
        role: "alert",
        className: "rounded-md border border-amber-500/50 p-3 text-sm"
      },
      "Interrupted enrollment or key-only slot. Check OpenBao for a certificate already issued before retrying. Verify the card and slot before resuming with this existing key. Algorithm, PIN and touch settings apply only to new keys."
    ),
    U?.certificate && /* @__PURE__ */ r.createElement("div", { className: "slot-summary" }, /* @__PURE__ */ r.createElement("strong", null, "Slot ", K, " is occupied"), /* @__PURE__ */ r.createElement("p", null, U.certificate.simpleName || U.certificate.subject), /* @__PURE__ */ r.createElement("p", null, "Existing PIN and touch policies stay with this key. Review it in Inventory before replacing a certificate."), /* @__PURE__ */ r.createElement(Ne, { variant: "outline", onClick: () => s("Inventory") }, "View installed certificates")),
    O.map((T) => /* @__PURE__ */ r.createElement("article", { key: T.id }, /* @__PURE__ */ r.createElement("strong", null, T.label), /* @__PURE__ */ r.createElement("p", null, T.description), /* @__PURE__ */ r.createElement(
      Ne,
      {
        disabled: !C || !U || !!U.certificate,
        onClick: () => I(T, U?.hasPrivateKey ? U : null)
      },
      U?.hasPrivateKey ? "Resume · Reuse key on " : "Request on ",
      K
    )))
  )), h === "Inventory" && /* @__PURE__ */ r.createElement(r.Fragment, null, /* @__PURE__ */ r.createElement(
    kl,
    {
      title: "Installed certificates",
      detail: "Windows · Current user · Personal"
    },
    H[1] ? /* @__PURE__ */ r.createElement("p", { role: "alert" }, H[1]) : ft.length ? /* @__PURE__ */ r.createElement(r.Fragment, null, /* @__PURE__ */ r.createElement("div", { className: "cert-list" }, /* @__PURE__ */ r.createElement("h2", { className: "cert-label" }, ge.deploymentName || "OpenBao", " and self-issued", /* @__PURE__ */ r.createElement("span", null, ie.length)), ie.map(({ c: T, origin: X }) => je(T, null, X)), !ie.length && /* @__PURE__ */ r.createElement("p", null, "No matching certificates installed.")), F.length > 0 && /* @__PURE__ */ r.createElement("details", { className: "other-certs" }, /* @__PURE__ */ r.createElement("summary", null, "Not managed by this app ", /* @__PURE__ */ r.createElement("span", null, F.length)), F.map((T) => je(T)))) : /* @__PURE__ */ r.createElement("p", null, "No personal certificates.")
  ), /* @__PURE__ */ r.createElement(kl, { title: "On the YubiKey", detail: "PIV slots on the connected card" }, H[2] && /* @__PURE__ */ r.createElement("p", { role: "alert" }, H[2]), !H[2] && /* @__PURE__ */ r.createElement("p", { role: "status" }, Ye.length ? "YubiKey connected." : "Connect a YubiKey and refresh."), Ye.map((T) => /* @__PURE__ */ r.createElement("div", { key: T.slot }, /* @__PURE__ */ r.createElement("strong", null, T.slot, " · ", T.label), /* @__PURE__ */ r.createElement("p", null, T.hasPrivateKey ? [
    T.keyAlgorithm,
    "PIN " + T.pinPolicy,
    "Touch " + T.touchPolicy
  ].join(" · ") : "No private key detected"), T.certificate ? je(T.certificate, T) : /* @__PURE__ */ r.createElement("p", null, "No certificate"), T.hasPrivateKey && /* @__PURE__ */ r.createElement(
    Ne,
    {
      variant: "destructive",
      "aria-label": `Delete private key in slot ${T.slot}`,
      onClick: () => _e(async () => (await Qe("delete_yubikey_private_key", { slot: T.slot }), `Private key deleted from slot ${T.slot}. Any stored certificate remains.`), "Review the card and slot in the native confirmation dialog.")
    },
    "Delete private key"
  ))))), h === "SSH" && /* @__PURE__ */ r.createElement(
    kl,
    {
      title: "SSH access",
      detail: "OpenBao-managed Windows SSH hosts prompt for your PIV PIN when you connect while locked. An approved window lasts up to five hours."
    },
    /* @__PURE__ */ r.createElement("div", { className: "flex gap-2" }, ["9a", "9d"].map((T) => /* @__PURE__ */ r.createElement(
      Ne,
      {
        key: T,
        variant: G === T ? "default" : "outline",
        "aria-pressed": G === T,
        onClick: () => W(T)
      },
      T === "9a" ? "9a · Shared sign-in key" : "9d · Dedicated SSH key"
    ))),
    /* @__PURE__ */ r.createElement("p", { className: "text-sm text-muted-foreground" }, G === "9a" ? "Reuse the authentication key in slot 9a for both SSH and web sign-in." : "Use a different key and client certificate in slot 9d for SSH. This keeps the SSH identity separate from web sign-in in 9a.", " ", "This selector only changes what you view or unlock here. Set the same slot in the Windows SSH setup script to switch your host connections."),
    G === "9d" && R && ae && !ae.certificate && /* @__PURE__ */ r.createElement("div", null, /* @__PURE__ */ r.createElement("p", null, C ? "This enrolls slot 9d with the dedicated SSH client CA. Slot 9a is kept for web sign-in." : "Sign in with the approved OpenBao pilot account to enroll slot 9d."), !ae.hasPrivateKey && /* @__PURE__ */ r.createElement("fieldset", { disabled: !C, className: "my-3" }, /* @__PURE__ */ r.createElement("legend", { className: "text-sm font-medium" }, "New key settings"), /* @__PURE__ */ r.createElement("p", { className: "text-sm" }, "Dedicated SSH requires RSA-2048 and PIN Once."), /* @__PURE__ */ r.createElement(
      Wn,
      {
        title: "Touch policy",
        value: ee,
        set: J,
        items: ["never", "cached", "always"]
      }
    ), /* @__PURE__ */ r.createElement("p", { className: "text-sm" }, "Cached lasts 15 seconds. This setting applies only to a new key.")), ae.hasPrivateKey && /* @__PURE__ */ r.createElement("p", null, "Slot 9d has a key but no certificate. Resume with the existing PIN and touch policies."), /* @__PURE__ */ r.createElement(Ne, { disabled: !C, onClick: () => I(R, ae.hasPrivateKey ? ae : null) }, ae.hasPrivateKey ? "Resume dedicated SSH enrollment" : "Enroll dedicated SSH key")),
    G === "9d" && ae?.certificate && ae.hasPrivateKey && /* @__PURE__ */ r.createElement("div", { className: "flex flex-wrap gap-2" }, /* @__PURE__ */ r.createElement(Ne, { variant: "outline", onClick: () => _e(async () => (await Qe("link_ssh_certificate_to_windows"), "The slot 9d certificate is linked to its YubiKey key in Windows.")) }, "Link certificate to Windows"), R && /* @__PURE__ */ r.createElement(Ne, { variant: "outline", disabled: !C, onClick: () => I(R, ae) }, "Renew dedicated SSH certificate"), R && /* @__PURE__ */ r.createElement(Ne, { disabled: !C, onClick: () => {
      confirm("Use slot 9d for the SSH hosts already managed by OpenBao? Your SSH config will be backed up.") && _e(async () => (await Qe("use_dedicated_ssh_key"), "Your configured OpenBao SSH hosts now use slot 9d. Connect from VS Code to unlock."));
    } }, "Use 9d for configured SSH hosts")),
    H[2] || (m ? /* @__PURE__ */ r.createElement(r.Fragment, null, /* @__PURE__ */ r.createElement("p", { className: "text-sm text-muted-foreground" }, "Current key: PIN ", ae?.pinPolicy || "unknown", " · Touch ", ae?.touchPolicy || "unknown", ".", ae?.touchPolicy?.toLowerCase() === "cached" && " Touch is cached for 15 seconds.", " ", "New-key defaults never change existing keys."), /* @__PURE__ */ r.createElement(zg, { key: m, value: m, slot: G })) : /* @__PURE__ */ r.createElement("p", null, ae && !ae.hasPrivateKey && !ae.certificate ? /* @__PURE__ */ r.createElement(r.Fragment, null, "YubiKey connected. Slot ", G, " is empty. ", G === "9d" && R ? "Use the dedicated enrollment above." : "SSH needs a key and a client certificate from the CA your SSH issuer accepts. If no SSH-compatible profile is available, have your administrator provision one before creating a key for SSH.") : /* @__PURE__ */ r.createElement(r.Fragment, null, "Check slot ", G, " in Inventory and refresh. SSH requires a P-256 or RSA-2048 key, its client certificate, and a matching smart-card identity in Windows Personal.")))
  ), h === "Trust" && /* @__PURE__ */ r.createElement(
    kl,
    {
      title: "Trusted roots",
      detail: "Verify the SHA-256 fingerprint before trusting a root for this Windows account."
    },
    H[0] || (pt.length ? pt.map((T) => /* @__PURE__ */ r.createElement("article", { key: T.id }, /* @__PURE__ */ r.createElement("strong", null, T.subject), /* @__PURE__ */ r.createElement("p", { className: "font-mono break-all" }, T.fingerprint), /* @__PURE__ */ r.createElement("p", null, T.installed ? "Trusted for this user" : T.machineInstalled ? "Trusted machine-wide" : "Not installed", " ", "· ", T.notBefore, " – ", T.notAfter), /* @__PURE__ */ r.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ r.createElement(
      Ne,
      {
        variant: T.installed ? "destructive" : "default",
        onClick: () => {
          confirm(
            (T.installed ? "Remove trust for " : "Trust ") + T.subject + `?
` + T.fingerprint
          ) && _e(
            () => Qe(
              T.installed ? "remove_root" : "install_root",
              { rootId: T.id }
            )
          );
        }
      },
      T.installed ? "Remove" : "Trust"
    ), T.installed && T.refreshable && /* @__PURE__ */ r.createElement(
      Ne,
      {
        variant: "outline",
        onClick: () => _e(async () => {
          const X = await Qe("check_root_update", {
            rootId: T.id
          });
          return X.installed ? "Already current." : confirm(
            `Trust updated root?
` + X.subject + `
SHA256 ` + X.fingerprint
          ) ? (await Qe("approve_root_update", {
            rootId: X.id,
            expectedFingerprint: X.fingerprint
          }), "Trust updated.") : "Update cancelled.";
        })
      },
      "Check update"
    )))) : "No embedded roots.")
  ), h === "Settings" && /* @__PURE__ */ r.createElement(
    kl,
    {
      title: "Server settings",
      detail: ge.serverOverride ? "Per-user settings" : "Embedded defaults"
    },
    /* @__PURE__ */ r.createElement(
      Ne,
      {
        variant: "outline",
        disabled: !ge.configured,
        onClick: () => _e(async () => "Connection trusted. " + ((await Qe("check_openbao_connection")).version || ""))
      },
      "Check connection"
    ),
    /* @__PURE__ */ r.createElement(
      "form",
      {
        key: JSON.stringify(ge.serverSettings),
        onSubmit: (T) => {
          T.preventDefault();
          const X = Object.fromEntries(
            Array.from(new FormData(T.currentTarget), ([Se, Ze]) => [
              Se,
              String(Ze).trim() || null
            ])
          );
          _e(async () => (await Qe("save_server_settings", {
            settings: { ...X, schemaVersion: 1 }
          }), "Exit from the tray and restart to apply settings."));
        }
      },
      /* @__PURE__ */ r.createElement("fieldset", { disabled: !!C || x, className: "space-y-4" }, Object.entries({
        address: "OpenBao HTTPS address",
        namespace: "Namespace (optional)",
        authMount: "Auth mount",
        oidcRole: "OIDC role"
      }).map(([T, X]) => /* @__PURE__ */ r.createElement("label", { key: T }, X, /* @__PURE__ */ r.createElement(
        yi,
        {
          required: T !== "namespace",
          name: T,
          defaultValue: ge.serverSettings[T] || ""
        }
      ))), /* @__PURE__ */ r.createElement("div", { className: "flex gap-2" }, /* @__PURE__ */ r.createElement(Ne, { type: "submit" }, "Save settings"), /* @__PURE__ */ r.createElement(
        Ne,
        {
          type: "button",
          variant: "outline",
          disabled: !ge.serverOverride,
          onClick: () => {
            confirm("Restore embedded server defaults?") && _e(async () => (await Qe("reset_server_settings"), "Restart from the tray to apply defaults."));
          }
        },
        "Restore defaults"
      )))
    )
  )));
}
ev.createRoot(document.getElementById("root")).render(/* @__PURE__ */ r.createElement(Og, null));
