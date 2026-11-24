var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var _t2, _e, _a, _b2;
typeof window < "u" && (window.__svelte || (window.__svelte = { v: /* @__PURE__ */ new Set() })).v.add("5");
const Si = 2, Ti = "[", Di = "]", nt = {}, V = Symbol(), ps = false, ee = 2, Fs = 4, Kt = 8, cs = 16, Le = 32, Ve = 64, _t = 128, J = 256, Et = 512, Z = 1024, Ce = 2048, je = 4096, St = 8192, Nt = 16384, Ri = 32768, Ai = 65536, Oi = 1 << 19, $s = 1 << 20, gt = Symbol("$state"), Pi = Symbol("legacy props");
var Ks = Array.isArray, Fi = Array.prototype.indexOf, $i = Array.from, Tt = Object.keys, Dt = Object.defineProperty, qe = Object.getOwnPropertyDescriptor, Ki = Object.getOwnPropertyDescriptors, Ni = Object.prototype, Ii = Array.prototype, Ns = Object.getPrototypeOf;
const Mt = () => {
};
function Is(s) {
  for (var e = 0; e < s.length; e++)
    s[e]();
}
let ct = [], Gt = [];
function Us() {
  var s = ct;
  ct = [], Is(s);
}
function Ui() {
  var s = Gt;
  Gt = [], Is(s);
}
function ls(s) {
  ct.length === 0 && queueMicrotask(Us), ct.push(s);
}
function ks() {
  ct.length > 0 && Us(), Gt.length > 0 && Ui();
}
function Bs(s) {
  return s === this.v;
}
function zs(s, e) {
  return s != s ? e == e : s !== e || s !== null && typeof s == "object" || typeof s == "function";
}
function Bi(s) {
  return !zs(s, this.v);
}
function zi(s) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Wi() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Hi(s) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function qi() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Vi() {
  throw new Error("https://svelte.dev/e/hydration_failed");
}
function ji() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Yi() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Xi() {
  throw new Error("https://svelte.dev/e/state_unsafe_local_read");
}
function Zi() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
let Ji = false;
function ne(s, e) {
  var t = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: s,
    reactions: null,
    equals: Bs,
    rv: 0,
    wv: 0
  };
  return t;
}
function Ht(s) {
  return /* @__PURE__ */ Qi(ne(s));
}
// @__NO_SIDE_EFFECTS__
function Ws(s, e = false) {
  const t = ne(s);
  return e || (t.equals = Bi), t;
}
// @__NO_SIDE_EFFECTS__
function Qi(s) {
  return E !== null && !G && (E.f & ee) !== 0 && (ae === null ? ir([s]) : ae.push(s)), s;
}
function X(s, e) {
  return E !== null && !G && hi() && (E.f & (ee | cs)) !== 0 && // If the source was created locally within the current derived, then
  // we allow the mutation.
  (ae === null || !ae.includes(s)) && Zi(), Gi(s, e);
}
function Gi(s, e) {
  return s.equals(e) || (s.v, s.v = e, s.wv = ei(), Hs(s, Ce), T !== null && (T.f & Z) !== 0 && (T.f & (Le | Ve)) === 0 && (he === null ? rr([s]) : he.push(s))), e;
}
function Hs(s, e) {
  var t = s.reactions;
  if (t !== null)
    for (var i = t.length, r = 0; r < i; r++) {
      var n = t[r], l = n.f;
      (l & Ce) === 0 && (ye(n, e), (l & (Z | J)) !== 0 && ((l & ee) !== 0 ? Hs(
        /** @type {Derived} */
        n,
        je
      ) : fs(
        /** @type {Effect} */
        n
      )));
    }
}
// @__NO_SIDE_EFFECTS__
function qs(s) {
  var e = ee | Ce, t = E !== null && (E.f & ee) !== 0 ? (
    /** @type {Derived} */
    E
  ) : null;
  return T === null || t !== null && (t.f & J) !== 0 ? e |= J : T.f |= $s, {
    ctx: B,
    deps: null,
    effects: null,
    equals: Bs,
    f: e,
    fn: s,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      null
    ),
    wv: 0,
    parent: t ?? T
  };
}
function Vs(s) {
  var e = s.effects;
  if (e !== null) {
    s.effects = null;
    for (var t = 0; t < e.length; t += 1)
      xe(
        /** @type {Effect} */
        e[t]
      );
  }
}
function er(s) {
  for (var e = s.parent; e !== null; ) {
    if ((e.f & ee) === 0)
      return (
        /** @type {Effect} */
        e
      );
    e = e.parent;
  }
  return null;
}
function tr(s) {
  var e, t = T;
  Me(er(s));
  try {
    Vs(s), e = si(s);
  } finally {
    Me(t);
  }
  return e;
}
function js(s) {
  var e = tr(s), t = (we || (s.f & J) !== 0) && s.deps !== null ? je : Z;
  ye(s, t), s.equals(e) || (s.v = e, s.wv = ei());
}
function ds(s) {
  console.warn("https://svelte.dev/e/hydration_mismatch");
}
let te = false;
function kt(s) {
  te = s;
}
let W;
function Rt(s) {
  if (s === null)
    throw ds(), nt;
  return W = s;
}
function Ys() {
  return Rt(
    /** @type {TemplateNode} */
    /* @__PURE__ */ It(W)
  );
}
function qt(s) {
  if (te) {
    if (/* @__PURE__ */ It(W) !== null)
      throw ds(), nt;
    W = s;
  }
}
function Ae(s, e = null, t) {
  if (typeof s != "object" || s === null || gt in s)
    return s;
  const i = Ns(s);
  if (i !== Ni && i !== Ii)
    return s;
  var r = /* @__PURE__ */ new Map(), n = Ks(s), l = ne(0);
  n && r.set("length", ne(
    /** @type {any[]} */
    s.length
  ));
  var h;
  return new Proxy(
    /** @type {any} */
    s,
    {
      defineProperty(m, f, p) {
        (!("value" in p) || p.configurable === false || p.enumerable === false || p.writable === false) && ji();
        var k = r.get(f);
        return k === void 0 ? (k = ne(p.value), r.set(f, k)) : X(k, Ae(p.value, h)), true;
      },
      deleteProperty(m, f) {
        var p = r.get(f);
        if (p === void 0)
          f in m && r.set(f, ne(V));
        else {
          if (n && typeof f == "string") {
            var k = (
              /** @type {Source<number>} */
              r.get("length")
            ), o = Number(f);
            Number.isInteger(o) && o < k.v && X(k, o);
          }
          X(p, V), vs(l);
        }
        return true;
      },
      get(m, f, p) {
        var _a2;
        if (f === gt)
          return s;
        var k = r.get(f), o = f in m;
        if (k === void 0 && (!o || ((_a2 = qe(m, f)) == null ? void 0 : _a2.writable)) && (k = ne(Ae(o ? m[f] : V, h)), r.set(f, k)), k !== void 0) {
          var d = K(k);
          return d === V ? void 0 : d;
        }
        return Reflect.get(m, f, p);
      },
      getOwnPropertyDescriptor(m, f) {
        var p = Reflect.getOwnPropertyDescriptor(m, f);
        if (p && "value" in p) {
          var k = r.get(f);
          k && (p.value = K(k));
        } else if (p === void 0) {
          var o = r.get(f), d = o == null ? void 0 : o.v;
          if (o !== void 0 && d !== V)
            return {
              enumerable: true,
              configurable: true,
              value: d,
              writable: true
            };
        }
        return p;
      },
      has(m, f) {
        var _a2;
        if (f === gt)
          return true;
        var p = r.get(f), k = p !== void 0 && p.v !== V || Reflect.has(m, f);
        if (p !== void 0 || T !== null && (!k || ((_a2 = qe(m, f)) == null ? void 0 : _a2.writable))) {
          p === void 0 && (p = ne(k ? Ae(m[f], h) : V), r.set(f, p));
          var o = K(p);
          if (o === V)
            return false;
        }
        return k;
      },
      set(m, f, p, k) {
        var _a2;
        var o = r.get(f), d = f in m;
        if (n && f === "length")
          for (var c = p; c < /** @type {Source<number>} */
          o.v; c += 1) {
            var a = r.get(c + "");
            a !== void 0 ? X(a, V) : c in m && (a = ne(V), r.set(c + "", a));
          }
        o === void 0 ? (!d || ((_a2 = qe(m, f)) == null ? void 0 : _a2.writable)) && (o = ne(void 0), X(o, Ae(p, h)), r.set(f, o)) : (d = o.v !== V, X(o, Ae(p, h)));
        var y = Reflect.getOwnPropertyDescriptor(m, f);
        if ((y == null ? void 0 : y.set) && y.set.call(k, p), !d) {
          if (n && typeof f == "string") {
            var $ = (
              /** @type {Source<number>} */
              r.get("length")
            ), A = Number(f);
            Number.isInteger(A) && A >= $.v && X($, A + 1);
          }
          vs(l);
        }
        return true;
      },
      ownKeys(m) {
        K(l);
        var f = Reflect.ownKeys(m).filter((o) => {
          var d = r.get(o);
          return d === void 0 || d.v !== V;
        });
        for (var [p, k] of r)
          k.v !== V && !(p in m) && f.push(p);
        return f;
      },
      setPrototypeOf() {
        Yi();
      }
    }
  );
}
function vs(s, e = 1) {
  X(s, s.v + e);
}
var bs, Xs, Zs, Js;
function es() {
  if (bs === void 0) {
    bs = window, Xs = /Firefox/.test(navigator.userAgent);
    var s = Element.prototype, e = Node.prototype;
    Zs = qe(e, "firstChild").get, Js = qe(e, "nextSibling").get, s.__click = void 0, s.__className = void 0, s.__attributes = null, s.__styles = null, s.__e = void 0, Text.prototype.__t = void 0;
  }
}
function Qs(s = "") {
  return document.createTextNode(s);
}
// @__NO_SIDE_EFFECTS__
function At(s) {
  return Zs.call(s);
}
// @__NO_SIDE_EFFECTS__
function It(s) {
  return Js.call(s);
}
function Vt(s, e) {
  if (!te)
    return /* @__PURE__ */ At(s);
  var t = (
    /** @type {TemplateNode} */
    /* @__PURE__ */ At(W)
  );
  return t === null && (t = W.appendChild(Qs())), Rt(t), t;
}
function sr(s) {
  s.textContent = "";
}
let xt = false, Ot = false, Pt = null, Lt = false, us = false;
function ws(s) {
  us = s;
}
let at = [];
let E = null, G = false;
function ge(s) {
  E = s;
}
let T = null;
function Me(s) {
  T = s;
}
let ae = null;
function ir(s) {
  ae = s;
}
let U = null, Y = 0, he = null;
function rr(s) {
  he = s;
}
let Gs = 1, Ft = 0, we = false;
function ei() {
  return ++Gs;
}
function Ut(s) {
  var _a2;
  var e = s.f;
  if ((e & Ce) !== 0)
    return true;
  if ((e & je) !== 0) {
    var t = s.deps, i = (e & J) !== 0;
    if (t !== null) {
      var r, n, l = (e & Et) !== 0, h = i && T !== null && !we, m = t.length;
      if (l || h) {
        var f = (
          /** @type {Derived} */
          s
        ), p = f.parent;
        for (r = 0; r < m; r++)
          n = t[r], (l || !((_a2 = n == null ? void 0 : n.reactions) == null ? void 0 : _a2.includes(f))) && (n.reactions ?? (n.reactions = [])).push(f);
        l && (f.f ^= Et), h && p !== null && (p.f & J) === 0 && (f.f ^= J);
      }
      for (r = 0; r < m; r++)
        if (n = t[r], Ut(
          /** @type {Derived} */
          n
        ) && js(
          /** @type {Derived} */
          n
        ), n.wv > s.wv)
          return true;
    }
    (!i || T !== null && !we) && ye(s, Z);
  }
  return false;
}
function or(s, e) {
  for (var t = e; t !== null; ) {
    if ((t.f & _t) !== 0)
      try {
        t.fn(s);
        return;
      } catch {
        t.f ^= _t;
      }
    t = t.parent;
  }
  throw xt = false, s;
}
function nr(s) {
  return (s.f & Nt) === 0 && (s.parent === null || (s.parent.f & _t) === 0);
}
function Bt(s, e, t, i) {
  if (xt) {
    if (t === null && (xt = false), nr(e))
      throw s;
    return;
  }
  t !== null && (xt = true);
  {
    or(s, e);
    return;
  }
}
function ti(s, e, t = true) {
  var i = s.reactions;
  if (i !== null)
    for (var r = 0; r < i.length; r++) {
      var n = i[r];
      (n.f & ee) !== 0 ? ti(
        /** @type {Derived} */
        n,
        e,
        false
      ) : e === n && (t ? ye(n, Ce) : (n.f & Z) !== 0 && ye(n, je), fs(
        /** @type {Effect} */
        n
      ));
    }
}
function si(s) {
  var _a2;
  var e = U, t = Y, i = he, r = E, n = we, l = ae, h = B, m = G, f = s.f;
  U = /** @type {null | Value[]} */
  null, Y = 0, he = null, we = (f & J) !== 0 && (G || !Lt || E === null), E = (f & (Le | Ve)) === 0 ? s : null, ae = null, gs(s.ctx), G = false, Ft++;
  try {
    var p = (
      /** @type {Function} */
      (0, s.fn)()
    ), k = s.deps;
    if (U !== null) {
      var o;
      if ($t(s, Y), k !== null && Y > 0)
        for (k.length = Y + U.length, o = 0; o < U.length; o++)
          k[Y + o] = U[o];
      else
        s.deps = k = U;
      if (!we)
        for (o = Y; o < k.length; o++)
          ((_a2 = k[o]).reactions ?? (_a2.reactions = [])).push(s);
    } else k !== null && Y < k.length && ($t(s, Y), k.length = Y);
    if (hi() && he !== null && !G && k !== null && (s.f & (ee | je | Ce)) === 0)
      for (o = 0; o < /** @type {Source[]} */
      he.length; o++)
        ti(
          he[o],
          /** @type {Effect} */
          s
        );
    return r !== null && Ft++, p;
  } finally {
    U = e, Y = t, he = i, E = r, we = n, ae = l, gs(h), G = m;
  }
}
function ar(s, e) {
  let t = e.reactions;
  if (t !== null) {
    var i = Fi.call(t, s);
    if (i !== -1) {
      var r = t.length - 1;
      r === 0 ? t = e.reactions = null : (t[i] = t[r], t.pop());
    }
  }
  t === null && (e.f & ee) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (U === null || !U.includes(e)) && (ye(e, je), (e.f & (J | Et)) === 0 && (e.f ^= Et), Vs(
    /** @type {Derived} **/
    e
  ), $t(
    /** @type {Derived} **/
    e,
    0
  ));
}
function $t(s, e) {
  var t = s.deps;
  if (t !== null)
    for (var i = e; i < t.length; i++)
      ar(s, t[i]);
}
function hs(s) {
  var e = s.f;
  if ((e & Nt) === 0) {
    ye(s, Z);
    var t = T, i = B, r = Lt;
    T = s, Lt = true;
    try {
      (e & cs) !== 0 ? gr(s) : ni(s), oi(s);
      var n = si(s);
      s.teardown = typeof n == "function" ? n : null, s.wv = Gs;
      var l = s.deps, h;
      ps && Ji && s.f & Ce;
    } catch (m) {
      Bt(m, s, t, i || s.ctx);
    } finally {
      Lt = r, T = t;
    }
  }
}
function cr() {
  try {
    qi();
  } catch (s) {
    if (Pt !== null)
      Bt(s, Pt, null);
    else
      throw s;
  }
}
function ii() {
  try {
    for (var s = 0; at.length > 0; ) {
      s++ > 1e3 && cr();
      var e = at, t = e.length;
      at = [];
      for (var i = 0; i < t; i++) {
        var r = e[i];
        (r.f & Z) === 0 && (r.f ^= Z);
        var n = dr(r);
        lr(n);
      }
    }
  } finally {
    Ot = false, Pt = null;
  }
}
function lr(s) {
  var e = s.length;
  if (e !== 0)
    for (var t = 0; t < e; t++) {
      var i = s[t];
      if ((i.f & (Nt | St)) === 0)
        try {
          Ut(i) && (hs(i), i.deps === null && i.first === null && i.nodes_start === null && (i.teardown === null ? ai(i) : i.fn = null));
        } catch (r) {
          Bt(r, i, null, i.ctx);
        }
    }
}
function fs(s) {
  Ot || (Ot = true, queueMicrotask(ii));
  for (var e = Pt = s; e.parent !== null; ) {
    e = e.parent;
    var t = e.f;
    if ((t & (Ve | Le)) !== 0) {
      if ((t & Z) === 0) return;
      e.f ^= Z;
    }
  }
  at.push(e);
}
function dr(s) {
  for (var e = [], t = s.first; t !== null; ) {
    var i = t.f, r = (i & Le) !== 0, n = r && (i & Z) !== 0;
    if (!n && (i & St) === 0) {
      if ((i & Fs) !== 0)
        e.push(t);
      else if (r)
        t.f ^= Z;
      else {
        var l = E;
        try {
          E = t, Ut(t) && hs(t);
        } catch (f) {
          Bt(f, t, null, t.ctx);
        } finally {
          E = l;
        }
      }
      var h = t.first;
      if (h !== null) {
        t = h;
        continue;
      }
    }
    var m = t.parent;
    for (t = t.next; t === null && m !== null; )
      t = m.next, m = m.parent;
  }
  return e;
}
function Re(s) {
  var e;
  for (ks(); at.length > 0; )
    Ot = true, ii(), ks();
  return (
    /** @type {T} */
    e
  );
}
function K(s) {
  var e = s.f, t = (e & ee) !== 0;
  if (E !== null && !G) {
    ae !== null && ae.includes(s) && Xi();
    var i = E.deps;
    s.rv < Ft && (s.rv = Ft, U === null && i !== null && i[Y] === s ? Y++ : U === null ? U = [s] : (!we || !U.includes(s)) && U.push(s));
  } else if (t && /** @type {Derived} */
  s.deps === null && /** @type {Derived} */
  s.effects === null) {
    var r = (
      /** @type {Derived} */
      s
    ), n = r.parent;
    n !== null && (n.f & J) === 0 && (r.f ^= J);
  }
  return t && (r = /** @type {Derived} */
  s, Ut(r) && js(r)), s.v;
}
function lt(s) {
  var e = G;
  try {
    return G = true, s();
  } finally {
    G = e;
  }
}
const ur = -7169;
function ye(s, e) {
  s.f = s.f & ur | e;
}
function hr(s) {
  T === null && E === null && Hi(), E !== null && (E.f & J) !== 0 && T === null && Wi(), us && zi();
}
function fr(s, e) {
  var t = e.last;
  t === null ? e.last = e.first = s : (t.next = s, s.prev = t, e.last = s);
}
function Oe(s, e, t, i = true) {
  var r = (s & Ve) !== 0, n = T, l = {
    ctx: B,
    deps: null,
    nodes_start: null,
    nodes_end: null,
    f: s | Ce,
    first: null,
    fn: e,
    last: null,
    next: null,
    parent: r ? null : n,
    prev: null,
    teardown: null,
    transitions: null,
    wv: 0
  };
  if (t)
    try {
      hs(l), l.f |= Ri;
    } catch (f) {
      throw xe(l), f;
    }
  else e !== null && fs(l);
  var h = t && l.deps === null && l.first === null && l.nodes_start === null && l.teardown === null && (l.f & ($s | _t)) === 0;
  if (!h && !r && i && (n !== null && fr(l, n), E !== null && (E.f & ee) !== 0)) {
    var m = (
      /** @type {Derived} */
      E
    );
    (m.effects ?? (m.effects = [])).push(l);
  }
  return l;
}
function yr(s) {
  const e = Oe(Kt, null, false);
  return ye(e, Z), e.teardown = s, e;
}
function mr(s) {
  hr();
  var e = T !== null && (T.f & Le) !== 0 && B !== null && !B.m;
  if (e) {
    var t = (
      /** @type {ComponentContext} */
      B
    );
    (t.e ?? (t.e = [])).push({
      fn: s,
      effect: T,
      reaction: E
    });
  } else {
    var i = ys(s);
    return i;
  }
}
function pr(s) {
  const e = Oe(Ve, s, true);
  return () => {
    xe(e);
  };
}
function kr(s) {
  const e = Oe(Ve, s, true);
  return (t = {}) => new Promise((i) => {
    t.outro ? Mr(e, () => {
      xe(e), i(void 0);
    }) : (xe(e), i(void 0));
  });
}
function ys(s) {
  return Oe(Fs, s, false);
}
function ri(s) {
  return Oe(Kt, s, true);
}
function vr(s, e = [], t = qs) {
  const i = e.map(t);
  return br(() => s(...i.map(K)));
}
function br(s, e = 0) {
  return Oe(Kt | cs | e, s, true);
}
function wr(s, e = true) {
  return Oe(Kt | Le, s, true, e);
}
function oi(s) {
  var e = s.teardown;
  if (e !== null) {
    const t = us, i = E;
    ws(true), ge(null);
    try {
      e.call(null);
    } finally {
      ws(t), ge(i);
    }
  }
}
function ni(s, e = false) {
  var t = s.first;
  for (s.first = s.last = null; t !== null; ) {
    var i = t.next;
    xe(t, e), t = i;
  }
}
function gr(s) {
  for (var e = s.first; e !== null; ) {
    var t = e.next;
    (e.f & Le) === 0 && xe(e), e = t;
  }
}
function xe(s, e = true) {
  var t = false;
  if ((e || (s.f & Oi) !== 0) && s.nodes_start !== null) {
    for (var i = s.nodes_start, r = s.nodes_end; i !== null; ) {
      var n = i === r ? null : (
        /** @type {TemplateNode} */
        /* @__PURE__ */ It(i)
      );
      i.remove(), i = n;
    }
    t = true;
  }
  ni(s, e && !t), $t(s, 0), ye(s, Nt);
  var l = s.transitions;
  if (l !== null)
    for (const m of l)
      m.stop();
  oi(s);
  var h = s.parent;
  h !== null && h.first !== null && ai(s), s.next = s.prev = s.teardown = s.ctx = s.deps = s.fn = s.nodes_start = s.nodes_end = null;
}
function ai(s) {
  var e = s.parent, t = s.prev, i = s.next;
  t !== null && (t.next = i), i !== null && (i.prev = t), e !== null && (e.first === s && (e.first = i), e.last === s && (e.last = t));
}
function Mr(s, e) {
  var t = [];
  ci(s, t, true), xr(t, () => {
    xe(s), e && e();
  });
}
function xr(s, e) {
  var t = s.length;
  if (t > 0) {
    var i = () => --t || e();
    for (var r of s)
      r.out(i);
  } else
    e();
}
function ci(s, e, t) {
  if ((s.f & St) === 0) {
    if (s.f ^= St, s.transitions !== null)
      for (const l of s.transitions)
        (l.is_global || t) && e.push(l);
    for (var i = s.first; i !== null; ) {
      var r = i.next, n = (i.f & Ai) !== 0 || (i.f & Le) !== 0;
      ci(i, e, n ? t : false), i = r;
    }
  }
}
function li(s) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
let B = null;
function gs(s) {
  B = s;
}
function di(s, e = false, t) {
  B = {
    p: B,
    c: null,
    e: null,
    m: false,
    s,
    x: null,
    l: null
  };
}
function ui(s) {
  const e = B;
  if (e !== null) {
    s !== void 0 && (e.x = s);
    const l = e.e;
    if (l !== null) {
      var t = T, i = E;
      e.e = null;
      try {
        for (var r = 0; r < l.length; r++) {
          var n = l[r];
          Me(n.effect), ge(n.reaction), ys(n.fn);
        }
      } finally {
        Me(t), ge(i);
      }
    }
    B = e.p, e.m = true;
  }
  return s || /** @type {T} */
  {};
}
function hi() {
  return true;
}
const Lr = ["touchstart", "touchmove"];
function Cr(s) {
  return Lr.includes(s);
}
function _r(s) {
  var e = E, t = T;
  ge(null), Me(null);
  try {
    return s();
  } finally {
    ge(e), Me(t);
  }
}
const fi = /* @__PURE__ */ new Set(), ts = /* @__PURE__ */ new Set();
function Er(s, e, t, i = {}) {
  function r(n) {
    if (i.capture || it.call(e, n), !n.cancelBubble)
      return _r(() => t == null ? void 0 : t.call(this, n));
  }
  return s.startsWith("pointer") || s.startsWith("touch") || s === "wheel" ? ls(() => {
    e.addEventListener(s, r, i);
  }) : e.addEventListener(s, r, i), r;
}
function vt(s, e, t, i, r) {
  var n = { capture: i, passive: r }, l = Er(s, e, t, n);
  (e === document.body || e === window || e === document) && yr(() => {
    e.removeEventListener(s, l, n);
  });
}
function Sr(s) {
  for (var e = 0; e < s.length; e++)
    fi.add(s[e]);
  for (var t of ts)
    t(s);
}
function it(s) {
  var _a2;
  var e = this, t = (
    /** @type {Node} */
    e.ownerDocument
  ), i = s.type, r = ((_a2 = s.composedPath) == null ? void 0 : _a2.call(s)) || [], n = (
    /** @type {null | Element} */
    r[0] || s.target
  ), l = 0, h = s.__root;
  if (h) {
    var m = r.indexOf(h);
    if (m !== -1 && (e === document || e === /** @type {any} */
    window)) {
      s.__root = e;
      return;
    }
    var f = r.indexOf(e);
    if (f === -1)
      return;
    m <= f && (l = m);
  }
  if (n = /** @type {Element} */
  r[l] || s.target, n !== e) {
    Dt(s, "currentTarget", {
      configurable: true,
      get() {
        return n || t;
      }
    });
    var p = E, k = T;
    ge(null), Me(null);
    try {
      for (var o, d = []; n !== null; ) {
        var c = n.assignedSlot || n.parentNode || /** @type {any} */
        n.host || null;
        try {
          var a = n["__" + i];
          if (a !== void 0 && (!/** @type {any} */
          n.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          s.target === n))
            if (Ks(a)) {
              var [y, ...$] = a;
              y.apply(n, [s, ...$]);
            } else
              a.call(n, s);
        } catch (A) {
          o ? d.push(A) : o = A;
        }
        if (s.cancelBubble || c === e || c === null)
          break;
        n = c;
      }
      if (o) {
        for (let A of d)
          queueMicrotask(() => {
            throw A;
          });
        throw o;
      }
    } finally {
      s.__root = e, delete s.currentTarget, ge(p), Me(k);
    }
  }
}
function Tr(s) {
  var e = document.createElement("template");
  return e.innerHTML = s, e.content;
}
function ss(s, e) {
  var t = (
    /** @type {Effect} */
    T
  );
  t.nodes_start === null && (t.nodes_start = s, t.nodes_end = e);
}
// @__NO_SIDE_EFFECTS__
function Dr(s, e) {
  var t = (e & Si) !== 0, i, r = !s.startsWith("<!>");
  return () => {
    if (te)
      return ss(W, null), W;
    i === void 0 && (i = Tr(r ? s : "<!>" + s), i = /** @type {Node} */
    /* @__PURE__ */ At(i));
    var n = (
      /** @type {TemplateNode} */
      t || Xs ? document.importNode(i, true) : i.cloneNode(true)
    );
    return ss(n, n), n;
  };
}
function yi(s, e) {
  if (te) {
    T.nodes_end = W, Ys();
    return;
  }
  s !== null && s.before(
    /** @type {Node} */
    e
  );
}
function mi(s, e) {
  return pi(s, e);
}
function Rr(s, e) {
  es(), e.intro = e.intro ?? false;
  const t = e.target, i = te, r = W;
  try {
    for (var n = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ At(t)
    ); n && (n.nodeType !== 8 || /** @type {Comment} */
    n.data !== Ti); )
      n = /** @type {TemplateNode} */
      /* @__PURE__ */ It(n);
    if (!n)
      throw nt;
    kt(true), Rt(
      /** @type {Comment} */
      n
    ), Ys();
    const l = pi(s, { ...e, anchor: n });
    if (W === null || W.nodeType !== 8 || /** @type {Comment} */
    W.data !== Di)
      throw ds(), nt;
    return kt(false), /**  @type {Exports} */
    l;
  } catch (l) {
    if (l === nt)
      return e.recover === false && Vi(), es(), sr(t), kt(false), mi(s, e);
    throw l;
  } finally {
    kt(i), Rt(r);
  }
}
const Ue = /* @__PURE__ */ new Map();
function pi(s, { target: e, anchor: t, props: i = {}, events: r, context: n, intro: l = true }) {
  es();
  var h = /* @__PURE__ */ new Set(), m = (k) => {
    for (var o = 0; o < k.length; o++) {
      var d = k[o];
      if (!h.has(d)) {
        h.add(d);
        var c = Cr(d);
        e.addEventListener(d, it, { passive: c });
        var a = Ue.get(d);
        a === void 0 ? (document.addEventListener(d, it, { passive: c }), Ue.set(d, 1)) : Ue.set(d, a + 1);
      }
    }
  };
  m($i(fi)), ts.add(m);
  var f = void 0, p = kr(() => {
    var k = t ?? e.appendChild(Qs());
    return wr(() => {
      if (n) {
        di({});
        var o = (
          /** @type {ComponentContext} */
          B
        );
        o.c = n;
      }
      r && (i.$$events = r), te && ss(
        /** @type {TemplateNode} */
        k,
        null
      ), f = s(k, i) || {}, te && (T.nodes_end = W), n && ui();
    }), () => {
      var _a2;
      for (var o of h) {
        e.removeEventListener(o, it);
        var d = (
          /** @type {number} */
          Ue.get(o)
        );
        --d === 0 ? (document.removeEventListener(o, it), Ue.delete(o)) : Ue.set(o, d);
      }
      ts.delete(m), k !== t && ((_a2 = k.parentNode) == null ? void 0 : _a2.removeChild(k));
    };
  });
  return is.set(f, p), f;
}
let is = /* @__PURE__ */ new WeakMap();
function Ar(s, e) {
  const t = is.get(s);
  return t ? (is.delete(s), t(e)) : Promise.resolve();
}
function Or(s, e) {
  ls(() => {
    var t = s.getRootNode(), i = (
      /** @type {ShadowRoot} */
      t.host ? (
        /** @type {ShadowRoot} */
        t
      ) : (
        /** @type {Document} */
        t.head ?? /** @type {Document} */
        t.ownerDocument.head
      )
    );
    if (!i.querySelector("#" + e.hash)) {
      const r = document.createElement("style");
      r.id = e.hash, r.textContent = e.code, i.appendChild(r);
    }
  });
}
const Ms = [...` 	
\r\f\xA0\v\uFEFF`];
function Pr(s, e, t) {
  var i = s == null ? "" : "" + s;
  if (i = i ? i + " " + e : e, t) {
    for (var r in t)
      if (t[r])
        i = i ? i + " " + r : r;
      else if (i.length)
        for (var n = r.length, l = 0; (l = i.indexOf(r, l)) >= 0; ) {
          var h = l + n;
          (l === 0 || Ms.includes(i[l - 1])) && (h === i.length || Ms.includes(i[h])) ? i = (l === 0 ? "" : i.substring(0, l)) + i.substring(h + 1) : l = h;
        }
  }
  return i === "" ? null : i;
}
function Fr(s, e, t, i, r, n) {
  var l = s.__className;
  if (te || l !== t) {
    var h = Pr(t, i, n);
    (!te || h !== s.getAttribute("class")) && (h == null ? s.removeAttribute("class") : s.className = h), s.__className = t;
  } else if (n)
    for (var m in n) {
      var f = !!n[m];
      (r == null || f !== !!r[m]) && s.classList.toggle(m, f);
    }
  return n;
}
function xs(s, e, t, i) {
  var r = s.__attributes ?? (s.__attributes = {});
  te && (r[e] = s.getAttribute(e)), r[e] !== (r[e] = t) && ("__styles" in s && (s.__styles = {}), t == null ? s.removeAttribute(e) : typeof t != "string" && $r(s).includes(e) ? s[e] = t : s.setAttribute(e, t));
}
var Ls = /* @__PURE__ */ new Map();
function $r(s) {
  var e = Ls.get(s.nodeName);
  if (e) return e;
  Ls.set(s.nodeName, e = []);
  for (var t, i = s, r = Element.prototype; r !== i; ) {
    t = Ki(i);
    for (var n in t)
      t[n].set && e.push(n);
    i = Ns(i);
  }
  return e;
}
function Cs(s, e) {
  return s === e || (s == null ? void 0 : s[gt]) === e;
}
function jt(s = {}, e, t, i) {
  return ys(() => {
    var r, n;
    return ri(() => {
      r = n, n = [], lt(() => {
        s !== t(...n) && (e(s, ...n), r && Cs(t(...r), s) && e(null, ...r));
      });
    }), () => {
      ls(() => {
        n && Cs(t(...n), s) && e(null, ...n);
      });
    };
  }), s;
}
function ki(s) {
  B === null && li(), mr(() => {
    const e = lt(s);
    if (typeof e == "function") return (
      /** @type {() => void} */
      e
    );
  });
}
function Kr(s) {
  B === null && li(), ki(() => () => lt(s));
}
function Nr(s, e, t) {
  if (s == null)
    return e(void 0), Mt;
  const i = lt(
    () => s.subscribe(
      e,
      // @ts-expect-error
      t
    )
  );
  return i.unsubscribe ? () => i.unsubscribe() : i;
}
const Be = [];
function vi(s, e = Mt) {
  let t = null;
  const i = /* @__PURE__ */ new Set();
  function r(h) {
    if (zs(s, h) && (s = h, t)) {
      const m = !Be.length;
      for (const f of i)
        f[1](), Be.push(f, s);
      if (m) {
        for (let f = 0; f < Be.length; f += 2)
          Be[f][0](Be[f + 1]);
        Be.length = 0;
      }
    }
  }
  function n(h) {
    r(h(
      /** @type {T} */
      s
    ));
  }
  function l(h, m = Mt) {
    const f = [h, m];
    return i.add(f), i.size === 1 && (t = e(r, n) || Mt), h(
      /** @type {T} */
      s
    ), () => {
      i.delete(f), i.size === 0 && t && (t(), t = null);
    };
  }
  return { set: r, update: n, subscribe: l };
}
function bi(s) {
  let e;
  return Nr(s, (t) => e = t)(), e;
}
function ze(s, e, t, i) {
  var r;
  r = /** @type {V} */
  s[e];
  var n = (
    /** @type {V} */
    i
  ), l = true, h = false, m = () => (h = true, l && (l = false, n = /** @type {V} */
  i), n), f;
  f = () => {
    var d = (
      /** @type {V} */
      s[e]
    );
    return d === void 0 ? m() : (l = true, h = false, d);
  };
  var p = false, k = /* @__PURE__ */ Ws(r), o = /* @__PURE__ */ qs(() => {
    var d = f(), c = K(k);
    return p ? (p = false, c) : k.v = d;
  });
  return function(d, c) {
    if (arguments.length > 0) {
      const a = c ? K(o) : d;
      return o.equals(a) || (p = true, X(k, a), h && n !== void 0 && (n = a), lt(() => K(o))), d;
    }
    return K(o);
  };
}
function Ir(s) {
  return new Ur(s);
}
class Ur {
  /**
   * @param {ComponentConstructorOptions & {
   *  component: any;
   * }} options
   */
  constructor(e) {
    /** @type {any} */
    __privateAdd(this, _t2);
    /** @type {Record<string, any>} */
    __privateAdd(this, _e);
    var _a2;
    var t = /* @__PURE__ */ new Map(), i = (n, l) => {
      var h = /* @__PURE__ */ Ws(l);
      return t.set(n, h), h;
    };
    const r = new Proxy(
      { ...e.props || {}, $$events: {} },
      {
        get(n, l) {
          return K(t.get(l) ?? i(l, Reflect.get(n, l)));
        },
        has(n, l) {
          return l === Pi ? true : (K(t.get(l) ?? i(l, Reflect.get(n, l))), Reflect.has(n, l));
        },
        set(n, l, h) {
          return X(t.get(l) ?? i(l, h), h), Reflect.set(n, l, h);
        }
      }
    );
    __privateSet(this, _e, (e.hydrate ? Rr : mi)(e.component, {
      target: e.target,
      anchor: e.anchor,
      props: r,
      context: e.context,
      intro: e.intro ?? false,
      recover: e.recover
    })), (!((_a2 = e == null ? void 0 : e.props) == null ? void 0 : _a2.$$host) || e.sync === false) && Re(), __privateSet(this, _t2, r.$$events);
    for (const n of Object.keys(__privateGet(this, _e)))
      n === "$set" || n === "$destroy" || n === "$on" || Dt(this, n, {
        get() {
          return __privateGet(this, _e)[n];
        },
        /** @param {any} value */
        set(l) {
          __privateGet(this, _e)[n] = l;
        },
        enumerable: true
      });
    __privateGet(this, _e).$set = /** @param {Record<string, any>} next */
    (n) => {
      Object.assign(r, n);
    }, __privateGet(this, _e).$destroy = () => {
      Ar(__privateGet(this, _e));
    };
  }
  /** @param {Record<string, any>} props */
  $set(e) {
    __privateGet(this, _e).$set(e);
  }
  /**
   * @param {string} event
   * @param {(...args: any[]) => any} callback
   * @returns {any}
   */
  $on(e, t) {
    __privateGet(this, _t2)[e] = __privateGet(this, _t2)[e] || [];
    const i = (...r) => t.call(this, ...r);
    return __privateGet(this, _t2)[e].push(i), () => {
      __privateGet(this, _t2)[e] = __privateGet(this, _t2)[e].filter(
        /** @param {any} fn */
        (r) => r !== i
      );
    };
  }
  $destroy() {
    __privateGet(this, _e).$destroy();
  }
}
_t2 = new WeakMap();
_e = new WeakMap();
let wi;
typeof HTMLElement == "function" && (wi = class extends HTMLElement {
  /**
   * @param {*} $$componentCtor
   * @param {*} $$slots
   * @param {*} use_shadow_dom
   */
  constructor(s, e, t) {
    super();
    /** The Svelte component constructor */
    __publicField(this, "$$ctor");
    /** Slots */
    __publicField(this, "$$s");
    /** @type {any} The Svelte component instance */
    __publicField(this, "$$c");
    /** Whether or not the custom element is connected */
    __publicField(this, "$$cn", false);
    /** @type {Record<string, any>} Component props data */
    __publicField(this, "$$d", {});
    /** `true` if currently in the process of reflecting component props back to attributes */
    __publicField(this, "$$r", false);
    /** @type {Record<string, CustomElementPropDefinition>} Props definition (name, reflected, type etc) */
    __publicField(this, "$$p_d", {});
    /** @type {Record<string, EventListenerOrEventListenerObject[]>} Event listeners */
    __publicField(this, "$$l", {});
    /** @type {Map<EventListenerOrEventListenerObject, Function>} Event listener unsubscribe functions */
    __publicField(this, "$$l_u", /* @__PURE__ */ new Map());
    /** @type {any} The managed render effect for reflecting attributes */
    __publicField(this, "$$me");
    this.$$ctor = s, this.$$s = e, t && this.attachShadow({ mode: "open" });
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  addEventListener(s, e, t) {
    if (this.$$l[s] = this.$$l[s] || [], this.$$l[s].push(e), this.$$c) {
      const i = this.$$c.$on(s, e);
      this.$$l_u.set(e, i);
    }
    super.addEventListener(s, e, t);
  }
  /**
   * @param {string} type
   * @param {EventListenerOrEventListenerObject} listener
   * @param {boolean | AddEventListenerOptions} [options]
   */
  removeEventListener(s, e, t) {
    if (super.removeEventListener(s, e, t), this.$$c) {
      const i = this.$$l_u.get(e);
      i && (i(), this.$$l_u.delete(e));
    }
  }
  async connectedCallback() {
    if (this.$$cn = true, !this.$$c) {
      let s = function(i) {
        return (r) => {
          const n = document.createElement("slot");
          i !== "default" && (n.name = i), yi(r, n);
        };
      };
      if (await Promise.resolve(), !this.$$cn || this.$$c)
        return;
      const e = {}, t = Br(this);
      for (const i of this.$$s)
        i in t && (i === "default" && !this.$$d.children ? (this.$$d.children = s(i), e.default = true) : e[i] = s(i));
      for (const i of this.attributes) {
        const r = this.$$g_p(i.name);
        r in this.$$d || (this.$$d[r] = Ct(r, i.value, this.$$p_d, "toProp"));
      }
      for (const i in this.$$p_d)
        !(i in this.$$d) && this[i] !== void 0 && (this.$$d[i] = this[i], delete this[i]);
      this.$$c = Ir({
        component: this.$$ctor,
        target: this.shadowRoot || this,
        props: {
          ...this.$$d,
          $$slots: e,
          $$host: this
        }
      }), this.$$me = pr(() => {
        ri(() => {
          var _a2;
          this.$$r = true;
          for (const i of Tt(this.$$c)) {
            if (!((_a2 = this.$$p_d[i]) == null ? void 0 : _a2.reflect)) continue;
            this.$$d[i] = this.$$c[i];
            const r = Ct(
              i,
              this.$$d[i],
              this.$$p_d,
              "toAttribute"
            );
            r == null ? this.removeAttribute(this.$$p_d[i].attribute || i) : this.setAttribute(this.$$p_d[i].attribute || i, r);
          }
          this.$$r = false;
        });
      });
      for (const i in this.$$l)
        for (const r of this.$$l[i]) {
          const n = this.$$c.$on(i, r);
          this.$$l_u.set(r, n);
        }
      this.$$l = {};
    }
  }
  // We don't need this when working within Svelte code, but for compatibility of people using this outside of Svelte
  // and setting attributes through setAttribute etc, this is helpful
  /**
   * @param {string} attr
   * @param {string} _oldValue
   * @param {string} newValue
   */
  attributeChangedCallback(s, e, t) {
    var _a2;
    this.$$r || (s = this.$$g_p(s), this.$$d[s] = Ct(s, t, this.$$p_d, "toProp"), (_a2 = this.$$c) == null ? void 0 : _a2.$set({ [s]: this.$$d[s] }));
  }
  disconnectedCallback() {
    this.$$cn = false, Promise.resolve().then(() => {
      !this.$$cn && this.$$c && (this.$$c.$destroy(), this.$$me(), this.$$c = void 0);
    });
  }
  /**
   * @param {string} attribute_name
   */
  $$g_p(s) {
    return Tt(this.$$p_d).find(
      (e) => this.$$p_d[e].attribute === s || !this.$$p_d[e].attribute && e.toLowerCase() === s
    ) || s;
  }
});
function Ct(s, e, t, i) {
  var _a2;
  const r = (_a2 = t[s]) == null ? void 0 : _a2.type;
  if (e = r === "Boolean" && typeof e != "boolean" ? e != null : e, !i || !t[s])
    return e;
  if (i === "toAttribute")
    switch (r) {
      case "Object":
      case "Array":
        return e == null ? null : JSON.stringify(e);
      case "Boolean":
        return e ? "" : null;
      case "Number":
        return e ?? null;
      default:
        return e;
    }
  else
    switch (r) {
      case "Object":
      case "Array":
        return e && JSON.parse(e);
      case "Boolean":
        return e;
      // conversion already handled above
      case "Number":
        return e != null ? +e : e;
      default:
        return e;
    }
}
function Br(s) {
  const e = {};
  return s.childNodes.forEach((t) => {
    e[
      /** @type {Element} node */
      t.slot || "default"
    ] = true;
  }), e;
}
function zr(s, e, t, i, r, n) {
  let l = class extends wi {
    constructor() {
      super(s, t, r), this.$$p_d = e;
    }
    static get observedAttributes() {
      return Tt(e).map(
        (h) => (e[h].attribute || h).toLowerCase()
      );
    }
  };
  return Tt(e).forEach((h) => {
    Dt(l.prototype, h, {
      get() {
        return this.$$c && h in this.$$c ? this.$$c[h] : this.$$d[h];
      },
      set(m) {
        var _a2;
        m = Ct(h, m, e), this.$$d[h] = m;
        var f = this.$$c;
        if (f) {
          var p = (_a2 = qe(f, h)) == null ? void 0 : _a2.get;
          p ? f[h] = m : f.$set({ [h]: m });
        }
      }
    });
  }), i.forEach((h) => {
    Dt(l.prototype, h, {
      get() {
        var _a2;
        return (_a2 = this.$$c) == null ? void 0 : _a2[h];
      }
    });
  }), n && (l = n(l)), s.element = /** @type {any} */
  l, l;
}
class Wr {
  constructor() {
    __publicField(this, "verbose", false);
  }
  info(e) {
    this.verbose && console.log(e);
  }
  error(e, t) {
    this.verbose && console.error(e, t);
  }
}
const N = new Wr();
function Hr(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var rt = { exports: {} }, qr = rt.exports, _s;
function Vr() {
  return _s || (_s = 1, (function(s, e) {
    (function(t, i) {
      var r = "1.0.41", n = "", l = "?", h = "function", m = "undefined", f = "object", p = "string", k = "major", o = "model", d = "name", c = "type", a = "vendor", y = "version", $ = "architecture", A = "console", v = "mobile", g = "tablet", F = "smarttv", I = "wearable", me = "embedded", _e2 = 500, Q = "Amazon", se = "Apple", Ye = "ASUS", Pe = "BlackBerry", Ee = "Browser", Fe = "Chrome", pe = "Edge", Se = "Firefox", $e = "Google", dt = "Honor", ut = "Huawei", zt = "Lenovo", H = "LG", Xe = "Microsoft", Ke = "Motorola", Ze = "Nvidia", ht = "OnePlus", ke = "Opera", Je = "OPPO", Te = "Samsung", ft = "Sharp", De = "Sony", Qe = "Xiaomi", Ne = "Zebra", Ie = "Facebook", yt = "Chromium OS", Ge = "Mac OS", et = " Browser", mt = function(L, C) {
        var x = {};
        for (var S in L)
          C[S] && C[S].length % 2 === 0 ? x[S] = C[S].concat(L[S]) : x[S] = L[S];
        return x;
      }, ce = function(L) {
        for (var C = {}, x = 0; x < L.length; x++)
          C[L[x].toUpperCase()] = L[x];
        return C;
      }, ve = function(L, C) {
        return typeof L === p ? be(C).indexOf(be(L)) !== -1 : false;
      }, be = function(L) {
        return L.toLowerCase();
      }, tt = function(L) {
        return typeof L === p ? L.replace(/[^\d\.]/g, n).split(".")[0] : i;
      }, q = function(L, C) {
        if (typeof L === p)
          return L = L.replace(/^\s\s*/, n), typeof C === m ? L : L.substring(0, _e2);
      }, u = function(L, C) {
        for (var x = 0, S, de, ie, _, w, re; x < C.length && !w; ) {
          var Wt = C[x], ms = C[x + 1];
          for (S = de = 0; S < Wt.length && !w && Wt[S]; )
            if (w = Wt[S++].exec(L), w)
              for (ie = 0; ie < ms.length; ie++)
                re = w[++de], _ = ms[ie], typeof _ === f && _.length > 0 ? _.length === 2 ? typeof _[1] == h ? this[_[0]] = _[1].call(this, re) : this[_[0]] = _[1] : _.length === 3 ? typeof _[1] === h && !(_[1].exec && _[1].test) ? this[_[0]] = re ? _[1].call(this, re, _[2]) : i : this[_[0]] = re ? re.replace(_[1], _[2]) : i : _.length === 4 && (this[_[0]] = re ? _[3].call(this, re.replace(_[1], _[2])) : i) : this[_] = re || i;
          x += 2;
        }
      }, M = function(L, C) {
        for (var x in C)
          if (typeof C[x] === f && C[x].length > 0) {
            for (var S = 0; S < C[x].length; S++)
              if (ve(C[x][S], L))
                return x === l ? i : x;
          } else if (ve(C[x], L))
            return x === l ? i : x;
        return C.hasOwnProperty("*") ? C["*"] : L;
      }, O = {
        "1.0": "/8",
        "1.2": "/1",
        "1.3": "/3",
        "2.0": "/412",
        "2.0.2": "/416",
        "2.0.3": "/417",
        "2.0.4": "/419",
        "?": "/"
      }, D = {
        ME: "4.90",
        "NT 3.11": "NT3.51",
        "NT 4.0": "NT4.0",
        2e3: "NT 5.0",
        XP: ["NT 5.1", "NT 5.2"],
        Vista: "NT 6.0",
        7: "NT 6.1",
        8: "NT 6.2",
        "8.1": "NT 6.3",
        10: ["NT 6.4", "NT 10.0"],
        RT: "ARM"
      }, P = {
        browser: [
          [
            /\b(?:crmo|crios)\/([\w\.]+)/i
            // Chrome for Android/iOS
          ],
          [y, [d, "Chrome"]],
          [
            /edg(?:e|ios|a)?\/([\w\.]+)/i
            // Microsoft Edge
          ],
          [y, [d, "Edge"]],
          [
            // Presto based
            /(opera mini)\/([-\w\.]+)/i,
            // Opera Mini
            /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i,
            // Opera Mobi/Tablet
            /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i
            // Opera
          ],
          [d, y],
          [
            /opios[\/ ]+([\w\.]+)/i
            // Opera mini on iphone >= 8.0
          ],
          [y, [d, ke + " Mini"]],
          [
            /\bop(?:rg)?x\/([\w\.]+)/i
            // Opera GX
          ],
          [y, [d, ke + " GX"]],
          [
            /\bopr\/([\w\.]+)/i
            // Opera Webkit
          ],
          [y, [d, ke]],
          [
            // Mixed
            /\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i
            // Baidu
          ],
          [y, [d, "Baidu"]],
          [
            /\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i
            // Maxthon
          ],
          [y, [d, "Maxthon"]],
          [
            /(kindle)\/([\w\.]+)/i,
            // Kindle
            /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i,
            // Lunascape/Maxthon/Netfront/Jasmine/Blazer/Sleipnir
            // Trident based
            /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i,
            // Avant/IEMobile/SlimBrowser/SlimBoat/Slimjet
            /(?:ms|\()(ie) ([\w\.]+)/i,
            // Internet Explorer
            // Blink/Webkit/KHTML based                                         // Flock/RockMelt/Midori/Epiphany/Silk/Skyfire/Bolt/Iron/Iridium/PhantomJS/Bowser/QupZilla/Falkon
            /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i,
            // Rekonq/Puffin/Brave/Whale/QQBrowserLite/QQ//Vivaldi/DuckDuckGo/Klar/Helio/Dragon
            /(heytap|ovi|115)browser\/([\d\.]+)/i,
            // HeyTap/Ovi/115
            /(weibo)__([\d\.]+)/i
            // Weibo
          ],
          [d, y],
          [
            /quark(?:pc)?\/([-\w\.]+)/i
            // Quark
          ],
          [y, [d, "Quark"]],
          [
            /\bddg\/([\w\.]+)/i
            // DuckDuckGo
          ],
          [y, [d, "DuckDuckGo"]],
          [
            /(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i
            // UCBrowser
          ],
          [y, [d, "UC" + Ee]],
          [
            /microm.+\bqbcore\/([\w\.]+)/i,
            // WeChat Desktop for Windows Built-in Browser
            /\bqbcore\/([\w\.]+).+microm/i,
            /micromessenger\/([\w\.]+)/i
            // WeChat
          ],
          [y, [d, "WeChat"]],
          [
            /konqueror\/([\w\.]+)/i
            // Konqueror
          ],
          [y, [d, "Konqueror"]],
          [
            /trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i
            // IE11
          ],
          [y, [d, "IE"]],
          [
            /ya(?:search)?browser\/([\w\.]+)/i
            // Yandex
          ],
          [y, [d, "Yandex"]],
          [
            /slbrowser\/([\w\.]+)/i
            // Smart Lenovo Browser
          ],
          [y, [d, "Smart Lenovo " + Ee]],
          [
            /(avast|avg)\/([\w\.]+)/i
            // Avast/AVG Secure Browser
          ],
          [[d, /(.+)/, "$1 Secure " + Ee], y],
          [
            /\bfocus\/([\w\.]+)/i
            // Firefox Focus
          ],
          [y, [d, Se + " Focus"]],
          [
            /\bopt\/([\w\.]+)/i
            // Opera Touch
          ],
          [y, [d, ke + " Touch"]],
          [
            /coc_coc\w+\/([\w\.]+)/i
            // Coc Coc Browser
          ],
          [y, [d, "Coc Coc"]],
          [
            /dolfin\/([\w\.]+)/i
            // Dolphin
          ],
          [y, [d, "Dolphin"]],
          [
            /coast\/([\w\.]+)/i
            // Opera Coast
          ],
          [y, [d, ke + " Coast"]],
          [
            /miuibrowser\/([\w\.]+)/i
            // MIUI Browser
          ],
          [y, [d, "MIUI" + et]],
          [
            /fxios\/([\w\.-]+)/i
            // Firefox for iOS
          ],
          [y, [d, Se]],
          [
            /\bqihoobrowser\/?([\w\.]*)/i
            // 360
          ],
          [y, [d, "360"]],
          [
            /\b(qq)\/([\w\.]+)/i
            // QQ
          ],
          [[d, /(.+)/, "$1Browser"], y],
          [
            /(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i
          ],
          [[d, /(.+)/, "$1" + et], y],
          [
            // Oculus/Sailfish/HuaweiBrowser/VivoBrowser/PicoBrowser
            /samsungbrowser\/([\w\.]+)/i
            // Samsung Internet
          ],
          [y, [d, Te + " Internet"]],
          [
            /metasr[\/ ]?([\d\.]+)/i
            // Sogou Explorer
          ],
          [y, [d, "Sogou Explorer"]],
          [
            /(sogou)mo\w+\/([\d\.]+)/i
            // Sogou Mobile
          ],
          [[d, "Sogou Mobile"], y],
          [
            /(electron)\/([\w\.]+) safari/i,
            // Electron-based App
            /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i,
            // Tesla
            /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i
            // QQ/2345
          ],
          [d, y],
          [
            /(lbbrowser|rekonq)/i,
            // LieBao Browser/Rekonq
            /\[(linkedin)app\]/i
            // LinkedIn App for iOS & Android
          ],
          [d],
          [
            /ome\/([\w\.]+) \w* ?(iron) saf/i,
            // Iron
            /ome\/([\w\.]+).+qihu (360)[es]e/i
            // 360
          ],
          [y, d],
          [
            // WebView
            /((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i
            // Facebook App for iOS & Android
          ],
          [[d, Ie], y],
          [
            /(Klarna)\/([\w\.]+)/i,
            // Klarna Shopping Browser for iOS & Android
            /(kakao(?:talk|story))[\/ ]([\w\.]+)/i,
            // Kakao App
            /(naver)\(.*?(\d+\.[\w\.]+).*\)/i,
            // Naver InApp
            /(daum)apps[\/ ]([\w\.]+)/i,
            // Daum App
            /safari (line)\/([\w\.]+)/i,
            // Line App for iOS
            /\b(line)\/([\w\.]+)\/iab/i,
            // Line App for Android
            /(alipay)client\/([\w\.]+)/i,
            // Alipay
            /(twitter)(?:and| f.+e\/([\w\.]+))/i,
            // Twitter
            /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i
            // Chromium/Instagram/Snapchat
          ],
          [d, y],
          [
            /\bgsa\/([\w\.]+) .*safari\//i
            // Google Search Appliance on iOS
          ],
          [y, [d, "GSA"]],
          [
            /musical_ly(?:.+app_?version\/|_)([\w\.]+)/i
            // TikTok
          ],
          [y, [d, "TikTok"]],
          [
            /headlesschrome(?:\/([\w\.]+)| )/i
            // Chrome Headless
          ],
          [y, [d, Fe + " Headless"]],
          [
            / wv\).+(chrome)\/([\w\.]+)/i
            // Chrome WebView
          ],
          [[d, Fe + " WebView"], y],
          [
            /droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i
            // Android Browser
          ],
          [y, [d, "Android " + Ee]],
          [
            /(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i
            // Chrome/OmniWeb/Arora/Tizen/Nokia
          ],
          [d, y],
          [
            /version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i
            // Mobile Safari
          ],
          [y, [d, "Mobile Safari"]],
          [
            /version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i
            // Safari & Safari Mobile
          ],
          [y, d],
          [
            /webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i
            // Safari < 3.0
          ],
          [d, [y, M, O]],
          [
            /(webkit|khtml)\/([\w\.]+)/i
          ],
          [d, y],
          [
            // Gecko based
            /(navigator|netscape\d?)\/([-\w\.]+)/i
            // Netscape
          ],
          [[d, "Netscape"], y],
          [
            /(wolvic|librewolf)\/([\w\.]+)/i
            // Wolvic/LibreWolf
          ],
          [d, y],
          [
            /mobile vr; rv:([\w\.]+)\).+firefox/i
            // Firefox Reality
          ],
          [y, [d, Se + " Reality"]],
          [
            /ekiohf.+(flow)\/([\w\.]+)/i,
            // Flow
            /(swiftfox)/i,
            // Swiftfox
            /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i,
            // IceDragon/Iceweasel/Camino/Chimera/Fennec/Maemo/Minimo/Conkeror
            /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i,
            // Firefox/SeaMonkey/K-Meleon/IceCat/IceApe/Firebird/Phoenix
            /(firefox)\/([\w\.]+)/i,
            // Other Firefox-based
            /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i,
            // Mozilla
            // Other
            /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i,
            // Polaris/Lynx/Dillo/iCab/Doris/Amaya/w3m/NetSurf/Obigo/Mosaic/Go/ICE/UP.Browser/Ladybird
            /\b(links) \(([\w\.]+)/i
            // Links
          ],
          [d, [y, /_/g, "."]],
          [
            /(cobalt)\/([\w\.]+)/i
            // Cobalt
          ],
          [d, [y, /master.|lts./, ""]]
        ],
        cpu: [
          [
            /\b((amd|x|x86[-_]?|wow|win)64)\b/i
            // AMD64 (x64)
          ],
          [[$, "amd64"]],
          [
            /(ia32(?=;))/i,
            // IA32 (quicktime)
            /\b((i[346]|x)86)(pc)?\b/i
            // IA32 (x86)
          ],
          [[$, "ia32"]],
          [
            /\b(aarch64|arm(v?[89]e?l?|_?64))\b/i
            // ARM64
          ],
          [[$, "arm64"]],
          [
            /\b(arm(v[67])?ht?n?[fl]p?)\b/i
            // ARMHF
          ],
          [[$, "armhf"]],
          [
            // PocketPC mistakenly identified as PowerPC
            /( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i
          ],
          [[$, "arm"]],
          [
            /((ppc|powerpc)(64)?)( mac|;|\))/i
            // PowerPC
          ],
          [[$, /ower/, n, be]],
          [
            / sun4\w[;\)]/i
            // SPARC
          ],
          [[$, "sparc"]],
          [
            /\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i
            // IA64, 68K, ARM/64, AVR/32, IRIX/64, MIPS/64, SPARC/64, PA-RISC
          ],
          [[$, be]]
        ],
        device: [
          [
            //////////////////////////
            // MOBILES & TABLETS
            /////////////////////////
            // Samsung
            /\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i
          ],
          [o, [a, Te], [c, g]],
          [
            /\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i,
            /samsung[- ]((?!sm-[lr])[-\w]+)/i,
            /sec-(sgh\w+)/i
          ],
          [o, [a, Te], [c, v]],
          [
            // Apple
            /(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i
            // iPod/iPhone
          ],
          [o, [a, se], [c, v]],
          [
            /\((ipad);[-\w\),; ]+apple/i,
            // iPad
            /applecoremedia\/[\w\.]+ \((ipad)/i,
            /\b(ipad)\d\d?,\d\d?[;\]].+ios/i
          ],
          [o, [a, se], [c, g]],
          [
            /(macintosh);/i
          ],
          [o, [a, se]],
          [
            // Sharp
            /\b(sh-?[altvz]?\d\d[a-ekm]?)/i
          ],
          [o, [a, ft], [c, v]],
          [
            // Honor
            /\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i
          ],
          [o, [a, dt], [c, g]],
          [
            /honor([-\w ]+)[;\)]/i
          ],
          [o, [a, dt], [c, v]],
          [
            // Huawei
            /\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i
          ],
          [o, [a, ut], [c, g]],
          [
            /(?:huawei)([-\w ]+)[;\)]/i,
            /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i
          ],
          [o, [a, ut], [c, v]],
          [
            // Xiaomi
            /oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i,
            /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i
            // Mi Pad tablets
          ],
          [[o, /_/g, " "], [a, Qe], [c, g]],
          [
            /\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i,
            // Xiaomi POCO
            /\b; (\w+) build\/hm\1/i,
            // Xiaomi Hongmi 'numeric' models
            /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i,
            // Xiaomi Hongmi
            /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i,
            // Xiaomi Redmi
            /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i,
            // Xiaomi Redmi 'numeric' models
            /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i,
            // Xiaomi Mi
            / ([\w ]+) miui\/v?\d/i
          ],
          [[o, /_/g, " "], [a, Qe], [c, v]],
          [
            // OPPO
            /; (\w+) bui.+ oppo/i,
            /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i
          ],
          [o, [a, Je], [c, v]],
          [
            /\b(opd2(\d{3}a?))(?: bui|\))/i
          ],
          [o, [a, M, { OnePlus: ["304", "403", "203"], "*": Je }], [c, g]],
          [
            // Vivo
            /vivo (\w+)(?: bui|\))/i,
            /\b(v[12]\d{3}\w?[at])(?: bui|;)/i
          ],
          [o, [a, "Vivo"], [c, v]],
          [
            // Realme
            /\b(rmx[1-3]\d{3})(?: bui|;|\))/i
          ],
          [o, [a, "Realme"], [c, v]],
          [
            // Motorola
            /\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i,
            /\bmot(?:orola)?[- ](\w*)/i,
            /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i
          ],
          [o, [a, Ke], [c, v]],
          [
            /\b(mz60\d|xoom[2 ]{0,2}) build\//i
          ],
          [o, [a, Ke], [c, g]],
          [
            // LG
            /((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i
          ],
          [o, [a, H], [c, g]],
          [
            /(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i,
            /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i,
            /\blg-?([\d\w]+) bui/i
          ],
          [o, [a, H], [c, v]],
          [
            // Lenovo
            /(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i,
            /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i
          ],
          [o, [a, zt], [c, g]],
          [
            // Nokia
            /(nokia) (t[12][01])/i
          ],
          [a, o, [c, g]],
          [
            /(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i,
            /nokia[-_ ]?(([-\w\. ]*))/i
          ],
          [[o, /_/g, " "], [c, v], [a, "Nokia"]],
          [
            // Google
            /(pixel (c|tablet))\b/i
            // Google Pixel C/Tablet
          ],
          [o, [a, $e], [c, g]],
          [
            /droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i
            // Google Pixel
          ],
          [o, [a, $e], [c, v]],
          [
            // Sony
            /droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i
          ],
          [o, [a, De], [c, v]],
          [
            /sony tablet [ps]/i,
            /\b(?:sony)?sgp\w+(?: bui|\))/i
          ],
          [[o, "Xperia Tablet"], [a, De], [c, g]],
          [
            // OnePlus
            / (kb2005|in20[12]5|be20[12][59])\b/i,
            /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i
          ],
          [o, [a, ht], [c, v]],
          [
            // Amazon
            /(alexa)webm/i,
            /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i,
            // Kindle Fire without Silk / Echo Show
            /(kf[a-z]+)( bui|\)).+silk\//i
            // Kindle Fire HD
          ],
          [o, [a, Q], [c, g]],
          [
            /((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i
            // Fire Phone
          ],
          [[o, /(.+)/g, "Fire Phone $1"], [a, Q], [c, v]],
          [
            // BlackBerry
            /(playbook);[-\w\),; ]+(rim)/i
            // BlackBerry PlayBook
          ],
          [o, a, [c, g]],
          [
            /\b((?:bb[a-f]|st[hv])100-\d)/i,
            /\(bb10; (\w+)/i
            // BlackBerry 10
          ],
          [o, [a, Pe], [c, v]],
          [
            // Asus
            /(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i
          ],
          [o, [a, Ye], [c, g]],
          [
            / (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i
          ],
          [o, [a, Ye], [c, v]],
          [
            // HTC
            /(nexus 9)/i
            // HTC Nexus 9
          ],
          [o, [a, "HTC"], [c, g]],
          [
            /(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i,
            // HTC
            // ZTE
            /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i,
            /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i
            // Alcatel/GeeksPhone/Nexian/Panasonic/Sony
          ],
          [a, [o, /_/g, " "], [c, v]],
          [
            // TCL
            /droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i
          ],
          [o, [a, "TCL"], [c, g]],
          [
            // itel
            /(itel) ((\w+))/i
          ],
          [[a, be], o, [c, M, { tablet: ["p10001l", "w7001"], "*": "mobile" }]],
          [
            // Acer
            /droid.+; ([ab][1-7]-?[0178a]\d\d?)/i
          ],
          [o, [a, "Acer"], [c, g]],
          [
            // Meizu
            /droid.+; (m[1-5] note) bui/i,
            /\bmz-([-\w]{2,})/i
          ],
          [o, [a, "Meizu"], [c, v]],
          [
            // Ulefone
            /; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i
          ],
          [o, [a, "Ulefone"], [c, v]],
          [
            // Energizer
            /; (energy ?\w+)(?: bui|\))/i,
            /; energizer ([\w ]+)(?: bui|\))/i
          ],
          [o, [a, "Energizer"], [c, v]],
          [
            // Cat
            /; cat (b35);/i,
            /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i
          ],
          [o, [a, "Cat"], [c, v]],
          [
            // Smartfren
            /((?:new )?andromax[\w- ]+)(?: bui|\))/i
          ],
          [o, [a, "Smartfren"], [c, v]],
          [
            // Nothing
            /droid.+; (a(?:015|06[35]|142p?))/i
          ],
          [o, [a, "Nothing"], [c, v]],
          [
            // Archos
            /; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i,
            /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i
          ],
          [o, [a, "Archos"], [c, g]],
          [
            /archos ([\w ]+)( b|\))/i,
            /; (ac[3-6]\d\w{2,8})( b|\))/i
          ],
          [o, [a, "Archos"], [c, v]],
          [
            // MIXED
            /(imo) (tab \w+)/i,
            // IMO
            /(infinix) (x1101b?)/i
            // Infinix XPad
          ],
          [a, o, [c, g]],
          [
            /(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i,
            // BlackBerry/BenQ/Palm/Sony-Ericsson/Acer/Asus/Dell/Meizu/Motorola/Polytron/Infinix/Tecno/Micromax/Advan
            /; (hmd|imo) ([\w ]+?)(?: bui|\))/i,
            // HMD/IMO
            /(hp) ([\w ]+\w)/i,
            // HP iPAQ
            /(microsoft); (lumia[\w ]+)/i,
            // Microsoft Lumia
            /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i,
            // Lenovo
            /(oppo) ?([\w ]+) bui/i
            // OPPO
          ],
          [a, o, [c, v]],
          [
            /(kobo)\s(ereader|touch)/i,
            // Kobo
            /(hp).+(touchpad(?!.+tablet)|tablet)/i,
            // HP TouchPad
            /(kindle)\/([\w\.]+)/i,
            // Kindle
            /(nook)[\w ]+build\/(\w+)/i,
            // Nook
            /(dell) (strea[kpr\d ]*[\dko])/i,
            // Dell Streak
            /(le[- ]+pan)[- ]+(\w{1,9}) bui/i,
            // Le Pan Tablets
            /(trinity)[- ]*(t\d{3}) bui/i,
            // Trinity Tablets
            /(gigaset)[- ]+(q\w{1,9}) bui/i,
            // Gigaset Tablets
            /(vodafone) ([\w ]+)(?:\)| bui)/i
            // Vodafone
          ],
          [a, o, [c, g]],
          [
            /(surface duo)/i
            // Surface Duo
          ],
          [o, [a, Xe], [c, g]],
          [
            /droid [\d\.]+; (fp\du?)(?: b|\))/i
            // Fairphone
          ],
          [o, [a, "Fairphone"], [c, v]],
          [
            /(u304aa)/i
            // AT&T
          ],
          [o, [a, "AT&T"], [c, v]],
          [
            /\bsie-(\w*)/i
            // Siemens
          ],
          [o, [a, "Siemens"], [c, v]],
          [
            /\b(rct\w+) b/i
            // RCA Tablets
          ],
          [o, [a, "RCA"], [c, g]],
          [
            /\b(venue[\d ]{2,7}) b/i
            // Dell Venue Tablets
          ],
          [o, [a, "Dell"], [c, g]],
          [
            /\b(q(?:mv|ta)\w+) b/i
            // Verizon Tablet
          ],
          [o, [a, "Verizon"], [c, g]],
          [
            /\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i
            // Barnes & Noble Tablet
          ],
          [o, [a, "Barnes & Noble"], [c, g]],
          [
            /\b(tm\d{3}\w+) b/i
          ],
          [o, [a, "NuVision"], [c, g]],
          [
            /\b(k88) b/i
            // ZTE K Series Tablet
          ],
          [o, [a, "ZTE"], [c, g]],
          [
            /\b(nx\d{3}j) b/i
            // ZTE Nubia
          ],
          [o, [a, "ZTE"], [c, v]],
          [
            /\b(gen\d{3}) b.+49h/i
            // Swiss GEN Mobile
          ],
          [o, [a, "Swiss"], [c, v]],
          [
            /\b(zur\d{3}) b/i
            // Swiss ZUR Tablet
          ],
          [o, [a, "Swiss"], [c, g]],
          [
            /\b((zeki)?tb.*\b) b/i
            // Zeki Tablets
          ],
          [o, [a, "Zeki"], [c, g]],
          [
            /\b([yr]\d{2}) b/i,
            /\b(dragon[- ]+touch |dt)(\w{5}) b/i
            // Dragon Touch Tablet
          ],
          [[a, "Dragon Touch"], o, [c, g]],
          [
            /\b(ns-?\w{0,9}) b/i
            // Insignia Tablets
          ],
          [o, [a, "Insignia"], [c, g]],
          [
            /\b((nxa|next)-?\w{0,9}) b/i
            // NextBook Tablets
          ],
          [o, [a, "NextBook"], [c, g]],
          [
            /\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i
            // Voice Xtreme Phones
          ],
          [[a, "Voice"], o, [c, v]],
          [
            /\b(lvtel\-)?(v1[12]) b/i
            // LvTel Phones
          ],
          [[a, "LvTel"], o, [c, v]],
          [
            /\b(ph-1) /i
            // Essential PH-1
          ],
          [o, [a, "Essential"], [c, v]],
          [
            /\b(v(100md|700na|7011|917g).*\b) b/i
            // Envizen Tablets
          ],
          [o, [a, "Envizen"], [c, g]],
          [
            /\b(trio[-\w\. ]+) b/i
            // MachSpeed Tablets
          ],
          [o, [a, "MachSpeed"], [c, g]],
          [
            /\btu_(1491) b/i
            // Rotor Tablets
          ],
          [o, [a, "Rotor"], [c, g]],
          [
            /((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i
            // Nvidia Tablets
          ],
          [o, [a, Ze], [c, g]],
          [
            /(sprint) (\w+)/i
            // Sprint Phones
          ],
          [a, o, [c, v]],
          [
            /(kin\.[onetw]{3})/i
            // Microsoft Kin
          ],
          [[o, /\./g, " "], [a, Xe], [c, v]],
          [
            /droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i
            // Zebra
          ],
          [o, [a, Ne], [c, g]],
          [
            /droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i
          ],
          [o, [a, Ne], [c, v]],
          [
            ///////////////////
            // SMARTTVS
            ///////////////////
            /smart-tv.+(samsung)/i
            // Samsung
          ],
          [a, [c, F]],
          [
            /hbbtv.+maple;(\d+)/i
          ],
          [[o, /^/, "SmartTV"], [a, Te], [c, F]],
          [
            /(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i
            // LG SmartTV
          ],
          [[a, H], [c, F]],
          [
            /(apple) ?tv/i
            // Apple TV
          ],
          [a, [o, se + " TV"], [c, F]],
          [
            /crkey/i
            // Google Chromecast
          ],
          [[o, Fe + "cast"], [a, $e], [c, F]],
          [
            /droid.+aft(\w+)( bui|\))/i
            // Fire TV
          ],
          [o, [a, Q], [c, F]],
          [
            /(shield \w+ tv)/i
            // Nvidia Shield TV
          ],
          [o, [a, Ze], [c, F]],
          [
            /\(dtv[\);].+(aquos)/i,
            /(aquos-tv[\w ]+)\)/i
            // Sharp
          ],
          [o, [a, ft], [c, F]],
          [
            /(bravia[\w ]+)( bui|\))/i
            // Sony
          ],
          [o, [a, De], [c, F]],
          [
            /(mi(tv|box)-?\w+) bui/i
            // Xiaomi
          ],
          [o, [a, Qe], [c, F]],
          [
            /Hbbtv.*(technisat) (.*);/i
            // TechniSAT
          ],
          [a, o, [c, F]],
          [
            /\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i,
            // Roku
            /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i
            // HbbTV devices
          ],
          [[a, q], [o, q], [c, F]],
          [
            // SmartTV from Unidentified Vendors
            /droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i
          ],
          [o, [c, F]],
          [
            /\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i
          ],
          [[c, F]],
          [
            ///////////////////
            // CONSOLES
            ///////////////////
            /(ouya)/i,
            // Ouya
            /(nintendo) ([wids3utch]+)/i
            // Nintendo
          ],
          [a, o, [c, A]],
          [
            /droid.+; (shield)( bui|\))/i
            // Nvidia Portable
          ],
          [o, [a, Ze], [c, A]],
          [
            /(playstation \w+)/i
            // Playstation
          ],
          [o, [a, De], [c, A]],
          [
            /\b(xbox(?: one)?(?!; xbox))[\); ]/i
            // Microsoft Xbox
          ],
          [o, [a, Xe], [c, A]],
          [
            ///////////////////
            // WEARABLES
            ///////////////////
            /\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i
            // Samsung Galaxy Watch
          ],
          [o, [a, Te], [c, I]],
          [
            /((pebble))app/i,
            // Pebble
            /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i
            // Asus ZenWatch / LG Watch / Pixel Watch
          ],
          [a, o, [c, I]],
          [
            /(ow(?:19|20)?we?[1-3]{1,3})/i
            // Oppo Watch
          ],
          [o, [a, Je], [c, I]],
          [
            /(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i
            // Apple Watch
          ],
          [o, [a, se], [c, I]],
          [
            /(opwwe\d{3})/i
            // OnePlus Watch
          ],
          [o, [a, ht], [c, I]],
          [
            /(moto 360)/i
            // Motorola 360
          ],
          [o, [a, Ke], [c, I]],
          [
            /(smartwatch 3)/i
            // Sony SmartWatch
          ],
          [o, [a, De], [c, I]],
          [
            /(g watch r)/i
            // LG G Watch R
          ],
          [o, [a, H], [c, I]],
          [
            /droid.+; (wt63?0{2,3})\)/i
          ],
          [o, [a, Ne], [c, I]],
          [
            ///////////////////
            // XR
            ///////////////////
            /droid.+; (glass) \d/i
            // Google Glass
          ],
          [o, [a, $e], [c, I]],
          [
            /(pico) (4|neo3(?: link|pro)?)/i
            // Pico
          ],
          [a, o, [c, I]],
          [
            /; (quest( \d| pro)?)/i
            // Oculus Quest
          ],
          [o, [a, Ie], [c, I]],
          [
            ///////////////////
            // EMBEDDED
            ///////////////////
            /(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i
            // Tesla
          ],
          [a, [c, me]],
          [
            /(aeobc)\b/i
            // Echo Dot
          ],
          [o, [a, Q], [c, me]],
          [
            /(homepod).+mac os/i
            // Apple HomePod
          ],
          [o, [a, se], [c, me]],
          [
            /windows iot/i
          ],
          [[c, me]],
          [
            ////////////////////
            // MIXED (GENERIC)
            ///////////////////
            /droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i
            // Android Phones from Unidentified Vendors
          ],
          [o, [c, v]],
          [
            /droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i
            // Android Tablets from Unidentified Vendors
          ],
          [o, [c, g]],
          [
            /\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i
            // Unidentifiable Tablet
          ],
          [[c, g]],
          [
            /(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i
            // Unidentifiable Mobile
          ],
          [[c, v]],
          [
            /droid .+?; ([\w\. -]+)( bui|\))/i
            // Generic Android Device
          ],
          [o, [a, "Generic"]]
        ],
        engine: [
          [
            /windows.+ edge\/([\w\.]+)/i
            // EdgeHTML
          ],
          [y, [d, pe + "HTML"]],
          [
            /(arkweb)\/([\w\.]+)/i
            // ArkWeb
          ],
          [d, y],
          [
            /webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i
            // Blink
          ],
          [y, [d, "Blink"]],
          [
            /(presto)\/([\w\.]+)/i,
            // Presto
            /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i,
            // WebKit/Trident/NetFront/NetSurf/Amaya/Lynx/w3m/Goanna/Servo
            /ekioh(flow)\/([\w\.]+)/i,
            // Flow
            /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i,
            // KHTML/Tasman/Links
            /(icab)[\/ ]([23]\.[\d\.]+)/i,
            // iCab
            /\b(libweb)/i
            // LibWeb
          ],
          [d, y],
          [
            /ladybird\//i
          ],
          [[d, "LibWeb"]],
          [
            /rv\:([\w\.]{1,9})\b.+(gecko)/i
            // Gecko
          ],
          [y, d]
        ],
        os: [
          [
            // Windows
            /microsoft (windows) (vista|xp)/i
            // Windows (iTunes)
          ],
          [d, y],
          [
            /(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i
            // Windows Phone
          ],
          [d, [y, M, D]],
          [
            /windows nt 6\.2; (arm)/i,
            // Windows RT
            /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i,
            /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i
          ],
          [[y, M, D], [d, "Windows"]],
          [
            // iOS/macOS
            /[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i,
            // iOS
            /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i,
            /cfnetwork\/.+darwin/i
          ],
          [[y, /_/g, "."], [d, "iOS"]],
          [
            /(mac os x) ?([\w\. ]*)/i,
            /(macintosh|mac_powerpc\b)(?!.+haiku)/i
            // Mac OS
          ],
          [[d, Ge], [y, /_/g, "."]],
          [
            // Mobile OSes
            /droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i
            // Android-x86/HarmonyOS
          ],
          [y, d],
          [
            /(ubuntu) ([\w\.]+) like android/i
            // Ubuntu Touch
          ],
          [[d, /(.+)/, "$1 Touch"], y],
          [
            // Android/Blackberry/WebOS/QNX/Bada/RIM/KaiOS/Maemo/MeeGo/S40/Sailfish OS/OpenHarmony/Tizen
            /(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i
          ],
          [d, y],
          [
            /\(bb(10);/i
            // BlackBerry 10
          ],
          [y, [d, Pe]],
          [
            /(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i
            // Symbian
          ],
          [y, [d, "Symbian"]],
          [
            /mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i
            // Firefox OS
          ],
          [y, [d, Se + " OS"]],
          [
            /web0s;.+rt(tv)/i,
            /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i
            // WebOS
          ],
          [y, [d, "webOS"]],
          [
            /watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i
            // watchOS
          ],
          [y, [d, "watchOS"]],
          [
            // Google Chromecast
            /crkey\/([\d\.]+)/i
            // Google Chromecast
          ],
          [y, [d, Fe + "cast"]],
          [
            /(cros) [\w]+(?:\)| ([\w\.]+)\b)/i
            // Chromium OS
          ],
          [[d, yt], y],
          [
            // Smart TVs
            /panasonic;(viera)/i,
            // Panasonic Viera
            /(netrange)mmh/i,
            // Netrange
            /(nettv)\/(\d+\.[\w\.]+)/i,
            // NetTV
            // Console
            /(nintendo|playstation) ([wids345portablevuch]+)/i,
            // Nintendo/Playstation
            /(xbox); +xbox ([^\);]+)/i,
            // Microsoft Xbox (360, One, X, S, Series X, Series S)
            // Other
            /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i,
            // Joli/Palm
            /(mint)[\/\(\) ]?(\w*)/i,
            // Mint
            /(mageia|vectorlinux)[; ]/i,
            // Mageia/VectorLinux
            /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i,
            // Ubuntu/Debian/SUSE/Gentoo/Arch/Slackware/Fedora/Mandriva/CentOS/PCLinuxOS/RedHat/Zenwalk/Linpus/Raspbian/Plan9/Minix/RISCOS/Contiki/Deepin/Manjaro/elementary/Sabayon/Linspire
            /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i,
            // Hurd/Linux
            /(gnu) ?([\w\.]*)/i,
            // GNU
            /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i,
            // FreeBSD/NetBSD/OpenBSD/PC-BSD/GhostBSD/DragonFly
            /(haiku) (\w+)/i
            // Haiku
          ],
          [d, y],
          [
            /(sunos) ?([\w\.\d]*)/i
            // Solaris
          ],
          [[d, "Solaris"], y],
          [
            /((?:open)?solaris)[-\/ ]?([\w\.]*)/i,
            // Solaris
            /(aix) ((\d)(?=\.|\)| )[\w\.])*/i,
            // AIX
            /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i,
            // BeOS/OS2/AmigaOS/MorphOS/OpenVMS/Fuchsia/HP-UX/SerenityOS
            /(unix) ?([\w\.]*)/i
            // UNIX
          ],
          [d, y]
        ]
      }, R = function(L, C) {
        if (typeof L === f && (C = L, L = i), !(this instanceof R))
          return new R(L, C).getResult();
        var x = typeof t !== m && t.navigator ? t.navigator : i, S = L || (x && x.userAgent ? x.userAgent : n), de = x && x.userAgentData ? x.userAgentData : i, ie = C ? mt(P, C) : P, _ = x && x.userAgent == S;
        return this.getBrowser = function() {
          var w = {};
          return w[d] = i, w[y] = i, u.call(w, S, ie.browser), w[k] = tt(w[y]), _ && x && x.brave && typeof x.brave.isBrave == h && (w[d] = "Brave"), w;
        }, this.getCPU = function() {
          var w = {};
          return w[$] = i, u.call(w, S, ie.cpu), w;
        }, this.getDevice = function() {
          var w = {};
          return w[a] = i, w[o] = i, w[c] = i, u.call(w, S, ie.device), _ && !w[c] && de && de.mobile && (w[c] = v), _ && w[o] == "Macintosh" && x && typeof x.standalone !== m && x.maxTouchPoints && x.maxTouchPoints > 2 && (w[o] = "iPad", w[c] = g), w;
        }, this.getEngine = function() {
          var w = {};
          return w[d] = i, w[y] = i, u.call(w, S, ie.engine), w;
        }, this.getOS = function() {
          var w = {};
          return w[d] = i, w[y] = i, u.call(w, S, ie.os), _ && !w[d] && de && de.platform && de.platform != "Unknown" && (w[d] = de.platform.replace(/chrome os/i, yt).replace(/macos/i, Ge)), w;
        }, this.getResult = function() {
          return {
            ua: this.getUA(),
            browser: this.getBrowser(),
            engine: this.getEngine(),
            os: this.getOS(),
            device: this.getDevice(),
            cpu: this.getCPU()
          };
        }, this.getUA = function() {
          return S;
        }, this.setUA = function(w) {
          return S = typeof w === p && w.length > _e2 ? q(w, _e2) : w, this;
        }, this.setUA(S), this;
      };
      R.VERSION = r, R.BROWSER = ce([d, y, k]), R.CPU = ce([$]), R.DEVICE = ce([o, a, c, A, v, F, g, I, me]), R.ENGINE = R.OS = ce([d, y]), s.exports && (e = s.exports = R), e.UAParser = R;
      var le = typeof t !== m && (t.jQuery || t.Zepto);
      if (le && !le.ua) {
        var pt = new R();
        le.ua = pt.getResult(), le.ua.get = function() {
          return pt.getUA();
        }, le.ua.set = function(L) {
          pt.setUA(L);
          var C = pt.getResult();
          for (var x in C)
            le.ua[x] = C[x];
        };
      }
    })(typeof window == "object" ? window : qr);
  })(rt, rt.exports)), rt.exports;
}
var jr = Vr();
const Yr = /* @__PURE__ */ Hr(jr), Xr = new Yr(), gi = Xr.getResult(), Zr = (_a = gi.engine.name) == null ? void 0 : _a.toLowerCase(), Es = Number((_b2 = gi.engine.version) == null ? void 0 : _b2.split(".")[0]), Yt = {
  "0x0001": "Escape",
  "0x0002": "Digit1",
  "0x0003": "Digit2",
  "0x0004": "Digit3",
  "0x0005": "Digit4",
  "0x0006": "Digit5",
  "0x0007": "Digit6",
  "0x0008": "Digit7",
  "0x0009": "Digit8",
  "0x000A": "Digit9",
  "0x000B": "Digit0",
  "0x000C": "Minus",
  "0x000D": "Equal",
  "0x000E": "Backspace",
  "0x000F": "Tab",
  "0x0010": "KeyQ",
  "0x0011": "KeyW",
  "0x0012": "KeyE",
  "0x0013": "KeyR",
  "0x0014": "KeyT",
  "0x0015": "KeyY",
  "0x0016": "KeyU",
  "0x0017": "KeyI",
  "0x0018": "KeyO",
  "0x0019": "KeyP",
  "0x001A": "BracketLeft",
  "0x001B": "BracketRight",
  "0x001C": "Enter",
  "0x001D": "ControlLeft",
  "0x001E": "KeyA",
  "0x001F": "KeyS",
  "0x0020": "KeyD",
  "0x0021": "KeyF",
  "0x0022": "KeyG",
  "0x0023": "KeyH",
  "0x0024": "KeyJ",
  "0x0025": "KeyK",
  "0x0026": "KeyL",
  "0x0027": "Semicolon",
  "0x0028": "Quote",
  "0x0029": "Backquote",
  "0x002A": "ShiftLeft",
  "0x002B": "Backslash",
  "0x002C": "KeyZ",
  "0x002D": "KeyX",
  "0x002E": "KeyC",
  "0x002F": "KeyV",
  "0x0030": "KeyB",
  "0x0031": "KeyN",
  "0x0032": "KeyM",
  "0x0033": "Comma",
  "0x0034": "Period",
  "0x0035": "Slash",
  "0x0036": "ShiftRight",
  "0x0037": "NumpadMultiply",
  "0x0038": "AltLeft",
  "0x0039": "Space",
  "0x003A": "CapsLock",
  "0x003B": "F1",
  "0x003C": "F2",
  "0x003D": "F3",
  "0x003E": "F4",
  "0x003F": "F5",
  "0x0040": "F6",
  "0x0041": "F7",
  "0x0042": "F8",
  "0x0043": "F9",
  "0x0044": "F10",
  "0x0045": "Pause",
  "0x0046": "ScrollLock",
  "0x0047": "Numpad7",
  "0x0048": "Numpad8",
  "0x0049": "Numpad9",
  "0x004A": "NumpadSubtract",
  "0x004B": "Numpad4",
  "0x004C": "Numpad5",
  "0x004D": "Numpad6",
  "0x004E": "NumpadAdd",
  "0x004F": "Numpad1",
  "0x0050": "Numpad2",
  "0x0051": "Numpad3",
  "0x0052": "Numpad0",
  "0x0053": "NumpadDecimal",
  "0x0056": "IntlBackslash",
  "0x0057": "F11",
  "0x0058": "F12",
  "0x0059": "NumpadEqual",
  "0x0064": "F13",
  "0x0065": "F14",
  "0x0066": "F15",
  "0x0067": "F16",
  "0x0068": "F17",
  "0x0069": "F18",
  "0x006A": "F19",
  "0x006B": "F20",
  "0x006C": "F21",
  "0x006D": "F22",
  "0x006E": "F23",
  "0x0070": "KanaMode",
  "0x0071": "Lang2",
  "0x0072": "Lang1",
  "0x0073": "IntlRo",
  "0x0076": "F24",
  "0x0079": "Convert",
  "0x007B": "NonConvert",
  "0x007D": "IntlYen",
  "0x007E": "NumpadComma",
  "0xE010": "MediaTrackPrevious",
  "0xE019": "MediaTrackNext",
  "0xE01C": "NumpadEnter",
  "0xE01D": "ControlRight",
  "0xE021": "LaunchApp2",
  "0xE022": "MediaPlayPause",
  "0xE024": "MediaStop",
  "0xE032": "BrowserHome",
  "0xE035": "NumpadDivide",
  "0xE037": "PrintScreen",
  "0xE038": "AltRight",
  "0xE045": "NumLock",
  "0xE046": "Pause",
  "0xE047": "Home",
  "0xE048": "ArrowUp",
  "0xE049": "PageUp",
  "0xE04B": "ArrowLeft",
  "0xE04D": "ArrowRight",
  "0xE04F": "End",
  "0xE050": "ArrowDown",
  "0xE051": "PageDown",
  "0xE052": "Insert",
  "0xE053": "Delete",
  "0xE05D": "ContextMenu",
  "0xE05E": "Power",
  "0xE065": "BrowserSearch",
  "0xE066": "BrowserFavorites",
  "0xE067": "BrowserRefresh",
  "0xE068": "BrowserStop",
  "0xE069": "BrowserForward",
  "0xE06A": "BrowserBack",
  "0xE06B": "LaunchApp1",
  "0xE06C": "LaunchMail",
  "0xE06D": "MediaSelect"
}, Ss = {
  "0x0077": "Lang4",
  "0x0078": "Lang3",
  "0xE008": "Undo",
  "0xE00A": "Paste",
  "0xE017": "Cut",
  "0xE018": "Copy",
  "0xE020": "AudioVolumeMute",
  "0xE02C": "Eject",
  "0xE02E": "AudioVolumeDown",
  "0xE030": "AudioVolumeUp",
  "0xE03B": "Help",
  "0xE05B": "MetaLeft",
  "0xE05C": "MetaRight",
  "0xE05F": "Sleep",
  "0xE063": "WakeUp"
}, Jr = {
  "0x0054": "PrintScreen",
  "0xE020": "VolumeMute",
  // The documentation says it's 'AudioVolumeMute', but the actual test shows that it's 'VolumeMute'.
  "0xE02E": "VolumeDown",
  "0xE030": "VolumeUp",
  "0xE05B": Es > 117 ? "MetaLeft" : "OSLeft",
  "0xE05C": Es > 117 ? "MetaRight" : "OSRight"
}, Qr = {
  blink: Xt({ ...Yt, ...Ss }),
  gecko: Xt({ ...Yt, ...Jr }),
  webkit: Xt({ ...Yt, ...Ss })
};
function Xt(s) {
  const e = {};
  for (const [t, i] of Object.entries(s))
    e[i] = t;
  return e;
}
const Gr = function(s) {
  const e = Qr[Zr];
  return parseInt(e[s], 16);
};
function Mi() {
  return {
    shift: false,
    ctrl: false,
    alt: false,
    meta: false,
    hyper: false,
    capsLock: false,
    numLock: false,
    scrollLock: false
  };
}
function bt(s) {
  const e = Mi();
  return e.shift = s.shiftKey, e.ctrl = s.ctrlKey, e.alt = s.altKey, e.meta = s.metaKey, typeof s.getModifierState == "function" && (e.hyper = s.getModifierState("OS") || s.getModifierState("Super") || s.getModifierState("Hyper") || s.getModifierState("Win"), e.capsLock = s.getModifierState("CapsLock"), e.numLock = s.getModifierState("NumLock"), e.scrollLock = s.getModifierState("ScrollLock")), e;
}
const _b = class _b {
  constructor() {
    __publicField(this, "onKeyDown", null);
    __publicField(this, "onKeyUp", null);
    // Guacamole.Keyboard.pressed: the state of every key, indexed by keysym.
    __publicField(this, "pressed", {});
    // Guacamole.Keyboard.modifiers: the modifier state as last reconciled.
    __publicField(this, "modifiers", Mi());
    __publicField(this, "implicitlyPressed", {});
    __publicField(this, "lastKeydownResult", {});
    __publicField(this, "recentKeysym", {});
    __publicField(this, "lastToggleKeydownState", {});
    __publicField(this, "eventLog", []);
    __publicField(this, "keyRepeatTimeout", null);
    __publicField(this, "keyRepeatInterval", null);
    __publicField(this, "quirks", {
      keyupUnreliable: false,
      altIsTypableOnly: false,
      lockKeyIsModifierToggle: false
    });
    const e = typeof navigator < "u" && typeof navigator.platform == "string" ? navigator.platform : "";
    e !== "" && (e.match(/ipad|iphone|ipod/i) ? this.quirks.keyupUnreliable = true : e.match(/^mac/i) && (this.quirks.altIsTypableOnly = true, this.quirks.lockKeyIsModifierToggle = true));
  }
  static getKeysym(e, t) {
    return e ? e[t] ?? e[0] : null;
  }
  static isPrintable(e) {
    return e >= 0 && e <= 255 || (e & 4294901760) === 16777216;
  }
  static isControlCharacter(e) {
    return e <= 31 || e >= 127 && e <= 159;
  }
  static keysymFromCharcode(e) {
    return _b.isControlCharacter(e) ? 65280 | e : e >= 0 && e <= 255 ? e : e >= 256 && e <= 1114111 ? 16777216 | e : null;
  }
  static keysymFromKeycode(e, t) {
    return _b.getKeysym(_b.keycodeKeysyms[e], t);
  }
  static keysymFromKeyIdentifier(e, t, i) {
    if (e === void 0 || e === "")
      return null;
    let r;
    const n = e.indexOf("U+");
    if (n >= 0) {
      const h = e.substring(n + 2);
      r = String.fromCharCode(parseInt(h, 16));
    } else if (e.length === 1 && t !== 3)
      r = e;
    else
      return _b.getKeysym(_b.keyidentifierKeysym[e], t);
    i === true ? r = r.toUpperCase() : i === false && (r = r.toLowerCase());
    const l = r.charCodeAt(0);
    return _b.keysymFromCharcode(l);
  }
  static keyIdentifierSane(e, t) {
    if (t === void 0 || t === "")
      return false;
    const i = t.indexOf("U+");
    if (i === -1)
      return true;
    const r = parseInt(t.substring(i + 2), 16);
    return e !== r || e >= 65 && e <= 90 || e >= 48 && e <= 57;
  }
  static isCapsLockKey(e) {
    return _b.toggleModifierKeysymsByType.capsLock.indexOf(e) !== -1;
  }
  static isNumLockKey(e) {
    return _b.toggleModifierKeysymsByType.numLock.indexOf(e) !== -1;
  }
  static isScrollLockKey(e) {
    return _b.toggleModifierKeysymsByType.scrollLock.indexOf(e) !== -1;
  }
  static isLockKey(e) {
    return _b.isCapsLockKey(e) || _b.isNumLockKey(e) || _b.isScrollLockKey(e);
  }
  static isMetaKey(e) {
    return _b.modifierKeysymsByType.meta.indexOf(e) !== -1;
  }
  static isModifierKey(e) {
    return _b.modifierKeysyms[e] === true;
  }
  static getEventLocation(e) {
    return "location" in e ? e.location : 0;
  }
  // ---- Event construction (KeydownEvent / KeypressEvent / KeyupEvent) ------------------------
  makeKeydown(e) {
    const t = {
      type: "keydown",
      keyCode: e.which !== 0 ? e.which : e.keyCode,
      keyIdentifier: e.keyIdentifier,
      key: e.key,
      location: _b.getEventLocation(e),
      modifiers: bt(e),
      keysym: null,
      reliable: false,
      keyupReliable: !this.quirks.keyupUnreliable,
      defaultPrevented: false
    };
    t.keysym = _b.keysymFromKeyIdentifier(t.key, t.location) ?? _b.keysymFromKeycode(t.keyCode, t.location), t.keysym !== null && !_b.isPrintable(t.keysym) && (t.reliable = true), t.keysym === null && _b.keyIdentifierSane(t.keyCode, t.keyIdentifier) && (t.keysym = _b.keysymFromKeyIdentifier(t.keyIdentifier, t.location, t.modifiers.shift)), (t.modifiers.meta && t.keysym !== null && !_b.isModifierKey(t.keysym) || t.keysym !== null && _b.isLockKey(t.keysym) && this.quirks.lockKeyIsModifierToggle) && (t.keyupReliable = false);
    const i = !t.modifiers.ctrl && !this.quirks.altIsTypableOnly;
    return this.quirks.altIsTypableOnly && (t.keysym === 65513 || t.keysym === 65514) && (t.keysym = 65027), (!t.modifiers.alt && t.modifiers.ctrl || i && t.modifiers.alt || t.modifiers.meta || t.modifiers.hyper) && (t.reliable = true), this.recentKeysym[t.keyCode] = t.keysym, t;
  }
  makeKeypress(e) {
    const t = e.which !== 0 ? e.which : e.keyCode;
    return {
      type: "keypress",
      keyCode: t,
      keyIdentifier: e.keyIdentifier,
      key: e.key,
      location: _b.getEventLocation(e),
      modifiers: bt(e),
      keysym: _b.keysymFromCharcode(t),
      reliable: true,
      keyupReliable: !this.quirks.keyupUnreliable,
      defaultPrevented: false
    };
  }
  makeKeyup(e) {
    const t = {
      type: "keyup",
      keyCode: e.which !== 0 ? e.which : e.keyCode,
      keyIdentifier: e.keyIdentifier,
      key: e.key,
      location: _b.getEventLocation(e),
      modifiers: bt(e),
      keysym: null,
      reliable: true,
      keyupReliable: !this.quirks.keyupUnreliable,
      defaultPrevented: false
    };
    return t.keysym = _b.keysymFromKeycode(t.keyCode, t.location) ?? _b.keysymFromKeyIdentifier(t.key, t.location), (t.keysym === null || !this.pressed[t.keysym]) && (t.keysym = this.recentKeysym[t.keyCode] ?? t.keysym), t;
  }
  // ---- Press / release -----------------------------------------------------------------------
  press(e) {
    if (e === null)
      return false;
    if (!this.pressed[e] && (this.pressed[e] = true, this.onKeyDown)) {
      const t = this.onKeyDown(e);
      return _b.isCapsLockKey(e) ? this.modifiers.capsLock = !this.modifiers.capsLock : _b.isNumLockKey(e) ? this.modifiers.numLock = !this.modifiers.numLock : _b.isScrollLockKey(e) && (this.modifiers.scrollLock = !this.modifiers.scrollLock), this.lastKeydownResult[e] = t, this.keyRepeatTimeout !== null && clearTimeout(this.keyRepeatTimeout), this.keyRepeatInterval !== null && clearInterval(this.keyRepeatInterval), _b.noRepeat[e] || (this.keyRepeatTimeout = setTimeout(() => {
        this.keyRepeatInterval = setInterval(() => {
          this.onKeyUp && this.onKeyUp(e), this.onKeyDown && this.onKeyDown(e);
        }, 50);
      }, 500)), t;
    }
    return this.lastKeydownResult[e] || false;
  }
  release(e) {
    e !== null && this.pressed[e] && (delete this.pressed[e], delete this.implicitlyPressed[e], this.keyRepeatTimeout !== null && clearTimeout(this.keyRepeatTimeout), this.keyRepeatInterval !== null && clearInterval(this.keyRepeatInterval), this.onKeyUp && this.onKeyUp(e));
  }
  type(e) {
    for (let t = 0; t < e.length; t++) {
      const i = e.codePointAt(t) ?? e.charCodeAt(t);
      e.charCodeAt(t) !== i && t++;
      const r = _b.keysymFromCharcode(i);
      this.press(r), this.release(r);
    }
  }
  reset() {
    for (const e in this.pressed)
      this.release(parseInt(e));
    this.eventLog = [];
  }
  // ---- Modifier reconciliation ---------------------------------------------------------------
  updateModifierState(e, t, i) {
    const r = i.modifiers[e], n = this.modifiers[e];
    if (!(i.keysym !== null && t.indexOf(i.keysym) !== -1)) {
      if (n && r === false)
        for (const l of t)
          this.release(l);
      else if (!n && r) {
        for (const h of t)
          if (this.pressed[h])
            return;
        const l = t[0];
        i.keysym !== null && (this.implicitlyPressed[l] = true), this.press(l);
      }
    }
  }
  updateToggleModifierState(e, t, i) {
    const r = i.modifiers[e];
    if (r !== void 0) {
      if (i.keysym === t[0] && i.type === "keydown") {
        this.lastToggleKeydownState[e] = r;
        return;
      }
      if (!(i.keysym === t[0] && i.type === "keyup" && this.lastToggleKeydownState[e] === r) && r !== this.modifiers[e]) {
        const n = t[0];
        this.press(n), this.release(n);
      }
    }
  }
  syncToggleModifierStates(e) {
    for (const t of ["capsLock", "numLock", "scrollLock"])
      this.updateToggleModifierState(t, _b.toggleModifierKeysymsByType[t], {
        modifiers: e,
        keysym: null
      });
  }
  syncModifierStates(e) {
    this.updateModifierState("alt", _b.modifierKeysymsByType.alt, e), this.updateModifierState("shift", _b.modifierKeysymsByType.shift, e), this.updateModifierState("ctrl", _b.modifierKeysymsByType.ctrl, e), this.updateModifierState("meta", _b.modifierKeysymsByType.meta, e), this.updateModifierState("hyper", _b.modifierKeysymsByType.hyper, e), this.modifiers.shift = e.modifiers.shift, this.modifiers.ctrl = e.modifiers.ctrl, this.modifiers.alt = e.modifiers.alt, this.modifiers.meta = e.modifiers.meta, this.modifiers.hyper = e.modifiers.hyper, this.updateToggleModifierState("capsLock", _b.toggleModifierKeysymsByType.capsLock, e), this.updateToggleModifierState("numLock", _b.toggleModifierKeysymsByType.numLock, e), this.updateToggleModifierState("scrollLock", _b.toggleModifierKeysymsByType.scrollLock, e);
  }
  isStateImplicit() {
    for (const e in this.pressed)
      if (!this.implicitlyPressed[e])
        return false;
    return true;
  }
  releaseSimulatedAltgr(e) {
    !this.modifiers.ctrl || !this.modifiers.alt || e >= 65 && e <= 90 || e >= 97 && e <= 122 || (e <= 255 || (e & 4278190080) === 16777216) && (this.release(65507), this.release(65508), this.release(65513), this.release(65514));
  }
  // ---- Event log interpretation --------------------------------------------------------------
  interpretEvents() {
    let e = this.interpretEvent();
    if (!e)
      return false;
    let t;
    do
      t = e, e = this.interpretEvent();
    while (e !== null);
    return this.isStateImplicit() && this.reset(), t.defaultPrevented;
  }
  interpretEvent() {
    const e = this.eventLog[0];
    if (e === void 0)
      return null;
    if (e.type === "keydown") {
      let t = null, i = [];
      if (e.keysym !== null && _b.isMetaKey(e.keysym)) {
        if (this.eventLog.length === 1)
          return null;
        if (this.eventLog[1].keysym !== e.keysym) {
          if (!this.eventLog[1].modifiers.meta)
            return this.eventLog.shift() ?? null;
        } else if (this.eventLog[1].type === "keydown")
          return this.eventLog.shift() ?? null;
      }
      if (e.keysym === 65507 && !e.modifiers.ctrl)
        return this.eventLog.shift() ?? null;
      if (e.reliable ? (t = e.keysym, i = this.eventLog.splice(0, 1)) : this.eventLog.length > 1 && this.eventLog[1].type === "keypress" ? (t = this.eventLog[1].keysym, i = this.eventLog.splice(0, 2)) : this.eventLog.length > 1 && (t = e.keysym, i = this.eventLog.splice(0, 1)), i.length > 0) {
        if (this.syncModifierStates(e), t !== null) {
          this.releaseSimulatedAltgr(t);
          const r = !this.press(t);
          this.recentKeysym[e.keyCode] = t, e.keyupReliable || this.release(t);
          for (const n of i)
            n.defaultPrevented = r;
        }
        return e;
      }
    } else if (e.type === "keyup" && !this.quirks.keyupUnreliable) {
      const t = e.keysym;
      if (t !== null)
        this.release(t), delete this.recentKeysym[e.keyCode], e.defaultPrevented = true;
      else
        return this.reset(), e;
      return this.syncModifierStates(e), this.eventLog.shift() ?? null;
    } else
      return this.eventLog.shift() ?? null;
    return null;
  }
  // ---- Public entry points (replacing Keyboard.js listenTo) ----------------------------------
  // Returns true if the default action should be prevented.
  handleKeyDown(e) {
    const t = this.makeKeydown(e);
    return e.isComposing || t.keyCode === 229 ? false : (this.eventLog.push(t), this.interpretEvents());
  }
  handleKeyPress(e) {
    return this.eventLog.push(this.makeKeypress(e)), this.interpretEvents();
  }
  handleKeyUp(e) {
    return this.eventLog.push(this.makeKeyup(e)), this.interpretEvents();
  }
  updateModifiersFromMouse(e) {
    if (!this.onKeyDown && !this.onKeyUp)
      return;
    const t = bt(e);
    this.syncToggleModifierStates(t);
    const i = this.eventLog.length > 0 && this.eventLog[0].type === "keydown" && this.eventLog[0].keysym !== null && _b.isMetaKey(this.eventLog[0].keysym);
    t.meta && i && (this.eventLog.push({
      type: "mouse",
      keyCode: 0,
      keyIdentifier: void 0,
      key: void 0,
      location: 0,
      modifiers: t,
      keysym: null,
      reliable: false,
      keyupReliable: true,
      defaultPrevented: false
    }), this.interpretEvents());
  }
};
// ---- Keysym derivation (Keyboard.js free functions) ---------------------------------------
__publicField(_b, "keycodeKeysyms", {
  8: [65288],
  9: [65289],
  12: [65291, 65291, 65291, 65461],
  13: [65293],
  16: [65505, 65505, 65506],
  17: [65507, 65507, 65508],
  18: [65513, 65513, 65514],
  19: [65299],
  20: [65509],
  27: [65307],
  32: [32],
  33: [65365, 65365, 65365, 65465],
  34: [65366, 65366, 65366, 65459],
  35: [65367, 65367, 65367, 65457],
  36: [65360, 65360, 65360, 65463],
  37: [65361, 65361, 65361, 65460],
  38: [65362, 65362, 65362, 65464],
  39: [65363, 65363, 65363, 65462],
  40: [65364, 65364, 65364, 65458],
  45: [65379, 65379, 65379, 65456],
  46: [65535, 65535, 65535, 65454],
  91: [65511],
  92: [65512],
  93: [65383],
  96: [65456],
  97: [65457],
  98: [65458],
  99: [65459],
  100: [65460],
  101: [65461],
  102: [65462],
  103: [65463],
  104: [65464],
  105: [65465],
  106: [65450],
  107: [65451],
  109: [65453],
  110: [65454],
  111: [65455],
  112: [65470],
  113: [65471],
  114: [65472],
  115: [65473],
  116: [65474],
  117: [65475],
  118: [65476],
  119: [65477],
  120: [65478],
  121: [65479],
  122: [65480],
  123: [65481],
  144: [65407],
  145: [65300],
  225: [65027]
});
__publicField(_b, "keyidentifierKeysym", {
  Again: [65382],
  AllCandidates: [65341],
  Alphanumeric: [65328],
  Alt: [65513, 65513, 65514],
  Attn: [64782],
  AltGraph: [65027],
  ArrowDown: [65364],
  ArrowLeft: [65361],
  ArrowRight: [65363],
  ArrowUp: [65362],
  Backspace: [65288],
  CapsLock: [65509],
  Cancel: [65385],
  Clear: [65291],
  Convert: [65315],
  Copy: [64789],
  Crsel: [64796],
  CrSel: [64796],
  CodeInput: [65335],
  Compose: [65312],
  Control: [65507, 65507, 65508],
  ContextMenu: [65383],
  Delete: [65535],
  Down: [65364],
  End: [65367],
  Enter: [65293],
  EraseEof: [64774],
  Escape: [65307],
  Execute: [65378],
  Exsel: [64797],
  ExSel: [64797],
  F1: [65470],
  F2: [65471],
  F3: [65472],
  F4: [65473],
  F5: [65474],
  F6: [65475],
  F7: [65476],
  F8: [65477],
  F9: [65478],
  F10: [65479],
  F11: [65480],
  F12: [65481],
  F13: [65482],
  F14: [65483],
  F15: [65484],
  F16: [65485],
  F17: [65486],
  F18: [65487],
  F19: [65488],
  F20: [65489],
  F21: [65490],
  F22: [65491],
  F23: [65492],
  F24: [65493],
  Find: [65384],
  GroupFirst: [65036],
  GroupLast: [65038],
  GroupNext: [65032],
  GroupPrevious: [65034],
  FullWidth: [null],
  HalfWidth: [null],
  HangulMode: [65329],
  Hankaku: [65321],
  HanjaMode: [65332],
  Help: [65386],
  Hiragana: [65317],
  HiraganaKatakana: [65319],
  Home: [65360],
  Hyper: [65517, 65517, 65518],
  Insert: [65379],
  JapaneseHiragana: [65317],
  JapaneseKatakana: [65318],
  JapaneseRomaji: [65316],
  JunjaMode: [65336],
  KanaMode: [65325],
  KanjiMode: [65313],
  Katakana: [65318],
  Left: [65361],
  Meta: [65511, 65511, 65512],
  ModeChange: [65406],
  NonConvert: [65314],
  NumLock: [65407],
  PageDown: [65366],
  PageUp: [65365],
  Pause: [65299],
  Play: [64790],
  PreviousCandidate: [65342],
  PrintScreen: [65377],
  Redo: [65382],
  Right: [65363],
  Romaji: [65316],
  RomanCharacters: [null],
  Scroll: [65300],
  Select: [65376],
  Separator: [65452],
  Shift: [65505, 65505, 65506],
  SingleCandidate: [65340],
  Super: [65515, 65515, 65516],
  Tab: [65289],
  UIKeyInputDownArrow: [65364],
  UIKeyInputEscape: [65307],
  UIKeyInputLeftArrow: [65361],
  UIKeyInputRightArrow: [65363],
  UIKeyInputUpArrow: [65362],
  Up: [65362],
  Undo: [65381],
  Win: [65511, 65511, 65512],
  Zenkaku: [65320],
  ZenkakuHankaku: [65322]
});
__publicField(_b, "modifierKeysymsByType", {
  shift: [65505, 65506],
  ctrl: [65507, 65508],
  alt: [65513, 65514, 65027],
  meta: [65511, 65512],
  hyper: [65515, 65516]
});
__publicField(_b, "modifierKeysyms", (() => {
  const e = {};
  for (const t in _b.modifierKeysymsByType)
    for (const i of _b.modifierKeysymsByType[t])
      e[i] = true;
  return e;
})());
__publicField(_b, "toggleModifierKeysymsByType", {
  capsLock: [65509],
  numLock: [65407],
  scrollLock: [65300]
});
__publicField(_b, "noRepeat", {
  65027: true,
  65505: true,
  65506: true,
  65507: true,
  65508: true,
  65509: true,
  65511: true,
  65512: true,
  65513: true,
  65514: true,
  65515: true,
  65516: true
});
let b = _b;
const Zt = 1, wt = 2, eo = 1, to = 2, so = 4, io = 8, Jt = 65505, Ts = 65506, Ds = 65507, Rs = 65508, As = 65513, Os = 65514, Qt = 65027, xi = 65509, Li = 65407, Ci = 65300, ro = 65325;
function oo(s) {
  return s.extended === true ? 57344 | s.scancode : s.scancode;
}
const no = [
  { keysym: 32, scancode: 57 },
  { keysym: 65289, scancode: 15 },
  { keysym: 65288, scancode: 14 },
  { keysym: 65293, scancode: 28 },
  { keysym: 65307, scancode: 1 },
  { keysym: 65379, scancode: 82, extended: true },
  { keysym: 65535, scancode: 83, extended: true },
  { keysym: 65360, scancode: 71, extended: true },
  { keysym: 65367, scancode: 79, extended: true },
  { keysym: 65361, scancode: 75, extended: true },
  { keysym: 65362, scancode: 72, extended: true },
  { keysym: 65363, scancode: 77, extended: true },
  { keysym: 65364, scancode: 80, extended: true },
  { keysym: 65365, scancode: 73, extended: true },
  { keysym: 65366, scancode: 81, extended: true },
  { keysym: 65377, scancode: 55, extended: true },
  { keysym: 65407, scancode: 69 },
  { keysym: 65300, scancode: 70 },
  { keysym: 65509, scancode: 58 },
  { keysym: 65456, scancode: 82, clearMod: 1, setLocks: 2 },
  { keysym: 65457, scancode: 79, clearMod: 1, setLocks: 2 },
  { keysym: 65458, scancode: 80, clearMod: 1, setLocks: 2 },
  { keysym: 65459, scancode: 81, clearMod: 1, setLocks: 2 },
  { keysym: 65460, scancode: 75, clearMod: 1, setLocks: 2 },
  { keysym: 65461, scancode: 76, clearMod: 1, setLocks: 2 },
  { keysym: 65462, scancode: 77, clearMod: 1, setLocks: 2 },
  { keysym: 65463, scancode: 71, clearMod: 1, setLocks: 2 },
  { keysym: 65464, scancode: 72, clearMod: 1, setLocks: 2 },
  { keysym: 65465, scancode: 73, clearMod: 1, setLocks: 2 },
  { keysym: 65450, scancode: 55 },
  { keysym: 65451, scancode: 78 },
  { keysym: 65453, scancode: 74 },
  { keysym: 65454, scancode: 83 },
  { keysym: 65455, scancode: 53, extended: true },
  { keysym: 65470, scancode: 59 },
  { keysym: 65471, scancode: 60 },
  { keysym: 65472, scancode: 61 },
  { keysym: 65473, scancode: 62 },
  { keysym: 65474, scancode: 63 },
  { keysym: 65475, scancode: 64 },
  { keysym: 65476, scancode: 65 },
  { keysym: 65477, scancode: 66 },
  { keysym: 65478, scancode: 67 },
  { keysym: 65479, scancode: 68 },
  { keysym: 65480, scancode: 87 },
  { keysym: 65481, scancode: 88 },
  { keysym: 65505, scancode: 42 },
  { keysym: 65506, scancode: 54 },
  { keysym: 65507, scancode: 29 },
  { keysym: 65508, scancode: 29, extended: true },
  { keysym: 65513, scancode: 56 },
  { keysym: 65514, scancode: 56, extended: true },
  { keysym: 65511, scancode: 91, extended: true },
  { keysym: 65512, scancode: 92, extended: true },
  { keysym: 65515, scancode: 91, extended: true },
  { keysym: 65516, scancode: 92, extended: true },
  { keysym: 65383, scancode: 93, extended: true },
  { keysym: 65027, scancode: 56, extended: true },
  { keysym: 178, scancode: 41, clearMod: 3, clearLocks: 4 },
  { keysym: 38, scancode: 2, clearMod: 3, clearLocks: 4 },
  { keysym: 233, scancode: 3, clearMod: 3, clearLocks: 4 },
  { keysym: 34, scancode: 4, clearMod: 3, clearLocks: 4 },
  { keysym: 39, scancode: 5, clearMod: 3, clearLocks: 4 },
  { keysym: 40, scancode: 6, clearMod: 3, clearLocks: 4 },
  { keysym: 45, scancode: 7, clearMod: 3, clearLocks: 4 },
  { keysym: 232, scancode: 8, clearMod: 3, clearLocks: 4 },
  { keysym: 95, scancode: 9, clearMod: 3, clearLocks: 4 },
  { keysym: 231, scancode: 10, clearMod: 3, clearLocks: 4 },
  { keysym: 224, scancode: 11, clearMod: 3, clearLocks: 4 },
  { keysym: 41, scancode: 12, clearMod: 3, clearLocks: 4 },
  { keysym: 61, scancode: 13, clearMod: 3, clearLocks: 4 },
  { keysym: 97, scancode: 16, clearMod: 3, clearLocks: 4 },
  { keysym: 122, scancode: 17, clearMod: 3, clearLocks: 4 },
  { keysym: 101, scancode: 18, clearMod: 3, clearLocks: 4 },
  { keysym: 114, scancode: 19, clearMod: 3, clearLocks: 4 },
  { keysym: 116, scancode: 20, clearMod: 3, clearLocks: 4 },
  { keysym: 121, scancode: 21, clearMod: 3, clearLocks: 4 },
  { keysym: 117, scancode: 22, clearMod: 3, clearLocks: 4 },
  { keysym: 105, scancode: 23, clearMod: 3, clearLocks: 4 },
  { keysym: 111, scancode: 24, clearMod: 3, clearLocks: 4 },
  { keysym: 112, scancode: 25, clearMod: 3, clearLocks: 4 },
  { keysym: 36, scancode: 27, clearMod: 3, clearLocks: 4 },
  { keysym: 113, scancode: 30, clearMod: 3, clearLocks: 4 },
  { keysym: 115, scancode: 31, clearMod: 3, clearLocks: 4 },
  { keysym: 100, scancode: 32, clearMod: 3, clearLocks: 4 },
  { keysym: 102, scancode: 33, clearMod: 3, clearLocks: 4 },
  { keysym: 103, scancode: 34, clearMod: 3, clearLocks: 4 },
  { keysym: 104, scancode: 35, clearMod: 3, clearLocks: 4 },
  { keysym: 106, scancode: 36, clearMod: 3, clearLocks: 4 },
  { keysym: 107, scancode: 37, clearMod: 3, clearLocks: 4 },
  { keysym: 108, scancode: 38, clearMod: 3, clearLocks: 4 },
  { keysym: 109, scancode: 39, clearMod: 3, clearLocks: 4 },
  { keysym: 249, scancode: 40, clearMod: 3, clearLocks: 4 },
  { keysym: 42, scancode: 43, clearMod: 3, clearLocks: 4 },
  { keysym: 60, scancode: 86, clearMod: 3, clearLocks: 4 },
  { keysym: 119, scancode: 44, clearMod: 3, clearLocks: 4 },
  { keysym: 120, scancode: 45, clearMod: 3, clearLocks: 4 },
  { keysym: 99, scancode: 46, clearMod: 3, clearLocks: 4 },
  { keysym: 118, scancode: 47, clearMod: 3, clearLocks: 4 },
  { keysym: 98, scancode: 48, clearMod: 3, clearLocks: 4 },
  { keysym: 110, scancode: 49, clearMod: 3, clearLocks: 4 },
  { keysym: 44, scancode: 50, clearMod: 3, clearLocks: 4 },
  { keysym: 59, scancode: 51, clearMod: 3, clearLocks: 4 },
  { keysym: 58, scancode: 52, clearMod: 3, clearLocks: 4 },
  { keysym: 33, scancode: 53, clearMod: 3, clearLocks: 4 },
  { keysym: 49, scancode: 2, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 50, scancode: 3, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 51, scancode: 4, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 52, scancode: 5, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 53, scancode: 6, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 54, scancode: 7, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 55, scancode: 8, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 56, scancode: 9, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 57, scancode: 10, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 48, scancode: 11, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 176, scancode: 12, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 43, scancode: 13, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 65, scancode: 16, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 90, scancode: 17, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 69, scancode: 18, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 82, scancode: 19, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 84, scancode: 20, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 89, scancode: 21, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 85, scancode: 22, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 73, scancode: 23, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 79, scancode: 24, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 80, scancode: 25, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 163, scancode: 27, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 81, scancode: 30, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 83, scancode: 31, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 68, scancode: 32, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 70, scancode: 33, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 71, scancode: 34, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 72, scancode: 35, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 74, scancode: 36, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 75, scancode: 37, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 76, scancode: 38, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 77, scancode: 39, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 37, scancode: 40, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 181, scancode: 43, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 62, scancode: 86, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 87, scancode: 44, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 88, scancode: 45, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 67, scancode: 46, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 86, scancode: 47, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 66, scancode: 48, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 78, scancode: 49, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 63, scancode: 50, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 46, scancode: 51, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 47, scancode: 52, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 167, scancode: 53, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 178, scancode: 41, clearMod: 3, setLocks: 4 },
  { keysym: 49, scancode: 2, clearMod: 3, setLocks: 4 },
  { keysym: 50, scancode: 3, clearMod: 3, setLocks: 4 },
  { keysym: 51, scancode: 4, clearMod: 3, setLocks: 4 },
  { keysym: 52, scancode: 5, clearMod: 3, setLocks: 4 },
  { keysym: 53, scancode: 6, clearMod: 3, setLocks: 4 },
  { keysym: 54, scancode: 7, clearMod: 3, setLocks: 4 },
  { keysym: 55, scancode: 8, clearMod: 3, setLocks: 4 },
  { keysym: 56, scancode: 9, clearMod: 3, setLocks: 4 },
  { keysym: 57, scancode: 10, clearMod: 3, setLocks: 4 },
  { keysym: 48, scancode: 11, clearMod: 3, setLocks: 4 },
  { keysym: 176, scancode: 12, clearMod: 3, setLocks: 4 },
  { keysym: 43, scancode: 13, clearMod: 3, setLocks: 4 },
  { keysym: 65, scancode: 16, clearMod: 3, setLocks: 4 },
  { keysym: 90, scancode: 17, clearMod: 3, setLocks: 4 },
  { keysym: 69, scancode: 18, clearMod: 3, setLocks: 4 },
  { keysym: 82, scancode: 19, clearMod: 3, setLocks: 4 },
  { keysym: 84, scancode: 20, clearMod: 3, setLocks: 4 },
  { keysym: 89, scancode: 21, clearMod: 3, setLocks: 4 },
  { keysym: 85, scancode: 22, clearMod: 3, setLocks: 4 },
  { keysym: 73, scancode: 23, clearMod: 3, setLocks: 4 },
  { keysym: 79, scancode: 24, clearMod: 3, setLocks: 4 },
  { keysym: 80, scancode: 25, clearMod: 3, setLocks: 4 },
  { keysym: 163, scancode: 27, clearMod: 3, setLocks: 4 },
  { keysym: 81, scancode: 30, clearMod: 3, setLocks: 4 },
  { keysym: 83, scancode: 31, clearMod: 3, setLocks: 4 },
  { keysym: 68, scancode: 32, clearMod: 3, setLocks: 4 },
  { keysym: 70, scancode: 33, clearMod: 3, setLocks: 4 },
  { keysym: 71, scancode: 34, clearMod: 3, setLocks: 4 },
  { keysym: 72, scancode: 35, clearMod: 3, setLocks: 4 },
  { keysym: 74, scancode: 36, clearMod: 3, setLocks: 4 },
  { keysym: 75, scancode: 37, clearMod: 3, setLocks: 4 },
  { keysym: 76, scancode: 38, clearMod: 3, setLocks: 4 },
  { keysym: 77, scancode: 39, clearMod: 3, setLocks: 4 },
  { keysym: 37, scancode: 40, clearMod: 3, setLocks: 4 },
  { keysym: 181, scancode: 43, clearMod: 3, setLocks: 4 },
  { keysym: 60, scancode: 86, clearMod: 3, setLocks: 4 },
  { keysym: 87, scancode: 44, clearMod: 3, setLocks: 4 },
  { keysym: 88, scancode: 45, clearMod: 3, setLocks: 4 },
  { keysym: 67, scancode: 46, clearMod: 3, setLocks: 4 },
  { keysym: 86, scancode: 47, clearMod: 3, setLocks: 4 },
  { keysym: 66, scancode: 48, clearMod: 3, setLocks: 4 },
  { keysym: 78, scancode: 49, clearMod: 3, setLocks: 4 },
  { keysym: 63, scancode: 50, clearMod: 3, setLocks: 4 },
  { keysym: 46, scancode: 51, clearMod: 3, setLocks: 4 },
  { keysym: 47, scancode: 52, clearMod: 3, setLocks: 4 },
  { keysym: 167, scancode: 53, clearMod: 3, setLocks: 4 },
  { keysym: 38, scancode: 2, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 233, scancode: 3, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 34, scancode: 4, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 39, scancode: 5, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 40, scancode: 6, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 45, scancode: 7, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 232, scancode: 8, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 95, scancode: 9, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 231, scancode: 10, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 224, scancode: 11, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 41, scancode: 12, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 61, scancode: 13, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 97, scancode: 16, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 122, scancode: 17, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 101, scancode: 18, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 114, scancode: 19, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 116, scancode: 20, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 121, scancode: 21, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 117, scancode: 22, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 105, scancode: 23, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 111, scancode: 24, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 112, scancode: 25, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 36, scancode: 27, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 113, scancode: 30, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 115, scancode: 31, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 100, scancode: 32, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 102, scancode: 33, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 103, scancode: 34, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 104, scancode: 35, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 106, scancode: 36, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 107, scancode: 37, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 108, scancode: 38, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 109, scancode: 39, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 249, scancode: 40, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 42, scancode: 43, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 62, scancode: 86, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 119, scancode: 44, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 120, scancode: 45, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 99, scancode: 46, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 118, scancode: 47, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 98, scancode: 48, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 110, scancode: 49, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 44, scancode: 50, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 59, scancode: 51, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 58, scancode: 52, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 33, scancode: 53, setMod: 1, clearMod: 2, setLocks: 4 },
  { keysym: 126, scancode: 3, setMod: 2, clearMod: 1 },
  { keysym: 35, scancode: 4, setMod: 2, clearMod: 1 },
  { keysym: 123, scancode: 5, setMod: 2, clearMod: 1 },
  { keysym: 91, scancode: 6, setMod: 2, clearMod: 1 },
  { keysym: 124, scancode: 7, setMod: 2, clearMod: 1 },
  { keysym: 96, scancode: 8, setMod: 2, clearMod: 1 },
  { keysym: 92, scancode: 9, setMod: 2, clearMod: 1 },
  { keysym: 94, scancode: 10, setMod: 2, clearMod: 1 },
  { keysym: 64, scancode: 11, setMod: 2, clearMod: 1 },
  { keysym: 93, scancode: 12, setMod: 2, clearMod: 1 },
  { keysym: 125, scancode: 13, setMod: 2, clearMod: 1 },
  { keysym: 16785580, scancode: 18, setMod: 2, clearMod: 1 },
  { keysym: 164, scancode: 27, setMod: 2, clearMod: 1 },
  { keysym: 65106, scancode: 26, clearMod: 3, clearLocks: 4 },
  { keysym: 65111, scancode: 26, setMod: 1, clearMod: 2, clearLocks: 4 },
  { keysym: 65111, scancode: 26, clearMod: 3, setLocks: 4 },
  { keysym: 65106, scancode: 26, setMod: 1, clearMod: 2, setLocks: 4 }
];
var rs = /* @__PURE__ */ ((s) => (s[s.Client = 0] = "Client", s[s.Synthetic = 1] = "Synthetic", s))(rs || {});
function Ps(s) {
  let e = 0, t = s;
  for (; t !== 0; )
    e += t & 1, t >>>= 1;
  return e;
}
const _He = class _He {
  constructor(e) {
    __publicField(this, "sink");
    __publicField(this, "keysByKeysym", /* @__PURE__ */ new Map());
    // The guest's lock state, kept only for the cost model (see file header deviation 1).
    __publicField(this, "lockFlags", 0);
    // The number of keys the USER is currently holding on the client side (guac_rdp_keyboard's
    // user_pressed_keys). Synthetic modifier events do not count. When it reaches zero, the server
    // releases everything it still holds.
    __publicField(this, "userPressedKeys", 0);
    this.sink = e;
    for (const t of no)
      this.addMapping(t);
  }
  // guac_rdp_keyboard_map_key: keysyms 0x0000..0xFFFF map to themselves; Unicode-derived keysyms
  // 0x1000000..0x100FFFF map to 0x10000 + low 16 bits; everything else is unmappable.
  static mapIndex(e) {
    return e >= 0 && e <= 65535 ? e : e >= 16777216 && e <= 16842751 ? 65536 + (e & 65535) : null;
  }
  addMapping(e) {
    const t = _He.mapIndex(e.keysym);
    if (t === null)
      return;
    let i = this.keysByKeysym.get(t);
    i === void 0 && (i = { definitions: [], pressed: null, userPressed: false }, this.keysByKeysym.set(t, i)), i.definitions.push(e);
  }
  getKey(e) {
    const t = _He.mapIndex(e);
    return t === null ? null : this.keysByKeysym.get(t) ?? null;
  }
  isPressed(e) {
    const t = this.getKey(e);
    return t !== null && t.pressed !== null;
  }
  // guac_rdp_keyboard_get_modifier_flags: derive the guest's modifier state from the scancodes it
  // ACTUALLY holds -- including AltGr simulated by holding Ctrl+Alt. This is the crux of the lazy
  // reconciliation: it reflects the guest, never the client's physical modifiers.
  getModifierFlags() {
    let e = 0;
    return (this.isPressed(Jt) || this.isPressed(Ts)) && (e |= Zt), (this.isPressed(Os) || this.isPressed(Qt)) && (e |= wt), this.isPressed(As) && (this.isPressed(Rs) || this.isPressed(Ds)) && (e |= wt), e;
  }
  // guac_rdp_keyboard_get_cost: how many RDP events typing this definition would take given the
  // current lock/modifier state. Lower is better; used to choose between a key's definitions.
  getCost(e) {
    const t = this.getModifierFlags();
    let i = 1;
    const r = e.setLocks ?? 0, n = e.clearLocks ?? 0, l = r & ~this.lockFlags | n & this.lockFlags;
    i += Ps(l) * 2;
    const h = e.setMod ?? 0, f = (e.clearMod ?? 0) & t | h & ~t;
    return i += Ps(f), i;
  }
  // guac_rdp_keyboard_get_definition: keep the same definition for as long as the key is held;
  // otherwise pick the lowest-cost definition for the current state.
  getDefinition(e) {
    if (e.pressed !== null)
      return e.pressed;
    let t = e.definitions[0], i = this.getCost(t);
    for (let r = 1; r < e.definitions.length; r++) {
      const n = e.definitions[r], l = this.getCost(n);
      l < i && (t = n, i = l);
    }
    return t;
  }
  // guac_rdp_keyboard_send_defined_key: reconcile locks/modifiers (only on press), then fire the key.
  sendDefinedKey(e, t) {
    const i = this.getDefinition(e);
    return i.scancode === 0 ? null : (t && (this.updateLocks(i.setLocks ?? 0, i.clearLocks ?? 0), this.updateModifiers(i.setMod ?? 0, i.clearMod ?? 0)), this.sink.sendScancode(oo(i), t), i);
  }
  // guac_rdp_keyboard_send_missing_key: first try to type the character as a dead key + base key using
  // REAL scancodes (guac_rdp_decompose_keysym) -- on the French guest, e-circumflex etc. compose via
  // the dead circumflex/dieresis keys and land in xkb terminals like Alacritty. Only if decomposition
  // is not possible does it fall back to a single RDP Unicode event (which this guest's xrdp surfaces
  // only to IM-aware apps, not xkb terminals). Like keyboard.c, the Unicode fallback fires exactly ONE
  // event on the press; sending a matching Unicode RELEASE makes xrdp un-map the temporary keycode
  // before an xkb terminal resolves it, so no release is sent.
  sendMissingKey(e) {
    if (this.decompose(e))
      return;
    let t;
    if (e <= 255)
      t = e;
    else if (e >= 16777216)
      t = e & 16777215;
    else
      return;
    this.sink.sendUnicode(t);
  }
  // guac_rdp_decompose_keysym + guac_rdp_decomposed_keys (decompose.c). Types an accented Latin-1
  // character as a dead key followed by its base key, both as real scancodes, when both keysyms are
  // defined in the current keymap. Returns true if the keysym was handled this way.
  decompose(e) {
    if (e < 0 || e > 255)
      return false;
    const t = _He.decomposedKeys.get(e);
    if (t === void 0)
      return false;
    const [i, r] = t;
    return this.getKey(i) === null || this.getKey(r) === null ? false : (this.updateKeysym(
      i,
      true,
      1
      /* Synthetic */
    ), this.updateKeysym(
      i,
      false,
      1
      /* Synthetic */
    ), this.updateKeysym(
      r,
      true,
      1
      /* Synthetic */
    ), this.updateKeysym(
      r,
      false,
      1
      /* Synthetic */
    ), true);
  }
  // guac_rdp_keyboard_update_locks: kept faithful for the cost model; the guest is NOT synchronized
  // from here (see header deviation 1).
  updateLocks(e, t) {
    this.lockFlags = (this.lockFlags | e) & ~t;
  }
  // guac_rdp_keyboard_update_modifiers: press/release only the Shift/AltGr delta between what the
  // guest holds now and what is wanted. Releasing AltGr also releases the Ctrl+Alt that may be
  // simulating it. All issued as SYNTHETIC events so they do not disturb the user-held-key count.
  updateModifiers(e, t) {
    const i = this.getModifierFlags(), r = t & i, n = e & ~i;
    (n & Zt) !== 0 ? this.updateKeysym(
      Jt,
      true,
      1
      /* Synthetic */
    ) : (r & Zt) !== 0 && (this.updateKeysym(
      Jt,
      false,
      1
      /* Synthetic */
    ), this.updateKeysym(
      Ts,
      false,
      1
      /* Synthetic */
    )), (n & wt) !== 0 ? this.updateKeysym(
      Qt,
      true,
      1
      /* Synthetic */
    ) : (r & wt) !== 0 && (this.updateKeysym(
      Qt,
      false,
      1
      /* Synthetic */
    ), this.updateKeysym(
      As,
      false,
      1
      /* Synthetic */
    ), this.updateKeysym(
      Os,
      false,
      1
      /* Synthetic */
    ), this.updateKeysym(
      Ds,
      false,
      1
      /* Synthetic */
    ), this.updateKeysym(
      Rs,
      false,
      1
      /* Synthetic */
    ));
  }
  // guac_rdp_keyboard_update_keysym: the entry point. Tracks the user-held-key count for client
  // events, sends the key only when the guest's state for it actually changes, and once the user is
  // holding nothing, releases everything the server still holds.
  updateKeysym(e, t, i) {
    const r = this.getKey(e);
    if (i === 0 && r !== null && (t && !r.userPressed ? (this.userPressedKeys++, r.userPressed = true) : !t && r.userPressed && (this.userPressedKeys--, r.userPressed = false)), r === null || t && r.pressed === null || !t && r.pressed !== null) {
      t && (this.lockFlags ^= _He.lockFlag(e));
      let n = null;
      r !== null && (n = this.sendDefinedKey(r, t), r.pressed = t ? n : null), n === null && t && this.sendMissingKey(e);
    }
    i === 0 && this.userPressedKeys === 0 && this.reset();
  }
  // guac_rdp_keyboard_reset: release every key the server still holds (via synthetic releases).
  reset() {
    for (const e of this.keysByKeysym.values())
      e.pressed !== null && this.updateKeysym(
        e.pressed.keysym,
        false,
        1
        /* Synthetic */
      );
  }
  // Full teardown for blur/focus-loss: release every key the server still holds. Unicode-typed
  // characters have no held state, so there is nothing to release for them.
  releaseAll() {
    this.reset();
    for (const e of this.keysByKeysym.values())
      e.userPressed = false;
    this.userPressedKeys = 0;
  }
  static lockFlag(e) {
    switch (e) {
      case Ci:
        return eo;
      case ro:
        return io;
      case Li:
        return to;
      case xi:
        return so;
      default:
        return 0;
    }
  }
};
// guac_rdp_decomposed_keys (decompose.c): accented Latin-1 char keysym -> [dead-key keysym, base-key
// keysym]. Dead keysyms: grave 0xfe50, acute 0xfe51, circumflex 0xfe52, tilde 0xfe53, dieresis
// 0xfe57, abovering 0xfe58. Base keysyms are the plain characters (' ', A-Z, a-z).
__publicField(_He, "decomposedKeys", /* @__PURE__ */ new Map([
  [94, [65106, 32]],
  [96, [65104, 32]],
  [126, [65107, 32]],
  [168, [65111, 32]],
  [180, [65105, 32]],
  [192, [65104, 65]],
  [193, [65105, 65]],
  [194, [65106, 65]],
  [195, [65107, 65]],
  [196, [65111, 65]],
  [197, [65112, 65]],
  [200, [65104, 69]],
  [201, [65105, 69]],
  [202, [65106, 69]],
  [203, [65111, 69]],
  [204, [65104, 73]],
  [205, [65105, 73]],
  [206, [65106, 73]],
  [207, [65111, 73]],
  [209, [65107, 78]],
  [210, [65104, 79]],
  [211, [65105, 79]],
  [212, [65106, 79]],
  [213, [65107, 79]],
  [214, [65111, 79]],
  [217, [65104, 85]],
  [218, [65105, 85]],
  [219, [65106, 85]],
  [220, [65111, 85]],
  [221, [65105, 89]],
  [224, [65104, 97]],
  [225, [65105, 97]],
  [226, [65106, 97]],
  [227, [65107, 97]],
  [228, [65111, 97]],
  [229, [65112, 97]],
  [232, [65104, 101]],
  [233, [65105, 101]],
  [234, [65106, 101]],
  [235, [65111, 101]],
  [236, [65104, 105]],
  [237, [65105, 105]],
  [238, [65106, 105]],
  [239, [65111, 105]],
  [241, [65107, 110]],
  [242, [65104, 111]],
  [243, [65105, 111]],
  [244, [65106, 111]],
  [245, [65107, 111]],
  [246, [65111, 111]],
  [249, [65104, 117]],
  [250, [65105, 117]],
  [251, [65106, 117]],
  [252, [65111, 117]],
  [253, [65105, 121]],
  [255, [65111, 121]]
]));
let He = _He;
var ot = /* @__PURE__ */ ((s) => (s.CAPS_LOCK = "CapsLock", s.NUM_LOCK = "NumLock", s.SCROLL_LOCK = "ScrollLock", s.KANA_MODE = "KanaMode", s.CapsLock = "CapsLock", s.ScrollLock = "ScrollLock", s.NumLock = "NumLock", s.KanaMode = "KanaMode", s))(ot || {}), fe = /* @__PURE__ */ ((s) => (s[s.CTRL_ALT_DEL = 0] = "CTRL_ALT_DEL", s[s.META = 1] = "META", s[s.CTRL_C = 2] = "CTRL_C", s[s.CTRL_V = 3] = "CTRL_V", s))(fe || {}), ue = /* @__PURE__ */ ((s) => (s[s.Fit = 1] = "Fit", s[s.Full = 2] = "Full", s[s.Real = 3] = "Real", s))(ue || {}), os = /* @__PURE__ */ ((s) => (s[s.Pixel = 0] = "Pixel", s[s.Line = 1] = "Line", s[s.Page = 2] = "Page", s))(os || {});
class ao {
  constructor(e, t, i) {
    __publicField(this, "username");
    __publicField(this, "password");
    __publicField(this, "destination");
    __publicField(this, "proxyAddress");
    __publicField(this, "serverDomain");
    __publicField(this, "authToken");
    __publicField(this, "desktopSize");
    __publicField(this, "extensions");
    this.username = e.username, this.password = e.password, this.proxyAddress = t.address, this.authToken = t.authToken, this.destination = i.destination, this.serverDomain = i.serverDomain, this.extensions = i.extensions, this.desktopSize = i.desktopSize;
  }
}
class co {
  /**
   * Creates a new ConfigBuilder instance.
   */
  constructor() {
    __publicField(this, "username", "");
    __publicField(this, "password", "");
    __publicField(this, "destination", "");
    __publicField(this, "proxyAddress", "");
    __publicField(this, "serverDomain", "");
    __publicField(this, "authToken", "");
    __publicField(this, "desktopSize");
    __publicField(this, "extensions", []);
  }
  /**
   * Optional parameter
   *
   * @param username - The username to use for authentication
   * @returns The builder instance for method chaining
   */
  withUsername(e) {
    return this.username = e, this;
  }
  /**
   * Optional parameter
   *
   * @param password - The password for authentication
   * @returns The builder instance for method chaining
   */
  withPassword(e) {
    return this.password = e, this;
  }
  /**
   * Required parameter
   *
   * @param destination - The destination address to connect to
   * @returns The builder instance for method chaining
   */
  withDestination(e) {
    return this.destination = e, this;
  }
  /**
   * Required parameter
   *
   * @param proxyAddress - The address of the proxy server
   * @returns The builder instance for method chaining
   */
  withProxyAddress(e) {
    return this.proxyAddress = e, this;
  }
  /**
   * Optional parameter
   *
   * @param serverDomain - The server domain to connect to
   * @returns The builder instance for method chaining
   */
  withServerDomain(e) {
    return this.serverDomain = e, this;
  }
  /**
   * Required parameter
   *
   * @param authToken - JWT token to connect to the proxy
   * @returns The builder instance for method chaining
   */
  withAuthToken(e) {
    return this.authToken = e, this;
  }
  /**
   * Optional parameter
   *
   * @param ext - The extension
   * @returns The builder instance for method chaining
   */
  withExtension(e) {
    return this.extensions.push(e), this;
  }
  /**
   * Optional
   *
   * @param desktopSize - The desktop size configuration object
   * @returns The builder instance for method chaining
   */
  withDesktopSize(e) {
    return this.desktopSize = e, this;
  }
  /**
   * Builds a new Config instance.
   *
   * @throws {Error} If required parameters (destination, proxyAddress, authToken) are not set
   * @returns A new Config instance with the configured values
   */
  build() {
    if (this.destination === "")
      throw new Error("destination has to be specified");
    if (this.proxyAddress === "")
      throw new Error("proxy address has to be specified");
    if (this.authToken === "")
      throw new Error("authentication token has to be specified");
    const e = { username: this.username, password: this.password }, t = { address: this.proxyAddress, authToken: this.authToken }, i = {
      destination: this.destination,
      serverDomain: this.serverDomain,
      extensions: this.extensions,
      desktopSize: this.desktopSize
    };
    return new ao(e, t, i);
  }
}
class We {
  constructor() {
    __publicField(this, "subscribers");
    this.subscribers = [];
  }
  subscribe(e) {
    this.subscribers.push(e);
  }
  publish(e) {
    for (const t of this.subscribers)
      t(e);
  }
}
const _z = class _z {
  constructor(e) {
    __publicField(this, "module");
    __publicField(this, "canvas");
    __publicField(this, "keyboardUnicodeMode", false);
    __publicField(this, "onRemoteClipboardChanged");
    __publicField(this, "onForceClipboardUpdate");
    __publicField(this, "onCanvasResized");
    __publicField(this, "onWarningCallback");
    __publicField(this, "onClipboardRemoteUpdate");
    __publicField(this, "onCursorStyle");
    __publicField(this, "fileTransferProvider");
    __publicField(this, "cursorHasOverride", false);
    __publicField(this, "lastCursorStyle", "default");
    __publicField(this, "enableClipboard", true);
    __publicField(this, "_autoClipboard", true);
    __publicField(this, "sessionStartedObservable", new We());
    __publicField(this, "resizeObservable", new We());
    __publicField(this, "session");
    // The two halves of the ported Guacamole keyboard. guacKeyboard is the Keyboard.js client half
    // (browser event -> X11 keysym); guacRdp is the keyboard.c server half (keysym -> scancode +
    // lazy Shift/AltGr reconciliation). They are wired below so that the keysym stream the client half
    // emits drives the server half, whose scancode/Unicode output is batched into RDP transactions.
    __publicField(this, "guacKeyboard", new b());
    __publicField(this, "guacRdp");
    // Scancode/Unicode DeviceEvents accumulated while the server half handles a single keysym, flushed
    // as one InputTransaction per keysym (a keysym may expand to several events: reconcile Shift, tap
    // the key, ...). The RDP server processes transactions in order, so per-keysym batching is exact.
    __publicField(this, "pendingKeyEvents", []);
    __publicField(this, "mousePositionObservable", new We());
    __publicField(this, "changeVisibilityObservable", new We());
    __publicField(this, "scaleObservable", new We());
    __publicField(this, "dynamicResizeObservable", new We());
    __publicField(this, "wheelAccumulator", { vertical: 0, horizontal: 0 });
    this.module = e;
    const t = {
      sendScancode: (i, r) => {
        const n = this.module.DeviceEvent;
        this.pendingKeyEvents.push(r ? n.keyPressed(i) : n.keyReleased(i));
      },
      sendUnicode: (i) => {
        this.pendingKeyEvents.push(this.module.DeviceEvent.unicodePressed(String.fromCodePoint(i)));
      }
    };
    this.guacRdp = new He(t), this.guacKeyboard.onKeyDown = (i) => (_z.isForwardedLockKeysym(i) || (this.pendingKeyEvents = [], this.guacRdp.updateKeysym(i, true, rs.Client), this.flushPendingKeyEvents()), false), this.guacKeyboard.onKeyUp = (i) => {
      _z.isForwardedLockKeysym(i) || (this.pendingKeyEvents = [], this.guacRdp.updateKeysym(i, false, rs.Client), this.flushPendingKeyEvents());
    }, N.info("Web bridge initialized.");
  }
  static isForwardedLockKeysym(e) {
    return e === xi || e === Li || e === Ci;
  }
  flushPendingKeyEvents() {
    if (this.pendingKeyEvents.length > 0) {
      const e = this.pendingKeyEvents;
      this.pendingKeyEvents = [], this.doTransactionFromDeviceEvents(e);
    }
  }
  get autoClipboard() {
    return this._autoClipboard;
  }
  // If set to false, the clipboard will not be enabled and the callbacks will not be registered to the Rust side
  setEnableClipboard(e) {
    this.enableClipboard = e;
  }
  // If set to true, automatic clipboard synchronization with the server is enabled.
  //
  // If set to false, then the client must invoke `PublicAPI.saveRemoteClipboardData` and
  // `PublicAPI.sendClipboardData` to write to clipboard and to send clipboard data to the server.
  setEnableAutoClipboard(e) {
    this._autoClipboard = e;
  }
  /// Callback to set the local clipboard content to data received from the remote.
  setOnRemoteClipboardChanged(e) {
    this.onRemoteClipboardChanged = e;
  }
  /// Callback which is called when the remote requests a forced clipboard update (e.g. on
  /// clipboard initialization sequence)
  setOnForceClipboardUpdate(e) {
    this.onForceClipboardUpdate = e;
  }
  /// Callback which is called when the canvas is resized.
  setOnCanvasResized(e) {
    this.onCanvasResized = e;
  }
  /// Callback which is called when the warning event is emitted.
  setOnWarningCallback(e) {
    this.onWarningCallback = e;
  }
  /// Callback which is called when the clipboard remote update event is emitted.
  setOnClipboardRemoteUpdate(e) {
    this.onClipboardRemoteUpdate = e;
  }
  /**
   * Enable file transfer support. Must be called before connect().
   * Implicitly enables clipboard (required for file transfer protocol).
   *
   * @param provider - Protocol-specific file transfer provider (e.g., RdpFileTransferProvider)
   * @returns The same provider, for chaining
   */
  enableFileTransfer(e) {
    var _a2;
    return (_a2 = this.fileTransferProvider) == null ? void 0 : _a2.dispose(), this.fileTransferProvider = e, this.enableClipboard = true, e;
  }
  mouseIn(e) {
    if (!this.session) return;
    this.syncModifier(e);
    const i = [
      [1, 0],
      // left button
      [2, 2],
      // right button
      [4, 1]
      // middle button
    ].filter(([r]) => (e.buttons & r) === 0).map(([, r]) => this.module.DeviceEvent.mouseButtonReleased(r));
    i.length > 0 && this.doTransactionFromDeviceEvents(i);
  }
  mouseOut(e) {
    this.releaseAllInputs();
  }
  focusLost() {
    this.releaseAllInputs();
  }
  sendKeyboardEvent(e) {
    this.sendKeyboard(e);
  }
  shutdown() {
    var _a2, _b3;
    (_a2 = this.fileTransferProvider) == null ? void 0 : _a2.dispose(), (_b3 = this.session) == null ? void 0 : _b3.shutdown();
  }
  mouseButtonState(e, t, i) {
    i && e.preventDefault();
    const r = t ? this.module.DeviceEvent.mouseButtonPressed : this.module.DeviceEvent.mouseButtonReleased;
    this.doTransactionFromDeviceEvents([r(e.button)]);
  }
  updateMousePosition(e) {
    this.doTransactionFromDeviceEvents([this.module.DeviceEvent.mouseMove(e.x, e.y)]), this.mousePositionObservable.publish(e);
  }
  // External input: surfaces other than this component's canvas (e.g. RemoteApp windows drawn by the
  // host page) drive the session through the same pipeline. Coordinates are desktop pixels.
  /// Moves the remote pointer, rounded and clamped to the desktop.
  sendPointerMove(e, t) {
    if (!this.session) return;
    const { width: i, height: r } = this.desktopBounds();
    this.updateMousePosition({
      x: _z.clamp(Math.round(e), 0, i - 1),
      y: _z.clamp(Math.round(t), 0, r - 1)
    });
  }
  /// Presses or releases a pointer button (DOM numbering: 0 left, 1 middle, 2 right, 3 back,
  /// 4 forward); any other value is ignored.
  sendPointerButton(e, t) {
    if (!this.session || !Number.isInteger(e) || e < 0 || e > 4) return;
    const i = this.module.DeviceEvent;
    this.doTransactionFromDeviceEvents([
      t ? i.mouseButtonPressed(e) : i.mouseButtonReleased(e)
    ]);
  }
  /// Forwards a wheel event with the same notch quantization as the canvas.
  sendWheel(e) {
    this.session && this.mouseWheel(e);
  }
  /// Reconciles lock keys and held pointer buttons with the browser state, e.g. when the pointer
  /// enters an external surface.
  syncInputState(e) {
    e instanceof MouseEvent ? this.mouseIn(e) : this.syncModifier(e);
  }
  /// Callback which is called with the CSS cursor of the remote pointer, now and on every change.
  setOnCursorStyle(e) {
    this.onCursorStyle = e, e(this.lastCursorStyle);
  }
  /// The canvas holding the whole remote desktop image.
  renderCanvas() {
    return this.canvas;
  }
  desktopBounds() {
    var _a2;
    return this.canvas != null && this.canvas.width > 0 && this.canvas.height > 0 ? { width: this.canvas.width, height: this.canvas.height } : ((_a2 = this.session) == null ? void 0 : _a2.desktopSize()) ?? { width: 1, height: 1 };
  }
  static clamp(e, t, i) {
    return Math.min(Math.max(e, t), Math.max(t, i));
  }
  configBuilder() {
    return new co();
  }
  async connect(e) {
    var _a2;
    const t = new this.module.SessionBuilder();
    if (t.proxyAddress(e.proxyAddress), t.destination(e.destination), t.serverDomain(e.serverDomain), t.password(e.password), t.authToken(e.authToken), t.username(e.username), t.renderCanvas(this.canvas), t.setCursorStyleCallbackContext(this), t.setCursorStyleCallback(this.setCursorStyleCallback), e.extensions.forEach((n) => {
      t.extension(n);
    }), this.onRemoteClipboardChanged != null && this.enableClipboard && t.remoteClipboardChangedCallback(this.onRemoteClipboardChanged), this.onForceClipboardUpdate != null && this.enableClipboard && t.forceClipboardUpdateCallback(this.onForceClipboardUpdate), this.fileTransferProvider != null && this.enableClipboard)
      for (const n of this.fileTransferProvider.getBuilderExtensions())
        t.extension(n);
    this.onCanvasResized != null && t.canvasResizedCallback(this.onCanvasResized), e.desktopSize != null && t.desktopSize(
      new this.module.DesktopSize(e.desktopSize.width, e.desktopSize.height)
    );
    const i = await t.connect();
    this.session = i, (_a2 = this.fileTransferProvider) == null ? void 0 : _a2.setSession(i), this.resizeObservable.publish({
      desktopSize: i.desktopSize(),
      sessionId: 0
    }), this.sessionStartedObservable.publish(null);
    const r = async () => {
      try {
        return N.info("Starting the session."), await i.run();
      } finally {
        this.setVisibility(false);
      }
    };
    return {
      sessionId: 0,
      initialDesktopSize: i.desktopSize(),
      websocketPort: 0,
      run: r
    };
  }
  sendSpecialCombination(e) {
    switch (e) {
      case fe.CTRL_ALT_DEL:
        this.ctrlAltDel();
        break;
      case fe.META:
        this.sendMeta();
        break;
      case fe.CTRL_C:
        this.sendCtrlC();
        break;
      case fe.CTRL_V:
        this.sendCtrlV();
        break;
    }
  }
  wheelDeltaToPixels(e, t) {
    switch (e.deltaMode) {
      case 1:
        return t * _z.WHEEL_PIXELS_PER_LINE;
      case 2:
        return t * _z.WHEEL_PIXELS_PER_PAGE;
      default:
        return t;
    }
  }
  wheelNotches(e, t) {
    if (t === 0)
      return 0;
    const i = Math.abs(t), r = Math.sign(t);
    if (i >= _z.WHEEL_NOTCH_MIN_PX)
      return this.wheelAccumulator[e] = 0, r * Math.max(1, Math.round(i / _z.WHEEL_NOTCH_PX));
    let n = this.wheelAccumulator[e] + t, l = 0;
    for (; Math.abs(n) >= _z.WHEEL_ACCUMULATE_PX; )
      l += Math.sign(n), n -= Math.sign(n) * _z.WHEEL_ACCUMULATE_PX;
    return this.wheelAccumulator[e] = l === 0 ? n : 0, l;
  }
  mouseWheel(e) {
    const t = [], i = this.wheelNotches("vertical", this.wheelDeltaToPixels(e, e.deltaY));
    for (let n = 0; n < Math.abs(i); n++)
      t.push(
        this.module.DeviceEvent.wheelRotations(
          true,
          -Math.sign(i) * _z.WHEEL_DELTA,
          os.Pixel
        )
      );
    const r = this.wheelNotches("horizontal", this.wheelDeltaToPixels(e, e.deltaX));
    for (let n = 0; n < Math.abs(r); n++)
      t.push(
        this.module.DeviceEvent.wheelRotations(
          false,
          Math.sign(r) * _z.WHEEL_DELTA,
          os.Pixel
        )
      );
    t.length > 0 && this.doTransactionFromDeviceEvents(t);
  }
  emitWarningEvent(e) {
    var _a2;
    (_a2 = this.onWarningCallback) == null ? void 0 : _a2.call(this, e);
  }
  emitClipboardRemoteUpdateEvent() {
    var _a2;
    (_a2 = this.onClipboardRemoteUpdate) == null ? void 0 : _a2.call(this);
  }
  setVisibility(e) {
    this.changeVisibilityObservable.publish(e);
  }
  setScale(e) {
    this.scaleObservable.publish(e);
  }
  setCanvas(e) {
    this.canvas = e;
  }
  resizeDynamic(e, t, i) {
    var _a2;
    this.dynamicResizeObservable.publish({ width: e, height: t }), (_a2 = this.session) == null ? void 0 : _a2.resize(e, t, i);
  }
  /// Triggered by the browser when local clipboard is updated. Clipboard backend should
  /// cache the content and send it to the server when it is requested.
  onClipboardChanged(e) {
    return (async () => {
      var _a2;
      await ((_a2 = this.session) == null ? void 0 : _a2.onClipboardPaste(e));
    })();
  }
  onClipboardChangedEmpty() {
    return (async () => {
      var _a2;
      await ((_a2 = this.session) == null ? void 0 : _a2.onClipboardPaste(new this.module.ClipboardData()));
    })();
  }
  setKeyboardUnicodeMode(e) {
    this.keyboardUnicodeMode = e;
  }
  setCursorStyleOverride(e) {
    e == null ? (this.canvas.style.cursor = this.lastCursorStyle, this.cursorHasOverride = false) : (this.canvas.style.cursor = e, this.cursorHasOverride = true);
  }
  invokeExtension(e) {
    var _a2;
    return (_a2 = this.session) == null ? void 0 : _a2.invokeExtension(e);
  }
  releaseAllInputs() {
    var _a2;
    this.guacKeyboard.reset(), this.guacRdp.releaseAll(), (_a2 = this.session) == null ? void 0 : _a2.releaseAllInputs();
  }
  // Feed a browser key event into the ported Guacamole pipeline (when unicode mode is on) or the base
  // package's plain physical-scancode path (when off). preventDefault is applied the way Guacamole's
  // listenTo does: NOT blanket on keydown/keypress (that would suppress the keypress event the client
  // half relies on to disambiguate a printable keydown), only when the pipeline actually handled the
  // event; keyup is always prevented.
  sendKeyboard(e) {
    if (this.keyboardUnicodeMode) {
      e.code in ot && this.syncModifier(e), e.type === "keydown" ? this.guacKeyboard.handleKeyDown(e) && e.preventDefault() : e.type === "keypress" ? this.guacKeyboard.handleKeyPress(e) && e.preventDefault() : e.type === "keyup" && (e.preventDefault(), this.guacKeyboard.handleKeyUp(e));
      return;
    }
    e.preventDefault();
    let t;
    if (e.type === "keydown")
      t = this.module.DeviceEvent.keyPressed;
    else if (e.type === "keyup")
      t = this.module.DeviceEvent.keyReleased;
    else
      return;
    const i = Gr(e.code);
    Number.isNaN(i) || this.doTransactionFromDeviceEvents([t(i)]);
  }
  setCursorStyleCallback(e, t, i, r) {
    var _a2;
    let n;
    switch (e) {
      case "hidden": {
        n = "none";
        break;
      }
      case "default": {
        n = "default";
        break;
      }
      case "url": {
        if (t == null || i == null || r == null) {
          console.error("Invalid custom cursor parameters.");
          return;
        }
        const l = new Image();
        l.src = t;
        const h = Math.round(i), m = Math.round(r);
        n = `url(${t}) ${h} ${m}, default`;
        break;
      }
      default: {
        console.error(`Unsupported cursor style: ${e}.`);
        return;
      }
    }
    this.lastCursorStyle = n, (_a2 = this.onCursorStyle) == null ? void 0 : _a2.call(this, n), this.cursorHasOverride || (this.canvas.style.cursor = n);
  }
  syncModifier(e) {
    var _a2;
    const t = e.getModifierState(ot.NUM_LOCK), i = e.getModifierState(ot.SCROLL_LOCK), r = e.getModifierState(ot.KANA_MODE);
    (_a2 = this.session) == null ? void 0 : _a2.synchronizeLockKeys(i, t, false, r);
  }
  doTransactionFromDeviceEvents(e) {
    var _a2;
    const t = new this.module.InputTransaction();
    e.forEach((i) => t.addEvent(i)), (_a2 = this.session) == null ? void 0 : _a2.applyInputs(t);
  }
  ctrlAltDel() {
    const e = parseInt("0x001D", 16), t = parseInt("0x0038", 16), i = parseInt("0xE053", 16);
    this.doTransactionFromDeviceEvents([
      this.module.DeviceEvent.keyPressed(e),
      this.module.DeviceEvent.keyPressed(t),
      this.module.DeviceEvent.keyPressed(i),
      this.module.DeviceEvent.keyReleased(e),
      this.module.DeviceEvent.keyReleased(t),
      this.module.DeviceEvent.keyReleased(i)
    ]);
  }
  sendMeta() {
    const e = parseInt("0xE05B", 16);
    this.doTransactionFromDeviceEvents([
      this.module.DeviceEvent.keyPressed(e),
      this.module.DeviceEvent.keyReleased(e)
    ]);
  }
  sendCtrlC() {
    const e = parseInt("0x001D", 16), t = parseInt("0x002E", 16);
    this.doTransactionFromDeviceEvents([
      this.module.DeviceEvent.keyPressed(e),
      this.module.DeviceEvent.keyPressed(t),
      this.module.DeviceEvent.keyReleased(t),
      this.module.DeviceEvent.keyReleased(e)
    ]);
  }
  sendCtrlV() {
    const e = parseInt("0x001D", 16), t = parseInt("0x002F", 16);
    this.doTransactionFromDeviceEvents([
      this.module.DeviceEvent.keyPressed(e),
      this.module.DeviceEvent.keyPressed(t),
      this.module.DeviceEvent.keyReleased(t),
      this.module.DeviceEvent.keyReleased(e)
    ]);
  }
};
// Wheel events are quantized into whole notches before they reach the RDP session. xrdp
// turns EVERY wheel PDU into one X11 button-4/5 click regardless of the rotation amount, and
// Windows scrolls one line-set per WHEEL_DELTA (120), so forwarding one PDU per DOM event
// (a Mac trackpad or mouse emits dozens of small-delta events per gesture) made the guest
// scroll many times further than the host gesture. Mirrors guacamole-common-js Mouse.js:
// deltas are converted to pixels (line = 18 px, page = 288 px); a single event of at least
// WHEEL_NOTCH_MIN_PX is a discrete notch source (one notch per WHEEL_NOTCH_PX, at least one);
// smaller deltas accumulate per axis and emit one notch per WHEEL_ACCUMULATE_PX, after which
// the remainder is dropped. Every notch is exactly one WHEEL_DELTA.
__publicField(_z, "WHEEL_DELTA", 120);
__publicField(_z, "WHEEL_NOTCH_PX", 100);
__publicField(_z, "WHEEL_NOTCH_MIN_PX", 40);
__publicField(_z, "WHEEL_ACCUMULATE_PX", 53);
__publicField(_z, "WHEEL_PIXELS_PER_LINE", 18);
__publicField(_z, "WHEEL_PIXELS_PER_PAGE", 288);
let z = _z;
class lo {
  constructor(e, t) {
    __publicField(this, "remoteDesktopService");
    __publicField(this, "clipboardService");
    this.remoteDesktopService = e, this.clipboardService = t;
  }
  configBuilder() {
    return this.remoteDesktopService.configBuilder();
  }
  connect(e) {
    return N.info("Initializing connection."), this.remoteDesktopService.connect(e);
  }
  ctrlAltDel() {
    this.remoteDesktopService.sendSpecialCombination(fe.CTRL_ALT_DEL);
  }
  metaKey() {
    this.remoteDesktopService.sendSpecialCombination(fe.META);
  }
  ctrlC() {
    this.remoteDesktopService.sendSpecialCombination(fe.CTRL_C);
  }
  ctrlV() {
    this.remoteDesktopService.sendSpecialCombination(fe.CTRL_V);
  }
  setVisibility(e) {
    N.info(`Change component visibility to: ${e}`), this.remoteDesktopService.setVisibility(e);
  }
  setScale(e) {
    this.remoteDesktopService.setScale(e);
  }
  shutdown() {
    this.remoteDesktopService.shutdown();
  }
  setKeyboardUnicodeMode(e) {
    this.remoteDesktopService.setKeyboardUnicodeMode(e);
  }
  setCursorStyleOverride(e) {
    this.remoteDesktopService.setCursorStyleOverride(e);
  }
  resize(e, t, i) {
    this.remoteDesktopService.resizeDynamic(e, t, i);
  }
  setEnableClipboard(e) {
    this.remoteDesktopService.setEnableClipboard(e);
  }
  setEnableAutoClipboard(e) {
    this.remoteDesktopService.setEnableAutoClipboard(e);
  }
  setOnWarningCallback(e) {
    this.remoteDesktopService.setOnWarningCallback(e);
  }
  setOnClipboardRemoteUpdateCallback(e) {
    this.remoteDesktopService.setOnClipboardRemoteUpdate(e);
  }
  async saveRemoteClipboardData() {
    return await this.clipboardService.saveRemoteClipboardData();
  }
  async sendClipboardData() {
    return await this.clipboardService.sendClipboardData();
  }
  async pasteClipboardText(e) {
    return await this.clipboardService.pasteText(e);
  }
  invokeExtension(e) {
    return this.remoteDesktopService.invokeExtension(e);
  }
  enableFileTransfer(e) {
    const t = e.onUploadStarted, i = e.onUploadFinished;
    return e.onUploadStarted = () => {
      t == null ? void 0 : t(), this.clipboardService.suppressMonitoring();
    }, e.onUploadFinished = () => {
      this.clipboardService.resumeMonitoring(), i == null ? void 0 : i();
    }, this.remoteDesktopService.enableFileTransfer(e);
  }
  sendPointerMove(e, t) {
    this.remoteDesktopService.sendPointerMove(e, t);
  }
  sendPointerButton(e, t) {
    this.remoteDesktopService.sendPointerButton(e, t);
  }
  sendWheel(e) {
    this.remoteDesktopService.sendWheel(e);
  }
  sendKeyboardEvent(e) {
    this.remoteDesktopService.session != null && this.remoteDesktopService.sendKeyboardEvent(e);
  }
  syncInputState(e) {
    this.remoteDesktopService.syncInputState(e);
  }
  releaseAllInputs() {
    this.remoteDesktopService.releaseAllInputs();
  }
  setOnCursorStyleCallback(e) {
    this.remoteDesktopService.setOnCursorStyle(e);
  }
  renderCanvas() {
    return this.remoteDesktopService.renderCanvas();
  }
  getExposedFunctions() {
    return {
      setVisibility: this.setVisibility.bind(this),
      configBuilder: this.configBuilder.bind(this),
      connect: this.connect.bind(this),
      onWarningCallback: this.setOnWarningCallback.bind(this),
      onClipboardRemoteUpdateCallback: this.setOnClipboardRemoteUpdateCallback.bind(this),
      setScale: this.setScale.bind(this),
      ctrlAltDel: this.ctrlAltDel.bind(this),
      metaKey: this.metaKey.bind(this),
      ctrlC: this.ctrlC.bind(this),
      ctrlV: this.ctrlV.bind(this),
      shutdown: this.shutdown.bind(this),
      setKeyboardUnicodeMode: this.setKeyboardUnicodeMode.bind(this),
      setCursorStyleOverride: this.setCursorStyleOverride.bind(this),
      resize: this.resize.bind(this),
      setEnableClipboard: this.setEnableClipboard.bind(this),
      setEnableAutoClipboard: this.setEnableAutoClipboard.bind(this),
      saveRemoteClipboardData: this.saveRemoteClipboardData.bind(this),
      sendClipboardData: this.sendClipboardData.bind(this),
      pasteClipboardText: this.pasteClipboardText.bind(this),
      invokeExtension: this.invokeExtension.bind(this),
      enableFileTransfer: this.enableFileTransfer.bind(this),
      sendPointerMove: this.sendPointerMove.bind(this),
      sendPointerButton: this.sendPointerButton.bind(this),
      sendWheel: this.sendWheel.bind(this),
      sendKeyboardEvent: this.sendKeyboardEvent.bind(this),
      syncInputState: this.syncInputState.bind(this),
      releaseAllInputs: this.releaseAllInputs.bind(this),
      onCursorStyleCallback: this.setOnCursorStyleCallback.bind(this),
      renderCanvas: this.renderCanvas.bind(this)
    };
  }
}
const ns = vi(false);
function uo() {
  const s = vi([]);
  return {
    subscribe: s.subscribe,
    enqueue(e) {
      s.update((t) => [...t, e]);
    },
    shift() {
      let e;
      return s.update((t) => t.length == 0 ? t : (e = t[0], t.slice(1))), e;
    },
    length() {
      return bi(s).length;
    }
  };
}
const as = uo();
var j = /* @__PURE__ */ ((s) => (s[s.Full = 0] = "Full", s[s.TextOnly = 1] = "TextOnly", s[s.TextOnlyServerOnly = 2] = "TextOnlyServerOnly", s[s.None = 3] = "None", s))(j || {}), _i = /* @__PURE__ */ ((s) => (s[s.General = 0] = "General", s[s.WrongPassword = 1] = "WrongPassword", s[s.LogonFailure = 2] = "LogonFailure", s[s.AccessDenied = 3] = "AccessDenied", s[s.RDCleanPath = 4] = "RDCleanPath", s[s.ProxyConnect = 5] = "ProxyConnect", s[s.NegotiationFailure = 6] = "NegotiationFailure", s))(_i || {});
const ho = 100;
function oe(s) {
  throw {
    kind: () => _i.General,
    backtrace: () => s
  };
}
class fo {
  constructor(e, t) {
    __publicField(this, "remoteDesktopService");
    __publicField(this, "module");
    __publicField(this, "ClipboardApiSupported", j.None);
    __publicField(this, "lastClientClipboardItems", {});
    __publicField(this, "lastReceivedClipboardData", {});
    __publicField(this, "lastSentClipboardData", null);
    __publicField(this, "clipboardDataToSave", null);
    __publicField(this, "lastClipboardMonitorLoopError", null);
    // When true, the clipboard monitoring loop skips reading/sending clipboard updates.
    // Used to prevent the monitoring loop from clobbering an active file upload's
    // FormatList with a text/image clipboard update.
    __publicField(this, "monitoringSuppressed", false);
    // Firefox v126 and below does not support `navigator.clipboard.read` and `navigator.clipboard.write`.
    // So, we need to define specific methods to handle text-only clipboard.
    //
    // Also, Firefox v124 and below does not support `navigator.clipboard.readText`.
    // Because of this, we cannot read the data from the clipboard at all.
    __publicField(this, "ffClipboardDataToSave", null);
    this.remoteDesktopService = e, this.module = t;
  }
  /**
   * Suppress clipboard monitoring. While suppressed, the 100ms monitoring
   * loop will skip reading the local clipboard and sending updates to the
   * remote. This prevents the monitor from clobbering a file upload's
   * FormatList announcement with a text/image clipboard update.
   */
  suppressMonitoring() {
    this.monitoringSuppressed = true;
  }
  /**
   * Resume clipboard monitoring after a previous {@link suppressMonitoring} call.
   */
  resumeMonitoring() {
    this.monitoringSuppressed = false;
  }
  async initClipboard() {
    if (!window.isSecureContext) {
      this.remoteDesktopService.emitWarningEvent("Clipboard is available only in secure contexts (HTTPS).");
      return;
    }
    if (navigator.clipboard != null && (navigator.clipboard.read != null && navigator.clipboard.write != null ? this.ClipboardApiSupported = j.Full : navigator.clipboard.readText != null ? (this.ClipboardApiSupported = j.TextOnly, this.remoteDesktopService.emitWarningEvent(
      "Clipboard is limited to text-only data types due to an outdated browser version!"
    )) : navigator.clipboard.writeText != null && (this.ClipboardApiSupported = j.TextOnlyServerOnly, this.remoteDesktopService.emitWarningEvent(
      "Clipboard reading is not supported and writing is limited to text-only data types due to an outdated browser version!"
    ))), this.ClipboardApiSupported === j.Full)
      try {
        (await navigator.permissions.query({
          name: "clipboard-read"
        })).state === "denied" && (this.ClipboardApiSupported = j.TextOnly);
      } catch {
        this.ClipboardApiSupported = j.TextOnly;
      }
    if (this.ClipboardApiSupported === j.None) {
      this.remoteDesktopService.emitWarningEvent(
        "Clipboard is not supported due to an outdated browser version!"
      );
      return;
    }
    this.remoteDesktopService.setOnForceClipboardUpdate(this.onForceClipboardUpdate.bind(this)), this.ClipboardApiSupported === j.Full ? this.remoteDesktopService.autoClipboard ? (this.remoteDesktopService.setOnRemoteClipboardChanged(this.onRemoteClipboardChangedAutoMode.bind(this)), this.remoteDesktopService.sessionStartedObservable.subscribe((e) => {
      this.scheduleOnMonitorClipboardUpdate();
    })) : this.remoteDesktopService.setOnRemoteClipboardChanged(
      this.onRemoteClipboardChangedManualMode.bind(this)
    ) : this.remoteDesktopService.setOnRemoteClipboardChanged(this.ffOnRemoteClipboardChanged.bind(this));
  }
  // Copies clipboard content received from the server to the local clipboard.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async saveRemoteClipboardData() {
    if (this.ClipboardApiSupported !== j.Full)
      return await this.ffSaveRemoteClipboardData();
    this.clipboardDataToSave == null && oe("The server did not send the clipboard data.");
    try {
      const e = this.clipboardDataToRecord(this.clipboardDataToSave), t = new ClipboardItem(e);
      await navigator.clipboard.write([t]), this.clipboardDataToSave = null;
    } catch (e) {
      oe("Failed to write to the clipboard: " + e);
    }
  }
  // Sends local clipboard's content to the server.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async sendClipboardData() {
    if (this.ClipboardApiSupported !== j.Full)
      return await this.ffSendClipboardData();
    const e = await navigator.clipboard.read().catch((r) => {
      oe("Failed to read from the clipboard: " + r);
    });
    e.length == 0 && oe("The clipboard has no data.");
    const t = e[0];
    t.types.some((r) => r.startsWith("text/") || r.startsWith("image/png")) || oe("The clipboard has no data of supported type (text or image).");
    const i = new this.module.ClipboardData();
    for (const r of t.types) {
      const n = r.startsWith("text/"), l = await t.getType(r);
      n ? i.addText(r, await l.text()) : i.addBinary(r, new Uint8Array(await l.arrayBuffer()));
    }
    i.isEmpty() || (this.lastSentClipboardData = i, await this.remoteDesktopService.onClipboardChanged(i));
  }
  async pasteText(e) {
    if (!e)
      return;
    const t = new this.module.ClipboardData();
    t.addText("text/plain", e), t.isEmpty() || (this.lastSentClipboardData = t, await this.remoteDesktopService.onClipboardChanged(t));
  }
  scheduleOnMonitorClipboardUpdate() {
    setTimeout(this.onMonitorClipboard.bind(this), ho);
  }
  runWhenWindowFocused(e) {
    document.hasFocus() ? e() : as.enqueue(e);
  }
  // This function is required to convert `ClipboardData` to an object that can be used
  // with `ClipboardItem` API.
  clipboardDataToRecord(e) {
    const t = {};
    for (const i of e.items()) {
      const r = i.mimeType();
      t[r] = new Blob([i.value()], { type: r });
    }
    return t;
  }
  clipboardDataToClipboardItemsRecord(e) {
    const t = {};
    for (const i of e.items()) {
      const r = i.mimeType();
      t[r] = i.value();
    }
    return t;
  }
  // This callback is required to send initial clipboard state if available.
  onForceClipboardUpdate() {
    try {
      this.lastSentClipboardData ? this.remoteDesktopService.onClipboardChanged(this.lastSentClipboardData) : this.remoteDesktopService.onClipboardChangedEmpty();
    } catch (e) {
      console.error("Failed to send initial clipboard state: " + e);
    }
  }
  // This callback is required to update client clipboard state when remote side has changed.
  onRemoteClipboardChangedManualMode(e) {
    this.clipboardDataToSave = e, this.remoteDesktopService.emitClipboardRemoteUpdateEvent();
  }
  // This callback is required to update client clipboard state when remote side has changed.
  onRemoteClipboardChangedAutoMode(e) {
    try {
      const t = this.clipboardDataToRecord(e), i = new ClipboardItem(t);
      this.runWhenWindowFocused(() => {
        this.lastReceivedClipboardData = this.clipboardDataToClipboardItemsRecord(e), navigator.clipboard.write([i]);
      });
    } catch (t) {
      console.error("Failed to set client clipboard: " + t);
    }
  }
  // Called periodically to monitor clipboard changes
  async onMonitorClipboard() {
    let e = false;
    try {
      if (this.monitoringSuppressed || !document.hasFocus())
        return;
      const t = await navigator.clipboard.read();
      if (t.length == 0)
        return;
      const i = t[0];
      if (!i.types.some((l) => l.startsWith("text/") || l.startsWith("image/png")))
        return;
      const r = {};
      let n = true;
      for (const l of i.types) {
        const h = l.startsWith("text/"), m = await i.getType(l), f = h ? await m.text() : new Uint8Array(await m.arrayBuffer()), p = h ? function(o, d) {
          return o === d;
        } : function(o, d) {
          return !(o instanceof Uint8Array) || !(d instanceof Uint8Array) ? false : o.length === d.length && o.every((c, a) => c === d[a]);
        }, k = this.lastClientClipboardItems[l];
        p(k, f) || (p(this.lastReceivedClipboardData[l], f) ? this.lastClientClipboardItems[l] = this.lastReceivedClipboardData[l] : n = false), r[l] = f;
      }
      if (!n) {
        this.lastClientClipboardItems = r;
        const l = new this.module.ClipboardData();
        Object.entries(r).forEach(([h, m]) => {
          m != null && (h.startsWith("text/") && typeof m == "string" ? l.addText(h, m) : h.startsWith("image/") && m instanceof Uint8Array && l.addBinary(h, m));
        }), l.isEmpty() || (this.lastSentClipboardData = l, await this.remoteDesktopService.onClipboardChanged(l));
      }
    } catch (t) {
      if (t instanceof DOMException && t.name === "NotAllowedError") {
        console.warn("Clipboard monitoring disabled: browser requires user activation for clipboard read."), this.remoteDesktopService.setOnRemoteClipboardChanged(
          this.onRemoteClipboardChangedManualMode.bind(this)
        ), e = true;
        return;
      }
      t instanceof Error && ((this.lastClipboardMonitorLoopError === null || this.lastClipboardMonitorLoopError.toString() !== t.toString()) && console.error("Clipboard monitoring error: " + t), this.lastClipboardMonitorLoopError = t);
    } finally {
      !e && !bi(ns) && this.scheduleOnMonitorClipboardUpdate();
    }
  }
  // This function is required to retrieve the text data from the `ClipboardData`.
  ffRetrieveTextData(e) {
    for (const t of e.items())
      if (t.mimeType().startsWith("text/")) {
        const i = t.value();
        if (typeof i == "string") return i;
      }
    return "";
  }
  // Firefox specific function.
  // This callback is required to update client clipboard state when remote side has changed.
  ffOnRemoteClipboardChanged(e) {
    const t = this.ffRetrieveTextData(e);
    t !== "" && (this.ffClipboardDataToSave = t, this.remoteDesktopService.emitClipboardRemoteUpdateEvent());
  }
  // Firefox specific function. We are using text-only clipboard API here.
  //
  // Copies clipboard content received from the server to the local clipboard.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async ffSaveRemoteClipboardData() {
    this.ffClipboardDataToSave == null && oe("The server did not send the clipboard data.");
    try {
      await navigator.clipboard.writeText(this.ffClipboardDataToSave), this.ffClipboardDataToSave = null;
    } catch (e) {
      oe("Failed to write to the clipboard: " + e);
    }
  }
  // Firefox specific function. We are using text-only clipboard API here.
  //
  // Sends local clipboard's content to the server.
  // Returns the result of the operation. On failure, it additionally raises an error session event.
  async ffSendClipboardData() {
    this.ClipboardApiSupported !== j.TextOnly && oe("The browser does not support clipboard read.");
    const e = await navigator.clipboard.readText().catch((i) => {
      oe("Failed to read from the clipboard: " + i);
    });
    e.length == 0 && oe("The clipboard has no data.");
    const t = new this.module.ClipboardData();
    t.addText("text/plain", e), t.isEmpty() || (this.lastSentClipboardData = t, await this.remoteDesktopService.onClipboardChanged(t));
  }
}
const yo = 4;
function st(s, e) {
  return !!s && !!e && s.width === e.width && s.height === e.height;
}
class mo {
  constructor(e, t = {}) {
    __publicField(this, "intervalMs");
    __publicField(this, "retryMs");
    __publicField(this, "maxAttempts");
    __publicField(this, "slowRetryMs");
    __publicField(this, "now");
    __publicField(this, "setTimer");
    __publicField(this, "clearTimer");
    __publicField(this, "wanted", null);
    __publicField(this, "guest", null);
    __publicField(this, "declined", null);
    __publicField(this, "recent", []);
    __publicField(this, "attempts", 0);
    __publicField(this, "lastSentAt", Number.NEGATIVE_INFINITY);
    __publicField(this, "sendTimer", null);
    __publicField(this, "retryTimer", null);
    __publicField(this, "disposed", false);
    this.send = e, this.intervalMs = t.intervalMs ?? 500, this.retryMs = t.retryMs ?? 2e3, this.maxAttempts = t.maxAttempts ?? 5, this.slowRetryMs = t.slowRetryMs ?? 5e3, this.now = t.now ?? (() => Date.now()), this.setTimer = t.setTimer ?? ((i, r) => setTimeout(i, r)), this.clearTimer = t.clearTimer ?? ((i) => clearTimeout(i));
  }
  /** The container now wants `wanted`; the guest currently has `guest`. */
  update(e, t) {
    st(this.wanted, e) || (this.attempts = 0), this.wanted = { ...e }, this.guest = { ...t }, this.pump();
  }
  /** The guest finished a resize and now has `size`. */
  guestResized(e) {
    this.guest = { ...e }, this.cancelRetry(), !this.recent.some((t) => st(t, e)) && this.wanted && !st(this.wanted, e) && (this.declined = { ...this.wanted }), this.pump();
  }
  dispose() {
    this.disposed = true, this.cancelSend(), this.cancelRetry();
  }
  pump() {
    const e = this.wanted;
    if (this.disposed || !e || !this.guest)
      return;
    if (st(e, this.guest)) {
      this.cancelSend(), this.cancelRetry(), this.attempts = 0;
      return;
    }
    if (st(e, this.declined))
      return;
    const t = this.lastSentAt + this.intervalMs - this.now();
    if (t > 0) {
      this.sendTimer === null && (this.sendTimer = this.setTimer(() => {
        this.sendTimer = null, this.pump();
      }, t));
      return;
    }
    this.attempts += 1, this.lastSentAt = this.now(), this.recent = [{ ...e }, ...this.recent].slice(0, yo), this.send({ ...e }), this.cancelRetry(), this.retryTimer = this.setTimer(
      () => {
        this.retryTimer = null, this.pump();
      },
      this.attempts < this.maxAttempts ? this.retryMs : this.slowRetryMs
    );
  }
  cancelSend() {
    this.sendTimer !== null && (this.clearTimer(this.sendTimer), this.sendTimer = null);
  }
  cancelRetry() {
    this.retryTimer !== null && (this.clearTimer(this.retryTimer), this.retryTimer = null);
  }
}
var po = (s, e) => e(s, true), ko = (s, e) => e(s, false), vo = (s) => s.preventDefault(), bo = /* @__PURE__ */ Dr('<div class="svelte-1103xra"><div><div class="screen-viewer svelte-1103xra"><canvas id="renderer" tabindex="0" class="svelte-1103xra"></canvas></div></div></div>');
const wo = {
  hash: "svelte-1103xra",
  code: ".screen-wrapper.svelte-1103xra {position:relative;}.capturing-inputs.svelte-1103xra {outline:1px solid rgba(0, 97, 166, 0.7);outline-offset:-1px;}canvas.svelte-1103xra {width:100%;height:100%;}.svelte-1103xra::selection {background-color:transparent;}.screen-wrapper.hidden.svelte-1103xra {pointer-events:none !important;position:absolute !important;visibility:hidden;height:100%;width:100%;transform:translate(-100%, -100%);}"
};
function Ei(s, e) {
  di(e, true), Or(s, wo);
  let t = ze(e, "scale"), i = ze(e, "verbose"), r = ze(e, "flexcenter"), n = ze(e, "module"), l = ze(e, "dynamicresize"), h = ze(e, "dynamicresizemax"), m = Ht(false), f = () => {
    var _a2, _b3;
    return N.info(`
            capturingInputs: ${document.activeElement === o}
            current active element: ${document.activeElement}
        `), ((_b3 = (_a2 = document.activeElement) == null ? void 0 : _a2.shadowRoot) == null ? void 0 : _b3.firstElementChild) === p;
  }, p, k, o, d = Ht(""), c = Ht(""), a = new z(n()), y = new fo(a, n()), $ = new lo(a, y), A = ue.Fit;
  function v(u) {
    f() && De(u);
  }
  function g() {
    dt(), ut(), window.addEventListener("keydown", v, false), window.addEventListener("keypress", v, false), window.addEventListener("keyup", v, false), window.addEventListener("focus", Ge), window.addEventListener("blur", et), document.addEventListener("visibilitychange", mt), document.addEventListener("fullscreenchange", F);
  }
  function F() {
    K(m) && (Q("100%", "100%", "hidden"), setTimeout(
      () => {
        H(t()), pe();
      },
      150
    ));
  }
  function I() {
    r() === "true" && (p.style.flexGrow = "", p.style.display = "", p.style.justifyContent = "", p.style.alignItems = "");
  }
  function me(u) {
    r() === "true" && (p.style.flexGrow = "1", p.style.display = "flex", p.style.justifyContent = "center", p.style.alignItems = "center");
  }
  function _e2(u, M, O) {
    let D = `height: ${u}; width: ${M}`;
    D = `${D}; max-height: ${u}; max-width: ${M}; min-height: ${u}; min-width: ${M}`, X(d, Ae(D));
  }
  function Q(u, M, O) {
    X(c, `height: ${u}; width: ${M}; overflow: ${O}`);
  }
  let se, Ye = false;
  const Pe = new mo((u) => a.resizeDynamic(u.width, u.height));
  function Ee(u, M, O) {
    const D = Math.max(M, Math.min(O, Math.floor(u)));
    return D % 2 === 0 ? D : D - 1;
  }
  function Fe() {
    const u = /^(\d+)x(\d+)$/.exec(h() ?? "");
    return u ? {
      width: Number(u[1]),
      height: Number(u[2])
    } : { width: 8192, height: 8192 };
  }
  function pe() {
    const u = Ne();
    if (l() !== "true" || !K(m) || !Ye || u === null)
      return;
    const M = Fe();
    Pe.update(
      {
        width: Ee(u.x, 200, M.width),
        height: Ee(u.y, 200, M.height)
      },
      { width: o.width, height: o.height }
    );
  }
  const Se = (u) => {
    H(t()), pe();
  };
  function $e() {
    var _a2;
    const u = (_a2 = k == null ? void 0 : k.getRootNode) == null ? void 0 : _a2.call(k), M = u && "host" in u ? u.host : void 0;
    !M || typeof ResizeObserver > "u" || (se = new ResizeObserver(() => {
      H(t()), pe();
    }), se.observe(M));
  }
  function dt() {
    a.resizeObservable.subscribe((u) => {
      N.info(`Resize canvas to: ${u.desktopSize.width}x${u.desktopSize.height}`), o.width = u.desktopSize.width, o.height = u.desktopSize.height, Ye = true, H(t()), pe();
    });
  }
  function ut() {
    window.addEventListener("resize", Se), $e(), a.scaleObservable.subscribe((u) => {
      N.info("Change scale!"), H(u);
    }), a.dynamicResizeObservable.subscribe((u) => {
      N.info(`Dynamic resize requested: ${u.width}x${u.height}`), H(t());
    }), a.changeVisibilityObservable.subscribe((u) => {
      X(m, Ae(u)), u && (Q("100%", "100%", "hidden"), setTimeout(
        () => {
          H(t()), pe();
        },
        150
      ));
    });
  }
  function zt() {
    Pe.guestResized({ width: o.width, height: o.height }), H(A), pe();
  }
  function H(u) {
    if (I(), K(m)) {
      if (l() === "true") {
        A = ue.Fit, Ke();
        return;
      }
      switch (u) {
        case "fit":
        case ue.Fit:
          N.info("Size to fit"), A = ue.Fit, t("fit"), Ke();
          break;
        case "full":
        case ue.Full:
          N.info("Size to full"), A = ue.Full, Xe(), t("full");
          break;
        case "real":
        case ue.Real:
          N.info("Size to real"), A = ue.Real, Ze(), t("real");
          break;
      }
    }
  }
  function Xe() {
    const u = Ie(), M = u.x, O = u.y;
    let D = o.width, P = o.height;
    const R = Math.min(M / o.width, O / o.height);
    D = D * R, P = P * R, Q(`${O}px`, `${M}px`, "hidden"), D = D > 0 ? D : 0, P = P > 0 ? P : 0, _e2(`${P}px`, `${D}px`);
  }
  function Ke(u = false) {
    const M = Ie(), O = M.x, D = M.y;
    let P = o.width, R = o.height;
    if (!u || O < o.width || D < o.height) {
      const le = Math.min(O / o.width, D / o.height);
      P = P * le, R = R * le;
    }
    P = P > 0 ? P : 0, R = R > 0 ? R : 0, Q("initial", "initial", "hidden"), _e2(`${R}px`, `${P}px`), me();
  }
  function Ze() {
    const u = Ie(), M = u.x, O = u.y;
    M < o.width || O < o.height ? Q(`${Math.min(O, o.height)}px`, `${Math.min(M, o.width)}px`, "auto") : Q("initial", "initial", "initial"), _e2(`${o.height}px`, `${o.width}px`), me();
  }
  function ht(u) {
    const M = o == null ? void 0 : o.getBoundingClientRect(), O = (o == null ? void 0 : o.width) / M.width, D = (o == null ? void 0 : o.height) / M.height, P = {
      x: Math.round((u.clientX - M.left) * O),
      y: Math.round((u.clientY - M.top) * D)
    };
    a.updateMousePosition(P);
  }
  function ke(u, M) {
    a.mouseButtonState(u, M, true);
  }
  function Je(u) {
    a.mouseWheel(u);
  }
  function Te(u) {
    o.focus({ preventScroll: true }), a.mouseIn(u);
  }
  function ft(u) {
    a.mouseOut(u);
  }
  function De(u) {
    return a.sendKeyboardEvent(u), true;
  }
  function Qe() {
    const u = window, M = document, O = M.documentElement, D = M.getElementsByTagName("body")[0], P = u.innerWidth ?? O.clientWidth ?? D.clientWidth, R = u.innerHeight ?? O.clientHeight ?? D.clientHeight;
    return { x: P, y: R };
  }
  function Ne() {
    var _a2;
    const u = (_a2 = k == null ? void 0 : k.getRootNode) == null ? void 0 : _a2.call(k), M = u && "host" in u ? u.host : void 0;
    return M && M.clientWidth > 0 && M.clientHeight > 0 ? { x: M.clientWidth, y: M.clientHeight } : null;
  }
  function Ie() {
    return Ne() ?? Qe();
  }
  async function yt() {
    N.info("Start canvas initialization..."), o.width = 800, o.height = 600, a.setCanvas(o), a.setOnCanvasResized(zt), g();
    let u = {
      irgUserInteraction: $.getExposedFunctions()
    };
    N.info("Component ready"), N.info("Dispatching ready event"), p.dispatchEvent(new CustomEvent("ready", {
      detail: u,
      bubbles: true,
      composed: true
    }));
  }
  function Ge() {
    var _a2;
    try {
      for (; as.length() > 0; )
        (_a2 = as.shift()) == null ? void 0 : _a2();
    } catch (u) {
      console.error("Failed to run the function queued for execution when the window received focus: " + u);
    }
  }
  function et() {
    a.focusLost();
  }
  function mt() {
    document.visibilityState === "hidden" && a.focusLost();
  }
  ki(async () => {
    ns.set(false), N.verbose = i() === "true", N.info("Dom ready"), await yt(), await y.initClipboard();
  }), Kr(() => {
    window.removeEventListener("resize", Se), window.removeEventListener("keydown", v, false), window.removeEventListener("keypress", v, false), window.removeEventListener("keyup", v, false), window.removeEventListener("focus", Ge), window.removeEventListener("blur", et), document.removeEventListener("visibilitychange", mt), document.removeEventListener("fullscreenchange", F), se == null ? void 0 : se.disconnect(), Pe.dispose(), ns.set(true);
  });
  var ce = bo(), ve = Vt(ce);
  let be;
  var tt = Vt(ve), q = Vt(tt);
  return q.__mousemove = ht, q.__mousedown = [po, ke], q.__mouseup = [ko, ke], q.__contextmenu = [vo], jt(q, (u) => o = u, () => o), qt(tt), qt(ve), jt(ve, (u) => k = u, () => k), qt(ce), jt(ce, (u) => p = u, () => p), vr(() => {
    be = Fr(ve, 1, `screen-wrapper scale-${t() ?? ""}`, "svelte-1103xra", be, {
      hidden: !K(m),
      "capturing-inputs": f
    }), xs(ve, "style", K(c)), xs(tt, "style", K(d));
  }), vt("mouseleave", q, (u) => {
    ft(u);
  }), vt("mouseenter", q, (u) => {
    Te(u);
  }), vt("wheel", q, Je), vt("selectstart", q, (u) => {
    u.preventDefault();
  }), yi(s, ce), ui({
    get scale() {
      return t();
    },
    set scale(u) {
      t(u), Re();
    },
    get verbose() {
      return i();
    },
    set verbose(u) {
      i(u), Re();
    },
    get flexcenter() {
      return r();
    },
    set flexcenter(u) {
      r(u), Re();
    },
    get module() {
      return n();
    },
    set module(u) {
      n(u), Re();
    },
    get dynamicresize() {
      return l();
    },
    set dynamicresize(u) {
      l(u), Re();
    },
    get dynamicresizemax() {
      return h();
    },
    set dynamicresizemax(u) {
      h(u), Re();
    }
  });
}
Sr([
  "mousemove",
  "mousedown",
  "mouseup",
  "contextmenu"
]);
customElements.define("iron-remote-desktop", zr(
  Ei,
  {
    scale: {},
    verbose: {},
    flexcenter: {},
    module: {},
    dynamicresize: {},
    dynamicresizemax: {}
  },
  [],
  [],
  false,
  (s) => class extends s {
    constructor() {
      super(), this.attachShadow({ mode: "open", delegatesFocus: true });
    }
  }
));
const go = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ei
}, Symbol.toStringTag, { value: "Module" }));
export {
  ao as Config,
  co as ConfigBuilder,
  go as default
};
