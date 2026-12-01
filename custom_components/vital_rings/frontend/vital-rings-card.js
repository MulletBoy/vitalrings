var W = globalThis, dt = W.ShadowRoot && (W.ShadyCSS === void 0 || W.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ut = /* @__PURE__ */ Symbol(), $t = /* @__PURE__ */ new WeakMap(), Lt = class {
  constructor(t, e, r) {
    if (this._$cssResult$ = !0, r !== ut) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (dt && t === void 0) {
      const r = e !== void 0 && e.length === 1;
      r && (t = $t.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), r && $t.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
}, re = (t) => new Lt(typeof t == "string" ? t : t + "", void 0, ut), se = (t, ...e) => {
  const r = t.length === 1 ? t[0] : e.reduce((s, i, a) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + t[a + 1], t[0]);
  return new Lt(r, t, ut);
}, ie = (t, e) => {
  if (dt) t.adoptedStyleSheets = e.map((r) => r instanceof CSSStyleSheet ? r : r.styleSheet);
  else for (const r of e) {
    const s = document.createElement("style"), i = W.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = r.cssText, t.appendChild(s);
  }
}, wt = dt ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let r = "";
  for (const s of e.cssRules) r += s.cssText;
  return re(r);
})(t) : t, { is: ae, defineProperty: ne, getOwnPropertyDescriptor: oe, getOwnPropertyNames: le, getOwnPropertySymbols: he, getPrototypeOf: ce } = Object, K = globalThis, xt = K.trustedTypes, de = xt ? xt.emptyScript : "", ue = K.reactiveElementPolyfillSupport, B = (t, e) => t, nt = {
  toAttribute(t, e) {
    switch (e) {
      case Boolean:
        t = t ? de : null;
        break;
      case Object:
      case Array:
        t = t == null ? t : JSON.stringify(t);
    }
    return t;
  },
  fromAttribute(t, e) {
    let r = t;
    switch (e) {
      case Boolean:
        r = t !== null;
        break;
      case Number:
        r = t === null ? null : Number(t);
        break;
      case Object:
      case Array:
        try {
          r = JSON.parse(t);
        } catch {
          r = null;
        }
    }
    return r;
  }
}, Ft = (t, e) => !ae(t, e), kt = {
  attribute: !0,
  type: String,
  converter: nt,
  reflect: !1,
  useDefault: !1,
  hasChanged: Ft
};
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), K.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var N = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = kt) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const r = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(t, r, e);
      s !== void 0 && ne(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, r) {
    const { get: s, set: i } = oe(this.prototype, t) ?? {
      get() {
        return this[e];
      },
      set(a) {
        this[e] = a;
      }
    };
    return {
      get: s,
      set(a) {
        const o = s?.call(this);
        i?.call(this, a), this.requestUpdate(t, o, r);
      },
      configurable: !0,
      enumerable: !0
    };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? kt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(B("elementProperties"))) return;
    const t = ce(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(B("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(B("properties"))) {
      const e = this.properties, r = [...le(e), ...he(e)];
      for (const s of r) this.createProperty(s, e[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [r, s] of e) this.elementProperties.set(r, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, r] of this.elementProperties) {
      const s = this._$Eu(e, r);
      s !== void 0 && this._$Eh.set(s, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const r = new Set(t.flat(1 / 0).reverse());
      for (const s of r) e.unshift(wt(s));
    } else t !== void 0 && e.push(wt(t));
    return e;
  }
  static _$Eu(t, e) {
    const r = e.attribute;
    return r === !1 ? void 0 : typeof r == "string" ? r : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const r of e.keys()) this.hasOwnProperty(r) && (t.set(r, this[r]), delete this[r]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ie(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, r) {
    this._$AK(t, r);
  }
  _$ET(t, e) {
    const r = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, r);
    if (s !== void 0 && r.reflect === !0) {
      const i = (r.converter?.toAttribute !== void 0 ? r.converter : nt).toAttribute(e, r.type);
      this._$Em = t, i == null ? this.removeAttribute(s) : this.setAttribute(s, i), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const r = this.constructor, s = r._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const i = r.getPropertyOptions(s), a = typeof i.converter == "function" ? { fromAttribute: i.converter } : i.converter?.fromAttribute !== void 0 ? i.converter : nt;
      this._$Em = s;
      const o = a.fromAttribute(e, i.type);
      this[s] = o ?? this._$Ej?.get(s) ?? o, this._$Em = null;
    }
  }
  requestUpdate(t, e, r, s = !1, i) {
    if (t !== void 0) {
      const a = this.constructor;
      if (s === !1 && (i = this[t]), r ??= a.getPropertyOptions(t), !((r.hasChanged ?? Ft)(i, e) || r.useDefault && r.reflect && i === this._$Ej?.get(t) && !this.hasAttribute(a._$Eu(t, r)))) return;
      this.C(t, e, r);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: r, reflect: s, wrapped: i }, a) {
    r && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, a ?? e ?? this[t]), i !== !0 || a !== void 0) || (this._$AL.has(t) || (this.hasUpdated || r || (e = void 0), this._$AL.set(t, e)), s === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [s, i] of this._$Ep) this[s] = i;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [s, i] of r) {
        const { wrapped: a } = i, o = this[s];
        a !== !0 || this._$AL.has(s) || o === void 0 || this.C(s, void 0, i, o);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((r) => r.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (r) {
      throw t = !1, this._$EM(), r;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
N.elementStyles = [], N.shadowRootOptions = { mode: "open" }, N[B("elementProperties")] = /* @__PURE__ */ new Map(), N[B("finalized")] = /* @__PURE__ */ new Map(), ue?.({ ReactiveElement: N }), (K.reactiveElementVersions ??= []).push("2.1.2");
var pt = globalThis, At = (t) => t, Y = pt.trustedTypes, St = Y ? Y.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, It = "$lit$", k = `lit$${Math.random().toFixed(9).slice(2)}$`, Vt = "?" + k, pe = `<${Vt}>`, M = document, L = () => M.createComment(""), F = (t) => t === null || typeof t != "object" && typeof t != "function", gt = Array.isArray, ge = (t) => gt(t) || typeof t?.[Symbol.iterator] == "function", tt = `[ 	
\f\r]`, z = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Et = /-->/g, Ct = />/g, S = RegExp(`>|${tt}(?:([^\\s"'>=/]+)(${tt}*=${tt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Rt = /'/g, Mt = /"/g, jt = /^(?:script|style|textarea|title)$/i, vt = (t) => (e, ...r) => ({
  _$litType$: t,
  strings: e,
  values: r
}), d = vt(1), Z = vt(2), Je = vt(3), T = /* @__PURE__ */ Symbol.for("lit-noChange"), h = /* @__PURE__ */ Symbol.for("lit-nothing"), Tt = /* @__PURE__ */ new WeakMap(), R = M.createTreeWalker(M, 129);
function Wt(t, e) {
  if (!gt(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return St !== void 0 ? St.createHTML(e) : e;
}
var ve = (t, e) => {
  const r = t.length - 1, s = [];
  let i, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = z;
  for (let n = 0; n < r; n++) {
    const l = t[n];
    let g, v, u = -1, b = 0;
    for (; b < l.length && (o.lastIndex = b, v = o.exec(l), v !== null); ) b = o.lastIndex, o === z ? v[1] === "!--" ? o = Et : v[1] !== void 0 ? o = Ct : v[2] !== void 0 ? (jt.test(v[2]) && (i = RegExp("</" + v[2], "g")), o = S) : v[3] !== void 0 && (o = S) : o === S ? v[0] === ">" ? (o = i ?? z, u = -1) : v[1] === void 0 ? u = -2 : (u = o.lastIndex - v[2].length, g = v[1], o = v[3] === void 0 ? S : v[3] === '"' ? Mt : Rt) : o === Mt || o === Rt ? o = S : o === Et || o === Ct ? o = z : (o = S, i = void 0);
    const _ = o === S && t[n + 1].startsWith("/>") ? " " : "";
    a += o === z ? l + pe : u >= 0 ? (s.push(g), l.slice(0, u) + It + l.slice(u) + k + _) : l + k + (u === -2 ? n : _);
  }
  return [Wt(t, a + (t[r] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
}, ot = class Yt {
  constructor({ strings: e, _$litType$: r }, s) {
    let i;
    this.parts = [];
    let a = 0, o = 0;
    const n = e.length - 1, l = this.parts, [g, v] = ve(e, r);
    if (this.el = Yt.createElement(g, s), R.currentNode = this.el.content, r === 2 || r === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (i = R.nextNode()) !== null && l.length < n; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const u of i.getAttributeNames()) if (u.endsWith(It)) {
          const b = v[o++], _ = i.getAttribute(u).split(k), y = /([.?@])?(.*)/.exec(b);
          l.push({
            type: 1,
            index: a,
            name: y[2],
            strings: _,
            ctor: y[1] === "." ? _e : y[1] === "?" ? me : y[1] === "@" ? be : X
          }), i.removeAttribute(u);
        } else u.startsWith(k) && (l.push({
          type: 6,
          index: a
        }), i.removeAttribute(u));
        if (jt.test(i.tagName)) {
          const u = i.textContent.split(k), b = u.length - 1;
          if (b > 0) {
            i.textContent = Y ? Y.emptyScript : "";
            for (let _ = 0; _ < b; _++) i.append(u[_], L()), R.nextNode(), l.push({
              type: 2,
              index: ++a
            });
            i.append(u[b], L());
          }
        }
      } else if (i.nodeType === 8) if (i.data === Vt) l.push({
        type: 2,
        index: a
      });
      else {
        let u = -1;
        for (; (u = i.data.indexOf(k, u + 1)) !== -1; ) l.push({
          type: 7,
          index: a
        }), u += k.length - 1;
      }
      a++;
    }
  }
  static createElement(e, r) {
    const s = M.createElement("template");
    return s.innerHTML = e, s;
  }
};
function D(t, e, r = t, s) {
  if (e === T) return e;
  let i = s !== void 0 ? r._$Co?.[s] : r._$Cl;
  const a = F(e) ? void 0 : e._$litDirective$;
  return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(t), i._$AT(t, r, s)), s !== void 0 ? (r._$Co ??= [])[s] = i : r._$Cl = i), i !== void 0 && (e = D(t, i._$AS(t, e.values), i, s)), e;
}
var fe = class {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: r } = this._$AD, s = (t?.creationScope ?? M).importNode(e, !0);
    R.currentNode = s;
    let i = R.nextNode(), a = 0, o = 0, n = r[0];
    for (; n !== void 0; ) {
      if (a === n.index) {
        let l;
        n.type === 2 ? l = new ft(i, i.nextSibling, this, t) : n.type === 1 ? l = new n.ctor(i, n.name, n.strings, this, t) : n.type === 6 && (l = new ye(i, this, t)), this._$AV.push(l), n = r[++o];
      }
      a !== n?.index && (i = R.nextNode(), a++);
    }
    return R.currentNode = M, s;
  }
  p(t) {
    let e = 0;
    for (const r of this._$AV) r !== void 0 && (r.strings !== void 0 ? (r._$AI(t, r, e), e += r.strings.length - 2) : r._$AI(t[e])), e++;
  }
}, ft = class Zt {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, r, s, i) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = e, this._$AB = r, this._$AM = s, this.options = i, this._$Cv = i?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const r = this._$AM;
    return r !== void 0 && e?.nodeType === 11 && (e = r.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, r = this) {
    e = D(this, e, r), F(e) ? e === h || e == null || e === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : e !== this._$AH && e !== T && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ge(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== h && F(this._$AH) ? this._$AA.nextSibling.data = e : this.T(M.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: r, _$litType$: s } = e, i = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = ot.createElement(Wt(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === i) this._$AH.p(r);
    else {
      const a = new fe(i, this), o = a.u(this.options);
      a.p(r), this.T(o), this._$AH = a;
    }
  }
  _$AC(e) {
    let r = Tt.get(e.strings);
    return r === void 0 && Tt.set(e.strings, r = new ot(e)), r;
  }
  k(e) {
    gt(this._$AH) || (this._$AH = [], this._$AR());
    const r = this._$AH;
    let s, i = 0;
    for (const a of e) i === r.length ? r.push(s = new Zt(this.O(L()), this.O(L()), this, this.options)) : s = r[i], s._$AI(a), i++;
    i < r.length && (this._$AR(s && s._$AB.nextSibling, i), r.length = i);
  }
  _$AR(e = this._$AA.nextSibling, r) {
    for (this._$AP?.(!1, !0, r); e !== this._$AB; ) {
      const s = At(e).nextSibling;
      At(e).remove(), e = s;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}, X = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, r, s, i) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = i, r.length > 2 || r[0] !== "" || r[1] !== "" ? (this._$AH = Array(r.length - 1).fill(/* @__PURE__ */ new String()), this.strings = r) : this._$AH = h;
  }
  _$AI(t, e = this, r, s) {
    const i = this.strings;
    let a = !1;
    if (i === void 0) t = D(this, t, e, 0), a = !F(t) || t !== this._$AH && t !== T, a && (this._$AH = t);
    else {
      const o = t;
      let n, l;
      for (t = i[0], n = 0; n < i.length - 1; n++) l = D(this, o[r + n], e, n), l === T && (l = this._$AH[n]), a ||= !F(l) || l !== this._$AH[n], l === h ? t = h : t !== h && (t += (l ?? "") + i[n + 1]), this._$AH[n] = l;
    }
    a && !s && this.j(t);
  }
  j(t) {
    t === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}, _e = class extends X {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === h ? void 0 : t;
  }
}, me = class extends X {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== h);
  }
}, be = class extends X {
  constructor(t, e, r, s, i) {
    super(t, e, r, s, i), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = D(this, t, e, 0) ?? h) === T) return;
    const r = this._$AH, s = t === h && r !== h || t.capture !== r.capture || t.once !== r.once || t.passive !== r.passive, i = t !== h && (r === h || s);
    s && this.element.removeEventListener(this.name, this, r), i && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}, ye = class {
  constructor(t, e, r) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = r;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    D(this, t);
  }
}, $e = pt.litHtmlPolyfillSupport;
$e?.(ot, ft), (pt.litHtmlVersions ??= []).push("3.3.3");
var we = (t, e, r) => {
  const s = r?.renderBefore ?? e;
  let i = s._$litPart$;
  if (i === void 0) {
    const a = r?.renderBefore ?? null;
    s._$litPart$ = i = new ft(e.insertBefore(L(), a), a, void 0, r ?? {});
  }
  return i._$AI(t), i;
}, _t = globalThis, O = class extends N {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = we(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return T;
  }
};
O._$litElement$ = !0, O.finalized = !0, _t.litElementHydrateSupport?.({ LitElement: O });
var xe = _t.litElementPolyfillSupport;
xe?.({ LitElement: O });
(_t.litElementVersions ??= []).push("4.2.2");
var ke = {
  ATTRIBUTE: 1,
  CHILD: 2,
  PROPERTY: 3,
  BOOLEAN_ATTRIBUTE: 4,
  EVENT: 5,
  ELEMENT: 6
}, Ae = (t) => (...e) => ({
  _$litDirective$: t,
  values: e
}), Se = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, e, r) {
    this._$Ct = t, this._$AM = e, this._$Ci = r;
  }
  _$AS(t, e) {
    return this.update(t, e);
  }
  update(t, e) {
    return this.render(...e);
  }
}, Gt = "important", Ee = " !" + Gt, Ce = Ae(class extends Se {
  constructor(t) {
    if (super(t), t.type !== ke.ATTRIBUTE || t.name !== "style" || t.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(t) {
    return Object.keys(t).reduce((e, r) => {
      const s = t[r];
      return s == null ? e : e + `${r = r.includes("-") ? r : r.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${s};`;
    }, "");
  }
  update(t, [e]) {
    const { style: r } = t.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(e)), this.render(e);
    for (const s of this.ft) e[s] ?? (this.ft.delete(s), s.includes("-") ? r.removeProperty(s) : r[s] = null);
    for (const s in e) {
      const i = e[s];
      if (i != null) {
        this.ft.add(s);
        const a = typeof i == "string" && i.endsWith(Ee);
        s.includes("-") || a ? r.setProperty(s, a ? i.slice(0, -11) : i, a ? Gt : "") : r[s] = i;
      }
    }
    return T;
  }
}), Re = 2.2046226218;
function lt(t) {
  if (t == null || t === "") return null;
  const e = Number(t);
  return Number.isFinite(e) ? e : null;
}
function p(t, e = "value") {
  return t ? lt(t[e]) : null;
}
function f(t, e = 0) {
  return t === null ? "--" : t.toFixed(e);
}
function Ht(t, e) {
  const r = t ? Date.parse(t) : NaN;
  if (!Number.isFinite(r)) return null;
  const s = Math.max(0, Math.round((e - r) / 6e4));
  return s < 1 ? "now" : s < 60 ? `${s}m` : s < 2880 ? `${Math.round(s / 60)}h` : `${Math.round(s / 1440)}d`;
}
function Me(t, e) {
  const r = t ? Date.parse(t) : NaN;
  return Number.isFinite(r) ? Math.max(0, (e - r) / 6e4) : null;
}
function J(t, e, r, s) {
  try {
    return t.toLocaleString(e, {
      ...r,
      timeZone: s
    });
  } catch {
    return t.toLocaleString(e, r);
  }
}
function I(t, e, r) {
  return J(new Date(t), e, {
    hour: "numeric",
    minute: "2-digit"
  }, r);
}
function et(t, e, r) {
  return J(new Date(t), e, { weekday: "short" }, r);
}
function Nt(t, e, r) {
  return J(new Date(t), e, {
    day: "numeric",
    month: "short",
    year: "numeric"
  }, r);
}
function Ot(t, e, r) {
  return J(new Date(t), e, {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit"
  }, r);
}
function Te(t, e) {
  try {
    const r = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      hourCycle: "h23",
      timeZone: e
    }).format(new Date(t));
    return Number(r) % 24;
  } catch {
    return new Date(t).getHours();
  }
}
function He(t) {
  const e = (typeof t == "string" ? t : "").replace(/[_-]+/g, " ").trim().slice(0, 40);
  return e ? e.charAt(0).toUpperCase() + e.slice(1) : "Workout";
}
function Ne(t) {
  const e = Math.round(Math.abs(t));
  return e < 60 ? `${e} min` : `${Math.floor(e / 60)}h ${String(e % 60).padStart(2, "0")}m`;
}
function Oe(t, e) {
  if (!e) return `${Math.round(t * 100)} cm`;
  const r = Math.round(t / 0.0254);
  return `${Math.floor(r / 12)} ft ${r % 12} in`;
}
var De = [
  1,
  2,
  2.5,
  5
];
function Pe(t, e, r = 1) {
  if (!Number.isFinite(t) || !Number.isFinite(e) || e < t) return {
    bottom: 0,
    top: 1
  };
  if (e - t < r) {
    const a = (t + e) / 2;
    t = a - r / 2, e = a + r / 2;
  }
  const s = e - t, i = 10 ** Math.floor(Math.log10(s / 8));
  for (const a of [i, i * 10]) for (const o of De) {
    const n = o * a, l = Math.floor(t / n + 1e-9) * n;
    let g = Math.ceil((e - l) / n - 1e-9);
    if (g % 2 && (g += 1), g <= 8) return {
      bottom: l,
      top: l + g * n
    };
  }
  return {
    bottom: Math.floor(t),
    top: Math.ceil(e)
  };
}
function U(t) {
  return Math.abs(t - Math.round(t)) < 1e-6 ? String(Math.round(t)) : t.toFixed(1);
}
var G = (t, e = 0, r = 100) => Math.min(r, Math.max(e, t)), $ = (t) => t.toFixed(2);
function Dt(t, e) {
  if (t.length === 1) return `M${$(t[0][0])},${$(t[0][1])} l0.01,0`;
  let r = `M${$(t[0][0])},${$(t[0][1])}`;
  for (let s = 0; s < t.length - 1; s++) {
    if (!e) {
      r += ` L${$(t[s + 1][0])},${$(t[s + 1][1])}`;
      continue;
    }
    const i = t[Math.max(0, s - 1)], a = t[Math.min(t.length - 1, s + 2)], o = [t[s][0] + (t[s + 1][0] - i[0]) / 6, G(t[s][1] + (t[s + 1][1] - i[1]) / 6)], n = [t[s + 1][0] - (a[0] - t[s][0]) / 6, G(t[s + 1][1] - (a[1] - t[s][1]) / 6)];
    r += ` C${$(o[0])},${$(o[1])} ${$(n[0])},${$(n[1])} ${$(t[s + 1][0])},${$(t[s + 1][1])}`;
  }
  return r;
}
function rt(t) {
  const [e, r] = t.domain, s = t.points.filter((c) => Number.isFinite(c.at) && Number.isFinite(c.value) && c.at >= e && c.at <= r).slice(-400);
  if (s.length < 2 || !(r > e)) return d`<div class="chart-empty">Not enough readings in this period yet.</div>`;
  const i = (c) => t.band ? c.low ?? c.value : c.value, a = (c) => t.band ? c.high ?? c.value : c.value, { bottom: o, top: n } = Pe(Math.min(...s.map(i)), Math.max(...s.map(a)), t.minSpan ?? 2), l = n - o, g = (c) => G((c - e) / (r - e) * 100), v = (c) => G((1 - (c - o) / l) * 100), u = [];
  for (const c of s) {
    const m = u[u.length - 1];
    m && (!t.gapMs || c.at - m[m.length - 1].at <= t.gapMs) ? m.push(c) : u.push([c]);
  }
  const b = t.smooth !== !1, _ = (c) => u.map((m) => Dt(m.map((yt) => [g(yt.at), v(c(yt))]), b)).join(" "), y = u.filter((c) => c.length > 1).map((c) => `${Dt(c.map((m) => [g(m.at), v(m.value)]), b)} L${$(g(c[c.length - 1].at))},100 L${$(g(c[0].at))},100 Z`).join(" "), A = s.map((c) => g(c.at)), Q = (c) => c <= 0 ? 0 : c >= s.length ? 100 : (A[c - 1] + A[c]) / 2, w = t.hover !== null ? s[t.hover] : void 0, H = w ? g(w.at) : 0, P = (c) => `${f(c, t.digits)}${t.unit ? ` ${t.unit}` : ""}`, bt = [
    n,
    o + l / 2,
    o
  ];
  return d`
    <div class="chart ${t.kind}">
      <div class="yaxis">${bt.map((c) => d`<span>${U(c)}</span>`)}</div>
      <div class="plot" role="img" aria-label=${t.description} @pointerleave=${() => t.onHover(null)}>
        ${bt.map((c, m) => d`<div class="grid" style="top:${m * 50}%"></div>`)}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${y ? Z`<path class="area" d=${y}></path>` : h}
          ${t.band ? Z`<path class="line high" d=${_(a)}></path><path class="line low" d=${_(i)}></path>` : h}
          <path class="line avg" d=${_((c) => c.value)}></path>
        </svg>
        ${t.markers ? s.map((c) => d`<i class="mark" style="left:${g(c.at)}%;top:${v(c.value)}%"></i>`) : h}
        ${w ? d`
              <div class="guide" style="left:${H}%"></div>
              ${t.band ? d`<i class="dot high" style="left:${H}%;top:${v(a(w))}%"></i
                    ><i class="dot low" style="left:${H}%;top:${v(i(w))}%"></i>` : h}
              <i class="dot avg" style="left:${H}%;top:${v(w.value)}%"></i>
              <div class="tip ${H > 55 ? "left" : ""}" style="left:${H}%">
                <b>${w.title}</b>
                ${t.band ? d`<span class="high"><i></i>High<u>${P(a(w))}</u></span>
                      <span class="avg"><i></i>${t.label}<u>${P(w.value)}</u></span>
                      <span class="low"><i></i>Low<u>${P(i(w))}</u></span>` : d`<span class="avg"><i></i>${t.label}<u>${P(w.value)}</u></span>`}
              </div>
            ` : h}
        ${s.map((c, m) => d`<button
            class="hit"
            style="left:${Q(m)}%;width:${Q(m + 1) - Q(m)}%"
            aria-label="${c.title}: ${t.label} ${P(c.value)}"
            @pointerenter=${() => t.onHover(m)}
            @focus=${() => t.onHover(m)}
            @blur=${() => t.onHover(null)}
            @click=${() => t.onHover(m)}
          ></button>`)}
      </div>
      <div class="xaxis">
        ${t.ticks.filter((c) => c.at >= e && c.at <= r).map((c) => {
    const m = g(c.at);
    return d`<span class=${m < 6 ? "" : m > 94 ? "end" : "centered"} style="left:${m}%">${c.label}</span>`;
  })}
      </div>
    </div>
  `;
}
var qt = [
  "resting",
  "recovery",
  "breathing",
  "sleeping",
  "oxygen",
  "vo2",
  "resting_end",
  "recovery_end",
  "breathing_end",
  "sleeping_end",
  "oxygen_end",
  "vo2_end",
  "heart",
  "heart_low",
  "awake",
  "workout",
  "weight",
  "bmi",
  "height",
  "disturbances",
  "wrist",
  "fresh",
  "recent",
  "stale"
], ze = [
  24,
  48,
  168
], Pt = [
  "3m",
  "6m",
  "1y",
  "all"
], ht = "synthwave", st = {
  theme: {
    colors: {
      resting_end: "#a78bfa",
      recovery_end: "#38bdf8",
      breathing_end: "#f97316",
      sleeping_end: "#8b5cf6",
      oxygen_end: "#f43f5e",
      vo2_end: "#14b8a6"
    },
    tiles: !0
  },
  synthwave: {
    colors: {
      resting: "#ff2fd6",
      recovery: "#5df0a8",
      breathing: "#ffb224",
      sleeping: "#4df3ff",
      oxygen: "#ff5c8a",
      vo2: "#c8f55a",
      resting_end: "#a46bff",
      recovery_end: "#4df3ff",
      breathing_end: "#ff7a3d",
      sleeping_end: "#3d7bff",
      oxygen_end: "#ff2fd6",
      vo2_end: "#5df0a8",
      heart: "#ff2fd6",
      heart_low: "#a46bff",
      awake: "#ffb224",
      workout: "#ffb224",
      weight: "#a46bff",
      bmi: "#5df0a8",
      height: "#6d8bff",
      disturbances: "#4df3ff",
      wrist: "#ff7a3d",
      fresh: "#5df0a8",
      recent: "#ffb224",
      stale: "#ff2fd6"
    },
    vars: {
      "--vr-text": "#f1e8ff",
      "--vr-secondary-text": "#b9a6d6",
      "--vr-divider": "#3b1c66",
      "--vr-track": "rgba(185,166,214,0.10)",
      "--vr-track-opacity": "1",
      "--vr-accent-text": "currentColor",
      "--vr-glow": "6px",
      "--vr-tile-fill": "12%",
      "--vr-tile-border": "45%",
      "--vr-tile-glow": "18%",
      "--vr-tile-inset": "7%",
      "--vr-title-tint": "100%",
      "--vr-halo": "13%",
      "--vr-score-glow": "45%",
      "--vr-heart-tint": "#ff2fd6",
      "--vr-vitals-tint": "#5df0a8",
      "--vr-body-tint": "#a46bff",
      "--vr-night-tint": "#4df3ff"
    },
    tiles: !0,
    background: {
      "--ha-card-background": "#16082b",
      "--ha-card-border-color": "#3b1c66"
    }
  },
  health: {
    colors: {
      resting: "#ff375f",
      recovery: "#30d158",
      breathing: "#ff9f0a",
      sleeping: "#32ade6",
      oxygen: "#ff6482",
      vo2: "#a4e03a",
      resting_end: "#bf5af2",
      recovery_end: "#64d2ff",
      breathing_end: "#ff6b5e",
      sleeping_end: "#5e5ce6",
      oxygen_end: "#ff375f",
      vo2_end: "#30d158",
      heart: "#ff375f",
      heart_low: "#bf5af2",
      awake: "#ff9f0a",
      workout: "#ff9f0a",
      weight: "#bf5af2",
      bmi: "#30d158",
      height: "#5e5ce6",
      disturbances: "#32ade6",
      wrist: "#ff9f0a",
      fresh: "#30d158",
      recent: "#ff9f0a",
      stale: "#ff453a"
    },
    tiles: !0
  }
}, Ue = /^(#[0-9a-f]{3,8}|[a-z]+|(rgb|rgba|hsl|hsla)\([0-9.,%\s/deg-]+\)|var\(--[a-z0-9-]+\))$/i;
function Be(t) {
  if (typeof t != "string") return;
  const e = t.trim();
  return Ue.test(e) ? e : void 0;
}
function Kt(t) {
  const e = typeof t == "string" ? t : ht;
  return Object.prototype.hasOwnProperty.call(st, e) ? st[e] : st[ht];
}
function Xt(t) {
  return Kt(t).tiles ?? !1;
}
function Le(t, e, r = !1) {
  const s = Kt(t), i = {
    ...s.vars ?? {},
    ...r ? {} : s.background ?? {}
  };
  for (const a of qt) {
    const o = Be(e?.[a]) ?? s.colors[a];
    o && (i[`--vr-${a.replace("_", "-")}`] = o);
  }
  return i;
}
var Jt, zt = "vital-rings-card-editor", Qt = {
  entity: "VitalRings entity",
  name: "Title",
  preset: "Colour preset",
  show_rows: "A row for each ring",
  show_heart: "Heart rate chart, awake averages and workout",
  show_vitals: "VO\u2082 max chart",
  show_body: "Body and weight",
  show_night: "Overnight: breathing disturbances and wrist temperature",
  tiles: "Tinted boxes",
  theme_background: "Use the theme's card background",
  heart_hours: "Heart rate chart opens on",
  trend_range: "VO\u2082 max and weight charts open on",
  weight_unit: "Weight unit",
  colors: "Colours",
  resting: "Ring: Heart",
  resting_end: "Ring: Heart (gradient end)",
  recovery: "Ring: Recovery",
  recovery_end: "Ring: Recovery (gradient end)",
  breathing: "Ring: Breathing",
  breathing_end: "Ring: Breathing (gradient end)",
  sleeping: "Ring: Sleeping",
  sleeping_end: "Ring: Sleeping (gradient end)",
  oxygen: "Ring: Blood oxygen",
  oxygen_end: "Ring: Blood oxygen (gradient end)",
  vo2: "Ring and chart: VO\u2082 max",
  vo2_end: "Ring: VO\u2082 max (gradient end)",
  heart: "Heart rate (average and high)",
  heart_low: "Heart rate (low)",
  awake: "Awake heart rate",
  workout: "Workout",
  weight: "Weight",
  bmi: "Body mass index",
  height: "Height",
  disturbances: "Breathing disturbances",
  wrist: "Wrist temperature",
  fresh: "Good: synced recently, high score",
  recent: "Fair: synced hours ago, middling score",
  stale: "Poor: synced long ago, low score"
}, Fe = {
  entity: "Any entity of the VitalRings device. The card reads all its figures from the integration.",
  colors: "Any CSS colour, for example #ff2fd6. Leave a field empty to use the preset.",
  theme_background: "Off: the Synthwave preset paints its own dark card.",
  weight_unit: "Empty: follows Home Assistant's unit system.",
  show_night: "Shown only when your watch measures them (see the README)."
}, E = (t) => ({
  name: t,
  selector: { boolean: {} }
}), V = (t, e) => ({
  name: t,
  selector: { select: {
    mode: "dropdown",
    options: e
  } }
}), Ie = [
  {
    name: "entity",
    required: !0,
    selector: { entity: { filter: {
      integration: "vital_rings",
      domain: "sensor"
    } } }
  },
  {
    name: "name",
    selector: { text: {} }
  },
  V("preset", [
    {
      value: "synthwave",
      label: "Synthwave"
    },
    {
      value: "theme",
      label: "Follow the theme (light or dark)"
    },
    {
      value: "health",
      label: "Health"
    }
  ]),
  {
    type: "grid",
    name: "",
    schema: [
      E("show_rows"),
      E("show_heart"),
      E("show_vitals"),
      E("show_body"),
      E("show_night"),
      E("tiles"),
      E("theme_background")
    ]
  },
  {
    type: "grid",
    name: "",
    schema: [V("heart_hours", [
      {
        value: "24",
        label: "24 hours"
      },
      {
        value: "48",
        label: "48 hours"
      },
      {
        value: "168",
        label: "7 days"
      }
    ]), V("trend_range", [
      {
        value: "3m",
        label: "3 months"
      },
      {
        value: "6m",
        label: "6 months"
      },
      {
        value: "1y",
        label: "1 year"
      },
      {
        value: "all",
        label: "Everything"
      }
    ])]
  },
  V("weight_unit", [{
    value: "kg",
    label: "Kilograms"
  }, {
    value: "lb",
    label: "Pounds"
  }]),
  {
    type: "expandable",
    name: "colors",
    title: Qt.colors,
    schema: qt.map((t) => ({
      name: t,
      selector: { text: {} }
    }))
  }
], te = class extends O {
  setConfig(t) {
    this._config = t;
  }
  render() {
    if (!this._config) return h;
    const t = {
      preset: ht,
      show_rows: !0,
      show_heart: !0,
      show_vitals: !0,
      show_body: !0,
      show_night: !0,
      trend_range: "6m",
      theme_background: !1,
      tiles: Xt(this._config.preset),
      ...this._config,
      heart_hours: String(this._config.heart_hours ?? 48)
    };
    return d`
      <ha-form
        .hass=${this.hass}
        .data=${t}
        .schema=${Ie}
        .computeLabel=${(e) => Qt[e.name] ?? e.name}
        .computeHelper=${(e) => Fe[e.name]}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }
  _valueChanged(t) {
    t.stopPropagation();
    const e = { ...t.detail.value }, r = Number(e.heart_hours);
    if (Number.isFinite(r) && r > 0 ? e.heart_hours = r : delete e.heart_hours, e.weight_unit || delete e.weight_unit, e.colors) {
      const s = Object.fromEntries(Object.entries(e.colors).filter(([, i]) => typeof i == "string" && i.trim()));
      Object.keys(s).length ? e.colors = s : delete e.colors;
    }
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config: e },
      bubbles: !0,
      composed: !0
    }));
  }
};
Jt = te;
Jt.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 }
};
customElements.get(zt) || customElements.define(zt, te);
var Ve = se`
  :host {
    display: block;
    container-type: inline-size;
  }

  /* Colour tokens live on ha-card, where the preset's --vr-* values are set inline. */
  ha-card {
    --_resting: var(--vr-resting, var(--vital-rings-resting-color, #e5484d));
    --_recovery: var(--vr-recovery, var(--vital-rings-recovery-color, #14b8a6));
    --_breathing: var(--vr-breathing, var(--vital-rings-breathing-color, #f59e0b));
    --_sleeping: var(--vr-sleeping, var(--vital-rings-sleeping-color, #6366f1));
    --_oxygen: var(--vr-oxygen, var(--vital-rings-oxygen-color, #ec4899));
    --_vo2: var(--vr-vo2, var(--vital-rings-vo2-color, #22c55e));
    --_heart: var(--vr-heart, var(--vital-rings-heart-color, #e5484d));
    --_heart-low: var(--vr-heart-low, var(--vital-rings-heart-low-color, #8b5cf6));
    --_awake: var(--vr-awake, var(--vital-rings-awake-color, #f59e0b));
    --_workout: var(--vr-workout, var(--vital-rings-workout-color, #f59e0b));
    --_weight: var(--vr-weight, var(--vital-rings-weight-color, #8b5cf6));
    --_bmi: var(--vr-bmi, var(--vital-rings-bmi-color, #14b8a6));
    --_height: var(--vr-height, var(--vital-rings-height-color, #6366f1));
    --_disturbances: var(--vr-disturbances, var(--vital-rings-disturbances-color, #0ea5e9));
    --_wrist: var(--vr-wrist, var(--vital-rings-wrist-color, #f97316));
    --_fresh: var(--vr-fresh, var(--vital-rings-fresh-color, #22c55e));
    --_recent: var(--vr-recent, var(--vital-rings-recent-color, #f59e0b));
    --_stale: var(--vr-stale, var(--vital-rings-stale-color, #ef4444));
    --_text: var(--vr-text, var(--primary-text-color, #1c1c1e));
    --_text2: var(--vr-secondary-text, var(--secondary-text-color, #6b6b70));
    --_divider: var(--vr-divider, var(--divider-color, rgba(127, 127, 127, 0.25)));
    --_accent-text: var(--vr-accent-text, var(--_text));
    --_glow: var(--vr-glow, 0px);
    --_surface: var(--ha-card-background, var(--card-background-color, #fff));
  }

  ha-card {
    display: block;
    padding: 16px;
    color: var(--_text);
    overflow: hidden;
  }

  .header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 12px;
  }
  .title {
    font-size: 16px;
    font-weight: 600;
  }

  /* Marker beside the title: how long ago the health data last arrived */
  .age {
    display: inline-block;
    padding: 1px 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    white-space: nowrap;
    border: 1px solid color-mix(in srgb, currentColor 45%, transparent);
    background: color-mix(in srgb, currentColor 12%, transparent);
  }
  .age.fresh {
    color: var(--_fresh);
  }
  .age.recent {
    color: var(--_recent);
  }
  .age.stale {
    color: var(--_stale);
  }

  /* Two sets of rings; in each, the rings sit beside a row per ring */
  .sets {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .set {
    display: flex;
    align-items: center;
    gap: 20px;
    min-width: 0;
  }
  .rings {
    position: relative;
    flex: 0 0 164px;
    width: 164px;
    height: 164px;
  }
  .rings svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
    overflow: visible;
  }
  .track,
  .fill {
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
  }
  .track {
    stroke: var(--vr-track, currentColor);
    opacity: var(--vr-track-opacity, 0.16);
  }
  .fill {
    transition:
      stroke-dashoffset 0.7s ease,
      stroke-dasharray 0.7s ease;
    filter: drop-shadow(0 0 calc(var(--_glow) * 0.5) color-mix(in srgb, currentColor 55%, transparent));
  }
  .fill.empty {
    opacity: 0;
  }
  .c-resting {
    color: var(--_resting);
    --end: var(--vr-resting-end, var(--_resting));
  }
  .c-recovery {
    color: var(--_recovery);
    --end: var(--vr-recovery-end, var(--_recovery));
  }
  .c-breathing {
    color: var(--_breathing);
    --end: var(--vr-breathing-end, var(--_breathing));
  }
  .c-sleeping {
    color: var(--_sleeping);
    --end: var(--vr-sleeping-end, var(--_sleeping));
  }
  .c-oxygen {
    color: var(--_oxygen);
    --end: var(--vr-oxygen-end, var(--_oxygen));
  }
  .c-vo2 {
    color: var(--_vo2);
    --end: var(--vr-vo2-end, var(--_vo2));
  }

  .center {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    pointer-events: none;
    color: var(--_text);
  }
  .score {
    font-size: 30px;
    font-weight: 800;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.02em;
  }
  .band {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-top: 4px;
    font-size: 10px;
    font-weight: 600;
    white-space: nowrap;
    color: var(--_text2);
  }
  .band-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--band, var(--_text2));
    box-shadow: 0 0 var(--_glow) var(--band, transparent);
  }
  /* How the set scores overall: the colour of the dot and of the glow */
  .b-excellent,
  .b-good {
    --band: var(--_fresh);
  }
  .b-fair {
    --band: var(--_recent);
  }
  .b-low {
    --band: var(--_stale);
  }

  .rows {
    flex: 1 1 0;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .row-head {
    display: flex;
    align-items: baseline;
    gap: 6px;
    font-size: 13px;
  }
  .dot {
    align-self: center;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: currentColor;
    flex: none;
  }
  .row-name {
    flex: 1;
    font-weight: 600;
    color: var(--_accent-text);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .row-value {
    color: var(--_text2);
    font-size: 12px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .row-value b {
    color: var(--_text);
    font-size: 15px;
    font-weight: 700;
  }
  .bar {
    height: 5px;
    margin: 5px 0 4px;
    border-radius: 3px;
    background: var(--vr-track, color-mix(in srgb, currentColor 16%, transparent));
    overflow: hidden;
  }
  .bar-fill {
    height: 100%;
    border-radius: 3px;
    background: linear-gradient(90deg, currentColor, var(--end, currentColor));
    box-shadow: 0 0 var(--_glow) color-mix(in srgb, currentColor 60%, transparent);
    transition: width 0.7s ease;
  }
  .row-detail {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 12px;
    color: var(--_text2);
  }
  .row-detail span:last-child {
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  /* Information box of a ring: floats under its row, or above it near the card's bottom edge */
  .row {
    position: relative;
    cursor: help;
  }
  .row:focus-visible {
    outline: 2px solid var(--_text2);
    outline-offset: 2px;
    border-radius: 14px;
  }
  .info {
    position: absolute;
    z-index: 5;
    top: calc(100% + 6px);
    right: 0;
    width: max(100%, 250px);
    max-width: 340px;
    box-sizing: border-box;
    padding: 9px 11px;
    border-radius: 10px;
    font-size: 12px;
    line-height: 1.4;
    color: #f4f1fa;
    background: #120e1c;
    border: 1px solid color-mix(in srgb, currentColor 55%, rgba(255, 255, 255, 0.14));
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45);
    pointer-events: none;
  }
  .info.above {
    top: auto;
    bottom: calc(100% + 6px);
  }
  .info b {
    display: block;
    font-size: 13px;
    font-weight: 600;
  }
  .info p {
    margin: 5px 0 0;
    color: #d9d2ea;
  }
  .info i {
    font-style: normal;
    font-weight: 600;
    color: #f4f1fa;
    margin-right: 6px;
  }

  /* Sections under the hero */
  .section {
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid var(--_divider);
  }
  .section-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    min-height: 24px;
    font-size: 12px;
    color: var(--_text2);
    margin-bottom: 8px;
  }
  .section-head > span:first-child {
    font-weight: 600;
    color: var(--_text);
  }
  .section.heart {
    --tint: var(--vr-heart-tint, var(--_heart));
  }
  .section.vitals {
    --tint: var(--vr-vitals-tint, var(--_vo2));
  }
  .section.body {
    --tint: var(--vr-body-tint, var(--_weight));
  }
  .section.night {
    --tint: var(--vr-night-tint, var(--_disturbances));
  }
  /* Overnight: one block per figure, each a chart with its tile below */
  .night-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 18px 28px;
  }
  .night-grid .sub-head {
    margin-top: 0;
  }
  .sub-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin: 14px 0 8px;
    font-size: 12px;
    color: var(--_text2);
  }
  .sub-head > span:first-child {
    font-weight: 600;
    color: var(--_text);
  }

  /* Small switch for a chart's period */
  .seg {
    display: inline-flex;
    border: 1px solid var(--_divider);
    border-radius: 8px;
    overflow: hidden;
  }
  .seg button {
    font: inherit;
    font-size: 11px;
    font-weight: 600;
    line-height: 1;
    padding: 5px 8px;
    border: 0;
    background: none;
    color: var(--_text2);
    cursor: pointer;
  }
  .seg button + button {
    border-left: 1px solid var(--_divider);
  }
  .seg button:hover {
    color: var(--_text);
  }
  .seg button[aria-pressed="true"] {
    color: var(--_text);
    background: color-mix(in srgb, var(--tint, var(--_text)) 22%, transparent);
  }
  .seg button:focus-visible {
    outline: 2px solid var(--_text2);
    outline-offset: -2px;
  }

  /* Colour of a tile or chart */
  .k-heart {
    --k: var(--_heart);
    --k2: var(--_heart-low);
  }
  .k-awake {
    --k: var(--_awake);
  }
  .k-workout {
    --k: var(--_workout);
  }
  .k-vo2 {
    --k: var(--_vo2);
  }
  .k-weight {
    --k: var(--_weight);
  }
  .k-bmi {
    --k: var(--_bmi);
  }
  .k-height {
    --k: var(--_height);
  }
  .k-disturbances {
    --k: var(--_disturbances);
  }
  .k-wrist {
    --k: var(--_wrist);
  }

  /* Figures: name, value, and where the value sits in the usual range */
  .stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(128px, 1fr));
    gap: 12px 16px;
  }
  .stat {
    min-width: 0;
    color: var(--k, currentColor);
  }
  .stat.wide {
    grid-column: 1 / -1;
  }
  .stat-head {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
  }
  .stat-name {
    color: var(--_text2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .stat-value {
    margin-top: 2px;
    font-size: 12px;
    color: var(--_text2);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .stat-value b {
    color: var(--_text);
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.01em;
  }
  .stat-note {
    margin-top: 3px;
    font-size: 11px;
    color: var(--_text2);
    font-variant-numeric: tabular-nums;
  }
  .range {
    position: relative;
    height: 6px;
    margin: 7px 5px 0;
    border-radius: 3px;
    background: var(--vr-track, color-mix(in srgb, currentColor 16%, transparent));
  }
  .range-band {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: 3px;
    background: color-mix(in srgb, currentColor 45%, transparent);
  }
  .range-avg {
    position: absolute;
    top: -2px;
    bottom: -2px;
    width: 2px;
    margin-left: -1px;
    border-radius: 1px;
    background: var(--_text2);
    opacity: 0.7;
  }
  .range-dot {
    position: absolute;
    top: 50%;
    width: 10px;
    height: 10px;
    margin: -5px 0 0 -5px;
    border-radius: 50%;
    background: currentColor;
    box-shadow:
      0 0 0 2px var(--_surface),
      0 0 calc(var(--_glow) + 2px) currentColor;
    transition: left 0.7s ease;
  }
  /* Body mass index: the four classes side by side */
  .zones {
    display: flex;
    gap: 2px;
    background: none;
  }
  .zones > span:not(.range-dot) {
    height: 100%;
    border-radius: 3px;
    opacity: 0.55;
  }
  .zones .z-low,
  .zones .z-over {
    background: var(--_recent);
  }
  .zones .z-healthy {
    background: var(--_fresh);
  }
  .zones .z-obese {
    background: var(--_stale);
  }

  /* Charts */
  .chart {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 6px;
  }
  .yaxis {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 112px;
    margin: -5px 0;
    font-size: 10px;
    line-height: 10px;
    text-align: right;
    color: var(--_text2);
    font-variant-numeric: tabular-nums;
  }
  .plot {
    position: relative;
    height: 102px;
  }
  .plot svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .grid {
    position: absolute;
    left: 0;
    right: 0;
    border-top: 1px dashed var(--_divider);
  }
  .line {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
  }
  .line.avg {
    stroke: var(--k);
    stroke-width: 2.5;
    filter: drop-shadow(0 0 var(--_glow) color-mix(in srgb, var(--k) 55%, transparent));
  }
  .line.high {
    stroke: var(--k);
    stroke-width: 1;
    stroke-dasharray: 4 4;
    opacity: 0.55;
  }
  .line.low {
    stroke: var(--k2, var(--k));
    stroke-width: 1;
    stroke-dasharray: 4 4;
    opacity: 0.8;
  }
  .area {
    fill: color-mix(in srgb, var(--k) 18%, transparent);
    stroke: none;
  }
  .mark {
    position: absolute;
    width: 6px;
    height: 6px;
    margin: -3px 0 0 -3px;
    border-radius: 50%;
    background: var(--k2, var(--k));
    box-shadow: 0 0 var(--_glow) var(--k2, var(--k));
    pointer-events: none;
  }
  /* Hover: one invisible column per point, a guide line, dots and a floating box */
  .hit {
    position: absolute;
    top: 0;
    bottom: 0;
    background: none;
    border: 0;
    padding: 0;
    cursor: crosshair;
  }
  .hit:focus-visible {
    outline: 1px solid var(--_text2);
    outline-offset: -1px;
  }
  .guide,
  .plot .dot,
  .tip {
    position: absolute;
    pointer-events: none;
  }
  .guide {
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--_text2);
    opacity: 0.45;
  }
  .plot .dot {
    width: 8px;
    height: 8px;
    margin: -4px 0 0 -4px;
    border-radius: 50%;
    background: var(--k);
    box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.35);
  }
  .plot .dot.low {
    background: var(--k2, var(--k));
  }
  /* The box floats over the chart, so showing it never moves the layout. */
  .tip {
    top: 4px;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-left: 10px;
    padding: 6px 9px;
    border-radius: 8px;
    font-size: 11px;
    white-space: nowrap;
    color: #f4f1fa;
    background: rgba(18, 14, 28, 0.94);
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
  }
  .tip.left {
    margin-left: -10px;
    transform: translateX(-100%);
  }
  .tip b {
    font-weight: 600;
  }
  .tip span {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .tip u {
    margin-left: auto;
    padding-left: 12px;
    text-decoration: none;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
  .tip i,
  .legend i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--k);
  }
  .tip .high i,
  .legend .high i {
    opacity: 0.55;
  }
  .tip .low i,
  .legend .low i {
    background: var(--k2, var(--k));
  }
  .xaxis {
    position: relative;
    grid-column: 2;
    height: 14px;
    margin-top: 3px;
    font-size: 10px;
    color: var(--_text2);
  }
  .xaxis span {
    position: absolute;
    white-space: nowrap;
  }
  .xaxis span.centered {
    transform: translateX(-50%);
  }
  .xaxis span.end {
    transform: translateX(-100%);
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 4px 14px;
    margin-top: 6px;
    font-size: 11px;
    color: var(--_text2);
  }
  .legend span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .chart-empty {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 119px;
    font-size: 12px;
    color: var(--_text2);
    text-align: center;
  }

  /* Tiles: every part in its own tinted, softly glowing box */
  ha-card.tiles {
    --_glow: var(--vr-glow, 3px);
  }
  .tiles .rows {
    gap: 8px;
  }
  .tiles .row,
  .tiles .section {
    padding: 10px 12px;
    border-radius: 14px;
    border: 1px solid color-mix(in srgb, var(--tint, currentColor) var(--vr-tile-border, 24%), transparent);
    background: color-mix(in srgb, var(--tint, currentColor) var(--vr-tile-fill, 7%), transparent);
    box-shadow:
      0 0 16px color-mix(in srgb, var(--tint, currentColor) var(--vr-tile-glow, 9%), transparent),
      inset 0 0 20px color-mix(in srgb, var(--tint, currentColor) var(--vr-tile-inset, 0%), transparent);
  }
  .tiles .section {
    margin-top: 12px;
  }
  .tiles .section-head > span:first-child {
    color: color-mix(in srgb, var(--tint) var(--vr-title-tint, 0%), var(--_text));
  }
  .tiles .bar {
    margin-bottom: 5px;
  }
  .tiles .rings {
    isolation: isolate;
  }
  .tiles .rings::before {
    content: "";
    position: absolute;
    inset: -14px;
    z-index: -1;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      color-mix(in srgb, var(--band, transparent) var(--vr-halo, 7%), transparent) 0%,
      transparent 68%
    );
    pointer-events: none;
  }
  .tiles .score {
    text-shadow: 0 0 12px color-mix(in srgb, var(--band, transparent) var(--vr-score-glow, 0%), transparent);
  }

  .message {
    font-size: 13px;
    color: var(--_text2);
    padding: 8px 0;
  }

  /* A slim card: rings above their rows */
  @container (max-width: 419px) {
    .set {
      flex-direction: column;
      align-items: stretch;
      gap: 14px;
    }
    .rings {
      align-self: center;
    }
  }

  /* Two dashboard columns and wider: the two sets side by side, the heart
     rate chart across the card, then VO2 max and body side by side. */
  @container (min-width: 640px) {
    .sets {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 12px 28px;
      align-items: start;
    }
    .panels {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      column-gap: 28px;
      align-items: stretch;
    }
    .tiles .panels {
      column-gap: 12px;
    }
    .panels > .section.heart,
    .panels > .section.night,
    .panels.n0 > .section,
    .panels.n1 > .section {
      grid-column: 1 / -1;
    }
    .night-grid.two {
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    }
  }

  /* Between two and three columns each set is slim: rings above the rows */
  @container (min-width: 640px) and (max-width: 959px) {
    .set {
      flex-direction: column;
      align-items: stretch;
      gap: 14px;
    }
    .rings {
      align-self: center;
    }
  }

  /* Three columns: heart rate, VO2 max and body side by side */
  @container (min-width: 960px) {
    .panels.n3 {
      grid-template-columns: minmax(0, 6fr) minmax(0, 5fr) minmax(0, 5fr);
    }
    .panels.n3 > .section.heart {
      grid-column: auto;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .fill,
    .bar-fill,
    .range-dot {
      transition: none;
    }
  }
`, mt, je = "1.1.0", q = "vital-rings-card", x = 36e5, C = 24 * x, We = [{
  key: "vitals",
  label: "Vitals",
  score: "vitals_score",
  rings: [
    {
      key: "resting",
      label: "Heart",
      metric: "resting_heart_rate"
    },
    {
      key: "recovery",
      label: "Recovery",
      metric: "heart_rate_variability"
    },
    {
      key: "breathing",
      label: "Breathing",
      metric: "respiratory_rate"
    }
  ]
}, {
  key: "fitness",
  label: "Fitness",
  score: "fitness_score",
  rings: [
    {
      key: "sleeping",
      label: "Sleeping",
      metric: "sleeping_heart_rate"
    },
    {
      key: "oxygen",
      label: "Blood oxygen",
      metric: "oxygen_saturation"
    },
    {
      key: "vo2",
      label: "VO\u2082 max",
      metric: "vo2_max"
    }
  ]
}], Ye = {
  resting: {
    title: "Resting heart rate",
    about: "How fast your heart beats when you are awake and at rest. A lower rate usually means a fitter heart; a rise over a few days can point to stress, poor sleep or illness.",
    scoring: "100 at 50 bpm or lower, falling to 0 at 100 bpm. The normal adult range is 60\u2013100 bpm; well-trained people rest at 40\u201360."
  },
  recovery: {
    title: "Heart rate variability",
    about: "How much the time between heartbeats varies (SDNN). Higher usually means you are well recovered; it drops with stress, illness, alcohol and hard training.",
    scoring: "0 at 15 ms, rising to 100 at 100 ms or higher. It differs a lot between people and falls with age, so your own trend says more than the number."
  },
  breathing: {
    title: "Respiratory rate",
    about: "Breaths per minute, usually measured while you sleep. It is steady from night to night; a rise can be an early sign of illness.",
    scoring: "100 from 12 to 18 breaths a minute, falling to 0 at 28 and at 6. The normal adult range at rest is 12\u201320."
  },
  sleeping: {
    title: "Sleeping heart rate",
    about: "Your average heart rate over the whole hours you were asleep last night. It runs below your resting rate; a higher night can follow a late meal, alcohol, strain or illness.",
    scoring: "100 at 45 bpm or lower, falling to 0 at 85 bpm."
  },
  oxygen: {
    title: "Blood oxygen",
    about: "How much oxygen your red blood cells carry (oxygen saturation). Wrist readings vary a little; look for a lasting drop rather than one low reading.",
    scoring: "100 at 97 % or higher, 85 at 95 %, falling to 0 at 90 %. 95\u2013100 % is normal; below 90 % is low."
  },
  vo2: {
    title: "VO\u2082 max",
    about: "The most oxygen your body can use during hard exercise, estimated by your watch from outdoor walks, runs and hikes. It is the standard measure of cardio fitness.",
    scoring: "Your percentile among adults of your age and sex (FRIEND registry). The median scores 50; the 95th percentile or higher scores 100."
  }
}, Ze = /* @__PURE__ */ new Set([
  "resting_heart_rate",
  "heart_rate_variability",
  "respiratory_rate",
  "oxygen_saturation"
]);
function Ut(t) {
  const e = Math.round(t), r = e % 100;
  return `${e}${r >= 11 && r <= 13 ? "th" : [
    "th",
    "st",
    "nd",
    "rd"
  ][e % 10] ?? "th"}`;
}
var it = {
  "3m": {
    label: "3M",
    days: 92,
    period: "day"
  },
  "6m": {
    label: "6M",
    days: 183,
    period: "week"
  },
  "1y": {
    label: "1Y",
    days: 366,
    period: "week"
  },
  all: {
    label: "All",
    days: 6935,
    period: "month"
  }
}, Ge = [
  "heart",
  "vo2",
  "weight",
  "disturbances",
  "wrist"
], j = 30, ct = {
  disturbances: "breathing_disturbances",
  wrist: "sleeping_wrist_temperature"
}, Bt = (t) => t in ct, qe = 2, Ke = 10, Xe = [15, 40], at = (t) => Math.min(1, Math.max(0, t)), ee = class extends O {
  constructor() {
    super(), this._ticks = 0, this._token = 0, this._seriesTokens = {}, this._summary = null, this._series = {}, this._heartHours = 48, this._vo2Range = "6m", this._weightRange = "6m", this._hover = null, this._tip = null, this._tipAbove = !1, this._error = null, this._now = Date.now(), this._ready = !1;
  }
  static getConfigElement() {
    return document.createElement("vital-rings-card-editor");
  }
  static getStubConfig(t) {
    return { entity: Object.keys(t?.entities ?? {}).find((e) => e.startsWith("sensor.") && t?.entities?.[e]?.platform === "vital_rings") ?? "" };
  }
  setConfig(t) {
    if (!t || typeof t != "object") throw new Error("Vital Rings: the card configuration is missing");
    this._config = {
      show_rows: !0,
      show_heart: !0,
      show_vitals: !0,
      show_body: !0,
      show_night: !0,
      ...t
    };
    const e = Number(this._config.heart_hours);
    this._heartHours = ze.includes(e) ? e : 48;
    const r = this._config.trend_range, s = r && Pt.includes(r) ? r : "6m";
    this._vo2Range = s, this._weightRange = s, this._loadedFor = void 0;
  }
  getCardSize() {
    const t = this._config;
    return 4 + (t?.show_heart ? 4 : 0) + (t?.show_vitals ? 4 : 0) + (t?.show_body ? 4 : 0);
  }
  getGridOptions() {
    return {
      columns: 12,
      min_columns: 6,
      rows: "auto"
    };
  }
  connectedCallback() {
    super.connectedCallback(), this._timer = window.setInterval(() => this._tick(), 6e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.clearInterval(this._timer), this._timer = void 0;
  }
  _tick() {
    this._now = Date.now(), this._ticks += 1, this._ticks % qe === 0 && this._load(this._ticks % Ke === 0);
  }
  shouldUpdate(t) {
    if (t.size > 1 || !t.has("hass")) return !0;
    const e = this._config?.entity;
    return !e || !this._summary ? !0 : t.get("hass")?.states[e] !== this.hass?.states[e];
  }
  firstUpdated() {
    requestAnimationFrame(() => this._ready = !0);
  }
  updated() {
    const t = this._config?.entity;
    if (!this.hass || !t) return;
    const e = this.hass.states[t];
    if (this._loadedFor !== t || e !== this._seen) {
      const r = this._loadedFor !== t;
      this._loadedFor = t, this._seen = e, r && (this._summary = null, this._series = {}), this._load(!0);
    }
  }
  async _load(t) {
    const e = this._config?.entity, r = this.hass?.callWS;
    if (!e || !r) return;
    const s = ++this._token;
    try {
      const i = await r({
        type: "vital_rings/summary",
        entity_id: e
      });
      if (s !== this._token) return;
      const a = i && typeof i.metrics == "object" && i.metrics ? i.metrics : {};
      this._summary = {
        updated: i?.updated ?? null,
        synced: i?.synced ?? null,
        metrics: a
      }, this._error = null, this._now = Date.now();
    } catch {
      s === this._token && (this._error = "VitalRings did not answer. Check that the integration is set up and loaded.");
      return;
    }
    if (t) for (const i of Ge) this._loadSeries(i);
  }
  _request(t) {
    if (t === "heart") return {
      metric: "heart_rate",
      period: "hour",
      start: Date.now() - this._heartHours * x
    };
    if (Bt(t)) return {
      metric: ct[t],
      period: "day",
      start: Date.now() - j * C
    };
    const e = it[t === "vo2" ? this._vo2Range : this._weightRange];
    return {
      metric: t === "vo2" ? "vo2_max" : "weight",
      period: e.period,
      start: Date.now() - e.days * C
    };
  }
  _wanted(t) {
    const e = this._config;
    return t === "heart" ? e?.show_heart !== !1 : Bt(t) ? e?.show_night !== !1 && this._metric(ct[t]) !== void 0 : t === "vo2" ? e?.show_vitals !== !1 : e?.show_body !== !1;
  }
  async _loadSeries(t) {
    const e = this._config?.entity, r = this.hass?.callWS;
    if (!e || !r || !this._wanted(t)) return;
    const s = (this._seriesTokens[t] ?? 0) + 1;
    this._seriesTokens[t] = s;
    const i = this._request(t);
    let a = [];
    try {
      const o = await r({
        type: "vital_rings/series",
        entity_id: e,
        metric: i.metric,
        period: i.period,
        start: new Date(i.start).toISOString()
      });
      Array.isArray(o?.points) && (a = o.points.filter((n) => Number.isFinite(n?.start) && Number.isFinite(n?.end) && Number.isFinite(n?.mean)).map((n) => ({
        start: n.start,
        end: n.end,
        mean: n.mean,
        min: Number.isFinite(n.min) ? n.min : n.mean,
        max: Number.isFinite(n.max) ? n.max : n.mean
      })).slice(-2e3));
    } catch {
    }
    this._seriesTokens[t] === s && (this._series = {
      ...this._series,
      [t]: a
    });
  }
  _metric(t) {
    return this._summary?.metrics[t];
  }
  get _language() {
    return this.hass?.locale?.language;
  }
  get _timeZone() {
    return this.hass?.config?.time_zone;
  }
  get _pounds() {
    const t = this._config?.weight_unit;
    return t === "kg" || t === "lb" ? t === "lb" : this.hass?.config?.unit_system?.mass === "lb";
  }
  render() {
    const t = this._config;
    if (!t) return h;
    const e = Le(t.preset, t.colors, t.theme_background), r = t.entity ? this.hass?.states[t.entity] : void 0, s = this._summary;
    let i = "";
    t.entity ? this.hass && !r ? i = `Entity not found: ${t.entity}` : this._error ? i = this._error : s && !Object.keys(s.metrics).length && (i = "No health data yet. The figures appear after the next sync.") : i = "Choose a VitalRings entity in the card settings.";
    const a = [
      t.show_heart ? this._renderHeart() : h,
      t.show_vitals ? this._renderVitals() : h,
      t.show_body ? this._renderBody() : h
    ].filter((l) => l !== h), o = a.length, n = t.show_night ? this._renderNight() : h;
    return n !== h && a.push(n), d`
      <ha-card class=${t.tiles ?? Xt(t.preset) ? "tiles" : ""} style=${Ce(e)}>
        <div class="header">
          <span class="title">${t.name ?? "Heart & vitals"}</span>
          ${this._renderSynced()}
        </div>
        ${i ? d`<div class="message">${i}</div>` : h}
        <div class="body">
          <div class="sets">${We.map((l) => this._renderSet(l, t.show_rows !== !1))}</div>
          ${a.length ? d`<div class="panels n${o}">${a}</div>` : h}
        </div>
      </ha-card>
    `;
  }
  _renderSynced() {
    const t = this._summary?.synced, e = Me(t, this._now), r = Ht(t, this._now);
    if (e === null || r === null) return h;
    const s = e <= 120 ? "fresh" : e <= 360 ? "recent" : "stale", i = `Health data last arrived ${Ot(Date.parse(t), this._language, this._timeZone)}`;
    return d`<span class="age ${s}" title=${i}>${r === "now" ? "Synced just now" : `Synced ${r} ago`}</span>`;
  }
  _fraction(t) {
    return !this._ready || t === null ? 0 : at(t / 100);
  }
  _reading(t, e) {
    const r = p(e, "scored") ?? p(e);
    if (r === null) return "No reading yet";
    const s = t === "respiratory_rate" ? 1 : 0, i = p(e), a = e?.basis === "day" && i !== null && f(i, s) !== f(r, s) ? ` \xB7 latest ${f(i, s)}` : "";
    if (t === "resting_heart_rate") return `Resting ${f(r)} bpm${a}`;
    if (t === "heart_rate_variability") return `HRV ${f(r)} ms${a}`;
    if (t === "respiratory_rate") return `${f(r, 1)} br/min${a}`;
    if (t === "oxygen_saturation") return `${f(r)} %${a}`;
    if (t === "sleeping_heart_rate") {
      const n = p(e, "lowest");
      return `${f(r)} bpm${n !== null ? ` \xB7 low ${f(n)}` : ""}`;
    }
    const o = p(e, "percentile");
    return `${f(r, 1)}${o !== null ? ` \xB7 ${Ut(o)} percentile` : ""}`;
  }
  _best(t) {
    const e = t?.full;
    if (!e || typeof e != "object") return "";
    const r = lt(e.low), s = lt(e.high);
    return e.direction === "low" && r !== null ? `Best \u2264 ${U(r)}` : e.direction === "high" && s !== null ? `Best \u2265 ${U(s)}` : r !== null && s !== null ? `Best ${U(r)}\u2013${U(s)}` : "";
  }
  _openTip(t, e) {
    const r = e.currentTarget.getBoundingClientRect(), s = this.getBoundingClientRect();
    this._tipAbove = s.bottom - r.bottom < 200 && r.top - s.top > s.bottom - r.bottom, this._tip = t;
  }
  _renderInfo(t, e, r) {
    const s = Ye[t], i = p(r, "score"), a = this._usual(r, e === "vo2_max" || e === "respiratory_rate" ? 1 : 0), o = r?.readings_24h, n = r?.basis === "day" ? `Scored on your average over the last 24 hours${o ? ` (${o} ${o === 1 ? "hour" : "hours"} with readings)` : ""}, so one odd reading does not empty the ring.` : r?.basis === "latest" && Ze.has(e) ? "No readings in the last 24 hours, so this is scored on your latest reading." : "";
    return d`
      <div class="info ${this._tipAbove ? "above" : ""}" id="vr-tip-${t}" role="tooltip">
        <b>${s.title}</b>
        <p>${s.about}</p>
        <p><i>Score</i>${s.scoring}${n ? ` ${n}` : ""}</p>
        <p>
          <i>Yours</i>${this._reading(e, r)}${i !== null ? `, ${Math.round(i)} of 100` : ""}${a ? `. ${a}` : ""}
        </p>
      </div>
    `;
  }
  _renderSet(t, e) {
    const r = p(this._metric(t.score)), s = r === null ? "" : r >= 85 ? "excellent" : r >= 70 ? "good" : r >= 50 ? "fair" : "low", i = [
      70,
      56,
      42
    ], a = t.rings.map((n) => {
      const l = this._metric(n.metric);
      return {
        ...n,
        data: l,
        score: p(l, "score")
      };
    }), o = `${t.label} score ${r === null ? "not available" : `${Math.round(r)} of 100`}. ` + a.map((n) => `${n.label} ${f(n.score)} of 100`).join(", ");
    return d`
      <div class="set">
        <div class="rings ${s ? `b-${s}` : ""}" role="img" aria-label=${o}>
          <svg viewBox="0 0 160 160" aria-hidden="true">
            <defs>
              ${a.map((n) => Z`
                  <linearGradient id="vr-grad-${n.key}" class="c-${n.key}" gradientUnits="userSpaceOnUse"
                    x1="0" y1="0" x2="0" y2="160">
                    <stop offset="0" style="stop-color:currentColor"></stop>
                    <stop offset="1" style="stop-color:var(--end, currentColor)"></stop>
                  </linearGradient>`)}
            </defs>
            ${a.map((n, l) => {
      const g = i[l], v = 2 * Math.PI * g, u = this._fraction(n.score);
      return Z`
                <circle class="track c-${n.key}" cx="80" cy="80" r=${g} stroke-width="10"></circle>
                <circle style="stroke:url(#vr-grad-${n.key})" class="fill c-${n.key} ${u <= 0 ? "empty" : ""}"
                  cx="80" cy="80" r=${g} stroke-width="10"
                  stroke-dasharray=${v} stroke-dashoffset=${v * (1 - u)}></circle>`;
    })}
          </svg>
          <div class="center">
            <span class="score">${r === null ? "--" : Math.round(r)}</span>
            <span class="band"><span class="band-dot"></span><span>${t.label}</span></span>
          </div>
        </div>
        ${e ? d`<div class="rows">
              ${a.map((n) => d`
                  <div
                    class="row c-${n.key}"
                    tabindex="0"
                    aria-describedby=${this._tip === n.key ? `vr-tip-${n.key}` : h}
                    @pointerenter=${(l) => this._openTip(n.key, l)}
                    @pointerleave=${() => this._tip = null}
                    @focus=${(l) => this._openTip(n.key, l)}
                    @blur=${() => this._tip = null}
                  >
                    <div class="row-head">
                      <span class="dot"></span>
                      <span class="row-name">${n.label}</span>
                      <span class="row-value"><b>${f(n.score)}</b>/100</span>
                    </div>
                    <div class="bar"><div class="bar-fill" style="width:${this._fraction(n.score) * 100}%"></div></div>
                    <div class="row-detail">
                      <span>${this._reading(n.metric, n.data)}</span><span>${this._best(n.data)}</span>
                    </div>
                    ${this._tip === n.key ? this._renderInfo(n.key, n.metric, n.data) : h}
                  </div>
                `)}
            </div>` : h}
      </div>
    `;
  }
  _seg(t, e, r, s) {
    return d`
      <span class="seg" role="group" aria-label=${t}>
        ${e.map((i) => d`<button
            type="button"
            aria-pressed=${i.value === r ? "true" : "false"}
            @click=${() => s(i.value)}
          >
            ${i.label}
          </button>`)}
      </span>
    `;
  }
  _hoverOf(t) {
    return this._hover?.chart === t ? this._hover.index : null;
  }
  _setHover(t, e) {
    this._hover = e === null ? null : {
      chart: t,
      index: e
    };
  }
  _range(t, e) {
    const r = p(t), s = p(t, "low"), i = p(t, "high"), a = p(t, "average");
    if (r === null || s === null || i === null || i < s) return h;
    const o = Math.max(i - s, e) * 0.6, n = Math.min(s, r) - o, l = Math.max(i, r) + o, g = (v) => at((v - n) / (l - n)) * 100;
    return d`
      <div class="range" title="Your usual range, with today's value (${r > i ? "above" : r < s ? "below" : "inside"} it)">
        <span class="range-band" style="left:${g(s)}%;width:${Math.max(3, g(i) - g(s))}%"></span>
        ${a !== null ? d`<span class="range-avg" style="left:${g(a)}%"></span>` : h}
        <span class="range-dot" style="left:${this._ready ? g(r) : 50}%"></span>
      </div>
    `;
  }
  _usual(t, e) {
    const r = p(t, "low"), s = p(t, "high");
    if (r === null || s === null) return "";
    const i = t?.window_days ? ` \xB7 ${t.window_days} days` : "";
    return `Usual ${f(r, e)}\u2013${f(s, e)}${i}`;
  }
  _stat(t, e, r, s = h, i = "", a = !1) {
    return d`
      <div class="stat k-${t} ${a ? "wide" : ""}">
        <div class="stat-head"><span class="dot"></span><span class="stat-name">${e}</span></div>
        <div class="stat-value">${r}</div>
        ${s}
        ${i ? d`<div class="stat-note">${i}</div>` : h}
      </div>
    `;
  }
  _hourTicks(t, e) {
    const r = (e - t) / x, s = r <= 24 ? 6 : r <= 48 ? 12 : 24, i = [];
    for (let a = Math.ceil(t / x) * x; a <= e; a += x) {
      const o = Te(a, this._timeZone);
      o % s || i.push({
        at: a,
        label: o === 0 ? et(a, this._language, this._timeZone) : I(a, this._language, this._timeZone)
      });
    }
    return i;
  }
  _dateTicks(t, e) {
    const r = [], s = new Date(t);
    if (e - t > 900 * C) {
      const o = new Date(e).getFullYear() - s.getFullYear(), n = Math.max(1, Math.ceil(o / 6));
      for (let l = s.getFullYear() + 1; l <= new Date(e).getFullYear(); l++)
        (new Date(e).getFullYear() - l) % n || r.push({
          at: new Date(l, 0, 1).getTime(),
          label: String(l)
        });
      return r;
    }
    const i = [];
    for (let o = new Date(s.getFullYear(), s.getMonth() + 1, 1); o.getTime() <= e; )
      i.push(o), o = new Date(o.getFullYear(), o.getMonth() + 1, 1);
    const a = Math.max(1, Math.ceil(i.length / 6));
    return i.forEach((o, n) => {
      (i.length - 1 - n) % a || r.push({
        at: o.getTime(),
        label: o.getMonth() === 0 ? String(o.getFullYear()) : o.toLocaleDateString(this._language, { month: "short" })
      });
    }), r;
  }
  _pointTitle(t, e) {
    const r = this._language, s = this._timeZone;
    if (e === "hour") return `${et(t.start, r, s)} ${I(t.start, r, s)} \u2013 ${I(t.end, r, s)}`;
    const i = t.start + Math.min(C / 2, (t.end - t.start) / 2);
    return e === "day" ? Nt(i, r, s) : e === "week" ? `Week of ${Nt(i, r, s)}` : new Date(i).toLocaleDateString(r, {
      month: "long",
      year: "numeric"
    });
  }
  _points(t, e, r = 1, s = 0) {
    const i = this._series[t];
    return i ? i.map((a) => ({
      at: (a.start + a.end) / 2,
      value: a.mean * r + s,
      low: a.min * r + s,
      high: a.max * r + s,
      title: this._pointTitle(a, e)
    })) : null;
  }
  _renderHeart() {
    const t = this._metric("heart_rate"), e = this._metric("awake_heart_rate"), r = this._metric("awake_heart_rate_previous"), s = this._metric("workout_heart_rate"), i = this._points("heart", "hour");
    if (!this._summary) return h;
    const a = p(t) !== null || p(e) !== null || p(r) !== null || s;
    if (!i?.length && !a) return h;
    const o = Ht(t?.measured_at, this._now), n = e?.since ? Date.parse(e.since) : NaN, l = this._now, g = l - this._heartHours * x, v = i === null ? d`<div class="chart-empty">${"Loading\u2026"}</div>` : rt({
      kind: "k-heart",
      points: i,
      domain: [g, l],
      ticks: this._hourTicks(g, l),
      unit: "bpm",
      digits: 0,
      label: "Average",
      band: !0,
      gapMs: 2.5 * x,
      minSpan: 20,
      hover: this._hoverOf("heart"),
      onHover: (y) => this._setHover("heart", y),
      description: `Heart rate over the last ${this._heartHours} hours: hourly average, high and low`
    }), u = s?.start ? Date.parse(s.start) : NaN, b = p(s, "duration_minutes"), _ = p(s, "max");
    return d`
      <div class="section heart">
        <div class="section-head">
          <span>Heart rate</span>
          ${this._seg("Period of the heart rate chart", [
      {
        value: 24,
        label: "24h"
      },
      {
        value: 48,
        label: "48h"
      },
      {
        value: 168,
        label: "7d"
      }
    ], this._heartHours, (y) => {
      this._heartHours = y, this._hover = null, this._loadSeries("heart");
    })}
        </div>
        ${v}
        ${i?.length ? d`<div class="legend k-heart">
              <span class="high"><i></i>Hourly high</span>
              <span class="avg"><i></i>Average</span>
              <span class="low"><i></i>Hourly low</span>
            </div>` : h}
        ${a ? d`<div class="stats" style="margin-top:12px">
              ${p(t) !== null ? this._stat("heart", "Latest reading", d`<b>${f(p(t))}</b> bpm`, h, o === null ? "" : o === "now" ? "Just now" : `${o} ago`) : h}
              ${p(e) !== null ? this._stat("awake", "Awake today", d`<b>${f(p(e))}</b> bpm`, h, Number.isFinite(n) ? `Since ${I(n, this._language, this._timeZone)}` : "") : h}
              ${p(r) !== null ? this._stat("awake", "Awake, day before", d`<b>${f(p(r))}</b> bpm`, h, "Wake-up to bedtime") : h}
              ${s ? this._stat("workout", `${He(s.workout)}${b !== null ? ` \xB7 ${Ne(b)}` : ""}`, p(s) !== null ? d`<b>${f(p(s))}</b> bpm
                          avg${_ !== null ? ` \xB7 max ${f(_)}` : ""}` : d`<b>--</b> no heart rate yet`, h, Number.isFinite(u) ? Ot(u, this._language, this._timeZone) : "") : h}
            </div>` : h}
      </div>
    `;
  }
  _trendChart(t, e, r) {
    const s = it[e], i = this._points(t, s.period, r.factor ?? 1);
    if (i === null) return d`<div class="chart-empty">${"Loading\u2026"}</div>`;
    const a = this._now, o = e === "all" && i.length ? i[0].at - 15 * C : a - s.days * C;
    return rt({
      kind: r.kind,
      points: i,
      domain: [o, a],
      ticks: this._dateTicks(o, a),
      unit: r.unit,
      digits: r.digits,
      label: r.label,
      markers: r.markers,
      smooth: r.smooth,
      minSpan: r.minSpan,
      hover: this._hoverOf(t),
      onHover: (n) => this._setHover(t, n),
      description: `${r.label} over time`
    });
  }
  _trendSeg(t, e) {
    return this._seg(e, Pt.map((r) => ({
      value: r,
      label: it[r].label
    })), t === "vo2" ? this._vo2Range : this._weightRange, (r) => {
      t === "vo2" ? this._vo2Range = r : this._weightRange = r, this._hover = null, this._series = {
        ...this._series,
        [t]: void 0
      }, this._loadSeries(t);
    });
  }
  _renderVitals() {
    const t = this._metric("vo2_max"), e = p(t);
    if (!this._summary || e === null && !this._series.vo2?.length) return h;
    const r = p(t, "percentile");
    return d`
      <div class="section vitals">
        <div class="section-head">
          <span>${"VO\u2082 max"}</span>${this._trendSeg("vo2", "Period of the VO2 max chart")}
        </div>
        ${this._trendChart("vo2", this._vo2Range, {
      kind: "k-vo2",
      label: "VO\u2082 max",
      unit: "",
      digits: 1,
      minSpan: 2
    })}
        ${e !== null ? d`<div class="stats" style="margin-top:12px">
              ${this._stat("vo2", "Latest estimate", d`<b>${f(e, 1)}</b> ${"mL/kg\xB7min"}`, this._range(t, 1), this._usual(t, 1))}
              ${r !== null ? this._stat("vo2", "Benchmark", d`<b>${Ut(r)}</b> percentile`, h, "Same age and sex") : h}
            </div>` : h}
      </div>
    `;
  }
  get _fahrenheit() {
    return (this.hass?.config?.unit_system?.temperature ?? "").includes("F");
  }
  _nightBlock(t, e, r) {
    const s = this._points(t, "day", e.factor ?? 1, e.offset ?? 0), i = this._now, a = i - j * C;
    return d`
      <div class="night-block">
        <div class="sub-head"><span>${e.name}</span><span>${j} nights</span></div>
        ${s === null ? d`<div class="chart-empty">${"Loading\u2026"}</div>` : rt({
      kind: `k-${t}`,
      points: s,
      domain: [a, i],
      ticks: this._dateTicks(a, i),
      unit: e.unit,
      digits: e.digits,
      label: e.name,
      markers: !0,
      smooth: !1,
      minSpan: e.minSpan,
      hover: this._hoverOf(t),
      onHover: (o) => this._setHover(t, o),
      description: `${e.name} over the last ${j} nights`
    })}
        <div class="stats" style="margin-top:12px">${r}</div>
      </div>
    `;
  }
  _renderNight() {
    if (!this._summary) return h;
    const t = this._metric("breathing_disturbances"), e = this._metric("sleeping_wrist_temperature"), r = [], s = p(t);
    if (s !== null) {
      const a = t?.measured_at ? Date.parse(t.measured_at) : NaN, o = this._usual(t, 1);
      r.push(this._nightBlock("disturbances", {
        name: "Breathing disturbances",
        unit: "/h",
        digits: 1,
        minSpan: 4
      }, this._stat("disturbances", Number.isFinite(a) ? `Night to ${et(a, this._language, this._timeZone)}` : "Latest night", d`<b>${f(s, 1)}</b> per hour of sleep`, this._range(t, 2), o || "Interruptions in your breathing; fewer is better", !0)));
    }
    const i = p(e);
    if (i !== null) {
      const a = this._fahrenheit, o = a ? 1.8 : 1, n = a ? 32 : 0, l = a ? "\xB0F" : "\xB0C", g = p(e, "average"), v = p(e, "low"), u = p(e, "high"), b = `${f(i * o + n, 1)} ${l}`, _ = g !== null && (e?.days ?? 0) > 2 ? (i - g) * o : null, y = _ === null ? "" : _ > 0.049 ? "+" : _ < -0.049 ? "\u2212" : "\xB1", A = v !== null && u !== null ? ` \xB7 usual ${f(v * o + n, 1)}\u2013${f(u * o + n, 1)}` : "";
      r.push(this._nightBlock("wrist", {
        name: "Wrist temperature",
        unit: l,
        digits: 1,
        minSpan: 1.5 * o,
        factor: o,
        offset: n
      }, this._stat("wrist", _ === null ? "Latest night" : "Latest night, against your usual", _ === null ? d`<b>${f(i * o + n, 1)}</b> ${l}` : d`<b>${y}${f(Math.abs(_), 1)}</b> ${l}`, this._range(e, 0.6), _ === null ? "Measured while you sleep" : `${b}${A}`, !0)));
    }
    return r.length ? d`
      <div class="section night">
        <div class="section-head"><span>Overnight</span></div>
        <div class="night-grid ${r.length > 1 ? "two" : ""}">${r}</div>
      </div>
    ` : h;
  }
  _renderBody() {
    const t = this._metric("weight"), e = this._metric("height"), r = this._metric("bmi"), s = p(t);
    if (!this._summary || s === null && p(e) === null && !this._series.weight?.length) return h;
    const i = this._pounds, a = i ? Re : 1, o = i ? "lb" : "kg", n = p(t, "first");
    let l = "";
    if (s !== null && n !== null && (t?.days ?? 0) > 1) {
      const y = (s - n) * a, A = t?.window_days ?? 30;
      l = Math.abs(y) < 0.05 ? `Steady over ${A} days` : `${y < 0 ? "Down" : "Up"} ${Math.abs(y).toFixed(1)} ${o} in ${A} days`;
    }
    const g = p(r), v = (r?.category ?? "").slice(0, 20), [u, b] = Xe, _ = d`
      <div class="range zones" title="Underweight, healthy, overweight and obese (WHO adult classes)">
        <span class="z-low" style="flex:${18.5 - u}"></span>
        <span class="z-healthy" style="flex:${6.5}"></span>
        <span class="z-over" style="flex:${5}"></span>
        <span class="z-obese" style="flex:${b - 30}"></span>
        ${g !== null ? d`<span
              class="range-dot"
              style="flex:none;left:${this._ready ? at((g - u) / (b - u)) * 100 : 50}%"
            ></span>` : h}
      </div>
    `;
    return d`
      <div class="section body">
        <div class="section-head">
          <span>Weight</span>${this._trendSeg("weight", "Period of the weight chart")}
        </div>
        ${this._trendChart("weight", this._weightRange, {
      kind: "k-weight",
      label: "Weight",
      unit: o,
      digits: 1,
      minSpan: 2,
      factor: a,
      markers: this._weightRange !== "3m",
      smooth: !1
    })}
        <div class="stats" style="margin-top:12px">
          ${s !== null ? this._stat("weight", "Weight", d`<b>${f(s * a, 1)}</b> ${o}`, h, l) : h}
          ${g !== null ? this._stat("bmi", "Body mass index", d`<b>${f(g, 1)}</b> ${v ? v.charAt(0).toUpperCase() + v.slice(1) : ""}`, _, "Healthy 18.5\u201325") : h}
          ${p(e) !== null ? this._stat("height", "Height", d`<b>${Oe(p(e), i)}</b>`) : h}
        </div>
      </div>
    `;
  }
};
mt = ee;
mt.styles = Ve;
mt.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _summary: { state: !0 },
  _series: { state: !0 },
  _heartHours: { state: !0 },
  _vo2Range: { state: !0 },
  _weightRange: { state: !0 },
  _hover: { state: !0 },
  _tip: { state: !0 },
  _tipAbove: { state: !0 },
  _error: { state: !0 },
  _now: { state: !0 },
  _ready: { state: !0 }
};
customElements.get(q) || customElements.define(q, ee);
window.customCards = window.customCards ?? [];
window.customCards.some((t) => t.type === q) || window.customCards.push({
  type: q,
  name: "Vital Rings",
  description: "Two sets of rings scored against health benchmarks, a heart rate chart, VO2 max, weight and overnight vitals.",
  preview: !0
});
console.info(`%c VITAL-RINGS-CARD %c ${je} `, "background:#d61fb6;color:#fff", "");
export {
  je as CARD_VERSION,
  ee as VitalRingsCard
};
