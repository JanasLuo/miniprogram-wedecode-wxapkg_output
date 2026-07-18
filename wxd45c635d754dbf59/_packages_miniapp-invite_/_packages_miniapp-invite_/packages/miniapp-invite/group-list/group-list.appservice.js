$gwx4_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_1 || [];
function gz$gwx4_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'REMAX_TPL'])
Z([[8],'root',[[7],[3,'modalRoot']]])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_1=true;
var x=['./packages/miniapp-invite/group-list/group-list.wxml','/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_1_1()
var aL=e_[x[0]].i
_ai(aL,x[1],e_,x[0],1,1)
var tM=_v()
_(r,tM)
var eN=_oz(z,1,e,s,gg)
var bO=_gd(x[0],eN,e_,d_)
if(bO){
var oP=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[0],1,40)
var xQ=_v()
_(r,xQ)
var oR=_oz(z,3,e,s,gg)
var fS=_gd(x[0],oR,e_,d_)
if(fS){
var cT=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[0],1,90)
aL.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/miniapp-invite/group-list/group-list.wxml'] = [$gwx4_XC_1, './packages/miniapp-invite/group-list/group-list.wxml'];else __wxAppCode__['packages/miniapp-invite/group-list/group-list.wxml'] = $gwx4_XC_1( './packages/miniapp-invite/group-list/group-list.wxml' );
	;__wxRoute = "packages/miniapp-invite/group-list/group-list";__wxRouteBegin = true;__wxAppCurrentFile__="packages/miniapp-invite/group-list/group-list.js";define("packages/miniapp-invite/group-list/group-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
require("./../../../runtime.js"),require("../deps/e34b78fb.js"),require("../deps/e96d2099.js"),require("../deps/7a2715ed.js"),require("../deps/fb62db93.js"),require("../deps/3ea1a063.js"),require("../deps/39258886.js"),require("../deps/d58ab7f3.js"),require("../deps/8487b8a2.js"),require("../deps/e005b395.js"),require("../deps/28b710a6.js"),require("../deps/ddf4c616.js"),require("../deps/2d928649.js"),require("../deps/55a969f2.js"),require("../deps/9bdee05e.js"),require("../deps/8715179d.js"),require("../deps/6a114300.js"),require("../deps/1630fe61.js"),require("../deps/7aecd996.js"),require("../deps/8c138e57.js"),require("../deps/4a7b2e0d.js"),require("../deps/cef07293.js"),require("../deps/4ea13429.js"),require("../deps/7a411095.js"),require("../deps/8288b2a7.js"),require("../deps/d4d11521.js"),require("../deps/8d8c68f1.js"),require("../deps/7c8823e0.js"),require("../deps/dbedf60f.js"),require("../deps/0f959c28.js"),require("../deps/299596ab.js"),require("../deps/9dfff6f0.js"),require("../deps/9c9f2414.js"),require("../deps/5852ea56.js"),require("../deps/5cea99a7.js"),require("../deps/f1e0526f.js"),require("../deps/a5c1b276.js"),require("../deps/4c0732f0.js"),require("../deps/73d27561.js"),require("../deps/c4b029fb.js"),require("../deps/74999efa.js"),require("../deps/2929f38f.js"),require("../deps/79047945.js"),require("./../packages-vendors.js"),require("./../../../remax-vendors.js"),require("./../../../remax-styles.js"),(wx.webpackJsonp=wx.webpackJsonp||[]).push([[112],{663:function(e,r,t){e.exports=t(910)},664:function(e,r,t){},910:function(e,r,t){"use strict";t.r(r);var n=t(9),s=t(3),a=t.n(s),i=t(1),u=t(0),c=t.n(u),o=t(260),p=t(42),d=t(67),l=t(6),j=t(4),f=t(5),b=t(41),q=t(2),g=t(136),m=t(18),v=t(128),O=t(97),h=t(10),y=t(12);t(664);function w(e,r,t,n,s,a,i){try{var u=e[a](i),c=u.value}catch(e){return void t(e)}u.done?r(c):Promise.resolve(c).then(n,s)}function k(e){return function(){var r=this,t=arguments;return new Promise((function(n,s){var a=e.apply(r,t);function i(e){w(a,n,s,i,u,"next",e)}function u(e){w(a,n,s,i,u,"throw",e)}i(void 0)}))}}function x(e,r){return function(e){if(Array.isArray(e))return e}(e)||function(e,r){var t=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null==t)return;var n,s,a=[],i=!0,u=!1;try{for(t=t.call(e);!(i=(n=t.next()).done)&&(a.push(n.value),!r||a.length!==r);i=!0);}catch(e){u=!0,s=e}finally{try{i||null==t.return||t.return()}finally{if(u)throw s}}return a}(e,r)||function(e,r){if(!e)return;if("string"==typeof e)return P(e,r);var t=Object.prototype.toString.call(e).slice(8,-1);"Object"===t&&e.constructor&&(t=e.constructor.name);if("Map"===t||"Set"===t)return Array.from(e);if("Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return P(e,r)}(e,r)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function P(e,r){(null==r||r>e.length)&&(r=e.length);for(var t=0,n=new Array(r);t<r;t++)n[t]=e[t];return n}var E=function(e){var r=Object(l.decodePageOptions)(e).scene,t=x(Object(h.f)(),1)[0];Object(y.m)(),Object(l.usePageTitle)(Object(q.b)("docs.customGroupTitle")),Object(p.a)(r&&k(a.a.mark((function e(){var n,s,i;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t){e.next=2;break}return e.abrupt("return");case 2:return Object(f.k)("doc_grp","self_create","clk_link"),e.next=5,Object(O.getShareKeyInfo)(r);case 5:return n=e.sent,s=n.shareKeyInfo,i=s.group_id,e.next=10,Object(v.joinGroup)(t,r);case 10:if(i){e.next=12;break}return e.abrupt("return",Object(y.j)("shareNotValid"));case 12:j.c.redirectTo({url:Object(l.encodePagePath)("/packages/miniapp-invite/group-detail/group-detail",{groupId:i})});case 13:case"end":return e.stop()}}),e)}))),[]);var s=x(Object(m.a)("getGroupList",t&&[t,0,500]),3),w=s[0],P=s[1],E=s[2],S=!w&&!P;Object(d.a)(S),Object(n.usePageEvent)("onShow",E),Object(u.useEffect)((function(){w&&!w.length&&j.c.showModal({content:Object(q.b)("docs.groupListNoGroups"),showCancel:!1}).then(y.c)}),[w]);var C=Object(u.useCallback)((function(e){j.c.navigateTo({url:Object(l.encodePagePath)("/packages/miniapp-invite/group-detail/group-detail",{groupId:e.bytes_groupid})})}),[]),I=Object(u.useCallback)((function(e){b.a.confirm({content:Object(q.b)("docs.groupListDeleteModalContent"),onOk:function(){Object(v.deleteOrQuitGroup)(t,e).then(E)}})}),[t,E]);return!r&&t&&null!=w&&w.length?c.a.createElement(i.View,{className:"group-list"},w.map((function(e){return c.a.createElement(o.a,{items:[{title:Object(q.b)("docs.groupListSwipeDelete"),background:"#E21"}],"bind:click":function(){return I(e)}},c.a.createElement(i.View,{className:"group-list-item",onClick:function(){return C(e)}},c.a.createElement(g.a,{avatar:e.avatars}),c.a.createElement(i.View,{className:"group-list-item-name"},e.bytes_group_name)))})),c.a.createElement(i.View,{className:"group-list-bottom"},Object(q.b)("docs.groupListBottom"))):null};Page(Object(n.createPageConfig)(E,"packages/miniapp-invite/group-list/group-list"))}},[[663,0,2,3,1,12,8,7,10,9,11,6,15,13,14,21,19,17,16,18,20,25,41,27,33,35,42,36,34,43,22,24,38,37,28,29,44,39,26,30,40,31,23,32,67,5,4]]]);
},{isPage:true,isComponent:true,currentFile:'packages/miniapp-invite/group-list/group-list.js'});require("packages/miniapp-invite/group-list/group-list.js");